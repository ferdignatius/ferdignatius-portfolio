import { Compass, ShieldCheck, Sprout, type LucideIcon } from "lucide-react"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  Card,
  EditorialLabel,
  SectionHeading,
} from "@/components/refined"
import { PHILOSOPHY_PILLARS } from "../data/about-data"

const PILLAR_ICONS: Record<string, LucideIcon> = {
  responsibility: ShieldCheck,
  wisdom: Compass,
  sustainability: Sprout,
}

export function AboutPhilosophy() {
  const { locale } = useLocale()
  const isId = locale === "id"

  return (
    <section
      id="about-philosophy"
      aria-labelledby="philosophy-heading"
      className="scroll-mt-28 space-y-8"
    >
      <div className="flex max-w-2xl flex-col gap-3">
        <EditorialLabel accent="terracotta">
          {isId ? "02 · Filosofi Rekayasa" : "02 · Engineering Philosophy"}
        </EditorialLabel>
        <SectionHeading as="h2" id="philosophy-heading">
          {isId ? "Filosofi yang Dianut" : "Guiding Philosophy"}
        </SectionHeading>
        <BodyCopy className="text-foreground/85">
          {isId
            ? "Tiga nilai utama dari tradisi Nusantara yang menjadi pijakan dalam setiap keputusan arsitektur dan tanggung jawab produksi."
            : "Three core Nusantara principles that anchor every architectural trade-off and production engineering decision."}
        </BodyCopy>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {PHILOSOPHY_PILLARS.map((pillar, index) => {
          const Icon = PILLAR_ICONS[pillar.id] ?? Compass
          const primaryTerm =
            isId && pillar.sanskritOrNusantara
              ? pillar.sanskritOrNusantara
              : pillar.name
          const secondaryTerm = isId
            ? pillar.name
            : pillar.sanskritOrNusantara

          return (
            <Card
              key={pillar.id}
              variant="bordered"
              className="flex flex-col justify-between space-y-3 p-6 transition-colors hover:border-antique-gold/60"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <EditorialLabel accent="terracotta">
                      {`0${index + 1} · ${primaryTerm}`}
                    </EditorialLabel>
                    {secondaryTerm && (
                      <span className="font-mono text-[11px] text-foreground/65">
                        {secondaryTerm}
                      </span>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-background/70 text-terracotta dark:text-antique-gold"
                  >
                    <Icon className="size-4" />
                  </span>
                </div>

                <h3 className="font-heading text-xl font-medium tracking-tight text-foreground">
                  {pillar.title[locale]}
                </h3>
              </div>

              <BodyCopy size="sm" className="text-foreground/85">
                {pillar.description[locale]}
              </BodyCopy>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
