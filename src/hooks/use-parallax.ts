import * as React from "react"
import { useMotionSettings } from "@/components/providers/motion-provider"

/**
 * Lightweight scroll offset hook for 60fps parallax layers.
 * Uses requestAnimationFrame throttling and respects prefers-reduced-motion.
 */
export function useParallaxScroll() {
  const { reducedMotion } = useMotionSettings()
  const [scrollY, setScrollY] = React.useState(0)

  React.useEffect(() => {
    if (reducedMotion) {
      setScrollY(0)
      return
    }

    let rafId: number | null = null

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        rafId = null
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    // Initial read
    setScrollY(window.scrollY)

    return () => {
      window.removeEventListener("scroll", onScroll)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [reducedMotion])

  return reducedMotion ? 0 : scrollY
}
