import { describe, expect, it } from 'vitest'

import { filterUsers, getUserRoles } from './filterUsers'

const USERS = [
    { id: 2, nombre: 'MARIO CÁCERES', username: 'MCACERES', cedula: null, rol: 'APROBADOR' },
    { id: 1, nombre: 'ANA LUCÍA MEJÍA', username: 'AMEJIA', cedula: '0801199004512', rol: 'ADMIN' },
    { id: 3, nombre: 'ERICK MONTOYA', username: 'EMONTOYA', cedula: '0703198502218', rol: 'SUPERVISOR' },
]

const ids = (filters: Parameters<typeof filterUsers>[1]) => filterUsers(USERS, filters).map((user) => user.id)

describe('filterUsers', () => {
    it('sin filtros devuelve todos ordenados por nombre', () => {
        expect(ids({})).toEqual([1, 3, 2])
    })

    it('busca por nombre sin mirar tildes ni mayúsculas', () => {
        expect(ids({ search: 'caceres' })).toEqual([2])
        expect(ids({ search: 'mejia ana' })).toEqual([1])
    })

    it('busca por usuario y por cédula', () => {
        expect(ids({ search: 'emon' })).toEqual([3])
        expect(ids({ search: '08011990' })).toEqual([1])
    })

    it('combina la búsqueda con el rol', () => {
        expect(ids({ role: 'SUPERVISOR' })).toEqual([3])
        expect(ids({ search: 'ana', role: 'SUPERVISOR' })).toEqual([])
    })

    it('lista los roles sin repetir', () => {
        expect(getUserRoles([...USERS, USERS[0]])).toEqual(['ADMIN', 'APROBADOR', 'SUPERVISOR'])
    })
})
