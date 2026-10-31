import * as React from "react"
import { cn } from "@/lib/utils"

export interface OrnamentalDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  symbol?: "diamond" | "line"
}

export function OrnamentalDivider({
  symbol = "diamond",
  className,
  ...props
}: OrnamentalDividerProps) {
  return (
    <div
      role="separator"
      className={cn("flex items-center justify-center gap-4 py-6 w-full text-border", className)}
      {...props}
    >
      <div className="h-px flex-1 bg-border/80" />
      {symbol === "diamond" && (
        <span className="text-antique-gold font-serif text-sm select-none">✦</span>
      )}
      <div className="h-px flex-1 bg-border/80" />
    </div>
  )
}
