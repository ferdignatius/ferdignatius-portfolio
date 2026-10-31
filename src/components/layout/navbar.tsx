import * as React from "react"
import { Volume2, VolumeX, Moon, Sun, FileText, ArrowDownRight, Wind } from "lucide-react"
import { Button } from "@/components/refined/magnetic-button"
import { useTheme } from "@/components/providers/theme-provider"
import { useMotionSettings } from "@/components/providers/motion-provider"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "Lanskap", href: "#landscape" },
  { label: "Refleksi", href: "#wisdom" },
  { label: "Karya", href: "#projects" },
  { label: "Kontak", href: "#contact" },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { soundEnabled, toggleSound, reducedMotion } = useMotionSettings()
  const [activeSection, setActiveSection] = React.useState("")

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ["landscape", "wisdom", "projects", "contact"]
      const scrollPos = window.scrollY + 120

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
      {/* 2.4 A11y Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-forest-ink focus:text-soft-ivory focus:font-sans focus:text-sm focus:rounded-md focus:ring-2 focus:ring-antique-gold focus:shadow-md"
      >
        Lewati ke Konten Utama (Skip to Content)
      </a>

      {/* 2.1 Sticky Frosted Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-warm-parchment/80 dark:bg-deep-charcoal/80 backdrop-blur-md transition-colors duration-200">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          {/* Brand Monogram */}
          <a
            href="#"
            className="flex items-center gap-2 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-antique-gold rounded-sm"
          >
            <span className="font-display text-xl sm:text-2xl font-medium tracking-tight">
              Ferdinand Ignatius
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi Utama">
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
            <a
              href="#projects"
              className="hidden lg:inline-flex items-center gap-1 text-xs font-mono font-medium text-terracotta hover:underline px-2 py-1"
            >
              Skip to Projects <ArrowDownRight className="size-3" />
            </a>

            <Button
              variant="terracotta"
              size="sm"
              asChild
              className="gap-1.5"
            >
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="size-3.5" />
                <span>Resume</span>
              </a>
            </Button>

            {/* 2.3 Audio Switch */}
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={toggleSound}
              aria-label={soundEnabled ? "Nonaktifkan audio alam" : "Aktifkan audio alam Nusantara"}
              title={soundEnabled ? "Audio Aktif" : "Audio Dimatikan"}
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
              aria-label={theme === "dark" ? "Ganti ke tema terang" : "Ganti ke mode panggung wayang"}
              title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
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
