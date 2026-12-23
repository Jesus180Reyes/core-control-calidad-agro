import { Suspense } from 'react'
import { createFileRoute, redirect } from '@tanstack/react-router'

import { ClientesHeader } from '#/presentation/components/clientes/ClientesHeader'
import { DocumentoFiscalDetailActions } from '#/presentation/components/documentos-fiscales/DocumentoFiscalDetailActions'
import { LoadingState } from '#/presentation/components/shared/LoadingState'
import { DocumentoFiscalApprovalsTable } from '#/presentation/views/documentos-fiscales/DocumentoFiscalApprovalsTable'
import { DocumentoFiscalImpuestosTable } from '#/presentation/views/documentos-fiscales/DocumentoFiscalImpuestosTable'
import { DocumentoFiscalLotesTable } from '#/presentation/views/documentos-fiscales/DocumentoFiscalLotesTable'
import { DocumentoFiscalSummary } from '#/presentation/views/documentos-fiscales/DocumentoFiscalSummary'
import { DocumentoFiscalVoidedNotice } from '#/presentation/views/documentos-fiscales/DocumentoFiscalVoidedNotice'

export const Route = createFileRoute(
    '/(portal)/_portal/ver-detalles-documento-fiscal',
)({
    validateSearch: (
        search: Record<string, unknown>,
    ): { documentoId: number } => ({
        documentoId: Number(search.documentoId),
    }),
    beforeLoad: ({ search }) => {
        if (!Number.isInteger(search.documentoId)) {
            throw redirect({ to: '/administracion-documentos-fiscales' })
        }
    },
    component: RouteComponent,
})

function RouteComponent() {
    const { documentoId } = Route.useSearch()

    return (
        <div className="space-y-8">
            <ClientesHeader
                backTo="/administracion-documentos-fiscales"
                titulo="Detalle del documento fiscal"
                descripcion="Los importes, los impuestos y los lotes facturados en el documento."
                actions={
                    <Suspense fallback={null}>
                        <DocumentoFiscalDetailActions documentoId={documentoId} />
                    </Suspense>
                }
            />

            <Suspense fallback={<LoadingState />}>
                <div className="space-y-6">
                    <DocumentoFiscalVoidedNotice documentoId={documentoId} />

                    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
                        <DocumentoFiscalSummary
                            documentoId={documentoId}
                            className="xl:order-last"
                        />

                        <div className="min-w-0 space-y-6">
                            <DocumentoFiscalLotesTable documentoId={documentoId} />
                            <DocumentoFiscalImpuestosTable documentoId={documentoId} />
                            <DocumentoFiscalApprovalsTable documentoId={documentoId} />
                        </div>
                    </div>
                </div>
            </Suspense>
        </div>
    )
}
