"use client"

import * as React from "react"
import { useMotionValue, useSpring } from "motion/react"
import {
  calculateSafeHorizontalBounds,
  clampHorizontalOffset,
  collectBottomRailAvoidRects,
  findCollisionFreeTargetX,
  type HorizontalBounds,
} from "../lib/horizontal-rail"

export interface UseHorizontalWanderOptions {
  enabled: boolean
  isPaused: boolean
  reducedMotion: boolean
  mascotWidth: number
  dockRef: React.RefObject<HTMLDivElement | null>
  onMoveStart?: (direction: "left" | "right") => void
}

export function useHorizontalWander({
  enabled,
  isPaused,
  reducedMotion,
  mascotWidth,
  dockRef,
  onMoveStart,
}: UseHorizontalWanderOptions) {
  const [bounds, setBounds] = React.useState<HorizontalBounds>({
    minX: -300,
    maxX: 0,
  })
  const [currentOffsetX, setCurrentOffsetX] = React.useState(0)
  const [wanderIdleReady, setWanderIdleReady] = React.useState(false)

  const rawX = useMotionValue(0)
  const springX = useSpring(rawX, {
    stiffness: 180,
    damping: 26,
    mass: 0.9,
  })

  const getMargin = React.useCallback(() => {
    if (typeof window === "undefined") return 24
    return window.innerWidth < 640 ? 16 : 24
  }, [])

  // Recompute horizontal rail bounds on viewport resize
  React.useEffect(() => {
    if (typeof window === "undefined") return

    const syncBounds = () => {
      const margin = getMargin()
      const nextBounds = calculateSafeHorizontalBounds(
        window.innerWidth,
        mascotWidth,
        margin,
      )
      setBounds(nextBounds)
      const clamped = clampHorizontalOffset(rawX.get(), nextBounds)
      rawX.set(clamped)
      setCurrentOffsetX(clamped)
    }

    syncBounds()
    window.addEventListener("resize", syncBounds, { passive: true })
    return () => window.removeEventListener("resize", syncBounds)
  }, [getMargin, mascotWidth, rawX])

  // Wait ~4s after load before starting autonomous horizontal exploration
  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setWanderIdleReady(true)
    }, 4_000)
    return () => window.clearTimeout(timer)
  }, [])

  const moveToOffsetX = React.useCallback(
    (targetOffsetX: number) => {
      const clamped = clampHorizontalOffset(targetOffsetX, bounds)
      const prev = rawX.get()
      if (Math.abs(clamped - prev) >= 10) {
        onMoveStart?.(clamped < prev ? "left" : "right")
      }
      rawX.set(clamped)
      setCurrentOffsetX(clamped)
      return clamped
    },
    [bounds, onMoveStart, rawX],
  )

  const resetToDefaultRight = React.useCallback(() => {
    rawX.set(0)
    setCurrentOffsetX(0)
  }, [rawX])

  // Autonomous horizontal wander loop (12-24s cadence)
  React.useEffect(() => {
    if (!enabled || isPaused || reducedMotion || !wanderIdleReady) return
    if (typeof window === "undefined") return

    let timeoutId: number | undefined

    const scheduleNext = () => {
      const delay = 8_000 + Math.random() * 8_000
      timeoutId = window.setTimeout(() => {
        if (document.visibilityState === "visible") {
          const margin = getMargin()
          const avoidRects = collectBottomRailAvoidRects(
            window.innerHeight - mascotWidth - 48,
            dockRef.current,
          )
          const target = findCollisionFreeTargetX({
            currentOffsetX: rawX.get(),
            viewportWidth: window.innerWidth,
            mascotWidth,
            margin,
            avoidRects,
          })
          moveToOffsetX(target)
        }
        scheduleNext()
      }, delay)
    }

    scheduleNext()
    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [
    dockRef,
    enabled,
    getMargin,
    isPaused,
    mascotWidth,
    moveToOffsetX,
    rawX,
    reducedMotion,
    wanderIdleReady,
  ])

  return {
    bounds,
    rawX,
    springX,
    currentOffsetX,
    setCurrentOffsetX,
    moveToOffsetX,
    resetToDefaultRight,
  }
}
