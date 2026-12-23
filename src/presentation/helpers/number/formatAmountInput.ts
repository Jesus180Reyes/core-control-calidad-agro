const MAX_INTEGER_DIGITS = 13
const MAX_DECIMALS = 2

export function formatAmountInput(value: string): string {
    const clean = value.replace(/[^\d.]/g, '')
    const dot = clean.indexOf('.')
    const hasDot = dot !== -1

    const integerRaw = hasDot ? clean.slice(0, dot) : clean
    const decimals = hasDot ? clean.slice(dot + 1).replace(/\./g, '').slice(0, MAX_DECIMALS) : ''

    const integer = integerRaw.replace(/^0+(?=\d)/, '').slice(0, MAX_INTEGER_DIGITS)
    const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

    return hasDot ? `${grouped}.${decimals}` : grouped
}

export function formatAmount(value: number): string {
    return formatAmountInput(value.toFixed(MAX_DECIMALS))
}

export function parseAmount(value: unknown): number | undefined {
    if (typeof value === 'number') return Number.isFinite(value) ? value : undefined
    if (typeof value !== 'string') return undefined

    const clean = value.replace(/,/g, '').trim()
    if (clean === '') return undefined

    const number = Number(clean)

    return Number.isFinite(number) ? number : undefined
}
