<script setup lang="ts">
import { ref, computed } from 'vue'
import { speedtests } from '../data'

const props = defineProps<{ brandFilter?: string }>()
const filterBrand = ref(props.brandFilter || '全部')

const brandsList = computed(() => {
  const set = new Set<string>(speedtests.records.map((r) => r.brand))
  return ['全部', ...Array.from(set)]
})

const shown = computed(() => {
  if (filterBrand.value === '全部') return speedtests.records
  return speedtests.records.filter((r) => r.brand === filterBrand.value)
})
</script>

<template>
  <div style="margin:18px 0;">
    <div v-if="!props.brandFilter" class="ct-chip-group" style="margin-bottom:14px;">
      <button
        v-for="b in brandsList"
        :key="b"
        type="button"
        class="ct-chip"
        :class="{ 'is-active': filterBrand === b }"
        style="font-size:12.5px; padding:4px 11px;"
        @click="filterBrand = b"
      >{{ b }}</button>
    </div>

    <div class="ct-ev-grid">
      <figure v-for="r in shown" :key="r.evidenceId" class="ct-ev-card" style="margin:0;">
        <a :href="r.publicImage" target="_blank" rel="noopener noreferrer" title="点击新窗口查看原尺寸截图">
          <img
            :src="r.publicImage"
            :alt="`${r.brand} ${r.testedAt.slice(0,10)} 历史测试截图，包含节点地区、协议与结果`"
            :width="r.width || 400"
            :height="r.height || 500"
            loading="lazy"
          />
        </a>
        <figcaption class="ct-ev-card-body">
          <strong>{{ r.brand }} · {{ r.testType === 'unlock' ? '流媒体/AI解锁' : r.testType === 'speed_unlock' ? '测速+解锁' : '节点测速' }}</strong>
          <div class="ct-num" style="margin:2px 0;">时间：{{ r.testedAt.slice(0, 19).replace('T', ' ') }} (CST)</div>
          <div>协议：{{ r.protocolDisplayed }}</div>
          <div style="margin-top:6px;">
            <span class="ct-badge ct-badge-warn" style="font-size:11px;">review-required · 历史快照</span>
          </div>
          <p v-if="r.reviewNote" style="margin:6px 0 0; font-size:11.5px; line-height:1.45; color:var(--ct-muted);">{{ r.reviewNote }}</p>
        </figcaption>
      </figure>
    </div>
  </div>
</template>
