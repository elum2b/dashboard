import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'

import eruda from './plugins/eruda/index.ts'
import injectEntryChunk from './plugins/injectEntryChunk.ts'
import minifyHtml from './plugins/minifyHtml.ts'
import solidSVG from './plugins/solidSVG.ts'
import subresourceIntegrity from './plugins/subresourceIntegrity.ts'
import variablesOptimization from './plugins/variablesOptimization.ts'

const applicationRoot = fileURLToPath(new URL('..', import.meta.url))

export default defineConfig({
  root: applicationRoot,
  base: './',
  plugins: [
    solidSVG(),
    solid(),
    variablesOptimization(),
    injectEntryChunk(),
    eruda(),
    minifyHtml(),
    subresourceIntegrity(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('../src', import.meta.url)),
    },
  },
  build: {
    target: 'esnext',
    modulePreload: {
      polyfill: false,
    },
    sourcemap: false,
    cssMinify: 'lightningcss',
    minify: 'terser',
    terserOptions: {
      compress: {
        arguments: true,
        booleans_as_integers: true,
        ecma: 2022,
        module: true,
        passes: 5,
        drop_console: true,
        drop_debugger: true,
        toplevel: true,
      },
      mangle: {
        module: true,
        toplevel: true,
      },
      format: {
        comments: false,
        ecma: 2022,
      },
    },
    assetsInlineLimit: 0,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        entryFileNames: '[hash].js',
      },
    },
    outDir: fileURLToPath(new URL('../dist', import.meta.url)),
    emptyOutDir: true,
  },
})
