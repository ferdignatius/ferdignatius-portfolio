import * as React from "react"
import { Volume2, VolumeX, Moon, Sun, FileText, ArrowDownRight, Wind, Languages } from "lucide-react"
import { Button } from "@/components/refined/magnetic-button"
import { useTheme } from "@/components/providers/theme-provider"
import { useMotionSettings } from "@/components/providers/motion-provider"
import { useLocale } from "@/components/providers/locale-provider"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "Home", href: "#" },
  { label: "About", href: "#wisdom" },
  { label: "Works", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { soundEnabled, toggleSound, reducedMotion } = useMotionSettings()
  const { locale, toggleLocale } = useLocale()
  const [activeSection, setActiveSection] = React.useState("")
  const [isVisible, setIsVisible] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const vh = window.innerHeight
      setIsVisible(scrollY > 0)

      const sections = ["wisdom", "projects", "contact"]
      const scrollPos = scrollY + 120

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* 2.1 Floating Glassmorphism Navbar — appears after scrolling past hero */}
      <header
        className={cn(
          "fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500",
          isVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none",
          "rounded-full",
          "border border-white/30 dark:border-white/20",
          "bg-white/70 dark:bg-black/50",
          "backdrop-blur-xl backdrop-saturate-150",
          "shadow-[0_8px_32px_rgba(0,0,0,0.16)]",
          "w-[calc(100%-2rem)] max-w-6xl",
          "mx-auto"
        )}
      >
        <div className="flex h-12 items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Monogram */}
          <a
            href="#"
            className="flex items-center gap-2 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-antique-gold rounded-sm"
          >
            <span className="font-display text-xl sm:text-2xl font-medium tracking-tight italic">
              ferdignatius
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label={locale === "id" ? "Navigasi Utama" : "Main Navigation"}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.slice(1)
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-1.5 text-sm font-sans font-medium transition-colors rounded-md",
                    "hover:text-foreground hover:bg-foreground/5",
                    "focus-visible:ring-2 focus-visible:ring-antique-gold outline-none",
                    isActive
                      ? "text-terracotta font-semibold"
                      : "text-foreground/75"
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Fast-Track & System Controls */}
          <div className="flex items-center gap-2">
            {/* 2.2 Recruiter Fast-Track Bypass */}



            {/* Language Switcher */}
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 px-2"
              onClick={toggleLocale}
              aria-label={locale === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
              title={locale === "id" ? "English" : "Bahasa Indonesia"}
            >
              <Languages className="size-4 text-foreground/80" />
              <span className="font-mono text-[11px] font-semibold">{locale === "id" ? "EN" : "ID"}</span>
            </Button>

            {/* 2.3 Audio Switch */}
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={toggleSound}
              aria-label={locale === "id"
                ? (soundEnabled ? "Nonaktifkan audio alam" : "Aktifkan audio alam Nusantara")
                : (soundEnabled ? "Disable ambient audio" : "Enable Nusantara ambient audio")}
              title={locale === "id"
                ? (soundEnabled ? "Audio Aktif" : "Audio Dimatikan")
                : (soundEnabled ? "Audio On" : "Audio Off")}
            >
              {soundEnabled ? (
                <Volume2 className="size-4 text-terracotta" />
              ) : (
                <VolumeX className="size-4 text-muted-foreground" />
              )}
            </Button>



            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={toggleTheme}
              aria-label={locale === "id"
                ? (theme === "dark" ? "Ganti ke tema terang" : "Ganti ke mode panggung wayang")
                : (theme === "dark" ? "Switch to light theme" : "Switch to wayang stage mode")}
              title={locale === "id"
                ? (theme === "dark" ? "Mode Terang" : "Mode Gelap")
                : (theme === "dark" ? "Light Mode" : "Dark Mode")}
            >
              {theme === "dark" ? (
                <Sun className="size-4 text-antique-gold" />
              ) : (
                <Moon className="size-4 text-foreground/80" />
              )}
            </Button>

            {/* Reduced Motion Indicator (if active) */}
            {reducedMotion && (
              <span
                className="hidden xl:inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] font-mono text-muted-foreground"
                title="Sistem mendeteksi preferensi reduced motion"
              >
                <Wind className="size-3" /> Reduced Motion
              </span>
            )}
          </div>
        </div>
      </header>
    </>
  )
}
