import * as React from "react"
import { Briefcase, GraduationCap } from "lucide-react"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  Card,
  EditorialLabel,
  MagneticButton,
  SectionHeading,
} from "@/components/refined"
import { TimelineComponent05, type Release } from "@/components/ui/timeline"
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

  const releases: Release[] = React.useMemo(
    () =>
      filteredEntries.map((entry, index) => {
        const isCareer = entry.category === "career"
        const categoryLabel = isCareer
          ? isId
            ? "Karir"
            : "Career"
          : isId
            ? "Edukasi"
            : "Education"
        const highlights = entry.highlights[locale]

        return {
          version: entry.period,
          date: `${categoryLabel} · ${entry.location}`,
          title: `${entry.title[locale]} — ${entry.organization}`,
          summary: entry.summary[locale],
          changes:
            highlights.length > 0
              ? [
                  {
                    kind: isCareer ? "new" : "updates",
                    label: isId ? "Sorotan & Dampak" : "Highlights & Impact",
                    items: highlights,
                    defaultOpen: index === 0,
                  },
                ]
              : undefined,
        }
      }),
    [filteredEntries, isId, locale],
  )

  return (
    <section
      id="about-timeline"
      aria-labelledby="timeline-heading"
      className="scroll-mt-24 space-y-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-xl flex-col gap-3">
          <EditorialLabel accent="terracotta">
            {isId ? "03 · Karir & Edukasi" : "03 · Career & Education"}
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
                  <FilterIcon
                    className="size-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
                <span>{option.label[locale]}</span>
                <span
                  className={cn(
                    "font-mono text-xs tabular-nums",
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
        <Card
          variant="bordered"
          className="flex flex-col items-center gap-4 p-8 text-center"
        >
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
        <TimelineComponent05 releases={releases} />
      )}
    </section>
  )
}
