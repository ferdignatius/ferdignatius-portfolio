import test from "node:test"
import assert from "node:assert/strict"

import {
  calculateSafeHorizontalBounds,
  clampHorizontalOffset,
  findCollisionFreeTargetX,
} from "../src/features/chatbot/lib/horizontal-rail.ts"
import {
  SOUL_BASELINE_AFFECTION,
  SOUL_SULK_DURATION_MS,
  applyPhysicalReaction,
  createDefaultSoulState,
  decaySoulState,
  emotionToMascotMood,
  getBondLevel,
} from "../src/features/chatbot/lib/soul-engine.ts"
import { generateLocalFallbackReply } from "../src/features/chatbot/data/portfolio-knowledge.ts"

test("Slice 1 — Horizontal rail bounds & clamping keep mascot strictly on bottom X-axis", () => {
  // Default right=24, width=96 on 1440px viewport => offsetX=0 at default right, negative offset moves LEFT.
  const bounds = calculateSafeHorizontalBounds(1440, 96, 24)
  assert.equal(bounds.maxX, 0)
  assert.equal(bounds.minX, -(1440 - 96 - 48))

  // Narrow viewport still stays safe
  const narrow = calculateSafeHorizontalBounds(375, 72, 16)
  assert.equal(narrow.maxX, 0)
  assert.equal(narrow.minX, -(375 - 72 - 32))

  // Clamping out-of-range offsets
  assert.equal(clampHorizontalOffset(50, bounds), 0)
  assert.equal(clampHorizontalOffset(-2000, bounds), bounds.minX)
  assert.equal(clampHorizontalOffset(-300, bounds), -300)
})

test("Slice 1 — Horizontal collision avoidance avoids bottom interactive rects", () => {
  const bounds = calculateSafeHorizontalBounds(1200, 96, 24)
  // Default X=0 puts mascot box around left=1080..1176 on 1200px viewport (defaultAnchorLeft = 1200 - 24 - 96 = 1080).
  // Suppose there is an avoid rect covering x: 400..700 along bottom rail.
  const avoidRects = [{ left: 400, right: 700, top: 820, bottom: 890 }]
  const target = findCollisionFreeTargetX({
    currentOffsetX: 0,
    viewportWidth: 1200,
    mascotWidth: 96,
    margin: 24,
    avoidRects,
    candidates: [-500, -450, -900],
  })

  // -500 => left = 1080 - 500 = 580..676 (overlaps 400..700)
  // -450 => left = 1080 - 450 = 630..726 (overlaps 400..700)
  // -900 => left = 1080 - 900 = 180..276 (collision free!)
  assert.equal(target, -900)
})

test("Slice 1 — Soul Engine decays affection toward 55 and anger toward 0", () => {
  const now = 1_000_000
  const state = {
    affection: 75,
    anger: 4,
    emotion: "happy",
    sulkUntil: now + 5_000,
    updatedAt: now,
  }

  // Advance 10 minutes (600_000ms) => affection drops by 1 (toward 55), anger drops to 0, sulkUntil clears
  const decayed = decaySoulState(state, now + 600_000)
  assert.equal(decayed.affection, 74)
  assert.equal(decayed.anger, 0)
  assert.equal(decayed.sulkUntil, null)
  assert.equal(getBondLevel(decayed.affection), "dekat")
})

test("Slice 1 — Soul Engine physical reactions escalate poke -> sulky and rub -> forgive", () => {
  const t0 = 10_000
  let state = createDefaultSoulState(t0)
  assert.equal(state.affection, SOUL_BASELINE_AFFECTION)

  // Rapid pokes escalate to sulky
  state = applyPhysicalReaction(state, "poke", t0 + 100, { rapidPokeCount: 4 })
  assert.equal(state.emotion, "sulky")
  assert.ok(state.sulkUntil && state.sulkUntil >= t0 + SOUL_SULK_DURATION_MS)
  assert.equal(emotionToMascotMood(state.emotion), 7)

  // Rubbing reduces sulkUntil by 9_000ms per rub until forgiving
  const prevSulk = state.sulkUntil
  state = applyPhysicalReaction(state, "rub", t0 + 1_000)
  assert.equal(state.sulkUntil, prevSulk - 9_000)

  state = applyPhysicalReaction(state, "rub", t0 + 2_000)
  state = applyPhysicalReaction(state, "rub", t0 + 3_000)
  assert.equal(state.sulkUntil, null)
  assert.equal(state.emotion, "apologetic")

  // Pet increases affection and triggers warm mood
  const lovedState = applyPhysicalReaction(
    { ...createDefaultSoulState(t0), affection: 72 },
    "pet",
    t0 + 4_000,
  )
  assert.equal(lovedState.affection, 74)
  assert.equal(lovedState.emotion, "loved")
  assert.equal(emotionToMascotMood(lovedState.emotion), 5)
})

test("Slice 1 — All 18 granular emotions map cleanly to MascotVM mood 0..9", () => {
  const emotions = [
    "neutral",
    "happy",
    "excited",
    "proud",
    "playful",
    "curious",
    "thinking",
    "confused",
    "concerned",
    "apologetic",
    "annoyed",
    "angry",
    "sulky",
    "scared",
    "shy",
    "loved",
    "sleepy",
    "greeting",
  ]
  for (const emotion of emotions) {
    const mood = emotionToMascotMood(emotion)
    assert.ok(Number.isInteger(mood) && mood >= 0 && mood <= 9, `Invalid mood for ${emotion}: ${mood}`)
  }
  assert.equal(emotionToMascotMood("happy", "speaking"), 9)
  assert.equal(emotionToMascotMood("happy", "thinking"), 2)
})

test("Slice 4 — Hybrid local fallback responds politely even when sulky", () => {
  const resId = generateLocalFallbackReply("Tunjukkan proyek terbaik Ferdinand", {
    emotion: "sulky",
    bond: "biasa",
    locale: "id",
  })
  assert.equal(resId.emotion, "excited")
  assert.match(resId.text, /Distributed System/i)
  assert.match(resId.text, /senang hati/i)

  const resEn = generateLocalFallbackReply("Where can I download CV?", {
    emotion: "happy",
    bond: "dekat",
    locale: "en",
  })
  assert.equal(resEn.emotion, "greeting")
  assert.match(resEn.text, /\/resume\.pdf/)
})
