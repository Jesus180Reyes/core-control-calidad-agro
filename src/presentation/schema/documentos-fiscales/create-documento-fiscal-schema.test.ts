import { describe, expect, it } from 'vitest'
import { createDocumentoFiscalSchema } from './create-documento-fiscal-schema'

const numeroCompleto = createDocumentoFiscalSchema.shape.numero_completo

function firstError(value: string) {
    const result = numeroCompleto.safeParse(value)
    return result.success ? undefined : result.error.issues[0]?.message
}

describe('numero_completo', () => {
    it('acepta el número con los 16 dígitos y guiones', () => {
        expect(numeroCompleto.parse('000-001-01-00000001')).toBe('000-001-01-00000001')
    })

    it.each(['000-001-01-0000001', '000-001-01', '0000010100000001', '000-001-01-0000000A'])(
        'rechaza %j con el mensaje del formato',
        (value) => {
            expect(firstError(value)).toBe('El número debe tener el formato 000-001-01-00000001')
        },
    )

    it('vacío sigue diciendo que es requerido', () => {
        expect(firstError('')).toBe('El numero de documento es requerido')
    })
})

describe('importes con máscara', () => {
    const { shape } = createDocumentoFiscalSchema

    it('convierte el texto con comas en número', () => {
        expect(shape.total.parse('1,234.56')).toBe(1234.56)
        expect(shape.importe_exento.parse('12,000')).toBe(12000)
    })

    it('exento y exonerado vacíos valen 0', () => {
        expect(shape.importe_exento.parse('')).toBe(0)
        expect(shape.importe_exonerado.parse(undefined)).toBe(0)
    })

    it('el total vacío sigue siendo requerido', () => {
        const result = shape.total.safeParse('')
        expect(result.success ? undefined : result.error.issues[0]?.message).toBe('Total requerido')
    })
})
