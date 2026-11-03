import { test } from "bun:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

const ROOT = process.cwd()

test("Theme System Validation: Pre-hydration anti-flicker script in root layout", () => {
  const rootPath = path.join(ROOT, "src", "routes", "__root.tsx")
  const content = fs.readFileSync(rootPath, "utf8")

  assert.match(
    content,
    /prefers-color-scheme: dark/,
    "Root layout must inspect system dark mode preference before hydration"
  )
  assert.match(
    content,
    /document\.documentElement\.classList\.(add|toggle)/,
    "Root layout must apply class to root element to prevent white flash"
  )
})

test("Theme System Validation: ThemeProvider listens to system preference and user storage", () => {
  const providerPath = path.join(ROOT, "src", "components", "providers", "theme-provider.tsx")
  const content = fs.readFileSync(providerPath, "utf8")

  assert.match(
    content,
    /window\.matchMedia\("\s*\(prefers-color-scheme: dark\)\s*"\)/,
    "ThemeProvider must query system dark mode preference"
  )
  assert.match(
    content,
    /mediaQuery\.addEventListener\("change"/,
    "ThemeProvider must listen to real-time changes in system/browser color scheme"
  )
})
