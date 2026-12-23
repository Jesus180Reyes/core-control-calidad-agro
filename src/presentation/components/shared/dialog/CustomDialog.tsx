import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '#/lib/utils'

type DialogSize = 'sm' | 'md' | 'lg' | 'xl'
type DialogTone = 'brand' | 'danger' | 'warning'

interface CustomDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    title: string
    description?: string
    icon?: LucideIcon
    tone?: DialogTone
    /** Ancho máximo del popup. Por defecto `md`. */
    size?: DialogSize
    /** Acciones del pie; si no se pasa, no se pinta el pie. */
    footer?: ReactNode
    showCloseButton?: boolean
    className?: string
    children: ReactNode
}

const sizeStyles: Record<DialogSize, string> = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-md',
    lg: 'sm:max-w-lg',
    xl: 'sm:max-w-2xl',
}

const toneStyles: Record<DialogTone, string> = {
    brand: 'bg-brand-soft text-brand',
    danger: 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-400',
    warning: 'bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
}

const bodyLabelStyles = [
    '[&_[data-slot=label]]:text-sm',
    '[&_[data-slot=label]]:font-semibold',
    '[&_[data-slot=label]]:normal-case',
    '[&_[data-slot=label]]:tracking-normal',
].join(' ')

const bodyInputStyles = [
    '[&_[data-slot=input]:not([aria-invalid=true]):not(:focus-visible)]:border-slate-300',
    'dark:[&_[data-slot=input]:not([aria-invalid=true]):not(:focus-visible)]:border-slate-600',
].join(' ')

const footerButtonStyles = [
    '*:min-h-13 *:min-w-0 *:flex-1 *:basis-0 *:px-3! *:py-2! *:text-sm! *:leading-tight',
    '*:data-[variant=secondary]:border-slate-300! *:data-[variant=secondary]:bg-surface!',
    'dark:*:data-[variant=secondary]:border-slate-600!',
].join(' ')

/**
 * Diálogo base del proyecto: envuelve la primitiva de shadcn con los tokens
 * propios (`bg-surface`, `border-border-ui`, `shadow-clay-card`) y deja el
 * cuerpo libre para el contenido de cada pantalla.
 */
export function CustomDialog({
    open,
    onOpenChange,
    title,
    description,
    icon: Icon,
    tone = 'brand',
    size = 'md',
    footer,
    showCloseButton = true,
    className,
    children,
}: CustomDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                className={cn(
                    'gap-0 overflow-hidden rounded-3xl border border-border-ui bg-surface p-0 shadow-2xl outline-none',
                    sizeStyles[size],
                    className,
                )}
            >
                <div className="flex items-start gap-3.5 px-6 pt-6">
                    {Icon && (
                        <span
                            className={cn(
                                'flex size-11 shrink-0 items-center justify-center rounded-[14px]',
                                toneStyles[tone],
                            )}
                        >
                            <Icon className="size-5.5" aria-hidden />
                        </span>
                    )}

                    <DialogHeader className={cn('min-w-0 flex-1 gap-1', !description && Icon && 'self-center')}>
                        <DialogTitle className="text-xl leading-tight font-extrabold text-text-main">
                            {title}
                        </DialogTitle>
                        {description && (
                            <DialogDescription className="text-sm text-text-muted">
                                {description}
                            </DialogDescription>
                        )}
                    </DialogHeader>

                    {showCloseButton && (
                        <DialogClose
                            aria-label="Cerrar"
                            className="-mt-2 -mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-text-muted transition-colors outline-none hover:bg-muted hover:text-text-main focus-visible:ring-3 focus-visible:ring-brand/40"
                        >
                            <X className="size-5" aria-hidden />
                        </DialogClose>
                    )}
                </div>

                {/* En el teléfono el alto sale de `dvh`, que descuenta la barra del navegador. */}
                <div className={cn('max-h-[65dvh] overflow-y-auto px-6 pt-5 pb-6 sm:max-h-[70vh]', bodyLabelStyles, bodyInputStyles)}>
                    {children}
                </div>

                {footer && (
                    <DialogFooter
                        className={cn(
                            'mx-0 mb-0 flex-row gap-2.5 rounded-b-3xl border-border-ui bg-bg-app px-6 py-4',
                            footerButtonStyles,
                        )}
                    >
                        {footer}
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    )
}
