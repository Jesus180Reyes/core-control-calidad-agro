import { ArrowLeft, UserRound } from 'lucide-react'

import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'
import { EmptyState } from '#/presentation/components/shared/EmptyState'
import { SupportUserCard } from '#/presentation/components/soporte/SupportUserCard'
import { useGetCatalogosUsuarios } from '#/presentation/hooks/catalogos/useGetCatalogosUsuarios'
import type { useSupportPanel } from '#/presentation/hooks/soporte/useSupportPanel'
import { SupportUserList } from './SupportUserList'

const CARD_STYLES = 'rounded-2xl border border-border-ui bg-surface shadow-clay-card'

type SupportWorkspaceProps = ReturnType<typeof useSupportPanel>

export function SupportWorkspace({
    selectedId,
    locked,
    setLocked,
    selectUser,
    closePanel,
}: SupportWorkspaceProps) {
    const { usuarios } = useGetCatalogosUsuarios()
    const selectedUser = usuarios.find((user) => user.id === selectedId)

    return (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <section aria-label="Usuarios" className={cn(CARD_STYLES, selectedUser && 'hidden lg:block')}>
                <SupportUserList
                    users={usuarios}
                    selectedId={selectedId}
                    locked={locked}
                    onSelect={selectUser}
                />
            </section>

            {selectedUser ? (
                <section aria-label="Ficha" className={cn(CARD_STYLES, 'space-y-5 p-5 sm:p-7')}>
                    <Button
                        type="button"
                        variant="ghost"
                        disabled={locked}
                        onClick={closePanel}
                        className="-ml-2 h-11 lg:hidden"
                    >
                        <ArrowLeft />
                        Volver a la lista
                    </Button>

                    <SupportUserCard key={selectedUser.id} user={selectedUser} onLockChange={setLocked} />
                </section>
            ) : (
                <EmptyState
                    className="hidden lg:block"
                    icon={<UserRound className="size-8" />}
                    title="Elija un usuario"
                    description="Su ficha y las acciones aparecen acá."
                />
            )}
        </div>
    )
}
