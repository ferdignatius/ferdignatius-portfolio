export type WiraEmotion =
  | "neutral"
  | "happy"
  | "excited"
  | "proud"
  | "playful"
  | "curious"
  | "thinking"
  | "confused"
  | "concerned"
  | "apologetic"
  | "annoyed"
  | "angry"
  | "sulky"
  | "scared"
  | "shy"
  | "loved"
  | "sleepy"
  | "greeting"

export type MascotMood =
  | 0 // Happy
  | 1 // Curious
  | 2 // Thinking
  | 3 // Surprised
  | 4 // Confused
  | 5 // Laughing
  | 6 // Sleepy
  | 7 // Concerned
  | 8 // Greeting
  | 9 // Speaking

export type CompanionActivity =
  | "idle"
  | "listening"
  | "thinking"
  | "speaking"
  | "guiding"
  | "sleepy"

export type BondLevel = "dekat" | "biasa" | "renggang"

export type MicroMotionPreset =
  | "none"
  | "hop"
  | "wiggle"
  | "tremble"
  | "sway"
  | "bow"
  | "lift"
  | "tilt"

export interface CompanionPrefs {
  size: number // 0.6 .. 1.6 (default 1)
  chatter: boolean
  acts: boolean
  wander: boolean
  explain: boolean
  isHidden: boolean
}

export interface CompanionSoulState {
  affection: number // 0 .. 100 (baseline 55)
  anger: number // 0 .. 10
  emotion: WiraEmotion
  sulkUntil: number | null
  updatedAt: number
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  createdAt: number
  emotion?: WiraEmotion
}

export interface TourStep {
  id: string
  selector: string
  title: { id: string; en: string }
  description: { id: string; en: string }
}
