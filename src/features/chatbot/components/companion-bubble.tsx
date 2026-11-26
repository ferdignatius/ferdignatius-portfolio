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
              : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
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
              className="absolute -top-3 -right-3 z-10 flex size-8 items-center justify-center rounded-full border border-white/60 bg-soft-ivory/90 text-muted-foreground shadow-sm backdrop-blur-xl transition-[color,background-color,transform] duration-150 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold dark:border-white/20 dark:bg-[#1C201C]/90"
            >
              <X className="size-4" strokeWidth={1.5} />
            </button>

            <p className="text-[13px] font-normal leading-relaxed text-foreground">
              {text}
            </p>

            {actionLabel && onAction && (
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={onAction}
                  className="inline-flex min-h-8 items-center gap-2 rounded-full bg-forest-ink px-3 py-1 text-xs font-medium text-soft-ivory shadow-sm transition-[background-color,transform] duration-150 hover:bg-forest-ink/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold dark:bg-antique-gold dark:text-deep-charcoal dark:hover:bg-antique-gold/90"
                >
                  <MessageCircle className="size-4" strokeWidth={1.5} />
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
