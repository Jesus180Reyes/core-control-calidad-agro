import { useState } from 'react'

export function useSupportPanel() {
    const [selectedId, setSelectedId] = useState<number | null>(null)
    const [locked, setLocked] = useState(false)

    const changeSelection = (userId: number | null) => {
        if (!locked) setSelectedId(userId)
    }

    return {
        selectedId,
        locked,
        setLocked,
        selectUser: (userId: number) => changeSelection(userId),
        closePanel: () => changeSelection(null),
    }
}
