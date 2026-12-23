import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Notice } from '#/presentation/components/shared/Notice'

const CONFIRMACION_COPIADO_MS = 2000

interface GeneratedSecretProps {
    /** Qué es, en la etiqueta de arriba: "PIN", "Contraseña temporal". */
    label: string
    value: string
    /** Qué tiene que hacer quien lo recibe, debajo del aviso. */
    hint: string
}

/**
 * Un valor que el backend genera y devuelve una sola vez (PIN, contraseña
 * temporal). Lo muestra grande, con Copiar, y avisa que no se vuelve a ver.
 */
export function GeneratedSecret({ label, value, hint }: GeneratedSecretProps) {
    const [copied, setCopied] = useState(false)
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) clearTimeout(timerRef.current)
        }
    }, [])

    const copy = async () => {
        try {
            // `navigator.clipboard` no existe fuera de un contexto seguro (HTTP plano).
            await navigator.clipboard.writeText(value)
            setCopied(true)
            if (timerRef.current !== null) clearTimeout(timerRef.current)
            timerRef.current = setTimeout(() => setCopied(false), CONFIRMACION_COPIADO_MS)
        } catch {
            toast.error('No se pudo copiar. Anótelo a mano.')
        }
    }

    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-text-muted">{label}</p>
                <div className="flex items-center gap-3 rounded-2xl border border-border-ui bg-bg-app px-4 py-3 animate-in fade-in zoom-in-95 duration-500 ease-out">
                    <code className="flex-1 select-all break-all font-mono text-2xl font-black tracking-widest text-text-main">
                        {value}
                    </code>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={copy}
                        aria-label={`Copiar ${label.toLowerCase()}`}
                    >
                        {copied ? <Check className="animate-in zoom-in-50 duration-200" /> : <Copy />}
                        {copied ? 'Copiado' : 'Copiar'}
                    </Button>
                </div>
            </div>

            <Notice
                tone="warning"
                title="Se muestra una sola vez."
                description={`Después no se puede volver a consultar. ${hint}`}
            />
        </div>
    )
}
