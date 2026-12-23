import { Search } from 'lucide-react'

import { FilterToolbar } from '#/presentation/components/shared/FilterToolbar'
import { ControlledDatePicker } from '#/presentation/components/shared/inputs/ControlledDatePicker'
import { ControlledInput } from '#/presentation/components/shared/inputs/ControlledInput'
import { ControlledSelector } from '#/presentation/components/shared/inputs/ControlledSelector'
import { useGetCatalogosOrigenes } from '#/presentation/hooks/catalogos/useGetCatalogosOrigenes'
import { useGetCatalogosProductos } from '#/presentation/hooks/catalogos/useGetCatalogosProductos'
import { useAutoFilters } from '#/presentation/hooks/shared/useAutoFilters'
import {
    filtrosLotesFinalizadosSchema,
    type FiltrosLotesFinalizados,
} from '#/presentation/schema/finished-lotes/filtrosLotesFinalizadosSchema'

interface FinishedLotesFiltersBarProps {
    onApply: (filtros: FiltrosLotesFinalizados) => void
}

export function FinishedLotesFiltersBar({ onApply }: FinishedLotesFiltersBarProps) {
    const { productos } = useGetCatalogosProductos()
    const { origenes } = useGetCatalogosOrigenes()
    const { form, applyNow, clear, activeNames } = useAutoFilters<FiltrosLotesFinalizados>({
        schema: filtrosLotesFinalizadosSchema,
        onApply,
    })
    const desde = form.watch('desde')
    const hasta = form.watch('hasta')

    return (
        <FilterToolbar
            label="Filtros de los lotes finalizados"
            activeNames={activeNames}
            onSubmit={applyNow}
            onClear={clear}
            moreNames={['desde', 'hasta']}
            moreFilters={
                <>
                    <ControlledDatePicker
                        control={form.control}
                        name="desde"
                        label="Finalizado desde"
                        placeholder="Cualquier fecha"
                        maxDate={hasta || new Date()}
                    />
                    <ControlledDatePicker
                        control={form.control}
                        name="hasta"
                        label="Finalizado hasta"
                        placeholder="Cualquier fecha"
                        minDate={desde}
                        maxDate={new Date()}
                    />
                </>
            }
        >
            <ControlledInput
                control={form.control}
                name="nombre"
                label="Nombre de lote"
                hideLabel
                placeholder="Buscar por nombre de lote..."
                autoComplete="off"
                icon={<Search className="size-4" />}
                className="sm:w-auto sm:min-w-60 sm:flex-1"
            />
            <ControlledSelector
                control={form.control}
                name="producto_id"
                label="Producto"
                hideLabel
                placeholder="Todos los productos"
                valueAsNumber
                className="sm:w-52"
                options={[
                    { value: '', label: 'Todos los productos' },
                    ...productos.map((producto) => ({ value: producto.id, label: producto.nombre })),
                ]}
            />
            <ControlledSelector
                control={form.control}
                name="origen_id"
                label="Origen"
                hideLabel
                placeholder="Todos los orígenes"
                valueAsNumber
                className="sm:w-52"
                options={[
                    { value: '', label: 'Todos los orígenes' },
                    ...origenes.map((origen) => ({ value: origen.id, label: origen.nombre })),
                ]}
            />
        </FilterToolbar>
    )
}
