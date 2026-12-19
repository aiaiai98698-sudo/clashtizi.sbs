<script setup lang="ts">
import { ref, computed } from 'vue'
import { brands, GRADE_META, type CompatGrade } from '../data'

const selectedIds = ref<string[]>(['guangsuyun', 'kuaili', 'xiaoming-cloud'])

function toggleBrand(id: string) {
  if (selectedIds.value.includes(id)) {
    if (selectedIds.value.length > 2) {
      selectedIds.value = selectedIds.value.filter((x) => x !== id)
    }
  } else if (selectedIds.value.length < 4) {
    selectedIds.value = [...selectedIds.value, id]
  }
}

const compared = computed(() =>
  selectedIds.value.map((id) => brands.find((b) => b.brandId === id)).filter(Boolean)
)

function gInfo(g: string) {
  return GRADE_META[(g as CompatGrade) || 'G'] || GRADE_META.G
}

function minPlanText(b: any) {
  const valid = (b.plans || []).filter((p: any) => typeof p.priceCny === 'number' && !p.isHistorical)
  if (!valid.length) return '无现行可比记录'
  valid.sort((a: any, c: any) => a.priceCny - c.priceCny)
  const p = valid[0]
  return `${p.priceCny}元（${p.billingCycle === 'yearly' ? '年付' : p.billingCycle === 'one-time' ? '一次性' : p.billingCycle === 'monthly' ? '月付' : '周期详见档案'}）`
}
</script>

<template>
  <div class="ct-tool-box">
    <h3 style="margin-top:0;">品牌横向客观比较（选择 2–4 家）</h3>
    <p style="font-size:14px; color:var(--ct-muted); margin-top:-6px;">
      所有字段直接取自结构化档案，不因商业推广顺序改变客观参数展示。
    </p>

    <div class="ct-chip-group" style="margin-bottom:18px; max-height:160px; overflow-y:auto; padding:4px 0;">
      <button
        v-for="b in brands"
        :key="b.brandId"
        type="button"
        class="ct-chip"
        :class="{ 'is-active': selectedIds.includes(b.brandId) }"
        style="font-size:12.5px; padding:5px 11px;"
        @click="toggleBrand(b.brandId)"
      >{{ b.name }}</button>
    </div>

    <div class="ct-table-wrap">
      <table class="ct-table">
        <thead>
          <tr>
            <th>比较维度</th>
            <th v-for="b in compared" :key="b.brandId">{{ b.name }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="white-space:nowrap;"><strong>兼容证据等级</strong></td>
            <td v-for="b in compared" :key="b.brandId">
              <span class="ct-badge" :class="gInfo(b.clientSummary.compatibilityGrade).cls">
                {{ gInfo(b.clientSummary.compatibilityGrade).icon }} {{ b.clientSummary.compatibilityGrade }} · {{ gInfo(b.clientSummary.compatibilityGrade).short }}
              </span>
            </td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>客户端字段原文</strong></td>
            <td v-for="b in compared" :key="b.brandId" style="font-size:13px;">{{ b.clientSummary.rawText || '未明确记载' }}</td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>自研/专属客户端</strong></td>
            <td v-for="b in compared" :key="b.brandId">{{ b.clientSummary.mentionsNativeClient ? '资料提及' : '待核实' }}</td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>Clash 字段记载</strong></td>
            <td v-for="b in compared" :key="b.brandId">
              <span v-if="b.brandId === 'kuaili'" class="ct-badge ct-badge-warn">仅限一次性</span>
              <span v-else-if="b.clientSummary.mentionsClashInClientField" class="ct-badge ct-badge-cond">资料提及</span>
              <span v-else class="ct-badge ct-badge-muted">未明确</span>
            </td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>协议记载</strong></td>
            <td v-for="b in compared" :key="b.brandId">{{ b.protocols.length ? b.protocols.join(' / ') : '未给出' }}</td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>线路类型记载</strong></td>
            <td v-for="b in compared" :key="b.brandId">{{ b.networkTypes.length ? b.networkTypes.join(' / ') : '未给出' }}</td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>设备限制</strong></td>
            <td v-for="b in compared" :key="b.brandId">{{ b.deviceLimit || '待核实' }}</td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>原始套餐记录数</strong></td>
            <td v-for="b in compared" :key="b.brandId" class="ct-num">{{ b.planCount }} 条</td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>最低非历史标价</strong></td>
            <td v-for="b in compared" :key="b.brandId" class="ct-num">{{ minPlanText(b) }}</td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>资料记载开业年份</strong></td>
            <td v-for="b in compared" :key="b.brandId" class="ct-num">{{ b.launchYear || '未记载' }}</td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>档案状态</strong></td>
            <td v-for="b in compared" :key="b.brandId">
              {{ b.commercialStatus === 'historical_archive' ? '历史档案（不入现行榜）' : (b.commercialOrder ? `商业展示序 ${b.commercialOrder}` : '其他收录') }}
            </td>
          </tr>
          <tr>
            <td style="white-space:nowrap;"><strong>详情入口</strong></td>
            <td v-for="b in compared" :key="b.brandId">
              <a :href="`/brands/${b.slug}/`" style="font-weight:600; white-space:nowrap;">查看档案 →</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
