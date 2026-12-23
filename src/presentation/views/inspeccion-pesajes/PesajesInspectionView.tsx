import { PesajeRowActions } from '#/presentation/components/inspeccion-pesajes/PesajeRowActions'
import { QualityStatusBadge } from '#/presentation/components/pesajes/PesajeCells'
import {
    DataTable,
    HIDE_BELOW_LG,
    type DataTableColumns,
} from '#/presentation/components/shared/table/DataTable'
import { cn } from '#/lib/utils'
import { formatDate } from '#/presentation/helpers/date/formatDate'
import { formatWeight } from '#/presentation/helpers/number/formatWeight'
import { formatDeviation } from '#/presentation/helpers/weight/summarizeWeighings'
import { useGetInspeccionPesajes } from '#/presentation/hooks/inspeccion-pesajes/useInspeccionPesajes'
import type { FiltrosPesajes } from '#/presentation/schema/inspeccion-pesajes/filtrosPesajesSchema'
import type { Lote } from '#/presentation/types/lotes/lotes.types'
import type { PesajeData } from '#/presentation/types/pesajes/pesajesResponse'

const TIGHT = 'px-3 lg:px-4'
const WIDE = `${HIDE_BELOW_LG} px-4`

function createColumns(lote?: Lote): DataTableColumns<PesajeData> {
    const columns: DataTableColumns<PesajeData> = [
        {
            accessorKey: 'created_at',
            header: 'Fecha',
            enableSorting: true,
            meta: { headerClassName: 'px-4 lg:px-6', cellClassName: 'px-4 whitespace-normal lg:px-6 lg:whitespace-nowrap' },
            cell: ({ row: { original: pesaje } }) => (
                <>
                    <p className="font-bold">{formatDate(pesaje.created_at)}</p>
                    <p className="text-xs text-text-muted tabular-nums lg:hidden">
                        ID {pesaje.id} · Bruto {formatWeight(pesaje.peso_bruto)} · Tara {formatWeight(pesaje.tara)}
                    </p>
                    <p className="text-xs text-text-muted lg:hidden">{pesaje.usuario}</p>
                </>
            ),
        },
        {
            accessorKey: 'id',
            header: 'ID',
            enableSorting: true,
            meta: { align: 'right', headerClassName: WIDE, cellClassName: WIDE },
        },
        {
            accessorKey: 'peso_bruto',
            header: 'Bruto',
            enableSorting: true,
            meta: { align: 'right', headerClassName: WIDE, cellClassName: WIDE },
            cell: ({ row }) => formatWeight(row.original.peso_bruto),
        },
        {
            accessorKey: 'tara',
            header: 'Tara',
            meta: { align: 'right', headerClassName: WIDE, cellClassName: WIDE },
            cell: ({ row }) => formatWeight(row.original.tara),
        },
        {
            accessorKey: 'peso_neto',
            header: 'Neto',
            enableSorting: true,
            meta: { align: 'right', headerClassName: TIGHT, cellClassName: `${TIGHT} font-extrabold` },
            cell: ({ row }) => formatWeight(row.original.peso_neto),
        },
        {
            id: 'desvio',
            header: 'Desvío',
            meta: { align: 'right', headerClassName: WIDE, cellClassName: WIDE },
            cell: ({ row: { original: pesaje } }) => (
                <span className={cn(pesaje.fuera_de_rango && 'font-semibold text-red-600 dark:text-red-400')}>
                    {lote && formatDeviation(pesaje.peso_neto, lote.peso_ideal)}
                </span>
            ),
        },
        {
            accessorKey: 'estado_calidad',
            header: 'Estado',
            enableSorting: true,
            meta: { headerClassName: TIGHT, cellClassName: TIGHT },
            cell: ({ row }) => <QualityStatusBadge pesaje={row.original} />,
        },
        {
            accessorKey: 'usuario',
            header: 'Usuario',
            enableSorting: true,
            meta: { headerClassName: WIDE, cellClassName: WIDE },
        },
        {
            id: 'acciones',
            header: () => <span className="sr-only">Acciones</span>,
            meta: { align: 'right', headerClassName: 'px-2 lg:px-4', cellClassName: 'px-2 py-2 lg:px-4' },
            cell: ({ row }) => <PesajeRowActions pesaje={row.original} />,
        },
    ]

    return columns.filter(({ id }) => id !== 'desvio' || lote)
}

interface PesajesInspectionViewProps {
    loteId: number
    lote?: Lote
    filtros: FiltrosPesajes
}

export function PesajesInspectionView({ loteId, lote, filtros }: PesajesInspectionViewProps) {
    const { pesajes } = useGetInspeccionPesajes({ loteId, filtros })
    const filtered = Object.values(filtros).some((value) => value !== undefined)

    return (
        <DataTable
            data={pesajes}
            columns={createColumns(lote)}
            getRowId={(pesaje) => String(pesaje.id)}
            defaultSorting={[{ id: 'created_at', desc: true }]}
            maxHeight="36rem"
            emptyTitle={filtered ? 'Ningún pesaje coincide con los filtros' : 'Este lote no tiene pesajes'}
            emptyDescription={
                filtered
                    ? 'Probá con otros filtros o limpialos para ver todos los pesajes.'
                    : 'Todavía no se registraron pesajes para este lote.'
            }
        />
    )
}
