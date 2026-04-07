import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const distDir = path.join(root, "dist", "server")
const needle = "createRequire(import.meta.url)"
const replacement = 'createRequire(import.meta.url || "file:///worker.js")'

function collectJsFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...collectJsFiles(fullPath))
      continue
    }

    if (entry.isFile() && fullPath.endsWith(".js")) {
      files.push(fullPath)
    }
  }

  return files
}

if (!fs.existsSync(distDir)) {
  console.error("Expected build output at dist/server, but it does not exist.")
  process.exit(1)
}

let patchedCount = 0

for (const file of collectJsFiles(distDir)) {
  const source = fs.readFileSync(file, "utf8")
  if (!source.includes(needle)) {
    continue
  }

  const updated = source.split(needle).join(replacement)
  fs.writeFileSync(file, updated, "utf8")
  patchedCount += 1
}

console.log(
  `Patched createRequire runtime fallback in ${patchedCount} file(s).`,
)
