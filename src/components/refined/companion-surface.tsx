import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Shared Apple Liquid Glass surface tokens:
 * - Multi-layered translucency with high backdrop blur & color saturation
 * - Specular top/edge rim highlight (inset 0 1px 1px) + subtle ambient depth shadow
 * - Adaptive tinting across Light (Soft Ivory) and Wayang Dark (Deep Charcoal) modes
 */
const APPLE_GLASS_SURFACE =
  "relative isolate border border-white/55 bg-soft-ivory/68 text-foreground backdrop-blur-2xl backdrop-saturate-[1.8] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),inset_0_0_0_1px_rgba(255,255,255,0.22),0_20px_48px_-14px_rgba(36,40,36,0.24),0_4px_12px_rgba(36,40,36,0.08)] dark:border-white/15 dark:bg-[#1C201C]/68 dark:text-foreground dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),inset_0_0_0_1px_rgba(255,255,255,0.08),0_22px_52px_-14px_rgba(0,0,0,0.62),0_4px_14px_rgba(0,0,0,0.32)]"

/**
 * Tier-2 Apple Liquid Glass chat panel surface refined over Nusantara tokens.
 */
export function CompanionPanelSurface({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-3xl",
        APPLE_GLASS_SURFACE,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Floating Apple Liquid Glass speech bubble above Wira.
 * Uses a clean visionOS-style floating glass card without opaque corner seams.
 */
export function CompanionBubbleSurface({
  align = "right",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  align?: "left" | "center" | "right"
}) {
  return (
    <div
      data-align={align}
      className={cn(
        "rounded-2xl px-4 py-3 text-xs leading-relaxed",
        APPLE_GLASS_SURFACE,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Minimal >=44x44px Apple Liquid Glass restore pill shown when Wira is collapsed.
 */
export function CompanionRestorePill({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta",
        APPLE_GLASS_SURFACE,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
