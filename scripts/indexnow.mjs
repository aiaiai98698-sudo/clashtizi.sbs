import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dryRun = process.argv.includes('--dry-run')
const key = process.env.INDEXNOW_KEY || ''
const sitemapPath = path.join(ROOT, 'docs', '.vitepress', 'dist', 'sitemap.xml')

if (!fs.existsSync(sitemapPath)) {
  console.error('sitemap.xml missing — run npm run build first.')
  process.exit(1)
}
const xml = fs.readFileSync(sitemapPath, 'utf-8')
const urlList = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1])

if (dryRun || !key) {
  console.log(`[IndexNow ${dryRun ? 'DRY-RUN' : 'NO_KEY'}] Ready to submit ${urlList.length} URLs for clashtizi.sbs`)
  console.log('Sample:', urlList.slice(0, 5))
  process.exit(0)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    host: 'clashtizi.sbs',
    key,
    keyLocation: `https://clashtizi.sbs/${key}.txt`,
    urlList,
  }),
})
console.log('IndexNow status:', res.status)
