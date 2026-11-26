import * as React from "react"
import { cn } from "@/lib/utils"

export interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide"
}

export function PageContainer({
  size = "default",
  className,
  children,
  ...props
}: PageContainerProps) {
  const sizeClasses = {
    narrow: "max-w-5xl",
    default: "max-w-[1440px]",
    wide: "max-w-[1600px]",
  }[size]

  return (
    <div
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12", sizeClasses, className)}
      {...props}
    >
      {children}
    </div>
  )
}
