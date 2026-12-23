import { useEffect, useRef, useState } from 'react'
import { Lock } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { WeightRangeBar } from '#/presentation/components/control-calidad/WeightRangeBar'
import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { CustomDialog } from '#/presentation/components/shared/dialog/CustomDialog'
import { PinInput } from '#/presentation/components/shared/inputs/PinInput'

const LARGO_PIN = 4
const ID_FORMULARIO = 'form-bloqueo-critico'
const ID_PIN = 'pin-supervisor'

interface BloqueoCriticoDialogProps {
    isOpen: boolean
    weight: number
    min: number
    max: number
    unit: string
    onAutorizar: (pin: string) => boolean | Promise<boolean> | void
    onRechazar: () => void
}

export function BloqueoCriticoDialog({
    isOpen,
    weight,
    min,
    max,
    unit,
    onAutorizar,
    onRechazar,
}: BloqueoCriticoDialogProps) {
    const [pin, setPin] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [validando, setValidando] = useState(false)
    const pinRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!isOpen) return
        setPin('')
        setError(null)
        setValidando(false)
    }, [isOpen])

    const rechazarPin = (mensaje: string) => {
        setError(mensaje)
        setPin('')
        pinRef.current?.focus()
    }

    const autorizar = async () => {
        if (pin.length < LARGO_PIN || validando) return

        setValidando(true)
        try {
            const esValido = await onAutorizar(pin)
            // Con el PIN válido el PIN se conserva: si el guardado falló, el
            // dialog sigue abierto y el operario reintenta sin volver a tipearlo.
            // El reset al reabrir lo hace el efecto de `isOpen`.
            if (esValido === false) rechazarPin('El PIN ingresado es incorrecto.')
        } catch {
            rechazarPin('Error al validar el PIN. Intente de nuevo.')
        } finally {
            setValidando(false)
        }
    }

    return (
        <CustomDialog
            open={isOpen}
            onOpenChange={() => { }}
            title="Bloqueo Crítico"
            description="Peso fuera de los límites de tolerancia. Se requiere autorización de supervisión para continuar."
            icon={Lock}
            tone="danger"
            showCloseButton={false}
            footer={
                <>
                    <CustomButton
                        type="button"
                        variant="secondary"
                        fullWidth={false}
                        disabled={validando}
                        onClick={onRechazar}
                    >
                        Rechazar Pesaje
                    </CustomButton>
                    <CustomButton
                        type="submit"
                        form={ID_FORMULARIO}
                        variant="danger"
                        fullWidth={false}
                        isLoading={validando}
                        disabled={pin.length < LARGO_PIN}
                    >
                        Autorizar Lote
                    </CustomButton>
                </>
            }
        >
            <form
                id={ID_FORMULARIO}
                className="space-y-5"
                onSubmit={(e) => {
                    e.preventDefault()
                    autorizar()
                }}
            >
                <div className="space-y-2">
                    <p className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-4xl leading-none font-extrabold tabular-nums text-red-700 dark:text-red-400">
                            {weight.toFixed(2)}
                        </span>
                        <span className="text-sm font-semibold text-text-main">
                            {unit}, {Math.max(0, weight - max).toFixed(2)} sobre el máximo
                        </span>
                    </p>
                    <WeightRangeBar weight={weight} min={min} max={max} />
                </div>

                <div className="space-y-2">
                    <Label htmlFor={ID_PIN} className="text-text-muted">PIN de supervisor</Label>

                    <PinInput
                        id={ID_PIN}
                        ref={pinRef}
                        value={pin}
                        onChange={(valor) => {
                            setPin(valor)
                            if (error) setError(null)
                        }}
                        length={LARGO_PIN}
                        invalid={error !== null}
                        autoFocus
                        masked
                    />

                    {error && (
                        <p role="alert" className="text-sm font-semibold text-red-700 dark:text-red-400">
                            {error}
                        </p>
                    )}
                </div>

                <p className="text-[13px] text-text-muted">
                    Esta acción será registrada en el historial de auditoría permanente.
                </p>
            </form>
        </CustomDialog>
    )
}
