<script setup lang="ts">
import { ref, computed } from 'vue'
import { brands, clients, compatMatrix, GRADE_META, type CompatGrade } from '../data'

const platform = ref('windows')
const clientId = ref('clash-verge-rev')
const brandId = ref('guangsuyun')
const planCycle = ref('monthly')

const platformOptions = [
  { id: 'windows', label: 'Windows' },
  { id: 'macos', label: 'macOS' },
  { id: 'android', label: 'Android' },
  { id: 'ios', label: 'iPhone / iPad' },
  { id: 'linux', label: 'Linux' },
  { id: 'router', label: '路由器 (OpenWrt)' },
]

const selectedClient = computed(() => clients.find((c) => c.clientId === clientId.value))
const selectedBrand = computed(() => brands.find((b) => b.brandId === brandId.value))

const platformFit = computed(() => {
  if (!selectedClient.value) return { ok: false, text: '未选择客户端' }
  const ok = selectedClient.value.platforms.includes(platform.value)
  return ok
    ? { ok: true, text: `资料显示 ${selectedClient.value.name} 收录了 ${platform.value} 平台支持记录，安装前仍需核对系统版本与 CPU 架构。` }
    : { ok: false, text: `未找到 ${selectedClient.value.name} 支持 ${platform.value} 的资料记录，不能判定兼容，请更换适用该平台的客户端。` }
})

const matrixRow = computed(() =>
  compatMatrix.find((m) => m.brandId === brandId.value && m.clientId === clientId.value)
)

const resultGrade = computed<CompatGrade>(() => {
  if (!platformFit.value.ok) return 'F'
  if (brandId.value === 'kuaili' && ['clash-verge-rev', 'flclash', 'clash-mi', 'openclash', 'shadowrocket'].includes(clientId.value)) {
    return planCycle.value === 'one-time' ? 'D' : 'F'
  }
  if (matrixRow.value) return matrixRow.value.supportStatus as CompatGrade
  return (selectedBrand.value?.clientSummary?.compatibilityGrade || 'G') as CompatGrade
})

const gradeInfo = computed(() => GRADE_META[resultGrade.value])

const dynamicReason = computed(() => {
  if (!platformFit.value.ok) return platformFit.value.text
  if (brandId.value === 'kuaili' && ['clash-verge-rev', 'flclash', 'clash-mi', 'openclash', 'shadowrocket'].includes(clientId.value)) {
    if (planCycle.value === 'one-time') {
      return '快狸原资料限定 Clash/Shadowrocket 仅支持一次性订阅。当前清单缺少对应一次性价格表与额度细则，需购买前核实。'
    }
    return '不能判定支持：原资料明确限定快狸的 Clash/Shadowrocket 仅适用于一次性订阅，普通月付/年付档不能直接认定支持。'
  }
  if (matrixRow.value) return matrixRow.value.reason
  return selectedBrand.value?.clientSummary?.note || '当前资料不足以判定兼容性，请保持待核实状态。'
})
</script>

<template>
  <div class="ct-tool-box">
    <h3 style="margin-top:0;">订阅兼容性检查器（无需输入订阅链接）</h3>
    <p style="font-size:14px; color:var(--ct-muted); margin-top:-6px;">
      所有判定严格依据本地结构化资料库与 A–G 证据等级计算，不会将未知状态冒充为“测试通过”。
    </p>

    <div class="ct-form-grid">
      <div class="ct-field">
        <label for="cc-plat">1. 操作系统 / 设备</label>
        <select id="cc-plat" v-model="platform">
          <option v-for="p in platformOptions" :key="p.id" :value="p.id">{{ p.label }}</option>
        </select>
      </div>

      <div class="ct-field">
        <label for="cc-client">2. 目标客户端</label>
        <select id="cc-client" v-model="clientId">
          <option v-for="c in clients" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
        </select>
      </div>

      <div class="ct-field">
        <label for="cc-brand">3. 机场品牌</label>
        <select id="cc-brand" v-model="brandId">
          <option v-for="b in brands" :key="b.brandId" :value="b.brandId">{{ b.name }}{{ b.commercialStatus === 'historical_archive' ? '（历史档案）' : '' }}</option>
        </select>
      </div>

      <div class="ct-field">
        <label for="cc-cycle">4. 打算购买的套餐类型</label>
        <select id="cc-cycle" v-model="planCycle">
          <option value="monthly">月付 / 季付</option>
          <option value="yearly">年付</option>
          <option value="one-time">一次性 / 永久包</option>
        </select>
      </div>
    </div>

    <div class="ct-result-box">
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:10px;">
        <span class="ct-badge" :class="gradeInfo.cls" style="font-size:13.5px; padding:5px 12px;">
          {{ gradeInfo.icon }} 判定等级 {{ resultGrade }}：{{ gradeInfo.label }}
        </span>
        <span v-if="!platformFit.ok" class="ct-badge ct-badge-err">平台不匹配</span>
        <span v-else class="ct-badge ct-badge-ok">平台记录匹配</span>
      </div>
      <p style="margin:0 0 12px; font-size:15px; color:var(--ct-ink); line-height:1.65;">{{ dynamicReason }}</p>

      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:12px; font-size:13.5px; margin-top:12px;">
        <div style="background:#FFF; padding:12px; border-radius:9px; border:1px solid var(--ct-border);">
          <strong style="display:block; color:var(--ct-ink); margin-bottom:4px;">软件与内核条件</strong>
          <div>支持平台：{{ selectedClient?.platformsRaw }}</div>
          <div>内核资料：{{ selectedClient?.cores?.length ? selectedClient.cores.join(' / ') : '需查官方仓库' }}</div>
          <div>授权提醒：{{ selectedClient?.licenseType === 'paid_store_check' ? '商店付费软件，与机场订阅分开计费' : '开源或免费软件，核对官方发布页' }}</div>
        </div>
        <div style="background:#FFF; padding:12px; border-radius:9px; border:1px solid var(--ct-border);">
          <strong style="display:block; color:var(--ct-ink); margin-bottom:4px;">品牌原始资料摘要</strong>
          <div>客户端字段：{{ selectedBrand?.clientSummary?.rawText || '未明确记载' }}</div>
          <div>协议记载：{{ selectedBrand?.protocols?.length ? selectedBrand.protocols.join(' / ') : '未给出' }}</div>
          <div>设备限制：{{ selectedBrand?.deviceLimit || '待核实' }}</div>
        </div>
      </div>

      <div style="margin-top:14px; display:flex; flex-wrap:wrap; gap:10px;">
        <a v-if="selectedBrand" :href="`/brands/${selectedBrand.slug}/`" class="ct-btn ct-btn-primary ct-btn-sm">查看 {{ selectedBrand.name }} 完整档案</a>
        <a v-if="selectedClient" :href="`/clients/${selectedClient.clientId}/`" class="ct-btn ct-btn-secondary ct-btn-sm">查看 {{ selectedClient.name }} 指南</a>
        <a href="/tools/prepurchase-checklist/" class="ct-btn ct-btn-secondary ct-btn-sm">生成购买前核对清单</a>
      </div>
    </div>
  </div>
</template>
