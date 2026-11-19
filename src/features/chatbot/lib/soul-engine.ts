import type {
  BondLevel,
  CompanionActivity,
  CompanionSoulState,
  MascotMood,
  MicroMotionPreset,
  WiraEmotion,
} from "../types/companion"

export const SOUL_BASELINE_AFFECTION = 55
export const SOUL_AFFECTION_DECAY_MS = 600_000 // 1 point per 10 minutes
export const SOUL_ANGER_DECAY_MS = 3_000 // 1 point per 3 seconds
export const SOUL_SULK_DURATION_MS = 25_000 // 25s sulky duration
export const SOUL_RUB_SOOTHE_MS = 9_000 // -9s per soothing rub

export type PhysicalReaction = "poke" | "pet" | "rub" | "fling"

const EMOTION_TO_MOOD: Record<WiraEmotion, MascotMood> = {
  neutral: 0,
  happy: 0,
  excited: 0,
  proud: 0,
  playful: 5,
  curious: 1,
  thinking: 2,
  confused: 4,
  concerned: 7,
  apologetic: 7,
  annoyed: 7,
  angry: 7,
  sulky: 7,
  scared: 3,
  shy: 0,
  loved: 5,
  sleepy: 6,
  greeting: 8,
}

const EMOTION_MICRO_MOTION: Record<WiraEmotion, MicroMotionPreset> = {
  neutral: "none",
  happy: "none",
  excited: "hop",
  proud: "lift",
  playful: "wiggle",
  curious: "tilt",
  thinking: "none",
  confused: "tilt",
  concerned: "none",
  apologetic: "bow",
  annoyed: "sway",
  angry: "tremble",
  sulky: "sway",
  scared: "tremble",
  shy: "bow",
  loved: "hop",
  sleepy: "none",
  greeting: "hop",
}

export function createDefaultSoulState(now = Date.now()): CompanionSoulState {
  return {
    affection: SOUL_BASELINE_AFFECTION,
    anger: 0,
    emotion: "happy",
    sulkUntil: null,
    updatedAt: now,
  }
}

export function getBondLevel(affection: number): BondLevel {
  if (affection >= 70) return "dekat"
  if (affection <= 30) return "renggang"
  return "biasa"
}

/**
 * Decays affection toward baseline (55) and anger toward 0 over elapsed time.
 */
export function decaySoulState(
  state: CompanionSoulState,
  now = Date.now(),
): CompanionSoulState {
  const elapsed = Math.max(0, now - state.updatedAt)
  if (elapsed === 0) return state

  const affectionSteps = Math.floor(elapsed / SOUL_AFFECTION_DECAY_MS)
  let nextAffection = state.affection
  if (affectionSteps > 0 && nextAffection !== SOUL_BASELINE_AFFECTION) {
    if (nextAffection > SOUL_BASELINE_AFFECTION) {
      nextAffection = Math.max(
        SOUL_BASELINE_AFFECTION,
        nextAffection - affectionSteps,
      )
    } else {
      nextAffection = Math.min(
        SOUL_BASELINE_AFFECTION,
        nextAffection + affectionSteps,
      )
    }
  }

  const angerSteps = Math.floor(elapsed / SOUL_ANGER_DECAY_MS)
  const nextAnger = Math.max(0, state.anger - angerSteps)
  const stillSulking = state.sulkUntil !== null && state.sulkUntil > now
  const nextSulkUntil = stillSulking ? state.sulkUntil : null

  let nextEmotion = state.emotion
  if (!stillSulking && state.emotion === "sulky") {
    nextEmotion = nextAnger > 2 ? "concerned" : "happy"
  }

  return {
    affection: clampRange(nextAffection, 0, 100),
    anger: clampRange(nextAnger, 0, 10),
    emotion: nextEmotion,
    sulkUntil: nextSulkUntil,
    updatedAt: now,
  }
}

/**
 * Applies physical pointer interaction (poke, pet, rub, horizontal fling) to Soul State.
 */
export function applyPhysicalReaction(
  current: CompanionSoulState,
  reaction: PhysicalReaction,
  now = Date.now(),
  meta?: { rapidPokeCount?: number },
): CompanionSoulState {
  const state = decaySoulState(current, now)
  const isSulking = state.sulkUntil !== null && state.sulkUntil > now

  if (reaction === "poke") {
    const pokes = meta?.rapidPokeCount ?? 1
    if (pokes >= 4 || state.anger >= 4.5) {
      return {
        affection: clampRange(state.affection - 3, 0, 100),
        anger: clampRange(state.anger + 2, 0, 10),
        emotion: "sulky",
        sulkUntil: now + SOUL_SULK_DURATION_MS,
        updatedAt: now,
      }
    }
    if (pokes >= 2) {
      return {
        ...state,
        anger: clampRange(state.anger + 1.5, 0, 10),
        emotion: state.anger >= 2.5 ? "angry" : "annoyed",
        updatedAt: now,
      }
    }
    return {
      ...state,
      emotion: isSulking ? "sulky" : "playful",
      updatedAt: now,
    }
  }

  if (reaction === "pet") {
    if (isSulking) {
      return applyPhysicalReaction(state, "rub", now)
    }
    const nextAffection = clampRange(state.affection + 2, 0, 100)
    const emotion: WiraEmotion =
      nextAffection >= 70 ? "loved" : nextAffection >= 60 ? "shy" : "happy"
    return {
      ...state,
      affection: nextAffection,
      anger: clampRange(state.anger - 1, 0, 10),
      emotion,
      updatedAt: now,
    }
  }

  if (reaction === "rub") {
    if (!isSulking) {
      return applyPhysicalReaction(state, "pet", now)
    }
    const reducedUntil = (state.sulkUntil ?? now) - SOUL_RUB_SOOTHE_MS
    const forgiven = reducedUntil <= now
    return {
      affection: clampRange(state.affection + 1, 0, 100),
      anger: forgiven ? 0 : clampRange(state.anger - 2, 0, 10),
      emotion: forgiven ? "apologetic" : "concerned",
      sulkUntil: forgiven ? null : reducedUntil,
      updatedAt: now,
    }
  }

  // Horizontal fling
  return {
    affection: clampRange(state.affection - 1, 0, 100),
    anger: clampRange(state.anger + 2, 0, 10),
    emotion: "scared",
    sulkUntil: state.sulkUntil,
    updatedAt: now,
  }
}

/**
 * Resolves the Rive MascotVM mood (0..9) from active state and WiraEmotion.
 */
export function emotionToMascotMood(
  emotion: WiraEmotion,
  activity: CompanionActivity = "idle",
): MascotMood {
  if (activity === "speaking") return 9
  if (activity === "thinking") return 2
  if (activity === "sleepy") return 6
  if (activity === "guiding") return 8
  if (activity === "listening" && emotion === "happy") return 1
  return EMOTION_TO_MOOD[emotion]
}

export function emotionToMicroMotion(emotion: WiraEmotion): MicroMotionPreset {
  return EMOTION_MICRO_MOTION[emotion]
}

function clampRange(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}
