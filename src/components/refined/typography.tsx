import * as React from "react"
import { cn } from "@/lib/utils"

export interface DisplayHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2"
}

export function DisplayHeading({
  as: Comp = "h1",
  className,
  children,
  ...props
}: DisplayHeadingProps) {
  return (
    <Comp
      className={cn(
        "font-display text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-foreground leading-[1.1]",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  )
}

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h2" | "h3"
}

export function SectionHeading({
  as: Comp = "h2",
  className,
  children,
  ...props
}: SectionHeadingProps) {
  return (
    <Comp
      className={cn(
        "font-heading text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  )
}

export interface EditorialLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  accent?: "terracotta" | "antique-gold" | "moss-green" | "muted"
}

export function EditorialLabel({
  className,
  accent = "terracotta",
  children,
  ...props
}: EditorialLabelProps) {
  const accentClasses = {
    terracotta: "text-terracotta",
    "antique-gold": "text-antique-gold",
    "moss-green": "text-moss-green",
    muted: "text-muted-foreground",
  }[accent]

  return (
    <span
      className={cn(
        "font-mono text-xs uppercase tracking-widest font-medium select-none",
        accentClasses,
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export interface BodyCopyProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: "sm" | "base" | "lg"
}

export function BodyCopy({
  size = "base",
  className,
  children,
  ...props
}: BodyCopyProps) {
  const sizeClasses = {
    sm: "text-sm leading-relaxed",
    base: "text-base leading-relaxed",
    lg: "text-lg leading-relaxed",
  }[size]

  return (
    <p
      className={cn("font-sans text-foreground/90 font-normal", sizeClasses, className)}
      {...props}
    >
      {children}
    </p>
  )
}
