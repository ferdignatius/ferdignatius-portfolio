import * as React from "react"
import { ThemeProvider } from "./theme-provider"
import { MotionSettingsProvider } from "./motion-provider"
import { LocaleProvider } from "./locale-provider"

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <MotionSettingsProvider>{children}</MotionSettingsProvider>
      </LocaleProvider>
    </ThemeProvider>
  )
}
