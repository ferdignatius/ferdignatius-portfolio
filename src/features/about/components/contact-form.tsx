import * as React from "react"
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "motion/react"
import { ArrowRight, CheckCircle2, Mail, Send, X } from "lucide-react"
import { useLocale } from "@/components/providers/locale-provider"
import {
  BodyCopy,
  Card,
  EditorialLabel,
  MagneticButton,
  SectionHeading,
} from "@/components/refined"
import { Badge } from "@/components/ui/badge"
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const RECIPIENT_EMAIL = "contact@ferdignatius.com"
const RECIPIENT_LABEL = `Ferdinand Ignatius <${RECIPIENT_EMAIL}>`
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const UNLOCK_THRESHOLD = 0.75

type ContactField = "name" | "email" | "subject" | "message"
type ContactErrors = Partial<Record<ContactField, string>>

interface ContactValues {
  name: string
  email: string
  subject: string
  message: string
}

function validateContactValues(
  values: ContactValues,
  isId: boolean
): ContactErrors {
  const nextErrors: ContactErrors = {}

  if (values.name.trim().length < 2) {
    nextErrors.name = isId
      ? "Nama minimal 2 karakter."
      : "Name must be at least 2 characters."
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    nextErrors.email = isId
      ? "Masukkan alamat email yang valid."
      : "Enter a valid email address."
  }

  if (values.subject.trim().length < 2) {
    nextErrors.subject = isId
      ? "Subjek minimal 2 karakter."
      : "Subject must be at least 2 characters."
  }

  if (values.message.trim().length < 10) {
    nextErrors.message = isId
      ? "Pesan minimal 10 karakter."
      : "Message must be at least 10 characters."
  }

  return nextErrors
}

interface SwipeToComposeBarProps {
  isId: boolean
  align?: "left" | "center"
  shouldReduceMotion: boolean
  knobRef: React.RefObject<HTMLButtonElement | null>
  onUnlock: () => void
}

function SwipeToComposeBar({
  isId,
  align = "left",
  shouldReduceMotion,
  knobRef,
  onUnlock,
}: SwipeToComposeBarProps) {
  const [maxDrag, setMaxDrag] = React.useState(0)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const dragMovedRef = React.useRef(false)

  const x = useMotionValue(0)
  const hintOpacity = useTransform(x, [0, Math.max(1, maxDrag * 0.65)], [1, 0])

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
  }, [knobRef])

  const handleDragStart = () => {
    dragMovedRef.current = false
  }

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 4) {
      dragMovedRef.current = true
    }
  }

  const handleDragEnd = () => {
    if (maxDrag > 0 && x.get() >= maxDrag * UNLOCK_THRESHOLD) {
      x.set(0)
      onUnlock()
    } else {
      void animate(
        x,
        0,
        shouldReduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 420, damping: 32 }
      )
    }

    window.setTimeout(() => {
      dragMovedRef.current = false
    }, 60)
  }

  const handleKnobClick = () => {
    if (dragMovedRef.current) return
    x.set(0)
    onUnlock()
  }

  const handleKnobKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (
      event.key === "Enter" ||
      event.key === " " ||
      event.key === "ArrowRight"
    ) {
      event.preventDefault()
      x.set(0)
      onUnlock()
    }
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "w-full items-center",
      )}
    >
      <div
        ref={trackRef}
        className="relative flex h-16 w-full max-w-md items-center rounded-full border border-antique-gold/40 bg-card/80 p-2 shadow-inner backdrop-blur-xl"
      >
        <motion.span
          style={shouldReduceMotion ? undefined : { opacity: hintOpacity }}
          className="pointer-events-none absolute inset-y-0 right-4 left-16 flex items-center justify-center text-center font-mono text-xs tracking-[0.01em] text-foreground/75 select-none"
        >
          {isId ? "Geser untuk menulis email" : "Slide to compose email"}
        </motion.span>

        <motion.button
          ref={knobRef}
          type="button"
          drag={maxDrag > 0 ? "x" : false}
          dragConstraints={{ left: 0, right: maxDrag }}
          dragElastic={0.04}
          dragMomentum={false}
          style={{ x }}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onClick={handleKnobClick}
          onKeyDown={handleKnobKeyDown}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          aria-label={
            isId
              ? "Geser ke kanan atau tekan Enter untuk menulis email"
              : "Slide right or press Enter to compose email"
          }
          className={cn(
            "relative z-10 flex size-12 shrink-0 touch-pan-y items-center justify-center rounded-full shadow-sm",
            "bg-forest-ink text-soft-ivory dark:bg-antique-gold dark:text-deep-charcoal",
            "cursor-grab active:cursor-grabbing",
            "focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          )}
        >
          <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <ArrowRight
            className="ml-1 size-3.5 opacity-80"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </motion.button>
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center gap-x-4 gap-y-1",
          align === "center" && "justify-center",
        )}
      >
        <button
          type="button"
          onClick={onUnlock}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-mono text-xs text-foreground/75 underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:outline-none",
            align === "left" && "-ml-2",
          )}
        >
          {isId
            ? "Atau klik di sini untuk membuka komposer langsung"
            : "Or click here to open composer directly"}
        </button>
        <a
          href={`mailto:${RECIPIENT_EMAIL}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-mono text-xs text-terracotta underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:outline-none dark:text-antique-gold"
        >
          {RECIPIENT_EMAIL}
        </a>
      </div>
    </motion.div>
  )
}

interface EmailComposerCardProps {
  isId: boolean
  shouldReduceMotion: boolean
  values: ContactValues
  errors: ContactErrors
  launchedMailtoUrl: string | null
  refs: {
    nameInputRef: React.RefObject<HTMLInputElement | null>
    emailInputRef: React.RefObject<HTMLInputElement | null>
    subjectInputRef: React.RefObject<HTMLInputElement | null>
    messageTextareaRef: React.RefObject<HTMLTextAreaElement | null>
  }
  onChange: (field: ContactField, value: string) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onCollapse: () => void
}

function EmailComposerCard({
  isId,
  shouldReduceMotion,
  values,
  errors,
  launchedMailtoUrl,
  refs,
  onChange,
  onSubmit,
  onCollapse,
}: EmailComposerCardProps) {
  const nameId = React.useId()
  const emailId = React.useId()
  const subjectId = React.useId()
  const messageId = React.useId()

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <Card variant="glass" className="overflow-hidden p-0">
        {/* Top window header bar */}
        <div className="flex items-center justify-between border-b border-border/60 bg-background/40 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-terracotta/65" />
            <span className="size-2.5 rounded-full bg-antique-gold/75" />
            <span className="size-2.5 rounded-full bg-moss-green/65" />
          </div>

          <span className="font-mono text-xs font-medium tracking-[0.01em] text-foreground/85">
            {isId ? "Pesan Baru" : "New Message"}
          </span>

          <button
            type="button"
            onClick={onCollapse}
            aria-label={
              isId ? "Tutup komposer email" : "Collapse email composer"
            }
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-3 font-mono text-xs text-foreground/75 transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:outline-none"
          >
            <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline">{isId ? "Tutup" : "Close"}</span>
          </button>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <FieldGroup className="gap-0">
            {/* To: row */}
            <div className="flex flex-wrap items-center gap-3 border-b border-border/60 px-5 py-4 sm:px-6">
              <span className="w-16 shrink-0 font-mono text-xs tracking-[0.01em] text-foreground/75">
                {isId ? "Kepada" : "To"}
              </span>
              <Badge
                variant="outline"
                className="h-auto max-w-full rounded-full border-antique-gold/40 bg-background/60 px-3 py-1 font-sans text-xs font-normal whitespace-normal text-foreground"
              >
                {RECIPIENT_LABEL}
              </Badge>
            </div>

            {/* From: row */}
            <div className="flex flex-col gap-3 border-b border-border/60 px-5 py-4 sm:flex-row sm:items-start sm:px-6">
              <span className="w-16 shrink-0 font-mono text-xs tracking-[0.01em] text-foreground/75 sm:pt-2">
                {isId ? "Dari" : "From"}
              </span>
              <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  data-invalid={errors.name ? true : undefined}
                  className="gap-2"
                >
                  <FieldLabel
                    htmlFor={nameId}
                    className="font-mono text-xs tracking-[0.01em] text-foreground/75"
                  >
                    {isId ? "Nama" : "Name"}
                  </FieldLabel>
                  <Input
                    ref={refs.nameInputRef}
                    id={nameId}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => onChange("name", e.target.value)}
                    placeholder={isId ? "Nama lengkap Anda" : "Your full name"}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={
                      errors.name ? `${nameId}-error` : undefined
                    }
                  />
                  <FieldError id={`${nameId}-error`}>{errors.name}</FieldError>
                </Field>

                <Field
                  data-invalid={errors.email ? true : undefined}
                  className="gap-2"
                >
                  <FieldLabel
                    htmlFor={emailId}
                    className="font-mono text-xs tracking-[0.01em] text-foreground/75"
                  >
                    Email
                  </FieldLabel>
                  <Input
                    ref={refs.emailInputRef}
                    id={emailId}
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => onChange("email", e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={
                      errors.email ? `${emailId}-error` : undefined
                    }
                  />
                  <FieldError id={`${emailId}-error`}>
                    {errors.email}
                  </FieldError>
                </Field>
              </div>
            </div>

            {/* Subject: row */}
            <div className="border-b border-border/60 px-5 py-4 sm:px-6">
              <Field
                data-invalid={errors.subject ? true : undefined}
                className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3 sm:*:w-auto"
              >
                <FieldLabel
                  htmlFor={subjectId}
                  className="shrink-0 font-mono text-xs tracking-[0.01em] text-foreground/75 sm:w-16 sm:pt-3"
                >
                  {isId ? "Subjek" : "Subject"}
                </FieldLabel>
                <FieldContent className="flex-1 gap-2">
                  <Input
                    ref={refs.subjectInputRef}
                    id={subjectId}
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => onChange("subject", e.target.value)}
                    placeholder={
                      isId
                        ? "Kolaborasi rekayasa, peluang karir, atau diskusi"
                        : "Engineering collaboration, role opportunity, or inquiry"
                    }
                    aria-invalid={errors.subject ? true : undefined}
                    aria-describedby={
                      errors.subject ? `${subjectId}-error` : undefined
                    }
                  />
                  <FieldError id={`${subjectId}-error`}>
                    {errors.subject}
                  </FieldError>
                </FieldContent>
              </Field>
            </div>

            {/* Body: row */}
            <div className="px-5 py-5 sm:px-6">
              <Field
                data-invalid={errors.message ? true : undefined}
                className="gap-2"
              >
                <FieldLabel htmlFor={messageId} className="sr-only">
                  {isId ? "Isi Pesan Email" : "Email Message"}
                </FieldLabel>
                <Textarea
                  ref={refs.messageTextareaRef}
                  id={messageId}
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={(e) => onChange("message", e.target.value)}
                  placeholder={
                    isId
                      ? "Tulis pesan Anda di sini selayaknya menulis email"
                      : "Write your message here just like composing a regular email"
                  }
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={
                    errors.message ? `${messageId}-error` : undefined
                  }
                  className="min-h-36 rounded-xl border-transparent bg-transparent px-2 py-2 focus-visible:border-ring/50 focus-visible:ring-2 focus-visible:ring-ring/25"
                />
                <FieldError id={`${messageId}-error`}>
                  {errors.message}
                </FieldError>
              </Field>

              {/* Live Signature Preview */}
              <div className="mt-4 border-t border-border/40 pt-3 font-mono text-xs text-foreground/75">
                {`— ${values.name.trim() || "..."} (${values.email.trim() || "..."})`}
              </div>
            </div>

            {/* Confirmation banner after triggering mailto */}
            {launchedMailtoUrl && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-wrap items-center gap-2 border-t border-border/60 bg-moss-green/10 px-5 py-3 text-xs text-foreground sm:px-6"
              >
                <CheckCircle2
                  className="size-4 shrink-0 text-moss-green"
                  aria-hidden="true"
                />
                <span>
                  {isId
                    ? "Aplikasi email Anda semestinya terbuka dengan draf pesan ini."
                    : "Your default mail app should now open with this drafted message."}
                </span>
                <a
                  href={launchedMailtoUrl}
                  className="font-mono underline underline-offset-4 hover:text-terracotta dark:hover:text-antique-gold"
                >
                  {isId ? "Buka ulang" : "Open again"}
                </a>
              </div>
            )}

            {/* Bottom toolbar */}
            <div className="flex flex-col gap-3 border-t border-border/60 bg-background/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <a
                href={`mailto:${RECIPIENT_EMAIL}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg font-mono text-xs text-foreground/75 underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:outline-none"
              >
                <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{RECIPIENT_EMAIL}</span>
              </a>

              <MagneticButton
                type="submit"
                variant="default"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Send className="size-4" aria-hidden="true" />
                <span>
                  {isId ? "Buka di Aplikasi Email" : "Open in Mail App"}
                </span>
              </MagneticButton>
            </div>
          </FieldGroup>
        </form>
      </Card>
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

  const [isComposerOpen, setIsComposerOpen] = React.useState(false)
  const [values, setValues] = React.useState<ContactValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [errors, setErrors] = React.useState<ContactErrors>({})
  const [hasSubmittedOnce, setHasSubmittedOnce] = React.useState(false)
  const [launchedMailtoUrl, setLaunchedMailtoUrl] = React.useState<
    string | null
  >(null)

  const knobRef = React.useRef<HTMLButtonElement>(null)
  const nameInputRef = React.useRef<HTMLInputElement>(null)
  const emailInputRef = React.useRef<HTMLInputElement>(null)
  const subjectInputRef = React.useRef<HTMLInputElement>(null)
  const messageTextareaRef = React.useRef<HTMLTextAreaElement>(null)
  const wasComposerOpenRef = React.useRef(false)

  React.useEffect(() => {
    const wasOpen = wasComposerOpenRef.current
    wasComposerOpenRef.current = isComposerOpen

    if (!wasOpen && isComposerOpen) {
      const frame = window.requestAnimationFrame(() => {
        nameInputRef.current?.focus()
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (wasOpen && !isComposerOpen) {
      const frame = window.requestAnimationFrame(() => {
        knobRef.current?.focus()
      })
      return () => window.cancelAnimationFrame(frame)
    }
  }, [isComposerOpen])

  const handleFieldChange = (field: ContactField, value: string) => {
    const nextValues = { ...values, [field]: value }
    setValues(nextValues)

    if (launchedMailtoUrl) {
      setLaunchedMailtoUrl(null)
    }

    if (hasSubmittedOnce || errors[field]) {
      const nextValidation = validateContactValues(nextValues, isId)
      setErrors((prev) => ({
        ...prev,
        [field]: nextValidation[field],
      }))
    }
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasSubmittedOnce(true)

    const nextErrors = validateContactValues(values, isId)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameInputRef.current?.focus()
      else if (nextErrors.email) emailInputRef.current?.focus()
      else if (nextErrors.subject) subjectInputRef.current?.focus()
      else if (nextErrors.message) messageTextareaRef.current?.focus()
      return
    }

    const formattedBody = `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`
    const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(formattedBody)}`

    setLaunchedMailtoUrl(mailtoUrl)
    window.location.href = mailtoUrl
  }

  const handleCollapse = () => {
    setLaunchedMailtoUrl(null)
    setIsComposerOpen(false)
  }

  if (!isComposerOpen) {
    return (
      <SwipeToComposeBar
        isId={isId}
        align={align}
        shouldReduceMotion={shouldReduceMotion}
        knobRef={knobRef}
        onUnlock={() => setIsComposerOpen(true)}
      />
    )
  }

  return (
    <div className="w-full text-left">
      <EmailComposerCard
        isId={isId}
        shouldReduceMotion={shouldReduceMotion}
        values={values}
        errors={errors}
        launchedMailtoUrl={launchedMailtoUrl}
        refs={{
          nameInputRef,
          emailInputRef,
          subjectInputRef,
          messageTextareaRef,
        }}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        onCollapse={handleCollapse}
      />
    </div>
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
            ? "Tertarik berdiskusi mengenai peran rekayasa, arsitektur sistem, atau kolaborasi produk? Geser bilah di bawah untuk membuka komposer email."
            : "Interested in discussing engineering leadership, system architecture, or product collaboration? Slide the bar below to compose an email directly."}
        </BodyCopy>
      </div>

      <EmailSwipeComposer />
    </section>
  )
}
