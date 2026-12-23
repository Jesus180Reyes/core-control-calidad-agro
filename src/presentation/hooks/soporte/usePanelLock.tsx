import { useEffect } from 'react'

export function usePanelLock(isLocked: boolean, onLockChange: (locked: boolean) => void) {
    useEffect(() => {
        onLockChange(isLocked)
        return () => onLockChange(false)
    }, [isLocked, onLockChange])
}
