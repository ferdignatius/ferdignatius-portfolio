import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "motion/react"

const ARTWORK_PATH =
  "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg"

export function LandscapeLayers() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  // Spring physics for smooth depth momentum
  const smoothScroll = useSpring(scrollY, {
    stiffness: 90,
    damping: 24,
    mass: 0.8,
  })

  // Layer parallax translations (disabled when reduced motion is requested)
  const layer1Y = useTransform(smoothScroll, [0, 800], [0, shouldReduceMotion ? 0 : 120])
  const layer2Y = useTransform(smoothScroll, [0, 800], [0, shouldReduceMotion ? 0 : 70])
  const layer3Y = useTransform(smoothScroll, [0, 800], [0, shouldReduceMotion ? 0 : 35])
  const layer4Y = useTransform(smoothScroll, [0, 800], [0, shouldReduceMotion ? 0 : 15])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Master Artwork Canvas: Raden Saleh (1867) Javanese Landscape */}
      <motion.div
        style={{ y: layer1Y }}
        className="absolute -inset-x-4 -top-8 -bottom-16 opacity-85"
      >
        <img
          src={ARTWORK_PATH}
          alt=""
          className="h-full w-full object-cover object-center filter saturate-[0.95] contrast-[1.05]"
          loading="eager"
          decoding="async"
        />
        {/* Editorial parchment gradient veil for contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/25" />
      </motion.div>

      {/* Layer 1: Atmospheric Sky & Distant Silhouette (Volcanic Highlands) */}
      <motion.svg
        style={{ y: layer1Y }}
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-3/5 w-full text-sage-mist/25"
      >
        <path
          fill="currentColor"
          d="M0 600 L0 320 Q360 210 720 290 T1440 240 L1440 600 Z"
        />
      </motion.svg>

      {/* Layer 2: Mid-ground Tropical Canopy & Mist Terraces */}
      <motion.svg
        style={{ y: layer2Y }}
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-1/2 w-full text-moss-green/35"
      >
        <path
          fill="currentColor"
          d="M0 600 L0 380 Q320 300 680 370 T1440 330 L1440 600 Z"
        />
      </motion.svg>

      {/* Layer 3: Civilization (Candi / Heritage Architecture Silhouette) */}
      <motion.svg
        style={{ y: layer3Y }}
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-2/5 w-full text-forest-ink/50"
      >
        <path
          fill="currentColor"
          d="M0 500 L0 420 Q280 390 560 410 Q800 370 1080 430 T1440 400 L1440 500 Z"
        />
      </motion.svg>

      {/* Layer 4: Foreground Organic Flora & Framing */}
      <motion.svg
        style={{ y: layer4Y }}
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-1/3 w-full text-forest-ink/75"
      >
        <path
          fill="currentColor"
          d="M0 400 L0 360 Q420 320 840 350 T1440 320 L1440 400 Z"
        />
      </motion.svg>

      {/* Parchment bottom fade to seamlessly blend into Act II */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}
