import { useForm } from 'react-hook-form'
import { Search } from 'lucide-react'

import { getInitials } from '#/presentation/components/shared/getInitials'
import { ControlledInput } from '#/presentation/components/shared/inputs/ControlledInput'
import { ControlledSelector } from '#/presentation/components/shared/inputs/ControlledSelector'
import { filterUsers, getUserRoles, type UserFilters } from '#/presentation/hooks/soporte/filterUsers'
import type { CatalogUser } from '#/presentation/types/catalogos/catalogo_response'

interface SupportUserListProps {
    users: CatalogUser[]
    selectedId: number | null
    locked: boolean
    onSelect: (userId: number) => void
}

export function SupportUserList({ users, selectedId, locked, onSelect }: SupportUserListProps) {
    const form = useForm<UserFilters>({ defaultValues: { search: '', role: '' } })
    const visibleUsers = filterUsers(users, form.watch())
    const roleOptions = [
        { value: '', label: 'Todos los roles' },
        ...getUserRoles(users).map((role) => ({ value: role, label: role })),
    ]

    return (
        <>
            <div className="space-y-3 border-b border-border-ui/70 p-4">
                <ControlledInput
                    control={form.control}
                    name="search"
                    label="Buscar"
                    placeholder="Nombre, usuario o cédula"
                    autoComplete="off"
                    icon={<Search className="size-4" />}
                />
                <ControlledSelector
                    control={form.control}
                    name="role"
                    label="Rol"
                    placeholder="Todos los roles"
                    options={roleOptions}
                />
                <p role="status" className="text-xs text-text-muted">
                    {visibleUsers.length} {visibleUsers.length === 1 ? 'usuario' : 'usuarios'}
                </p>
            </div>

            {visibleUsers.length === 0 ? (
                <p className="px-6 py-12 text-center text-sm text-text-muted animate-in fade-in duration-300">
                    {users.length === 0 ? 'No hay usuarios activos.' : 'Ningún usuario coincide con la búsqueda.'}
                </p>
            ) : (
                <ul className="stagger-in space-y-0.5 p-2 lg:max-h-[36rem] lg:overflow-y-auto">
                    {visibleUsers.map((user) => (
                        <li key={user.id}>
                            <button
                                type="button"
                                aria-current={user.id === selectedId ? 'true' : undefined}
                                disabled={locked}
                                onClick={() => onSelect(user.id)}
                                className="group relative flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-[background-color,opacity,scale] duration-200 ease-out outline-none active:scale-[0.98] hover:bg-muted focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 aria-current:bg-brand-soft aria-current:opacity-100"
                            >
                                {user.id === selectedId && (
                                    <span
                                        aria-hidden
                                        className="absolute inset-y-0 left-0 my-auto h-6 w-1 rounded-r-full bg-brand animate-in fade-in zoom-in-50 duration-300"
                                    />
                                )}
                                <span
                                    aria-hidden
                                    className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand/12 text-[11px] font-black tracking-wide text-brand transition-transform duration-200 ease-out group-enabled:group-hover:scale-105"
                                >
                                    {getInitials(user.nombre)}
                                </span>
                                <span className="min-w-0">
                                    <span className="block truncate text-sm font-bold text-text-main">{user.nombre}</span>
                                    <span className="block truncate text-xs text-text-muted">{user.rol}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}
