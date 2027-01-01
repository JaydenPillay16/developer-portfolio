import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'

// Render the same component tree at build time. Vercel only needs the static dist folder.
process.env.NODE_ENV = 'production'
await build({
  ssr: { noExternal: ['lucide-react'] },
  build: {
    ssr: 'src/horizon/Portfolio.tsx',
    outDir: 'dist-ssr',
    copyPublicDir: false,
    rolldownOptions: { output: { entryFileNames: 'portfolio.mjs' } },
  },
})
const { createElement } = await import('react')
const { renderToString } = await import('react-dom/server')
const { default: Portfolio } = await import('../dist-ssr/portfolio.mjs')
const markup = renderToString(createElement(Portfolio))
// React emits the high-priority portrait preload before the component tree.
// Put it in the head, ahead of the inlined CSS, and keep hydration aligned.
const preloads = markup.match(/^(?:<link rel="preload"[^>]*>)+/)?.[0] ?? ''
const html = await readFile('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error('Missing React root')
// Inline the single small stylesheet to remove a blocking request on the first visit.
const sheet = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
if (!sheet) throw new Error('Missing portfolio stylesheet')
const css = await readFile('dist' + sheet[1], 'utf8')
await writeFile('dist/index.html', html
  .replace('<link rel="preload"', () => preloads + '<link rel="preload"')
  .replace(sheet[0], () => '<style>' + css + '</style>')
  .replace(root, () => '<div id="root">' + markup.slice(preloads.length) + '</div>')
  .replace(/<noscript>.*?<\/noscript>/, ''))
