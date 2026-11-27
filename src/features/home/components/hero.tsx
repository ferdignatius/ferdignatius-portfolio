import * as React from "react"
import { PageContainer } from "@/components/layout"
import { HeroClouds } from "./hero-clouds"
import { HeroContent } from "./hero-content"
import { HeroDesk } from "./hero-desk"
import { HeroSkyMotion } from "./hero-sky-motion"

export function Hero() {
  const [showDeskShadow, setShowDeskShadow] = React.useState(true)

  React.useEffect(() => {
    window.dispatchEvent(new CustomEvent("hero:anchor-ready"))
    const onBehindDesk = (e: Event) => {
      setShowDeskShadow(Boolean((e as CustomEvent<boolean>).detail))
    }
    window.addEventListener("companion:behind-desk", onBehindDesk)
    return () => {
      window.removeEventListener("companion:behind-desk", onBehindDesk)
    }
  }, [])

  return (
    <section
      id="landscape"
      data-guide="act-1"
      aria-label="Act I: The Living Landscape"
      className="relative flex min-h-[100dvh] w-full snap-start flex-col overflow-hidden bg-gradient-to-b from-[#EDE7DA] via-[#DFE5E1] to-warm-parchment dark:from-[#1B211E] dark:via-[#212824] dark:to-deep-charcoal"
    >
      {/* Wira-styled Nusantara Sky Motion Graphic (clouds, sun disc, sparkles) */}
      <HeroSkyMotion />

      {/* Centered Sky Headline & Bottom-Center Desk Foreground (z-20 sits above docked mascot at z-[15] when at top) */}
      <PageContainer className="pointer-events-none relative z-20 flex min-h-[100dvh] flex-col justify-between pt-28 pb-0 sm:pt-36 lg:pt-40">
        <HeroContent />

        {/* Lower Center Stage: Anchor marker for CompanionDock GPU transform + Minimalist Nusantara Desk */}
        <div className="relative mx-auto mt-12 w-full max-w-[360px] sm:mt-16 sm:max-w-[540px] md:max-w-[640px] lg:max-w-[680px]">
          <div
            data-hero-mascot-anchor="true"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[59%] left-1/2 aspect-square w-[31.76%] -translate-x-1/2"
          />

          {/* Minimalist Nusantara Workbench Foreground (sits in front of Wira while at Hero) */}
          <div className="pointer-events-none relative z-20">
            <HeroDesk showMascotShadow={showDeskShadow} />
          </div>
        </div>
      </PageContainer>

      {/* Bottom Nusantara Clouds seamlessly blending into the next section */}
      <HeroClouds />
    </section>
  )
}

// Backward compatibility alias
export const LivingLandscapeHero = Hero
