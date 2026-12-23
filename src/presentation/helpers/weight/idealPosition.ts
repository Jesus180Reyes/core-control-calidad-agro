import type { Lote } from '#/presentation/types/lotes/lotes.types'

export type WeightRange = Pick<Lote, 'peso_minimo' | 'peso_ideal' | 'peso_maximo' | 'unidad_medida'>

export function idealPosition({ peso_minimo, peso_ideal, peso_maximo }: WeightRange) {
    const min = Number(peso_minimo)
    const ideal = Number(peso_ideal)
    const max = Number(peso_maximo)

    if (![min, ideal, max].every(Number.isFinite) || max <= min) return null

    return Math.min(100, Math.max(0, ((ideal - min) / (max - min)) * 100))
}
