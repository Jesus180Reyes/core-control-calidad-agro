import { useEffect, useRef } from 'react'
import { LoaderCircle, Unplug } from 'lucide-react'
import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { CustomDialog } from '#/presentation/components/shared/dialog/CustomDialog'
import { Notice } from '#/presentation/components/shared/Notice'
import { SummaryList } from '#/presentation/components/shared/dialog/SummaryList'
import type { EstadoBascula, InfoDesconexion, MotivoDesconexion } from '#/presentation/types/control-calidad/bascula.types'

interface AlertaDesconexionBasculaProps {
    desconexion: InfoDesconexion | null
    estado: EstadoBascula
    intentoReconexion: number
    maxIntentos: number
    onReintentar: () => void
    onCerrar: () => void
    /** Emite un pitido de alerta al detectarse el corte. */
    conSonido?: boolean
    /** Hace parpadear el título de la pestaña mientras el aviso está activo. */
    parpadearTitulo?: boolean
}

interface CopyAviso {
    titulo: string
    accion: string
}

const COPY_POR_MOTIVO: Record<MotivoDesconexion, CopyAviso> = {
    cable: {
        titulo: 'Báscula desconectada',
        accion: 'Revise el cable USB / adaptador serial y vuelva a conectar la báscula.',
    },
    'sin-senal': {
        titulo: 'Báscula sin señal',
        accion: 'El puerto sigue abierto, pero el indicador dejó de transmitir. Verifique que esté encendido y que el cable serial esté firme.',
    },
    stream: {
        titulo: 'Comunicación interrumpida',
        accion: 'La báscula cerró el envío de datos. Reintente la conexión.',
    },
    error: {
        titulo: 'Error de comunicación',
        accion: 'Ocurrió un error en el puerto serial. Reintente la conexión.',
    },
    usuario: {
        titulo: 'Báscula desconectada',
        accion: 'La conexión fue cerrada desde el sistema.',
    },
}

/** Pitido de alerta con WebAudio (no requiere archivos de audio). */
function reproducirPitidoAlerta() {
    try {
        const CtxAudio = window.AudioContext
            ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        if (!CtxAudio) return

        const ctx = new CtxAudio()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'square'
        osc.frequency.value = 880
        osc.connect(gain)
        gain.connect(ctx.destination)

        const t0 = ctx.currentTime
        gain.gain.setValueAtTime(0, t0)
        // Tres pitidos cortos.
        for (let i = 0; i < 3; i++) {
            const inicio = t0 + i * 0.3
            gain.gain.setValueAtTime(0.06, inicio)
            gain.gain.setValueAtTime(0, inicio + 0.15)
        }

        osc.start(t0)
        osc.stop(t0 + 0.95)
        osc.onended = () => void ctx.close().catch(() => { })
    } catch {
        /* El navegador puede bloquear el audio sin interacción previa: se ignora. */
    }
}

/** Alerta sonora + parpadeo del título, para que el operario lo note aunque no mire la pantalla. */
function useAvisoFueraDePantalla(
    desconexion: InfoDesconexion | null,
    conSonido: boolean,
    parpadearTitulo: boolean,
) {
    const ultimoAvisadoRef = useRef<number | null>(null)

    useEffect(() => {
        if (!desconexion) {
            ultimoAvisadoRef.current = null
            return
        }
        if (ultimoAvisadoRef.current === desconexion.timestamp) return
        ultimoAvisadoRef.current = desconexion.timestamp
        if (conSonido) reproducirPitidoAlerta()
    }, [desconexion, conSonido])

    useEffect(() => {
        if (!desconexion || !parpadearTitulo || typeof document === 'undefined') return

        const tituloOriginal = document.title
        const tituloAlerta = desconexion.recuperable
            ? '⚠️ BÁSCULA SIN SEÑAL'
            : '⚠️ BÁSCULA DESCONECTADA'
        let visible = false

        document.title = tituloAlerta
        const id = setInterval(() => {
            visible = !visible
            document.title = visible ? tituloOriginal : tituloAlerta
        }, 1200)

        return () => {
            clearInterval(id)
            document.title = tituloOriginal
        }
    }, [desconexion, parpadearTitulo])
}

export function AlertaDesconexionBascula({
    desconexion,
    estado,
    intentoReconexion,
    maxIntentos,
    onReintentar,
    onCerrar,
    conSonido = true,
    parpadearTitulo = true,
}: AlertaDesconexionBasculaProps) {

    useAvisoFueraDePantalla(desconexion, conSonido, parpadearTitulo)

    if (!desconexion) return null

    const copy = COPY_POR_MOTIVO[desconexion.motivo]
    const reconectando = estado === 'reconectando' || estado === 'conectando'

    return (
        <CustomDialog
            open
            onOpenChange={(abierto) => { if (!abierto) onCerrar() }}
            title={copy.titulo}
            description={desconexion.mensaje}
            icon={Unplug}
            tone={desconexion.recuperable ? 'warning' : 'danger'}
            showCloseButton={false}
            footer={
                <>
                    <CustomButton type="button" fullWidth={false} className="order-last" onClick={onReintentar}>
                        Reintentar conexión
                    </CustomButton>
                    <CustomButton type="button" variant="secondary" fullWidth={false} onClick={onCerrar}>
                        Entendido, seguir sin báscula
                    </CustomButton>
                </>
            }
        >
            <div className="space-y-4 text-sm">
                {desconexion.interrumpioPesaje && (
                    <Notice
                        tone="danger"
                        title="El pesaje en curso quedó invalidado. Retire el producto, reconecte la báscula y repita la muestra."
                    />
                )}

                <SummaryList
                    items={[
                        { label: 'Hora del corte', value: desconexion.hora },
                        { label: 'Última lectura', value: `${desconexion.pesoAlDesconectar.toLocaleString('es-HN')} g` },
                    ]}
                />

                <p className="font-medium text-text-main">{copy.accion}</p>

                {reconectando && (
                    <p role="status" className="flex items-center gap-2 font-bold text-text-main">
                        <LoaderCircle className="size-4 animate-spin" aria-hidden />
                        Reintentando conexión ({intentoReconexion}/{maxIntentos})
                    </p>
                )}

                <p className="text-[13px] text-text-muted">
                    No registre pesajes manualmente sin verificar antes el estado del equipo.
                </p>
            </div>
        </CustomDialog>
    )
}

interface BannerEstadoBasculaProps {
    estado: EstadoBascula
    isSupported: boolean
    senalRestablecida: boolean
    intentoReconexion: number
    maxIntentos: number
    onReintentar: () => void
}

/**
 * Tira permanente de estado: sigue avisando aunque el operario cierre el modal,
 * y confirma en verde cuando la señal vuelve.
 */
export function BannerEstadoBascula({
    estado,
    isSupported,
    senalRestablecida,
    intentoReconexion,
    maxIntentos,
    onReintentar,
}: BannerEstadoBasculaProps) {

    if (senalRestablecida && (estado === 'conectada' || estado === 'sin-senal')) {
        return (
            <Notice variant="card" tone="success" title="Comunicación con la báscula restablecida." />
        )
    }

    if (estado === 'conectada') return null

    if (!isSupported || estado === 'no-soportada') {
        return (
            <Notice
                variant="card"
                tone="neutral"
                title="Este navegador no permite leer la báscula. Abra el sistema en Chrome o Edge de escritorio."
            />
        )
    }

    if (estado === 'sin-senal') {
        return (
            <Notice
                variant="card"
                tone="warning"
                title="Puerto abierto, pero la báscula no está enviando lecturas. Revise el indicador y el cable serial."
                onRetry={onReintentar}
            />
        )
    }

    if (estado === 'reconectando') {
        return (
            <Notice
                variant="card"
                tone="warning"
                title={`Reconectando con la báscula… intento ${intentoReconexion} de ${maxIntentos}.`}
            />
        )
    }

    if (estado === 'error') {
        return (
            <Notice
                variant="card"
                tone="danger"
                title="Error de comunicación con la báscula. No se pueden registrar pesajes."
                onRetry={onReintentar}
            />
        )
    }

    if (estado === 'conectando') return null

    return (
        <Notice
            variant="card"
            tone="danger"
            icon={Unplug}
            title="Báscula desconectada. No se pueden registrar pesajes hasta restablecer la conexión."
            onRetry={onReintentar}
        />
    )
}
