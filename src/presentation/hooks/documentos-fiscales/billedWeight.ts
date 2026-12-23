import { unitFromLote } from '#/presentation/hooks/bascula/scaleUnits'
import type { LoteDocumentoFiscal } from '#/presentation/types/documentos-fiscales/detalle-documento-fiscal-response'

type BilledLote = Pick<
    LoteDocumentoFiscal,
    'cantidad' | 'unidad_medida_facturada' | 'unidad_medida' | 'peso_neto_total'
>

export interface BilledTotals {
    billed: number
    weighed: number
    difference: number
    unit: string
}

const roundToCents = (value: number) => Math.round(value * 100) / 100

const isSameUnit = (first: string, second: string) => {
    if (first.trim().toUpperCase() === second.trim().toUpperCase()) return true

    const unit = unitFromLote(first)

    return unit !== null && unit === unitFromLote(second)
}

export function getBilledUnit(lote: BilledLote): string {
    return lote.unidad_medida_facturada || lote.unidad_medida
}

export function getBilledDifference(lote: BilledLote): number | null {
    if (!isSameUnit(getBilledUnit(lote), lote.unidad_medida)) return null

    const difference = Number(lote.cantidad) - Number(lote.peso_neto_total)

    return Number.isFinite(difference) ? roundToCents(difference) : null
}

export function getBilledTotals(lotes: BilledLote[]): BilledTotals | null {
    const [first] = lotes
    if (!first) return null

    const unit = first.unidad_medida
    const isComparable = lotes.every(
        (lote) =>
            getBilledDifference(lote) !== null &&
            isSameUnit(lote.unidad_medida, unit),
    )
    if (!isComparable) return null

    const billed = roundToCents(
        lotes.reduce((sum, lote) => sum + Number(lote.cantidad), 0),
    )
    const weighed = roundToCents(
        lotes.reduce((sum, lote) => sum + Number(lote.peso_neto_total), 0),
    )

    return { billed, weighed, difference: roundToCents(billed - weighed), unit }
}
