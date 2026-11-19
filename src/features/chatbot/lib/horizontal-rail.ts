export interface HorizontalBounds {
  minX: number
  maxX: number
}

export interface RectBox {
  left: number
  right: number
  top: number
  bottom: number
}

/**
 * Computes legal horizontal translateX offsets relative to default bottom-right anchor.
 * `offsetX = 0` sits at `viewportWidth - margin - mascotWidth`. Negative values move left.
 */
export function calculateSafeHorizontalBounds(
  viewportWidth: number,
  mascotWidth: number,
  margin: number,
): HorizontalBounds {
  const usableSpan = Math.max(0, viewportWidth - mascotWidth - margin * 2)
  return {
    minX: -usableSpan,
    maxX: 0,
  }
}

/**
 * Clamps a horizontal offset strictly within [bounds.minX, bounds.maxX].
 */
export function clampHorizontalOffset(
  offsetX: number,
  bounds: HorizontalBounds,
): number {
  if (!Number.isFinite(offsetX)) return 0
  return Math.min(bounds.maxX, Math.max(bounds.minX, offsetX))
}

/**
 * Picks a collision-free X offset along the bottom rail that avoids overlapping
 * interactive elements (e.g. Scroll indicator, CTAs, footer buttons).
 */
export function findCollisionFreeTargetX(options: {
  currentOffsetX: number
  viewportWidth: number
  mascotWidth: number
  margin: number
  avoidRects: ReadonlyArray<RectBox>
  candidates?: ReadonlyArray<number>
  padding?: number
}): number {
  const {
    currentOffsetX,
    viewportWidth,
    mascotWidth,
    margin,
    avoidRects,
    candidates,
    padding = 12,
  } = options

  const bounds = calculateSafeHorizontalBounds(viewportWidth, mascotWidth, margin)
  const defaultAnchorLeft = viewportWidth - margin - mascotWidth

  const candidateList =
    candidates && candidates.length > 0
      ? candidates
      : buildSampleOffsets(currentOffsetX, bounds)

  for (const raw of candidateList) {
    const candidate = clampHorizontalOffset(raw, bounds)
    const left = defaultAnchorLeft + candidate
    const right = left + mascotWidth

    const collides = avoidRects.some(
      (rect) => right + padding > rect.left && left - padding < rect.right,
    )
    if (!collides) {
      return candidate
    }
  }

  return clampHorizontalOffset(currentOffsetX, bounds)
}

function buildSampleOffsets(
  currentOffsetX: number,
  bounds: HorizontalBounds,
): number[] {
  const span = Math.abs(bounds.minX - bounds.maxX)
  if (span < 40) return [0]

  const isMobile = span < 420
  const maxStep = isMobile ? Math.min(140, span * 0.65) : Math.min(340, span * 0.75)
  const samples: number[] = []

  for (let i = 0; i < 6; i++) {
    const atRightEdge = currentOffsetX > bounds.maxX - 48
    const atLeftEdge = currentOffsetX < bounds.minX + 48
    const direction = atRightEdge ? -1 : atLeftEdge ? 1 : Math.random() < 0.5 ? -1 : 1
    const step = 80 + Math.random() * Math.max(40, maxStep - 80)
    const next = clampHorizontalOffset(currentOffsetX + direction * step, bounds)
    if (Math.abs(next - currentOffsetX) >= 48) {
      samples.push(next)
    }
  }

  samples.push(clampHorizontalOffset(bounds.minX * 0.5, bounds), 0)
  return samples
}

/**
 * Collects bounding boxes of interactive/guarded DOM elements near the bottom rail.
 */
export function collectBottomRailAvoidRects(
  railTopThreshold: number,
  excludeElement: Element | null,
): RectBox[] {
  if (typeof document === "undefined") return []

  const rects: RectBox[] = []
  const elements = document.querySelectorAll(
    "[data-companion-avoid], footer a, footer button",
  )

  for (const el of elements) {
    if (excludeElement && (excludeElement === el || excludeElement.contains(el))) {
      continue
    }
    const box = el.getBoundingClientRect()
    if (box.width <= 0 || box.height <= 0) continue
    if (box.bottom >= railTopThreshold && box.top <= window.innerHeight) {
      rects.push({
        left: box.left,
        right: box.right,
        top: box.top,
        bottom: box.bottom,
      })
    }
  }

  return rects
}
