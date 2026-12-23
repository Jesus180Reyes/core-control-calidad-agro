import { useClientInspection } from '#/presentation/hooks/inspeccion-clientes/useClientInspection'

export function useInspectedClient(clienteId: number) {
    const { clientes } = useClientInspection()

    return clientes.find((cliente) => cliente.id === clienteId)
}
