import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

interface HeroCloudsProps {
  className?: string
}

/**
 * Soft Wira-palette Nusantara cloud horizon anchored at the bottom of the Hero.
 * Drifts slowly at 60fps and melts seamlessly into --background for the next section.
 */
export function HeroClouds({ className }: HeroCloudsProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 select-none overflow-hidden sm:h-36 md:h-40",
        className,
      )}
    >
      {/* Back soft cream cloud ridge (gentle 80s drift, subtle contour) */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 80, repeat: Infinity, ease: "linear" }
        }
        className="absolute inset-x-0 bottom-2 flex w-[200%] will-change-transform sm:bottom-3"
      >
        <svg
          viewBox="0 0 2880 180"
          preserveAspectRatio="none"
          className="h-24 w-full text-[#FCF7EB]/70 dark:text-[#262D29]/75 sm:h-32 md:h-36"
        >
          <path
            fill="currentColor"
            stroke="#4B3524"
            strokeOpacity="0.2"
            strokeWidth="1.8"
            strokeLinejoin="round"
            d="M0,122 C110,78 230,78 330,108 C430,62 560,60 660,104 C760,70 880,74 970,108 C1080,60 1210,60 1310,104 C1365,92 1405,104 1440,122 C1550,78 1670,78 1770,108 C1870,62 2000,60 2100,104 C2200,70 2320,74 2410,108 C2520,60 2650,60 2750,104 C2805,92 2845,104 2880,122 L2880,180 L0,180 Z"
          />
          <path
            fill="none"
            stroke="#ECD19B"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeLinecap="round"
            d="M460,72 Q535,62 605,76 M1105,70 Q1185,60 1260,76 M1900,72 Q1975,62 2045,76 M2545,70 Q2625,60 2700,76"
          />
        </svg>
      </motion.div>

      {/* Front cloud layer melting seamlessly into --background (no hard outline) */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { x: ["-50%", "0%"] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 62, repeat: Infinity, ease: "linear" }
        }
        className="absolute inset-x-0 bottom-0 flex w-[200%] will-change-transform"
      >
        <svg
          viewBox="0 0 2880 150"
          preserveAspectRatio="none"
          className="h-16 w-full text-background sm:h-24 md:h-28"
        >
          <path
            fill="currentColor"
            d="M0,104 C105,62 225,64 325,94 C425,48 555,46 655,90 C755,56 875,62 965,94 C1075,46 1205,46 1305,90 C1365,78 1405,88 1440,104 C1545,62 1665,64 1765,94 C1865,48 1995,46 2095,90 C2195,56 2315,62 2405,94 C2515,46 2645,46 2745,90 C2805,78 2845,88 2880,104 L2880,150 L0,150 Z"
          />
        </svg>
      </motion.div>
    </div>
  )
}
