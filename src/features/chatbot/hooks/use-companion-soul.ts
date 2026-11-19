"use client"

import * as React from "react"
import {
  applyPhysicalReaction,
  createDefaultSoulState,
  decaySoulState,
  getBondLevel,
  type PhysicalReaction,
} from "../lib/soul-engine"
import type { CompanionSoulState, WiraEmotion } from "../types/companion"

const STORAGE_KEY = "nusantara-companion-soul"

export function useCompanionSoul() {
  const [soul, setSoul] = React.useState<CompanionSoulState>(() =>
    createDefaultSoulState(0),
  )
  const pokeTimesRef = React.useRef<number[]>([])

  React.useEffect(() => {
    const now = Date.now()
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CompanionSoulState>
        const loaded: CompanionSoulState = {
          affection:
            typeof parsed.affection === "number" ? parsed.affection : 55,
          anger: typeof parsed.anger === "number" ? parsed.anger : 0,
          emotion: parsed.emotion ?? "happy",
          sulkUntil: parsed.sulkUntil ?? null,
          updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : now,
        }
        setSoul(decaySoulState(loaded, now))
        return
      }
    } catch {
      // Fallback to default
    }
    setSoul(createDefaultSoulState(now))
  }, [])

  const persistSoul = React.useCallback((next: CompanionSoulState) => {
    setSoul(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
  }, [])

  // Periodic decay tick (every 10 seconds)
  React.useEffect(() => {
    const id = window.setInterval(() => {
      setSoul((prev) => {
        const decayed = decaySoulState(prev, Date.now())
        if (decayed !== prev) {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(decayed))
          } catch {
            // Ignore
          }
        }
        return decayed
      })
    }, 10_000)
    return () => window.clearInterval(id)
  }, [])

  const triggerReaction = React.useCallback(
    (reaction: PhysicalReaction) => {
      const now = Date.now()
      let rapidPokeCount = 1
      if (reaction === "poke") {
        const recent = pokeTimesRef.current.filter((t) => now - t < 3_000)
        recent.push(now)
        pokeTimesRef.current = recent
        rapidPokeCount = recent.length
      }

      const next = applyPhysicalReaction(soul, reaction, now, { rapidPokeCount })
      persistSoul(next)
      return next
    },
    [soul, persistSoul],
  )

  const setEmotion = React.useCallback(
    (emotion: WiraEmotion) => {
      const now = Date.now()
      const base = decaySoulState(soul, now)
      if (base.sulkUntil && base.sulkUntil > now && emotion === "happy") {
        return
      }
      persistSoul({ ...base, emotion, updatedAt: now })
    },
    [soul, persistSoul],
  )

  return {
    soul,
    bond: getBondLevel(soul.affection),
    isSulking: soul.sulkUntil !== null && soul.sulkUntil > soul.updatedAt,
    triggerReaction,
    setEmotion,
  }
}
