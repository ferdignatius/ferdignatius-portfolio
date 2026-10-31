import * as React from "react"
import { ThemeProvider } from "./theme-provider"
import { MotionSettingsProvider } from "./motion-provider"

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionSettingsProvider>{children}</MotionSettingsProvider>
    </ThemeProvider>
  )
}
