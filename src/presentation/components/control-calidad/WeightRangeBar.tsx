interface WeightRangeBarProps {
    weight: number
    min: number
    max: number
}

const MARGIN_BELOW = 0.25
const MARGIN_ABOVE = 1.25
const MAX_MARKER_POSITION = 98

export function WeightRangeBar({ weight, min, max }: WeightRangeBarProps) {
    const range = max - min
    if (range <= 0) return null

    const start = min - range * MARGIN_BELOW
    const span = range * (1 + MARGIN_BELOW + MARGIN_ABOVE)
    const toPosition = (value: number) => ((value - start) / span) * 100

    const minPosition = toPosition(min)
    const maxPosition = toPosition(max)
    const markerPosition = Math.min(MAX_MARKER_POSITION, Math.max(0, toPosition(weight)))

    return (
        <div
            role="img"
            aria-label={`${weight.toFixed(2)}; el rango va de ${min.toFixed(2)} a ${max.toFixed(2)}`}
            className="tabular-nums"
        >
            <div className="relative my-2 h-2.5 rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                    className="absolute inset-y-0 bg-brand-alt"
                    style={{ left: `${minPosition}%`, width: `${maxPosition - minPosition}%` }}
                />
                <div
                    className="absolute -inset-y-2 w-1.5 -translate-x-1/2 rounded-full bg-red-600 dark:bg-red-400"
                    style={{ left: `${markerPosition}%` }}
                />
            </div>
            <div className="relative h-5 pt-1 text-[13px] font-medium text-text-main">
                <span className="absolute left-0">Mín. {min.toFixed(2)}</span>
                <span className="absolute -translate-x-1/2" style={{ left: `${maxPosition}%` }}>
                    Máx. {max.toFixed(2)}
                </span>
            </div>
        </div>
    )
}
