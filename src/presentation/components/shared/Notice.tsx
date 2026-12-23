import type { ReactNode } from 'react'
import { Check, CircleAlert, Info, TriangleAlert } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { NOTICE_TONE_STYLES } from '#/presentation/components/shared/noticeTones'
import type { NoticeTone } from '#/presentation/components/shared/noticeTones'
import { cn } from '#/lib/utils'

const TONE_ICONS: Record<NoticeTone, LucideIcon> = {
    success: Check,
    danger: CircleAlert,
    warning: TriangleAlert,
    neutral: Info,
}

interface NoticeProps {
    tone: NoticeTone
    variant?: 'card' | 'soft'
    icon?: LucideIcon
    title: ReactNode
    description?: ReactNode
    onRetry?: () => void
    role?: 'alert' | 'status'
    className?: string
}

export function Notice({
    tone,
    variant = 'soft',
    icon,
    title,
    description,
    onRetry,
    role,
    className,
}: NoticeProps) {
    const Icon = icon ?? TONE_ICONS[tone]
    const isCard = variant === 'card'

    return (
        <div
            role={role}
            className={cn(
                'flex',
                isCard
                    ? 'flex-wrap items-center gap-3.5 rounded-[20px] border border-border-ui bg-surface px-3.5 py-3 shadow-clay-card sm:flex-nowrap dark:shadow-none'
                    : ['items-start gap-3 rounded-[14px] p-3.5', NOTICE_TONE_STYLES[tone]],
                className,
            )}
        >
            {isCard ? (
                <span
                    className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-[14px]',
                        NOTICE_TONE_STYLES[tone],
                    )}
                >
                    <Icon className="size-5.5" aria-hidden />
                </span>
            ) : (
                <Icon className="size-5 shrink-0" aria-hidden />
            )}

            <div className="min-w-0 flex-1 text-sm leading-5">
                <p className={cn('whitespace-pre-line', isCard ? 'font-semibold text-text-main' : 'font-bold')}>
                    {title}
                </p>
                {description && (
                    <p className={cn('mt-1', isCard ? 'text-text-muted' : 'text-text-main')}>{description}</p>
                )}
            </div>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="min-h-11 w-full shrink-0 cursor-pointer rounded-xl border border-slate-300 px-4 text-sm font-bold text-text-main transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-brand/40 sm:w-auto dark:border-slate-600"
                >
                    Reintentar
                </button>
            )}
        </div>
    )
}
