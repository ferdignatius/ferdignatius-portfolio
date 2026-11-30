import { MediaGallery, type MediaItem } from "@/components/ui/media-gallery"
import type { ProjectItem } from "@/data/works"
import type { ProjectLocale } from "@/data/shared/types"

export function ProjectMediaGallery({
  projects,
  locale,
  onProjectClick,
}: {
  projects: ProjectItem[]
  locale: ProjectLocale
  onProjectClick: (project: ProjectItem) => void
}) {
  const projectById = new Map(projects.map((project) => [project.id, project]))
  const items: MediaItem[] = projects.map((project) => ({
    id: project.id,
    kind: "image",
    src: project.imageSrc,
    alt: `${project.title}: ${project.imageAlt}`,
  }))

  return (
    <MediaGallery
      items={items}
      onItemClick={(item) => {
        const project = projectById.get(item.id)
        if (project) onProjectClick(project)
      }}
      showToolbar={false}
      selectionEnabled={false}
      groupByDay={false}
      gridClassName="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      tileAspectClassName="aspect-[16/10]"
      tileClassName="min-h-11 rounded-2xl border border-border/70 transition-[transform,border-color] duration-300 hover:border-antique-gold/70 active:scale-[0.98] motion-reduce:active:scale-100 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2"
      renderTileOverlay={(item) => {
        const project = projectById.get(item.id)
        if (!project) return null

        return (
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-gradient-to-t from-[#10140F]/95 via-[#10140F]/75 to-transparent px-4 pt-12 pb-4 text-left sm:px-5 sm:pb-5">
            <span className="font-mono text-[11px] tracking-[0.14em] text-antique-gold uppercase">
              {project.categoryLabel[locale]} · {project.year}
            </span>
            <span className="line-clamp-1 font-heading text-lg leading-snug font-medium text-white sm:text-xl">
              {project.title}
            </span>
            <span className="line-clamp-2 text-xs leading-relaxed text-white/80 sm:text-sm">
              {project.subtitle[locale]}
            </span>
            <span className="mt-1 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/90 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </span>
          </span>
        )
      }}
    />
  )
}
