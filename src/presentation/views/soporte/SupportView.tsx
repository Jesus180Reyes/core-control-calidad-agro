import { Suspense, useState } from 'react'
import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { UserPlus } from 'lucide-react'

import { Button } from '#/components/ui/button'
import { ClientesHeader } from '#/presentation/components/clientes/ClientesHeader'
import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { ErrorBoundary } from '#/presentation/components/shared/ErrorBoundary'
import { LoadingState } from '#/presentation/components/shared/LoadingState'
import { CreateUserDialog } from '#/presentation/components/soporte/CreateUserDialog'
import { LeaveSecretDialog } from '#/presentation/components/soporte/LeaveSecretDialog'
import { useSupportPanel } from '#/presentation/hooks/soporte/useSupportPanel'
import { SupportWorkspace } from './SupportWorkspace'

export function SupportView() {
    const { reset: limpiarErrorDeQuery } = useQueryErrorResetBoundary()
    const supportPanel = useSupportPanel()
    const [createOpen, setCreateOpen] = useState(false)

    return (
        <div className="space-y-8">
            <ClientesHeader
                titulo="Soporte"
                descripcion="Usuarios activos del sistema."
                actions={
                    <CustomButton
                        fullWidth={false}
                        icon={<UserPlus className="size-4" />}
                        disabled={supportPanel.locked}
                        onClick={() => setCreateOpen(true)}
                    >
                        Crear usuario
                    </CustomButton>
                }
            />

            <LeaveSecretDialog locked={supportPanel.locked} />

            <ErrorBoundary
                fallback={(error, reset) => (
                    <div className="space-y-4 rounded-[28px] border border-dashed border-border-ui p-12 text-center">
                        <p className="font-bold text-text-main">No se pudieron cargar los usuarios</p>
                        <p className="text-sm text-text-muted">{error.message}</p>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                                limpiarErrorDeQuery()
                                reset()
                            }}
                        >
                            Reintentar
                        </Button>
                    </div>
                )}
            >
                <Suspense fallback={<LoadingState />}>
                    <CreateUserDialog open={createOpen} onOpenChange={setCreateOpen} />
                    <SupportWorkspace {...supportPanel} />
                </Suspense>
            </ErrorBoundary>
        </div>
    )
}
