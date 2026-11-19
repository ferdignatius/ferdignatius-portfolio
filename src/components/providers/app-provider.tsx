import * as React from "react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "./theme-provider"
import { MotionSettingsProvider } from "./motion-provider"
import { LocaleProvider } from "./locale-provider"

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <MotionSettingsProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </MotionSettingsProvider>
      </LocaleProvider>
    </ThemeProvider>
  )
}
