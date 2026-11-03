import * as React from "react"

interface MotionSettingsContextType {
  reducedMotion: boolean
  soundEnabled: boolean
  setSoundEnabled: (enabled: boolean) => void
  toggleSound: () => void
}

const MotionSettingsContext = React.createContext<MotionSettingsContextType | undefined>(undefined)

export function MotionSettingsProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = React.useState(false)
  const [soundEnabled, setSoundEnabledState] = React.useState(false)

  // Sync system reduced-motion preference
  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mediaQuery.matches)

    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches)
    }

    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  React.useEffect(() => {
    const savedSound = localStorage.getItem("nusantara-sound")
    if (savedSound === "true") {
      setSoundEnabledState(true)
    }
  }, [])

  const setSoundEnabled = React.useCallback((enabled: boolean) => {
    setSoundEnabledState(enabled)
    localStorage.setItem("nusantara-sound", String(enabled))
  }, [])

  const toggleSound = React.useCallback(() => {
    setSoundEnabled(!soundEnabled)
  }, [soundEnabled, setSoundEnabled])

  return (
    <MotionSettingsContext.Provider
      value={{ reducedMotion, soundEnabled, setSoundEnabled, toggleSound }}
    >
      {children}
    </MotionSettingsContext.Provider>
  )
}

export function useMotionSettings() {
  const context = React.useContext(MotionSettingsContext)
  if (!context) {
    throw new Error("useMotionSettings must be used within MotionSettingsProvider")
  }
  return context
}
