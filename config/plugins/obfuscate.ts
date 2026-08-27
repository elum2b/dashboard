import JavaScriptObfuscator from "javascript-obfuscator"
import type { Plugin } from "vite"

const obfuscate = (): Plugin => ({
  name: "vite-plugin-obfuscate",
  apply: "build",

  generateBundle(_, bundle) {
    for (const output of Object.values(bundle)) {
      if (output.type !== "chunk") {
        continue
      }

      output.code = JavaScriptObfuscator.obfuscate(output.code, {
        compact: true,
        controlFlowFlattening: false,
        deadCodeInjection: false,
        identifierNamesGenerator: "hexadecimal",
        renameGlobals: false,
        selfDefending: false,
        splitStrings: false,
        stringArray: true,
        stringArrayThreshold: 0.75,
        unicodeEscapeSequence: false,
      }).getObfuscatedCode()
    }
  },
})

export default obfuscate
