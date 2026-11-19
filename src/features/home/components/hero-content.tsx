import * as React from "react"
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "motion/react"
import { BodyCopy, MagneticButton } from "@/components/refined"
import { ScrollFillHeadline } from "@/components/ui/scroll-fill"
import { useLocale } from "@/components/providers/locale-provider"
import { ArrowDown } from "lucide-react"

interface HeroContentProps {
  progress?: MotionValue<number>
}

const HEADLINE_FILL_END = 0.62

export function HeroContent({ progress }: HeroContentProps) {
  const shouldReduceMotion = useReducedMotion()
  const { locale } = useLocale()
  const fallbackProgress = useMotionValue(1)
  const activeProgress = progress ?? fallbackProgress

  const [isHeadlineComplete, setIsHeadlineComplete] = React.useState(
    () => Boolean(shouldReduceMotion) || activeProgress.get() >= HEADLINE_FILL_END,
  )

  useMotionValueEvent(activeProgress, "change", (latest) => {
    if (shouldReduceMotion) return
    const complete = latest >= HEADLINE_FILL_END
    setIsHeadlineComplete((prev) => (prev === complete ? prev : complete))
  })

  const showRest = Boolean(shouldReduceMotion) || isHeadlineComplete

  React.useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("hero:headline-complete", { detail: showRest }),
    )
  }, [showRest])

  return (
    <div className="relative z-10 flex w-full max-w-3xl flex-col items-start text-left">
      {/* Monumental Scroll-Fill Headline */}
      <div className="mb-4 sm:mb-6 w-full">
        <ScrollFillHeadline
          as="h1"
          align="left"
          lines={["Ferdinand", "Ignatius Surya"]}
          progress={activeProgress}
          progressRange={[0.02, HEADLINE_FILL_END]}
        />
      </div>

      {/* Brand Narrative & Professional Archetype — revealed once headline is 100% filled */}
      <motion.div
        initial={false}
        animate={
          showRest
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: shouldReduceMotion ? 0 : 14 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
        }
        className="mb-8 sm:mb-10 max-w-2xl space-y-1.5 sm:space-y-2 will-change-[opacity,transform]"
        style={{ pointerEvents: showRest ? "auto" : "none" }}
        aria-hidden={!showRest}
      >
        <p className="font-display text-lg sm:text-2xl md:text-3xl italic text-antique-gold leading-snug">
          Rooted in Wisdom, Shaped by Creation
        </p>
        <BodyCopy
          size="lg"
          className="text-sm sm:text-base md:text-lg text-foreground/85 font-medium"
        >
          Software Engineer &amp; System Builder
        </BodyCopy>
      </motion.div>

      {/* Dual Action CTAs — revealed once headline is 100% filled */}
      <motion.div
        initial={false}
        animate={
          showRest
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: shouldReduceMotion ? 0 : 18 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                duration: 0.5,
                delay: showRest ? 0.08 : 0,
                ease: [0.16, 1, 0.3, 1],
              }
        }
        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3 sm:gap-4 w-full sm:w-auto will-change-[opacity,transform]"
        style={{ pointerEvents: showRest ? "auto" : "none" }}
        aria-hidden={!showRest}
      >
        <MagneticButton
          variant="default"
          size="lg"
          className="w-full sm:w-auto justify-center"
          asChild
        >
          <a href="#about" tabIndex={showRest ? 0 : -1}>
            {locale === "id" ? "Jelajahi Perjalanan" : "Explore Journey"}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </MagneticButton>

        <MagneticButton
          variant="outline"
          size="lg"
          className="w-full sm:w-auto justify-center"
          asChild
        >
          <a href="#projects" tabIndex={showRest ? 0 : -1}>
            {locale === "id" ? "Karya Rekayasa" : "Engineering Works"}
          </a>
        </MagneticButton>
      </motion.div>
    </div>
  )
}
