import { Ban } from 'lucide-react'
import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm, type SubmitHandler } from 'react-hook-form'

import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { CustomDialog } from '#/presentation/components/shared/dialog/CustomDialog'
import { SummaryList } from '#/presentation/components/shared/dialog/SummaryList'
import { ControlledInput } from '#/presentation/components/shared/inputs/ControlledInput'
import { useRechazarCliente } from '#/presentation/hooks/clientes/useRechazarCliente'
import { rechazarClienteSchema, type RechazarClienteSchema } from '#/presentation/schema/rechazar-cliente/rechazarClienteSchema'
import type { Cliente } from '#/presentation/types/clientes/clientes.types'

interface RejectClienteDialogProps {
    cliente: Cliente
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function RejectClienteDialog({
    cliente,
    open,
    onOpenChange,
}: RejectClienteDialogProps) {
    const { mutate: rechazarCliente, isPending, isSuccess, reset } = useRechazarCliente({ clienteId: cliente.id })

    const form = useForm<RechazarClienteSchema>({
        resolver: zodResolver(rechazarClienteSchema),
    })

    const onSubmit: SubmitHandler<RechazarClienteSchema> = (data) => {
        rechazarCliente(data)
    }

    useEffect(() => {
        if (!isSuccess) return
        onOpenChange(false)
        reset()
    }, [isSuccess])

    useEffect(() => {
        if (open) return
        form.reset()
    }, [open])

    return (
        <CustomDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Rechazar cliente"
            description={cliente.nombre}
            icon={Ban}
            tone="danger"
            showCloseButton
            size="md"
            footer={
                <>
                    <CustomButton
                        variant="secondary"
                        fullWidth={false}
                        onClick={() => onOpenChange(false)}
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        variant="danger"
                        fullWidth={false}
                        form="form-rechazar-cliente"
                        type="submit"
                        disabled={isPending}
                        isLoading={isPending}
                    >
                        {isPending ? 'Rechazando...' : 'Rechazar cliente'}
                    </CustomButton>
                </>
            }
        >
            <FormProvider {...form}>
                <form
                    className="space-y-4"
                    id="form-rechazar-cliente"
                    onSubmit={form.handleSubmit(onSubmit)}
                >
                    <SummaryList items={[
                        { label: 'Producto', value: cliente.producto ?? '—' },
                        { label: 'ID', value: cliente.id },
                    ]} />

                    <ControlledInput
                        control={form.control}
                        name="motivo"
                        label="Motivo del rechazo"
                        placeholder="Motivo del rechazo"
                        type="text"
                        uppercase
                    />

                    <p className="text-sm text-text-muted">
                        El cliente queda fuera de la inspección. Esta acción no se puede deshacer.
                    </p>
                </form>
            </FormProvider>
        </CustomDialog>
    )
}
