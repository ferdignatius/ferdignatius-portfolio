import { PageContainer } from "@/components/layout"
import { HeroContent } from "./hero-content"

const ARTWORK_PATH =
  "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg"

export function Hero() {
  return (
    <section
      id="landscape"
      data-guide="act-1"
      aria-label="Act I: The Living Landscape"
      className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-background"
    >
      {/* Master Artwork Scene — Raden Saleh (ca. 1867), full bleed without synthetic blur blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <img
          src={ARTWORK_PATH}
          alt=""
          className="h-full w-full object-cover object-[58%_bottom] sm:object-bottom filter saturate-[0.96] contrast-[1.03]"
          loading="eager"
          decoding="async"
        />
        {/* Localized scrim behind the upper-left text zone so Gunung Merapi & sky stay vivid */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/55 to-background/20 sm:bg-gradient-to-r sm:from-background/85 sm:via-background/40 sm:to-transparent" />
        {/* Soft horizon transition into page background */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/65 to-transparent" />
      </div>

      {/* Composed First Screen: Vertically centered headline & actions, archival plate credit at bottom-left */}
      <PageContainer className="relative z-10 flex min-h-[100dvh] flex-col pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="flex flex-1 items-center">
          <HeroContent />
        </div>

        <div className="flex items-center gap-3 self-start pt-8">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-terracotta/70 dark:bg-antique-gold/70"
          />
          <p className="font-mono text-xs leading-4 tracking-[0.01em] text-foreground/75">
            Javanese Landscape with Gunung Merapi, Raden Saleh, ca. 1867
          </p>
        </div>
      </PageContainer>
    </section>
  )
}

// Backward compatibility alias
export const LivingLandscapeHero = Hero
