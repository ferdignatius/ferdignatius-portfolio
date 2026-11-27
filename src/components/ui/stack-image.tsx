"use client"

import * as React from "react"
import { motion, useReducedMotion, type PanInfo } from "motion/react"
import { cn } from "@/lib/utils"

interface StackCard {
  id: number
  src: string
  zIndex: number
}

export interface ImgStackProps {
  images: string[]
  hint?: string
  className?: string
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const MIN_DRAG_DISTANCE = 48

export function ImgStack({ images, hint, className }: ImgStackProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [cards, setCards] = React.useState<StackCard[]>(() =>
    images.map((src, index) => ({
      id: index,
      src,
      zIndex: 50 - index * 10,
    })),
  )
  const [isAnimating, setIsAnimating] = React.useState(false)
  const dragStartPos = React.useRef({ x: 0, y: 0 })
  const didDragRef = React.useRef(false)
  const unlockTimerRef = React.useRef<number | undefined>(undefined)

  React.useEffect(() => {
    return () => {
      if (unlockTimerRef.current !== undefined) {
        window.clearTimeout(unlockTimerRef.current)
      }
    }
  }, [])

  const cycleTopCard = React.useCallback(() => {
    if (isAnimating || cards.length <= 1) return
    setIsAnimating(true)

    setCards((prevCards) => {
      const nextCards = [...prevCards]
      const moved = nextCards.shift()
      if (!moved) return prevCards
      nextCards.push(moved)
      return nextCards.map((card, index) => ({
        ...card,
        zIndex: 50 - index * 10,
      }))
    })

    unlockTimerRef.current = window.setTimeout(() => {
      setIsAnimating(false)
    }, 280)
  }, [cards.length, isAnimating])

  const handleDragStart = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    didDragRef.current = false
    dragStartPos.current = { x: info.point.x, y: info.point.y }
  }

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (Math.hypot(info.offset.x, info.offset.y) > 8) {
      didDragRef.current = true
    }
  }

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const dragDistance = Math.hypot(
      info.point.x - dragStartPos.current.x,
      info.point.y - dragStartPos.current.y,
    )

    if (dragDistance >= MIN_DRAG_DISTANCE) {
      cycleTopCard()
    }

    window.setTimeout(() => {
      didDragRef.current = false
    }, 60)
  }

  const handleCardClick = () => {
    if (didDragRef.current) return
    cycleTopCard()
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      event.key === "Enter" ||
      event.key === " " ||
      event.key === "ArrowRight"
    ) {
      event.preventDefault()
      cycleTopCard()
    }
  }

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div className="relative isolate flex h-80 w-72 items-center justify-center sm:h-96 sm:w-88">
        {cards.map((card, index) => {
          const isTopCard = index === 0
          const canInteract = isTopCard && !isAnimating
          const mid = (cards.length - 1) / 2
          const baseTilt = 2
          const tiltStep = 3
          const xOffset = (index - mid) * -10
          const yOffset = (index - mid) * -6
          const rotate = index === 0 ? 0 : -(baseTilt + index * tiltStep)

          return (
            <motion.div
              key={card.id}
              role={isTopCard ? "button" : undefined}
              tabIndex={isTopCard ? 0 : -1}
              aria-label={
                isTopCard
                  ? `Photo ${card.id + 1} of ${cards.length} — drag or press Enter for next`
                  : undefined
              }
              onClick={isTopCard ? handleCardClick : undefined}
              onKeyDown={isTopCard ? handleKeyDown : undefined}
              className={cn(
                "absolute aspect-[5/7] w-52 origin-bottom overflow-hidden rounded-2xl border border-border/80 bg-card shadow-lg select-none sm:w-60",
                "focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                isTopCard
                  ? "cursor-grab active:cursor-grabbing"
                  : "pointer-events-none",
              )}
              style={{ zIndex: card.zIndex }}
              animate={{
                x: xOffset,
                y: yOffset,
                rotate,
                scale: 1,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.36,
                ease: EASE_OUT,
              }}
              drag={canInteract && !shouldReduceMotion}
              dragElastic={0.18}
              dragConstraints={{ left: -140, right: 140, top: -120, bottom: 120 }}
              dragSnapToOrigin
              dragTransition={{ bounceStiffness: 380, bounceDamping: 26 }}
              onDragStart={handleDragStart}
              onDrag={handleDrag}
              onDragEnd={handleDragEnd}
              whileDrag={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: 1.04,
                      rotate: 0,
                      zIndex: 100,
                      transition: { duration: 0.12 },
                    }
              }
            >
              <img
                src={card.src}
                alt={`Preview ${card.id + 1}`}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none size-full object-cover"
              />
            </motion.div>
          )
        })}
      </div>

      {hint && (
        <p className="font-mono text-xs text-foreground/65">{hint}</p>
      )}
    </div>
  )
}

export default ImgStack
