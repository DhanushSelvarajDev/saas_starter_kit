"use client"

import { useEffect, useRef, useState } from "react"

/**
 * useInView — returns [ref, isVisible].
 * Generic so callers can specify the exact element type:
 *   useInView<HTMLDivElement>()   → attach to a <div>
 *   useInView<HTMLElement>()      → attach to a <section> / any element
 */
export function useInView<T extends Element = HTMLElement>(threshold = 0.1) {
    const ref = useRef<T>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true) },
            { threshold },
        )
        if (ref.current) obs.observe(ref.current)
        return () => obs.disconnect()
    }, [threshold])

    return [ref, visible] as const
}
