import { execFileSync } from 'child_process'
import { readdirSync, readFileSync } from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'

const root = path.join(__dirname, '..', '..')
const script = pathToFileURL(path.join(root, 'scripts', 'ffc-wrap-policy-pages.mjs')).href

function wrap(head: string): string {
  const shell =
    '<html><head><title>Home</title><link rel="canonical" href="https://charity.example/"></head><body><nav></nav><main>x</main></body></html>'
  const policy = `<html><head><title>Cookies</title>${head}</head><body><main><h1>Cookies</h1></main></body></html>`
  // The values travel as arguments, never inside the code.
  const code =
    "import(process.argv[1]).then((m) => process.stdout.write(m.wrapPolicyPage(process.argv[2], process.argv[3], 'cookie-policy')))"
  return execFileSync(process.execPath, ['-e', code, script, shell, policy], { encoding: 'utf8' })
}

describe('policy pages in the site design', () => {
  it("keep the policy page's own full canonical address", () => {
    const out = wrap('<link rel="canonical" href="https://charity.example/cookie-policy/"/>')
    expect(out.match(/<link[^>]*canonical[^>]*>/g)).toEqual([
      '<link rel="canonical" href="https://charity.example/cookie-policy/">',
    ])
  })

  it('fall back to the route when the page has none', () => {
    expect(wrap('')).toContain('<link rel="canonical" href="/cookie-policy/">')
  })
})

describe('footer policy links', () => {
  const pages = readdirSync(path.join(root, 'public'), {
    recursive: true,
    encoding: 'utf8',
  }).filter((f) => f.endsWith('.html'))

  it.each(pages)('are tall enough to tap on %s', (page) => {
    const html = readFileSync(path.join(root, 'public', page), 'utf8')
    const nav =
      html.slice(html.indexOf('ffc-standard-footer')).match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? ''
    const links = nav.match(/<a\b[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThan(0)
    for (const a of links) expect(a).toContain('padding:2px 0;display:inline-block')
  })
})
