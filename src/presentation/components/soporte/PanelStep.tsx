import { useEffect, useRef, type ReactNode } from 'react'

interface PanelStepProps {
    title: string
    description: string
    footer: ReactNode
    children?: ReactNode
}

export function PanelStep({ title, description, footer, children }: PanelStepProps) {
    const titleRef = useRef<HTMLHeadingElement>(null)

    useEffect(() => {
        titleRef.current?.focus()
    }, [title])

    return (
        <section className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300 ease-out">
            <div className="space-y-1.5">
                <h3 ref={titleRef} tabIndex={-1} className="text-lg font-extrabold text-text-main outline-none">
                    {title}
                </h3>
                <p className="max-w-prose text-sm leading-relaxed text-text-muted">{description}</p>
            </div>
            {children}
            <div className="flex flex-col-reverse gap-3 sm:flex-row">{footer}</div>
        </section>
    )
}
