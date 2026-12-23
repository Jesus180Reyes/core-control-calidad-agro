import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CheckIcon, CircleAlertIcon, InfoIcon, Loader2Icon, TriangleAlertIcon } from "lucide-react"
import type { ReactNode } from "react"

import { NOTICE_TONE_STYLES } from "#/presentation/components/shared/noticeTones"
import type { NoticeTone } from "#/presentation/components/shared/noticeTones"
import { useTheme } from "#/presentation/theme/ThemeProvider"
import { cn } from "#/lib/utils"

const ESTILO_TOAST = [
  "items-center! gap-3.5!",
  "rounded-[20px]! border! border-border-ui! bg-surface! p-3.5! pr-14! text-text-main!",
  "shadow-[0_16px_36px_-14px_rgba(15,23,42,0.28)]!",
].join(" ")

function ToastIcon({ tone, children }: { tone: NoticeTone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "flex size-11 items-center justify-center rounded-[14px] [&_svg]:m-0! [&_svg]:size-5.5",
        NOTICE_TONE_STYLES[tone]
      )}
    >
      {children}
    </span>
  )
}

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme } = useTheme()

  return (
    <Sonner
      theme={theme}
      className="toaster group"
      position="bottom-right"
      duration={10000}
      closeButton
      expand
      gap={12}
      offset={24}
      visibleToasts={4}
      icons={{
        success: <ToastIcon tone="success"><CheckIcon /></ToastIcon>,
        info: <ToastIcon tone="neutral"><InfoIcon /></ToastIcon>,
        warning: <ToastIcon tone="warning"><TriangleAlertIcon /></ToastIcon>,
        error: <ToastIcon tone="danger"><CircleAlertIcon /></ToastIcon>,
        loading: <ToastIcon tone="neutral"><Loader2Icon className="animate-spin" /></ToastIcon>,
      }}
      style={
        {
          fontFamily: "inherit",
          "--width": "26rem",
          "--normal-bg": "var(--surface)",
          "--normal-text": "var(--text-main)",
          "--normal-border": "var(--border-ui)",
          "--border-radius": "20px",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: `cn-toast ${ESTILO_TOAST}`,
          title: "text-[15px]! leading-5! font-semibold! whitespace-pre-line text-text-main!",
          description: "mt-0.5! text-sm! leading-5! text-text-muted!",
          icon: "m-0! size-11! shrink-0!",
          content: "min-w-0 gap-0!",
          actionButton: "bg-brand! text-primary-foreground! font-medium!",
          cancelButton: "bg-muted! text-text-main! font-medium!",
          closeButton: "top-1/2! right-2! left-auto! size-11! -translate-y-1/2! transform-none! rounded-xl! border-0! bg-transparent! text-text-muted! hover:bg-muted! hover:text-text-main! [&_svg]:size-4!",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
