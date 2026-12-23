// @vitest-environment jsdom
import type { AnchorHTMLAttributes } from 'react'
import { Suspense } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ClientInspectionView } from './ClientInspectionView'
import { ClientesFiltersBar } from './ClientesFiltersBar'
import { LotesInspectionView } from '#/presentation/views/inspeccion-lotes/LotesInspectionView'

const { httpGet, session } = vi.hoisted(() => ({
    httpGet: vi.fn(),
    session: { permissions: [] as string[] },
}))

vi.mock('#/infrastructure/http/http-client', async (original) => ({ ...(await original<object>()), httpGet }))
vi.mock('#/presentation/hooks/auth/usePermissions', () => ({
    usePermissions: () => ({
        has: (name: string) => session.permissions.includes(name),
        hasAny: (...names: string[]) => names.some((name) => session.permissions.includes(name)),
        hasAll: (...names: string[]) => names.every((name) => session.permissions.includes(name)),
    }),
}))
vi.mock('@tanstack/react-router', async (original) => ({
    ...(await original<object>()),
    Link: ({ to, search, state, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & Record<string, unknown>) => (
        <a href={`${String(to)}?${JSON.stringify(search)}`} {...props} />
    ),
}))

const CLIENT = {
    id: 7,
    nombre: 'AGRO NORTE',
    producto: 'CAFÉ',
    codigo_exportacion: 'EXP-7',
    telefono: null,
    direccion_planta: 'KM 12',
}
const LOT = {
    id: 1,
    nombre_lote: 'NORTE 1',
    variedad_o_talla: 'CATUAÍ',
    producto: 'CAFÉ',
    unidad_medida: 'LIBRAS',
    peso_minimo: '38.00',
    peso_ideal: '40.00',
    peso_maximo: '42.00',
    estado: 'ACTIVO',
    origen: 'COMAYAGUA',
}

function renderWithQuery(children: React.ReactNode) {
    render(
        <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
            <Suspense fallback="cargando">{children}</Suspense>
        </QueryClientProvider>,
    )
}

beforeEach(() => {
    session.permissions = []
    httpGet.mockImplementation(async (url: string) => {
        if (url.includes('catalogos')) return { data: [{ id: 1, nombre: 'CAFÉ' }] }
        if (url.includes('/lotes/')) return { lotes: [LOT, { ...LOT, id: 2, nombre_lote: 'SUR 2' }] }
        return { clientes: [CLIENT] }
    })
})

afterEach(() => {
    cleanup()
    vi.useRealTimers()
    vi.clearAllMocks()
})

describe('ClientInspectionView', () => {
    it('con el permiso, cada fila lleva a los lotes del cliente', async () => {
        session.permissions = ['VER-CLIENTE-LOTES']
        renderWithQuery(<ClientInspectionView filtros={{}} pagina={1} onPageChange={vi.fn()} isPending={false} />)

        const link = await screen.findByRole('link', { name: 'Ver lotes de AGRO NORTE' })
        expect(link.getAttribute('href')).toBe('/inspeccion-lotes-by-cliente?{"clienteId":7}')
        expect(screen.queryByRole('button', { name: 'Acciones de AGRO NORTE' })).toBeNull()
    })

    it('sin el permiso no ofrece los lotes, y el menú sale con las demás acciones', async () => {
        session.permissions = ['EDITAR-CLIENTE']
        renderWithQuery(<ClientInspectionView filtros={{}} pagina={1} onPageChange={vi.fn()} isPending={false} />)

        expect(await screen.findByRole('button', { name: 'Acciones de AGRO NORTE' })).toBeTruthy()
        expect(screen.queryByRole('link', { name: /Ver lotes/ })).toBeNull()
    })
})

describe('ClientesFiltersBar', () => {
    it('aplica una sola vez al dejar de escribir, y limpiar vuelve a cero', async () => {
        const onApply = vi.fn()
        renderWithQuery(<ClientesFiltersBar onApply={onApply} />)
        const input = await screen.findByLabelText('Nombre del cliente')

        vi.useFakeTimers()
        fireEvent.change(input, { target: { value: 'agr' } })
        act(() => void vi.advanceTimersByTime(200))
        fireEvent.change(input, { target: { value: 'agro' } })
        act(() => void vi.advanceTimersByTime(399))
        expect(onApply).not.toHaveBeenCalled()

        act(() => void vi.advanceTimersByTime(1))
        expect(onApply.mock.calls).toEqual([[{ nombre: 'agro' }]])

        fireEvent.click(screen.getByRole('button', { name: 'Limpiar Filtros' }))
        expect(onApply).toHaveBeenLastCalledWith({})
        expect((input as HTMLInputElement).value).toBe('')
        expect(screen.queryByRole('button', { name: 'Limpiar Filtros' })).toBeNull()
    })

    it('Enter aplica sin esperar', async () => {
        const onApply = vi.fn()
        renderWithQuery(<ClientesFiltersBar onApply={onApply} />)
        fireEvent.change(await screen.findByLabelText('Nombre del cliente'), { target: { value: 'agro' } })
        fireEvent.submit(screen.getByRole('form', { name: 'Filtros de los clientes' }))

        expect(onApply).toHaveBeenCalledWith({ nombre: 'agro' })
    })

    it('un filtro escondido en Más filtros sigue contando', async () => {
        renderWithQuery(<ClientesFiltersBar onApply={vi.fn()} />)
        fireEvent.click(await screen.findByRole('button', { name: 'Más filtros' }))
        fireEvent.change(screen.getByLabelText('Código de exportación'), { target: { value: 'EXP' } })
        fireEvent.click(screen.getByRole('button', { name: /Más filtros/ }))

        expect(screen.queryByLabelText('Código de exportación')).toBeNull()
        expect(screen.getByRole('button', { name: /Más filtros/ }).textContent).toContain('1')
    })
})

describe('LotesInspectionView', () => {
    it('busca por nombre de lote y enlaza a sus pesajes', async () => {
        renderWithQuery(<LotesInspectionView clienteId={7} />)
        fireEvent.change(await screen.findByLabelText('Nombre de lote'), { target: { value: 'sur' } })

        expect(screen.queryByText('NORTE 1')).toBeNull()
        expect(screen.getByRole('link', { name: 'Ver pesajes de SUR 2' }).getAttribute('href')).toBe(
            '/inspeccion-pesajes-by-lote?{"loteId":2}',
        )
    })
})
