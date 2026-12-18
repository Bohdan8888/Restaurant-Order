import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

const src = new URL('./src/', import.meta.url)

const htmlPartials = {
  name: 'html-partials',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      return html.replace(
        /<!--\s*include\s+(\.\/partials\/[\w-]+\.html)\s*-->/g,
        (_, file) => readFileSync(new URL(file, src), 'utf8').trim(),
      )
    },
  },
  hotUpdate({ file }) {
    if (this.environment.name === 'client' && file.includes('/partials/') && file.endsWith('.html')) {
      this.environment.hot.send({ type: 'full-reload' })
    }
  },
}

export default defineConfig({
  root: 'src',
  plugins: [htmlPartials],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  devtools: {
    apply: 'serve',
    embeddedVisibility: 'hidden',
  },
})
