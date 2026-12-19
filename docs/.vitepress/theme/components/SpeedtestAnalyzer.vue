<script setup lang="ts">
import { ref, computed } from 'vue'

const rawValues = ref('22, 25, 41, 46, 57, 143')
const metricLabel = ref('延迟 (ms)')
const testNote = ref('')

const parsed = computed(() => {
  return rawValues.value
    .split(/[\s,，;；]+/)
    .map((v) => parseFloat(v))
    .filter((n) => Number.isFinite(n) && n >= 0)
    .sort((a, b) => a - b)
})

const stats = computed(() => {
  const arr = parsed.value
  if (!arr.length) return null
  const mid = Math.floor(arr.length / 2)
  const median = arr.length % 2 === 0 ? (arr[mid - 1] + arr[mid]) / 2 : arr[mid]
  const min = arr[0]
  const max = arr[arr.length - 1]
  return { count: arr.length, min, max, median: Math.round(median * 100) / 100, range: Math.round((max - min) * 100) / 100 }
})
</script>

<template>
  <div class="ct-tool-box">
    <h3 style="margin-top:0;">本地网络测试记录统计分析器</h3>
    <div class="ct-disclosure" style="margin-top:0;">
      数据属性：用户本地自行输入，不会上传服务器，也不会自动发布为本站正式实测数据。
    </div>
    <div class="ct-form-grid">
      <div class="ct-field">
        <label for="sa-metric">指标类型</label>
        <select id="sa-metric" v-model="metricLabel">
          <option value="延迟 (ms)">延迟 (ms)</option>
          <option value="下载速度 (Mbps)">下载速度 (Mbps)</option>
          <option value="上传速度 (Mbps)">上传速度 (Mbps)</option>
          <option value="抖动 (ms)">抖动 (ms)</option>
          <option value="丢包率 (%)">丢包率 (%)</option>
        </select>
      </div>
      <div class="ct-field">
        <label for="sa-note">测试时间 / 环境备注（选填）</label>
        <input id="sa-note" v-model="testNote" type="text" placeholder="例如：晚高峰 21:00 Wi-Fi" />
      </div>
    </div>
    <div class="ct-field" style="margin-bottom:14px;">
      <label for="sa-vals">输入多次测量数值（逗号或空格分隔）</label>
      <textarea id="sa-vals" v-model="rawValues" placeholder="例如：22, 25, 41, 46, 57, 143"></textarea>
    </div>

    <div v-if="stats" class="ct-result-box ct-num">
      <div style="font-size:12.5px; color:var(--ct-muted); margin-bottom:10px;">
        当前统计指标：{{ metricLabel }}{{ testNote ? ` · ${testNote}` : '' }}（样本数 {{ stats.count }}）
      </div>
      <div class="ct-grid-4">
        <div><div style="font-size:12px; color:var(--ct-muted);">中位数</div><strong style="font-size:22px; color:var(--ct-deep);">{{ stats.median }}</strong></div>
        <div><div style="font-size:12px; color:var(--ct-muted);">最小值</div><strong style="font-size:22px; color:var(--ct-ink);">{{ stats.min }}</strong></div>
        <div><div style="font-size:12px; color:var(--ct-muted);">最大值</div><strong style="font-size:22px; color:var(--ct-ink);">{{ stats.max }}</strong></div>
        <div><div style="font-size:12px; color:var(--ct-muted);">波动范围</div><strong style="font-size:22px; color:var(--ct-warn);">{{ stats.range }}</strong></div>
      </div>
    </div>
  </div>
</template>
