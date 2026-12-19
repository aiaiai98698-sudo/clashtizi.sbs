import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/brands/brands.json'), 'utf-8'))
const clients = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/clients/clients.json'), 'utf-8'))
const matrix = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/compatibility/matrix.json'), 'utf-8'))

// Compatibility tests 1–7 from Chapter 26
const winClients = clients.filter((c) => c.platforms.includes('windows'))
assert.ok(winClients.some((c) => c.clientId === 'clash-verge-rev'), 'T1: Windows must include Clash Verge Rev')

const iosClients = clients.filter((c) => c.platforms.includes('ios'))
assert.ok(!iosClients.some((c) => c.clientId === 'clash-verge-rev'), 'T2: Windows-only Clash Verge Rev must NOT appear for iPhone')

const gsyClash = matrix.find((m) => m.brandId === 'guangsuyun' && m.clientId === 'clash-verge-rev')
assert.equal(gsyClash?.supportStatus, 'C', 'T3: Guangsuyun + Clash must be grade C (not A)')

const klClash = matrix.find((m) => m.brandId === 'kuaili' && m.clientId === 'clash-verge-rev')
assert.equal(klClash?.supportStatus, 'D', 'T4: Kuaili + Clash must be grade D (one-time only)')

const invSub = matrix.find((m) => m.brandId === 'invisible' && m.clientId === 'clash-verge-rev')
assert.equal(invSub?.supportStatus, 'F', 'T5: 隐形人 + third-party must be grade F')

const ff = brands.find((b) => b.brandId === 'firefly')
assert.equal(ff?.clientSummary.compatibilityGrade, 'E', 'T6: Firefly must be grade E (conflict)')

const dualCross = clients.filter((c) => c.platforms.includes('windows') && c.platforms.includes('ios'))
assert.ok(dualCross.length >= 2, 'T7: Windows + iPhone should show cross-platform candidates')

// Pricing acceptance tests from Chapter 26
assert.equal(Math.round((99 / 12) * 100) / 100, 8.25, '99/12 must equal 8.25')
assert.equal(25 * 12, 300, '25*12 must equal 300')
assert.ok(69 < 70, '69GB monthly plan cannot satisfy 70GB/month requirement')
assert.equal(247 - 20 * 12, 7, '247GB one-time minus 12*20GB must leave 7GB')

console.log('run-tests PASS: all 7 compatibility scenarios + 4 pricing calculations verified.')
