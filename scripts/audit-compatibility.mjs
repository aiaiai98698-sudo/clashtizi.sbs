import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const matrix = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/compatibility/matrix.json'), 'utf-8'))
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/brands/brands.json'), 'utf-8'))

const dist = {}
for (const m of matrix) dist[m.supportStatus] = (dist[m.supportStatus] || 0) + 1

const report = {
  totalBrands: brands.length,
  totalMatrixRelations: matrix.length,
  gradeDistribution: dist,
  fakeTestedCount: matrix.filter((m) => m.supportStatus === 'A' && !m.testedAt).length,
  conflictBrands: brands.filter((b) => b.clientSummary.compatibilityGrade === 'E').map((b) => b.name),
  nativeOnlyBrands: brands.filter((b) => b.clientSummary.compatibilityGrade === 'F').map((b) => b.name),
}
fs.writeFileSync(path.join(ROOT, 'audit', 'compatibility-audit.json'), JSON.stringify(report, null, 2) + '\n', 'utf-8')
console.log('audit-compatibility PASS:', JSON.stringify(report))
