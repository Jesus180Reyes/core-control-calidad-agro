function normalizeText(text: string) {
    return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
}

export function matchesSearch(text: string, search = '') {
    const normalized = normalizeText(text)
    return normalizeText(search).split(/\s+/).every((term) => normalized.includes(term))
}
