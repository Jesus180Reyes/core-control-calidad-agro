import { Suspense, useState, useTransition } from 'react'
import { createFileRoute, redirect, useLocation } from '@tanstack/react-router'

import { ClientesHeader } from '#/presentation/components/clientes/ClientesHeader'
import { ApproveLoteDialog } from '#/presentation/components/lotes/ApproveLoteDialog'
import { RejectLoteDialog } from '#/presentation/components/lotes/RejectLoteDialog'
import { Breadcrumbs, type BreadcrumbItem } from '#/presentation/components/shared/Breadcrumbs'
import { LoadingState } from '#/presentation/components/shared/LoadingState'
import { PesajesFiltersBar } from '#/presentation/views/inspeccion-pesajes/PesajesFiltersBar'
import { LotWeighingsSummary } from '#/presentation/views/inspeccion-pesajes/LotWeighingsSummary'
import { PesajesInspectionView } from '#/presentation/views/inspeccion-pesajes/PesajesInspectionView'
import type { FiltrosPesajes } from '#/presentation/schema/inspeccion-pesajes/filtrosPesajesSchema'
import { Can } from '#/presentation/components/shared/Can'
import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { PERMISSIONS } from '#/presentation/types/auth/permissions'
import { CheckCircle, Trash } from 'lucide-react'

export const Route = createFileRoute(
    '/(portal)/_portal/inspeccion-pesajes-by-lote',
)({
    validateSearch: (search: Record<string, unknown>) => ({
        loteId: Number(search.loteId),
    }),
    beforeLoad: ({ search }) => {
        if (!Number.isInteger(search.loteId)) {
            throw redirect({ to: '/inspeccion-clientes' })
        }
    },
    component: RouteComponent,
})

function RouteComponent() {
    const { loteId } = Route.useSearch()
    const lote = useLocation({ select: (location) => location.state.lote })
    const cliente = useLocation({ select: (location) => location.state.cliente })
    const [rechazoAbierto, setRechazoAbierto] = useState(false)
    const [approveOpen, setApproveOpen] = useState(false)
    const [filtros, setFiltros] = useState<FiltrosPesajes>({})
    const [isPending, startTransition] = useTransition()

    const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Clientes', link: { to: '/inspeccion-clientes' } },
        ...(cliente
            ? [{
                label: cliente.nombre,
                link: {
                    to: '/inspeccion-lotes-by-cliente' as const,
                    search: { clienteId: cliente.id },
                    state: { cliente },
                },
            }]
            : []),
        { label: lote?.nombre_lote ?? 'Pesajes' },
    ]

    return (
        <div className="space-y-6">
            <Breadcrumbs items={breadcrumbs} />

            <ClientesHeader
                titulo={lote?.nombre_lote ?? 'Pesajes registrados'}
                descripcion={
                    lote &&
                    [lote.producto, lote.variedad_o_talla, lote.origen ?? 'Sin origen'].filter(Boolean).join(' · ')
                }
                actions={
                    lote && (
                        <div className="flex flex-wrap gap-3">
                            <Can permission={PERMISSIONS.RECHAZARLOTE}>
                                <CustomButton
                                    fullWidth={false}
                                    variant="secondary"
                                    className="border-red-300! text-red-600! dark:border-red-900! dark:text-red-400!"
                                    icon={<Trash className="size-4" />}
                                    onClick={() => setRechazoAbierto(true)}
                                >
                                    Rechazar lote
                                </CustomButton>
                            </Can>
                            <Can permission={PERMISSIONS.APROBARLOTE}>
                                <CustomButton
                                    fullWidth={false}
                                    icon={<CheckCircle className="size-4" />}
                                    onClick={() => setApproveOpen(true)}
                                >
                                    Aprobar lote
                                </CustomButton>
                            </Can>
                        </div>
                    )
                }
            />

            {lote && (
                <>
                    <ApproveLoteDialog
                        lote={lote}
                        open={approveOpen}
                        onOpenChange={setApproveOpen}
                    />

                    <RejectLoteDialog
                        lote={lote}
                        open={rechazoAbierto}
                        onOpenChange={setRechazoAbierto}
                    />
                </>
            )}

            <Suspense fallback={<LoadingState />}>
                <LotWeighingsSummary loteId={loteId} lote={lote} />
            </Suspense>

            <Suspense fallback={<LoadingState />}>
                <PesajesFiltersBar onApply={(nuevos) => startTransition(() => setFiltros(nuevos))} />
            </Suspense>

            <Suspense fallback={<LoadingState />}>
                <div className={`transition-opacity duration-200 ${isPending ? 'opacity-60' : ''}`}>
                    <PesajesInspectionView loteId={loteId} lote={lote} filtros={filtros} />
                </div>
            </Suspense>
        </div>
    )
}
