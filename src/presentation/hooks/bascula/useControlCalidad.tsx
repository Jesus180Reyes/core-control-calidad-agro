import type { InfoDesconexion } from "#/presentation/types/control-calidad/bascula.types"
import type { OperacionData, ParametrosData } from "#/presentation/types/control-calidad/control-calidad.types"
import type { Cliente } from "#/presentation/types/clientes/clientes.types"
import type { Lote } from "#/presentation/types/lotes/lotes.types"
import type { AutorizacionSupervisor, WeighingTicket } from "#/presentation/types/pesajes/pesajes.types"
import type { ScaleProfile } from "#/presentation/types/control-calidad/perfil-bascula.types"
import type { ClaveBascula } from "#/presentation/types/control-calidad/selector-bascula.types"
import { useEffect, useMemo, useRef, useState } from "react"
import { esSolicitudInvalida } from "#/infrastructure/http/http-client"
import { usePesajes } from "#/presentation/hooks/pesajes/usePesajes"
import { useValidateSupervisorPin } from "#/presentation/hooks/pesajes/useValidateSupervisorPin"
import { usePrintEtiqueta } from "#/presentation/hooks/pesajes/usePrintEtiqueta"
import { useSerialScale } from "./useSerialScale"
import { useSelectorBascula } from "./useSelectorBascula"
import { leerAlias, leerPreferida } from "./almacenamientoBasculas"
import { DEFAULT_SCALE_PROFILE } from "./scaleDetection"
import { isUnitMismatch, unitFromLote } from "./scaleUnits"

/** Descargas fallidas que habilitan la salida de emergencia del ticket. */
const FALLOS_PARA_OMITIR = 2

interface PendingConnection {
    puerto: SerialPort
    resolve: (conectado: boolean) => void
}

/**
 * Lo que dura a la vista el aviso de "báscula conectada". Menos que la ventana
 * de estabilización (5 s): se va antes de que el primer peso quede confirmado.
 */
const AVISO_CONEXION_MS = 4000

export function useControlCalidad(cliente: Cliente | null, lote: Lote | null) {
    /**
     * La operación se deriva del cliente y del lote que llegan de
     * `/clientes` → `/lotes-clientes`; ya no es un estado propio inventado.
     *
     * `etapa` queda vacía a propósito: todavía no existe la pantalla que la
     * elija. La cadena vacía es lo que `DetallesOperacionCard` pinta como `—`.
     */
    const operacion = useMemo<OperacionData>(() => ({
        cliente: cliente?.nombre ?? '',
        etapa: '',
        lote: lote?.nombre_lote ?? '',
    }), [cliente?.nombre, lote?.nombre_lote])

    /** El rango lo define el lote; el API manda los pesos como texto decimal. */
    const parametros = useMemo<ParametrosData>(() => ({
        minimo: Number(lote?.peso_minimo) || 0,
        ideal: Number(lote?.peso_ideal) || 0,
        maximo: Number(lote?.peso_maximo) || 0,
        unidad: lote?.unidad_medida ?? '',
    }), [lote?.peso_minimo, lote?.peso_ideal, lote?.peso_maximo, lote?.unidad_medida])

    /**
     * El selector necesita abrir el puerto y la báscula necesita al selector
     * para saber a cuál reconectar. La conexión se pasa por ref para romper esa
     * dependencia circular, igual que hace `useSerialScale` con su reconexión.
     */
    const conectarPuertoRef = useRef<(puerto: SerialPort, perfil: ScaleProfile) => Promise<boolean>>(async () => false)

    const selector = useSelectorBascula({
        onSeleccionar: (puerto, perfil) => conectarPuertoRef.current(puerto, perfil),
    })

    /** El aviso animado de conexión exitosa, con el alias de la báscula que abrió. */
    const [avisoConexion, setAvisoConexion] = useState<{ alias: string | null } | null>(null)

    const [perfilActivo, setPerfilActivo] = useState<ScaleProfile>(DEFAULT_SCALE_PROFILE)
    const [conexionPendiente, setConexionPendiente] = useState<PendingConnection | null>(null)
    const [redeteccionPendiente, setRedeteccionPendiente] = useState<boolean>(false)
    const basculasRedetectadasRef = useRef<Set<ClaveBascula>>(new Set())

    const scale = useSerialScale({
        perfil: perfilActivo,
        onTramaIlegible: () => setRedeteccionPendiente(true),
        umbralCero: 2,
        segundosEstabilizacion: 5,
        // Tolerancia de ruido durante la ventana de estabilización.
        toleranciaEstabilidad: 5,
        // Aviso si el indicador deja de transmitir con el puerto abierto.
        timeoutSinDatosMs: 4000,
        autoReconectar: true,
        // Ancla la reconexión automática a la báscula que eligió el operario.
        resolverPuertoAutorizado: selector.resolverPuertoPreferido,
        onDesconexion: (info: InfoDesconexion) => {
            console.warn(`⚠️ Báscula (${info.motivo}) a las ${info.hora}: ${info.mensaje}`)
        },
        onConexion: () => {
            // Con el ticket o la tara abiertos el aviso quedaría encima de un
            // paso que el operario no puede perder de vista.
            if (pesajeRegistrado !== null || taraAbierta) return

            // Toda conexión sale de la preferida: `seleccionar` la guarda antes
            // de abrir, y la auto-conexión y la reconexión la resuelven.
            const clave = leerPreferida()
            setAvisoConexion({ alias: clave ? leerAlias()[clave] ?? null : null })
        },
    })

    useEffect(() => {
        if (avisoConexion === null) return
        const id = setTimeout(() => setAvisoConexion(null), AVISO_CONEXION_MS)
        return () => clearTimeout(id)
    }, [avisoConexion])

    // Si la báscula se cae con el aviso abierto, el aviso ya miente.
    useEffect(() => {
        if (!scale.isConnected) setAvisoConexion(null)
    }, [scale.isConnected])

    useEffect(() => {
        conectarPuertoRef.current = (puerto, perfil) => new Promise<boolean>((resolve) => {
            setPerfilActivo(perfil)
            setConexionPendiente({ puerto, resolve })
        })
    })

    const { connectSerial } = scale
    useEffect(() => {
        if (conexionPendiente === null) return
        setConexionPendiente(null)
        void connectSerial({ puerto: conexionPendiente.puerto }).then(conexionPendiente.resolve)
    }, [conexionPendiente, connectSerial])

    /** Evita un segundo intento con el doble montaje de React en desarrollo. */
    const autoConexionIntentadaRef = useRef<boolean>(false)

    // Auto-conexión al montar: si la báscula recordada sigue presente se abre
    // sola, sin abrir ningún dialog. Si no está, el header se queda en
    // "Desconectada" con su botón.
    useEffect(() => {
        if (autoConexionIntentadaRef.current) return
        autoConexionIntentadaRef.current = true

        void (async () => {
            const puerto = await selector.resolverPuertoPreferido()
            if (!puerto) return
            await conectarPuertoRef.current(puerto, selector.resolverPerfilPreferido())
        })()
    }, [selector.resolverPuertoPreferido, selector.resolverPerfilPreferido])

    const unitMismatch = isUnitMismatch(scale.unidadLeida, unitFromLote(lote?.unidad_medida))

    const diferencia = scale.pesoActual - parametros.ideal
    const esBajoRango = scale.pesoActual < parametros.minimo
    const esAltoRango = scale.pesoActual > parametros.maximo
    const requiereReajuste = scale.pesoActual > 0 && (esBajoRango || esAltoRango)

    const [mostrarBloqueo, setMostrarBloqueo] = useState<boolean>(false)

    /**
     * Un peso crítico ya autorizado con PIN no vuelve a bloquear mientras se
     * pide la tara: la lectura viva sigue llegando y reevaluaría el rango.
     * Vive solo en memoria: el token sirve para cualquier lote y cualquier peso.
     */
    const [autorizacion, setAutorizacion] = useState<AutorizacionSupervisor | null>(null)

    /**
     * El pesaje que espera su ticket. Mientras no sea `null`, el modal de
     * impresión está abierto y es la única acción disponible en la pantalla.
     */
    const [pesajeRegistrado, setPesajeRegistrado] = useState<WeighingTicket | null>(null)

    /** Impresiones fallidas del ticket actual; se reinicia con cada pesaje nuevo. */
    const [fallosDeImpresion, setFallosDeImpresion] = useState<number>(0)

    /**
     * El diálogo de impresión ya se abrió para este pesaje. A partir de acá el
     * cierre lo confirma el operario: el navegador no avisa si el papel salió.
     */
    const [impresionIniciada, setImpresionIniciada] = useState<boolean>(false)

    /**
     * La autorización vive atada a una muestra concreta. Si la muestra se
     * invalida —el operario agregó o quitó producto y la báscula reestabiliza—
     * el PIN anterior ya no cubre el peso nuevo y hay que volver a pedirlo.
     */
    useEffect(() => {
        if (scale.pesoEstable === null) setAutorizacion(null)
    }, [scale.pesoEstable])

    useEffect(() => {
        // Solo se bloquea con lecturas confiables: la báscula debe estar
        // transmitiendo y el peso ya estabilizado (evita disparos durante la carga).
        // Sin muestra confirmada no hay nada que autorizar ni que guardar.
        // Con el ticket pendiente tampoco: el producto que no se retiró puede
        // reestabilizar y el bloqueo aparecería encima del modal de impresión.
        setMostrarBloqueo(
            autorizacion === null &&
            pesajeRegistrado === null &&
            !unitMismatch &&
            esAltoRango &&
            scale.hayFlujoDatos &&
            !scale.isStabilizing &&
            scale.pesoEstable !== null,
        )
    }, [autorizacion, pesajeRegistrado, unitMismatch, esAltoRango, scale.hayFlujoDatos, scale.isStabilizing, scale.pesoEstable])

    const pesajes = usePesajes(lote)
    const { validarPin } = useValidateSupervisorPin()
    const { imprimirEtiqueta, imprimiendo } = usePrintEtiqueta()

    /** El dialog de tara es la única puerta al `POST /pesajes`. */
    const [taraAbierta, setTaraAbierta] = useState<boolean>(false)

    const solicitarTara = () => {
        if (scale.pesoEstable === null || unitMismatch) return
        setTaraAbierta(true)
    }

    const { disconnectSerial } = scale
    const { volverADetectar, mostrarFallo, abrir: abrirSelector } = selector
    useEffect(() => {
        if (!redeteccionPendiente || taraAbierta || pesajeRegistrado !== null) return
        setRedeteccionPendiente(false)

        void (async () => {
            await disconnectSerial()
            const clave = leerPreferida()
            if (!clave) {
                abrirSelector()
                return
            }
            if (basculasRedetectadasRef.current.has(clave)) {
                await mostrarFallo(clave)
                return
            }
            basculasRedetectadasRef.current.add(clave)
            await volverADetectar(clave)
        })()
    }, [redeteccionPendiente, taraAbierta, pesajeRegistrado, disconnectSerial, abrirSelector, mostrarFallo, volverADetectar])

    /**
     * Guarda la muestra ya confirmada —no la lectura viva— y solo si el
     * servidor la aceptó prepara la siguiente. Si falla, el dialog se queda
     * abierto con el peso en pantalla: el producto sigue sobre la plataforma y
     * se puede reintentar sin volver a pesar.
     *
     * La excepción es un token de supervisor rechazado: reintentar con el mismo
     * fallaría igual. Se descarta la autorización y se cierra la tara sin
     * reiniciar la muestra, así el mismo peso vuelve a disparar el bloqueo.
     */
    const confirmarTara = async (tara: number, observaciones?: string): Promise<void> => {
        if (scale.pesoEstable === null) return

        const creado = await pesajes.guardarPesaje(scale.pesoEstable, tara, autorizacion?.token, observaciones)

        if (creado === 'autorizacion-invalida') {
            setAutorizacion(null)
            setTaraAbierta(false)
            return
        }

        if (!creado) return

        // El pesaje guardado abre el ticket: la impresión es el paso que lo cierra.
        setPesajeRegistrado({ ...creado, peso_bruto: scale.pesoEstable, tara })
        setFallosDeImpresion(0)
        setImpresionIniciada(false)

        scale.requireEmptyPlatform()
        setTaraAbierta(false)
        setAutorizacion(null)
    }

    /**
     * Manda la etiqueta del pesaje recién creado al diálogo de impresión del
     * navegador. Abrirlo es lo único que se puede verificar desde el front, así
     * que el modal no se cierra acá: habilita la confirmación del operario.
     */
    const imprimirTicket = (): void => {
        if (pesajeRegistrado === null || imprimiendo) return

        void imprimirEtiqueta({ id: pesajeRegistrado.id }).then((abrioElDialogo) => {
            if (abrioElDialogo) {
                setImpresionIniciada(true)
                return
            }

            setFallosDeImpresion((fallos) => fallos + 1)
        })
    }

    /**
     * Con el modal abierto la báscula siguió leyendo. Si el operario ya retiró
     * el bulto y puso el siguiente, la ventana corre de nuevo a su vista; si el
     * bulto guardado sigue arriba, la báscula espera a que vuelva a vacío.
     */
    const cerrarTicket = (): void => {
        setPesajeRegistrado(null)
        scale.reiniciarPesaje()
    }

    /** "Ya lo imprimí": el operario cierra el ticket con el papel en la mano. */
    const confirmarImpresion = (): void => {
        if (!impresionIniciada) return

        cerrarTicket()
    }

    /** Salida de emergencia: sale del ticket sin imprimirlo, tras fallar dos veces. */
    const omitirImpresion = (): void => {
        if (fallosDeImpresion < FALLOS_PARA_OMITIR) return

        cerrarTicket()
    }

    const cancelarTara = () => {
        if (pesajes.guardando) return

        setTaraAbierta(false)
        // Cancelar la tara de un peso crítico devuelve el bloqueo: el pesaje
        // sigue fuera de rango y no puede quedar sin autorizar.
        setAutorizacion(null)
        // La muestra descartada no se reusa: la báscula vuelve a estabilizar.
        scale.reiniciarPesaje()
    }

    const handleRechazarPesaje = () => {
        console.log("❌ Pesaje rechazado por el operario")
        setMostrarBloqueo(false)
        scale.reiniciarPesaje()
    }

    /**
     * El PIN lo valida `POST /pesajes/validar-pin` y sólo autoriza: el guardado
     * ocurre al confirmar la tara, con el token que devolvió. Un 400 es un PIN
     * incorrecto; cualquier otro error se relanza y el diálogo lo pinta como
     * un fallo al validar.
     */
    const handleAutorizarConPin = async (pinIngresado: string): Promise<boolean> => {
        try {
            const nuevaAutorizacion = await validarPin(pinIngresado)
            setAutorizacion(nuevaAutorizacion)
            setTaraAbierta(true)
            return true
        } catch (error) {
            if (esSolicitudInvalida(error)) return false
            throw error
        }
    }

    return {
        operacion,
        parametros,
        scale,
        selector,
        pesajeInfo: {
            diferencia,
            requiereReajuste,
        },
        guardando: pesajes.guardando,
        unitMismatch,
        conexion: {
            abierta: avisoConexion !== null,
            alias: avisoConexion?.alias ?? null,
            baudRate: perfilActivo.baudRate,
            autoCloseMs: AVISO_CONEXION_MS,
            cerrar: () => setAvisoConexion(null),
        },
        tara: {
            abierta: taraAbierta,
            /** `null` mientras la báscula reestabiliza: no hay muestra que guardar. */
            pesoBruto: scale.pesoEstable,
            reestabilizando: scale.pesoEstable === null,
            tiempoRestante: scale.tiempoRestante,
            /** Quién autorizó con PIN; `null` en un pesaje que no pasó por el bloqueo. */
            supervisor: autorizacion?.supervisor ?? null,
            solicitar: solicitarTara,
            cancelar: cancelarTara,
            confirmar: confirmarTara,
        },
        bloqueo: {
            mostrar: mostrarBloqueo,
            handleRechazar: handleRechazarPesaje,
            handleAutorizar: handleAutorizarConPin,
        },
        impresion: {
            /** `null` con el modal cerrado; el pesaje recién creado con el modal abierto. */
            pesaje: pesajeRegistrado,
            /** Se está generando el PDF. */
            imprimiendo,
            /** El diálogo del navegador ya se abrió: falta la confirmación del operario. */
            iniciada: impresionIniciada,
            /** Ya falló al menos una vez: el botón pasa a "Reintentar impresión". */
            fallo: fallosDeImpresion > 0,
            puedeOmitir: fallosDeImpresion >= FALLOS_PARA_OMITIR,
            imprimir: imprimirTicket,
            confirmar: confirmarImpresion,
            omitir: omitirImpresion,
        },
    }
}
