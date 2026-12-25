#!/usr/bin/env node
// Publishes the charity's own "page not found" page (site-not-found.html) as
// 404.html. GitHub Pages serves that file at any address, so every link in it
// starts at the site root. The footer strip comes from the built home page.
// Usage (after next build): node scripts/ffc-not-found.mjs out
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = process.argv[2] || 'out'
const base = `/${(process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/^\/+|\/+$/g, '')}/`.replace(
  '//',
  '/'
)
const page = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'site-not-found.html'),
  'utf8'
)
const home = readFileSync(join(outDir, 'index.html'), 'utf8')
const strip = /<footer id="ffc-standard-footer"[\s\S]*(?=<\/body>)/.exec(home)
if (!strip) throw new Error('ffc-not-found: the home page has no Free For Charity footer')
const html = page
  .replace('</body>', () => `${strip[0]}</body>`)
  .replace(
    /\b(href|src)="(?![a-z]+:|#|\/)(?:\.\/)?([^"]*)"/g,
    (_, attr, path) => `${attr}="${base}${path}"`
  )
for (const file of [join(outDir, '404.html'), join(outDir, '404', 'index.html')]) {
  if (existsSync(dirname(file))) writeFileSync(file, html)
}
