<script setup lang="ts">
import { ref, computed } from 'vue'
import { brands, GRADE_META, type CompatGrade } from '../data'

const minMonthlyGb = ref(70)
const maxFirstPay = ref(150)
const requireClash = ref(true)
const preferCycle = ref<'all' | 'monthly' | 'yearly' | 'one-time'>('all')

type MatchBucket = 'matched' | 'verify' | 'rejected' | 'unknown'

const evaluated = computed(() => {
  const rows: any[] = []
  for (const b of brands) {
    if (b.commercialStatus === 'historical_archive') continue
    const cs = b.clientSummary
    const plans = (b.plans || []).filter((p: any) => typeof p.priceCny === 'number')
    const samplePlans = preferCycle.value === 'all' ? plans : plans.filter((p: any) => p.billingCycle === preferCycle.value)
    const targetPlans = samplePlans.length ? samplePlans : plans

    for (const p of targetPlans) {
      let bucket: MatchBucket = 'matched'
      const reasons: string[] = []

      // 1. STRICT COMPATIBILITY FIRST
      if (requireClash.value) {
        if (cs.compatibilityGrade === 'F') {
          bucket = 'rejected'
          reasons.push('专属客户端且不提供订阅链接，不符合Clash需求')
        } else if (cs.compatibilityGrade === 'E') {
          bucket = 'verify'
          reasons.push('原始资料存在客户端描述冲突，无法直接判定符合')
        } else if (b.brandId === 'kuaili') {
          if (p.billingCycle === 'one-time') {
            bucket = 'verify'
            reasons.push('资料称一次性套餐支持Clash，但当前缺对应价格与细则')
          } else {
            bucket = 'rejected'
            reasons.push('快狸Clash仅限一次性订阅，该档位不可判定符合')
          }
        } else if (!cs.mentionsClashInClientField) {
          bucket = 'unknown'
          reasons.push('当前客户端字段未明确记载Clash支持，禁止判定为“明确符合”')
        } else {
          reasons.push('资料明确提及Clash（仍需核对具体OS与版本）')
        }
      }

      // 2. Price & Traffic
      if (p.priceCny > maxFirstPay.value) {
        bucket = 'rejected'
        reasons.push(`首次标价 ${p.priceCny}元 超过上限 ${maxFirstPay.value}元`)
      }
      if (p.trafficGb === null) {
        if (bucket === 'matched') bucket = 'unknown'
        reasons.push('原始记录缺失准确流量值')
      } else if (p.trafficScope === 'monthly' && p.trafficGb < minMonthlyGb.value) {
        bucket = 'rejected'
        reasons.push(`月额度 ${p.trafficGb}GB 低于需求 ${minMonthlyGb.value}GB/月`)
      } else if (p.trafficScope === 'total') {
        if (bucket === 'matched') bucket = 'verify'
        reasons.push(`一次性总额 ${p.trafficGb}GB（不按月重置），按月需换算覆盖期`)
      }

      rows.push({
        brandId: b.brandId,
        brandName: b.name,
        slug: b.slug,
        grade: cs.compatibilityGrade as CompatGrade,
        planName: p.planName,
        priceCny: p.priceCny,
        billingCycle: p.billingCycle,
        trafficText: p.trafficText || '缺失',
        trafficScope: p.trafficScope,
        bucket,
        reasons,
      })
    }
  }
  const order = { matched: 0, verify: 1, unknown: 2, rejected: 3 }
  return rows.sort((a, b) => order[a.bucket as MatchBucket] - order[b.bucket as MatchBucket] || a.priceCny - b.priceCny)
})

const counts = computed(() => ({
  matched: evaluated.value.filter((r) => r.bucket === 'matched').length,
  verify: evaluated.value.filter((r) => r.bucket === 'verify').length,
  unknown: evaluated.value.filter((r) => r.bucket === 'unknown').length,
  rejected: evaluated.value.filter((r) => r.bucket === 'rejected').length,
}))

const activeTab = ref<MatchBucket>('matched')
const shown = computed(() => {
  const list = evaluated.value.filter((r) => r.bucket === activeTab.value)
  return list.slice(0, 30)
})

const cycleLabel: Record<string, string> = {
  monthly: '月付',
  quarterly: '季付',
  'half-yearly': '半年付',
  yearly: '年付',
  'one-time': '一次性',
  unknown: '待核周期',
}
</script>

<template>
  <div class="ct-tool-box">
    <h3 style="margin-top:0;">兼容性优先套餐匹配器</h3>
    <p style="font-size:14px; color:var(--ct-muted); margin-top:-6px;">
      规则：先检查 Clash / 订阅权限条件，再校验首次付款与月流量。当勾选“必须支持 Clash”时，未明确记载兼容性的品牌不会被放入“符合条件”！
    </p>

    <div class="ct-form-grid">
      <div class="ct-field">
        <label for="pm-gb">最高月流量需求 (GB/月)</label>
        <input id="pm-gb" v-model.number="minMonthlyGb" type="number" min="5" max="3000" step="5" />
      </div>
      <div class="ct-field">
        <label for="pm-pay">首次付款上限 (元)</label>
        <input id="pm-pay" v-model.number="maxFirstPay" type="number" min="1" max="2000" step="10" />
      </div>
      <div class="ct-field">
        <label for="pm-cycle">付款周期偏好</label>
        <select id="pm-cycle" v-model="preferCycle">
          <option value="all">全部周期</option>
          <option value="monthly">月付</option>
          <option value="yearly">年付</option>
          <option value="one-time">一次性/永久包</option>
        </select>
      </div>
      <div class="ct-field" style="display:flex; align-items:flex-end;">
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer; height:42px; margin:0;">
          <input v-model="requireClash" type="checkbox" style="width:18px; height:18px;" />
          <span>必须明确记载支持 Clash</span>
        </label>
      </div>
    </div>

    <div class="ct-chip-group" style="margin-bottom:14px;">
      <button type="button" class="ct-chip" :class="{ 'is-active': activeTab === 'matched' }" @click="activeTab = 'matched'">
        符合已知条件 ({{ counts.matched }})
      </button>
      <button type="button" class="ct-chip" :class="{ 'is-active': activeTab === 'verify' }" @click="activeTab = 'verify'">
        需进一步核实 ({{ counts.verify }})
      </button>
      <button type="button" class="ct-chip" :class="{ 'is-active': activeTab === 'unknown' }" @click="activeTab = 'unknown'">
        资料不足无法判断 ({{ counts.unknown }})
      </button>
      <button type="button" class="ct-chip" :class="{ 'is-active': activeTab === 'rejected' }" @click="activeTab = 'rejected'">
        不符合条件 ({{ counts.rejected }})
      </button>
    </div>

    <div class="ct-table-wrap">
      <table class="ct-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐</th>
            <th>标价</th>
            <th>周期</th>
            <th>流量字段</th>
            <th>证据等级</th>
            <th>判定理由</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="!shown.length">
            <td colspan="7" style="text-align:center; padding:24px; color:var(--ct-muted);">当前分类下无匹配套餐记录，可切换标签或放宽条件查看。</td>
          </tr>
          <tr v-for="(r, idx) in shown" :key="`${r.brandId}-${r.planName}-${idx}`">
            <td><a :href="`/brands/${r.slug}/`" style="font-weight:600;">{{ r.brandName }}</a></td>
            <td>{{ r.planName }}</td>
            <td class="ct-num">{{ r.priceCny }} 元</td>
            <td>{{ cycleLabel[r.billingCycle] || r.billingCycle }}</td>
            <td class="ct-num">{{ r.trafficText }}</td>
            <td><span class="ct-badge" :class="GRADE_META[r.grade].cls">{{ r.grade }} · {{ GRADE_META[r.grade].short }}</span></td>
            <td style="font-size:12.5px; color:var(--ct-muted);">{{ r.reasons.join('；') }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
