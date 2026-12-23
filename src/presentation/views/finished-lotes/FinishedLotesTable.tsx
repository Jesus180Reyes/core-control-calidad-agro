import { useState } from 'react'
import { FileDown, Sparkles } from 'lucide-react'

import { Button } from '#/components/ui/button'
import { LotStatusBadge } from '#/presentation/components/lotes/LotStatusBadge'
import { DownloadFormatDialog } from '#/presentation/components/shared/dialog/DownloadFormatDialog'
import {
    DataTable,
    HIDE_BELOW_LG,
    type DataTableColumns,
} from '#/presentation/components/shared/table/DataTable'
import { formatDate } from '#/presentation/helpers/date/formatDate'
import { formatWeight } from '#/presentation/helpers/number/formatWeight'
import type { FinishedLote } from '#/presentation/types/lotes/lotes.types'
import type { ReportFormat } from '#/presentation/types/reportes/reportes.types'

const ACTION_STYLES = 'h-11 rounded-xl px-3 font-semibold md:h-9'
const WIDE_META = { headerClassName: `${HIDE_BELOW_LG} px-4`, cellClassName: `${HIDE_BELOW_LG} px-4` }

interface TraceProps {
    label: string
    person: string | null
    date: string | null
}

function Trace({ label, person, date }: TraceProps) {
    return (
        <div>
            <p className="text-xs text-text-muted lg:sr-only">{label}</p>
            <p className={person ? 'font-semibold' : 'text-text-muted'}>{person ?? 'Sin registro'}</p>
            {date && <p className="text-xs text-text-muted">{formatDate(date)}</p>}
        </div>
    )
}

function Status({ lote }: { lote: FinishedLote }) {
    return (
        <div className="space-y-1">
            <LotStatusBadge estado={lote.estado} />
            <p className="text-xs text-text-muted">Etapa: {lote.etapa}</p>
        </div>
    )
}

interface FinishedLotesTableProps {
    lotes: FinishedLote[]
    filtered: boolean
    onDownloadActa: (lote: FinishedLote, formato: ReportFormat) => void
    downloadingLotId: number | null
    onAiSummary: (lote: FinishedLote) => void
    summarizingLotId?: number
}

export function FinishedLotesTable({
    lotes,
    filtered,
    onDownloadActa,
    downloadingLotId,
    onAiSummary,
    summarizingLotId,
}: FinishedLotesTableProps) {
    const [actaLot, setActaLot] = useState<FinishedLote | null>(null)

    const columns: DataTableColumns<FinishedLote> = [
        {
            accessorKey: 'nombre_lote',
            header: 'Lote',
            enableSorting: true,
            meta: { headerClassName: 'px-4 lg:px-6', cellClassName: 'px-4 whitespace-normal lg:px-6' },
            cell: ({ row: { original: lote } }) => (
                <>
                    <p className="font-bold">{lote.nombre_lote}</p>
                    <p className="text-xs text-text-muted">
                        {lote.producto} · {lote.variedad_o_talla ?? 'Sin variedad o talla'}
                    </p>
                    <p className="text-xs text-text-muted tabular-nums">
                        {formatWeight(lote.peso_minimo)} – {formatWeight(lote.peso_maximo)}{' '}
                        {lote.unidad_medida.toLowerCase()} · ideal {formatWeight(lote.peso_ideal)}
                    </p>
                    <div className="mt-2 space-y-2 lg:hidden">
                        <p className="text-xs text-text-muted">{lote.origen ?? 'Sin origen'}</p>
                        <Status lote={lote} />
                        <Trace label="Aprobado por" person={lote.aprobado_por} date={lote.aprobado_en} />
                        <Trace label="Finalizado por" person={lote.finalizado_por} date={lote.finalizado_en} />
                    </div>
                </>
            ),
        },
        {
            accessorKey: 'origen',
            header: 'Origen',
            enableSorting: true,
            meta: WIDE_META,
            cell: ({ row }) => row.original.origen ?? <span className="text-text-muted">Sin origen</span>,
        },
        {
            accessorKey: 'estado',
            header: 'Estado',
            meta: WIDE_META,
            cell: ({ row }) => <Status lote={row.original} />,
        },
        {
            accessorKey: 'aprobado_en',
            header: 'Aprobado por',
            enableSorting: true,
            meta: WIDE_META,
            cell: ({ row: { original: lote } }) => (
                <Trace label="Aprobado por" person={lote.aprobado_por} date={lote.aprobado_en} />
            ),
        },
        {
            accessorKey: 'finalizado_en',
            header: 'Finalizado por',
            enableSorting: true,
            meta: WIDE_META,
            cell: ({ row: { original: lote } }) => (
                <Trace label="Finalizado por" person={lote.finalizado_por} date={lote.finalizado_en} />
            ),
        },
        {
            id: 'acciones',
            header: 'Acciones',
            meta: { align: 'right', headerClassName: 'px-4', cellClassName: 'px-4 py-2' },
            cell: ({ row: { original: lote } }) => (
                <div className="flex flex-col items-stretch gap-2 xl:flex-row xl:justify-end">
                    <Button
                        variant="outline"
                        className={ACTION_STYLES}
                        disabled={downloadingLotId === lote.id}
                        aria-label={`Descargar acta de entrega de ${lote.nombre_lote}`}
                        onClick={() => setActaLot(lote)}
                    >
                        <FileDown />
                        Acta
                    </Button>
                    <Button
                        variant="outline"
                        className={ACTION_STYLES}
                        disabled={summarizingLotId === lote.id}
                        aria-label={`Ver resumen del lote ${lote.nombre_lote}`}
                        onClick={() => onAiSummary(lote)}
                    >
                        <Sparkles />
                        Resumen
                    </Button>
                </div>
            ),
        },
    ]

    return (
        <>
            <DataTable
                data={lotes}
                columns={columns}
                getRowId={(lote) => String(lote.id)}
                maxHeight="36rem"
                emptyTitle={
                    filtered
                        ? 'Ningún lote coincide con los filtros'
                        : 'Este cliente no tiene lotes finalizados'
                }
                emptyDescription={
                    filtered
                        ? 'Probá con otros filtros o limpialos para ver todos los lotes finalizados.'
                        : 'Todavía no hay lotes aprobados y finalizados para este cliente.'
                }
            />

            <DownloadFormatDialog
                open={actaLot !== null}
                onOpenChange={(open) => !open && setActaLot(null)}
                title="Descargar acta de entrega"
                description={`Elegí en qué formato querés el acta del lote "${actaLot?.nombre_lote ?? ''}".`}
                onSelectFormat={(formato) => {
                    if (!actaLot) return
                    onDownloadActa(actaLot, formato)
                    setActaLot(null)
                }}
            />
        </>
    )
}
