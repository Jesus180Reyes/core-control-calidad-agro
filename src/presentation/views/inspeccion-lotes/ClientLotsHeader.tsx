import { Suspense, useState, type ReactNode } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { Pencil } from 'lucide-react'

import { cn } from '#/lib/utils'
import { EditClienteDialog } from '#/presentation/components/inspeccion-clientes/EditClienteDialog'
import { Breadcrumbs } from '#/presentation/components/shared/Breadcrumbs'
import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { Can } from '#/presentation/components/shared/Can'
import { useInspectedClient } from '#/presentation/hooks/inspeccion-clientes/useInspectedClient'
import { PERMISSIONS } from '#/presentation/types/auth/permissions'
import type { Cliente } from '#/presentation/types/clientes/clientes.types'

const TABS = [
    { label: 'Registrados', to: '/inspeccion-lotes-by-cliente' },
    { label: 'Finalizados', to: '/clientes-finalizados' },
] as const

interface ClientLotsHeaderProps {
    clienteId: number
    actions?: ReactNode
}

export function ClientLotsHeader({ clienteId, actions }: ClientLotsHeaderProps) {
    const stateClient = useLocation({ select: (location) => location.state.cliente })
    const pathname = useLocation({ select: (location) => location.pathname })

    return (
        <div className="space-y-6">
            <Suspense fallback={<ClientDetails cliente={stateClient} actions={actions} />}>
                <LoadedClientDetails clienteId={clienteId} fallback={stateClient} actions={actions} />
            </Suspense>

            <nav
                aria-label="Lotes del cliente"
                className="inline-flex max-w-full gap-1 rounded-2xl border border-border-ui bg-muted p-1"
            >
                {TABS.map(({ label, to }) => (
                    <Link
                        key={to}
                        to={to}
                        search={{ clienteId }}
                        state={{ cliente: stateClient }}
                        replace
                        aria-current={pathname === to ? 'page' : undefined}
                        className={cn(
                            'inline-flex h-11 items-center rounded-xl px-5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40',
                            pathname === to
                                ? 'bg-surface text-text-main shadow-sm'
                                : 'text-text-muted hover:text-text-main',
                        )}
                    >
                        {label}
                    </Link>
                ))}
            </nav>
        </div>
    )
}

interface LoadedClientDetailsProps {
    clienteId: number
    fallback?: Cliente
    actions?: ReactNode
}

function LoadedClientDetails({ clienteId, fallback, actions }: LoadedClientDetailsProps) {
    const cliente = useInspectedClient(clienteId) ?? fallback

    return <ClientDetails cliente={cliente} actions={actions} />
}

function ClientDetails({ cliente, actions }: { cliente?: Cliente; actions?: ReactNode }) {
    const [editing, setEditing] = useState(false)
    const name = cliente?.nombre ?? 'Lotes del cliente'

    const details = [
        { label: 'Producto', value: cliente?.producto },
        { label: 'Código de exportación', value: cliente?.codigo_exportacion },
        { label: 'Teléfono', value: cliente?.telefono },
        { label: 'Planta', value: cliente?.direccion_planta },
    ]

    return (
        <header className="space-y-5">
            <Breadcrumbs items={[{ label: 'Clientes', link: { to: '/inspeccion-clientes' } }, { label: name }]} />

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <h1 className="text-[26px] font-black leading-tight tracking-tight text-text-main sm:text-3xl">
                    {name}
                </h1>

                <div className="flex shrink-0 flex-wrap gap-3">
                    {cliente && (
                        <Can permission={PERMISSIONS.EDITARCLIENTE}>
                            <CustomButton
                                variant="secondary"
                                fullWidth={false}
                                icon={<Pencil className="size-4" />}
                                onClick={() => setEditing(true)}
                            >
                                Editar Cliente
                            </CustomButton>
                        </Can>
                    )}
                    {actions}
                </div>
            </div>

            {cliente && (
                <>
                    <dl className="flex flex-wrap gap-x-12 gap-y-4">
                        {details.map(({ label, value }) => (
                            <div key={label} className="space-y-0.5">
                                <dt className="text-xs text-text-muted">{label}</dt>
                                <dd className="text-sm font-semibold text-text-main">{value || '—'}</dd>
                            </div>
                        ))}
                    </dl>

                    <EditClienteDialog cliente={cliente} open={editing} onOpenChange={setEditing} />
                </>
            )}
        </header>
    )
}
