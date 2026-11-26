"use client"

import * as React from "react"
import { motion, useMotionValue, useSpring, type PanInfo } from "motion/react"
import { EyeOff } from "lucide-react"
import { CompanionRestorePill } from "@/components/refined"
import { useLocale } from "@/components/providers/locale-provider"
import { useMotionSettings } from "@/components/providers/motion-provider"
import {
  IDLE_CHATTER_LINES,
  INITIAL_GREETING,
  REACTION_LINES,
  SECTION_EXPLAIN_PROMPTS,
} from "../data/chatter-lines"
import { useCompanionChat } from "../hooks/use-companion-chat"
import { useCompanionPrefs } from "../hooks/use-companion-prefs"
import { useCompanionSoul } from "../hooks/use-companion-soul"
import { useGuidedTour } from "../hooks/use-guided-tour"
import { useHorizontalWander } from "../hooks/use-horizontal-wander"
import {
  emotionToMascotMood,
  emotionToMicroMotion,
} from "../lib/soul-engine"
import type { CompanionActivity, WiraEmotion } from "../types/companion"
import { CompanionBubble } from "./companion-bubble"
import { CompanionChatPanel } from "./companion-chat-panel"
import { CompanionMascotRive, WiraFaceIcon } from "./companion-mascot-rive"
import { CompanionTourOverlay } from "./companion-tour-overlay"

interface ActiveBubble {
  text: string
  actionLabel?: string
  actionQuery?: string
}

export function CompanionDock() {
  const [mounted, setMounted] = React.useState(false)
  const { locale } = useLocale()
  const { reducedMotion } = useMotionSettings()
  const { prefs, hydrated, updatePrefs } = useCompanionPrefs()
  const { soul, bond, isSulking, triggerReaction, setEmotion } =
    useCompanionSoul()

  const [isOpen, setIsOpen] = React.useState(false)
  const [isHovered, setIsHovered] = React.useState(false)
  const [isDragging, setIsDragging] = React.useState(false)
  const [activity, setActivity] = React.useState<CompanionActivity>("idle")
  const [bubble, setBubble] = React.useState<ActiveBubble | null>(null)
  const [travelTilt, setTravelTilt] = React.useState(0)
  const [isMobileViewport, setIsMobileViewport] = React.useState(false)
  const [isBehindDesk, setIsBehindDesk] = React.useState(false)
  const [isAtHeroDesk, setIsAtHeroDesk] = React.useState(false)
  const [viewportSize, setViewportSize] = React.useState({ w: 1280, h: 800 })

  const heroAnchorRef = React.useRef<{
    docCenterX: number
    docCenterY: number
    anchorSize: number
    dockCenterX: number
    dockCenterY: number
    scrollRange: number
  } | null>(null)
  const currentOffsetXRef = React.useRef(0)

  const heroX = useMotionValue(0)
  const heroY = useMotionValue(0)
  const heroScale = useMotionValue(1)
  const springHeroX = useSpring(heroX, { stiffness: 420, damping: 38, mass: 0.25 })
  const springHeroY = useSpring(heroY, { stiffness: 420, damping: 38, mass: 0.25 })
  const springHeroScale = useSpring(heroScale, {
    stiffness: 420,
    damping: 38,
    mass: 0.25,
  })

  const dockRef = React.useRef<HTMLDivElement | null>(null)
  const dragMovedRef = React.useRef(false)
  const seenSectionsRef = React.useRef<Set<string>>(new Set())
  const idleTimerRef = React.useRef<number | undefined>(undefined)
  const bubbleTimerRef = React.useRef<number | undefined>(undefined)
  const lastAutonomousBubbleAtRef = React.useRef<number>(0)
  const hasGreetedRef = React.useRef(false)
  const rubCountRef = React.useRef(0)

  const AUTONOMOUS_BUBBLE_COOLDOWN_MS = 90_000

  const isId = locale === "id"

  const baseSize = isMobileViewport ? 72 : 124
  const mascotSizePx = Math.round(baseSize * prefs.size)
  const dockMargin = isMobileViewport ? 16 : 24
  const minY = -Math.max(0, viewportSize.h - mascotSizePx - dockMargin * 2)

  React.useEffect(() => {
    setMounted(true)

    const measureAnchor = () => {
      const mobile = window.innerWidth < 768
      setIsMobileViewport(mobile)
      setViewportSize({ w: window.innerWidth, h: window.innerHeight })

      const anchor = document.querySelector<HTMLElement>(
        "[data-hero-mascot-anchor='true']",
      )
      if (!anchor) {
        heroAnchorRef.current = null
        return
      }

      const rect = anchor.getBoundingClientRect()
      const rightM = mobile ? 16 : 24
      const bottomM = mobile ? 16 : 20
      const dockBase = mobile ? 72 : 124
      const dockSize = Math.round(dockBase * prefs.size)

      heroAnchorRef.current = {
        docCenterX: rect.left + window.scrollX + rect.width / 2,
        docCenterY: rect.top + window.scrollY + rect.height / 2,
        anchorSize: rect.width,
        dockCenterX: window.innerWidth - rightM - dockSize / 2,
        dockCenterY: window.innerHeight - bottomM - dockSize / 2,
        scrollRange: Math.max(240, Math.min(440, window.innerHeight * 0.48)),
      }
    }

    const onCompanionOpen = () => {
      setIsOpen(true)
    }

    measureAnchor()
    window.addEventListener("resize", measureAnchor, { passive: true })
    window.addEventListener("hero:anchor-ready", measureAnchor)
    window.addEventListener("companion:open", onCompanionOpen)
    return () => {
      window.removeEventListener("resize", measureAnchor)
      window.removeEventListener("hero:anchor-ready", measureAnchor)
      window.removeEventListener("companion:open", onCompanionOpen)
    }
  }, [prefs.size])

  // Single 60fps GPU-composited scroll-scrubbed controller (zero unmount/remount or layout reads on scroll)
  React.useEffect(() => {
    let rafId = 0

    const syncTransform = () => {
      rafId = 0
      const anchor = heroAnchorRef.current
      if (!anchor || isOpen || activity === "guiding" || prefs.isHidden) {
        heroX.set(0)
        heroY.set(0)
        heroScale.set(1)
        setIsBehindDesk((prev) => (prev ? false : prev))
        setIsAtHeroDesk((prev) => (prev ? false : prev))
        return
      }

      const raw = Math.max(0, Math.min(1, window.scrollY / anchor.scrollRange))
      const t = raw * raw * (3 - 2 * raw)
      const targetScale = anchor.anchorSize / Math.max(1, mascotSizePx)
      const startX = anchor.docCenterX - anchor.dockCenterX - currentOffsetXRef.current
      const startY = anchor.docCenterY - window.scrollY - anchor.dockCenterY

      heroX.set(startX * (1 - t))
      heroY.set(startY * (1 - t))
      heroScale.set(1 + (targetScale - 1) * (1 - t))

      const behind = t < 0.08
      const inHero = t < 0.85
      setIsBehindDesk((prev) => (prev === behind ? prev : behind))
      setIsAtHeroDesk((prev) => (prev === inHero ? prev : inHero))
    }

    const scheduleSync = () => {
      if (rafId !== 0) return
      rafId = window.requestAnimationFrame(syncTransform)
    }

    syncTransform()
    window.addEventListener("scroll", scheduleSync, { passive: true })
    window.addEventListener("resize", scheduleSync, { passive: true })
    window.addEventListener("hero:anchor-ready", scheduleSync)
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", scheduleSync)
      window.removeEventListener("resize", scheduleSync)
      window.removeEventListener("hero:anchor-ready", scheduleSync)
    }
  }, [
    activity,
    heroScale,
    heroX,
    heroY,
    isOpen,
    mascotSizePx,
    prefs.isHidden,
  ])

  React.useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("companion:behind-desk", { detail: isBehindDesk }),
    )
  }, [isBehindDesk])

  const rawY = useMotionValue(0)
  const springY = useSpring(rawY, {
    stiffness: 180,
    damping: 26,
    mass: 0.9,
  })

  const showTimedBubble = React.useCallback(
    (next: ActiveBubble, durationMs = 6_000) => {
      setBubble(next)
      if (bubbleTimerRef.current !== undefined) {
        window.clearTimeout(bubbleTimerRef.current)
      }
      bubbleTimerRef.current = window.setTimeout(() => {
        setBubble(null)
      }, durationMs)
    },
    [],
  )

  const dismissBubble = React.useCallback(() => {
    if (bubbleTimerRef.current !== undefined) {
      window.clearTimeout(bubbleTimerRef.current)
    }
    setBubble(null)
  }, [])

  const {
    bounds,
    rawX,
    springX,
    currentOffsetX,
    setCurrentOffsetX,
    moveToOffsetX,
    resetToDefaultRight,
  } = useHorizontalWander({
    enabled: prefs.wander && !prefs.isHidden,
    isPaused:
      isOpen ||
      isHovered ||
      isDragging ||
      activity === "sleepy" ||
      activity === "guiding" ||
      isAtHeroDesk,
    reducedMotion,
    mascotWidth: mascotSizePx,
    dockRef,
    onMoveStart: (dir) => {
      setTravelTilt(dir === "left" ? -4 : 4)
      window.setTimeout(() => setTravelTilt(0), 500)
    },
  })

  React.useEffect(() => {
    currentOffsetXRef.current = currentOffsetX
  }, [currentOffsetX])

  const moveToPosition = React.useCallback(
    (targetOffsetX: number, targetOffsetY: number) => {
      const clampedX = moveToOffsetX(targetOffsetX)
      const clampedY = Math.max(minY, Math.min(0, targetOffsetY))
      rawY.set(clampedY)
      return { x: clampedX, y: clampedY }
    },
    [minY, moveToOffsetX, rawY],
  )

  const resetPosition = React.useCallback(() => {
    resetToDefaultRight()
    rawY.set(0)
  }, [rawY, resetToDefaultRight])

  const chat = useCompanionChat({
    locale,
    emotion: soul.emotion,
    bond,
    affection: soul.affection,
    onActivityChange: setActivity,
    onEmotionSuggested: (nextEmotion: WiraEmotion) => {
      setEmotion(nextEmotion)
    },
  })

  const tour = useGuidedTour({
    onFocusElement: (rect) => {
      if (typeof window !== "undefined") {
        const vw = window.innerWidth
        const vh = window.innerHeight
        const baseX = vw - dockMargin - mascotSizePx
        const baseY = vh - dockMargin - mascotSizePx
        const preferLeft = rect.left + rect.width / 2 > vw * 0.5
        const targetScreenX = preferLeft
          ? Math.max(dockMargin, rect.left - mascotSizePx - 16)
          : Math.min(vw - dockMargin - mascotSizePx, rect.right + 16)
        const targetScreenY = Math.max(
          dockMargin,
          Math.min(
            vh - mascotSizePx - 190,
            rect.top + Math.min(rect.height * 0.35, 80),
          ),
        )
        moveToPosition(targetScreenX - baseX, targetScreenY - baseY)
      }
      setActivity("guiding")
      setEmotion("greeting")
    },
    onEnd: () => {
      resetPosition()
      setActivity("idle")
      setEmotion("happy")
    },
  })

  const canShowAutonomousBubble = React.useCallback(() => {
    return (
      Date.now() - lastAutonomousBubbleAtRef.current >=
      AUTONOMOUS_BUBBLE_COOLDOWN_MS
    )
  }, [])

  // 1x initial greeting bubble after mount
  React.useEffect(() => {
    if (
      hasGreetedRef.current ||
      !mounted ||
      !hydrated ||
      prefs.isHidden ||
      !prefs.chatter
    ) {
      return
    }
    hasGreetedRef.current = true
    const t = window.setTimeout(() => {
      lastAutonomousBubbleAtRef.current = Date.now()
      showTimedBubble({ text: INITIAL_GREETING[locale] }, 5_500)
      setEmotion("greeting")
      window.setTimeout(() => setEmotion("happy"), 2_400)
    }, 2_500)
    return () => window.clearTimeout(t)
  }, [hydrated, locale, mounted, prefs.chatter, prefs.isHidden, setEmotion, showTimedBubble])

  // Track 60s user inactivity -> sleepy mood
  const resetSleepTimer = React.useCallback(() => {
    if (idleTimerRef.current !== undefined) {
      window.clearTimeout(idleTimerRef.current)
    }
    setActivity((prev) => (prev === "sleepy" ? "idle" : prev))
    idleTimerRef.current = window.setTimeout(() => {
      if (!isOpen && !prefs.isHidden) {
        setActivity("sleepy")
        setEmotion("sleepy")
      }
    }, 60_000)
  }, [isOpen, prefs.isHidden, setEmotion])

  React.useEffect(() => {
    if (!mounted || prefs.isHidden) return
    resetSleepTimer()
    return () => {
      if (idleTimerRef.current !== undefined) {
        window.clearTimeout(idleTimerRef.current)
      }
    }
  }, [mounted, prefs.isHidden, resetSleepTimer])

  // Autonomous idle chatter every ~2m when chat closed & cooldown satisfied
  React.useEffect(() => {
    if (!mounted || prefs.isHidden || !prefs.chatter || isOpen || tour.isActive) {
      return
    }
    const id = window.setInterval(() => {
      if (
        document.visibilityState !== "visible" ||
        isSulking ||
        !canShowAutonomousBubble()
      ) {
        return
      }
      const pick =
        IDLE_CHATTER_LINES[Math.floor(Math.random() * IDLE_CHATTER_LINES.length)]
      lastAutonomousBubbleAtRef.current = Date.now()
      showTimedBubble({ text: pick[locale] }, 5_500)
      if (prefs.acts) setEmotion(pick.emotion)
    }, 120_000)
    return () => window.clearInterval(id)
  }, [
    canShowAutonomousBubble,
    isOpen,
    isSulking,
    locale,
    mounted,
    prefs.acts,
    prefs.chatter,
    prefs.isHidden,
    setEmotion,
    showTimedBubble,
    tour.isActive,
  ])

  // Section IntersectionObserver: dwell-debounced & throttled by cooldown so it doesn't spam on scroll
  React.useEffect(() => {
    if (!mounted || prefs.isHidden || !prefs.explain) return
    const ids = Object.keys(SECTION_EXPLAIN_PROMPTS)
    let dwellTimer: number | undefined

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const secId = entry.target.id
          if (!secId || secId === "landscape") continue
          if (!entry.isIntersecting || entry.intersectionRatio < 0.55) {
            if (dwellTimer !== undefined) {
              window.clearTimeout(dwellTimer)
              dwellTimer = undefined
            }
            continue
          }
          if (seenSectionsRef.current.has(secId)) continue

          const prompt = SECTION_EXPLAIN_PROMPTS[secId]
          if (isOpen || tour.isActive || !canShowAutonomousBubble()) continue

          if (dwellTimer !== undefined) {
            window.clearTimeout(dwellTimer)
          }
          dwellTimer = window.setTimeout(() => {
            if (
              isOpen ||
              tour.isActive ||
              seenSectionsRef.current.has(secId) ||
              !canShowAutonomousBubble()
            ) {
              return
            }
            seenSectionsRef.current.add(secId)
            lastAutonomousBubbleAtRef.current = Date.now()
            showTimedBubble(
              {
                text: prompt[locale],
                actionLabel: isId ? "Jelaskan" : "Explain",
                actionQuery: isId ? prompt.questionId : prompt.questionEn,
              },
              5_500,
            )
          }, 1_600)
        }
      },
      { threshold: [0.55] },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => {
      if (dwellTimer !== undefined) {
        window.clearTimeout(dwellTimer)
      }
      observer.disconnect()
    }
  }, [
    canShowAutonomousBubble,
    isId,
    isOpen,
    locale,
    mounted,
    prefs.explain,
    prefs.isHidden,
    showTimedBubble,
    tour.isActive,
  ])

  // Escape closes open chat panel
  React.useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  if (!mounted || !hydrated) return null

  if (prefs.isHidden) {
    return (
      <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-5">
        <CompanionRestorePill
          onClick={() => {
            updatePrefs({ isHidden: false })
            setEmotion("greeting")
          }}
          aria-label={isId ? "Munculkan kembali Wira" : "Show Wira"}
          title={isId ? "Munculkan kembali Wira" : "Show Wira"}
          className="size-12 justify-center p-0"
        >
          <WiraFaceIcon className="size-12" />
        </CompanionRestorePill>
      </div>
    )
  }

  const effectiveMood = emotionToMascotMood(soul.emotion, activity)
  const microMotion = emotionToMicroMotion(soul.emotion)

  // Bubble & Panel edge alignment based on horizontal offset
  const span = Math.abs(bounds.minX - bounds.maxX)
  const bubbleAlign: "left" | "center" | "right" =
    span > 0 && currentOffsetX < bounds.minX * 0.65
      ? "left"
      : span > 0 && currentOffsetX < bounds.minX * 0.25
        ? "center"
        : "right"

  const handleMascotClick = () => {
    if (dragMovedRef.current) {
      dragMovedRef.current = false
      return
    }
    resetSleepTimer()
    dismissBubble()
    triggerReaction("poke")
    if (!isOpen && rawY.get() < -120) {
      rawY.set(0)
    }
    setIsOpen((prev) => !prev)
  }

  const handleGentlePet = () => {
    resetSleepTimer()
    if (isSulking) {
      rubCountRef.current += 1
      const next = triggerReaction("rub")
      if (next.sulkUntil === null) {
        showTimedBubble({ text: REACTION_LINES.forgive[locale] }, 5_000)
      } else if (rubCountRef.current % 2 === 1) {
        showTimedBubble({ text: REACTION_LINES.rubSoothe[locale] }, 4_000)
      }
      return
    }
    triggerReaction("pet")
    showTimedBubble({ text: REACTION_LINES.pet[locale] }, 3_500)
  }

  const handleDragStart = () => {
    setIsDragging(true)
    dragMovedRef.current = false
    resetSleepTimer()
  }

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (Math.hypot(info.offset.x, info.offset.y) > 10) {
      dragMovedRef.current = true
    }
  }

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setIsDragging(false)
    const next = moveToPosition(springX.get(), springY.get())
    setCurrentOffsetX(next.x)

    if (Math.hypot(info.velocity.x, info.velocity.y) > 550) {
      triggerReaction("fling")
      showTimedBubble({ text: REACTION_LINES.fling[locale] }, 4_000)
    }

    window.setTimeout(() => {
      dragMovedRef.current = false
    }, 0)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      resetSleepTimer()
      moveToPosition(rawX.get() - 56, rawY.get())
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      resetSleepTimer()
      moveToPosition(rawX.get() + 56, rawY.get())
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      resetSleepTimer()
      moveToPosition(rawX.get(), rawY.get() - 56)
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      resetSleepTimer()
      moveToPosition(rawX.get(), rawY.get() + 56)
    }
  }

  return (
    <>
      <CompanionTourOverlay
        isActive={tour.isActive}
        step={tour.currentStep}
        stepIndex={tour.stepIndex}
        totalSteps={tour.totalSteps}
        targetRect={tour.targetRect}
        locale={locale}
        onNext={tour.nextStep}
        onStop={tour.stopTour}
      />

      {isOpen && isMobileViewport && (
        <div className="fixed inset-x-3 bottom-24 z-50 flex justify-center">
          <CompanionChatPanel
            locale={locale}
            messages={chat.messages}
            isLoading={chat.isLoading}
            prefs={prefs}
            onSendMessage={chat.sendMessage}
            onStartTour={() => {
              setIsOpen(false)
              tour.startTour()
            }}
            onUpdatePrefs={updatePrefs}
            onResetPosition={resetPosition}
            onClose={() => setIsOpen(false)}
          />
        </div>
      )}

      <motion.div
        ref={dockRef}
        style={{ x: springX, y: springY }}
        drag={!isOpen && !isAtHeroDesk}
        dragConstraints={{
          left: bounds.minX,
          right: bounds.maxX,
          top: minY,
          bottom: 0,
        }}
        dragElastic={0.08}
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        className={`fixed right-4 bottom-4 touch-none select-none sm:right-6 sm:bottom-5 ${isBehindDesk ? "z-[15]" : "z-40"}`}
      >
        <motion.div
          style={
            reducedMotion
              ? { x: heroX, y: heroY, scale: heroScale }
              : { x: springHeroX, y: springHeroY, scale: springHeroScale }
          }
          className="relative will-change-transform"
        >
          {/* Chat Panel anchored cleanly above Wira on desktop */}
          {isOpen && !isMobileViewport && (
            <div
              className={
                bubbleAlign === "left"
                  ? "absolute bottom-full left-0 z-50 mb-3"
                  : bubbleAlign === "center"
                    ? "absolute bottom-full left-1/2 z-50 mb-3 -translate-x-1/2"
                    : "absolute right-0 bottom-full z-50 mb-3"
              }
            >
              <CompanionChatPanel
                locale={locale}
                messages={chat.messages}
                isLoading={chat.isLoading}
                prefs={prefs}
                onSendMessage={chat.sendMessage}
                onStartTour={() => {
                  setIsOpen(false)
                  tour.startTour()
                }}
                onUpdatePrefs={updatePrefs}
                onResetPosition={resetPosition}
                onClose={() => setIsOpen(false)}
              />
            </div>
          )}

          {/* Speech Bubble when chat is closed (suppressed while tucked behind Hero desk) */}
          {!isOpen && !isAtHeroDesk && (
            <CompanionBubble
              visible={Boolean(bubble)}
              text={bubble?.text ?? ""}
              align={bubbleAlign}
              locale={locale}
              actionLabel={bubble?.actionLabel}
              reducedMotion={reducedMotion}
              onAction={
                bubble?.actionQuery
                  ? () => {
                    const q = bubble.actionQuery!
                    dismissBubble()
                    setIsOpen(true)
                    chat.sendMessage(q)
                  }
                  : undefined
              }
              onDismiss={dismissBubble}
              onHideCompanion={() => {
                dismissBubble()
                updatePrefs({ isHidden: true })
              }}
            />
          )}

          {/* Interactive Wira Trigger Container */}
          <div
            className="group relative flex items-center justify-center"
            onMouseEnter={() => {
              setIsHovered(true)
              resetSleepTimer()
            }}
            onMouseLeave={() => setIsHovered(false)}
            onDoubleClick={handleGentlePet}
          >
            {/* Quick Hide pill shown gently on hover when docked & chat is closed */}
            {!isOpen && !isAtHeroDesk && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  updatePrefs({ isHidden: true })
                }}
                aria-label={isId ? "Sembunyikan Wira" : "Hide Wira"}
                title={isId ? "Sembunyikan Wira" : "Hide Wira"}
                className="absolute bottom-1 left-1/2 z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/55 bg-soft-ivory/80 text-foreground/75 opacity-0 shadow-md backdrop-blur-xl transition-all group-hover:opacity-100 focus-visible:opacity-100 hover:scale-105 hover:text-foreground active:scale-95 dark:border-white/20 dark:bg-[#1C201C]/80"
              >
                <EyeOff className="size-3.5" />
              </button>
            )}

            <motion.button
              type="button"
              onClick={handleMascotClick}
              onKeyDown={handleKeyDown}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      rotate: travelTilt,
                    }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 220, damping: 24, mass: 0.85 }
              }
              aria-expanded={isOpen}
              aria-label={
                isId
                  ? "Wira — Asisten Wayang Nusantara. Klik untuk obrolan, geser atau gunakan panah kiri kanan untuk bergerak horizontal."
                  : "Wira — Nusantara Wayang Companion. Click to chat, drag or use left/right arrows to move horizontally."
              }
              className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${isAtHeroDesk ? "cursor-pointer" : "cursor-grab active:cursor-grabbing"}`}
            >
              <CompanionMascotRive
                mood={isAtHeroDesk && !isOpen ? 8 : effectiveMood}
                emotion={soul.emotion}
                microMotion={microMotion}
                isSpeaking={activity === "speaking"}
                isHovered={isHovered}
                sizePx={mascotSizePx}
                reducedMotion={reducedMotion}
                hideShadow={isBehindDesk}
              />
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </>
  )
}
