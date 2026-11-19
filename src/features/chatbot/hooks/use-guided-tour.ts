"use client"

import * as React from "react"
import { PORTFOLIO_TOUR_STEPS } from "../data/tour-steps"
import type { TourStep } from "../types/companion"

export interface UseGuidedTourOptions {
  onFocusElement?: (rect: DOMRect) => void
  onEnd?: () => void
}

export function useGuidedTour({ onFocusElement, onEnd }: UseGuidedTourOptions) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [targetRect, setTargetRect] = React.useState<DOMRect | null>(null)

  const currentStep: TourStep | null =
    activeIndex !== null ? PORTFOLIO_TOUR_STEPS[activeIndex] ?? null : null

  const syncStep = React.useCallback(
    (index: number) => {
      const step = PORTFOLIO_TOUR_STEPS[index] as TourStep | undefined
      if (!step || typeof document === "undefined") {
        setActiveIndex(null)
        setTargetRect(null)
        onEnd?.()
        return
      }

      const el = document.querySelector(step.selector)
      if (!el) {
        if (index + 1 < PORTFOLIO_TOUR_STEPS.length) {
          syncStep(index + 1)
        } else {
          setActiveIndex(null)
          setTargetRect(null)
          onEnd?.()
        }
        return
      }

      setActiveIndex(index)
      el.scrollIntoView({ behavior: "smooth", block: "center" })

      window.setTimeout(() => {
        const rect = el.getBoundingClientRect()
        setTargetRect(rect)
        onFocusElement?.(rect)
      }, 360)
    },
    [onEnd, onFocusElement],
  )

  const startTour = React.useCallback(() => {
    syncStep(0)
  }, [syncStep])

  const nextStep = React.useCallback(() => {
    if (activeIndex === null) return
    if (activeIndex + 1 >= PORTFOLIO_TOUR_STEPS.length) {
      setActiveIndex(null)
      setTargetRect(null)
      onEnd?.()
      return
    }
    syncStep(activeIndex + 1)
  }, [activeIndex, onEnd, syncStep])

  const stopTour = React.useCallback(() => {
    setActiveIndex(null)
    setTargetRect(null)
    onEnd?.()
  }, [onEnd])

  React.useEffect(() => {
    if (activeIndex === null || !currentStep) return

    const updateRect = () => {
      const el = document.querySelector(currentStep.selector)
      if (el) setTargetRect(el.getBoundingClientRect())
    }

    window.addEventListener("scroll", updateRect, { passive: true })
    window.addEventListener("resize", updateRect, { passive: true })
    return () => {
      window.removeEventListener("scroll", updateRect)
      window.removeEventListener("resize", updateRect)
    }
  }, [activeIndex, currentStep])

  return {
    isActive: activeIndex !== null,
    stepIndex: activeIndex ?? 0,
    totalSteps: PORTFOLIO_TOUR_STEPS.length,
    currentStep,
    targetRect,
    startTour,
    nextStep,
    stopTour,
  }
}
