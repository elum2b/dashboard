import type { Plugin } from "vite"

const minifyHtml = (): Plugin => ({
  name: "vite-plugin-minify-html",
  apply: "build",

  transformIndexHtml: {
    order: "post",
    handler(html) {
      return html.trim()
        .replace(/<!--(?!\[if)[\s\S]*?-->/g, "")
        .replace(/>\s+</g, "><")
    },
  },
})

export default minifyHtml
