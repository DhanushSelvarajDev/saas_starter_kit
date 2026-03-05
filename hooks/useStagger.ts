"use client"

import { useEffect, useState } from "react"

/**
 * useStagger — returns an array of indices that have been "revealed" so far.
 * Items are added one-by-one with a configurable `delay` (ms) between each.
 *
 * @param count    total number of items
 * @param visible  gate: starts only when this is true
 * @param delay    ms between successive reveals (default 80 ms)
 */
export function useStagger(count: number, visible: boolean, delay = 80) {
    const [shown, setShown] = useState<number[]>([])

    useEffect(() => {
        if (!visible) return
        const timers: ReturnType<typeof setTimeout>[] = []
        for (let i = 0; i < count; i++) {
            timers.push(setTimeout(() => setShown(prev => [...prev, i]), i * delay))
        }
        return () => timers.forEach(clearTimeout)
    }, [visible, count, delay])

    return shown
}
