import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const readJson = (r) => JSON.parse(fs.readFileSync(path.join(ROOT, r), 'utf-8'))

const brands = readJson('data/brands/brands.json')
const clients = readJson('data/clients/clients.json')
const plans = readJson('data/plans/raw-plans.json')
const keywords = readJson('data/keywords/keywords.json')
const faqs = readJson('data/keywords/brand-faqs.json')
const ai = readJson('data/ai/ai-tools.json')
const freeRes = readJson('data/resources/free-resources.json')
const drama = readJson('data/ai/short-drama.json')
const speedtests = readJson('data/evidence/speedtests.json')

const errors = []
const assert = (cond, msg) => { if (!cond) errors.push(msg) }

assert(brands.length === 34, `Expected 34 brands, got ${brands.length}`)
assert(brands.filter((b) => b.commercialOrder !== null).length === 15, 'Expected 15 commercial featured brands')
assert(new Set(brands.map((b) => b.brandId)).size === 34, 'Duplicate brandIds detected')
assert(plans.length === 231, `Expected 231 raw plans, got ${plans.length}`)
assert(keywords.length === 816, `Expected 816 brand keywords, got ${keywords.length}`)
assert(faqs.length === 204, `Expected 204 brand FAQs, got ${faqs.length}`)
assert(clients.length === 28, `Expected 28 clients, got ${clients.length}`)
assert(ai.length === 45, `Expected 45 AI tools, got ${ai.length}`)
assert(freeRes.length === 48, `Expected 48 free resources, got ${freeRes.length}`)
assert(drama.toolCount === 40, `Expected 40 short drama tools, got ${drama.toolCount}`)
assert(drama.topicFaqCount === 20, `Expected 20 short drama topic FAQs, got ${drama.topicFaqCount}`)

// Verify exact Guangsuyun affiliate URL verbatim
const gsy = brands.find((b) => b.brandId === 'guangsuyun')
assert(gsy && gsy.officialEntry === 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y', 'Guangsuyun affiliate URL altered!')

// Verify Clash field coverage honesty
const clashBrands = brands.filter((b) => b.clientSummary.mentionsClashInClientField).map((b) => b.name)
assert(clashBrands.length === 3 && clashBrands.includes('光速云') && clashBrands.includes('快狸') && clashBrands.includes('小明 Cloud'), `Unexpected Clash brands: ${clashBrands}`)

// Verify Kuaili grade D and native-only grade F and Firefly/Wuyou grade E
assert(brands.find((b) => b.brandId === 'kuaili')?.clientSummary.compatibilityGrade === 'D', 'Kuaili must be grade D')
assert(brands.find((b) => b.brandId === 'invisible')?.clientSummary.compatibilityGrade === 'F', '隐形人 must be grade F')
assert(brands.find((b) => b.brandId === 'firefly')?.clientSummary.compatibilityGrade === 'E', 'Firefly must be grade E')
assert(brands.find((b) => b.brandId === 'worryfree')?.clientSummary.compatibilityGrade === 'E', '无忧链接 must be grade E')

// Check speedtest image files exist
for (const r of speedtests.records) {
  const fp = path.join(ROOT, 'docs', 'public', r.publicImage.replace(/^\//, ''))
  assert(fs.existsSync(fp), `Missing WebP evidence file: ${r.publicImage}`)
}

if (errors.length) {
  console.error('DATA VALIDATION FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'))
  process.exit(1)
}
console.log('validate-data PASS: 34 brands, 231 plans, 816 keywords, 204 FAQs, 28 clients, 45 AI, 48 resources, 40 drama tools, 24 WebP evidence files.')
