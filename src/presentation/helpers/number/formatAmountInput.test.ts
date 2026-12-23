import { describe, expect, it } from 'vitest'
import { formatAmount, formatAmountInput, parseAmount } from './formatAmountInput'

describe('formatAmountInput', () => {
    it.each([
        ['', ''],
        ['1', '1'],
        ['1234', '1,234'],
        ['1234567.5', '1,234,567.5'],
        ['1234.', '1,234.'],
        ['1,234.56', '1,234.56'],
        ['0.5', '0.5'],
        ['0', '0'],
    ])('formatea %j como %j', (value, expected) => {
        expect(formatAmountInput(value)).toBe(expected)
    })

    it('descarta letras, símbolos y un segundo punto', () => {
        expect(formatAmountInput('L 1a2b3c4')).toBe('1,234')
        expect(formatAmountInput('12.3.4')).toBe('12.34')
    })

    it('corta en dos decimales', () => {
        expect(formatAmountInput('10.999')).toBe('10.99')
    })

    it('quita los ceros a la izquierda', () => {
        expect(formatAmountInput('0012')).toBe('12')
    })
})

describe('formatAmount', () => {
    it('pinta el número con separador de miles y dos decimales', () => {
        expect(formatAmount(1234.5)).toBe('1,234.50')
        expect(formatAmount(0)).toBe('0.00')
    })
})

describe('parseAmount', () => {
    it.each([
        ['1,234.56', 1234.56],
        ['1,234.', 1234],
        ['0', 0],
        [15.5, 15.5],
    ])('convierte %j en %j', (value, expected) => {
        expect(parseAmount(value)).toBe(expected)
    })

    it.each(['', '.', undefined, null, Number.NaN])('devuelve undefined para %j', (value) => {
        expect(parseAmount(value)).toBeUndefined()
    })
})
