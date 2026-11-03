import { cn } from "@/lib/utils"

export interface ArtCollageProps {
  primaryImage: string
  secondaryImage: string
  primaryAlt?: string
  secondaryAlt?: string
  className?: string
}

export function ArtCollage({
  primaryImage,
  secondaryImage,
  primaryAlt = "",
  secondaryAlt = "",
  className,
}: ArtCollageProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-lg aspect-4/3 sm:aspect-square md:aspect-4/3",
        className
      )}
    >
      {/* Primary Layered Artwork */}
      <div className="relative h-[85%] w-[80%] overflow-hidden rounded-2xl border border-border/40 bg-muted shadow-xl transition-all duration-300 hover:shadow-2xl">
        <img
          src={primaryImage}
          alt={primaryAlt}
          className="h-full w-full object-cover object-bottom transition-transform duration-700 ease-out hover:scale-105"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent"
        />
      </div>

      {/* Secondary Overlapping Artwork */}
      <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 h-[55%] w-[55%] overflow-hidden rounded-2xl border-4 border-background bg-muted shadow-2xl ring-1 ring-border/20 transition-all duration-300 hover:shadow-2xl">
        <img
          src={secondaryImage}
          alt={secondaryAlt}
          className="h-full w-full object-cover object-left-bottom transition-transform duration-700 ease-out hover:scale-105"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent"
        />
      </div>
    </div>
  )
}
