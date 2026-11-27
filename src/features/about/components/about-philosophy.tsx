import { useLocale } from "@/components/providers/locale-provider"
import { BodyCopy, EditorialLabel, SectionHeading } from "@/components/refined"
import { PHILOSOPHY_PILLARS } from "../data/about-data"

export function AboutPhilosophy() {
  const { locale } = useLocale()
  const isId = locale === "id"

  return (
    <section
      id="about-philosophy"
      aria-labelledby="philosophy-heading"
      className="scroll-mt-24 space-y-6"
    >
      <div className="flex max-w-2xl flex-col gap-2">
        <EditorialLabel accent="terracotta">
          {isId ? "02 · Filosofi Rekayasa" : "02 · Engineering Philosophy"}
        </EditorialLabel>
        <SectionHeading as="h2" id="philosophy-heading">
          {isId ? "Filosofi yang Dianut" : "Guiding Philosophy"}
        </SectionHeading>
      </div>

      <div className="grid gap-8 border-t border-border/60 pt-6 md:grid-cols-3">
        {PHILOSOPHY_PILLARS.map((pillar, index) => {
          const primaryTerm =
            isId && pillar.sanskritOrNusantara
              ? pillar.sanskritOrNusantara
              : pillar.name

          return (
            <div key={pillar.id} className="flex flex-col gap-2">
              <EditorialLabel accent="terracotta">
                {`0${index + 1} · ${primaryTerm}`}
              </EditorialLabel>
              <h3 className="font-heading text-lg font-medium text-foreground">
                {pillar.title[locale]}
              </h3>
              <BodyCopy size="sm" className="text-foreground/80">
                {pillar.description[locale]}
              </BodyCopy>
            </div>
          )
        })}
      </div>
    </section>
  )
}
