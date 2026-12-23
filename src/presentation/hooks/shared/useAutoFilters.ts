import { useEffect, useRef } from 'react'
import { useForm, type FieldValues } from 'react-hook-form'
import type { ZodType } from 'zod'

const TEXT_DELAY_MS = 400

export function removeEmptyValues(values: FieldValues) {
    return Object.fromEntries(
        Object.entries(values).filter(([, value]) =>
            typeof value === 'string' ? value.trim() !== '' : value !== undefined && value !== null,
        ),
    )
}

interface UseAutoFiltersParams<TFilters> {
    schema: ZodType<TFilters>
    onApply: (filters: TFilters) => void
}

export function useAutoFilters<TFilters extends FieldValues>({ schema, onApply }: UseAutoFiltersParams<TFilters>) {
    const form = useForm<TFilters>()
    const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
    const appliedRef = useRef('{}')
    const onApplyRef = useRef(onApply)

    useEffect(() => {
        onApplyRef.current = onApply
    }, [onApply])

    const applyNow = () => {
        clearTimeout(timerRef.current)

        const result = schema.safeParse(removeEmptyValues(form.getValues()))
        if (!result.success) return

        const serialized = JSON.stringify(result.data)
        if (serialized === appliedRef.current) return

        appliedRef.current = serialized
        onApplyRef.current(result.data)
    }

    useEffect(() => {
        const subscription = form.watch((values, { name, type }) => {
            if (type !== 'change' || !name) return

            clearTimeout(timerRef.current)
            const isText = typeof (values as FieldValues)[name] === 'string'
            timerRef.current = setTimeout(applyNow, isText ? TEXT_DELAY_MS : 0)
        })

        return () => {
            clearTimeout(timerRef.current)
            subscription.unsubscribe()
        }
    }, [form])

    const clear = () => {
        const emptyValues = Object.fromEntries(Object.keys(form.getValues()).map((name) => [name, undefined]))
        form.reset(emptyValues as TFilters)
        applyNow()
    }

    const activeNames = Object.keys(removeEmptyValues(form.watch()))

    return { form, applyNow, clear, activeNames }
}
