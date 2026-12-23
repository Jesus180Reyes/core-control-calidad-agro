import { ControlledDatePicker } from '#/presentation/components/shared/inputs/ControlledDatePicker'
import { FilterToolbar } from '#/presentation/components/shared/FilterToolbar'
import { ControlledSelector } from '#/presentation/components/shared/inputs/ControlledSelector'
import { useGetCatalogosEstadosCalidad } from '#/presentation/hooks/catalogos/useGetCatalogosEstadosCalidad'
import { useGetCatalogosUsuarios } from '#/presentation/hooks/catalogos/useGetCatalogosUsuarios'
import { useAutoFilters } from '#/presentation/hooks/shared/useAutoFilters'
import {
    filtrosPesajesSchema,
    type FiltrosPesajes,
} from '#/presentation/schema/inspeccion-pesajes/filtrosPesajesSchema'

const OUT_OF_RANGE_OPTIONS = [
    { value: '', label: 'Dentro y fuera de rango' },
    { value: 'true', label: 'Sólo fuera de rango' },
    { value: 'false', label: 'Sólo dentro de rango' },
]

interface PesajesFiltersBarProps {
    onApply: (filtros: FiltrosPesajes) => void
}

export function PesajesFiltersBar({ onApply }: PesajesFiltersBarProps) {
    const { usuarios } = useGetCatalogosUsuarios()
    const { estadosCalidad } = useGetCatalogosEstadosCalidad()
    const { form, applyNow, clear, activeNames } = useAutoFilters<FiltrosPesajes>({
        schema: filtrosPesajesSchema,
        onApply,
    })
    const desde = form.watch('desde')
    const hasta = form.watch('hasta')

    return (
        <FilterToolbar
            label="Filtros de los pesajes del lote"
            activeNames={activeNames}
            onSubmit={applyNow}
            onClear={clear}
            moreNames={['desde', 'hasta']}
            moreFilters={
                <>
                    <ControlledDatePicker
                        control={form.control}
                        name="desde"
                        label="Desde"
                        placeholder="Cualquier fecha"
                        maxDate={hasta || new Date()}
                    />
                    <ControlledDatePicker
                        control={form.control}
                        name="hasta"
                        label="Hasta"
                        placeholder="Cualquier fecha"
                        minDate={desde}
                        maxDate={new Date()}
                    />
                </>
            }
        >
            <ControlledSelector
                control={form.control}
                name="usuario_id"
                label="Usuario"
                hideLabel
                placeholder="Todos los usuarios"
                valueAsNumber
                showSearch
                className="sm:w-auto sm:min-w-52 sm:flex-1"
                options={[
                    { value: '', label: 'Todos los usuarios' },
                    ...usuarios.map((usuario) => ({ value: usuario.id, label: usuario.nombre })),
                ]}
            />
            <ControlledSelector
                control={form.control}
                name="estado_calidad_id"
                label="Estado de calidad"
                hideLabel
                placeholder="Todos los estados"
                valueAsNumber
                className="sm:w-auto sm:min-w-44 sm:flex-1"
                options={[
                    { value: '', label: 'Todos los estados' },
                    ...estadosCalidad.map((estado) => ({ value: estado.id, label: estado.nombre })),
                ]}
            />
            <ControlledSelector
                control={form.control}
                name="fuera_de_rango"
                label="Fuera de rango"
                hideLabel
                placeholder="Dentro y fuera de rango"
                className="sm:w-auto sm:min-w-52 sm:flex-1"
                options={OUT_OF_RANGE_OPTIONS}
            />
        </FilterToolbar>
    )
}
