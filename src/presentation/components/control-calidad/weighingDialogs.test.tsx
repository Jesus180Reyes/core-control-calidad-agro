// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { BloqueoCriticoDialog } from './BloqueoCriticoDialog'
import { PrintTicketDialog } from './PrintTicketDialog'

const noop = () => { }

const renderTicket = (state: { iniciada?: boolean; fallo?: boolean; puedeOmitir?: boolean } = {}) =>
    render(
        <PrintTicketDialog
            pesaje={{ id: 1, peso_neto: 39.8, fuera_de_rango: false, peso_bruto: 41.2, tara: 1.4 }}
            lotName="MELON-0412"
            unit="LIBRAS"
            imprimiendo={false}
            iniciada={false}
            fallo={false}
            puedeOmitir={false}
            onImprimir={noop}
            onConfirmar={noop}
            onOmitir={noop}
            {...state}
        />,
    )

const buttonNames = () => screen.getAllByRole('button').map((button) => button.textContent)

beforeAll(() => {
    vi.stubGlobal('ResizeObserver', class {
        observe = noop
        unobserve = noop
        disconnect = noop
    })
    document.elementFromPoint = () => null
})

afterEach(cleanup)

describe('PrintTicketDialog', () => {
    it('muestra los pesos y sólo deja imprimir', () => {
        renderTicket()

        expect(screen.getByText('39.80')).toBeTruthy()
        expect(screen.getByText('41.20 LIBRAS')).toBeTruthy()
        expect(buttonNames()).toEqual(['Imprimir ticket'])
    })

    it('tras abrir la impresión deja repetirla o confirmarla', () => {
        renderTicket({ iniciada: true })

        expect(buttonNames()).toEqual(['Volver a imprimir', 'Ya lo imprimí'])
    })

    it('con un fallo sólo deja reintentar', () => {
        renderTicket({ fallo: true })

        expect(screen.getByRole('alert')).toBeTruthy()
        expect(buttonNames()).toEqual(['Reintentar impresión'])
    })

    it('con dos fallos ofrece continuar sin imprimir', () => {
        renderTicket({ fallo: true, puedeOmitir: true })

        expect(buttonNames()).toEqual(['Continuar sin imprimir', 'Reintentar impresión'])
    })
})

describe('BloqueoCriticoDialog', () => {
    it('muestra cuánto se pasa del máximo y no autoriza sin PIN', () => {
        render(
            <BloqueoCriticoDialog
                isOpen
                weight={47.8}
                min={38}
                max={42}
                unit="LIBRAS"
                onAutorizar={noop}
                onRechazar={noop}
            />,
        )

        expect(screen.getByText('LIBRAS, 5.80 sobre el máximo')).toBeTruthy()
        expect(screen.getByLabelText('PIN de supervisor')).toBeTruthy()
        expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Autorizar Lote' }).disabled).toBe(true)
    })
})
