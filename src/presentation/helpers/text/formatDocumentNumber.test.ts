import { describe, expect, it } from 'vitest'
import { formatDocumentNumber } from './formatDocumentNumber'

describe('formatDocumentNumber', () => {
    it.each([
        ['00000101000000 01', '000-001-01-00000001'],
        ['000-001-01-00000001', '000-001-01-00000001'],
        ['0000010100000001', '000-001-01-00000001'],
        ['000 001 01 00000001', '000-001-01-00000001'],
    ])('formatea %j como %j', (value, expected) => {
        expect(formatDocumentNumber(value)).toBe(expected)
    })

    it.each([
        ['', ''],
        ['0', '0'],
        ['000', '000'],
        ['0000', '000-0'],
        ['000001', '000-001'],
        ['0000010', '000-001-0'],
        ['00000101', '000-001-01'],
        ['000001010', '000-001-01-0'],
    ])('formatea un número parcial %j como %j sin guion al final', (value, expected) => {
        expect(formatDocumentNumber(value)).toBe(expected)
    })

    it('descarta letras y símbolos', () => {
        expect(formatDocumentNumber('a0b0c0#001')).toBe('000-001')
        expect(formatDocumentNumber('abc-/.')).toBe('')
    })

    it('formatear un prefijo da un prefijo del valor formateado', () => {
        const value = '00a0-01 01x0000000199'

        for (let end = 0; end <= value.length; end++) {
            expect(formatDocumentNumber(value).startsWith(formatDocumentNumber(value.slice(0, end)))).toBe(true)
        }
    })

    it('corta en el dígito 16', () => {
        expect(formatDocumentNumber('00000101000000019999')).toBe('000-001-01-00000001')
    })
})
