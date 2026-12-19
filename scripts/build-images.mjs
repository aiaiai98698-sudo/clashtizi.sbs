import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, idx, arr) => {
    if (cur.startsWith('--') && arr[idx + 1]) acc.push([cur.slice(2), arr[idx + 1]])
    return acc
  }, [])
)

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pubImg = path.join(root, 'docs', 'public', 'images')
fs.mkdirSync(path.join(pubImg, 'speedtests'), { recursive: true })
fs.mkdirSync(path.join(pubImg, 'evidence'), { recursive: true })

// 1. Hero + editorial + OG cover
if (args.hero && fs.existsSync(args.hero)) {
  await sharp(args.hero).resize({ width: 1200 }).webp({ quality: 86 }).toFile(path.join(pubImg, 'hero-devices.webp'))
  await sharp(args.hero).resize(1200, 630, { fit: 'cover', position: 'center' }).webp({ quality: 84 }).toFile(path.join(pubImg, 'og-cover.webp'))
  console.log('Generated hero-devices.webp & og-cover.webp')
}
if (args.editorial && fs.existsSync(args.editorial)) {
  await sharp(args.editorial).resize({ width: 1000 }).webp({ quality: 85 }).toFile(path.join(pubImg, 'editorial-layers.webp'))
  console.log('Generated editorial-layers.webp')
}

// 2. Speedtest & unlock evidence packs mapped strictly from data/evidence/speedtests.json
const stPath = path.join(root, 'data', 'evidence', 'speedtests.json')
const stData = JSON.parse(fs.readFileSync(stPath, 'utf-8'))

let converted = 0
for (const rec of stData.records) {
  const srcDir = rec.pack === 'IMG-PACK-GSY' ? args.gsyDir : args.speedtestDir
  if (!srcDir) continue
  const srcFile = path.join(srcDir, rec.originalFilename)
  if (!fs.existsSync(srcFile)) {
    console.warn('MISSING:', rec.originalFilename)
    continue
  }
  const destFile = path.join(root, 'docs', 'public', rec.publicImage.replace(/^\//, ''))
  fs.mkdirSync(path.dirname(destFile), { recursive: true })
  const meta = await sharp(srcFile).metadata()
  await sharp(srcFile)
    .resize({ width: Math.min(meta.width || 1122, 1122), withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(destFile)
  rec.width = Math.min(meta.width || 1122, 1122)
  rec.height = Math.round(((meta.height || 1402) * rec.width) / (meta.width || 1122))
  converted++
}
fs.writeFileSync(stPath, JSON.stringify(stData, null, 2) + '\n', 'utf-8')
console.log(`Converted ${converted} evidence images to WebP and updated dimensions in data/evidence/speedtests.json`)
