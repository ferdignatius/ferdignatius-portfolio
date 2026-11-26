import { cn } from "@/lib/utils"

interface HeroCloudsProps {
  className?: string
}

/**
 * Layered Nusantara cloud horizon anchored at the bottom of the Hero
 * so the 3D desk and sky transition seamlessly into the page background.
 */
export function HeroClouds({ className }: HeroCloudsProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 z-30 select-none overflow-hidden",
        className,
      )}
    >
      {/* Back soft cloud ridge */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="h-24 w-full text-soft-ivory/65 dark:text-[#232723]/75 sm:h-32 md:h-40"
      >
        <path
          fill="currentColor"
          d="M0,150 C70,95 160,92 230,130 C285,78 395,70 465,118 C535,76 640,86 710,124 C785,68 905,64 975,116 C1050,74 1155,82 1225,124 C1295,88 1380,96 1440,138 L1440,220 L0,220 Z"
        />
      </svg>

      {/* Front solid cloud layer blending into --background */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-16 w-full text-background sm:h-24 md:h-28"
      >
        <path
          fill="currentColor"
          d="M0,110 C80,62 175,64 250,98 C320,46 435,44 510,92 C585,54 685,62 755,98 C830,44 950,42 1025,92 C1100,56 1205,62 1275,98 C1340,68 1400,72 1440,98 L1440,160 L0,160 Z"
        />
      </svg>
    </div>
  )
}
