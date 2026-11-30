import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { test } from "bun:test"

const root = process.cwd()

test("project archive uses MediaGallery as flat project-tile selector", () => {
  const wrapper = fs.readFileSync(
    path.join(root, "src/components/refined/project-media-gallery.tsx"),
    "utf8"
  )
  const route = fs.readFileSync(
    path.join(root, "src/routes/project.tsx"),
    "utf8"
  )

  assert.match(wrapper, /showToolbar=\{false\}/)
  assert.match(wrapper, /selectionEnabled=\{false\}/)
  assert.match(wrapper, /groupByDay=\{false\}/)
  assert.match(wrapper, /grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3/)
  assert.match(wrapper, /aspect-\[16\/10\]/)
  assert.match(wrapper, /rounded-2xl/)
  assert.match(wrapper, /onItemClick=\{/)
  assert.match(
    route,
    /onProjectClick=\{\(project\) => setSelectedItem\(toModalItem\(project\)\)\}/
  )
})
