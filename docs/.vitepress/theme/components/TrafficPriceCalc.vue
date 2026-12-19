<script setup lang="ts">
import { ref, computed } from 'vue'

// Traffic calculator
const dailyGb = ref(1.5)
const videoHours = ref(1)
const videoBitrateGbPerHr = ref(1.2)
const aiFilesGbMonthly = ref(5)
const devices = ref(2)
const multiplier = ref(1)
const bufferPct = ref(20)

const monthlyEstimatedGb = computed(() => {
  const base = dailyGb.value * 30 + videoHours.value * videoBitrateGbPerHr.value * 30 + aiFilesGbMonthly.value
  return Math.round(base * multiplier.value * (1 + bufferPct.value / 100) * 10) / 10
})

// Real cost calculator (baseline Guangsuyun examples, editable!)
const payAmount = ref(147)
const cycleMonths = ref(12)
const trafficGb = ref(247)
const isOneTime = ref(true)
const actualMonthlyUse = ref(20)

const equivMonthlyPrice = computed(() => Math.round((payAmount.value / Math.max(1, cycleMonths.value)) * 100) / 100)
const nominalPerGb = computed(() => Math.round((payAmount.value / Math.max(1, isOneTime.value ? trafficGb.value : trafficGb.value * cycleMonths.value)) * 1000) / 1000)
const oneTimeRemain = computed(() => Math.round((trafficGb.value - actualMonthlyUse.value * cycleMonths.value) * 10) / 10)
const oneTimeMonthsCovered = computed(() => Math.round((trafficGb.value / Math.max(0.1, actualMonthlyUse.value)) * 10) / 10)
</script>

<template>
  <div class="ct-grid-2">
    <div class="ct-tool-box" style="margin:0;">
      <h3 style="margin-top:0;">月流量需求计算器</h3>
      <div class="ct-form-grid" style="grid-template-columns:1fr 1fr;">
        <div class="ct-field">
          <label for="tc-daily">日均办公/网页/聊天 (GB/天)</label>
          <input id="tc-daily" v-model.number="dailyGb" type="number" min="0" step="0.5" />
        </div>
        <div class="ct-field">
          <label for="tc-vid">每日视频观看 (小时/天)</label>
          <input id="tc-vid" v-model.number="videoHours" type="number" min="0" step="0.5" />
        </div>
        <div class="ct-field">
          <label for="tc-rate">视频码率估算 (GB/小时)</label>
          <select id="tc-rate" v-model.number="videoBitrateGbPerHr">
            <option :value="0.6">720p 约 0.6 GB/h</option>
            <option :value="1.2">1080p 约 1.2 GB/h</option>
            <option :value="3.5">4K 约 3.5 GB/h</option>
          </select>
        </div>
        <div class="ct-field">
          <label for="tc-ai">AI 文件与同步 (GB/月)</label>
          <input id="tc-ai" v-model.number="aiFilesGbMonthly" type="number" min="0" step="1" />
        </div>
        <div class="ct-field">
          <label for="tc-mult">节点流量倍率</label>
          <select id="tc-mult" v-model.number="multiplier">
            <option :value="1">×1（常见标准节点）</option>
            <option :value="1.5">×1.5</option>
            <option :value="2">×2（部分专线节点）</option>
          </select>
        </div>
        <div class="ct-field">
          <label for="tc-buf">预留冗余 (%)</label>
          <input id="tc-buf" v-model.number="bufferPct" type="number" min="0" max="100" step="5" />
        </div>
      </div>

      <div class="ct-result-box ct-num">
        <div style="font-size:13px; color:var(--ct-muted);">估算月均需要流量</div>
        <strong style="font-size:28px; color:var(--ct-deep);">{{ monthlyEstimatedGb }} GB / 月</strong>
        <p style="margin:8px 0 0; font-size:12.5px; color:var(--ct-muted);">
          计算公式：<code>(日均 × 30 + 视频小时 × 码率 × 30 + AI文件) × 倍率 × (1 + 预留%)</code><br />
          参考：若某套餐月额度低于 {{ monthlyEstimatedGb }}GB（例如69GB轻量版面对70GB/月需求），则按月额度不足。多设备（当前输入 {{ devices }} 台）如同时高频传输应适当调高日均用量。
        </p>
      </div>
    </div>

    <div class="ct-tool-box" style="margin:0;">
      <h3 style="margin-top:0;">真实价格与一次性覆盖期计算</h3>
      <div class="ct-form-grid" style="grid-template-columns:1fr 1fr;">
        <div class="ct-field">
          <label for="pc-pay">实际付款总额 (元)</label>
          <input id="pc-pay" v-model.number="payAmount" type="number" min="1" step="1" />
        </div>
        <div class="ct-field">
          <label for="pc-months">对比周期 (月)</label>
          <input id="pc-months" v-model.number="cycleMonths" type="number" min="1" max="60" step="1" />
        </div>
        <div class="ct-field">
          <label for="pc-gb">套餐标注流量 (GB)</label>
          <input id="pc-gb" v-model.number="trafficGb" type="number" min="1" step="1" />
        </div>
        <div class="ct-field">
          <label for="pc-use">预计月均实际消耗 (GB/月)</label>
          <input id="pc-use" v-model.number="actualMonthlyUse" type="number" min="1" step="1" />
        </div>
      </div>

      <label style="display:flex; align-items:center; gap:8px; font-size:13.5px; cursor:pointer; margin-bottom:12px;">
        <input v-model="isOneTime" type="checkbox" />
        <span>这是“一次性总额”套餐（不按月重置，如光速云 147元/247GB）</span>
      </label>

      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
        <button type="button" class="ct-chip" style="font-size:12px; padding:4px 10px;" @click="payAmount=99; cycleMonths=12; trafficGb=69; isOneTime=false">载入：99元年付69G/月</button>
        <button type="button" class="ct-chip" style="font-size:12px; padding:4px 10px;" @click="payAmount=300; cycleMonths=12; trafficGb=168; isOneTime=false">载入：25元×12月</button>
        <button type="button" class="ct-chip" style="font-size:12px; padding:4px 10px;" @click="payAmount=147; cycleMonths=12; trafficGb=247; isOneTime=true; actualMonthlyUse=20">载入：147元247G一次性</button>
      </div>

      <div class="ct-result-box ct-num">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div>
            <div style="font-size:12px; color:var(--ct-muted);">折合月均支出</div>
            <strong style="font-size:22px; color:var(--ct-deep);">{{ equivMonthlyPrice }} 元/月</strong>
          </div>
          <div>
            <div style="font-size:12px; color:var(--ct-muted);">名义每 GB 成本</div>
            <strong style="font-size:22px; color:var(--ct-deep);">{{ nominalPerGb }} 元/GB</strong>
          </div>
        </div>
        <div v-if="isOneTime" style="margin-top:10px; padding-top:10px; border-top:1px solid #C6E6D9; font-size:13.5px;">
          按月均 {{ actualMonthlyUse }}GB 估算：可覆盖约 <strong>{{ oneTimeMonthsCovered }} 个月</strong>；
          使用 {{ cycleMonths }} 个月后{{ oneTimeRemain >= 0 ? `剩余 ${oneTimeRemain} GB` : `超出 ${Math.abs(oneTimeRemain)} GB` }}。
          （不计长期停服与政策变化风险）
        </div>
        <div v-else style="margin-top:10px; padding-top:10px; border-top:1px solid #C6E6D9; font-size:13.5px;">
          周期总可用额度：<strong>{{ trafficGb * cycleMonths }} GB</strong>（按月重置，当月未用完通常不累计）。
        </div>
      </div>
    </div>
  </div>
</template>
