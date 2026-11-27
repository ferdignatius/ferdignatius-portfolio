import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { PageContainer } from "@/components/layout"
import { BodyCopy, SectionAtmosphere, SectionHeading } from "@/components/refined"
import { useLocale } from "@/components/providers/locale-provider"
import { EmailSwipeComposer } from "@/features/about/components/contact-form"
import { cn } from "@/lib/utils"
import { COLLABORATOR_TESTIMONIALS } from "../data/testimonials"

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const BUBBLE_SLOT_CLASSES = [
  {
    wrapper: "mx-auto sm:ml-0 sm:mr-auto",
    pointer: "left-1/2 -translate-x-1/2 sm:left-16 md:left-24 sm:translate-x-0",
  },
  {
    wrapper: "mx-auto sm:ml-[10%] sm:mr-auto",
    pointer: "left-1/2 -translate-x-1/2",
  },
  {
    wrapper: "mx-auto",
    pointer: "left-1/2 -translate-x-1/2",
  },
  {
    wrapper: "mx-auto sm:mr-[10%] sm:ml-auto",
    pointer: "left-1/2 -translate-x-1/2",
  },
  {
    wrapper: "mx-auto sm:mr-0 sm:ml-auto",
    pointer: "left-1/2 -translate-x-1/2 sm:left-auto sm:right-16 md:right-24 sm:translate-x-0",
  },
] as const

export function ContactSection() {
  const { locale } = useLocale()
  const isId = locale === "id"
  const shouldReduceMotion = Boolean(useReducedMotion())

  const [pinnedIndex, setPinnedIndex] = React.useState<number>(1)
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

  const activeIndex = hoveredIndex ?? pinnedIndex
  const activePerson = COLLABORATOR_TESTIMONIALS[activeIndex] ?? COLLABORATOR_TESTIMONIALS[0]
  const activeSlot = BUBBLE_SLOT_CLASSES[activeIndex] ?? BUBBLE_SLOT_CLASSES[2]

  return (
    <section
      id="contact"
      data-guide="epilogue"
      aria-labelledby="contact-epilogue-heading"
      className="relative flex min-h-[100dvh] snap-start flex-col justify-center overflow-hidden py-24 sm:py-28"
    >
      <SectionAtmosphere variant="currents" />
      <PageContainer className="relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.38,
            ease: EASE_OUT,
          }}
          className="flex w-full flex-col items-center text-center"
        >
          {/* Active Testimonial Speech Bubble (follows active card column; reserved min-height prevents CLS) */}
          <div className="mb-5 flex min-h-28 w-full items-end sm:min-h-32">
            <AnimatePresence mode="wait">
              {activePerson && (
                <motion.div
                  key={activePerson.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.2,
                    ease: EASE_OUT,
                  }}
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "relative w-full max-w-md rounded-2xl border border-border/80 bg-card px-5 py-4 text-center shadow-sm lg:max-w-lg",
                    activeSlot.wrapper,
                  )}
                >
                  <p className="font-sans text-sm leading-relaxed text-foreground sm:text-base">
                    “{activePerson.quote[locale]}”
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-foreground/70">
                    {activePerson.name} · {activePerson.role[locale]}
                  </p>
                  {/* Speech-bubble pointer tracking the active card */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-1.5 size-3 rotate-45 border-r border-b border-border/80 bg-card",
                      activeSlot.pointer,
                    )}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Fanned 5-Card Portrait Deck spanning standard max-w-[1440px] container */}
          <div
            role="group"
            aria-label={
              isId
                ? "Testimoni rekan kerja dan kolaborator"
                : "Testimonials from colleagues and collaborators"
            }
            className="flex w-full items-end justify-center -space-x-3 pt-4 pb-8 sm:-space-x-5 sm:pb-10 lg:-space-x-6"
          >
            {COLLABORATOR_TESTIMONIALS.map((person, index) => {
              const isActive = index === activeIndex

              return (
                <motion.button
                  key={person.id}
                  type="button"
                  onClick={() => setPinnedIndex(index)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  aria-pressed={index === pinnedIndex}
                  aria-label={`${person.name} — ${person.role[locale]}`}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                        y: isActive ? -10 : 0,
                        rotate: isActive ? 0 : person.tiltDeg,
                        scale: isActive ? 1.04 : 1,
                      }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.24,
                    ease: EASE_OUT,
                  }}
                  className={cn(
                    "group relative flex aspect-[4/5] max-h-[300px] min-w-0 flex-1 cursor-pointer flex-col items-center justify-between overflow-hidden rounded-xl border p-2.5 shadow-md transition-shadow outline-none sm:rounded-2xl sm:p-4 lg:p-6",
                    "focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    person.archOffsetClass,
                    person.cardBgClass,
                    person.cardTextClass,
                    isActive
                      ? "z-30 border-antique-gold shadow-lg"
                      : "z-10 border-white/35 hover:z-20 dark:border-white/15",
                  )}
                >
                  {person.photoSrc ? (
                    <img
                      src={person.photoSrc}
                      alt={person.name}
                      className="absolute inset-0 size-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <>
                      <span className="font-mono text-xs opacity-70 tabular-nums">
                        {`0${index + 1}`}
                      </span>

                      <span className="font-display text-xl font-medium tracking-tight sm:text-3xl lg:text-4xl">
                        {person.initials}
                      </span>

                      <span className="w-full truncate font-mono text-xs opacity-85">
                        {person.name.split(" ")[0]}
                      </span>
                    </>
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Epilogue CTA Banner with Raden Saleh Landscape Backdrop */}
          <div className="relative mt-8 w-full overflow-hidden rounded-3xl border border-border/60 px-6 py-12 shadow-sm sm:px-10 sm:py-16">
            <img
              src="/Raden_Sarief_Bustaman_Saleh_-_Javanese_Landscape_with_Gunung_Merapi_and_Horseman_(ca._1867).jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 size-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-soft-ivory/65 via-soft-ivory/78 to-soft-ivory/88 dark:from-deep-charcoal/68 dark:via-deep-charcoal/80 dark:to-deep-charcoal/90"
            />

            <div className="relative z-10 flex w-full flex-col items-center text-center">
              {/* Centered Contact Headline + Subhead */}
              <div className="mb-8 flex max-w-2xl flex-col items-center gap-3">
                <SectionHeading as="h2" id="contact-epilogue-heading">
                  {isId ? "Dibangun untuk Kolaborasi" : "Built with People in Mind"}
                </SectionHeading>
                <BodyCopy className="text-foreground/85">
                  {isId
                    ? "Tertarik mendiskusikan peran rekayasa, arsitektur sistem, atau proyek bermakna? Geser bilah di bawah untuk langsung mengirim email."
                    : "Interested in discussing engineering leadership, system architecture, or meaningful products? Slide below to open an email directly."}
                </BodyCopy>
              </div>

              {/* Apple-Style Swipe CTA -> Direct Email */}
              <div className="w-full text-left">
                <EmailSwipeComposer align="center" />
              </div>
            </div>
          </div>
        </motion.div>
      </PageContainer>
    </section>
  )
}
