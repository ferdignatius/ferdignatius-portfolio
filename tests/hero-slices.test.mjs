import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

const ROOT = process.cwd()

test("Slice 1 Validation: Lightweight Parallax Hook", () => {
  const hookFilePath = path.join(ROOT, "src", "hooks", "use-parallax.ts")
  assert.ok(fs.existsSync(hookFilePath), "use-parallax.ts should exist")

  const content = fs.readFileSync(hookFilePath, "utf8")
  
  // Verify hook export
  assert.match(content, /export function useParallaxScroll\(\)/, "should export useParallaxScroll")

  // Verify prefers-reduced-motion handling
  assert.match(content, /const\s*\{\s*reducedMotion\s*\}\s*=\s*useMotionSettings\(\)/, "should consume reducedMotion from motion settings")
  assert.match(content, /if\s*\(\s*reducedMotion\s*\)\s*\{\s*setScrollY\(0\)\s*return\s*\}/, "should return 0 when reducedMotion is active")
  assert.match(content, /return reducedMotion \? 0 : scrollY/, "should fallback to 0 when reduced motion is preferred")

  // Verify passive event listener and RAF throttling
  assert.match(content, /addEventListener\("scroll",\s*onScroll,\s*\{\s*passive:\s*true\s*\}\)/, "scroll listener must be passive")
  assert.match(content, /requestAnimationFrame/, "must use requestAnimationFrame for 60fps throttling")
  assert.match(content, /removeEventListener\("scroll",\s*onScroll\)/, "must clean up scroll listener on unmount")
  assert.match(content, /cancelAnimationFrame\(rafId\)/, "must cancel pending animation frame on unmount")
})

test("Slice 2 Validation: Landscape SVG Layers with Framer Motion", () => {
  const filePath = path.join(ROOT, "src", "features", "living-landscape", "components", "living-landscape-layers.tsx")
  assert.ok(fs.existsSync(filePath), "living-landscape-layers.tsx should exist")

  const content = fs.readFileSync(filePath, "utf8")

  // Framer Motion primitives
  assert.match(content, /import\s*\{[^}]*motion[^}]*\}\s*from\s*"motion\/react"/, "must import motion from motion/react")
  assert.match(content, /useScroll/, "must use useScroll for scroll position tracking")
  assert.match(content, /useTransform/, "must use useTransform for scroll-to-distance mapping")
  assert.match(content, /useSpring/, "must use useSpring for Apple-grade momentum")
  assert.match(content, /useReducedMotion/, "must consume useReducedMotion")

  // Accessibility & interaction contract
  assert.match(content, /aria-hidden="true"/, "must mark decorative SVG backdrop with aria-hidden")
  assert.match(content, /pointer-events-none/, "backdrop must not block user interaction or clicks")

  // SVG Scalability
  const viewboxMatches = content.match(/viewBox="[^"]+"/g)
  assert.ok(viewboxMatches && viewboxMatches.length >= 4, "must contain at least 4 SVGs with viewBox")
  assert.ok(content.includes('preserveAspectRatio="none"'), "SVGs must have preserveAspectRatio for responsive stretching")
})

test("Slice 3 Validation: Atmospheric Mist with Framer Motion", () => {
  const mistFilePath = path.join(ROOT, "src", "features", "living-landscape", "components", "living-landscape-atmospheric-mist.tsx")
  assert.ok(fs.existsSync(mistFilePath), "living-landscape-atmospheric-mist.tsx should exist")

  const mistContent = fs.readFileSync(mistFilePath, "utf8")
  assert.match(mistContent, /aria-hidden="true"/, "mist must be hidden from screen readers")
  assert.match(mistContent, /import\s*\{[^}]*motion[^}]*\}\s*from\s*"motion\/react"/, "must use motion from motion/react")
  assert.match(mistContent, /useReducedMotion/, "must respect user reduced motion preference")
  assert.match(mistContent, /repeat:\s*Infinity/, "must use infinite smooth ambient looping")
  assert.match(mistContent, /ease:\s*"easeInOut"/, "must use easeInOut curve for organic movement")
})

test("Slice 4 Validation: Hero Content & Framer Motion Entrance", () => {
  const contentFilePath = path.join(ROOT, "src", "features", "living-landscape", "components", "living-landscape-hero-content.tsx")
  assert.ok(fs.existsSync(contentFilePath), "living-landscape-hero-content.tsx should exist")

  const content = fs.readFileSync(contentFilePath, "utf8")

  // Motion orchestration
  assert.match(content, /import\s*\{[^}]*motion[^}]*\}\s*from\s*"motion\/react"/, "must import motion from motion/react")
  assert.match(content, /containerVariants/, "must declare staggered containerVariants")
  assert.match(content, /staggerChildren/, "must configure staggerChildren for sequential entrance")
  assert.match(content, /useReducedMotion/, "must support reduced motion in entrance variants")

  // Semantic hierarchy
  assert.match(content, /<DisplayHeading\s+as="h1"/, "main heading must be an h1 element")
  assert.match(content, /Ferdinand Ignatius/, "headline must include Ferdinand Ignatius")
  assert.match(content, /Rooted in Wisdom, Shaped by Creation/, "subhead must include core brand philosophy")
  assert.match(content, /Software Engineer & System Builder/, "must state technical role")

  // Dual Action CTAs
  assert.match(content, /href="#wisdom"/, "primary CTA must anchor to Act II (#wisdom)")
  assert.match(content, /href="#projects"/, "secondary CTA must anchor to Act III (#projects)")
  assert.match(content, /MagneticButton/, "buttons must use MagneticButton primitive for Apple HIG tactile touch")
})
