import * as React from "react"
import { createFileRoute } from "@tanstack/react-router"
import { PageContainer } from "@/components/layout"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  DisplayHeading,
  EditorialLabel,
  MagneticButton,
  ProjectMediaGallery,
} from "@/components/refined"
import {
  ProjectDetailModal,
  type GalleryAccordionItem,
} from "@/components/ui/gallery-modal-accordion"
import {
  getCaseFlowLabels,
  toGalleryAccordionItem,
} from "@/features/works/components/projects-section"
import {
  PROJECT_FILTER_OPTIONS,
  PROJECTS,
  WORKS_UI_COPY,
  type ProjectFilterCategory,
} from "@/data/works"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/project")({
  head: () => ({
    meta: [
      {
        title: "Projects — Ferdinand Ignatius Surya",
      },
    ],
  }),
  component: ProjectsPage,
})

function ProjectsPage() {
  const { locale } = useLocale()
  const [activeFilter, setActiveFilter] =
    React.useState<ProjectFilterCategory>("all")
  const [selectedItem, setSelectedItem] =
    React.useState<GalleryAccordionItem | null>(null)

  const counts = React.useMemo(
    () => ({
      all: PROJECTS.length,
      systems: PROJECTS.filter((p) => p.category === "systems").length,
      frontend: PROJECTS.filter((p) => p.category === "frontend").length,
      platform: PROJECTS.filter((p) => p.category === "platform").length,
    }),
    []
  )

  const filteredProjects = React.useMemo(() => {
    if (activeFilter === "all") return PROJECTS
    return PROJECTS.filter((p) => p.category === activeFilter)
  }, [activeFilter])

  const toModalItem = (
    project: (typeof PROJECTS)[number]
  ): GalleryAccordionItem => toGalleryAccordionItem(project, locale)

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <PageContainer className="space-y-10">
        <header className="relative isolate overflow-hidden rounded-[2rem] border border-border/70 bg-soft-ivory/80 px-6 py-10 sm:px-10 sm:py-14 dark:bg-[#1D211D]/85">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/3 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-antique-gold/15 via-moss-green/5 to-transparent sm:block"
          />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <EditorialLabel accent="terracotta">
                {WORKS_UI_COPY.archivePage.label[locale]}
              </EditorialLabel>
              <DisplayHeading as="h1">
                {WORKS_UI_COPY.archivePage.heading[locale]}
              </DisplayHeading>
              <BodyCopy size="lg" className="text-foreground/85">
                {WORKS_UI_COPY.archivePage.description[locale]}
              </BodyCopy>
            </div>

            <div
              role="group"
              aria-label={WORKS_UI_COPY.archivePage.filterAriaLabel[locale]}
              className="flex flex-wrap items-center gap-2"
            >
              {PROJECT_FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.value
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
                    <span>{option.label[locale]}</span>
                    <span
                      className={cn(
                        "font-mono text-xs tabular-nums",
                        isSelected ? "opacity-85" : "text-foreground/65"
                      )}
                    >
                      ({counts[option.value]})
                    </span>
                  </MagneticButton>
                )
              })}
            </div>
          </div>
          <p className="mt-8 border-t border-border/60 pt-4 font-mono text-xs tracking-wide text-muted-foreground">
            {locale === "id"
              ? "01 — 05 · KARYA & EKSPERIMEN"
              : "01 — 05 · WORKS & EXPERIMENTS"}
          </p>
        </header>

        <section aria-label={WORKS_UI_COPY.archivePage.heading[locale]}>
          <p
            className="mb-4 font-mono text-xs tracking-wide text-muted-foreground"
            aria-live="polite"
          >
            {locale === "id"
              ? `${filteredProjects.length} proyek ditampilkan`
              : `${filteredProjects.length} projects shown`}
          </p>
          <ProjectMediaGallery
            projects={filteredProjects}
            locale={locale}
            onProjectClick={(project) => setSelectedItem(toModalItem(project))}
          />
        </section>
      </PageContainer>

      <ProjectDetailModal
        item={selectedItem}
        closeLabel={WORKS_UI_COPY.archivePage.closeLabel[locale]}
        caseFlowLabels={getCaseFlowLabels(locale)}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  )
}
