import { transform } from "lightningcss"
import type { OutputAsset, OutputChunk } from "rolldown"
import type { Plugin } from "vite"

const injectEntryChunk = (): Plugin => ({
  name: "vite-plugin-inject-entry-chunk",
  enforce: "post",
  apply: "build",

  generateBundle(_, bundle) {
    const htmlChunk = bundle["index.html"]
    if (!htmlChunk || htmlChunk.type !== "asset") {
      return
    }

    const deletedCSS = new Set<string>()

    for (const chunk of Object.values(bundle)) {
      if (chunk.type !== "chunk") {
        continue
      }

      const importedCSS = chunk.viteMetadata?.importedCss
      if (!importedCSS?.size) {
        continue
      }

      let injectedStyles = ""
      for (const cssFileName of importedCSS) {
        const cssAsset = bundle[cssFileName] as OutputAsset | undefined
        if (!cssAsset || cssAsset.type !== "asset") {
          continue
        }

        const css = typeof cssAsset.source === "string"
          ? cssAsset.source
          : new TextDecoder().decode(cssAsset.source)
        injectedStyles += css
        deletedCSS.add(cssFileName)
      }

      if (injectedStyles) {
        const css = new TextDecoder().decode(transform({
          code: new TextEncoder().encode(injectedStyles),
          minify: true,
        }).code)
        const styleLoader = `(()=>{let s=document.createElement("style");s.textContent=${JSON.stringify(css)};document.head.append(s)})();`
        ;(chunk as OutputChunk).code = `${styleLoader}${chunk.code}`
      }
      chunk.viteMetadata!.importedCss = new Set()
    }

    for (const cssFileName of deletedCSS) {
      const escapedFileName = cssFileName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      const stylesheet = new RegExp(`<link[^>]+${escapedFileName}[^>]*>`, "g")
      htmlChunk.source = `${htmlChunk.source}`.replace(stylesheet, "")
      delete bundle[cssFileName]
    }
  },
})

export default injectEntryChunk
