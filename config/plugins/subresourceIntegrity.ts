import { createHash } from "node:crypto"
import { readdir, readFile, writeFile } from "node:fs/promises"
import { join, relative } from "node:path"

import type { Plugin, ResolvedConfig } from "vite"

const getJavaScriptFiles = async (directory: string): Promise<string[]> => {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? getJavaScriptFiles(path) : entry.name.endsWith(".js") ? [path] : []
  }))

  return files.flat()
}

const subresourceIntegrity = (): Plugin => {
  let config: ResolvedConfig

  return {
    name: "vite-plugin-subresource-integrity",
    apply: "build",

    configResolved(resolvedConfig) {
      config = resolvedConfig
    },

    async closeBundle() {
      const files = await getJavaScriptFiles(config.build.outDir)
      const integrityByFile = Object.fromEntries(await Promise.all(files.map(async (file) => {
        const contents = await readFile(file)
        const fileName = relative(config.build.outDir, file).replaceAll("\\", "/")
        const integrity = `sha384-${createHash("sha384").update(contents).digest("base64")}`
        return [fileName, integrity]
      })))
      const htmlPath = join(config.build.outDir, "index.html")
      const html = await readFile(htmlPath, "utf8")
      const htmlWithIntegrity = html.replace(/<script\b([^>]*?)\bsrc=(['"])([^'"]+\.js)\2([^>]*)>/g, (tag, before, quote, source, after) => {
        const fileName = source.replace(/^(\.\/|\/)/, "")
        const integrity = integrityByFile[fileName]
        return integrity ? `<script${before}src=${quote}${source}${quote}${after} integrity="${integrity}">` : tag
      })

      await writeFile(htmlPath, htmlWithIntegrity)
    },
  }
}

export default subresourceIntegrity
