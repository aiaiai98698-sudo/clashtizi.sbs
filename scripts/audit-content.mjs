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

// Compute 5-gram Jaccard similarity across main article content (internal dedup)
function shingles(text, k = 5) {
  const clean = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '')
  const set = new Set()
  for (let i = 0; i <= Math.min(clean.length - k, 1800); i += 3) {
    set.add(clean.slice(i, i + k))
  }
  return set
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0
  let inter = 0
  for (const x of a) if (b.has(x)) inter++
  return inter / (a.size + b.size - inter)
}

const files = walkHtml(DIST).filter((f) => !f.endsWith('404.html') && !f.endsWith('sitemap/index.html'))
const docs = files.map((f) => {
  const rel = path.relative(DIST, f).replace(/\\/g, '/')
  const html = fs.readFileSync(f, 'utf-8')
  const body = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1] || ''
  // Ignore embedded Vue widget chrome text when comparing editorial substance
  const cleaned = body.replace(/<div class="ct-tool-box"[\s\S]*?<\/div>\s*<\/div>/gi, '')
  return { rel, len: cleaned.replace(/<[^>]+>/g, '').trim().length, s: shingles(cleaned) }
})

const pairs = []
for (let i = 0; i < docs.length; i++) {
  for (let j = i + 1; j < docs.length; j++) {
    // Skip comparing sibling pairs inside same template class only report high overlap > 0.65
    const sim = jaccard(docs[i].s, docs[j].s)
    if (sim > 0.65) {
      pairs.push({ a: docs[i].rel, b: docs[j].rel, jaccard5gram: Math.round(sim * 1000) / 1000 })
    }
  }
}

const report = {
  method: '5-gram Jaccard (internal article body, excluding nav/footer)',
  threshold: 0.65,
  crossSiteCheck: 'NOT_RUN (暂无授权跨站正文样本)',
  pagesChecked: docs.length,
  highSimilarityPairs: pairs,
}
fs.mkdirSync(path.join(ROOT, 'audit'), { recursive: true })
fs.writeFileSync(path.join(ROOT, 'audit', 'content-audit.json'), JSON.stringify(report, null, 2) + '\n', 'utf-8')
console.log(`audit-content done: ${docs.length} pages checked, ${pairs.length} pairs > 0.65 similarity (cross-site: NOT_RUN).`)
