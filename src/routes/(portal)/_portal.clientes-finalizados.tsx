import { Suspense, useState, useTransition } from 'react'
import { createFileRoute, redirect, useLocation } from '@tanstack/react-router'

import { ClientLotsHeader } from '#/presentation/views/inspeccion-lotes/ClientLotsHeader'
import { FinishedLotesReportButton } from '#/presentation/components/lotes/FinishedLotesReportButton'
import { LoadingState } from '#/presentation/components/shared/LoadingState'
import type { FiltrosLotesFinalizados } from '#/presentation/schema/finished-lotes/filtrosLotesFinalizadosSchema'
import { FinishedLotesFiltersBar } from '#/presentation/views/finished-lotes/FinishedLotesFiltersBar'
import { FinishedLotesView } from '#/presentation/views/finished-lotes/FinishedLotesView'

export const Route = createFileRoute('/(portal)/_portal/clientes-finalizados')({
    validateSearch: (search: Record<string, unknown>) => ({
        clienteId: Number(search.clienteId),
    }),
    beforeLoad: ({ search }) => {
        if (!Number.isInteger(search.clienteId)) {
            throw redirect({ to: '/inspeccion-clientes' })
        }
    },
    component: RouteComponent,
})

function RouteComponent() {
    const { clienteId } = Route.useSearch()
    const cliente = useLocation({ select: (location) => location.state.cliente })
    const [filtros, setFiltros] = useState<FiltrosLotesFinalizados>({})
    const [isPending, startTransition] = useTransition()

    return (
        <div className="space-y-6">
            <ClientLotsHeader
                clienteId={clienteId}
                actions={
                    <FinishedLotesReportButton clienteId={clienteId} nombreCliente={cliente?.nombre} />
                }
            />

            <Suspense fallback={<LoadingState />}>
                <FinishedLotesFiltersBar
                    onApply={(nuevos) => startTransition(() => setFiltros(nuevos))}
                />
            </Suspense>

            <Suspense fallback={<LoadingState />}>
                <div className={`transition-opacity duration-200 ${isPending ? 'opacity-60' : ''}`}>
                    <FinishedLotesView clienteId={clienteId} filtros={filtros} />
                </div>
            </Suspense>
        </div>
    )
}
