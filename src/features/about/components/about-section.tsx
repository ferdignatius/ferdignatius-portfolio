import { Link } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { PageContainer } from "@/components/layout"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  EditorialLabel,
  MagneticButton,
  SectionAtmosphere,
  SectionHeading,
} from "@/components/refined"
import { ImgStack } from "@/components/ui/stack-image"
import { ABOUT_UI_COPY } from "../data/about-data"

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function AboutSection() {
  const { locale } = useLocale()
  const shouldReduceMotion = Boolean(useReducedMotion())
  const copy = ABOUT_UI_COPY.homeSection

  return (
    <section
      id="about"
      aria-labelledby="about-home-heading"
      className="relative flex min-h-[100dvh] snap-start flex-col justify-center overflow-hidden py-24 sm:py-28"
    >
      <SectionAtmosphere variant="topography" />
      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.36,
              ease: EASE_OUT,
            }}
            className="order-2 flex flex-col items-center gap-4 text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
          >
            <EditorialLabel accent="terracotta">
              {copy.label[locale]}
            </EditorialLabel>

            <SectionHeading as="h2" id="about-home-heading">
              {copy.heading[locale]}
            </SectionHeading>

            <BodyCopy className="max-w-2xl text-foreground/85">
              {copy.description[locale]}
            </BodyCopy>

            <div className="mt-4 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4 lg:justify-start">
              <MagneticButton
                variant="default"
                size="lg"
                className="w-full justify-center sm:w-auto"
                asChild
              >
                <Link to="/about">
                  <span>{copy.seeMore[locale]}</span>
                  <ArrowRight
                    className="size-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <MagneticButton
                variant="outline"
                size="lg"
                className="w-full justify-center sm:w-auto"
                asChild
              >
                <a
                  href={copy.resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.downloadCv[locale]}
                </a>
              </MagneticButton>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: EASE_OUT,
            }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
          >
            <ImgStack
              images={[...copy.images]}
              hint={copy.imageHint}
            />
          </motion.div>
        </div>
      </PageContainer>
    </section>
  )
}
