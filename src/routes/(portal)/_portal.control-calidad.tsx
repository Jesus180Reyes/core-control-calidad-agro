import { AlertaDesconexionBascula, BannerEstadoBascula } from '#/presentation/components/control-calidad/AlertaDesconexionBascula'
import { BannerEstabilizacion } from '#/presentation/components/control-calidad/BannerEstabilizacion'
import { BloqueoCriticoDialog } from '#/presentation/components/control-calidad/BloqueoCriticoDialog'
import { HeaderControlCalidad } from '#/presentation/components/control-calidad/HeaderControlCalidad'
import { PrintTicketDialog } from '#/presentation/components/control-calidad/PrintTicketDialog'
import { ScaleConnectedDialog } from '#/presentation/components/control-calidad/ScaleConnectedDialog'
import { SelectorBasculaDialog } from '#/presentation/components/control-calidad/SelectorBasculaDialog'
import { TaraPesajeDialog } from '#/presentation/components/control-calidad/TaraPesajeDialog'
import { WeighingStepper } from '#/presentation/components/control-calidad/WeighingStepper'
import { useControlCalidad } from '#/presentation/hooks/bascula/useControlCalidad'
import { DetallesOperacionCard } from '#/presentation/views/control-calidad/DetallesOperacionCard'
import { MonitoreoBasculaCard } from '#/presentation/views/control-calidad/MonitoreoBasculaCard'
import { ParametrosReferenciaCard } from '#/presentation/views/control-calidad/ParametrosReferenciaCard'
import { createFileRoute, redirect, useLocation, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/(portal)/_portal/control-calidad')({
    // Sin cliente no se pesa y sin lote no hay rango: la entrada directa por
    // URL rebota al paso que falte.
    beforeLoad: ({ location }) => {
        if (!location.state.cliente) {
            throw redirect({ to: '/clientes' })
        }
        if (!location.state.lote) {
            throw redirect({ to: '/lotes-clientes', state: { cliente: location.state.cliente } })
        }
    },
    component: ControlCalidadPage,
})

function ControlCalidadPage() {
    const navigate = useNavigate()
    const cliente = useLocation({ select: (location) => location.state.cliente }) ?? null
    const lote = useLocation({ select: (location) => location.state.lote }) ?? null
    const pathname = useLocation({ select: (location) => location.pathname })


    useEffect(() => {
        if (pathname !== Route.fullPath) return

        if (!cliente) {
            navigate({ to: '/clientes', replace: true })
            return
        }
        if (!lote) {
            navigate({ to: '/lotes-clientes', state: { cliente }, replace: true })
        }
    }, [cliente, lote, pathname, navigate])

    const {
        operacion,
        parametros,
        scale,
        selector,
        pesajeInfo,
        bloqueo,
        tara,
        guardando,
        impresion,
        conexion,
        unitMismatch,
    } = useControlCalidad(cliente, lote)

    return (
        <div className="flex-1 min-h-screen bg-[#F8FAFC] dark:bg-zinc-950 p-6 space-y-6 overflow-y-auto">

            <HeaderControlCalidad
                estado={scale.estado}
                error={scale.error}
                intentoReconexion={scale.intentoReconexion}
                maxIntentos={scale.maxIntentosReconexion}
                onConnect={() => selector.abrir()}
                onDisconnect={() => void scale.disconnectSerial()}
                onReintentar={() => void scale.reconectar()}
                onVolver={() => navigate({ to: '/clientes', state: { cliente: cliente ?? undefined } })}
            />

            <WeighingStepper current={impresion.pesaje ? 'etiqueta' : 'pesaje'} cliente={cliente} lote={lote} />

            <BannerEstadoBascula
                estado={scale.estado}
                isSupported={scale.isSupported}
                senalRestablecida={scale.senalRestablecida}
                intentoReconexion={scale.intentoReconexion}
                maxIntentos={scale.maxIntentosReconexion}
                onReintentar={() => void scale.reconectar()}
            />

            {scale.isStabilizing && (
                <BannerEstabilizacion
                    tiempo={scale.tiempoRestante}
                    total={scale.segundosEstabilizacion}
                    pesoActual={scale.pesoActual}
                    unidad={parametros.unidad}
                />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <DetallesOperacionCard operacion={operacion} />
                    <ParametrosReferenciaCard parametros={parametros} pesoActual={scale.pesoActual} />
                </div>

                <div className="lg:col-span-7">
                    <MonitoreoBasculaCard
                        pesoActual={scale.pesoActual}
                        requiereReajuste={pesajeInfo.requiereReajuste}
                        diferencia={pesajeInfo.diferencia}
                        isStabilizing={scale.isStabilizing}
                        unidad={parametros.unidad}
                        guardando={guardando}
                        hasReadings={scale.hayFlujoDatos}
                        awaitingEmptyPlatform={scale.awaitingEmptyPlatform}
                        scaleUnit={scale.unidadLeida}
                        unitMismatch={unitMismatch}
                        onGuardar={tara.solicitar}
                    />
                </div>
            </div>

            <TaraPesajeDialog
                open={tara.abierta}
                onOpenChange={(abierto) => { if (!abierto) tara.cancelar() }}
                pesoBruto={tara.pesoBruto}
                tiempoRestante={tara.tiempoRestante}
                unidad={parametros.unidad}
                supervisor={tara.supervisor}
                guardando={guardando}
                onConfirm={(valor, observaciones) => void tara.confirmar(valor, observaciones)}
            />

            <PrintTicketDialog
                pesaje={impresion.pesaje}
                lotName={operacion.lote}
                unit={parametros.unidad}
                imprimiendo={impresion.imprimiendo}
                iniciada={impresion.iniciada}
                fallo={impresion.fallo}
                puedeOmitir={impresion.puedeOmitir}
                onImprimir={impresion.imprimir}
                onConfirmar={impresion.confirmar}
                onOmitir={impresion.omitir}
            />

            <BloqueoCriticoDialog
                isOpen={bloqueo.mostrar}
                weight={scale.pesoActual}
                min={parametros.minimo}
                max={parametros.maximo}
                unit={parametros.unidad}
                onAutorizar={bloqueo.handleAutorizar}
                onRechazar={bloqueo.handleRechazar}
            />

            <SelectorBasculaDialog
                abierto={selector.abierto}
                basculas={selector.basculas}
                cargando={selector.cargando}
                pendienteDeAlias={selector.pendienteDeAlias}
                onCerrar={selector.cerrar}
                onSeleccionar={(clave) => void selector.seleccionar(clave)}
                onAutorizarNueva={selector.autorizarNueva}
                onConfirmarAlias={(alias) => void selector.confirmarAlias(alias)}
                step={selector.paso}
                detectionProgress={selector.progresoDeteccion}
                detectedProfile={selector.perfilDetectado}
                detectedWeight={selector.lecturaDetectada}
                probing={selector.probando}
                manualProbe={selector.pruebaManual}
                onRedetect={(clave) => void selector.volverADetectar(clave)}
                onCancelDetection={selector.cancelarDeteccion}
                onUseResult={() => void selector.usarResultado()}
                onRetry={() => void selector.reintentar()}
                onConfigureManually={selector.configurarAMano}
                onProbe={(input) => void selector.probarManual(input)}
                onDiscardProbe={selector.descartarPrueba}
                onSaveManual={() => void selector.guardarManual()}
                onLeaveManual={selector.salirDelManual}
            />

            <ScaleConnectedDialog
                open={conexion.abierta}
                onClose={conexion.cerrar}
                alias={conexion.alias}
                baudRate={conexion.baudRate}
                pesoActual={scale.pesoActual}
                unidad={parametros.unidad}
                cliente={operacion.cliente}
                lote={operacion.lote}
                autoCloseMs={conexion.autoCloseMs}
            />

            <AlertaDesconexionBascula
                desconexion={scale.desconexion}
                estado={scale.estado}
                intentoReconexion={scale.intentoReconexion}
                maxIntentos={scale.maxIntentosReconexion}
                onReintentar={() => void scale.reconectar()}
                onCerrar={scale.descartarAviso}
            />
        </div>
    )
}





