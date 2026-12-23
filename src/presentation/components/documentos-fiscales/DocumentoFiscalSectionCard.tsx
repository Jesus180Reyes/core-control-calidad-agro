import type { ReactNode } from 'react'

import { SectionCardHeader } from '#/presentation/components/shared/SectionCardHeader'

export const EMBEDDED_TABLE_CLASS =
    'rounded-none border-0 shadow-none before:hidden'

interface DocumentoFiscalSectionCardProps {
    title: string
    description?: string
    children: ReactNode
}

export function DocumentoFiscalSectionCard({
    title,
    description,
    children,
}: DocumentoFiscalSectionCardProps) {
    return (
        <section className="overflow-hidden rounded-2xl border border-border-ui bg-surface shadow-clay-card">
            <SectionCardHeader title={title} description={description} />
            {children}
        </section>
    )
}
