import * as React from "react"
import { cn } from "@/lib/utils"

export type SectionAtmosphereVariant = "topography" | "blueprint" | "currents"

export interface SectionAtmosphereProps {
  variant: SectionAtmosphereVariant
  className?: string
}

/**
 * Quiet tactile archival paper grain overlay.
 * Uses a single inline SVG fractal noise pattern at ultra-low opacity
 * so parchment surfaces read like physical paper rather than flat hex fills.
 */
export function PaperGrainOverlay({ className }: { className?: string }) {
  const patternId = React.useId()

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 size-full select-none opacity-[0.035] dark:opacity-[0.05]",
        className,
      )}
    >
      <filter id={patternId}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${patternId})`} />
    </svg>
  )
}

/**
 * Ultra-subtle contextual Nusantara hairline motifs (4%–6% opacity)
 * tailored per home act without competing with typography or imagery.
 */
export function SectionAtmosphere({
  variant,
  className,
}: SectionAtmosphereProps) {
  const id = React.useId()

  if (variant === "topography") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-0 overflow-hidden select-none text-forest-ink/[0.06] dark:text-sage-mist/[0.08]",
          className,
        )}
      >
        {/* Topographic Archipelago Contour Lines */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="size-full"
          fill="none"
        >
          <g stroke="currentColor" strokeWidth="1">
            <path d="M-80,170 C140,120 280,240 460,180 C620,125 710,40 880,65" />
            <path d="M-80,215 C160,165 305,285 495,215 C665,152 750,75 935,95" />
            <path d="M-80,265 C185,215 335,330 530,250 C705,180 795,115 990,130" />
            <path d="M890,840 C1040,745 1170,795 1310,705 C1390,655 1455,610 1520,625" />
            <path d="M960,880 C1100,790 1215,830 1350,745 C1420,700 1475,660 1530,675" />
            <path d="M1040,915 C1165,835 1265,865 1390,790 C1450,755 1495,725 1540,735" />
          </g>
        </svg>
      </div>
    )
  }

  if (variant === "blueprint") {
    const gridId = `blueprint-grid-${id}`
    const maskId = `blueprint-mask-${id}`

    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-0 overflow-hidden select-none text-forest-ink/[0.055] dark:text-antique-gold/[0.06]",
          className,
        )}
      >
        {/* Softly masked architectural drafting grid */}
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full">
          <defs>
            <pattern
              id={gridId}
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 72 0 L 0 0 0 72"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id={maskId} cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="white" stopOpacity="0.9" />
              <stop offset="70%" stopColor="white" stopOpacity="0.45" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
          <mask id={`${maskId}-shape`}>
            <rect width="1440" height="900" fill={`url(#${maskId})`} />
          </mask>
          <rect
            width="1440"
            height="900"
            fill={`url(#${gridId})`}
            mask={`url(#${maskId}-shape)`}
          />
        </svg>
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 overflow-hidden select-none text-ocean-slate/[0.075] dark:text-sage-mist/[0.08]",
        className,
      )}
    >
      {/* Subtle Archipelago Current Arcs Leading Toward FooterOcean */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="size-full"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1">
          <path d="M-40,700 Q360,625 720,700 T1480,700" />
          <path d="M-40,745 Q360,670 720,745 T1480,745" />
          <path d="M-40,790 Q360,715 720,790 T1480,790" />
        </g>
      </svg>
    </div>
  )
}
