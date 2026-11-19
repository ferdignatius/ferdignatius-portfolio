"use client"

import { AnimatePresence, motion } from "motion/react"
import { MessageCircle, X } from "lucide-react"
import { CompanionBubbleSurface } from "@/components/refined"
import { cn } from "@/lib/utils"

export interface CompanionBubbleProps {
  visible: boolean
  text: string
  align: "left" | "center" | "right"
  locale: "id" | "en"
  actionLabel?: string
  reducedMotion: boolean
  elevated?: boolean
  onAction?: () => void
  onDismiss: () => void
  onHideCompanion?: () => void
}

export function CompanionBubble({
  visible,
  text,
  align,
  locale,
  actionLabel,
  reducedMotion,
  elevated = false,
  onAction,
  onDismiss,
}: CompanionBubbleProps) {
  const isId = locale === "id"

  return (
    <AnimatePresence>
      {visible && text && (
        <motion.div
          initial={
            reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.95 }
          }
          animate={
            reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
          }
          exit={
            reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }
          }
          transition={
            reducedMotion
              ? { duration: 0.05 }
              : { type: "spring", stiffness: 360, damping: 28, mass: 0.8 }
          }
          className={cn(
            "absolute bottom-full w-64 sm:w-72",
            elevated ? "mb-20" : "mb-3",
            align === "left" && "left-0",
            align === "center" && "left-1/2 -translate-x-1/2",
            align === "right" && "right-0",
          )}
        >
          <CompanionBubbleSurface align={align}>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={isId ? "Tutup pesan" : "Dismiss message"}
              className="absolute -top-2.5 -right-2.5 z-10 flex size-7 items-center justify-center rounded-full border border-white/60 bg-soft-ivory/90 text-foreground/75 shadow-md backdrop-blur-xl transition-all hover:scale-105 hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold dark:border-white/20 dark:bg-[#1C201C]/90"
            >
              <X className="size-3.5" />
            </button>

            <p className="text-xs font-medium leading-relaxed text-foreground">
              {text}
            </p>

            {actionLabel && onAction && (
              <div className="mt-2.5 flex justify-end">
                <button
                  type="button"
                  onClick={onAction}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-forest-ink/90 px-3 py-1 text-[11px] font-medium text-soft-ivory shadow-sm backdrop-blur-sm transition-all hover:bg-forest-ink hover:scale-[1.02] active:scale-[0.98] dark:bg-antique-gold dark:text-deep-charcoal dark:hover:bg-antique-gold/90"
                >
                  <MessageCircle className="size-3 text-antique-gold dark:text-deep-charcoal" />
                  <span>{actionLabel}</span>
                </button>
              </div>
            )}
          </CompanionBubbleSurface>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
