import { EmptyValue } from '#/presentation/components/documentos-fiscales/DocumentoFiscalCells'
import {
    DocumentoFiscalSectionCard,
    EMBEDDED_TABLE_CLASS,
} from '#/presentation/components/documentos-fiscales/DocumentoFiscalSectionCard'
import {
    DataTable,
    type DataTableColumns,
} from '#/presentation/components/shared/table/DataTable'
import { formatDate } from '#/presentation/helpers/date/formatDate'
import { useGetDetalleDocumentoFiscal } from '#/presentation/hooks/documentos-fiscales/useGetDetalleDocumentoFiscal'
import type { LoteDocumentoFiscal } from '#/presentation/types/documentos-fiscales/detalle-documento-fiscal-response'

const COLUMNS: DataTableColumns<LoteDocumentoFiscal> = [
    {
        accessorKey: 'nombre_lote',
        header: 'Lote',
        enableSorting: true,
        meta: { cellClassName: 'font-bold whitespace-nowrap' },
    },
    {
        accessorKey: 'aprobado_por',
        header: 'Aprobado por',
        enableSorting: true,
        cell: ({ row }) => (
            <PersonCell
                name={row.original.aprobado_por}
                date={row.original.aprobado_en}
            />
        ),
    },
    {
        accessorKey: 'finalizado_por',
        header: 'Finalizado por',
        enableSorting: true,
        cell: ({ row }) => (
            <PersonCell
                name={row.original.finalizado_por}
                date={row.original.finalizado_en}
            />
        ),
    },
]

interface DocumentoFiscalApprovalsTableProps {
    documentoId: number
}

export function DocumentoFiscalApprovalsTable({
    documentoId,
}: DocumentoFiscalApprovalsTableProps) {
    const { documento } = useGetDetalleDocumentoFiscal({ documentoId })

    if (documento.lotes.length === 0) return null

    return (
        <DocumentoFiscalSectionCard title="Aprobación y cierre">
            <DataTable
                data={documento.lotes}
                columns={COLUMNS}
                getRowId={(lote) => String(lote.lote_id)}
                maxHeight="32rem"
                className={EMBEDDED_TABLE_CLASS}
            />
        </DocumentoFiscalSectionCard>
    )
}

function PersonCell({ name, date }: { name: string | null; date: unknown }) {
    return (
        <>
            <EmptyValue valor={name} />
            <span className="block text-xs text-text-muted">{formatDate(date)}</span>
        </>
    )
}
