"use client"

import * as React from "react"
import { motion } from "motion/react"
import type {
  MascotMood,
  MicroMotionPreset,
  WiraEmotion,
} from "../types/companion"

export interface CompanionMascotRiveProps {
  mood: MascotMood
  emotion: WiraEmotion
  microMotion: MicroMotionPreset
  isSpeaking: boolean
  isHovered: boolean
  sizePx: number
  reducedMotion: boolean
}

interface InnerRiveProps {
  mood: MascotMood
  isSpeaking: boolean
  isHovered: boolean
  onError: () => void
}

const LazyRiveCanvas = React.lazy(async () => {
  const mod = await import("@rive-app/react-canvas")

  function MascotRiveInner({
    mood,
    isSpeaking,
    isHovered,
    onError,
  }: InnerRiveProps) {
    const { rive, RiveComponent } = mod.useRive({
      src: "/mascot/mascot.riv",
      artboard: "MascotCore",
      stateMachines: "MascotSM",
      autoplay: true,
      autoBind: true,
      onLoadError: onError,
    })

    const viewModel = mod.useViewModel(rive, { useDefault: true })
    const vmInstance = mod.useViewModelInstance(viewModel, {
      useDefault: true,
      rive,
    })

    const { setValue: setMood } = mod.useViewModelInstanceNumber(
      "mood",
      vmInstance,
    )
    const { setValue: setIsSpeaking } = mod.useViewModelInstanceBoolean(
      "isSpeaking",
      vmInstance,
    )
    const { setValue: setIsHovered } = mod.useViewModelInstanceBoolean(
      "isHovered",
      vmInstance,
    )

    React.useEffect(() => {
      setMood(mood)
    }, [mood, setMood])

    React.useEffect(() => {
      setIsSpeaking(isSpeaking)
    }, [isSpeaking, setIsSpeaking])

    React.useEffect(() => {
      setIsHovered(isHovered)
    }, [isHovered, setIsHovered])

    return <RiveComponent className="size-full select-none" />
  }

  return { default: MascotRiveInner }
})

const MICRO_VARIANTS: Record<
  MicroMotionPreset,
  { y?: number[]; rotate?: number[]; scale?: number[]; x?: number[]; duration: number }
> = {
  none: { duration: 0.2 },
  hop: { y: [0, -7, 0], duration: 0.45 },
  wiggle: { rotate: [0, -5, 5, -3, 0], duration: 0.55 },
  tremble: { x: [0, -3, 3, -2, 2, 0], duration: 0.35 },
  sway: { rotate: [0, -3, 2, 0], duration: 0.7 },
  bow: { y: [0, 3, 0], rotate: [0, 4, 0], duration: 0.5 },
  lift: { scale: [1, 1.05, 1.02], duration: 0.45 },
  tilt: { rotate: [0, -6, 0], duration: 0.5 },
}

/**
 * Renders the transparent MascotCore Rive canvas lazily on the client,
 * falling back cleanly to a Nusantara SVG wayang bust if `/mascot/mascot.riv`
 * has not yet been published.
 */
export function CompanionMascotRive({
  mood,
  emotion,
  microMotion,
  isSpeaking,
  isHovered,
  sizePx,
  reducedMotion,
}: CompanionMascotRiveProps) {
  const [riveStatus, setRiveStatus] = React.useState<"checking" | "ready" | "fallback">("checking")

  React.useEffect(() => {
    let active = true
    fetch("/mascot/mascot.riv", { method: "HEAD" })
      .then((res) => {
        if (!active) return
        setRiveStatus(res.ok ? "ready" : "fallback")
      })
      .catch(() => {
        if (active) setRiveStatus("fallback")
      })
    return () => {
      active = false
    }
  }, [])

  const animPreset = reducedMotion
    ? MICRO_VARIANTS.none
    : MICRO_VARIANTS[microMotion]

  return (
    <motion.div
      key={reducedMotion ? "static" : `${emotion}-${microMotion}`}
      animate={reducedMotion ? undefined : animPreset}
      transition={{ duration: animPreset.duration, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: sizePx, height: sizePx }}
      className="relative flex items-center justify-center select-none pointer-events-none"
    >
      {riveStatus === "ready" ? (
        <React.Suspense fallback={<FallbackWayangSvg mood={mood} isSpeaking={isSpeaking} isHovered={isHovered} />}>
          <LazyRiveCanvas
            mood={mood}
            isSpeaking={isSpeaking}
            isHovered={isHovered}
            onError={() => setRiveStatus("fallback")}
          />
        </React.Suspense>
      ) : (
        <FallbackWayangSvg mood={mood} isSpeaking={isSpeaking} isHovered={isHovered} />
      )}
    </motion.div>
  )
}

function FallbackWayangSvg({
  mood,
  isSpeaking,
  isHovered,
}: {
  mood: MascotMood
  isSpeaking: boolean
  isHovered: boolean
}) {
  const isClosedEyes = mood === 5
  const isSleepy = mood === 6
  const isConcerned = mood === 7
  const isSurprised = mood === 3
  const isThinking = mood === 2
  const isCurious = mood === 1
  const isConfused = mood === 4
  const isGreeting = mood === 8

  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="size-full drop-shadow-[0_10px_18px_rgba(36,40,36,0.22)] transition-transform duration-200"
      style={{ transform: isHovered ? "scale(1.04) translateY(-2px)" : "scale(1)" }}
    >
      <defs>
        <radialGradient id="wiraTeak" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#9C7057" />
          <stop offset="60%" stopColor="#75513D" />
          <stop offset="100%" stopColor="#4D3224" />
        </radialGradient>
        <linearGradient id="wiraGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3E0B8" />
          <stop offset="50%" stopColor="#C6A46A" />
          <stop offset="100%" stopColor="#8D6C3B" />
        </linearGradient>
        <radialGradient id="wiraTunic" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#5C8269" />
          <stop offset="55%" stopColor="#405D4A" />
          <stop offset="100%" stopColor="#293E31" />
        </radialGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="60" cy="112" rx="22" ry="4" fill="#242824" opacity="0.2" />

      {/* Tunic */}
      <path d="M44 74 C44 68 76 68 76 74 L82 99 C82 104 38 104 38 99 Z" fill="url(#wiraTunic)" />
      <path d="M51 73 L60 80 L69 73 Z" fill="#F6EFE5" />
      <path d="M44 85 Q60 90 76 85 L77 89 Q60 94 43 89 Z" fill="#C77962" />
      <rect x="57" y="85" width="6" height="6" rx="1.5" transform="rotate(45 60 88)" fill="url(#wiraGold)" />

      {/* Arms (waves in greeting, chin pose in thinking) */}
      <circle cx="41" cy="76" r="4" fill="url(#wiraGold)" />
      <circle cx="79" cy="76" r="4" fill="url(#wiraGold)" />
      <rect x="34" y="78" width="5" height="14" rx="2.5" transform="rotate(14 36 80)" fill="#75513D" />
      {isGreeting ? (
        <path d="M81 77 L93 58" stroke="#75513D" strokeWidth="5" strokeLinecap="round" />
      ) : isThinking ? (
        <path d="M79 77 L68 65" stroke="#75513D" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <rect x="81" y="78" width="5" height="14" rx="2.5" transform="rotate(-14 84 80)" fill="#75513D" />
      )}

      {/* Ear wings */}
      <path d="M30 48 L20 39 L28 54 Z" fill="url(#wiraGold)" />
      <path d="M90 48 L100 39 L92 54 Z" fill="url(#wiraGold)" />

      {/* Head */}
      <g transform={isConfused ? "rotate(6 60 48)" : isCurious ? "rotate(-5 60 48)" : undefined}>
        <ellipse cx="60" cy="48" rx="26" ry="23" fill="url(#wiraTeak)" />

        {/* Mahkota Headdress */}
        <path d="M42 29 Q60 8 78 29 Q60 25 42 29 Z" fill="url(#wiraGold)" />
        <path d="M53 27 Q60 15 67 27 Q60 25 53 27 Z" fill="#405D4A" />
        <rect x="57" y="25" width="6" height="6" rx="1" transform="rotate(45 60 28)" fill="#C77962" stroke="#F3E0B8" strokeWidth="1" />
        <circle cx="60" cy="12" r="2.3" fill="#FFFBF5" />

        {/* Eyes */}
        {isClosedEyes ? (
          <>
            <path d="M43 48 Q48 42 53 48" stroke="#F6EFE5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M67 48 Q72 42 77 48" stroke="#F6EFE5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <ellipse cx="48" cy="48" rx={isSurprised ? 7.5 : 6.5} ry={isSurprised ? 8 : 7} fill="#F6EFE5" />
            <ellipse cx="72" cy="48" rx={isSurprised ? 7.5 : 6.5} ry={isSurprised ? 8 : 7} fill="#F6EFE5" />
            <circle cx={isThinking ? 46 : isCurious ? 49 : 48} cy={isThinking ? 46 : 48} r={isSurprised ? 3.5 : 4} fill="#211712" />
            <circle cx={isThinking ? 70 : isCurious ? 73 : 72} cy={isThinking ? 46 : 48} r={isSurprised ? 3.5 : 4} fill="#211712" />
            <circle cx="46.5" cy="46.5" r="1.4" fill="#FFFBF5" />
            <circle cx="70.5" cy="46.5" r="1.4" fill="#FFFBF5" />
            {isSleepy && (
              <>
                <rect x="41" y="40" width="14" height="8" rx="2" fill="#664533" />
                <rect x="65" y="40" width="14" height="8" rx="2" fill="#664533" />
              </>
            )}
          </>
        )}

        {/* Eyebrows */}
        <path
          d={isConcerned ? "M43 39 L53 37" : "M42 38 Q48 35 53 38"}
          stroke="#F6EFE5"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={isConcerned ? "M67 37 L77 39" : isConfused ? "M67 35 Q72 32 77 35" : "M67 38 Q72 35 77 38"}
          stroke="#F6EFE5"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Mouth */}
        {isSpeaking || mood === 9 ? (
          <rect x="54" y="57" width="12" height="6" rx="3" fill="#472018" stroke="#F6EFE5" strokeWidth="1.5" />
        ) : isSurprised ? (
          <ellipse cx="60" cy="59" rx="4" ry="5" fill="#472018" stroke="#F6EFE5" strokeWidth="1.5" />
        ) : isConcerned ? (
          <path d="M54 61 Q60 56 66 61" stroke="#F6EFE5" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        ) : isThinking || isConfused ? (
          <path d="M55 59 L65 59" stroke="#F6EFE5" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M54 57 Q60 63 66 57" stroke="#F6EFE5" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        )}
      </g>
    </svg>
  )
}

/**
 * Compact, static, expressionless face-only icon of Wira for minimal triggers (e.g. restore pill).
 */
export function WiraFaceIcon({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="18 14 84 60"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="wiraFaceTeak" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#9C7057" />
          <stop offset="60%" stopColor="#75513D" />
          <stop offset="100%" stopColor="#4D3224" />
        </radialGradient>
        <linearGradient id="wiraFaceGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3E0B8" />
          <stop offset="50%" stopColor="#C6A46A" />
          <stop offset="100%" stopColor="#8D6C3B" />
        </linearGradient>
      </defs>

      {/* Ear wings */}
      <path d="M30 48 L20 39 L28 54 Z" fill="url(#wiraFaceGold)" />
      <path d="M90 48 L100 39 L92 54 Z" fill="url(#wiraFaceGold)" />

      {/* Head */}
      <ellipse cx="60" cy="48" rx="26" ry="23" fill="url(#wiraFaceTeak)" />

      {/* Mahkota Headdress */}
      <path d="M42 29 Q60 8 78 29 Q60 25 42 29 Z" fill="url(#wiraFaceGold)" />
      <path d="M53 27 Q60 15 67 27 Q60 25 53 27 Z" fill="#405D4A" />
      <rect
        x="57"
        y="25"
        width="6"
        height="6"
        rx="1"
        transform="rotate(45 60 28)"
        fill="#C77962"
        stroke="#F3E0B8"
        strokeWidth="1"
      />
      <circle cx="60" cy="12" r="2.3" fill="#FFFBF5" />

      {/* Neutral Eyes */}
      <ellipse cx="48" cy="48" rx="6" ry="6.5" fill="#F6EFE5" />
      <ellipse cx="72" cy="48" rx="6" ry="6.5" fill="#F6EFE5" />
      <circle cx="48" cy="48" r="3.6" fill="#211712" />
      <circle cx="72" cy="48" r="3.6" fill="#211712" />
      <circle cx="46.5" cy="46.5" r="1.2" fill="#FFFBF5" />
      <circle cx="70.5" cy="46.5" r="1.2" fill="#FFFBF5" />

      {/* Flat Neutral Eyebrows & Mouth (no expression) */}
      <path d="M43 38 L53 38" stroke="#F6EFE5" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      <path d="M67 38 L77 38" stroke="#F6EFE5" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      <path d="M55 59 L65 59" stroke="#F6EFE5" strokeWidth="2.1" strokeLinecap="round" fill="none" />
    </svg>
  )
}
