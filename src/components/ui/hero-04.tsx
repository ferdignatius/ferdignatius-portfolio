"use client"

import * as React from "react"
import { motion, useReducedMotion, type Variants } from "motion/react"

import { cn } from "@/lib/utils"

import { Cta, type CtaProps } from "@/components/ui/hero-04-utils/cta"
import { ArtCollage } from "@/components/ui/hero-04-utils/art-collage"

/**
 * Lightweight native CSS text-balance wrapper.
 * Avoids inline <script> injection from react-wrap-balancer which is unsupported in React 19.
 */
function Balancer({ children }: { readonly children: React.ReactNode }) {
  return <>{children}</>
}

export interface Hero04Props {
  id?: string
  title: string
  washImage?: string
  titleLine2?: string
  description: string
  primaryImage: string
  secondaryImage: string
  primaryAlt?: string
  secondaryAlt?: string
  animation?: "none" | "subtle"
  primaryCTA: CtaProps
  secondaryCTA?: CtaProps
  variant?: "standard" | "compact"
  className?: string
}

const variantStyles = {
  standard: {
    section: "py-20 sm:py-28 lg:py-32",
    title: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl",
    description: "max-w-md text-sm sm:text-base lg:text-lg",
    header: "gap-5 sm:gap-6",
    grid: "gap-12 lg:gap-16",
  },
  compact: {
    section: "py-14 sm:py-20",
    title: "text-2xl sm:text-3xl md:text-4xl",
    description: "max-w-sm text-sm",
    header: "gap-4",
    grid: "gap-10 lg:gap-12",
  },
} as const

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const mediaItem: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

function Reveal({
  active,
  variants,
  className,
  children,
}: Readonly<{
  active: boolean
  variants?: Variants
  className?: string
  children: React.ReactNode
}>) {
  if (!active) return <div className={className}>{children}</div>

  return (
    <motion.div variants={variants ?? item} className={className}>
      {children}
    </motion.div>
  )
}

export function Hero04({
  id,
  title,
  titleLine2,
  description,
  washImage,
  primaryImage,
  secondaryImage,
  primaryAlt = "",
  secondaryAlt = "",
  animation = "none",
  primaryCTA,
  secondaryCTA,
  variant = "standard",
  className,
}: Readonly<Hero04Props>) {
  const reduce = useReducedMotion()
  const animate = animation === "subtle" && !reduce
  const vs = variantStyles[variant]

  const backgroundElement = washImage && (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden select-none"
    >
      <img
        src={washImage}
        alt=""
        className="h-full w-full object-cover object-center opacity-30 filter saturate-[0.9] contrast-[1.02] blur-md scale-105 dark:opacity-15"
      />
      {/* Seamless blending gradients: darker on left for typography, smooth fade at boundaries */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-background/45 dark:from-background/95 dark:via-background/80 dark:to-background/65" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-t from-transparent to-background" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-background" />
    </div>
  )

  const titleElement = title && (
    <h1
      className={cn(
        "text-foreground font-serif font-normal tracking-tight text-balance",
        vs.title
      )}
    >
      <Balancer>{title}</Balancer>
      {titleLine2 && (
        <>
          <br />
          <Balancer>{titleLine2}</Balancer>
        </>
      )}
    </h1>
  )

  const descriptionElement = description && (
    <p className={cn("text-muted-foreground", vs.description)}>
      <Balancer>{description}</Balancer>
    </p>
  )

  const ctasElement = (primaryCTA?.ctaEnabled || secondaryCTA?.ctaEnabled) && (
    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
      {primaryCTA?.ctaEnabled && <Cta cta={primaryCTA} />}
      {secondaryCTA?.ctaEnabled && (
        <Cta
          cta={{ ...secondaryCTA, variant: secondaryCTA.variant ?? "link" }}
        />
      )}
    </div>
  )

  const mediaElement = (
    <ArtCollage
      primaryImage={primaryImage}
      secondaryImage={secondaryImage}
      primaryAlt={primaryAlt}
      secondaryAlt={secondaryAlt}
    />
  )

  return (
      <section
        id={id}
        className={cn(
          "bg-background relative isolate w-full min-h-[92vh] flex items-center justify-center overflow-hidden sm:min-h-screen",
          className
        )}
      >
        {backgroundElement}

        <motion.div
          className={cn(
            "relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center px-4 sm:px-6 lg:grid-cols-2 lg:px-10 xl:px-12",
            vs.section,
            vs.grid
          )}
          variants={animate ? container : undefined}
          initial={animate ? "hidden" : false}
          whileInView={animate ? "visible" : undefined}
          viewport={{ once: true, margin: "-80px" }}
        >
          <Reveal
            active={animate}
            className={cn("flex flex-col items-start", vs.header)}
          >
            {titleElement}
            {descriptionElement}
            {ctasElement}
          </Reveal>

          <Reveal active={animate} variants={mediaItem} className="w-full">
            {mediaElement}
          </Reveal>
        </motion.div>
      </section>
      )
}

      export default Hero04

