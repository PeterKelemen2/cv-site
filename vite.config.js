import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { renderOutline } from './build/outline.js'

// Adds blocking="render" to the app's script tag, which Vite drops when it rewrites the tag.
// The first paint then waits for the app: a page load (such as the language switch) shows the
// page itself, already at its #section, instead of an empty board. Browsers without support
// ignore the attribute.
const renderBlockingApp = {
  name: 'render-blocking-app',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html.replace(/<script type="module"((?: crossorigin)? src="[^"]*main[^"]*\.(?:js|ts)")/, '<script type="module" blocking="render"$1'),
  },
}

// Writes the page outline (build/outline.js) into <div id="app">, in the page's language, so
// search engines and browsers without JavaScript get the whole text in the HTML.
const pageOutline = {
  name: 'page-outline',
  transformIndexHtml(html) {
    const empty = '<div id="app"></div>'
    if (!html.includes(empty)) throw new Error('page-outline: no empty <div id="app"> in the HTML')
    const locale = /<html lang="hu"/.test(html) ? 'hu' : 'en'
    return html.replace(empty, `<div id="app">${renderOutline(locale)}</div>`)
  },
}

export default defineConfig({
  plugins: [vue(), tailwindcss(), renderBlockingApp, pageOutline],
  // Two pages, one per language: / (English) and /hu/ (Hungarian). Both load the same app,
  // which reads its language from <html lang>.
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        hu: fileURLToPath(new URL('./hu/index.html', import.meta.url)),
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
