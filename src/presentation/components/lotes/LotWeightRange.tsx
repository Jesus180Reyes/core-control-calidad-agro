import { cn } from '#/lib/utils'
import { formatWeight } from '#/presentation/helpers/number/formatWeight'
import { idealPosition, type WeightRange } from '#/presentation/helpers/weight/idealPosition'

interface LotWeightRangeProps {
    lote: WeightRange
    className?: string
}

export function LotWeightRange({ lote, className }: LotWeightRangeProps) {
    const position = idealPosition(lote)

    return (
        <div className={cn('min-w-48 tabular-nums', className)}>
            <div className="flex items-center gap-2.5 text-xs text-text-muted">
                <span>
                    <span className="sr-only">Mínimo </span>
                    {formatWeight(lote.peso_minimo)}
                </span>
                <span aria-hidden className="relative h-1.5 min-w-14 flex-1 rounded-full bg-brand/25">
                    {position !== null && (
                        <span
                            className="absolute top-1/2 h-3.5 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand"
                            style={{ left: `${position}%` }}
                        />
                    )}
                </span>
                <span>
                    <span className="sr-only">Máximo </span>
                    {formatWeight(lote.peso_maximo)}
                </span>
            </div>
            <p className="mt-1 text-center text-xs text-text-muted">
                <span className="font-bold text-text-main">{formatWeight(lote.peso_ideal)}</span>{' '}
                {lote.unidad_medida.toLowerCase()} ideal
            </p>
        </div>
    )
}
