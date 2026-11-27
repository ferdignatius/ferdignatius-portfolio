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
import {
  ABOUT_UI_COPY,
  TIMELINE_ENTRIES,
  TIMELINE_FILTER_OPTIONS,
  type TimelineFilterCategory,
} from "../data/about-data"

export function AboutTimeline() {
  const { locale } = useLocale()
  const copy = ABOUT_UI_COPY.timeline
  const [activeFilter, setActiveFilter] =
    React.useState<TimelineFilterCategory>("all")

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
        const categoryLabel = copy.categoryLabels[entry.category][locale]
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
                    label: copy.highlightsLabel[locale],
                    items: highlights,
                    defaultOpen: index === 0,
                  },
                ]
              : undefined,
        }
      }),
    [copy.categoryLabels, copy.highlightsLabel, filteredEntries, locale],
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
            {copy.label[locale]}
          </EditorialLabel>
          <SectionHeading as="h2" id="timeline-heading">
            {copy.heading[locale]}
          </SectionHeading>
          <BodyCopy className="text-foreground/85">
            {copy.description[locale]}
          </BodyCopy>
        </div>

        <div
          role="group"
          aria-label={copy.filterAriaLabel[locale]}
          className="flex flex-wrap items-center gap-2"
        >
          {TIMELINE_FILTER_OPTIONS.map((option) => {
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
        {copy.countTemplate[locale].replace(
          "{count}",
          String(filteredEntries.length),
        )}
      </p>

      {filteredEntries.length === 0 ? (
        <Card
          variant="bordered"
          className="flex flex-col items-center gap-4 p-8 text-center"
        >
          <BodyCopy size="sm" className="text-foreground/80">
            {copy.emptyMessage[locale]}
          </BodyCopy>
          <MagneticButton
            type="button"
            variant="outline"
            size="default"
            onClick={() => setActiveFilter("all")}
            className="min-h-11 rounded-full px-5"
          >
            {copy.showAllLabel[locale]}
          </MagneticButton>
        </Card>
      ) : (
        <TimelineComponent05 releases={releases} />
      )}
    </section>
  )
}
