import * as React from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { useReducedMotion } from "motion/react"
import { ArrowLeft, Download, Mail } from "lucide-react"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  DisplayHeading,
  EditorialLabel,
  MagneticButton,
  OrnamentalDivider,
} from "@/components/refined"
import {
  AboutAchievements,
  AboutPhilosophy,
  AboutTimeline,
  AboutToc,
  ContactForm,
} from "@/features/about/components"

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
              <Link
                to="/"
                className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-mono text-xs tracking-wider text-foreground/75 uppercase transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>{isId ? "Kembali ke Beranda" : "Back to Home"}</span>
              </Link>

              <div className="space-y-3">
                <EditorialLabel accent="terracotta" className="block">
                  {isId ? "01 · Tentang Saya" : "01 · About Me"}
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

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton variant="default" size="lg" asChild>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    <Download className="size-4" aria-hidden="true" />
                    <span>{isId ? "Unduh CV Saya" : "Download My CV"}</span>
                  </a>
                </MagneticButton>

                <MagneticButton variant="outline" size="lg" asChild>
                  <a href="#about-contact" onClick={handleScrollToContact}>
                    <Mail className="size-4" aria-hidden="true" />
                    <span>{isId ? "Hubungi Saya" : "Contact Me"}</span>
                  </a>
                </MagneticButton>
              </div>
            </header>

            <OrnamentalDivider />

            <AboutPhilosophy />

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
