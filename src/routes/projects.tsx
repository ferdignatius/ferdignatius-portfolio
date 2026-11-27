import * as React from "react"
import { createFileRoute } from "@tanstack/react-router"
import { PageContainer } from "@/components/layout"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  Card,
  DisplayHeading,
  EditorialLabel,
  MagneticButton,
} from "@/components/refined"
import { Badge } from "@/components/ui/badge"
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
} from "@/features/works/data/projects-data"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/projects")({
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
    [],
  )

  const filteredProjects = React.useMemo(() => {
    if (activeFilter === "all") return PROJECTS
    return PROJECTS.filter((p) => p.category === activeFilter)
  }, [activeFilter])

  const toModalItem = (project: (typeof PROJECTS)[number]): GalleryAccordionItem =>
    toGalleryAccordionItem(project, locale)

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <PageContainer className="space-y-10">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <EditorialLabel accent="moss-green">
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
                      isSelected ? "opacity-85" : "text-foreground/65",
                    )}
                  >
                    ({counts[option.value]})
                  </span>
                </MagneticButton>
              )
            })}
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedItem(toModalItem(project))}
              className="group cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none rounded-2xl"
            >
              <Card
                variant="bordered"
                className="flex h-full flex-col overflow-hidden p-0 transition-colors group-hover:border-antique-gold/60"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-muted">
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div className="space-y-2">
                    <EditorialLabel accent="muted">
                      {`${project.categoryLabel[locale]} · ${project.year}`}
                    </EditorialLabel>
                    <h2 className="font-heading text-xl font-medium text-foreground">
                      {project.title}
                    </h2>
                    <BodyCopy size="sm" className="text-foreground/80">
                      {project.subtitle[locale]}
                    </BodyCopy>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="rounded-full font-mono text-xs font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </button>
          ))}
        </div>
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
