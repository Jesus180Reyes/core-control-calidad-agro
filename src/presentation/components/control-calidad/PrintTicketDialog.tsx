import { Check, Printer, TriangleAlert } from 'lucide-react'

import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { CustomDialog } from '#/presentation/components/shared/dialog/CustomDialog'
import { SummaryList } from '#/presentation/components/shared/dialog/SummaryList'
import type { WeighingTicket } from '#/presentation/types/pesajes/pesajes.types'

interface PrintTicketDialogProps {
    /** El pesaje que espera su ticket; `null` mantiene el modal cerrado. */
    pesaje: WeighingTicket | null
    lotName: string
    unit: string
    /** Se está generando la etiqueta. */
    imprimiendo: boolean
    /** El diálogo del navegador ya se abrió: falta que el operario confirme. */
    iniciada: boolean
    /** Ya falló al menos un intento de impresión. */
    fallo: boolean
    /** Se puede salir sin imprimir: la impresión ya falló dos veces. */
    puedeOmitir: boolean
    onImprimir: () => void
    onConfirmar: () => void
    onOmitir: () => void
}

/**
 * El paso que cierra el pesaje: el bulto no sale de la plataforma sin su
 * etiqueta. Por eso el modal es bloqueante —sin X, sin Esc y sin click afuera—
 * y su única acción es imprimir, que abre el diálogo del navegador para que el
 * operario elija la impresora.
 *
 * Quien cierra el modal es el operario, con "Ya lo imprimí". No es una
 * concesión: el navegador no avisa si el papel salió, si canceló o si guardó el
 * archivo, y atarse a una señal que no existe deja el modal colgado.
 *
 * La salida de emergencia aparece recién tras dos intentos fallidos: si el
 * servicio de reportes se cae, un modal sin salida frena la planta entera.
 */
export function PrintTicketDialog({
    pesaje,
    lotName,
    unit,
    imprimiendo,
    iniciada,
    fallo,
    puedeOmitir,
    onImprimir,
    onConfirmar,
    onOmitir,
}: PrintTicketDialogProps) {
    const etiquetaDeImpresion = imprimiendo
        ? 'Abriendo impresión…'
        : iniciada
            ? 'Volver a imprimir'
            : fallo
                ? 'Reintentar impresión'
                : 'Imprimir ticket'

    return (
        <CustomDialog
            open={pesaje !== null}
            // Vacío a propósito: el ticket no se cierra con Esc ni con un click afuera.
            onOpenChange={() => { }}
            title="Pesaje registrado exitosamente"
            description={
                iniciada
                    ? 'Confirmá que el ticket salió de la impresora para seguir con el próximo bulto.'
                    : 'Imprimí el ticket antes de retirar el bulto.'
            }
            icon={Check}
            showCloseButton={false}
            footer={
                <>
                    {puedeOmitir && !iniciada && (
                        <CustomButton
                            variant="secondary"
                            fullWidth={false}
                            type="button"
                            disabled={imprimiendo}
                            onClick={onOmitir}
                        >
                            Continuar sin imprimir
                        </CustomButton>
                    )}
                    <CustomButton
                        variant={iniciada ? 'secondary' : 'primary'}
                        fullWidth={false}
                        type="button"
                        isLoading={imprimiendo}
                        icon={puedeOmitir || iniciada ? undefined : <Printer className="h-5 w-5" />}
                        onClick={onImprimir}
                    >
                        {etiquetaDeImpresion}
                    </CustomButton>
                    {iniciada && (
                        <CustomButton
                            variant="primary"
                            fullWidth={false}
                            type="button"
                            disabled={imprimiendo}
                            icon={<Check className="h-5 w-5" />}
                            onClick={onConfirmar}
                        >
                            Ya lo imprimí
                        </CustomButton>
                    )}
                </>
            }
        >
            {fallo && !iniciada && (
                <div
                    role="alert"
                    className="mb-5 flex gap-3 rounded-[14px] bg-amber-50 p-3.5 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                >
                    <TriangleAlert className="size-5.5 shrink-0" aria-hidden />
                    <div className="min-w-0 space-y-1">
                        <p className="font-bold">No se pudo abrir la impresión de la etiqueta. Reintentá.</p>
                        {puedeOmitir && (
                            <p>
                                Si continuás sin imprimir, el pesaje queda guardado y el ticket se
                                puede descargar después desde los pesajes del lote.
                            </p>
                        )}
                    </div>
                </div>
            )}

            {pesaje && (
                <div className="space-y-4">
                    <div className="space-y-1">
                        <p className="text-sm font-semibold text-text-muted">Peso neto</p>
                        <p className="flex flex-wrap items-baseline gap-x-2 text-text-main">
                            <span className="text-5xl leading-none font-extrabold tabular-nums">
                                {Number(pesaje.peso_neto).toFixed(2)}
                            </span>
                            <span className="text-[15px] font-semibold">{unit}</span>
                        </p>
                    </div>
                    <SummaryList
                        items={[
                            { label: 'Peso bruto', value: `${pesaje.peso_bruto.toFixed(2)} ${unit}` },
                            { label: 'Tara', value: `${pesaje.tara.toFixed(2)} ${unit}` },
                            { label: 'Lote', value: lotName },
                        ]}
                    />
                </div>
            )}
        </CustomDialog>
    )
}
