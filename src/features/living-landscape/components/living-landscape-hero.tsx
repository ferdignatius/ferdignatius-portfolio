import { LandscapeLayers } from "./landscape-layers"
import { AtmosphericMist } from "./atmospheric-mist"
import { HeroContent } from "./hero-content"

export function LivingLandscapeHero() {
  return (
    <section
      id="landscape"
      aria-label="Act I: The Living Landscape"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-background sm:min-h-screen"
    >
      {/* 4-Layer Depth Backdrop */}
      <LandscapeLayers />

      {/* Atmospheric Mist & Sunlight Glow */}
      <AtmosphericMist />

      {/* Hero Narrative & CTA */}
      <HeroContent />
    </section>
  )
}
