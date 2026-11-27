import * as React from "react"
import { createFileRoute } from "@tanstack/react-router"
import { useReducedMotion } from "motion/react"
import { Download, Mail } from "lucide-react"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  DisplayHeading,
  EditorialLabel,
  MagneticButton,
  OrnamentalDivider,
} from "@/components/refined"
import { Badge } from "@/components/ui/badge"
import {
  AboutAchievements,
  AboutTimeline,
  AboutToc,
  ContactForm,
} from "@/features/about/components"
import { PHILOSOPHY_PILLARS } from "@/features/about/data/about-data"

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About — Ferdinand Ignatius Surya",
      },
    ],
  }),
  component: AboutPage,
})

function AboutPage() {
  const { locale } = useLocale()
  const prefersReducedMotion = useReducedMotion()
  const isId = locale === "id"

  const handleScrollToContact = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const target = document.getElementById("about-contact")
    if (!target) return

    event.preventDefault()

    const shouldReduce =
      Boolean(prefersReducedMotion) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    target.scrollIntoView({
      behavior: shouldReduce ? "auto" : "smooth",
      block: "start",
    })

    if (window.location.hash !== "#about-contact") {
      window.history.replaceState(null, "", "#about-contact")
    }
  }

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
          <main className="w-full min-w-0 space-y-20">
            <header
              id="about-intro"
              className="scroll-mt-28 space-y-6"
            >

              <div className="space-y-3">
                <EditorialLabel accent="terracotta" className="block">
                  {isId ? "Tentang Saya" : "About Me"}
                </EditorialLabel>
                <DisplayHeading as="h1">
                  Ferdinand Ignatius Surya
                </DisplayHeading>
                <p className="font-display text-xl tracking-tight text-terracotta italic sm:text-2xl dark:text-antique-gold">
                  Rooted in Wisdom, Shaped by Creation
                </p>
              </div>

              <BodyCopy size="lg" className="text-foreground/85">
                {isId
                  ? "Software engineer yang merancang sistem web skala tinggi, fondasi fullstack yang tangguh, serta antarmuka presisi bernapaskan kepekaan rasa Nusantara."
                  : "Software engineer building high-throughput web systems, resilient fullstack architectures, and precise interfaces inspired by Nusantara craftsmanship."}
              </BodyCopy>

              <div className="flex w-full flex-col items-stretch gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                <MagneticButton
                  variant="default"
                  size="lg"
                  className="w-full justify-center sm:w-auto"
                  asChild
                >
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>{isId ? "Unduh CV" : "Download CV"}</span>
                  </a>
                </MagneticButton>

                <MagneticButton
                  variant="outline"
                  size="lg"
                  className="w-full justify-center sm:w-auto"
                  asChild
                >
                  <a href="#about-contact" onClick={handleScrollToContact}>
                    <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>{isId ? "Hubungi Saya" : "Contact Me"}</span>
                  </a>
                </MagneticButton>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <Badge
                    key={pillar.id}
                    variant="outline"
                    className="rounded-full border-antique-gold/40 bg-background/60 px-3 py-1 font-mono text-xs font-normal text-foreground/85"
                  >
                    {isId && pillar.sanskritOrNusantara
                      ? pillar.sanskritOrNusantara
                      : pillar.name}
                  </Badge>
                ))}
              </div>
            </header>

            <OrnamentalDivider />

            <AboutAchievements />

            <OrnamentalDivider />

            <AboutTimeline />

            <OrnamentalDivider />

            <ContactForm />
          </main>

          <AboutToc />
        </div>
      </div>
    </div>
  )
}
