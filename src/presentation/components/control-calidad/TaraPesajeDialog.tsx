import { zodResolver } from '@hookform/resolvers/zod'
import { Scale } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { cn } from '#/lib/utils'
import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { CustomDialog } from '#/presentation/components/shared/dialog/CustomDialog'
import { ControlledInput } from '#/presentation/components/shared/inputs/ControlledInput'
import { createTaraSchema, type TaraSchema } from '#/presentation/schema/crear-pesaje/taraSchema'

const ID_FORMULARIO = 'form-tara-pesaje'

interface TaraPesajeDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    /**
     * Peso ya confirmado por la báscula; es el `peso_bruto` que se va a enviar.
     * `null` mientras la muestra se reestabiliza: no hay nada que guardar.
     */
    pesoBruto: number | null
    /** Segundos que faltan para que cierre la ventana de estabilización. */
    tiempoRestante: number
    /** `unidad_medida` del lote; llega del API en mayúsculas ("LIBRAS"). */
    unidad: string
    /** `complete_name` del supervisor que autorizó con PIN; `null` sin bloqueo. */
    supervisor?: string | null
    /** Hay un `POST /pesajes` en vuelo. */
    guardando: boolean
    onConfirm: (tara: number, observaciones?: string) => void
}

/**
 * Último paso antes de guardar: el operario declara la tara del envase para que
 * el backend pueda calcular el peso neto. El peso bruto ya no se toca acá —es la
 * muestra estabilizada— y se muestra sólo como referencia.
 *
 * Si el peso cambia con el dialog abierto, la báscula invalida la muestra y
 * vuelve a estabilizar: acá eso se ve como el aviso y el botón deshabilitado,
 * hasta que llegue el peso nuevo.
 */
export function TaraPesajeDialog({
    open,
    onOpenChange,
    pesoBruto,
    tiempoRestante,
    unidad,
    supervisor = null,
    guardando,
    onConfirm,
}: TaraPesajeDialogProps) {
    const reestabilizando = pesoBruto === null

    const schema = useMemo(() => createTaraSchema(pesoBruto ?? 0), [pesoBruto])

    const form = useForm<TaraSchema>({
        resolver: zodResolver(schema),
    })

    // Cada pesaje declara su propia tara y su propia nota: al reabrir, los campos
    // arrancan vacíos.
    useEffect(() => {
        if (!open) return
        form.reset({ tara: undefined, observaciones: undefined })
    }, [open])

    // Con un peso bruto nuevo, una tara ya escrita puede haber dejado de ser
    // válida (o de ser inválida): se revalida contra el peso nuevo.
    useEffect(() => {
        if (!open || pesoBruto === null) return
        if (form.getValues('tara') === undefined) return
        void form.trigger('tara')
    }, [open, pesoBruto])

    const onSubmit: SubmitHandler<TaraSchema> = ({ tara, observaciones }) => {
        if (pesoBruto === null) return
        onConfirm(tara, observaciones)
    }

    const tara = form.watch('tara')
    const pesoNeto = pesoBruto === null ? null : pesoBruto - (tara ?? 0)

    return (
        <CustomDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Tara del envase"
            description="El peso neto se calcula con el peso bruto ya confirmado por la báscula."
            icon={Scale}
            footer={
                <>
                    <CustomButton
                        variant="secondary"
                        fullWidth={false}
                        type="button"
                        disabled={guardando}
                        onClick={() => onOpenChange(false)}
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        variant="primary"
                        fullWidth={false}
                        form={ID_FORMULARIO}
                        type="submit"
                        isLoading={guardando}
                        disabled={reestabilizando}
                    >
                        {guardando ? 'Guardando...' : 'Guardar pesaje'}
                    </CustomButton>
                </>
            }
        >
            <form
                id={ID_FORMULARIO}
                className="space-y-4"
                onSubmit={form.handleSubmit(onSubmit)}
            >
                <ControlledInput
                    control={form.control}
                    name="tara"
                    label={`Tara (${unidad})`}
                    className="[&_input]:h-14 [&_input]:text-2xl! [&_input]:font-bold"
                    placeholder="0.00"
                    type="number"
                    valueAsNumber
                    disabled={guardando}
                />

                <ControlledInput
                    control={form.control}
                    name="observaciones"
                    label="Observaciones del pesaje"
                    uppercase
                    placeholder="Ej.: Brix 12, pulpa 8 °C (opcional)"
                    disabled={guardando}
                />

                {reestabilizando && (
                    <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                        El peso cambió — reestabilizando… {tiempoRestante} s
                    </p>
                )}

                <dl className="grid grid-cols-3 divide-x divide-border-ui rounded-2xl border border-border-ui bg-bg-app">
                    <WeightTerm label="Peso bruto" value={pesoBruto} />
                    <WeightTerm label="Tara" sign="−" value={tara ?? 0} />
                    <WeightTerm label="Peso neto" sign="=" value={pesoNeto} highlighted />
                </dl>

                {supervisor !== null && (
                    <p className="text-sm font-semibold text-text-muted">
                        Autorizado por {supervisor}
                    </p>
                )}
            </form>
        </CustomDialog>
    )
}

interface WeightTermProps {
    label: string
    value: number | null
    sign?: string
    highlighted?: boolean
}

function WeightTerm({ label, value, sign, highlighted = false }: WeightTermProps) {
    return (
        <div className="min-w-0 px-2.5 py-3 sm:px-3.5">
            <dt className="text-[13px] text-text-muted">{label}</dt>
            <dd
                className={cn(
                    'text-base whitespace-nowrap tabular-nums sm:text-xl',
                    highlighted ? 'font-extrabold text-brand' : 'font-semibold text-text-main',
                )}
            >
                {value === null ? '—' : `${sign ? `${sign} ` : ''}${value.toFixed(2)}`}
            </dd>
        </div>
    )
}
