import { Link } from '@tanstack/react-router'

import { buttonVariants } from '#/components/ui/button'
import { ClientRowActions } from '#/presentation/components/inspeccion-clientes/ClientRowActions'
import { Can } from '#/presentation/components/shared/Can'
import { getInitials } from '#/presentation/components/shared/getInitials'
import {
    DataTable,
    HIDE_BELOW_LG,
    type DataTableColumns,
} from '#/presentation/components/shared/table/DataTable'
import { PaginationBar } from '#/presentation/components/shared/table/PaginationBar'
import { useClientInspection } from '#/presentation/hooks/inspeccion-clientes/useClientInspection'
import type { FiltrosClientes } from '#/presentation/schema/inspeccion-clientes/filtrosClientesSchema'
import { PERMISSIONS } from '#/presentation/types/auth/permissions'
import type { Cliente } from '#/presentation/types/clientes/clientes.types'

function Dato({ valor }: { valor: string | null }) {
    if (!valor) return <span className="text-text-muted">—</span>

    return <>{valor}</>
}

const WIDE_META = { headerClassName: HIDE_BELOW_LG, cellClassName: HIDE_BELOW_LG }

const COLUMNS: DataTableColumns<Cliente> = [
    {
        accessorKey: 'nombre',
        header: 'Cliente',
        enableSorting: true,
        meta: { headerClassName: 'px-4 lg:px-6', cellClassName: 'px-4 py-3 whitespace-normal lg:px-6' },
        cell: ({ row: { original: cliente } }) => (
            <div className="flex items-center gap-3">
                <span
                    aria-hidden
                    className="hidden size-10 shrink-0 place-items-center rounded-xl bg-brand/12 text-xs font-black text-brand sm:grid"
                >
                    {getInitials(cliente.nombre)}
                </span>
                <div className="min-w-0">
                    <p className="font-bold">{cliente.nombre}</p>
                    <p className="text-xs text-text-muted">{cliente.direccion_planta || 'Sin dirección registrada'}</p>
                    <p className="text-xs text-text-muted lg:hidden">
                        {[cliente.producto, cliente.codigo_exportacion, cliente.telefono].filter(Boolean).join(' · ')}
                    </p>
                </div>
            </div>
        ),
    },
    {
        accessorKey: 'producto',
        header: 'Producto',
        enableSorting: true,
        meta: WIDE_META,
        cell: ({ row }) => <Dato valor={row.original.producto} />,
    },
    {
        accessorKey: 'codigo_exportacion',
        header: 'Código',
        enableSorting: true,
        meta: WIDE_META,
        cell: ({ row }) => <Dato valor={row.original.codigo_exportacion} />,
    },
    {
        accessorKey: 'telefono',
        header: 'Teléfono',
        meta: WIDE_META,
        cell: ({ row }) => <Dato valor={row.original.telefono} />,
    },
    {
        id: 'acciones',
        header: () => <span className="sr-only">Acciones</span>,
        meta: { align: 'right', headerClassName: 'px-4 lg:px-6', cellClassName: 'px-4 py-2 lg:px-6' },
        cell: ({ row: { original: cliente } }) => (
            <div className="flex items-center justify-end gap-1">
                <Can permission={PERMISSIONS.VERCLIENTELOTES}>
                    <Link
                        to="/inspeccion-lotes-by-cliente"
                        search={{ clienteId: cliente.id }}
                        state={{ cliente }}
                        aria-label={`Ver lotes de ${cliente.nombre}`}
                        className={buttonVariants({
                            variant: 'outline',
                            className: 'h-11 rounded-xl px-3.5 font-semibold md:h-9',
                        })}
                    >
                        Ver lotes
                    </Link>
                </Can>
                <ClientRowActions cliente={cliente} />
            </div>
        ),
    },
]

interface ClientInspectionViewProps {
    filtros: FiltrosClientes
    pagina: number
    onPageChange: (pagina: number) => void
    isPending: boolean
}

export function ClientInspectionView({ filtros, pagina, onPageChange, isPending }: ClientInspectionViewProps) {
    const { clientes, paginacion } = useClientInspection(filtros, pagina)

    return (
        <div className="space-y-4">
            <div className={`transition-opacity duration-200 ${isPending ? 'opacity-60' : ''}`}>
                <DataTable
                    data={clientes}
                    columns={COLUMNS}
                    getRowId={(cliente) => String(cliente.id)}
                    defaultSorting={[{ id: 'nombre', desc: false }]}
                    maxHeight="44rem"
                    emptyTitle="No hay clientes para mostrar"
                    emptyDescription={
                        Object.keys(filtros).length > 0
                            ? 'Ningún cliente coincide con los filtros.'
                            : 'Todavía no hay clientes cargados.'
                    }
                />
            </div>

            {paginacion && (
                <PaginationBar
                    paginacion={paginacion}
                    itemLabel={{ one: 'cliente', other: 'clientes' }}
                    onPageChange={onPageChange}
                    isPending={isPending}
                />
            )}
        </div>
    )
}
