import fs from "node:fs"
import { fileURLToPath } from "node:url"

import type {
    IndexHtmlTransformResult,
    Plugin
} from 'vite';

const eruda = (): Plugin => ({
    name: 'vite-plugin-eruda',
    apply: 'serve',
    transformIndexHtml(html: string): IndexHtmlTransformResult {
        return {
            html,
            tags: [
                {
                    tag: 'script',
                    children: fs.readFileSync(fileURLToPath(new URL('./eruda.js', import.meta.url)), 'utf8'),
                    injectTo: 'head',
                },
                {
                    tag: 'script',
                    children: 'eruda.init();',
                    injectTo: 'head',
                }
            ]
        }

    }
})

export default eruda;
