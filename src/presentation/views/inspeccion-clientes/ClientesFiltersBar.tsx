import { Search } from 'lucide-react'

import { FilterToolbar } from '#/presentation/components/shared/FilterToolbar'
import { ControlledInput } from '#/presentation/components/shared/inputs/ControlledInput'
import { ControlledSelector } from '#/presentation/components/shared/inputs/ControlledSelector'
import { useGetCatalogosProductos } from '#/presentation/hooks/catalogos/useGetCatalogosProductos'
import { useAutoFilters } from '#/presentation/hooks/shared/useAutoFilters'
import {
    filtrosClientesSchema,
    type FiltrosClientes,
} from '#/presentation/schema/inspeccion-clientes/filtrosClientesSchema'

interface ClientesFiltersBarProps {
    onApply: (filtros: FiltrosClientes) => void
}

export function ClientesFiltersBar({ onApply }: ClientesFiltersBarProps) {
    const { productos } = useGetCatalogosProductos()
    const { form, applyNow, clear, activeNames } = useAutoFilters<FiltrosClientes>({
        schema: filtrosClientesSchema,
        onApply,
    })

    return (
        <FilterToolbar
            label="Filtros de los clientes"
            activeNames={activeNames}
            onSubmit={applyNow}
            onClear={clear}
            moreNames={['codigo_exportacion', 'rtn']}
            moreFilters={
                <>
                    <ControlledInput
                        control={form.control}
                        name="codigo_exportacion"
                        label="Código de exportación"
                        placeholder="Ej. EXP-001"
                    />
                    <ControlledInput
                        control={form.control}
                        name="rtn"
                        label="Identificación fiscal"
                        placeholder="Ej. 08011999123456"
                    />
                </>
            }
        >
            <ControlledInput
                control={form.control}
                name="nombre"
                label="Nombre del cliente"
                hideLabel
                placeholder="Buscar por nombre..."
                autoComplete="off"
                icon={<Search className="size-4" />}
                className="sm:w-auto sm:min-w-64 sm:flex-1"
            />
            <ControlledSelector
                control={form.control}
                name="producto_id"
                label="Producto"
                hideLabel
                placeholder="Todos los productos"
                valueAsNumber
                showSearch
                className="sm:w-60"
                options={[
                    { value: '', label: 'Todos los productos' },
                    ...productos.map((producto) => ({ value: producto.id, label: producto.nombre })),
                ]}
            />
        </FilterToolbar>
    )
}
