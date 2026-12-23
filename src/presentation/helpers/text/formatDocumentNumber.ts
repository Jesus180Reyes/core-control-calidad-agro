const DOCUMENT_NUMBER_GROUPS = [3, 3, 2, 8]

export const DOCUMENT_NUMBER_DIGITS = DOCUMENT_NUMBER_GROUPS.reduce((total, size) => total + size, 0)

export function formatDocumentNumber(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, DOCUMENT_NUMBER_DIGITS)

    const groups: string[] = []
    let start = 0

    for (const size of DOCUMENT_NUMBER_GROUPS) {
        if (start >= digits.length) break
        groups.push(digits.slice(start, start + size))
        start += size
    }

    return groups.join('-')
}
