export type NoticeTone = 'success' | 'danger' | 'warning' | 'neutral'

export const NOTICE_TONE_STYLES: Record<NoticeTone, string> = {
    success: 'bg-brand-soft text-brand',
    danger: 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-400',
    warning: 'bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
    neutral: 'bg-muted text-text-muted',
}
