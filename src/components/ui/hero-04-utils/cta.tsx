import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface CtaProps {
  ctaEnabled: boolean
  text: string
  link: string
  variant?: "default" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
}

export function Cta({ cta }: { cta: CtaProps }) {
  if (!cta.ctaEnabled) return null

  const isInternalRoute =
    cta.link.startsWith("/") &&
    !cta.link.startsWith("/#") &&
    !cta.link.endsWith(".pdf")
  const isPdf = cta.link.endsWith(".pdf")

  return (
    <Button
      render={
        isInternalRoute ? (
          <Link to={cta.link} />
        ) : (
          <a
            href={cta.link}
            target={isPdf ? "_blank" : undefined}
            rel={isPdf ? "noopener noreferrer" : undefined}
          />
        )
      }
      nativeButton={false}
      variant={cta.variant ?? "default"}
      size={cta.size ?? "default"}
      className={cn("active:scale-[0.98] transition-transform", cta.className)}
    >
      {cta.text}
    </Button>
  )
}
