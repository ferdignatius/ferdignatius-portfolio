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

type VoxelPoseKey =
  | "idle"
  | "curious"
  | "thinking"
  | "confused"
  | "sleepy"
  | "greeting"
  | "speaking"

const VOXEL_POSE_SRC: Record<VoxelPoseKey, string> = {
  idle: "/mascot/voxel/wira-idle.png",
  curious: "/mascot/voxel/wira-curious.png",
  thinking: "/mascot/voxel/wira-thinking.png",
  confused: "/mascot/voxel/wira-confused.png",
  sleepy: "/mascot/voxel/wira-sleepy.png",
  greeting: "/mascot/voxel/wira-greeting.png",
  speaking: "/mascot/voxel/wira-speaking.png",
}

function resolveVoxelPose(mood: MascotMood, isSpeaking: boolean): VoxelPoseKey {
  if (isSpeaking || mood === 9) return "speaking"
  switch (mood) {
    case 1:
      return "curious"
    case 2:
      return "thinking"
    case 3:
      return "speaking" // fallback until dedicated surprised render is generated
    case 4:
      return "confused"
    case 5:
      return "speaking" // fallback until dedicated laughing render is generated
    case 6:
      return "sleepy"
    case 7:
      return "confused" // fallback until dedicated concerned render is generated
    case 8:
      return "greeting"
    default:
      return "idle"
  }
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

/**
 * Renders the 3D Voxel Nusantara Wira mascot with mood-mapped pose renders
 * and Framer Motion micro-interactions (respecting reducedMotion).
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
  const pose = resolveVoxelPose(mood, isSpeaking)
  const animPreset = reducedMotion
    ? MICRO_VARIANTS.none
    : MICRO_VARIANTS[microMotion]

  // Preload all 5 voxel poses once so mood transitions are instant.
  React.useEffect(() => {
    for (const src of Object.values(VOXEL_POSE_SRC)) {
      const img = new window.Image()
      img.src = src
    }
  }, [])

  return (
    <motion.div
      key={reducedMotion ? "static" : `${emotion}-${microMotion}`}
      animate={reducedMotion ? undefined : animPreset}
      transition={{ duration: animPreset.duration, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: sizePx, height: sizePx }}
      className="relative flex items-center justify-center select-none pointer-events-none"
    >
      {/* Soft ground shadow */}
      <div
        aria-hidden="true"
        className="absolute bottom-[4%] left-1/2 h-[7%] w-[46%] -translate-x-1/2 rounded-full bg-[#242824]/25 blur-[5px] transition-transform duration-300"
        style={{
          transform: isHovered ? "translateX(-50%) scale(0.9)" : "translateX(-50%) scale(1)",
        }}
      />

      {/* 3D Voxel Wira Sprite with gentle idle float + hover lift */}
      <motion.div
        animate={
          reducedMotion
            ? { scale: isHovered ? 1.04 : 1 }
            : {
                y: isHovered ? -4 : [0, -4, 0],
                scale: isSpeaking ? [1, 1.025, 1] : isHovered ? 1.05 : 1,
              }
        }
        transition={
          reducedMotion
            ? { duration: 0.2 }
            : {
                y: isHovered
                  ? { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
                scale: isSpeaking
                  ? { duration: 0.45, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
              }
        }
        className="relative flex size-full items-center justify-center"
      >
        <img
          src={VOXEL_POSE_SRC[pose]}
          alt="Wira mascot"
          draggable={false}
          className="h-[94%] w-auto object-contain drop-shadow-[0_10px_18px_rgba(36,40,36,0.22)] transition-opacity duration-150"
        />
      </motion.div>
    </motion.div>
  )
}

/**
 * Compact, static, blocky voxel face-only icon of Wira for minimal triggers (e.g. restore pill).
 */
export function WiraFaceIcon({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="16 10 88 68"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="wiraFacePeach" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4CBA4" />
          <stop offset="100%" stopColor="#D69F74" />
        </linearGradient>
        <linearGradient id="wiraFaceGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCE7BA" />
          <stop offset="50%" stopColor="#D8A85B" />
          <stop offset="100%" stopColor="#9A6F32" />
        </linearGradient>
      </defs>

      {/* Blocky Sumping Wings & Ears */}
      <path d="M32 34 L23 26 L26 42 L32 45 Z" fill="url(#wiraFaceGold)" />
      <path d="M88 34 L97 26 L94 42 L88 45 Z" fill="url(#wiraFaceGold)" />
      <rect x="27" y="42" width="6" height="9" rx="1" fill="#D69F74" />
      <rect x="87" y="42" width="6" height="9" rx="1" fill="#D69F74" />

      {/* Blocky Gelung Topknot */}
      <rect x="50" y="12" width="20" height="10" rx="1.5" fill="#382318" />
      <rect x="54" y="9" width="12" height="5" rx="1" fill="#4A2F20" />

      {/* Blocky Voxel Head */}
      <rect x="33" y="26" width="54" height="44" rx="3" fill="url(#wiraFacePeach)" />
      {/* Blocky Hair & Sideburns */}
      <path d="M33 26 H87 V38 H82 V33 H38 V38 H33 Z" fill="#382318" />

      {/* Stepped Gold Mahkota Crown */}
      <path d="M32 25 H88 V32 H32 Z" fill="url(#wiraFaceGold)" />
      <path d="M44 25 V20 H52 V16 H68 V20 H76 V25 Z" fill="url(#wiraFaceGold)" />
      <rect
        x="56"
        y="21"
        width="8"
        height="8"
        rx="1"
        transform="rotate(45 60 25)"
        fill="#2C4236"
        stroke="#FCE7BA"
        strokeWidth="1.2"
      />

      {/* Blocky Voxel Eyes */}
      <rect x="42" y="42" width="11" height="8" rx="0.8" fill="#FFFBF5" />
      <rect x="67" y="42" width="11" height="8" rx="0.8" fill="#FFFBF5" />
      <rect x="45" y="43" width="6" height="6" rx="0.5" fill="#2E1B12" />
      <rect x="69" y="43" width="6" height="6" rx="0.5" fill="#2E1B12" />
      <rect x="46" y="44" width="2" height="2" fill="#FFFFFF" />
      <rect x="70" y="44" width="2" height="2" fill="#FFFFFF" />

      {/* Blocky Eyebrows, Nose & Mouth */}
      <rect x="42" y="38" width="11" height="2.6" rx="0.8" fill="#382318" />
      <rect x="67" y="38" width="11" height="2.6" rx="0.8" fill="#382318" />
      <rect x="58" y="49" width="4" height="4" rx="0.8" fill="#C98D63" />
      <rect x="54" y="58" width="12" height="2.4" rx="1" fill="#4A2B1D" />
    </svg>
  )
}
