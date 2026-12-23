// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { SupportView } from './SupportView'

const { httpRequest, httpGet, useBlocker } = vi.hoisted(() => ({
    httpRequest: vi.fn(),
    httpGet: vi.fn(),
    useBlocker: vi.fn(),
}))

vi.mock('#/infrastructure/http/http-client', async (original) => ({ ...(await original<object>()), httpRequest, httpGet }))
vi.mock('@tanstack/react-router', async (original) => ({ ...(await original<object>()), useBlocker }))

const USERS = [
    { id: 4, nombre: 'ERICK MONTOYA', username: 'EMONTOYA', cedula: '0703198502218', rol: 'SUPERVISOR' },
    { id: 2, nombre: 'CARLOS ZELAYA', username: 'CZELAYA', cedula: null, rol: 'OPERADOR' },
]

const button = (name: string | RegExp) => screen.getByRole('button', { name })
const press = (name: string | RegExp) => fireEvent.click(button(name))
const isDisabled = (name: string | RegExp) => (button(name) as HTMLButtonElement).disabled
const isBlocking = (pathname: string) => useBlocker.mock.lastCall?.[0].shouldBlockFn({ next: { pathname } })

beforeEach(async () => {
    useBlocker.mockReturnValue({ status: 'idle' })
    const answer = async (url: string) => {
        if (url.includes('roles')) return { data: [{ id: 1, nombre: 'OPERADOR' }] }
        if (url.endsWith('/pin')) return { ok: true, msg: 'ok', pin: '0482' }
        if (url.endsWith('/reset-password')) return { ok: true, msg: 'ok', password_temporal: 'Rk7mQ2xT' }
        return { data: USERS }
    }
    httpRequest.mockImplementation(answer)
    httpGet.mockImplementation(answer)

    render(
        <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
            <SupportView />
        </QueryClientProvider>,
    )
    await screen.findByText('ERICK MONTOYA')
})

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

describe('SupportView', () => {
    it('la búsqueda filtra la lista', async () => {
        fireEvent.change(screen.getByLabelText('Buscar'), { target: { value: 'erick' } })
        await waitFor(() => expect(screen.queryByText('CARLOS ZELAYA')).toBeNull())
        expect(screen.getByText('1 usuario')).toBeTruthy()
    })

    it('sólo un supervisor puede recibir PIN', () => {
        press(/CARLOS ZELAYA/)
        expect(button('Restablecer contraseña')).toBeTruthy()
        expect(screen.queryByRole('button', { name: 'Asignar PIN' })).toBeNull()

        press(/ERICK MONTOYA/)
        expect(button('Asignar PIN')).toBeTruthy()
    })

    it('pide confirmación antes de generar', () => {
        press(/ERICK MONTOYA/)
        press('Restablecer contraseña')
        press('Cancelar')
        expect(httpRequest.mock.calls.some(([url]) => url.includes('reset-password'))).toBe(false)
    })

    it('con el PIN a la vista no deja cambiar de usuario ni salir, hasta pulsar Listo', async () => {
        press(/ERICK MONTOYA/)
        press('Asignar PIN')
        press('Generar PIN')

        await screen.findByText('0482')
        expect(isDisabled(/CARLOS ZELAYA/)).toBe(true)
        expect(isDisabled('Crear usuario')).toBe(true)
        expect(isBlocking('/clientes')).toBe(true)
        expect(isBlocking('/login')).toBe(false)

        press('Listo')
        await waitFor(() => expect(isDisabled(/CARLOS ZELAYA/)).toBe(false))
        expect(screen.queryByText('0482')).toBeNull()
        expect(isBlocking('/clientes')).toBe(false)
    })

    it('un fallo deja la confirmación abierta y desbloquea la lista', async () => {
        httpRequest.mockRejectedValue(new Error('falló'))
        press(/ERICK MONTOYA/)
        press('Restablecer contraseña')
        press('Restablecer contraseña')

        await waitFor(() => expect(isDisabled('Restablecer contraseña')).toBe(false))
        expect(screen.getByText('¿Restablecer la contraseña?')).toBeTruthy()
        expect(isDisabled(/CARLOS ZELAYA/)).toBe(false)
    })

    it('Crear usuario abre el diálogo y Cancelar lo cierra', async () => {
        press('Crear usuario')
        expect(await screen.findByRole('dialog', { name: 'Nuevo usuario' })).toBeTruthy()
        expect(screen.getByLabelText('Nombre completo')).toBeTruthy()
        press('Cancelar')
        await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    })
})
