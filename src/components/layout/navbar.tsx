import * as React from "react"
import { useRouterState } from "@tanstack/react-router"
import { Volume2, VolumeX, Moon, Sun, Wind, Languages } from "lucide-react"
import { Button } from "@/components/refined/magnetic-button"
import { useTheme } from "@/components/providers/theme-provider"
import { useMotionSettings } from "@/components/providers/motion-provider"
import { useLocale } from "@/components/providers/locale-provider"
import {
  LiquidNavbar,
  NIMBUS_GLASS_CSS,
  NimbusIcons,
  NimbusRefractFilter,
  supportsNimbusRefraction,
  type LiquidNavItem,
} from "@/components/ui/liquid-navbar"
import { cn } from "@/lib/utils"

const NAV_ITEMS: LiquidNavItem[] = [
  { label: "Home", href: "/#landscape", icon: NimbusIcons.home, fx: "glow" },
  { label: "About", href: "/about", icon: NimbusIcons.user, fx: "wave" },
  { label: "Works", href: "/project", icon: NimbusIcons.globe, fx: "spin" },
  { label: "Contact", href: "/#contact", icon: NimbusIcons.plane, fx: "plane" },
]

const SECTION_TO_INDEX: Record<string, number> = {
  landscape: 0,
  about: 1,
  wisdom: 2,
  projects: 2,
  contact: 3,
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { soundEnabled, toggleSound, reducedMotion } = useMotionSettings()
  const { locale, toggleLocale } = useLocale()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isAboutRoute = pathname === "/about"
  const isProjectsRoute = pathname === "/project"
  const isSubRoute = isAboutRoute || isProjectsRoute
  const [activeSection, setActiveSection] = React.useState("")
  const [isVisible, setIsVisible] = React.useState(isSubRoute)
  const [refract, setRefract] = React.useState(false)

  React.useEffect(() => {
    setRefract(supportsNimbusRefraction())
  }, [])

  React.useEffect(() => {
    if (isSubRoute) {
      setIsVisible(true)
      return
    }

    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsVisible(scrollY > 0)

      const sections = ["landscape", "about", "wisdom", "projects", "contact"]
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

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isSubRoute])

  const tone = theme === "dark" ? "dark" : "light"
  const activeIndex = isAboutRoute
    ? 1
    : isProjectsRoute
      ? 2
      : (SECTION_TO_INDEX[activeSection] ?? 0)
  const visible = isSubRoute || isVisible

  return (
    <header
      data-tone={tone}
      data-refract={refract ? "on" : "off"}
      className={cn(
        "nimbus-glass-surface fixed top-3 left-1/2 z-40 -translate-x-1/2 rounded-full transition-all duration-300 sm:top-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0",
        "w-[calc(100%-1.5rem)] max-w-[1440px] sm:w-[calc(100%-2rem)]",
        "mx-auto overflow-hidden"
      )}
    >
      <style dangerouslySetInnerHTML={{ __html: NIMBUS_GLASS_CSS }} />
      <NimbusRefractFilter />

      <div className="flex h-14 items-center justify-between gap-2 px-2.5 sm:px-5 lg:px-7">
        {/* Brand Monogram (shown from md up so mobile fits LiquidNavbar + controls cleanly) */}
        <a
          href="/#landscape"
          className="hidden shrink-0 items-center gap-2 rounded-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-antique-gold md:flex"
        >
          <span className="font-display text-2xl font-medium tracking-tight italic">
            ferdignatius
          </span>
        </a>

        {/* Responsive Liquid Navbar (Waterline) */}
        <LiquidNavbar
          items={NAV_ITEMS}
          active={activeIndex}
          onChange={(_index, item) => {
            if (item.href?.startsWith("/#")) {
              setActiveSection(item.href.slice(2))
            }
          }}
          tone={tone}
          sound={soundEnabled}
          glass={false}
          className="p-0"
        />

        {/* System Controls */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Language Switcher */}
          <Button
            variant="ghost"
            size="sm"
            className="h-8 min-w-[38px] gap-1 px-2 sm:min-w-[40px] sm:px-2.5"
            onClick={toggleLocale}
            aria-label={
              locale === "id"
                ? "Switch to English"
                : "Ganti ke Bahasa Indonesia"
            }
            title={locale === "id" ? "English" : "Bahasa Indonesia"}
          >
            <Languages className="size-3.5 text-foreground/80 sm:size-4" />
            <span className="font-mono text-[11px] font-semibold">
              {locale === "id" ? "EN" : "ID"}
            </span>
          </Button>

          {/* Audio Switch */}
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-8"
            onClick={toggleSound}
            aria-label={
              locale === "id"
                ? soundEnabled
                  ? "Nonaktifkan audio alam"
                  : "Aktifkan audio alam Nusantara"
                : soundEnabled
                  ? "Disable ambient audio"
                  : "Enable Nusantara ambient audio"
            }
            title={
              locale === "id"
                ? soundEnabled
                  ? "Audio Aktif"
                  : "Audio Dimatikan"
                : soundEnabled
                  ? "Audio On"
                  : "Audio Off"
            }
          >
            {soundEnabled ? (
              <Volume2 className="size-3.5 text-terracotta sm:size-4" />
            ) : (
              <VolumeX className="size-3.5 text-muted-foreground sm:size-4" />
            )}
          </Button>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-8"
            onClick={toggleTheme}
            aria-label={
              locale === "id"
                ? theme === "dark"
                  ? "Ganti ke tema terang"
                  : "Ganti ke mode panggung wayang"
                : theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to wayang stage mode"
            }
            title={
              locale === "id"
                ? theme === "dark"
                  ? "Mode Terang"
                  : "Mode Gelap"
                : theme === "dark"
                  ? "Light Mode"
                  : "Dark Mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="size-3.5 text-antique-gold sm:size-4" />
            ) : (
              <Moon className="size-3.5 text-foreground/80 sm:size-4" />
            )}
          </Button>

          {/* Reduced Motion Indicator (Desktop only) */}
          {reducedMotion && (
            <span
              className="hidden items-center gap-1 rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground xl:inline-flex"
              title="Sistem mendeteksi preferensi reduced motion"
            >
              <Wind className="size-3" /> Reduced Motion
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
