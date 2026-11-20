"use client"

import { Hero04 } from "@/components/ui/hero-04"
import { useLocale } from "@/components/providers/locale-provider"

const ARTWORK_PATH =
  "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg"

export function AboutSection() {
  const { locale } = useLocale()

  const isId = locale === "id"

  return (
    <Hero04
      id="about"
      className="scroll-mt-16"
      title={isId ? "Harmoni Rekayasa" : "Harmony of Systems"}
      titleLine2={isId ? "dan Kebijaksanaan Nusantara." : "and Archipelago Wisdom."}
      description={
        isId
          ? "Merancang arsitektur sistem skala tinggi dengan kepekaan rasa Nusantara. Kode dibangun untuk keandalan jangka panjang, sistem tangguh, dan antarmuka presisi."
          : "Engineering high-throughput distributed systems anchored in Nusantara craftsmanship. Built for production resilience, maintainability, and tactile interfaces."
      }
      washImage={ARTWORK_PATH}
      primaryImage={ARTWORK_PATH}
      secondaryImage={ARTWORK_PATH}
      primaryAlt="Master Landscape with Gunung Merapi and Horseman by Raden Saleh"
      secondaryAlt="Nusantara Landscape Architecture Detail"
      animation="subtle"
      variant="standard"
      primaryCTA={{
        ctaEnabled: true,
        text: isId ? "Selengkapnya" : "See More",
        link: "/about",
        variant: "default",
        className: "bg-forest-ink text-soft-ivory hover:bg-forest-ink/90 dark:bg-soft-ivory dark:text-forest-ink dark:hover:bg-soft-ivory/90",
      }}
      secondaryCTA={{
        ctaEnabled: true,
        text: isId ? "Unduh CV Saya" : "Download My CV",
        link: "/resume.pdf",
        variant: "outline",
      }}
    />
  )
}

