"use client"

import * as React from "react"
import { ArrowRight, Compass, X } from "lucide-react"
import { CompanionPanelSurface } from "@/components/refined"
import { Button } from "@/components/ui/button"
import type { TourStep } from "../types/companion"

export interface CompanionTourOverlayProps {
  isActive: boolean
  step: TourStep | null
  stepIndex: number
  totalSteps: number
  targetRect: DOMRect | null
  locale: "id" | "en"
  onNext: () => void
  onStop: () => void
}

export function CompanionTourOverlay({
  isActive,
  step,
  stepIndex,
  totalSteps,
  targetRect,
  locale,
  onNext,
  onStop,
}: CompanionTourOverlayProps) {
  const isId = locale === "id"

  React.useEffect(() => {
    if (!isActive) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onStop()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isActive, onStop])

  if (!isActive || !step) return null

  const highlightStyle: React.CSSProperties | undefined = targetRect
    ? {
        top: Math.max(8, targetRect.top - 8),
        left: Math.max(8, targetRect.left - 8),
        width: Math.min(window.innerWidth - 16, targetRect.width + 16),
        height: Math.min(window.innerHeight - 16, targetRect.height + 16),
      }
    : undefined

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40"
      role="dialog"
      aria-label={isId ? "Tur Terpandu Wira" : "Wira Guided Tour"}
    >
      {highlightStyle && (
        <div
          aria-hidden="true"
          style={highlightStyle}
          className="fixed rounded-2xl border-2 border-antique-gold/75 shadow-[0_0_0_9999px_rgba(36,40,36,0.32)] transition-all duration-300"
        />
      )}

      <div className="pointer-events-auto fixed bottom-28 left-1/2 z-50 w-[min(380px,calc(100vw-24px))] -translate-x-1/2 sm:bottom-32">
        <CompanionPanelSurface className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="size-4 text-terracotta" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-antique-gold">
                {stepIndex + 1} / {totalSteps}
              </span>
            </div>
            <button
              type="button"
              onClick={onStop}
              aria-label={isId ? "Akhiri tur" : "End tour"}
              className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <h3 className="mt-1.5 font-display text-xl font-semibold text-foreground">
            {step.title[locale]}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {step.description[locale]}
          </p>

          <div className="mt-4 flex items-center justify-between gap-2">
            <Button variant="ghost" size="sm" onClick={onStop} className="min-h-[40px] text-xs">
              {isId ? "Lewati" : "Skip"}
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={onNext}
              className="min-h-[40px] gap-1.5 bg-forest-ink text-soft-ivory hover:bg-forest-ink/90 text-xs"
            >
              <span>
                {stepIndex + 1 >= totalSteps
                  ? isId
                    ? "Selesai"
                    : "Finish"
                  : isId
                    ? "Selanjutnya"
                    : "Next"}
              </span>
              <ArrowRight className="size-3.5" />
            </Button>
          </div>
        </CompanionPanelSurface>
      </div>
    </div>
  )
}
