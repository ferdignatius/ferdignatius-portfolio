import * as React from "react"
import { cn } from "@/lib/utils"

export interface EditorialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "bordered"
}

export const EditorialCard = React.forwardRef<HTMLDivElement, EditorialCardProps>(
  ({ className, variant = "default", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="editorial-card"
      className={cn(
        "rounded-2xl text-card-foreground transition-colors",
        variant === "default" && "bg-card border border-border/80 shadow-xs",
        variant === "glass" &&
          "bg-soft-ivory/70 dark:bg-deep-charcoal/70 backdrop-blur-md border border-forest-ink/10 dark:border-soft-ivory/15 shadow-xs",
        variant === "bordered" && "border-2 border-border bg-card",
        className
      )}
      {...props}
    />
  )
)
EditorialCard.displayName = "EditorialCard"

export const EditorialCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-header"
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
EditorialCardHeader.displayName = "EditorialCardHeader"

export const EditorialCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    data-slot="card-title"
    className={cn("font-heading text-xl font-medium tracking-tight text-foreground", className)}
    {...props}
  />
))
EditorialCardTitle.displayName = "EditorialCardTitle"

export const EditorialCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    data-slot="card-description"
    className={cn("text-sm text-muted-foreground font-sans", className)}
    {...props}
  />
))
EditorialCardDescription.displayName = "EditorialCardDescription"

export const EditorialCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-content"
    className={cn("p-6 pt-0", className)}
    {...props}
  />
))
EditorialCardContent.displayName = "EditorialCardContent"

export const EditorialCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-footer"
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
EditorialCardFooter.displayName = "EditorialCardFooter"

// Aliases for convenience
export {
  EditorialCard as Card,
  EditorialCardHeader as CardHeader,
  EditorialCardTitle as CardTitle,
  EditorialCardDescription as CardDescription,
  EditorialCardContent as CardContent,
  EditorialCardFooter as CardFooter,
}
