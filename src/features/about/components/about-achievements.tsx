import { Award } from "lucide-react"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  Card,
  EditorialLabel,
  SectionHeading,
} from "@/components/refined"
import { Badge } from "@/components/ui/badge"
import { ACHIEVEMENTS } from "../data/about-data"

export function AboutAchievements() {
  const { locale } = useLocale()
  const isId = locale === "id"

  return (
    <section
      id="about-achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-28 space-y-8"
    >
      <div className="flex max-w-2xl flex-col gap-3">
        <EditorialLabel accent="moss-green">
          {isId ? "03 · Pencapaian" : "03 · Achievements"}
        </EditorialLabel>
        <SectionHeading as="h2" id="achievements-heading">
          {isId ? "Pencapaian & Dampak" : "Achievements & Impact"}
        </SectionHeading>
        <BodyCopy className="text-foreground/85">
          {isId
            ? "Tonggak kontribusi arsitektur sistem, standar aksesibilitas, serta pengakuan rekayasa produk digital."
            : "Selected milestones in distributed system scale, accessibility craftsmanship, and technical leadership."}
        </BodyCopy>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {ACHIEVEMENTS.map((item) => (
          <Card
            key={item.id}
            variant="bordered"
            className="flex flex-col justify-between gap-5 p-6 transition-colors hover:border-antique-gold/60"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-antique-gold/40 bg-antique-gold/10 text-terracotta dark:text-antique-gold"
                  >
                    <Award className="size-4" />
                  </span>
                  <span className="font-mono text-xs font-medium text-foreground/75 tabular-nums">
                    {item.year}
                  </span>
                </div>

                {item.metric && (
                  <Badge variant="outline" className="shrink-0 font-mono">
                    {item.metric}
                  </Badge>
                )}
              </div>

              <EditorialLabel accent="muted">
                {item.category[locale]}
              </EditorialLabel>

              <h3 className="font-heading text-xl font-medium tracking-tight text-foreground">
                {item.title[locale]}
              </h3>
            </div>

            <BodyCopy size="sm" className="text-foreground/85">
              {item.description[locale]}
            </BodyCopy>
          </Card>
        ))}
      </div>
    </section>
  )
}
