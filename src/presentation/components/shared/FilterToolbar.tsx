import { useState, type ReactNode } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'

import { Button } from '#/components/ui/button'

const BUTTON_STYLES = 'h-11 rounded-xl px-3.5 font-semibold'

interface FilterToolbarProps {
    label: string
    activeNames: string[]
    onSubmit: () => void
    onClear: () => void
    children: ReactNode
    moreFilters?: ReactNode
    moreNames?: string[]
}

export function FilterToolbar({
    label,
    activeNames,
    onSubmit,
    onClear,
    children,
    moreFilters,
    moreNames = [],
}: FilterToolbarProps) {
    const [open, setOpen] = useState(false)
    const activeMore = moreNames.filter((name) => activeNames.includes(name)).length

    return (
        <form
            aria-label={label}
            onSubmit={(event) => {
                event.preventDefault()
                onSubmit()
            }}
            className="rounded-2xl border border-border-ui bg-surface p-3 shadow-clay-card"
        >
            <div className="flex flex-wrap items-start gap-3">
                {children}

                {moreFilters && (
                    <Button
                        type="button"
                        variant="outline"
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
                        className={BUTTON_STYLES}
                    >
                        <SlidersHorizontal />
                        Más filtros
                        {activeMore > 0 && (
                            <span className="grid size-5 place-items-center rounded-full bg-brand text-[11px] font-bold text-brand-foreground">
                                {activeMore}
                            </span>
                        )}
                    </Button>
                )}

                {activeNames.length > 0 && (
                    <Button type="button" variant="ghost" onClick={onClear} className={BUTTON_STYLES}>
                        <RotateCcw />
                        Limpiar Filtros
                    </Button>
                )}
            </div>

            {moreFilters && open && (
                <div className="mt-3 grid gap-4 border-t border-border-ui pt-3 animate-in fade-in duration-200 sm:grid-cols-2">
                    {moreFilters}
                </div>
            )}
        </form>
    )
}
