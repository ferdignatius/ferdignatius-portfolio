import * as React from "react"
import { cn } from "@/lib/utils"

export interface ParchmentPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  elevation?: "none" | "subtle"
}

export function ParchmentPanel({
  elevation = "subtle",
  className,
  children,
  ...props
}: ParchmentPanelProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-warm-parchment text-forest-ink border border-border/70 p-6",
        elevation === "subtle" && "shadow-xs",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
