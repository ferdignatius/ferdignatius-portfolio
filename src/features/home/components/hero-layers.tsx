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
          d="M0,450 Q360,280 720,380 T1440,320 L1440,600 L0,600 Z"
        />
      </motion.svg>

      {/* Layer 2: Mountain Ridge & Midground Mist */}
      <motion.svg
        style={{ y: layer2Y }}
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-1/2 w-full text-moss-green/30"
      >
        <path
          fill="currentColor"
          d="M0,480 Q280,360 640,430 T1440,390 L1440,600 L0,600 Z"
        />
      </motion.svg>

      {/* Layer 3: Cultural Settlements & Candi Horizon (30% Civilization) */}
      <motion.svg
        style={{ y: layer3Y }}
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-2/5 w-full text-forest-ink/40"
      >
        <path
          fill="currentColor"
          d="M0,520 Q480,440 960,490 T1440,460 L1440,600 L0,600 Z"
        />
      </motion.svg>

      {/* Layer 4: Tropical Foreground Flora & Fern Silhouettes */}
      <motion.svg
        style={{ y: layer4Y }}
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-1/4 w-full text-foreground/20"
      >
        <path
          fill="currentColor"
          d="M0,560 Q320,510 720,540 T1440,510 L1440,600 L0,600 Z"
        />
      </motion.svg>
    </div>
  )
}

