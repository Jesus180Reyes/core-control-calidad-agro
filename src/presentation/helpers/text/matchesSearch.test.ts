import { expect, it } from 'vitest'

import { matchesSearch } from './matchesSearch'

it('ignora mayúsculas, tildes y el orden de las palabras', () => {
    expect(matchesSearch('CAFÉ LAVADO 2026', 'lavado cafe')).toBe(true)
    expect(matchesSearch('CAFÉ LAVADO 2026', 'miel')).toBe(false)
})

it('sin búsqueda entra todo', () => {
    expect(matchesSearch('LOTE 1')).toBe(true)
    expect(matchesSearch('LOTE 1', '  ')).toBe(true)
})
