import * as React from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { PageContainer } from "@/components/layout"
import { useLocale } from "@/components/providers/locale-provider"
import {
  Button,
  EditorialLabel,
  OrnamentalDivider,
  SectionAtmosphere,
  SectionHeading,
} from "@/components/refined"
import {
  GalleryModalAccordion,
  type GalleryAccordionItem,
} from "@/components/ui/gallery-modal-accordion"
import { PROJECTS } from "../data/projects-data"

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function ProjectsSection() {
  const { locale } = useLocale()
  const isId = locale === "id"
  const shouldReduceMotion = Boolean(useReducedMotion())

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
    <section
      id="projects"
      data-guide="act-3"
      className="relative flex min-h-[100dvh] snap-start flex-col justify-center overflow-hidden border-y border-border/55 bg-soft-ivory/80 py-24 sm:py-28 dark:bg-[#1D211D]/85"
    >
      <SectionAtmosphere variant="blueprint" />
      <PageContainer className="relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.38,
            ease: EASE_OUT,
          }}
          className="space-y-6"
        >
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

          <OrnamentalDivider symbol="diamond" />

          <GalleryModalAccordion
            items={featuredItems}
            detailLabel={isId ? "Lihat detail" : "View details"}
            closeLabel={isId ? "Tutup detail proyek" : "Close project details"}
          />
        </motion.div>
      </PageContainer>
    </section>
  )
}
