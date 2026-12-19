<script setup lang="ts">
import { ref, computed } from 'vue'
import { brands, GRADE_META, type CompatGrade } from '../data'

const filter = ref<'all' | 'featured' | 'clash' | 'native' | 'conflict' | 'historical'>('all')
const kw = ref('')

const rows = computed(() => {
  return brands.filter((b) => {
    if (filter.value === 'featured' && b.commercialOrder === null) return false
    if (filter.value === 'clash' && !b.clientSummary.mentionsClashInClientField) return false
    if (filter.value === 'native' && b.clientSummary.subscriptionStatus !== 'native_only') return false
    if (filter.value === 'conflict' && b.clientSummary.subscriptionStatus !== 'conflict') return false
    if (filter.value === 'historical' && b.commercialStatus !== 'historical_archive') return false
    if (kw.value.trim()) {
      const q = kw.value.trim().toLowerCase()
      return b.name.toLowerCase().includes(q) || (b.clientSummary.rawText || '').toLowerCase().includes(q)
    }
    return true
  })
})
</script>

<template>
  <div style="margin:18px 0;">
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px;">
      <div class="ct-chip-group">
        <button type="button" class="ct-chip" :class="{ 'is-active': filter === 'all' }" @click="filter = 'all'">全部 ({{ brands.length }})</button>
        <button type="button" class="ct-chip" :class="{ 'is-active': filter === 'featured' }" @click="filter = 'featured'">商业展示 15</button>
        <button type="button" class="ct-chip" :class="{ 'is-active': filter === 'clash' }" @click="filter = 'clash'">提及Clash (3)</button>
        <button type="button" class="ct-chip" :class="{ 'is-active': filter === 'native' }" @click="filter = 'native'">仅专属无订阅 (5)</button>
        <button type="button" class="ct-chip" :class="{ 'is-active': filter === 'conflict' }" @click="filter = 'conflict'">冲突 (2)</button>
        <button type="button" class="ct-chip" :class="{ 'is-active': filter === 'historical' }" @click="filter = 'historical'">历史档案 (4)</button>
      </div>
      <input
        v-model="kw"
        type="search"
        placeholder="按品牌名或客户端条件筛选…"
        style="height:38px; padding:0 12px; border:1px solid var(--ct-border-strong); border-radius:9px; min-width:220px;"
      />
    </div>

    <div class="ct-table-wrap">
      <table class="ct-table">
        <thead>
          <tr>
            <th style="white-space:nowrap;">品牌</th>
            <th style="white-space:nowrap;">展示序 / 状态</th>
            <th style="white-space:nowrap;">兼容等级</th>
            <th style="white-space:nowrap;">原始套餐数</th>
            <th style="min-width:220px;">客户端字段原文</th>
            <th style="white-space:nowrap;">协议记载</th>
            <th style="white-space:nowrap;">档案</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in rows" :key="b.brandId">
            <td style="white-space:nowrap;"><strong>{{ b.name }}</strong></td>
            <td style="white-space:nowrap;">
              <span v-if="b.commercialOrder" class="ct-badge ct-badge-ok">展示序 {{ String(b.commercialOrder).padStart(2, '0') }}</span>
              <span v-else-if="b.commercialStatus === 'historical_archive'" class="ct-badge ct-badge-warn">历史档案</span>
              <span v-else class="ct-badge ct-badge-muted">其他收录</span>
            </td>
            <td style="white-space:nowrap;">
              <span class="ct-badge" :class="GRADE_META[b.clientSummary.compatibilityGrade as CompatGrade].cls">
                {{ GRADE_META[b.clientSummary.compatibilityGrade as CompatGrade].icon }} {{ b.clientSummary.compatibilityGrade }} · {{ GRADE_META[b.clientSummary.compatibilityGrade as CompatGrade].short }}
              </span>
            </td>
            <td class="ct-num" style="white-space:nowrap;">{{ b.planCount }}</td>
            <td style="font-size:13px; color:var(--ct-muted);">{{ b.clientSummary.rawText || '未明确记载' }}</td>
            <td style="white-space:nowrap;">{{ b.protocols.join(' / ') || '未给出' }}</td>
            <td style="white-space:nowrap;"><a :href="`/brands/${b.slug}/`" style="font-weight:600;">查看 →</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
