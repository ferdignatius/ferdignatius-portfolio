import { motion, useReducedMotion } from "motion/react"

export function AtmosphericMist() {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="absolute inset-0 bg-radial from-antique-gold/10 via-transparent to-transparent opacity-40" />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Primary Ambient Mist Drift */}
      <motion.div
        animate={{
          x: ["-5%", "5%", "-5%"],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-1/4 -left-1/4 h-[150%] w-[150%] rounded-full bg-radial from-sage-mist/20 via-warm-parchment/15 to-transparent blur-3xl"
      />

      {/* Counter-flow Mist Drift with warm sunlight tint */}
      <motion.div
        animate={{
          x: ["4%", "-4%", "4%"],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-1/3 right-0 h-[140%] w-[140%] rounded-full bg-radial from-antique-gold/15 via-soft-ivory/10 to-transparent blur-3xl"
      />
    </div>
  )
}

