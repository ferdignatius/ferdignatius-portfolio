import { AtmosphericMist } from "./hero-atmospheric-mist"
import { HeroContent } from "./hero-content"
import { PageContainer } from "@/components/layout"

const ARTWORK_PATH =
  "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg"

export function Hero() {
  return (
    <section
      id="landscape"
      aria-label="Act I: The Living Landscape"
      className="relative flex min-h-[92vh] w-full items-center justify-start overflow-hidden bg-background sm:min-h-screen"
    >
      {/* Master Artwork Backdrop — Raden Saleh (ca. 1867), center-bottom aligned to showcase foreground details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <img
          src={ARTWORK_PATH}
          alt=""
          className="h-full w-full object-cover object-bottom opacity-90 filter saturate-[0.95] contrast-[1.05]"
          loading="eager"
          decoding="async"
        />
        {/* Subtle gradient veil: darker at left for text readability, transparent at bottom-center so artwork detail shines */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-background/30 to-background/25" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Atmospheric Mist & Sunlight Glow */}
      <AtmosphericMist />

      {/* Hero Narrative & CTA wrapped in Standardized PageContainer for seamless HIG alignment with Navbar */}
      <PageContainer className="relative z-10">
        <HeroContent />
      </PageContainer>

      {/* Scroll Down Mouse Indicator */}
      <div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 opacity-100"
      >
        <span className="text-[10px] uppercase tracking-widest font-mono text-foreground/80">
          Scroll
        </span>
        <div className="h-9 w-5 rounded-full border-2 border-foreground/60 p-1">
          <div className="h-1.5 w-1 rounded-full bg-terracotta mx-auto animate-bounce" />
        </div>
      </div>
    </section>
  )
}

// Backward compatibility alias
export const LivingLandscapeHero = Hero

