"use client"

import { Hero04 } from "@/components/ui/hero-04"
import { EditorialLabel, OrnamentalDivider } from "@/components/refined"
import { useLocale } from "@/components/providers/locale-provider"
import { Compass } from "lucide-react"

const ARTWORK_PATH =
  "/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg"

export function AboutSection() {
  const { locale } = useLocale()

  const isId = locale === "id"

  return (
    <section id="about" aria-label="About & Engineering Philosophy" className="relative scroll-mt-24">
      {/* Editorial Section Header */}
      <div className="mx-auto flex max-w-6xl flex-col items-start px-6 pt-12 pb-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-forest-ink/10 bg-soft-ivory/80 px-4 py-1.5 backdrop-blur-md dark:border-warm-parchment/15 dark:bg-deep-charcoal/80">
          <Compass className="size-3.5 text-antique-gold" aria-hidden="true" />
          <EditorialLabel accent="antique-gold" className="text-[11px] tracking-[0.2em]">
            {isId ? "Babak II — Tentang & Filosofi Rekayasa" : "Act II — About & Engineering Philosophy"}
          </EditorialLabel>
        </div>
      </div>

      {/* Refined Hero04 Editorial Collage */}
      <Hero04
        title={isId ? "Harmoni Rekayasa" : "Harmony of Systems"}
        titleLine2={isId ? "dan Kebijaksanaan Nusantara." : "and Archipelago Wisdom."}
        description={
          isId
            ? "Ferdinand Ignatius memadukan arsitektur sistem skala tinggi dengan kepekaan rasa Nusantara. Terinspirasi oleh hubungan abadi antara alam dan peradaban, setiap baris kode dibangun untuk keandalan jangka panjang, ketahanan sistem, dan estetika Apple-grade yang presisi."
            : "Ferdinand Ignatius bridges high-throughput distributed architectures with mindful Indonesian craftsmanship. Rooted in the timeless balance between nature and human civilization, every technical decision is engineered for long-term sustainability and Apple-grade precision."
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
          text: isId ? "Jelajahi Arsip Karya" : "Explore Works",
          link: "#projects",
          variant: "default",
          className: "bg-forest-ink text-soft-ivory hover:bg-forest-ink/90 dark:bg-soft-ivory dark:text-forest-ink dark:hover:bg-soft-ivory/90",
        }}
        secondaryCTA={{
          ctaEnabled: true,
          text: isId ? "Teater Wayang & Nilai" : "Wisdom & Principles",
          link: "#wisdom",
          variant: "outline",
        }}
      />

      <div className="mx-auto max-w-6xl px-6 pt-8">
        <OrnamentalDivider symbol="diamond" />
      </div>
    </section>
  )
}

