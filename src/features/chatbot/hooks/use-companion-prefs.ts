"use client"

import * as React from "react"
import type { CompanionPrefs } from "../types/companion"

const STORAGE_KEY = "nusantara-companion-prefs"

const DEFAULT_PREFS: CompanionPrefs = {
  size: 1,
  chatter: true,
  acts: true,
  wander: true,
  explain: true,
  isHidden: false,
}

export function useCompanionPrefs() {
  const [prefs, setPrefs] = React.useState<CompanionPrefs>(DEFAULT_PREFS)
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CompanionPrefs>
        setPrefs({
          size:
            typeof parsed.size === "number"
              ? Math.min(1.6, Math.max(0.6, parsed.size))
              : DEFAULT_PREFS.size,
          chatter:
            typeof parsed.chatter === "boolean"
              ? parsed.chatter
              : DEFAULT_PREFS.chatter,
          acts:
            typeof parsed.acts === "boolean"
              ? parsed.acts
              : DEFAULT_PREFS.acts,
          wander:
            typeof parsed.wander === "boolean"
              ? parsed.wander
              : DEFAULT_PREFS.wander,
          explain:
            typeof parsed.explain === "boolean"
              ? parsed.explain
              : DEFAULT_PREFS.explain,
          isHidden:
            typeof parsed.isHidden === "boolean"
              ? parsed.isHidden
              : DEFAULT_PREFS.isHidden,
        })
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true)
    }
  }, [])

  const updatePrefs = React.useCallback(
    (patch: Partial<CompanionPrefs> | ((prev: CompanionPrefs) => CompanionPrefs)) => {
      setPrefs((prev) => {
        const next = typeof patch === "function" ? patch(prev) : { ...prev, ...patch }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        } catch {
          // Ignore quota errors
        }
        return next
      })
    },
    [],
  )

  return { prefs, hydrated, updatePrefs }
}
