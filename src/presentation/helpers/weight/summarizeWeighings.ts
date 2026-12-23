import type { PesajeData } from '#/presentation/types/pesajes/pesajesResponse'

export function summarizeWeighings(weighings: Pick<PesajeData, 'peso_neto' | 'fuera_de_rango'>[]) {
    const count = weighings.length
    const total = weighings.reduce((sum, { peso_neto }) => sum + Number(peso_neto), 0)

    return {
        count,
        outOfRange: weighings.filter(({ fuera_de_rango }) => fuera_de_rango).length,
        averageNet: count === 0 ? null : total / count,
    }
}

export function formatDeviation(net: string | number, ideal: string | number) {
    const deviation = Math.round((Number(net) - Number(ideal)) * 100) / 100
    if (!Number.isFinite(deviation)) return '—'

    const text = Math.abs(deviation).toLocaleString('es', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })

    if (deviation === 0) return text
    return `${deviation > 0 ? '+' : '−'}${text}`
}
