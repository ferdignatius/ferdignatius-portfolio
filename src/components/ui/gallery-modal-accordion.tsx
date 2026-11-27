"use client"

import * as React from "react"
import { ArrowUpRight, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import {
  ProjectCaseFlow,
  type CaseFlowData,
} from "@/features/works/components/project-case-flow"
import { cn } from "@/lib/utils"

export interface GalleryAccordionItem {
  id: string
  title: string
  subtitle?: string
  description: string
  imageSrc: string
  imageAlt: string
  meta?: string
  tags?: string[]
  highlights?: string[]
  caseFlow?: CaseFlowData
  liveUrl?: string
  repoUrl?: string
}

export interface GalleryCaseFlowLabels {
  heading?: string
  subheading?: string
  closeTooltipLabel?: string
  liveDemoLabel?: string
  sourceCodeLabel?: string
}

export interface GalleryModalAccordionProps {
  items: GalleryAccordionItem[]
  hint?: string
  detailLabel?: string
  closeLabel?: string
  caseFlowLabels?: GalleryCaseFlowLabels
  className?: string
}

export function GalleryModalAccordion({
  items,
  hint,
  detailLabel = "View details",
  closeLabel = "Close details",
  caseFlowLabels,
  className,
}: GalleryModalAccordionProps) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)

  const selectedItem =
    selectedIndex !== null ? items[selectedIndex] ?? null : null

  if (items.length === 0) return null

  const handleCardClick = (index: number) => {
    const isActive = index === activeIndex
    const hasDesktopHover =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 768px) and (hover: hover)").matches

    if (!hasDesktopHover && !isActive) {
      setActiveIndex(index)
      return
    }

    setActiveIndex(index)
    setSelectedIndex(index)
  }

  return (
    <div className={cn("w-full", className)}>
      {/* Responsive Expanding Accordion Gallery (vertical on <md, horizontal on md+) */}
      <div className="flex h-[460px] w-full flex-col gap-3 sm:h-[500px] md:h-[380px] md:flex-row lg:h-[420px]">
        {items.map((item, index) => {
          const isActive = index === activeIndex

          return (
            <button
              key={item.id}
              type="button"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  setActiveIndex(index)
                }
              }}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) {
                  setActiveIndex(index)
                }
              }}
              onClick={() => handleCardClick(index)}
              aria-expanded={isActive}
              aria-label={`${item.title}${item.meta ? ` — ${item.meta}` : ""}`}
              className={cn(
                "group relative flex min-h-0 w-full cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border text-left transition-[flex-grow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none md:min-w-0",
                isActive
                  ? "flex-[2.4] border-antique-gold/60"
                  : "flex-1 border-border/70",
              )}
            >
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />

              {/* Readable dark scrim over artwork */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191D19]/92 via-[#191D19]/45 to-[#191D19]/15"
              />

              <div
                className={cn(
                  "relative z-10 flex w-full flex-col transition-all duration-200",
                  isActive ? "gap-2 p-5 sm:p-6" : "gap-1 px-5 py-3.5 md:p-6",
                )}
              >
                {item.meta && (
                  <span className="font-mono text-xs text-antique-gold">
                    {item.meta}
                  </span>
                )}

                <h3 className="font-display text-lg font-medium leading-snug text-soft-ivory sm:text-xl md:text-2xl">
                  {item.title}
                </h3>

                {item.subtitle && (
                  <p
                    className={cn(
                      "line-clamp-2 max-w-xl font-sans text-sm leading-relaxed text-soft-ivory/85 transition-opacity duration-200",
                      isActive
                        ? "opacity-100"
                        : "pointer-events-none hidden opacity-0 md:block",
                    )}
                  >
                    {item.subtitle}
                  </p>
                )}

                {item.tags && item.tags.length > 0 && (
                  <div
                    className={cn(
                      "flex flex-wrap items-center justify-between gap-2 pt-1 transition-opacity duration-200",
                      isActive
                        ? "opacity-100"
                        : "pointer-events-none hidden opacity-0 md:flex",
                    )}
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-xs text-soft-ivory/90 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {isActive && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-antique-gold/45 bg-antique-gold/15 px-3 py-1 font-mono text-xs text-soft-ivory md:hidden">
                        <span>{detailLabel}</span>
                        <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {hint && (
        <p className="mt-3 font-mono text-xs text-foreground/65">{hint}</p>
      )}

      {/* Apple HIG Draggable Bottom Drawer */}
      <ProjectDetailModal
        item={selectedItem}
        closeLabel={closeLabel}
        caseFlowLabels={caseFlowLabels}
        onClose={() => setSelectedIndex(null)}
      />
    </div>
  )
}

const PROJECT_DRAWER_SNAP_POINTS: number[] = [0.8, 1]

export function ProjectDetailModal({
  item,
  closeLabel = "Close details",
  caseFlowLabels,
  onClose,
}: {
  item: GalleryAccordionItem | null
  closeLabel?: string
  caseFlowLabels?: GalleryCaseFlowLabels
  onClose: () => void
}) {
  const [snapPoint, setSnapPoint] = React.useState<number | null>(0.8)
  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null)
  const lastSnapTransitionRef = React.useRef(0)
  const touchStartYRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    if (item) {
      setSnapPoint(0.8)
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0
      }
    }
  }, [item?.id])

  const transitionSnapPoint = React.useCallback((next: number) => {
    const now = performance.now()
    if (now - lastSnapTransitionRef.current < 280) return false
    lastSnapTransitionRef.current = now
    setSnapPoint(next)
    return true
  }, [])

  const handleContentWheel = React.useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      const el = scrollContainerRef.current
      if (!el) return

      if (snapPoint === 0.8 && e.deltaY > 8) {
        if (transitionSnapPoint(1)) {
          e.preventDefault()
        }
        return
      }

      if (snapPoint === 1 && e.deltaY < -8 && el.scrollTop <= 2) {
        if (transitionSnapPoint(0.8)) {
          e.preventDefault()
        }
      }
    },
    [snapPoint, transitionSnapPoint]
  )

  const handleContentScroll = React.useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      if (snapPoint === 0.8 && e.currentTarget.scrollTop > 4) {
        transitionSnapPoint(1)
      }
    },
    [snapPoint, transitionSnapPoint]
  )

  const handleTouchStart = React.useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null
    },
    []
  )

  const handleTouchMove = React.useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const el = scrollContainerRef.current
      const startY = touchStartYRef.current
      const currentY = e.touches[0]?.clientY
      if (!el || startY == null || currentY == null) return

      const deltaY = startY - currentY
      if (snapPoint === 0.8 && deltaY > 18) {
        transitionSnapPoint(1)
        touchStartYRef.current = currentY
        return
      }

      if (snapPoint === 1 && el.scrollTop <= 2 && deltaY < -24) {
        transitionSnapPoint(0.8)
        touchStartYRef.current = currentY
      }
    },
    [snapPoint, transitionSnapPoint]
  )

  const isFullScreen = snapPoint === 1

  return (
    <Drawer
      open={Boolean(item)}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      snapPoints={PROJECT_DRAWER_SNAP_POINTS}
      snapPoint={snapPoint}
      onSnapPointChange={(next) => {
        if (typeof next === "number") {
          setSnapPoint(next)
        }
      }}
      showSwipeHandle
      swipeDirection="down"
    >
      <DrawerContent
        className={cn(isFullScreen && "data-[swipe-axis=y]:rounded-t-none")}
      >
        {item && (
          <div
            ref={scrollContainerRef}
            onWheel={handleContentWheel}
            onScroll={handleContentScroll}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            className="min-h-0 w-full flex-1 overflow-y-auto overscroll-contain"
          >
            <div className="mx-auto w-full max-w-[1440px] px-4 pt-2 pb-[calc(2rem+var(--drawer-snap-point-offset,0px))] sm:px-6 lg:px-10 xl:px-12">
              <DrawerHeader className="mb-6 flex-row items-start justify-between gap-4 border-b border-border/50 px-0 pt-0 pb-4 text-left lg:mb-8">
                <div className="min-w-0 space-y-1">
                  {item.meta && (
                    <span className="block font-mono text-xs text-terracotta dark:text-antique-gold">
                      {item.meta}
                    </span>
                  )}
                  <DrawerTitle className="font-display text-2xl font-medium text-foreground sm:text-3xl">
                    {item.title}
                  </DrawerTitle>
                  {item.subtitle && (
                    <DrawerDescription className="text-sm text-foreground/75">
                      {item.subtitle}
                    </DrawerDescription>
                  )}
                </div>

                <DrawerClose
                  aria-label={closeLabel}
                  className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:outline-none active:scale-[0.98]"
                >
                  <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </DrawerClose>
              </DrawerHeader>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left: Large Dribbble-style Showcase Visual */}
                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/70 bg-muted shadow-sm">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="size-full object-cover"
                    />
                  </div>
                </div>

                {/* Right: Project Details, Highlights, Tags & Links */}
                <div className="flex flex-col gap-5 lg:col-span-5">
                  <p className="font-sans text-sm leading-relaxed text-foreground/85 sm:text-base">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="flex flex-col gap-2 border-t border-border/60 pt-4">
                      {item.highlights.map((point, idx) => (
                        <li
                          key={`${item.id}-pt-${idx}`}
                          className="flex items-start gap-3 font-sans text-sm leading-relaxed text-foreground/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-antique-gold"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="rounded-full border-border/80 font-mono text-xs font-normal"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {(item.liveUrl || item.repoUrl) && (
                    <div className="flex flex-wrap gap-3 border-t border-border/60 pt-4">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-forest-ink px-4 py-2 font-sans text-xs font-medium text-soft-ivory transition-colors hover:bg-forest-ink/90"
                        >
                          <span>{caseFlowLabels?.liveDemoLabel ?? "Live Demo"}</span>
                          <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      )}
                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 font-sans text-xs font-medium text-foreground transition-colors hover:bg-muted"
                        >
                          <span>{caseFlowLabels?.sourceCodeLabel ?? "Source Code"}</span>
                          <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
                </div>

                {item.caseFlow && (
                  <div className="mt-8">
                    <ProjectCaseFlow
                      projectId={item.id}
                      flowData={item.caseFlow}
                      heading={caseFlowLabels?.heading}
                      subheading={caseFlowLabels?.subheading}
                      closeTooltipLabel={caseFlowLabels?.closeTooltipLabel}
                    />
                  </div>
                )}
            </div>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  )
}

export default GalleryModalAccordion
