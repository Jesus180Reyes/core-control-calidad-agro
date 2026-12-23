import type { CatalogUser } from '#/presentation/types/catalogos/catalogo_response'

export interface UserFilters {
    search?: string
    role?: string
}

function normalizeText(text: string) {
    return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
}

export function filterUsers(users: CatalogUser[], { search = '', role }: UserFilters) {
    const terms = normalizeText(search).split(/\s+/).filter(Boolean)

    return users
        .filter((user) => {
            const text = normalizeText(`${user.nombre} ${user.username} ${user.cedula ?? ''}`)
            return (!role || user.rol === role) && terms.every((term) => text.includes(term))
        })
        .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
}

export function getUserRoles(users: CatalogUser[]) {
    return [...new Set(users.map((user) => user.rol))].sort((a, b) => a.localeCompare(b, 'es'))
}
