"use client"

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
  hideShadow?: boolean
}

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

const INK = "#4B3524"
const CREAM = "#FCF7EB"
const CREAM_SHADE = "#EFE4CF"
const GOLD = "#D7A455"
const GOLD_LIGHT = "#ECD19B"
const GOLD_SHADE = "#B27F3A"
const FOREST = "#2C4236"
const EASE_OUT = [0.22, 1, 0.36, 1] as const

/**
 * Renders Wira as a soft cream Nusantara cloud-spirit character with thick warm-brown
 * ink outlines, a golden-ochre udeng/blangkon headpiece, and a forest-green & gold
 * batik scarf, supporting all 10 interactive moods.
 */
export function CompanionMascotRive({
  mood,
  emotion,
  microMotion,
  isSpeaking,
  isHovered,
  sizePx,
  reducedMotion,
  hideShadow = false,
}: CompanionMascotRiveProps) {
  const animPreset = reducedMotion
    ? MICRO_VARIANTS.none
    : MICRO_VARIANTS[microMotion]

  const isSleepy = mood === 6

  return (
    <motion.div
      key={reducedMotion ? "static" : `${emotion}-${microMotion}`}
      animate={reducedMotion ? undefined : animPreset}
      transition={{ duration: animPreset.duration, ease: EASE_OUT }}
      style={{ width: sizePx, height: sizePx }}
      className="relative flex items-center justify-center select-none pointer-events-none"
    >
      {/* Centered soft shadow inside SVG axis (hidden while resting on Hero tabletop) */}
      {!hideShadow && (
        <svg
          viewBox="-6 -4 132 128"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <defs>
            <radialGradient id="wiraCenteredShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4B3524" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#4B3524" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#4B3524" stopOpacity="0" />
            </radialGradient>
          </defs>
          <motion.ellipse
            cx="60.5"
            cy="111"
            rx="24"
            ry="5"
            fill="url(#wiraCenteredShadow)"
            animate={
              reducedMotion
                ? { scaleX: isHovered ? 0.9 : 1, opacity: 1 }
                : isHovered
                  ? { scaleX: 0.88, opacity: 0.78 }
                  : { scaleX: [1, 0.9, 1], opacity: [1, 0.8, 1] }
            }
            transition={
              reducedMotion
                ? { duration: 0.2 }
                : isHovered
                  ? { duration: 0.24, ease: EASE_OUT }
                  : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
            }
            style={{ originX: "60.5px", originY: "111px" }}
          />
        </svg>
      )}

      {/* Gentle floating spirit motion */}
      <motion.div
        animate={
          reducedMotion
            ? { scale: isHovered ? 1.04 : 1 }
            : {
              y: isSleepy ? 4 : isHovered ? -4 : [0, -4, 0],
              scale: isSpeaking ? [1, 1.025, 1] : isHovered ? 1.05 : 1,
              rotate: mood === 1 ? -4 : mood === 4 ? 4 : 0,
            }
        }
        transition={
          reducedMotion
            ? { duration: 0.2 }
            : {
              y:
                isSleepy || isHovered
                  ? { duration: 0.28, ease: EASE_OUT }
                  : { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
              scale: isSpeaking
                ? { duration: 0.45, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.24, ease: EASE_OUT },
              rotate: { duration: 0.3, ease: EASE_OUT },
            }
        }
        className="relative flex size-full items-center justify-center"
      >
        <NusantaraSpiritSvg
          mood={mood}
          isSpeaking={isSpeaking}
          reducedMotion={reducedMotion}
        />
      </motion.div>
    </motion.div>
  )
}

function NusantaraSpiritSvg({
  mood,
  isSpeaking,
  reducedMotion,
}: {
  mood: MascotMood
  isSpeaking: boolean
  reducedMotion: boolean
}) {
  const isCurious = mood === 1
  const isThinking = mood === 2
  const isSurprised = mood === 3
  const isConfused = mood === 4
  const isLaughing = mood === 5
  const isSleepy = mood === 6
  const isConcerned = mood === 7
  const isGreeting = mood === 8
  const isSpeakingFace = isSpeaking || mood === 9

  const shouldBlink = !reducedMotion && !isLaughing && !isSleepy
  const eyeShiftX = isThinking ? 3 : isCurious ? 2 : 0
  const eyeShiftY = isThinking ? -2.5 : isCurious ? -1 : 0

  return (
    <svg
      viewBox="-6 -4 132 128"
      aria-hidden="true"
      className="size-full overflow-visible"
    >
      {/* Ambient Expression Marks (kept clear above udeng so they never collide with hands) */}
      {(isGreeting || isLaughing) && (
        <g
          stroke={GOLD}
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          <line x1="72" y1="16" x2="76" y2="7" />
          <line x1="81" y1="20" x2="88" y2="12" />
          <line x1="86" y1="27" x2="94" y2="23" />
        </g>
      )}
      {isThinking && (
        <g fill={INK} opacity="0.85">
          <circle cx="88" cy="24" r="2.1" />
          <circle cx="95" cy="22" r="2.1" />
          <circle cx="102" cy="20" r="2.1" />
        </g>
      )}
      {isSurprised && (
        <g fill={INK}>
          <path d="M90 14 L94 14 L92.8 25 L91.2 25 Z" />
          <circle cx="92" cy="29.5" r="2" />
        </g>
      )}
      {isConfused && (
        <text
          x="90"
          y="30"
          fill={INK}
          fontSize="18"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          ?
        </text>
      )}
      {isSleepy && (
        <g
          fill={INK}
          fontSize="11"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          <text x="86" y="34">z</text>
          <text x="94" y="27" fontSize="9.5">z</text>
        </g>
      )}

      {/* Lower Body / Tail Silhouette (tucked cleanly under scarf) */}
      <path
        d="M44 74 C44 93 52 99 61 99 C71 99 77 91 77 74 Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M47 85 C50 93 55 96 61 96 C68 96 73 91 74 83 C66 87 55 87 47 85 Z"
        fill={CREAM_SHADE}
      />

      {/* Trailing Forest-Green Batik Scarf Tail */}
      <g>
        <path
          d="M40 76 C29 77 18 80 12 87 C19 91 29 90 42 84 Z"
          fill={FOREST}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Subtle Gold Batik Scroll Accent */}
        <path
          d="M17 86 C23 82 29 85 35 81"
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Wrapped Forest-Green & Gold Scarf Collar */}
      <path
        d="M36 72 Q60 84 82 72 L80 84 Q59 95 38 83 Z"
        fill={FOREST}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M41 81 Q59 90 77 80"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Main Squishy Cloud-Spirit Head / Body */}
      <path
        d={
          isSleepy
            ? "M21 63 C20 46 37 36 59 36 C82 36 99 46 98 63 C99 74 90 79 78 78 C69 77 65 74 59 74 C53 74 47 77 38 78 C27 79 20 73 21 63 Z"
            : "M24 58 C23 39 39 29 59 29 C81 29 97 40 96 58 C97 70 89 77 77 77 C68 77 64 73 59 73 C53 73 48 77 38 77 C29 77 23 70 24 58 Z"
        }
        fill={CREAM}
        stroke={INK}
        strokeWidth="3.3"
        strokeLinejoin="round"
      />
      {/* Soft Warm Cream Cheek Shading */}
      {!isSleepy && (
        <path
          d="M27 62 C29 71 34 74 40 74 C48 74 53 70 59 70 C64 70 69 74 77 74 C85 74 91 69 93 62 C90 68 83 71 76 70 C68 69 64 67 59 67 C53 67 48 70 39 70 C33 70 29 67 27 62 Z"
          fill={CREAM_SHADE}
          opacity="0.85"
        />
      )}

      {/* Golden-Ochre Nusantara Udeng / Blangkon Headpiece */}
      <g transform={isSleepy ? "translate(0 7)" : undefined}>
        {/* Flowing Headband Tail on Left */}
        <path
          d="M32 38 C24 41 20 46 15 47 C20 49 26 48 33 43 Z"
          fill={GOLD_SHADE}
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Curved Udeng / Blangkon Wrap */}
        <path
          d="M31 41 C37 26 52 21 66 22 C79 23 89 31 92 43 C83 37 72 34 60 34 C48 34 38 37 31 41 Z"
          fill={GOLD}
          stroke={INK}
          strokeWidth="3.1"
          strokeLinejoin="round"
        />
        {/* Subtle Diagonal Batik Ribbons on Udeng */}
        <path
          d="M42 34 C49 28 56 26 62 26"
          fill="none"
          stroke={GOLD_LIGHT}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M68 27 C75 29 81 33 85 37"
          fill="none"
          stroke={GOLD_SHADE}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Pointed Mondolan / Udeng Knot Tip on Top */}
        <path
          d="M52 25 C49 16 55 10 64 11 C61 15 65 18 72 22 C66 25 58 26 52 25 Z"
          fill={GOLD_LIGHT}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      {/* Expressive Face */}
      <g transform={isSleepy ? "translate(0 7)" : undefined}>
        {/* Eyes */}
        {isLaughing ? (
          <>
            <path
              d="M46 54 Q51 47 56 54"
              fill="none"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M65 54 Q70 47 75 54"
              fill="none"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : isSleepy ? (
          <>
            <path
              d="M46 53 Q51 57 56 53"
              fill="none"
              stroke={INK}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M65 53 Q70 57 75 53"
              fill="none"
              stroke={INK}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        ) : (
          <motion.g
            transform={`translate(${eyeShiftX} ${eyeShiftY})`}
            animate={
              shouldBlink
                ? { scaleY: [1, 1, 0.08, 1, 1] }
                : { scaleY: 1 }
            }
            transition={
              shouldBlink
                ? {
                  duration: 4.2,
                  times: [0, 0.92, 0.95, 0.98, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }
                : { duration: 0.15 }
            }
            style={{ originX: "60px", originY: "52px" }}
          >
            <ellipse
              cx="52"
              cy={isConfused ? 53.5 : 52}
              rx={isSurprised ? 3.2 : 3.4}
              ry={isSurprised ? 6.8 : 6.1}
              fill={INK}
            />
            <ellipse
              cx="70"
              cy={isConfused ? 50.5 : 52}
              rx={isSurprised ? 3.2 : 3.4}
              ry={isSurprised ? 6.8 : 6.1}
              fill={INK}
            />

            {isConcerned && (
              <>
                <path
                  d="M47 44 L55 41.5"
                  stroke={INK}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M67 41.5 L75 44"
                  stroke={INK}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </>
            )}
          </motion.g>
        )}

        {/* Mouths & Thinking Chin Hand */}
        {isSpeakingFace && (
          <motion.ellipse
            cx="61"
            cy="64.5"
            rx="4"
            fill={INK}
            animate={
              reducedMotion
                ? { ry: 3.2 }
                : { ry: [1.5, 4.2, 2, 4.5, 1.5] }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.55, repeat: Infinity, ease: "easeInOut" }
            }
          />
        )}
        {!isSpeakingFace && isSurprised && (
          <circle cx="61" cy="64.5" r="2.6" fill="none" stroke={INK} strokeWidth="2.5" />
        )}
        {!isSpeakingFace && isConcerned && (
          <path
            d="M56 66 Q61 62 66 66"
            fill="none"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Expressive Puffy Hands for all 10 Moods */}
      <SpiritHands
        mood={mood}
        isSpeaking={isSpeakingFace}
        reducedMotion={reducedMotion}
      />
    </svg>
  )
}

function HandNub({ cx, cy, r = 7.2 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={r}
        ry={r * 0.9}
        fill={CREAM}
        stroke={INK}
        strokeWidth="3.1"
      />
      <path
        d={`M${cx - r * 0.65} ${cy + r * 0.25} Q${cx} ${cy + r * 0.85} ${cx + r * 0.65} ${cy + r * 0.25}`}
        fill="none"
        stroke={CREAM_SHADE}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  )
}

function SpiritHands({
  mood,
  isSpeaking,
  reducedMotion,
}: {
  mood: MascotMood
  isSpeaking: boolean
  reducedMotion: boolean
}) {
  if (isSpeaking) {
    return (
      <g>
        <motion.g
          animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <HandNub cx={24} cy={62} />
        </motion.g>
        <motion.g
          animate={reducedMotion ? undefined : { y: [-3, 0, -3] }}
          transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <HandNub cx={95} cy={60} />
        </motion.g>
      </g>
    )
  }

  switch (mood) {
    case 1: // Curious: right hand tucked against cheek/side
      return (
        <g>
          <HandNub cx={24} cy={69} />
          <motion.g
            animate={reducedMotion ? undefined : { y: [0, -2.5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <HandNub cx={94} cy={58} />
          </motion.g>
        </g>
      )
    case 2: // Thinking: right hand at chin
      return (
        <g>
          <HandNub cx={25} cy={70} />
          <motion.g
            animate={reducedMotion ? undefined : { y: [0, -1.8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <HandNub cx={68} cy={69} r={6.8} />
          </motion.g>
        </g>
      )
    case 3: // Surprised: both hands raised snugly beside cheeks
      return (
        <g>
          <motion.g
            animate={reducedMotion ? undefined : { y: [0, -2.5, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
          >
            <HandNub cx={22} cy={54} />
            <HandNub cx={97} cy={54} />
          </motion.g>
        </g>
      )
    case 4: // Confused: right hand touching side of udeng/temple
      return (
        <g>
          <HandNub cx={24} cy={69} />
          <motion.g
            animate={reducedMotion ? undefined : { rotate: [0, -6, 3, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "86px", originY: "46px" }}
          >
            <HandNub cx={91} cy={41} />
          </motion.g>
        </g>
      )
    case 5: // Laughing: both hands raised cheerfully along cheeks
      return (
        <motion.g
          animate={reducedMotion ? undefined : { y: [0, -3.5, 0] }}
          transition={{ duration: 0.48, repeat: Infinity, ease: "easeInOut" }}
        >
          <HandNub cx={23} cy={55} />
          <HandNub cx={96} cy={55} />
        </motion.g>
      )
    case 6: // Sleepy: tucked under cheeks while resting
      return (
        <g>
          <HandNub cx={33} cy={77} r={6.6} />
          <HandNub cx={86} cy={77} r={6.6} />
        </g>
      )
    case 7: // Concerned: hands folded politely together at chest
      return (
        <g>
          <HandNub cx={53} cy={74} r={6.6} />
          <HandNub cx={66} cy={74} r={6.6} />
        </g>
      )
    case 8: // Greeting: right hand waving snugly beside cheek/body edge
      return (
        <g>
          <HandNub cx={24} cy={69} />
          <motion.g
            animate={
              reducedMotion
                ? undefined
                : { rotate: [-7, 9, -7], y: [0, -1.5, 0] }
            }
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "86px", originY: "62px" }}
          >
            <HandNub cx={95} cy={53} />
          </motion.g>
        </g>
      )
    default: // Happy / Idle: resting comfortably against lower sides
      return (
        <g>
          <HandNub cx={24} cy={68} />
          <HandNub cx={95} cy={68} />
        </g>
      )
  }
}

/**
 * Compact static icon matching the cream Nusantara cloud-spirit Wira for minimal triggers.
 */
export function WiraFaceIcon({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="12 8 96 96"
      aria-hidden="true"
      className={className}
    >
      {/* Tail & Green Scarf */}
      <path d="M44 74 C44 93 52 99 61 99 C71 99 77 91 77 74 Z" fill="#FCF7EB" stroke="#4B3524" strokeWidth="3.5" />
      <path d="M36 72 Q60 84 82 72 L80 84 Q59 95 38 83 Z" fill="#2C4236" stroke="#4B3524" strokeWidth="3.2" />

      {/* Cream Head */}
      <path
        d="M24 58 C23 39 39 29 59 29 C81 29 97 40 96 58 C97 70 89 77 77 77 C68 77 64 73 59 73 C53 73 48 77 38 77 C29 77 23 70 24 58 Z"
        fill="#FCF7EB"
        stroke="#4B3524"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Gold Udeng */}
      <path
        d="M31 41 C37 26 52 21 66 22 C79 23 89 31 92 43 C83 37 72 34 60 34 C48 34 38 37 31 41 Z"
        fill="#D7A455"
        stroke="#4B3524"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M52 25 C49 16 55 10 64 11 C61 15 65 18 72 22 C66 25 58 26 52 25 Z"
        fill="#ECD19B"
        stroke="#4B3524"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Oval Eyes */}
      <ellipse cx="52" cy="52" rx="3.6" ry="6.4" fill="#4B3524" />
      <ellipse cx="70" cy="52" rx="3.6" ry="6.4" fill="#4B3524" />
    </svg>
  )
}
