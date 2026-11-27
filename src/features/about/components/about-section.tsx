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

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const ABOUT_DUMMY_IMAGES = [
  "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg",
  "/mascot/build/mood0_happy.png",
  "/mascot/build/mood8_greeting.png",
  "/mascot/build/look_test.png",
]

export function AboutSection() {
  const { locale } = useLocale()
  const isId = locale === "id"
  const shouldReduceMotion = Boolean(useReducedMotion())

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
              {isId ? "Tentang" : "About"}
            </EditorialLabel>

            <SectionHeading as="h2" id="about-home-heading">
              {isId
                ? "Harmoni Rekayasa dan Kebijaksanaan Nusantara"
                : "Harmony of Systems and Archipelago Wisdom"}
            </SectionHeading>

            <BodyCopy className="max-w-2xl text-foreground/85">
              {isId
                ? "Merancang arsitektur sistem skala tinggi dengan kepekaan rasa Nusantara. Kode dibangun untuk keandalan jangka panjang, sistem tangguh, dan antarmuka presisi."
                : "Engineering high-throughput distributed systems anchored in Nusantara craftsmanship. Built for production resilience, maintainability, and tactile interfaces."}
            </BodyCopy>

            <div className="mt-4 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4 lg:justify-start">
              <MagneticButton
                variant="default"
                size="lg"
                className="w-full justify-center sm:w-auto"
                asChild
              >
                <Link to="/about">
                  <span>{isId ? "Selengkapnya" : "See More"}</span>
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
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {isId ? "Unduh CV" : "Download CV"}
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
              images={ABOUT_DUMMY_IMAGES}
              hint="Ferdinand Ignatius Surya"

            />
          </motion.div>
        </div>
      </PageContainer>
    </section>
  )
}
