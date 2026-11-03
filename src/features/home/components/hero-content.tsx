import { motion, useReducedMotion, type Variants } from "motion/react"
import {
  DisplayHeading,
  EditorialLabel,
  BodyCopy,
  MagneticButton,
} from "@/components/refined"
import { useLocale } from "@/components/providers/locale-provider"
import { ArrowDown, Sparkles } from "lucide-react"

export function HeroContent() {
  const shouldReduceMotion = useReducedMotion()
  const { locale } = useLocale()

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10 flex max-w-2xl flex-col items-start text-left"
    >
      {/* Editorial Category Tag */}
      <motion.div variants={itemVariants} className="mb-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-forest-ink/10 bg-soft-ivory/80 px-4 py-1.5 backdrop-blur-md dark:border-warm-parchment/15 dark:bg-deep-charcoal/80">
          <Sparkles className="size-3.5 text-antique-gold" aria-hidden="true" />
          <EditorialLabel accent="antique-gold" className="text-[11px] tracking-[0.2em]">
            {locale === "id" ? "Babak I — Lanskap Nusantara" : "Act I — The Living Landscape"}
          </EditorialLabel>
        </div>
      </motion.div>

      {/* Monumental Headline */}
      <motion.div variants={itemVariants} className="mb-4 max-w-3xl">
        <DisplayHeading as="h1" className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
          Ferdinand Ignatius Surya
        </DisplayHeading>
      </motion.div>

      {/* Brand Narrative & Professional Archetype */}
      <motion.div variants={itemVariants} className="mb-6 max-w-2xl space-y-2">
        <p className="font-display text-xl sm:text-2xl md:text-3xl italic text-antique-gold">
          Rooted in Wisdom, Shaped by Creation
        </p>
        <BodyCopy size="lg" className="text-foreground/80 font-medium">
          Software Engineer & System Builder
        </BodyCopy>
      </motion.div>

      {/* Dual Action CTAs (Apple HIG tactile feedback via MagneticButton) */}
      <motion.div
        variants={itemVariants}
        className="flex flex-wrap items-center justify-start gap-3 sm:gap-4"
      >
        <MagneticButton variant="default" size="lg" asChild>
          <a href="#about">
            {locale === "id" ? "Jelajahi Perjalanan" : "Explore Journey"}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </MagneticButton>

        <MagneticButton variant="outline" size="lg" asChild>
          <a href="#projects">{locale === "id" ? "Karya Rekayasa" : "Engineering Works"}</a>
        </MagneticButton>
      </motion.div>
    </motion.div>
  )
}

