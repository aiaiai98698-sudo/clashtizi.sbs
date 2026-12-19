import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')

function walkHtml(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name)
    if (e.isDirectory() && e.name !== 'pagefind' && e.name !== 'assets') walkHtml(f, acc)
    else if (e.name.endsWith('.html')) acc.push(f)
  }
  return acc
}

const files = walkHtml(DIST)
const broken = []
let checkedLinks = 0
let machinePathLeaks = 0

for (const f of files) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/')
  const html = fs.readFileSync(f, 'utf-8')
  if (/\/Users\//.test(html)) machinePathLeaks++

  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1]
    if (href.startsWith('/assets/') || href.startsWith('/pagefind/') || href.startsWith('/favicon') || href.startsWith('/logo') || href.startsWith('/rss.xml') || href.startsWith('/sitemap.xml') || href.startsWith('/images/')) continue
    checkedLinks++
    const clean = href.replace(/^\//, '')
    const cands = [
      path.join(DIST, clean),
      path.join(DIST, clean, 'index.html'),
      path.join(DIST, clean.replace(/\/$/, '') + '.html'),
    ]
    if (!cands.some((c) => fs.existsSync(c) && fs.statSync(c).isFile())) {
      broken.push({ from: rel, href })
    }
  }
}

const report = { pages: files.length, checkedInternalLinks: checkedLinks, brokenCount: broken.length, machinePathLeaks, broken: broken.slice(0, 40) }
fs.writeFileSync(path.join(ROOT, 'audit', 'links-audit.json'), JSON.stringify(report, null, 2) + '\n', 'utf-8')
console.log(`audit-links done: ${checkedLinks} internal links checked, ${broken.length} broken, ${machinePathLeaks} local-path leaks.`)
