"use client"

import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

interface HeroSkyMotionProps {
  className?: string
}

/**
 * Wira-styled Nusantara sky motion graphic for the Hero backdrop:
 * - Warm Antique Gold sun disc at the lower horizon behind the desk
 * - Stylized cream & warm-brown inked clouds drifting gently in outer flanks
 * - Subtle 4-point sparkles twinkling in the sky margins (clear of center text)
 */
export function HeroSkyMotion({ className }: HeroSkyMotionProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-10 overflow-hidden select-none",
        className,
      )}
    >
      {/* Horizon Sun Disc framing Wira & the Nusantara Desk */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.03, 1], opacity: [0.9, 1, 0.9] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 9, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute bottom-20 left-1/2 -translate-x-1/2 will-change-transform sm:bottom-28"
      >
        <svg
          viewBox="0 0 360 360"
          className="size-64 opacity-35 dark:opacity-18 sm:size-80 md:size-96"
        >
          <circle cx="180" cy="180" r="168" fill="#ECD19B" fillOpacity="0.32" />
          <circle
            cx="180"
            cy="180"
            r="128"
            fill="#D7A455"
            fillOpacity="0.28"
            stroke="#4B3524"
            strokeOpacity="0.18"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          <circle cx="180" cy="180" r="92" fill="#FCF7EB" fillOpacity="0.38" />
        </svg>
      </motion.div>

      {/* Left Upper Drifting Wira Cloud */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 18, 0], y: [0, -5, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 16, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute top-[14%] left-[4%] hidden will-change-transform sm:block lg:left-[8%]"
      >
        <WiraCloudSvg className="w-28 opacity-85 dark:opacity-25 md:w-36" />
      </motion.div>

      {/* Right Upper Drifting Wira Cloud */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -20, 0], y: [0, 6, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 19, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute top-[22%] right-[4%] hidden will-change-transform sm:block lg:right-[9%]"
      >
        <WiraCloudSvg className="w-32 -scale-x-100 opacity-80 dark:opacity-22 md:w-40" />
      </motion.div>

      {/* Left Mid-Lower Small Cloud */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 12, 0], y: [0, 4, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute top-[52%] left-[5%] hidden will-change-transform md:block lg:left-[12%]"
      >
        <WiraCloudSvg className="w-24 opacity-70 dark:opacity-20" />
      </motion.div>

      {/* Right Mid-Lower Small Cloud */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -14, 0], y: [0, -4, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 17, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute top-[48%] right-[6%] hidden will-change-transform md:block lg:right-[13%]"
      >
        <WiraCloudSvg className="w-24 -scale-x-100 opacity-70 dark:opacity-20" />
      </motion.div>
    </div>
  )
}

function WiraCloudSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 80" className={cn("h-auto", className)}>
      <path
        d="M26,60 C15,60 8,53 9,43 C10,34 18,29 27,31 C31,19 44,12 58,15 C66,8 82,8 92,18 C102,14 116,18 122,29 C134,28 145,35 146,46 C147,55 139,60 128,60 Z"
        fill="#FCF7EB"
        stroke="#4B3524"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M22,52 C42,57 116,57 136,51 C132,57 125,58 118,58 L30,58 C25,58 23,55 22,52 Z"
        fill="#EFE4CF"
      />
    </svg>
  )
}

function SkySparkle({
  shouldReduceMotion,
  className,
  fill,
  delay,
}: {
  shouldReduceMotion: boolean
  className?: string
  fill: string
  delay: number
}) {
  return (
    <motion.svg
      viewBox="-12 -12 24 24"
      animate={
        shouldReduceMotion
          ? undefined
          : { opacity: [0.35, 0.9, 0.35], scale: [0.9, 1.08, 0.9] }
      }
      transition={
        shouldReduceMotion
          ? undefined
          : { duration: 4.8, delay, repeat: Infinity, ease: "easeInOut" }
      }
      className={cn("absolute will-change-transform", className)}
    >
      <path
        d="M0,-8 L2.4,-2.4 L8,0 L2.4,2.4 L0,8 L-2.4,2.4 L-8,0 L-2.4,-2.4 Z"
        fill={fill}
        stroke="#4B3524"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </motion.svg>
  )
}
