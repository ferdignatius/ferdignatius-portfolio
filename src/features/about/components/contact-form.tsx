import * as React from "react"
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "motion/react"
import { Mail } from "lucide-react"
import { useLocale } from "@/components/providers/locale-provider"
import { BodyCopy, EditorialLabel, SectionHeading } from "@/components/refined"
import { cn } from "@/lib/utils"

const RECIPIENT_EMAIL = "contact@ferdignatius.com"
const UNLOCK_THRESHOLD = 0.75

interface SwipeToComposeBarProps {
  isId: boolean
  align?: "left" | "center"
  shouldReduceMotion: boolean
  onTriggerMailto: () => void
}

function SwipeToComposeBar({
  isId,
  align = "left",
  shouldReduceMotion,
  onTriggerMailto,
}: SwipeToComposeBarProps) {
  const [maxDrag, setMaxDrag] = React.useState(0)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const knobRef = React.useRef<HTMLButtonElement>(null)
  const dragMovedRef = React.useRef(false)
  const isInteractingRef = React.useRef(false)
  const nudgeAnimRef = React.useRef<ReturnType<typeof animate> | null>(null)

  const x = useMotionValue(0)
  const hintOpacity = useTransform(x, [0, Math.max(1, maxDrag * 0.65)], [1, 0])

  React.useEffect(() => {
    if (shouldReduceMotion) return

    const triggerNudge = () => {
      if (isInteractingRef.current) return
      nudgeAnimRef.current?.stop()
      nudgeAnimRef.current = animate(x, [0, 10, 0], {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      })
    }

    const initialTimer = window.setTimeout(triggerNudge, 900)
    const intervalId = window.setInterval(triggerNudge, 3200)

    return () => {
      window.clearTimeout(initialTimer)
      window.clearInterval(intervalId)
      nudgeAnimRef.current?.stop()
    }
  }, [shouldReduceMotion, x])

  React.useEffect(() => {
    const measure = () => {
      const track = trackRef.current
      const knob = knobRef.current
      if (!track || !knob) return
      const styles = window.getComputedStyle(track)
      const padX =
        Number.parseFloat(styles.paddingLeft || "0") +
        Number.parseFloat(styles.paddingRight || "0")
      setMaxDrag(Math.max(0, track.clientWidth - knob.offsetWidth - padX))
    }

    measure()

    let observer: ResizeObserver | undefined
    if (typeof ResizeObserver !== "undefined" && trackRef.current) {
      observer = new ResizeObserver(measure)
      observer.observe(trackRef.current)
    }

    window.addEventListener("resize", measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  const handleDragStart = () => {
    isInteractingRef.current = true
    nudgeAnimRef.current?.stop()
    dragMovedRef.current = false
  }

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (Math.abs(info.offset.x) > 4) {
      dragMovedRef.current = true
    }
  }

  const handleDragEnd = () => {
    isInteractingRef.current = false
    if (maxDrag > 0 && x.get() >= maxDrag * UNLOCK_THRESHOLD) {
      x.set(0)
      onTriggerMailto()
    } else {
      void animate(
        x,
        0,
        shouldReduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 420, damping: 32 },
      )
    }

    window.setTimeout(() => {
      dragMovedRef.current = false
    }, 60)
  }

  const handleKnobClick = () => {
    if (dragMovedRef.current) return
    x.set(0)
    onTriggerMailto()
  }

  const handleKnobKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (
      event.key === "Enter" ||
      event.key === " " ||
      event.key === "ArrowRight"
    ) {
      event.preventDefault()
      x.set(0)
      onTriggerMailto()
    }
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
      }
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "w-full items-center",
      )}
    >
      <div
        ref={trackRef}
        className="relative flex h-16 w-full max-w-md items-center rounded-full border border-antique-gold/40 bg-card/85 p-2 shadow-inner backdrop-blur-xl"
      >
        <motion.span
          style={shouldReduceMotion ? undefined : { opacity: hintOpacity }}
          animate={
            shouldReduceMotion
              ? undefined
              : { backgroundPosition: ["100% 0%", "-100% 0%"] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 2.2, repeat: Infinity, ease: "linear" }
          }
          className={cn(
            "pointer-events-none absolute inset-y-0 right-4 left-16 flex items-center justify-center text-center font-mono text-xs tracking-[0.01em] select-none",
            shouldReduceMotion
              ? "text-foreground/75"
              : "bg-[linear-gradient(110deg,color-mix(in_oklab,var(--foreground)_55%,transparent)_35%,var(--foreground)_50%,color-mix(in_oklab,var(--foreground)_55%,transparent)_65%)] bg-[length:220%_100%] bg-clip-text text-transparent",
          )}
        >
          {isId ? "Geser untuk kirim email" : "Slide to send email"}
        </motion.span>

        <motion.button
          ref={knobRef}
          type="button"
          drag={maxDrag > 0 ? "x" : false}
          dragConstraints={{ left: 0, right: maxDrag }}
          dragElastic={0.04}
          dragMomentum={false}
          style={{ x }}
          onPointerDown={() => {
            isInteractingRef.current = true
            nudgeAnimRef.current?.stop()
          }}
          onPointerCancel={() => {
            isInteractingRef.current = false
          }}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onClick={handleKnobClick}
          onKeyDown={handleKnobKeyDown}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          aria-label={
            isId
              ? "Geser ke kanan atau tekan Enter untuk mengirim email"
              : "Slide right or press Enter to send email"
          }
          className={cn(
            "relative z-10 flex size-12 shrink-0 touch-pan-y items-center justify-center rounded-full shadow-sm",
            "bg-forest-ink text-soft-ivory dark:bg-antique-gold dark:text-deep-charcoal",
            "cursor-grab active:cursor-grabbing",
            "focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
          )}
        >
          <Mail className="size-6" strokeWidth={1.5} aria-hidden="true" />
        </motion.button>
      </div>
    </motion.div>
  )
}

export function EmailSwipeComposer({
  align = "left",
}: {
  align?: "left" | "center"
}) {
  const { locale } = useLocale()
  const isId = locale === "id"
  const shouldReduceMotion = Boolean(useReducedMotion())

  const handleTriggerMailto = React.useCallback(() => {
    const subject = isId
      ? "Kolaborasi & Diskusi — Portofolio Ferdinand"
      : "Collaboration & Inquiry — Ferdinand's Portfolio"
    const encodedSubject = encodeURIComponent(subject)
    const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodedSubject}`
    const isMobile =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches

    if (isMobile) {
      window.location.href = mailtoUrl
      return
    }

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RECIPIENT_EMAIL)}&su=${encodedSubject}`
    const popup = window.open(gmailUrl, "_blank", "noopener,noreferrer")
    if (!popup) {
      window.location.href = mailtoUrl
    }
  }, [isId])

  return (
    <SwipeToComposeBar
      isId={isId}
      align={align}
      shouldReduceMotion={shouldReduceMotion}
      onTriggerMailto={handleTriggerMailto}
    />
  )
}

export function ContactForm() {
  const { locale } = useLocale()
  const isId = locale === "id"

  return (
    <section
      id="about-contact"
      aria-labelledby="contact-form-heading"
      className="flex scroll-mt-28 flex-col gap-8"
    >
      <div className="flex max-w-2xl flex-col gap-3">
        <EditorialLabel accent="terracotta">05 · Contact Me</EditorialLabel>
        <SectionHeading as="h2" id="contact-form-heading">
          {isId ? "Kirim Pesan Langsung" : "Direct Correspondence"}
        </SectionHeading>
        <BodyCopy className="text-foreground/85">
          {isId
            ? "Tertarik berdiskusi mengenai peran rekayasa, arsitektur sistem, atau kolaborasi produk? Geser bilah di bawah untuk langsung mengirim email."
            : "Interested in discussing engineering leadership, system architecture, or product collaboration? Slide the bar below to open an email directly."}
        </BodyCopy>
      </div>

      <EmailSwipeComposer />
    </section>
  )
}
