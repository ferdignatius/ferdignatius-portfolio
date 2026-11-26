import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

interface FooterOceanProps {
  className?: string
}

/**
 * Wira-styled 4K-crisp Nusantara Ocean Motion Graphic rising from the page background
 * into deep Forest-Ocean waters (#4B3524 ink outlines, #FCF7EB cream foam, #D7A455 gold glints).
 * Runs purely on 60fps GPU-composited SVG layers with zero external runtime overhead.
 */
export function FooterOcean({ className }: FooterOceanProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative h-28 w-full overflow-hidden select-none sm:h-36 md:h-44",
        className,
      )}
    >
      {/* Layer 1: Distant swell */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 28, repeat: Infinity, ease: "linear" }
        }
        className="absolute inset-x-0 bottom-4 flex w-[200%] will-change-transform sm:bottom-6"
      >
        <svg
          viewBox="0 0 2880 140"
          preserveAspectRatio="none"
          className="h-24 w-full text-[#4D6D7A]/80 dark:text-[#3A5662]/85 sm:h-32 md:h-36"
        >
          <path
            fill="currentColor"
            stroke="#4B3524"
            strokeWidth="3"
            strokeLinejoin="round"
            d="M0,74 C180,54 360,54 540,74 C720,94 900,52 1080,52 C1260,52 1350,74 1440,74 C1620,54 1800,54 1980,74 C2160,94 2340,52 2520,52 C2700,52 2790,74 2880,74 L2880,140 L0,140 Z"
          />
          <path
            fill="none"
            stroke="#ECD19B"
            strokeWidth="2.6"
            strokeLinecap="round"
            d="M220,64 Q360,56 500,65 M1660,64 Q1800,56 1940,65"
          />
        </svg>
      </motion.div>

      {/* Layer 2: Midground Ocean Slate current */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: ["-50%", "0%"], y: [0, -3, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
              x: { duration: 20, repeat: Infinity, ease: "linear" },
              y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
            }
        }
        className="absolute inset-x-0 bottom-2 flex w-[200%] will-change-transform sm:bottom-3"
      >
        <svg
          viewBox="0 0 2880 140"
          preserveAspectRatio="none"
          className="h-20 w-full text-[#33515D] dark:text-[#243B44] sm:h-28 md:h-32"
        >
          <path
            fill="currentColor"
            stroke="#4B3524"
            strokeWidth="3.2"
            strokeLinejoin="round"
            d="M0,62 C140,98 320,98 480,62 C640,26 820,26 980,62 C1140,98 1300,84 1440,62 C1580,98 1760,98 1920,62 C2080,26 2260,26 2420,62 C2580,98 2740,84 2880,62 L2880,140 L0,140 Z"
          />
          <path
            fill="none"
            stroke="#FCF7EB"
            strokeWidth="3"
            strokeLinecap="round"
            d="M610,44 Q720,38 830,45 M2050,44 Q2160,38 2270,45"
          />
        </svg>
      </motion.div>

      {/* Layer 3: Foreground Forest-Ocean tide */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: ["0%", "-50%"], y: [0, 2, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
              x: { duration: 14, repeat: Infinity, ease: "linear" },
              y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
            }
        }
        className="absolute inset-x-0 bottom-0 flex w-[200%] will-change-transform"
      >
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="h-16 w-full text-[#1F342E] dark:text-[#14201C] sm:h-22 md:h-24"
        >
          <path
            fill="currentColor"
            stroke="#4B3524"
            strokeWidth="3.5"
            strokeLinejoin="round"
            d="M0,52 C160,18 320,18 480,52 C640,86 800,86 960,52 C1120,18 1280,26 1440,52 C1600,18 1760,18 1920,52 C2080,86 2240,86 2400,52 C2560,18 2720,26 2880,52 L2880,120 L0,120 Z"
          />
          <path
            fill="none"
            stroke="#D7A455"
            strokeWidth="3"
            strokeLinecap="round"
            d="M275,34 Q360,29 445,35 M1715,34 Q1800,29 1885,35"
          />
        </svg>
      </motion.div>
    </div>
  )
}
