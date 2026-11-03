import * as React from "react"

type Theme = "light" | "dark"

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>("light")

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const saved = localStorage.getItem("nusantara-theme") as Theme | null

    const applyTheme = (t: Theme) => {
      setThemeState(t)
      document.documentElement.classList.toggle("dark", t === "dark")
    }

    if (saved === "light" || saved === "dark") {
      applyTheme(saved)
    } else {
      applyTheme(mediaQuery.matches ? "dark" : "light")
    }

    const handleSystemChange = (e: MediaQueryListEvent) => {
      const currentSaved = localStorage.getItem("nusantara-theme")
      if (!currentSaved) {
        applyTheme(e.matches ? "dark" : "light")
      }
    }

    mediaQuery.addEventListener("change", handleSystemChange)
    return () => mediaQuery.removeEventListener("change", handleSystemChange)
  }, [])

  const setTheme = React.useCallback((t: Theme) => {
    setThemeState(t)
    localStorage.setItem("nusantara-theme", t)
    document.documentElement.classList.toggle("dark", t === "dark")
  }, [])

  const toggleTheme = React.useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark")
  }, [theme, setTheme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
