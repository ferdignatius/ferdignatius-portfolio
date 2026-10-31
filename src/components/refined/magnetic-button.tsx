import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const magneticButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center font-sans font-medium whitespace-nowrap select-none outline-none " +
    "transition-[transform,background-color,border-color,opacity,box-shadow] duration-150 ease-out active:duration-75 " +
    "active:scale-[0.98] motion-reduce:active:scale-100 motion-reduce:transition-none " +
    "focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
    "disabled:pointer-events-none disabled:opacity-40 disabled:cursor-not-allowed " +
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-forest-ink text-soft-ivory shadow-xs hover:bg-forest-ink/90 active:bg-forest-ink/95 dark:bg-antique-gold dark:text-deep-charcoal dark:hover:bg-antique-gold/90",
        terracotta:
          "bg-terracotta text-soft-ivory shadow-xs hover:bg-terracotta/90 active:bg-terracotta/95",
        secondary:
          "bg-moss-green text-soft-ivory shadow-xs hover:bg-moss-green/90 active:bg-moss-green/95",
        outline:
          "border border-border bg-background/80 backdrop-blur-xs text-foreground hover:bg-card active:bg-muted",
        ghost:
          "text-foreground hover:bg-foreground/5 active:bg-foreground/10",
        glass:
          "bg-soft-ivory/70 dark:bg-deep-charcoal/70 backdrop-blur-md border border-forest-ink/10 dark:border-soft-ivory/15 text-foreground hover:bg-soft-ivory/90 dark:hover:bg-deep-charcoal/90 shadow-xs",
        destructive:
          "bg-destructive/15 text-destructive border border-destructive/20 hover:bg-destructive/25 active:bg-destructive/30",
        link:
          "text-forest-ink dark:text-antique-gold underline-offset-4 hover:underline p-0 h-auto font-normal active:scale-100",
      },
      size: {
        default: "h-10 min-h-[40px] px-4 py-2 text-sm gap-2 rounded-lg [&_svg:not([class*='size-'])]:size-4",
        sm: "h-8 px-3 text-xs gap-1.5 rounded-md [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 min-h-[44px] px-5 text-base gap-2.5 rounded-lg [&_svg:not([class*='size-'])]:size-5",
        pill: "h-9 px-4 text-xs font-semibold tracking-wide uppercase gap-1.5 rounded-full [&_svg:not([class*='size-'])]:size-3.5",
        icon: "size-10 min-h-[40px] min-w-[40px] p-0 rounded-lg [&_svg:not([class*='size-'])]:size-4",
        "icon-sm": "size-8 p-0 rounded-md [&_svg:not([class*='size-'])]:size-3.5",
        "icon-lg": "size-11 min-h-[44px] min-w-[44px] p-0 rounded-lg [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof magneticButtonVariants> {
  className?: string
  asChild?: boolean
}

export const MagneticButton = React.forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const classes = cn(magneticButtonVariants({ variant, size, className }))

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<any>, {
        className: cn(classes, (children.props as any)?.className),
        ...props,
      })
    }

    return (
      <ButtonPrimitive
        ref={ref}
        data-slot="magnetic-button"
        className={classes}
        {...props}
      >
        {children}
      </ButtonPrimitive>
    )
  }
)

MagneticButton.displayName = "MagneticButton"

export {
  MagneticButton as Button,
  magneticButtonVariants,
  magneticButtonVariants as buttonVariants,
}
