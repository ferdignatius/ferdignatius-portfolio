import * as React from "react"
import { Briefcase, GraduationCap, MapPin } from "lucide-react"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  Card,
  EditorialLabel,
  MagneticButton,
  SectionHeading,
} from "@/components/refined"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { TIMELINE_ENTRIES, type TimelineCategory } from "../data/about-data"

type TimelineFilter = "all" | TimelineCategory

interface FilterOption {
  value: TimelineFilter
  label: {
    id: string
    en: string
  }
}

const FILTER_OPTIONS: FilterOption[] = [
  { value: "all", label: { id: "Semua", en: "All" } },
  { value: "career", label: { id: "Karir", en: "Career" } },
  { value: "education", label: { id: "Edukasi", en: "Education" } },
]

export function AboutTimeline() {
  const { locale } = useLocale()
  const isId = locale === "id"
  const [activeFilter, setActiveFilter] = React.useState<TimelineFilter>("all")

  const counts = React.useMemo(
    () => ({
      all: TIMELINE_ENTRIES.length,
      career: TIMELINE_ENTRIES.filter((entry) => entry.category === "career")
        .length,
      education: TIMELINE_ENTRIES.filter(
        (entry) => entry.category === "education",
      ).length,
    }),
    [],
  )

  const filteredEntries = React.useMemo(() => {
    if (activeFilter === "all") return TIMELINE_ENTRIES
    return TIMELINE_ENTRIES.filter((entry) => entry.category === activeFilter)
  }, [activeFilter])

  return (
    <section
      id="about-timeline"
      aria-labelledby="timeline-heading"
      className="scroll-mt-28 space-y-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-xl flex-col gap-3">
          <EditorialLabel accent="terracotta">
            {isId ? "04 · Karir & Edukasi" : "04 · Career & Education"}
          </EditorialLabel>
          <SectionHeading as="h2" id="timeline-heading">
            {isId ? "Perjalanan Karir & Edukasi" : "Career & Education"}
          </SectionHeading>
          <BodyCopy className="text-foreground/85">
            {isId
              ? "Linimasa kronologis pengalaman rekayasa perangkat lunak dan landasan akademik."
              : "Chronological record of engineering roles and academic computer science foundations."}
          </BodyCopy>
        </div>

        <div
          role="group"
          aria-label={isId ? "Filter lini masa" : "Filter timeline"}
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.value
            const FilterIcon =
              option.value === "career"
                ? Briefcase
                : option.value === "education"
                  ? GraduationCap
                  : null

            return (
              <MagneticButton
                key={option.value}
                type="button"
                variant={isSelected ? "default" : "outline"}
                size="default"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(option.value)}
                className="min-h-11 gap-2 rounded-full px-4 text-xs font-medium"
              >
                {FilterIcon && (
                  <FilterIcon className="size-3.5" aria-hidden="true" />
                )}
                <span>{option.label[locale]}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    isSelected ? "opacity-85" : "text-foreground/65",
                  )}
                >
                  ({counts[option.value]})
                </span>
              </MagneticButton>
            )
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {isId
          ? `Menampilkan ${filteredEntries.length} entri lini masa.`
          : `Showing ${filteredEntries.length} timeline entries.`}
      </p>

      {filteredEntries.length === 0 ? (
        <Card variant="bordered" className="flex flex-col items-center gap-4 p-8 text-center">
          <BodyCopy size="sm" className="text-foreground/80">
            {isId
              ? "Belum ada entri untuk kategori ini."
              : "No timeline entries match this category."}
          </BodyCopy>
          <MagneticButton
            type="button"
            variant="outline"
            size="default"
            onClick={() => setActiveFilter("all")}
            className="min-h-11 rounded-full px-5"
          >
            {isId ? "Tampilkan Semua" : "Show All"}
          </MagneticButton>
        </Card>
      ) : (
        <ol className="relative space-y-6 border-l border-antique-gold/35 pl-6 sm:pl-8">
          {filteredEntries.map((entry) => {
            const isCareer = entry.category === "career"
            const CategoryIcon = isCareer ? Briefcase : GraduationCap
            const highlights = entry.highlights[locale]

            return (
              <li key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-6 -left-[30.5px] size-3 rounded-full border-2 border-background ring-1 ring-antique-gold/50 sm:-left-[38.5px]",
                    isCareer ? "bg-terracotta" : "bg-antique-gold",
                  )}
                />

                <Card
                  variant="bordered"
                  className="flex flex-col gap-4 p-6 transition-colors hover:border-antique-gold/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-background/70 text-terracotta dark:text-antique-gold"
                      >
                        <CategoryIcon className="size-4" />
                      </span>

                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="font-mono">
                            {isCareer
                              ? isId
                                ? "Karir"
                                : "Career"
                              : isId
                                ? "Edukasi"
                                : "Education"}
                          </Badge>
                          <span className="font-mono text-xs text-foreground/75 tabular-nums">
                            {entry.period}
                          </span>
                        </div>

                        <h3 className="font-heading text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                          {entry.title[locale]}
                        </h3>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground/75">
                      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{entry.location}</span>
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="font-sans text-sm font-semibold text-terracotta dark:text-antique-gold">
                      {entry.organization}
                    </p>
                    <BodyCopy size="sm" className="text-foreground/85">
                      {entry.summary[locale]}
                    </BodyCopy>
                  </div>

                  {highlights.length > 0 && (
                    <ul className="flex flex-col gap-2 border-t border-border/60 pt-4">
                      {highlights.map((highlight, idx) => (
                        <li
                          key={`${entry.id}-highlight-${idx}`}
                          className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-foreground/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-antique-gold"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
