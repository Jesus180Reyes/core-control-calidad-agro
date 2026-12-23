// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useForm } from 'react-hook-form'

import { ControlledInput } from './ControlledInput'
import { formatDocumentNumber } from '#/presentation/helpers/text/formatDocumentNumber'

afterEach(cleanup)

function DocumentNumberField() {
    const { control } = useForm<{ numero: string }>({ defaultValues: { numero: '' } })

    return <ControlledInput control={control} name="numero" label="Número" format={formatDocumentNumber} />
}

const setNativeValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!

function typeInto(input: HTMLInputElement, value: string, caret = value.length) {
    setNativeValue.call(input, value)
    input.setSelectionRange(caret, caret)
    fireEvent.input(input)
}

function renderField() {
    render(<DocumentNumberField />)
    return screen.getByLabelText('Número') as HTMLInputElement
}

describe('ControlledInput con format', () => {
    it('formatea lo que se escribe', () => {
        const input = renderField()

        typeInto(input, '0000010100000001')

        expect(input.value).toBe('000-001-01-00000001')
        expect(input.selectionStart).toBe(19)
    })

    it('ignora letras y símbolos', () => {
        const input = renderField()
        typeInto(input, '000-001')

        typeInto(input, '000-0a01', 6)

        expect(input.value).toBe('000-001')
        expect(input.selectionStart).toBe(5)
    })

    it('no pasa del dígito 16', () => {
        const input = renderField()
        typeInto(input, '000-001-01-00000001')

        typeInto(input, '000-001-01-000000019')

        expect(input.value).toBe('000-001-01-00000001')
    })

    it('pegar con espacios deja el número formateado', () => {
        const input = renderField()

        typeInto(input, '000 001 01 00000001')

        expect(input.value).toBe('000-001-01-00000001')
    })

    it('borrar un dígito del medio deja el cursor donde estaba', () => {
        const input = renderField()
        typeInto(input, '000-001-01')

        typeInto(input, '000-00-01', 6)

        expect(input.value).toBe('000-000-1')
        expect(input.selectionStart).toBe(6)
    })

    it('borrar justo detrás de un guion deja el cursor antes del guion', () => {
        const input = renderField()
        typeInto(input, '000-001')

        typeInto(input, '000001', 3)

        expect(input.value).toBe('000-001')
        expect(input.selectionStart).toBe(3)
    })

    it('borrar hasta el guion lo saca', () => {
        const input = renderField()
        typeInto(input, '000-0')

        typeInto(input, '000-')

        expect(input.value).toBe('000')
    })
})
