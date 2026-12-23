import { cn } from '#/lib/utils'
import {
    DocumentoFiscalSectionCard,
    EMBEDDED_TABLE_CLASS,
} from '#/presentation/components/documentos-fiscales/DocumentoFiscalSectionCard'
import {
    DataTable,
    type DataTableColumns,
} from '#/presentation/components/shared/table/DataTable'
import { formatWeight } from '#/presentation/helpers/number/formatWeight'
import {
    getBilledDifference,
    getBilledTotals,
    getBilledUnit,
} from '#/presentation/hooks/documentos-fiscales/billedWeight'
import { useGetDetalleDocumentoFiscal } from '#/presentation/hooks/documentos-fiscales/useGetDetalleDocumentoFiscal'
import type { LoteDocumentoFiscal } from '#/presentation/types/documentos-fiscales/detalle-documento-fiscal-response'

const COLUMNS: DataTableColumns<LoteDocumentoFiscal> = [
    {
        accessorKey: 'nombre_lote',
        header: 'Lote',
        enableSorting: true,
        cell: ({ row }) => (
            <>
                <span className="font-bold">{row.original.nombre_lote}</span>
                <span className="block text-xs text-text-muted">
                    {[
                        `ID ${row.original.lote_id}`,
                        row.original.producto,
                        row.original.variedad_o_talla,
                    ]
                        .filter(Boolean)
                        .join(' · ')}
                </span>
            </>
        ),
    },
    {
        id: 'cantidad',
        accessorFn: (lote) => Number(lote.cantidad),
        header: 'Facturado',
        enableSorting: true,
        meta: { align: 'right', cellClassName: 'font-semibold whitespace-nowrap' },
        cell: ({ row }) =>
            `${formatWeight(row.original.cantidad)} ${getBilledUnit(row.original)}`,
    },
    {
        id: 'peso_neto_total',
        accessorFn: (lote) => Number(lote.peso_neto_total),
        header: 'Peso neto',
        enableSorting: true,
        meta: { align: 'right', cellClassName: 'whitespace-nowrap' },
        cell: ({ row }) =>
            `${formatWeight(row.original.peso_neto_total)} ${row.original.unidad_medida}`,
    },
    {
        id: 'diferencia',
        header: 'Diferencia',
        meta: { align: 'right', cellClassName: 'whitespace-nowrap' },
        cell: ({ row }) => (
            <DifferenceValue
                difference={getBilledDifference(row.original)}
                unit={row.original.unidad_medida}
            />
        ),
    },
    {
        accessorKey: 'pesajes_activos',
        header: 'Pesajes',
        enableSorting: true,
        meta: { align: 'right' },
    },
]

interface DocumentoFiscalLotesTableProps {
    documentoId: number
}

export function DocumentoFiscalLotesTable({
    documentoId,
}: DocumentoFiscalLotesTableProps) {
    const { documento } = useGetDetalleDocumentoFiscal({ documentoId })

    const totals =
        documento.lotes.length > 1 ? getBilledTotals(documento.lotes) : null

    return (
        <DocumentoFiscalSectionCard
            title="Lotes facturados"
            description="La cantidad del documento contra el peso neto de sus pesajes."
        >
            <DataTable
                data={documento.lotes}
                columns={COLUMNS}
                getRowId={(lote) => String(lote.lote_id)}
                maxHeight="32rem"
                emptyTitle="El documento no tiene lotes"
                emptyDescription="Este documento fiscal se emitió sin lotes asociados."
                className={EMBEDDED_TABLE_CLASS}
            />

            {totals && (
                <dl className="flex flex-wrap justify-end gap-x-8 gap-y-3 border-t border-border-ui bg-bg-app px-6 py-4 text-sm tabular-nums">
                    <div>
                        <dt className="text-xs text-text-muted">Total facturado</dt>
                        <dd className="font-bold text-text-main">
                            {formatWeight(totals.billed)} {totals.unit}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-xs text-text-muted">Total peso neto</dt>
                        <dd className="font-bold text-text-main">
                            {formatWeight(totals.weighed)} {totals.unit}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-xs text-text-muted">Diferencia</dt>
                        <dd>
                            <DifferenceValue
                                difference={totals.difference}
                                unit={totals.unit}
                            />
                        </dd>
                    </div>
                </dl>
            )}
        </DocumentoFiscalSectionCard>
    )
}

interface DifferenceValueProps {
    difference: number | null
    unit: string
}

function DifferenceValue({ difference, unit }: DifferenceValueProps) {
    if (difference === null) {
        return (
            <span
                className="text-text-muted"
                title="La unidad facturada no es la del lote"
            >
                —
            </span>
        )
    }

    const isOverbilled = difference > 0
    const sign = isOverbilled ? '+' : difference < 0 ? '−' : ''

    return (
        <span
            className={cn(
                'font-semibold',
                isOverbilled ? 'text-warning' : 'text-text-main',
            )}
        >
            {sign}
            {formatWeight(Math.abs(difference))} {unit}
            {isOverbilled && ' de más'}
        </span>
    )
}
