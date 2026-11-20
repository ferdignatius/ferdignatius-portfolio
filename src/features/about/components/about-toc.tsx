import * as React from "react"
import { useReducedMotion } from "motion/react"
import { useLocale } from "@/components/providers/locale-provider"
import { cn } from "@/lib/utils"
import { ABOUT_TOC_ITEMS } from "../data/about-data"

export function AboutToc() {
  const { locale } = useLocale()
  const prefersReducedMotion = useReducedMotion()
  const isId = locale === "id"
  const [activeId, setActiveId] = React.useState<string>(
    ABOUT_TOC_ITEMS[0]?.id ?? "about-intro",
  )

  React.useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return
    }

    const sectionIds = ABOUT_TOC_ITEMS.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const intersectingIds = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingIds.add(entry.target.id)
          } else {
            intersectingIds.delete(entry.target.id)
          }
        }

        if (intersectingIds.size > 0) {
          const firstVisible = sectionIds.find((id) => intersectingIds.has(id))
          if (firstVisible) {
            setActiveId(firstVisible)
          }
        }
      },
      {
        rootMargin: "-18% 0px -60% 0px",
        threshold: [0, 0.25, 0.5],
      },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    const handleEdgeScroll = () => {
      if (window.scrollY <= 48 && sectionIds[0]) {
        setActiveId(sectionIds[0])
        return
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      if (nearBottom && sectionIds.length > 0) {
        const lastId = sectionIds[sectionIds.length - 1]
        if (lastId) {
          setActiveId(lastId)
        }
      }
    }

    window.addEventListener("scroll", handleEdgeScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleEdgeScroll)
    }
  }, [])

  const handleSelect = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    const target = document.getElementById(id)
    if (!target) return

    event.preventDefault()
    setActiveId(id)

    const shouldReduce =
      Boolean(prefersReducedMotion) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    target.scrollIntoView({
      behavior: shouldReduce ? "auto" : "smooth",
      block: "start",
    })

    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`)
    }
  }

  return (
    <aside className="hidden xl:block">
      <nav
        aria-label={isId ? "Daftar Isi" : "Table of Contents"}
        className="sticky top-28 space-y-3 rounded-xl border border-border/40 bg-background/50 p-4 backdrop-blur-md"
      >
        <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/70">
          {isId ? "Daftar Isi" : "On This Page"}
        </p>

        <ul className="flex flex-col border-l border-border/60">
          {ABOUT_TOC_ITEMS.map((item) => {
            const isActive = activeId === item.id

            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => handleSelect(event, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "-ml-px flex min-h-10 items-center gap-2 rounded-r-md border-l-2 py-2 pl-3.5 font-mono text-xs transition-colors outline-none",
                    "focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    "motion-reduce:transition-none",
                    isActive
                      ? "border-terracotta font-semibold text-terracotta"
                      : "border-transparent text-foreground/75 hover:border-border hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "tabular-nums",
                      isActive ? "text-terracotta" : "text-foreground/55",
                    )}
                  >
                    {item.code}
                  </span>
                  <span aria-hidden="true" className="text-foreground/35">
                    ·
                  </span>
                  <span className="truncate">{item.label[locale]}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
