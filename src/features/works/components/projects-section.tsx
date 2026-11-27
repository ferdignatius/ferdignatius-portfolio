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
import {
  CASE_FLOW_LANES,
  PROJECTS,
  WORKS_UI_COPY,
  type ProjectItem,
  type ProjectLocale,
} from "@/data"

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function toGalleryAccordionItem(
  project: ProjectItem,
  locale: ProjectLocale,
): GalleryAccordionItem {
  return {
    id: project.id,
    title: project.title,
    subtitle: project.subtitle[locale],
    description: project.description[locale],
    imageSrc: project.imageSrc,
    imageAlt: project.imageAlt,
    meta: `${project.categoryLabel[locale]} · ${project.year}`,
    tags: project.tags,
    highlights: project.highlights[locale],
    caseFlow: {
      lanes: CASE_FLOW_LANES.map((laneMeta) => ({
        step: laneMeta.step,
        stepNumber: laneMeta.stepNumber,
        label: laneMeta.label[locale],
        actions: project.caseFlow[laneMeta.step].map((action) => ({
          id: action.id,
          icon: action.icon,
          step: laneMeta.step,
          stepLabel: laneMeta.stepLabel[locale],
          title: action.title[locale],
          metric: action.metric[locale],
          details: action.details[locale],
          points: action.points[locale],
          edgeToNextLabel: action.edgeToNextLabel?.[locale],
        })),
      })),
      feedbackEdgeLabel: project.caseFlow.feedbackEdgeLabel?.[locale],
    },
    liveUrl: project.liveUrl,
    repoUrl: project.repoUrl,
  }
}

export function getCaseFlowLabels(locale: ProjectLocale) {
  return {
    heading: WORKS_UI_COPY.caseFlow.heading[locale],
    subheading: WORKS_UI_COPY.caseFlow.subheading[locale],
    closeTooltipLabel: WORKS_UI_COPY.caseFlow.closeTooltipLabel[locale],
    liveDemoLabel: WORKS_UI_COPY.drawer.liveDemoLabel[locale],
    sourceCodeLabel: WORKS_UI_COPY.drawer.sourceCodeLabel[locale],
  }
}

export function ProjectsSection() {
  const { locale } = useLocale()
  const shouldReduceMotion = Boolean(useReducedMotion())

  const featuredItems: GalleryAccordionItem[] = React.useMemo(
    () =>
      PROJECTS.filter((project) => project.featured)
        .slice(0, 3)
        .map((project) => toGalleryAccordionItem(project, locale)),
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
                {WORKS_UI_COPY.homeSection.label[locale]}
              </EditorialLabel>
              <SectionHeading as="h2" className="mt-1">
                {WORKS_UI_COPY.homeSection.heading[locale]}
              </SectionHeading>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="w-full justify-center sm:w-auto"
              asChild
            >
              <Link to="/projects">
                <span>{WORKS_UI_COPY.homeSection.seeMore[locale]}</span>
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
            detailLabel={WORKS_UI_COPY.homeSection.detailLabel[locale]}
            closeLabel={WORKS_UI_COPY.homeSection.closeLabel[locale]}
            caseFlowLabels={getCaseFlowLabels(locale)}
          />
        </motion.div>
      </PageContainer>
    </section>
  )
}
