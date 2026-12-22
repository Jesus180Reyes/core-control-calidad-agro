import { cn } from '#/lib/utils'

const MONOGRAM_PATH = 'M1190.6 0V750H969.4V85.6L1015.2 90.8L743.8 750H511.6L240.2 93.4L286 87.4V750H64.8V0H424.4L670.8 627.4H586.4L831 0Z'

const MONOGRAM_TRANSFORM = 'translate(10.247 13) scale(0.03467)'

const RULER_PATH =
    'M12.49 44.50h2.8v7h-2.8Z M18.93 44.50h2v4h-2Z M24.97 44.50h2v4h-2Z M30.61 44.50h2.8v7h-2.8Z M37.04 44.50h2v4h-2Z M43.08 44.50h2v4h-2Z M48.72 44.50h2.8v7h-2.8Z'

interface AppIconProps {
    className?: string
}

export function AppIcon({ className }: AppIconProps) {
    return (
        <div className={cn('size-12 shrink-0 overflow-hidden rounded-2xl bg-slate-900 shadow-clay-btn', className)}>
            <svg viewBox="0 0 64 64" aria-hidden="true" className="size-full">
                <path fill="#ffffff" transform={MONOGRAM_TRANSFORM} d={MONOGRAM_PATH} />
                <path fill="#6FC48E" d={RULER_PATH} />
            </svg>
        </div>
    )
}
