import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const SITE = 'https://clashtizi.sbs'
const INDEXABLE = process.env.INDEXABLE !== 'false'
const TODAY = '2026-12-19'

function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets') continue
      walkHtml(full, acc)
    } else if (entry.name.endsWith('.html')) {
      acc.push(full)
    }
  }
  return acc
}

function xmlEscape(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

if (!fs.existsSync(DIST)) {
  console.error('dist directory not found!')
  process.exit(1)
}

// 1. Update robots.txt respecting INDEXABLE env toggle
const robotsTxt = INDEXABLE
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`
fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf-8')

// 2. Ensure Apache .htaccess exists in dist (VitePress skips dotfiles in public sometimes)
const htSrc = path.join(ROOT, 'docs', 'public', '.htaccess')
if (fs.existsSync(htSrc)) {
  fs.copyFileSync(htSrc, path.join(DIST, '.htaccess'))
}

// 2b. Ensure static 404.html contains readable fallback <h1> for non-JS crawlers
const notFoundPath = path.join(DIST, '404.html')
if (fs.existsSync(notFoundPath)) {
  let nfHtml = fs.readFileSync(notFoundPath, 'utf-8')
  if (!/<h1[\s>]/i.test(nfHtml)) {
    nfHtml = nfHtml.replace(
      '<div id="app"></div>',
      '<div id="app"><main style="max-width:720px;margin:80px auto;padding:24px;text-align:center;font-family:sans-serif"><h1>页面未找到（404）</h1><p>你要访问的地址不存在或已迁移。</p><p><a href="/">返回首页</a> · <a href="/tools/compatibility-check/">兼容性检查器</a> · <a href="/sitemap/">HTML网站地图</a></p></main></div>'
    )
    fs.writeFileSync(notFoundPath, nfHtml, 'utf-8')
  }
}

// 3. Generate sitemap.xml (excluding 404.html, /search/, and noindex pages) + rss.xml
const htmlFiles = walkHtml(DIST)
const urls = []
const rssItems = []

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/')
  if (rel === '404.html' || rel.startsWith('search/')) continue
  const html = fs.readFileSync(file, 'utf-8')
  if (html.includes('content="noindex')) continue
  const locPath = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '')
  // Read authentic updatedAt from matching source docs/*.md frontmatter when present
  const mdCand = rel === 'index.html'
    ? path.join(ROOT, 'docs', 'index.md')
    : path.join(ROOT, 'docs', rel.replace(/\.html$/, '.md'))
  let lastmod = TODAY
  if (fs.existsSync(mdCand)) {
    const mdRaw = fs.readFileSync(mdCand, 'utf-8')
    const um = mdRaw.match(/^updatedAt:\s*"?(\d{4}-\d{2}-\d{2})/m)
    if (um) lastmod = um[1]
    else lastmod = fs.statSync(mdCand).mtime.toISOString().slice(0, 10)
  } else {
    const stat = fs.statSync(file)
    if (stat.mtime) lastmod = stat.mtime.toISOString().slice(0, 10)
  }
  urls.push({ loc: SITE + locPath, lastmod })

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  if (locPath === '/' || locPath.startsWith('/brands/guangsuyun') || locPath.startsWith('/compatibility/') || locPath.startsWith('/research/')) {
    rssItems.push({
      title: titleMatch ? titleMatch[1] : locPath,
      link: SITE + locPath,
      description: descMatch ? descMatch[1] : '',
      pubDate: new Date().toUTCString(),
    })
  }
}

urls.sort((a, b) => a.loc.localeCompare(b.loc))

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${xmlEscape(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), INDEXABLE ? sitemapXml : '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n', 'utf-8')

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>clash梯子（clashtizi.sbs）</title>
  <link>${SITE}/</link>
  <description>Clash客户端、设备适配、订阅兼容性与机场品牌研究平台</description>
  <language>zh-CN</language>
${rssItems.map((i) => `  <item><title>${xmlEscape(i.title)}</title><link>${xmlEscape(i.link)}</link><description>${xmlEscape(i.description)}</description><pubDate>${i.pubDate}</pubDate></item>`).join('\n')}
</channel></rss>
`
fs.writeFileSync(path.join(DIST, 'rss.xml'), rssXml, 'utf-8')

// 4. Run Pagefind Chinese full-text search indexer
const pfBin = path.join(ROOT, 'node_modules', '.bin', 'pagefind')
if (fs.existsSync(pfBin)) {
  execFileSync(pfBin, ['--site', DIST, '--output-subdir', 'pagefind', '--exclude-selectors', 'nav,footer,.ct-breadcrumb,.ct-toc,.ct-disclosure'], {
    stdio: 'inherit',
  })
} else {
  console.warn('pagefind binary not found; skipping search index')
}

// 5. Mirror static output to top-level /dist for Apache deployment convenience
const TOP_DIST = path.join(ROOT, 'dist')
fs.rmSync(TOP_DIST, { recursive: true, force: true })
fs.cpSync(DIST, TOP_DIST, { recursive: true })

console.log(`postbuild complete: ${urls.length} sitemap URLs, INDEXABLE=${INDEXABLE}, dist/ mirrored for Apache.`)
