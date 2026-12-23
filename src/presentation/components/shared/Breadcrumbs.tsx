import { ChevronRight } from 'lucide-react'
import { Link, type LinkProps } from '@tanstack/react-router'

export interface BreadcrumbItem {
    label: string
    link?: Pick<LinkProps, 'to' | 'search' | 'state'>
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
    return (
        <nav aria-label="Ruta de navegación">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                {items.map(({ label, link }, index) => (
                    <li key={label} className="flex min-w-0 items-center gap-2">
                        {index > 0 && <ChevronRight aria-hidden className="size-3.5 shrink-0 text-text-muted" />}
                        {link ? (
                            <Link
                                {...link}
                                className="rounded-md py-1 font-semibold text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand/40"
                            >
                                {label}
                            </Link>
                        ) : (
                            <span aria-current="page" className="text-text-muted">
                                {label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    )
}
