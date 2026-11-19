import * as React from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { AtmosphericMist } from "./hero-atmospheric-mist"
import { HeroContent } from "./hero-content"
import { PageContainer } from "@/components/layout"

const ARTWORK_PATH =
  "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg"

export function Hero() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  const artworkY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"])
  const artworkScale = useTransform(scrollYProgress, [0, 1], [1.18, 1.12])
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.16], [0.9, 0])

  return (
    <section
      ref={sectionRef}
      id="landscape"
      data-guide="act-1"
      aria-label="Act I: The Living Landscape"
      className={
        shouldReduceMotion
          ? "relative w-full min-h-[100dvh] bg-background"
          : "relative w-full min-h-[190dvh] bg-background"
      }
    >
      {/* Sticky Parallax Viewport */}
      <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-start overflow-hidden">
        {/* Master Artwork Backdrop — Raden Saleh (ca. 1867) with parallax depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        >
          <motion.img
            src={ARTWORK_PATH}
            alt=""
            style={
              shouldReduceMotion
                ? undefined
                : { y: artworkY, scale: artworkScale }
            }
            className="h-full w-full object-cover object-[35%_bottom] sm:object-bottom opacity-90 filter saturate-[0.95] contrast-[1.05] will-change-transform"
            loading="eager"
            decoding="async"
          />
          {/* Adaptive gradient veil: On mobile portrait, darker bottom & left veil ensures WCAG AA text contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/60 to-background/30 sm:bg-gradient-to-r sm:from-background/70 sm:via-background/40 sm:to-background/25" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Atmospheric Mist & Sunlight Glow */}
        <AtmosphericMist />

        {/* Hero Narrative & Bottom-Revealed CTA */}
        <PageContainer className="relative z-10 py-20 sm:py-24 md:py-28 flex flex-col justify-center min-h-[100dvh]">
          <HeroContent progress={scrollYProgress} />
        </PageContainer>

        {/* Scroll Down Mouse Indicator — fades out as user begins scrolling */}
        {!shouldReduceMotion && (
          <motion.div
            data-companion-avoid="true"
            style={{ opacity: scrollIndicatorOpacity }}
            className="hidden sm:flex absolute bottom-6 sm:bottom-8 left-1/2 z-10 -translate-x-1/2 flex-col items-center gap-1.5 pointer-events-none"
          >
            <span className="text-[10px] uppercase tracking-widest font-mono text-foreground/80">
              Scroll
            </span>
            <div className="h-8 w-4.5 rounded-full border-2 border-foreground/60 p-1">
              <div className="h-1.5 w-1 rounded-full bg-terracotta mx-auto animate-bounce" />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

// Backward compatibility alias
export const LivingLandscapeHero = Hero
