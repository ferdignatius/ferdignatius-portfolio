import * as React from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"
import { PageContainer } from "@/components/layout"
import { useLocale } from "@/components/providers/locale-provider"
import {
  Button,
  EditorialLabel,
  OrnamentalDivider,
  SectionHeading,
} from "@/components/refined"
import {
  GalleryModalAccordion,
  type GalleryAccordionItem,
} from "@/components/ui/gallery-modal-accordion"
import { PROJECTS } from "../data/projects-data"

export function ProjectsSection() {
  const { locale } = useLocale()
  const isId = locale === "id"

  const featuredItems: GalleryAccordionItem[] = React.useMemo(
    () =>
      PROJECTS.filter((project) => project.featured)
        .slice(0, 3)
        .map((project) => ({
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
        })),
    [locale],
  )

  return (
    <section id="projects" data-guide="act-3" className="scroll-mt-24">
      <PageContainer>
        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <EditorialLabel accent="moss-green">
                {isId ? "Karya Pilihan" : "Selected Works"}
              </EditorialLabel>
              <SectionHeading as="h2" className="mt-1">
                {isId ? "Arsip Rekayasa & Karya" : "Engineering Works"}
              </SectionHeading>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="w-full justify-center sm:w-auto"
              asChild
            >
              <Link to="/projects">
                <span>{isId ? "Lihat Semua" : "See More"}</span>
                <ArrowRight
                  className="size-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>

          <GalleryModalAccordion
            items={featuredItems}
            closeLabel={isId ? "Tutup detail proyek" : "Close project details"}
          />
        </div>
      </PageContainer>
    </section>
  )
}
