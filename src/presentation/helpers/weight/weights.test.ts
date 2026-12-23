import { describe, expect, it } from 'vitest'

import { idealPosition } from './idealPosition'
import { formatDeviation, summarizeWeighings } from './summarizeWeighings'

const range = (peso_minimo: string, peso_ideal: string, peso_maximo: string) => ({
    peso_minimo,
    peso_ideal,
    peso_maximo,
    unidad_medida: 'LIBRAS',
})

describe('idealPosition', () => {
    it('ubica el ideal dentro del rango', () => {
        expect(idealPosition(range('38.00', '40.00', '46.00'))).toBe(25)
    })

    it('sin rango válido no hay marca', () => {
        expect(idealPosition(range('40', '40', '40'))).toBeNull()
        expect(idealPosition(range('a', '40', '42'))).toBeNull()
    })

    it('un ideal fuera del rango queda en el borde', () => {
        expect(idealPosition(range('38', '50', '42'))).toBe(100)
    })
})

describe('summarizeWeighings', () => {
    it('cuenta, promedia el neto y suma los fuera de rango', () => {
        expect(
            summarizeWeighings([
                { peso_neto: '40.00', fuera_de_rango: false },
                { peso_neto: '43.00', fuera_de_rango: true },
            ]),
        ).toEqual({ count: 2, outOfRange: 1, averageNet: 41.5 })
    })

    it('sin pesajes no hay promedio', () => {
        expect(summarizeWeighings([])).toEqual({ count: 0, outOfRange: 0, averageNet: null })
    })
})

describe('formatDeviation', () => {
    it('lleva el signo y dos decimales', () => {
        expect(formatDeviation('40.18', '40.00')).toBe('+0,18')
        expect(formatDeviation('37.40', '40.00')).toBe('−2,60')
        expect(formatDeviation('40', '40.00')).toBe('0,00')
        expect(formatDeviation('x', '40.00')).toBe('—')
    })
})
