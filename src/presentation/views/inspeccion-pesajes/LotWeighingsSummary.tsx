import { LotWeightRange } from '#/presentation/components/lotes/LotWeightRange'
import { formatWeight } from '#/presentation/helpers/number/formatWeight'
import { summarizeWeighings } from '#/presentation/helpers/weight/summarizeWeighings'
import { useGetInspeccionPesajes } from '#/presentation/hooks/inspeccion-pesajes/useInspeccionPesajes'
import type { Lote } from '#/presentation/types/lotes/lotes.types'

interface LotWeighingsSummaryProps {
    loteId: number
    lote?: Lote
}

export function LotWeighingsSummary({ loteId, lote }: LotWeighingsSummaryProps) {
    const { pesajes } = useGetInspeccionPesajes({ loteId })
    const { count, outOfRange, averageNet } = summarizeWeighings(pesajes)
    const unit = lote ? ` ${lote.unidad_medida.toLowerCase()}` : ''

    const stats = [
        { label: 'Pesajes', value: String(count) },
        { label: 'Fuera de rango', value: String(outOfRange), alert: outOfRange > 0 },
        { label: 'Neto promedio', value: averageNet === null ? '—' : `${formatWeight(averageNet)}${unit}` },
    ]

    return (
        <section
            aria-label="Resumen del lote"
            className="flex flex-col gap-6 rounded-2xl border border-border-ui bg-surface p-5 shadow-clay-card sm:px-6 lg:flex-row lg:items-center lg:gap-14"
        >
            <dl className="flex flex-wrap gap-x-10 gap-y-4">
                {stats.map(({ label, value, alert }) => (
                    <div key={label} className="space-y-0.5">
                        <dt className="text-xs text-text-muted">{label}</dt>
                        <dd
                            className={`text-xl font-extrabold tabular-nums ${alert ? 'text-red-600 dark:text-red-400' : 'text-text-main'}`}
                        >
                            {value}
                        </dd>
                    </div>
                ))}
            </dl>

            {lote && <LotWeightRange lote={lote} className="flex-1" />}
        </section>
    )
}
