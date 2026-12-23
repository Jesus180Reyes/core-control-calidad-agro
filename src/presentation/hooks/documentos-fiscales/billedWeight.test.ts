import { describe, expect, it } from 'vitest'

import { getBilledDifference, getBilledTotals } from './billedWeight'

const lote = (overrides = {}) => ({
    cantidad: '4200.00',
    unidad_medida_facturada: 'LB',
    unidad_medida: 'LB',
    peso_neto_total: 4212,
    ...overrides,
})

describe('getBilledDifference', () => {
    it('resta el peso neto a la cantidad facturada', () => {
        expect(getBilledDifference(lote())).toBe(-12)
    })

    it('redondea las colas del punto flotante', () => {
        expect(
            getBilledDifference(lote({ cantidad: '0.3', peso_neto_total: 0.1 })),
        ).toBe(0.2)
    })

    it('sin unidad facturada usa la del lote', () => {
        expect(getBilledDifference(lote({ unidad_medida_facturada: null }))).toBe(-12)
    })

    it('reconoce la misma unidad escrita de dos formas', () => {
        expect(getBilledDifference(lote({ unidad_medida_facturada: 'Libras' }))).toBe(-12)
    })

    it('no compara unidades distintas', () => {
        expect(getBilledDifference(lote({ unidad_medida_facturada: 'KG' }))).toBeNull()
        expect(getBilledDifference(lote({ unidad_medida_facturada: 'CAJAS' }))).toBeNull()
    })
})

describe('getBilledTotals', () => {
    it('suma los lotes con la misma unidad', () => {
        expect(
            getBilledTotals([lote(), lote({ cantidad: '2800', peso_neto_total: 2796 })]),
        ).toEqual({ billed: 7000, weighed: 7008, difference: -8, unit: 'LB' })
    })

    it('no suma si algún lote no se puede comparar o cambia de unidad', () => {
        expect(getBilledTotals([lote(), lote({ unidad_medida_facturada: 'CAJAS' })])).toBeNull()
        expect(
            getBilledTotals([
                lote(),
                lote({ unidad_medida_facturada: 'KG', unidad_medida: 'KG' }),
            ]),
        ).toBeNull()
        expect(getBilledTotals([])).toBeNull()
    })
})
