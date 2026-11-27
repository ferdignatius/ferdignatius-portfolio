import { motion, useReducedMotion } from "motion/react"
import { ArrowDown } from "lucide-react"
import { MagneticButton } from "@/components/refined"
import { useLocale } from "@/components/providers/locale-provider"

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function HeroContent() {
  const shouldReduceMotion = useReducedMotion()
  const { locale } = useLocale()
  const isId = locale === "id"

  const enterInitial = shouldReduceMotion ? false : { opacity: 0, y: 10 }
  const enterAnimate = { opacity: 1, y: 0 }

  return (
    <div className="pointer-events-auto relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
      {/* Brand Philosophy Line */}
      <motion.p
        initial={enterInitial}
        animate={enterAnimate}
        transition={{ duration: shouldReduceMotion ? 0 : 0.36, ease: EASE_OUT }}
        className="mb-4 font-mono text-xs leading-4 tracking-[0.01em] text-foreground/75"
      >
        {isId
          ? "Berakar pada kearifan, dibentuk oleh karya"
          : "Rooted in wisdom, shaped by creation"}
      </motion.p>

      {/* Display Serif Headline */}
      <motion.h1
        initial={enterInitial}
        animate={enterAnimate}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.42,
          delay: shouldReduceMotion ? 0 : 0.05,
          ease: EASE_OUT,
        }}
        className="font-display text-5xl font-normal leading-[1.04] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-7xl"
      >
        Ferdinand Ignatius Surya
      </motion.h1>

      {/* Clear Role & Craft Subhead */}
      <motion.p
        initial={enterInitial}
        animate={enterAnimate}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.42,
          delay: shouldReduceMotion ? 0 : 0.1,
          ease: EASE_OUT,
        }}
        className="mt-4 max-w-xl font-sans text-base leading-7 font-normal text-foreground/85 sm:text-lg"
      >
        {isId
          ? "Software engineer dan system builder yang merancang platform web dan sistem terdistribusi yang tangguh"
          : "Software engineer and system builder crafting resilient web platforms and distributed systems"}
      </motion.p>

      {/* Primary & Secondary Actions */}
      <motion.div
        initial={enterInitial}
        animate={enterAnimate}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.42,
          delay: shouldReduceMotion ? 0 : 0.15,
          ease: EASE_OUT,
        }}
        className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
      >
        <MagneticButton
          variant="default"
          size="lg"
          className="w-full justify-center sm:w-auto"
          asChild
        >
          <a href="#about">
            {isId ? "Jelajahi perjalanan" : "Explore journey"}
            <ArrowDown className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </MagneticButton>

        <MagneticButton
          variant="outline"
          size="lg"
          className="w-full justify-center sm:w-auto"
          asChild
        >
          <a href="#projects">
            {isId ? "Lihat karya" : "View works"}
          </a>
        </MagneticButton>
      </motion.div>
    </div>
  )
}
