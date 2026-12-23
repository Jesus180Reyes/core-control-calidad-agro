import type { ReactNode } from 'react'

interface SummaryItem {
    label: string
    value: ReactNode
}

interface SummaryListProps {
    items: SummaryItem[]
}

export function SummaryList({ items }: SummaryListProps) {
    return (
        <dl className="divide-y divide-border-ui dark:divide-border-ui">
            {items.map(({ label, value }) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0">
                    <dt className="shrink-0 text-sm text-text-muted">{label}</dt>
                    <dd className="min-w-0 text-right text-[15px] font-bold wrap-break-word tabular-nums text-text-main">
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
    )
}
