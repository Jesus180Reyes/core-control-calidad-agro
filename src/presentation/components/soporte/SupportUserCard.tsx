import { useState } from 'react'
import { KeyRound, ShieldCheck } from 'lucide-react'

import { cn } from '#/lib/utils'
import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { getInitials } from '#/presentation/components/shared/getInitials'
import { GeneratedSecret } from '#/presentation/components/soporte/GeneratedSecret'
import { PanelStep } from '#/presentation/components/soporte/PanelStep'
import { useAssignSupervisorPin } from '#/presentation/hooks/soporte/useAssignSupervisorPin'
import { usePanelLock } from '#/presentation/hooks/soporte/usePanelLock'
import { useResetUserPassword } from '#/presentation/hooks/soporte/useResetUserPassword'
import type { CatalogUser } from '#/presentation/types/catalogos/catalogo_response'

type CardStep = 'detail' | 'password' | 'pin'

interface SupportUserCardProps {
    user: CatalogUser
    onLockChange: (locked: boolean) => void
}

export function SupportUserCard({ user, onLockChange }: SupportUserCardProps) {
    const [step, setStep] = useState<CardStep>('detail')
    const [hasReturned, setHasReturned] = useState(false)
    const password = useResetUserPassword({ userId: user.id })
    const pin = useAssignSupervisorPin({ userId: user.id })

    usePanelLock(
        password.isPending || pin.isPending || Boolean(password.data) || Boolean(pin.data),
        onLockChange,
    )

    const backToDetail = () => {
        password.reset()
        pin.reset()
        setStep('detail')
        setHasReturned(true)
    }

    const facts = [
        { label: 'Usuario', value: user.username },
        { label: 'Cédula', value: user.cedula ?? '—' },
        { label: 'ID', value: user.id },
    ]

    const actions = [
        {
            title: 'Contraseña',
            description: 'Genera una temporal. Al ingresar, el sistema le pide cambiarla.',
            icon: KeyRound,
            label: 'Restablecer contraseña',
            step: 'password' as const,
            isVisible: true,
        },
        {
            title: 'PIN de supervisor',
            description: 'Autoriza los pesos fuera de rango en la báscula. Se asigna una sola vez.',
            icon: ShieldCheck,
            label: 'Asignar PIN',
            step: 'pin' as const,
            isVisible: user.rol === 'SUPERVISOR',
        },
    ]

    const doneButton = (
        <CustomButton fullWidth={false} onClick={backToDetail}>
            Listo
        </CustomButton>
    )

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300 ease-out">
            <header className="flex items-center gap-4">
                <span
                    aria-hidden
                    className="grid size-16 shrink-0 place-items-center rounded-3xl bg-brand/12 text-xl font-black text-brand animate-in zoom-in-75 duration-300 ease-out"
                >
                    {getInitials(user.nombre)}
                </span>
                <div className="min-w-0 space-y-1.5">
                    <h2 className="text-xl font-extrabold leading-tight wrap-break-word text-text-main sm:text-2xl">
                        {user.nombre}
                    </h2>
                    <span className="inline-flex rounded-md bg-muted px-2 py-0.5 text-xs font-bold text-text-main">
                        {user.rol}
                    </span>
                </div>
            </header>

            <dl className="grid grid-cols-2 gap-4 border-b border-border-ui pb-6 sm:grid-cols-3">
                {facts.map(({ label, value }) => (
                    <div key={label} className="min-w-0 space-y-1">
                        <dt className="text-xs text-text-muted">{label}</dt>
                        <dd className="font-semibold tabular-nums wrap-break-word text-text-main">{value}</dd>
                    </div>
                ))}
            </dl>

            {step === 'detail' && (
                <ul
                    className={cn(
                        'divide-y divide-border-ui',
                        hasReturned && 'animate-in fade-in slide-in-from-left-4 duration-300 ease-out',
                    )}
                >
                    {actions.map(({ title, description, icon: Icon, label, step: nextStep, isVisible }) => isVisible && (
                        <li key={title} className="flex flex-wrap items-center gap-4 py-5 first:pt-0 last:pb-0">
                            <span
                                aria-hidden
                                className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-brand-soft text-brand"
                            >
                                <Icon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1 basis-52 space-y-1">
                                <h3 className="text-sm font-bold text-text-main">{title}</h3>
                                <p className="text-sm text-text-muted">{description}</p>
                            </div>
                            <CustomButton
                                variant="secondary"
                                fullWidth={false}
                                className="max-sm:w-full"
                                onClick={() => setStep(nextStep)}
                            >
                                {label}
                            </CustomButton>
                        </li>
                    ))}
                </ul>
            )}

            {step === 'password' && !password.data && (
                <PanelStep
                    title="¿Restablecer la contraseña?"
                    description={`Se va a generar una contraseña temporal para ${user.nombre}. La contraseña actual deja de funcionar en ese momento. No puede restablecer su propia contraseña desde acá.`}
                    footer={
                        <>
                            <CustomButton variant="secondary" fullWidth={false} onClick={backToDetail} disabled={password.isPending}>
                                Cancelar
                            </CustomButton>
                            <CustomButton variant="danger" fullWidth={false} onClick={() => password.mutate()} isLoading={password.isPending}>
                                {password.isPending ? 'Restableciendo...' : 'Restablecer contraseña'}
                            </CustomButton>
                        </>
                    }
                />
            )}

            {password.data && (
                <PanelStep
                    title="Contraseña restablecida"
                    description={`Entréguele esta contraseña temporal a ${user.nombre} junto con su usuario "${user.username}".`}
                    footer={doneButton}
                >
                    <GeneratedSecret
                        label="Contraseña temporal"
                        value={password.data.password_temporal}
                        hint="Al ingresar con ella, el sistema le va a pedir que la cambie por una propia."
                    />
                </PanelStep>
            )}

            {step === 'pin' && !pin.data && (
                <PanelStep
                    title="¿Asignar el PIN?"
                    description={`Se va a generar el PIN de ${user.nombre}. El sistema lo elige y se asigna una sola vez: después no se puede cambiar desde esta pantalla.`}
                    footer={
                        <>
                            <CustomButton variant="secondary" fullWidth={false} onClick={backToDetail} disabled={pin.isPending}>
                                Cancelar
                            </CustomButton>
                            <CustomButton fullWidth={false} onClick={() => pin.mutate()} isLoading={pin.isPending}>
                                {pin.isPending ? 'Generando...' : 'Generar PIN'}
                            </CustomButton>
                        </>
                    }
                />
            )}

            {pin.data && (
                <PanelStep
                    title="PIN asignado"
                    description={`Entréguele este PIN a ${user.nombre}.`}
                    footer={doneButton}
                >
                    <GeneratedSecret
                        label="PIN"
                        value={pin.data.pin}
                        hint="Con este PIN el supervisor autoriza los pesos fuera de rango en la báscula."
                    />
                </PanelStep>
            )}
        </div>
    )
}
