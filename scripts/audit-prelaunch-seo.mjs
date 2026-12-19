import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const TOP_DIST = path.join(ROOT, 'dist')
const SITE = 'https://clashtizi.sbs'
const INDEXABLE = process.env.INDEXABLE !== 'false'
const GSY_AFF = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y'

function walkHtml(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name)
    if (e.isDirectory() && e.name !== 'pagefind' && e.name !== 'assets') walkHtml(fp, acc)
    else if (e.name.endsWith('.html')) acc.push(fp)
  }
  return acc
}

const errors = []
const warnings = []
const urlResults = []

if (!fs.existsSync(DIST)) {
  console.error('FATAL: docs/.vitepress/dist missing')
  process.exit(1)
}

const htmlFiles = walkHtml(DIST)
const seenTitles = new Map()
const seenDescs = new Map()
const seenCanonicals = new Map()
let jsonLdCount = 0
let gsyAffOk = 0

// 1. Validate robots.txt, sitemap.xml, rss.xml, Pagefind, deploy headers
const robotsTxt = fs.existsSync(path.join(DIST, 'robots.txt')) ? fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf-8') : ''
if (INDEXABLE) {
  if (!robotsTxt.includes('Allow: /') || !robotsTxt.includes(`Sitemap: ${SITE}/sitemap.xml`)) {
    errors.push('robots.txt missing Allow: / or Sitemap declaration in production mode')
  }
} else if (!robotsTxt.includes('Disallow: /')) {
  errors.push('robots.txt expected Disallow: / in INDEXABLE=false staging mode')
}

const sitemapXml = fs.existsSync(path.join(DIST, 'sitemap.xml')) ? fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf-8') : ''
const sitemapLocs = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1])
if (INDEXABLE && sitemapLocs.length === 0) errors.push('sitemap.xml has 0 URLs in production mode')
if (new Set(sitemapLocs).size !== sitemapLocs.length) errors.push('sitemap.xml contains duplicate URLs')
if (sitemapLocs.some((u) => !u.startsWith(SITE + '/'))) errors.push('sitemap.xml contains non-canonical host URL')
if (sitemapLocs.some((u) => u.endsWith('/404.html') || u.includes('/search/'))) errors.push('sitemap.xml includes 404 or /search/')

const rssExists = fs.existsSync(path.join(DIST, 'rss.xml'))
if (!rssExists) errors.push('rss.xml missing')

const pfExists = fs.existsSync(path.join(DIST, 'pagefind', 'pagefind.js'))
if (!pfExists) errors.push('pagefind/pagefind.js missing')

if (!fs.existsSync(path.join(DIST, '_headers'))) errors.push('docs/.vitepress/dist/_headers missing')
if (!fs.existsSync(path.join(TOP_DIST, '.htaccess'))) errors.push('dist/.htaccess missing')
const headersTxt = fs.existsSync(path.join(DIST, '_headers')) ? fs.readFileSync(path.join(DIST, '_headers'), 'utf-8') : ''
if (INDEXABLE && /x-robots-tag:\s*noindex/i.test(headersTxt)) {
  errors.push('_headers contains X-Robots-Tag: noindex in production mode')
}

// 2. Validate every HTML page
for (const fp of htmlFiles) {
  const rel = path.relative(DIST, fp).replace(/\\/g, '/')
  const locPath = rel === '404.html' ? '/404.html' : (rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, ''))
  const expectedUrl = SITE + locPath
  const raw = fs.readFileSync(fp, 'utf-8')
  const noScript = raw.replace(/<script[\s\S]*?<\/script>/gi, '')
  const pageErrors = []

  const title = noScript.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() || ''
  const desc = noScript.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim() || ''
  const robots = noScript.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1]?.trim() || ''
  const cans = Array.from(noScript.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/gi)).map((m) => m[1])
  const h1Count = (noScript.match(/<h1[\s>]/gi) || []).length

  if (!title) pageErrors.push('missing title')
  if (!desc) pageErrors.push('missing description')
  if (h1Count !== 1) pageErrors.push(`expected 1 h1 got ${h1Count}`)

  if (rel === '404.html') {
    if (!robots.includes('noindex')) pageErrors.push('404.html must emit noindex')
  } else {
    if (INDEXABLE && robots !== 'index, follow') pageErrors.push(`expected index, follow got "${robots}"`)
    if (!INDEXABLE && !robots.includes('noindex')) pageErrors.push(`staging expected noindex got "${robots}"`)
    if (cans.length !== 1 || cans[0] !== expectedUrl) pageErrors.push(`bad canonical: ${JSON.stringify(cans)}`)
    if (seenTitles.has(title)) pageErrors.push(`duplicate title with ${seenTitles.get(title)}`)
    seenTitles.set(title, rel)
    if (seenDescs.has(desc)) pageErrors.push(`duplicate desc with ${seenDescs.get(desc)}`)
    seenDescs.set(desc, rel)
    if (cans[0]) {
      if (seenCanonicals.has(cans[0])) pageErrors.push(`duplicate canonical with ${seenCanonicals.get(cans[0])}`)
      seenCanonicals.set(cans[0], rel)
    }
  }

  // Secrets / local path / placeholder token checks
  if (/\/Users\/|\/home\//.test(raw)) pageErrors.push('machine-local path leak')
  if (/(placeholder-token|YOUR_VERIFICATION_CODE|REPLACE_ME)/i.test(noScript)) pageErrors.push('placeholder verification token found')
  if (/\*\*/.test(noScript)) pageErrors.push('unparsed ** found')

  // Affiliate link check
  for (const m of noScript.matchAll(/<a\b[^>]*gsyvipaff\.com[^>]*>/gi)) {
    const tag = m[0]
    if (!tag.includes(GSY_AFF) || !/sponsored/i.test(tag) || !/nofollow/i.test(tag) || !/noopener/i.test(tag)) {
      pageErrors.push(`affiliate link attr/url issue: ${tag}`)
    } else {
      gsyAffOk++
    }
  }

  // JSON-LD parse check
  for (const m of raw.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); jsonLdCount++ } catch { pageErrors.push('invalid JSON-LD') }
  }

  if (pageErrors.length) {
    errors.push(`${rel}: ${pageErrors.join('; ')}`)
  }
  urlResults.push({
    path: locPath,
    expectedUrl,
    robots,
    canonical: cans[0] || '',
    inSitemap: sitemapLocs.includes(expectedUrl),
    status: pageErrors.length ? 'FAIL' : 'PASS',
    issues: pageErrors,
  })
}

const report = {
  checkedAt: '2026-12-19',
  site: SITE,
  indexableMode: INDEXABLE,
  totalHtmlPages: htmlFiles.length,
  sitemapUrlCount: sitemapLocs.length,
  jsonLdCount,
  gsyAffOk,
  rssExists,
  pagefindExists: pfExists,
  errorsCount: errors.length,
  warningsCount: warnings.length,
  errors,
  warnings,
  urls: urlResults,
}

fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true })
fs.writeFileSync(path.join(ROOT, 'reports', 'prelaunch-seo-validation.json'), JSON.stringify(report, null, 2) + '\n', 'utf-8')

if (errors.length) {
  console.error(`audit-prelaunch-seo FAILED (${errors.length} error(s)):\n` + errors.slice(0, 20).map((e) => ' - ' + e).join('\n'))
  process.exit(1)
}
console.log(`audit-prelaunch-seo PASS: ${htmlFiles.length} pages, ${sitemapLocs.length} sitemap URLs, ${jsonLdCount} JSON-LD blocks, ${gsyAffOk} affiliate links OK, INDEXABLE=${INDEXABLE}.`)
