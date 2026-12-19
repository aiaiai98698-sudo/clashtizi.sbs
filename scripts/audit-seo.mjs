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
const titles = new Map()
const descs = new Map()
const issues = []
let jsonLdCount = 0

for (const f of files) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/')
  const html = fs.readFileSync(f, 'utf-8')
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim() || ''
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim() || ''
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length
  const hasCanonical = /<link\s+rel="canonical"\s+href="https:\/\/clashtizi\.sbs\//i.test(html)

  if (!title) issues.push(`${rel}: missing <title>`)
  if (!desc) issues.push(`${rel}: missing meta description`)
  if (h1Count !== 1) issues.push(`${rel}: expected 1 <h1>, found ${h1Count}`)
  if (rel !== '404.html' && !hasCanonical) issues.push(`${rel}: missing canonical`)
  if (/\*\*/.test(html.replace(/<script[\s\S]*?<\/script>/gi, ''))) issues.push(`${rel}: unparsed ** found in HTML`)

  // Duplicate h2 check
  const h2s = Array.from(html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)).map((m) => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean)
  const seenH2 = new Set()
  for (const h of h2s) {
    if (seenH2.has(h)) issues.push(`${rel}: duplicate <h2> "${h}"`)
    seenH2.add(h)
  }

  // Validate JSON-LD parseable
  for (const m of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); jsonLdCount++ } catch (err) { issues.push(`${rel}: invalid JSON-LD (${err.message})`) }
  }

  if (rel !== '404.html') {
    if (titles.has(title)) issues.push(`${rel}: duplicate title with ${titles.get(title)}`)
    titles.set(title, rel)
    if (descs.has(desc)) issues.push(`${rel}: duplicate description with ${descs.get(desc)}`)
    descs.set(desc, rel)
  }
}

const report = { auditedPages: files.length, jsonLdBlocks: jsonLdCount, issuesCount: issues.length, issues }
fs.mkdirSync(path.join(ROOT, 'audit'), { recursive: true })
fs.writeFileSync(path.join(ROOT, 'audit', 'seo-audit.json'), JSON.stringify(report, null, 2) + '\n', 'utf-8')

if (issues.length) {
  console.warn(`audit-seo found ${issues.length} issue(s):\n` + issues.slice(0, 20).map((i) => ' - ' + i).join('\n'))
} else {
  console.log(`audit-seo PASS: ${files.length} pages, ${jsonLdCount} valid JSON-LD blocks, 0 issues.`)
}
