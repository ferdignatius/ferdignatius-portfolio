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
  OrnamentalDivider,
} from "@/components/refined"
import { Badge } from "@/components/ui/badge"
import {
  ProjectDetailModal,
  type GalleryAccordionItem,
} from "@/components/ui/gallery-modal-accordion"
import {
  PROJECTS,
  type ProjectCategory,
} from "@/features/works/data/projects-data"
import { cn } from "@/lib/utils"

type CategoryFilter = "all" | ProjectCategory

const FILTER_OPTIONS: {
  value: CategoryFilter
  label: { id: string; en: string }
}[] = [
  { value: "all", label: { id: "Semua", en: "All" } },
  { value: "systems", label: { id: "Sistem", en: "Systems" } },
  { value: "frontend", label: { id: "Frontend", en: "Frontend" } },
  { value: "platform", label: { id: "Platform", en: "Platform" } },
]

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
  const isId = locale === "id"
  const [activeFilter, setActiveFilter] = React.useState<CategoryFilter>("all")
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

  const toModalItem = (project: (typeof PROJECTS)[number]): GalleryAccordionItem => ({
    id: project.id,
    title: project.title,
    subtitle: project.subtitle[locale],
    description: project.description[locale],
    imageSrc: project.imageSrc,
    imageAlt: project.imageAlt,
    meta: `${project.categoryLabel[locale]} · ${project.year}`,
    tags: project.tags,
    highlights: project.highlights[locale],
    liveUrl: project.liveUrl,
    repoUrl: project.repoUrl,
  })

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <PageContainer className="space-y-10">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <EditorialLabel accent="moss-green">
              {isId ? "Arsip Karya" : "Engineering Archive"}
            </EditorialLabel>
            <DisplayHeading as="h1">
              {isId ? "Semua Proyek & Eksplorasi" : "All Works & Explorations"}
            </DisplayHeading>
            <BodyCopy size="lg" className="text-foreground/85">
              {isId
                ? "Kumpulan arsitektur sistem terdistribusi, platform produksi, dan sistem desain yang dibangun dengan ketelitian teknis."
                : "Selected distributed architectures, production platforms, and design systems built for long-term resilience."}
            </BodyCopy>
          </div>

          <div
            role="group"
            aria-label={isId ? "Filter kategori proyek" : "Filter project category"}
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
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

        <OrnamentalDivider symbol="diamond" />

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
        closeLabel={isId ? "Tutup detail proyek" : "Close project details"}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  )
}
