import { useBlocker } from '@tanstack/react-router'
import { TriangleAlert } from 'lucide-react'

import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { CustomDialog } from '#/presentation/components/shared/dialog/CustomDialog'

export function LeaveSecretDialog({ locked }: { locked: boolean }) {
    const { status, proceed, reset } = useBlocker({
        shouldBlockFn: ({ next }) => locked && next.pathname !== '/login',
        enableBeforeUnload: () => locked,
        withResolver: true,
    })

    return (
        <CustomDialog
            open={status === 'blocked'}
            onOpenChange={(open) => !open && reset?.()}
            title="¿Salir de Soporte?"
            icon={TriangleAlert}
            tone="warning"
            footer={
                <>
                    <CustomButton variant="secondary" onClick={() => proceed?.()}>
                        Salir igual
                    </CustomButton>
                    <CustomButton onClick={() => reset?.()}>Quedarme</CustomButton>
                </>
            }
        >
            <p className="text-sm text-text-muted">
                La contraseña o el PIN que se generó no se puede volver a consultar. Entréguelo antes de salir.
            </p>
        </CustomDialog>
    )
}
