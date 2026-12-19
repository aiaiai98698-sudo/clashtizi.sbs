import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')

export const PILLAR_KEYS = [
  'devices/index.html',
  'devices/windows/index.html',
  'devices/macos/index.html',
  'devices/android/index.html',
  'devices/ios/index.html',
  'devices/linux/index.html',
  'devices/router/index.html',
  'devices/multiple-devices/index.html',
  'clients/index.html',
  'clients/clash-verge-rev/index.html',
  'clients/flclash/index.html',
  'clients/clash-mi/index.html',
  'clients/v2rayn/index.html',
  'clients/v2rayng/index.html',
  'clients/shadowrocket/index.html',
  'clients/openclash/index.html',
  'brands/index.html',
  'brands/guangsuyun/index.html',
  'compatibility/index.html',
  'pricing/index.html',
  'research/index.html',
  'research/performance/index.html',
  'diagnostics/index.html',
  'diagnostics/subscription-failed/index.html',
  'diagnostics/timeout/index.html',
  'guides/index.html',
  'network/index.html',
  'risk/index.html',
  'tools/index.html',
  'tools/compatibility-check/index.html',
  'tools/client-selector/index.html',
  'tools/brand-compare/index.html',
  'tools/plan-matcher/index.html',
  'tools/traffic-calculator/index.html',
  'ai/index.html',
  'ai/short-drama/index.html',
  'resources/index.html',
]

function countVisibleChars(html) {
  const art = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1] || html
  const stripped = art
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, '')
  const cjk = (stripped.match(/[\u4e00-\u9fff]/g) || []).length
  return { totalChars: stripped.length, cjkChars: cjk }
}

const rows = PILLAR_KEYS.map((rel) => {
  const fp = path.join(DIST, rel)
  if (!fs.existsSync(fp)) return { page: rel, exists: false, totalChars: 0, cjkChars: 0, hasFaqJsonLd: false }
  const html = fs.readFileSync(fp, 'utf-8')
  const stats = countVisibleChars(html)
  const hasFaqJsonLd = /"@type"\s*:\s*"FAQPage"/.test(html)
  return { page: rel, exists: true, ...stats, hasFaqJsonLd }
})

fs.mkdirSync(path.join(ROOT, 'audit'), { recursive: true })
fs.writeFileSync(path.join(ROOT, 'audit', 'pillars-audit.json'), JSON.stringify(rows, null, 2) + '\n', 'utf-8')

const targetMet = rows.filter((r) => r.totalChars >= 7500).length
const totalSum = rows.reduce((s, r) => s + r.totalChars, 0)
console.log(`audit-pillars: ${rows.length} pages, >=7,500 chars: ${targetMet}/${rows.length}, total visible chars: ${totalSum.toLocaleString()}`)
for (const r of rows) {
  const flag = r.totalChars >= 7500 ? 'OK' : 'LOW'
  console.log(`  [${flag}] ${r.page.padEnd(42)} total=${String(r.totalChars).padStart(6)} cjk=${String(r.cjkChars).padStart(6)} faqSchema=${r.hasFaqJsonLd}`)
}
