"use client"

import * as React from "react"
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react"
import { cn } from "@/lib/utils"

function Word({
  word,
  range,
  progress,
}: {
  word: string
  range: [number, number]
  progress: MotionValue<number>
}) {
  const opacity = useTransform(progress, range, [0.22, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block text-foreground will-change-[opacity]">
      {word}
    </motion.span>
  )
}

export interface FloatingObject {
  src: string
  /** position as % of the block */
  left: number
  top: number
  /** width in px at desktop */
  width: number
  rotate: [number, number]
  drift: [number, number]
}

export interface ScrollFillHeadlineProps {
  lines: string[]
  objects?: FloatingObject[]
  /** Optional external scroll progress (e.g. from a sticky parallax container) */
  progress?: MotionValue<number>
  /** Optional scroll window [start, end] within progress (defaults to [0, 1]) */
  progressRange?: [number, number]
  align?: "center" | "left"
  as?: "h1" | "h2"
  className?: string
  headingClassName?: string
}

function Floater({ o, progress }: { o: FloatingObject; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], o.drift)
  const rotate = useTransform(progress, [0, 1], o.rotate)
  return (
    <motion.img
      src={o.src}
      alt=""
      aria-hidden
      className="pointer-events-none absolute hidden mix-blend-multiply md:block"
      style={{
        left: `${o.left}%`,
        top: `${o.top}%`,
        width: o.width,
        y,
        rotate,
        filter: "brightness(1.07) contrast(1.06)",
        maskImage: "radial-gradient(closest-side, #000 72%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(closest-side, #000 72%, transparent 100%)",
      }}
    />
  )
}

export function ScrollFillHeadline({
  lines,
  objects = [],
  progress,
  progressRange = [0, 1],
  align = "center",
  as = "h2",
  className,
  headingClassName,
}: ScrollFillHeadlineProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: internalProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 45%"],
  })
  const activeProgress = progress ?? internalProgress
  const words = lines.flatMap((l, li) => l.split(" ").map((w) => ({ w, li })))
  const total = Math.max(words.length, 1)
  const [rangeStart, rangeEnd] = progressRange
  const span = Math.max(rangeEnd - rangeStart, 0.01)
  const HeadingTag = as

  return (
    <div ref={ref} className={cn("relative w-full", className)}>
      {objects.map((o, k) => (
        <Floater key={k} o={o} progress={activeProgress} />
      ))}
      <HeadingTag
        className={cn(
          "relative font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.06] tracking-tight",
          align === "center" ? "mx-auto max-w-[1100px] text-center" : "text-left",
          headingClassName,
        )}
      >
        {lines.map((_, li) => (
          <span
            key={li}
            className={cn(
              "flex flex-wrap gap-x-[0.24em]",
              align === "center" ? "justify-center" : "justify-start",
            )}
          >
            {words.map((x, k) =>
              x.li === li ? (
                reduce ? (
                  <span key={k} className="text-foreground">
                    {x.w}
                  </span>
                ) : (
                  <Word
                    key={k}
                    word={x.w}
                    progress={activeProgress}
                    range={[
                      rangeStart + (k / total) * span,
                      rangeStart + ((k + 1.5) / (total + 0.5)) * span,
                    ]}
                  />
                )
              ) : null,
            )}
          </span>
        ))}
      </HeadingTag>
    </div>
  )
}

export default ScrollFillHeadline
