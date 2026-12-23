import { useForm } from 'react-hook-form'
import { Link } from '@tanstack/react-router'
import { Search } from 'lucide-react'

import { buttonVariants } from '#/components/ui/button'
import { LotStatusBadge } from '#/presentation/components/lotes/LotStatusBadge'
import { LotWeightRange } from '#/presentation/components/lotes/LotWeightRange'
import { ControlledInput } from '#/presentation/components/shared/inputs/ControlledInput'
import {
    DataTable,
    HIDE_BELOW_LG,
    type DataTableColumns,
} from '#/presentation/components/shared/table/DataTable'
import { matchesSearch } from '#/presentation/helpers/text/matchesSearch'
import { useInspeccionLotes } from '#/presentation/hooks/inspeccion-lotes/useInspeccionLotes'
import type { Cliente } from '#/presentation/types/clientes/clientes.types'
import type { Lote } from '#/presentation/types/lotes/lotes.types'

function createColumns(cliente?: Cliente): DataTableColumns<Lote> {
    return [
        {
            accessorKey: 'nombre_lote',
            header: 'Lote',
            enableSorting: true,
            meta: { cellClassName: 'px-4 whitespace-normal lg:px-6', headerClassName: 'px-4 lg:px-6' },
            cell: ({ row: { original: lote } }) => (
                <>
                    <p className="font-bold">{lote.nombre_lote}</p>
                    <p className="text-xs text-text-muted">
                        {lote.producto} · {lote.variedad_o_talla ?? 'Sin variedad o talla'}
                    </p>
                    <div className="mt-2 space-y-2 lg:hidden">
                        <p className="text-xs text-text-muted">{lote.origen ?? 'Sin origen'}</p>
                        <LotWeightRange lote={lote} className="min-w-0 max-w-60" />
                        <LotStatusBadge estado={lote.estado} />
                    </div>
                </>
            ),
        },
        {
            accessorKey: 'origen',
            header: 'Origen',
            enableSorting: true,
            meta: { headerClassName: HIDE_BELOW_LG, cellClassName: HIDE_BELOW_LG },
            cell: ({ row }) => row.original.origen ?? <span className="text-text-muted">Sin origen</span>,
        },
        {
            id: 'rango',
            header: 'Rango de peso',
            meta: { headerClassName: HIDE_BELOW_LG, cellClassName: HIDE_BELOW_LG },
            cell: ({ row }) => <LotWeightRange lote={row.original} />,
        },
        {
            accessorKey: 'estado',
            header: 'Estado',
            enableSorting: true,
            meta: { headerClassName: HIDE_BELOW_LG, cellClassName: HIDE_BELOW_LG },
            cell: ({ row }) => <LotStatusBadge estado={row.original.estado} />,
        },
        {
            id: 'acciones',
            header: 'Acciones',
            meta: { align: 'right', cellClassName: 'px-4 py-2 lg:px-6', headerClassName: 'px-4 lg:px-6' },
            cell: ({ row: { original: lote } }) => (
                <Link
                    to="/inspeccion-pesajes-by-lote"
                    search={{ loteId: lote.id }}
                    state={{ lote, cliente }}
                    aria-label={`Ver pesajes de ${lote.nombre_lote}`}
                    className={buttonVariants({
                        variant: 'outline',
                        className: 'h-11 rounded-xl px-3.5 font-semibold md:h-9',
                    })}
                >
                    Ver pesajes
                </Link>
            ),
        },
    ]
}

interface LotesInspectionViewProps {
    clienteId: number
    cliente?: Cliente
}

export function LotesInspectionView({ clienteId, cliente }: LotesInspectionViewProps) {
    const { lotes } = useInspeccionLotes({ clienteId })
    const form = useForm<{ search: string }>({ defaultValues: { search: '' } })
    const search = form.watch('search')
    const visibleLots = lotes.filter((lote) => matchesSearch(lote.nombre_lote, search))

    return (
        <div className="space-y-4">
            {lotes.length > 0 && (
                <ControlledInput
                    control={form.control}
                    name="search"
                    label="Nombre de lote"
                    hideLabel
                    placeholder="Buscar por nombre de lote..."
                    autoComplete="off"
                    icon={<Search className="size-4" />}
                    className="sm:max-w-md"
                />
            )}

            <DataTable
                data={visibleLots}
                columns={createColumns(cliente)}
                getRowId={(lote) => String(lote.id)}
                maxHeight="36rem"
                emptyTitle={lotes.length === 0 ? 'Este cliente no tiene lotes' : 'Ningún lote coincide con la búsqueda'}
                emptyDescription={
                    lotes.length === 0
                        ? 'Todavía no hay lotes registrados para este cliente.'
                        : 'Probá con otro nombre de lote.'
                }
            />
        </div>
    )
}
