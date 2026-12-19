<script setup lang="ts">
import { ref, computed } from 'vue'
import { clients } from '../data'

const device = ref('windows')
const acceptPaid = ref(false)
const wantMulti = ref(false)
const wantRules = ref(false)

const candidates = computed(() => {
  return clients
    .filter((c) => c.platforms.includes(device.value))
    .filter((c) => (acceptPaid.value ? true : c.licenseType !== 'paid_store_check'))
    .filter((c) => (wantMulti.value ? c.platforms.length >= 3 : true))
    .map((c) => {
      const reasons: string[] = [`资料收录 ${device.value} 支持`]
      if (c.platforms.length >= 3) reasons.push(`覆盖 ${c.platforms.length} 个平台`)
      if (c.cores.length) reasons.push(`涉及 ${c.cores.join('/')} 内核`)
      if (wantRules.value && (c.features.includes('规则') || c.features.includes('TUN') || c.researchFocus.includes('规则'))) {
        reasons.push('资料提及规则/TUN管理')
      }
      if (c.licenseType === 'paid_store_check') reasons.push('商店付费软件，需与机场订阅分开核对')
      return { ...c, reasons }
    })
})
</script>

<template>
  <div class="ct-tool-box">
    <h3 style="margin-top:0;">客户端选择向导（基于条件过滤，无虚构综合评分）</h3>
    <div class="ct-form-grid">
      <div class="ct-field">
        <label for="cs-dev">当前设备</label>
        <select id="cs-dev" v-model="device">
          <option value="windows">Windows</option>
          <option value="macos">macOS</option>
          <option value="android">Android</option>
          <option value="ios">iPhone / iPad</option>
          <option value="linux">Linux</option>
          <option value="router">路由器 (OpenWrt)</option>
        </select>
      </div>
      <div class="ct-field" style="display:flex; align-items:flex-end;">
        <label style="display:flex; align-items:center; gap:8px; height:42px; margin:0; cursor:pointer;">
          <input v-model="acceptPaid" type="checkbox" /> 接受独立付费商店软件
        </label>
      </div>
      <div class="ct-field" style="display:flex; align-items:flex-end;">
        <label style="display:flex; align-items:center; gap:8px; height:42px; margin:0; cursor:pointer;">
          <input v-model="wantMulti" type="checkbox" /> 优先跨 3+ 平台统一软件
        </label>
      </div>
      <div class="ct-field" style="display:flex; align-items:flex-end;">
        <label style="display:flex; align-items:center; gap:8px; height:42px; margin:0; cursor:pointer;">
          <input v-model="wantRules" type="checkbox" /> 高亮规则 / TUN 管理能力
        </label>
      </div>
    </div>

    <div class="ct-grid-2">
      <div v-if="!candidates.length" style="grid-column:1/-1; padding:18px; background:var(--ct-cloud); border-radius:10px; font-size:14px; color:var(--ct-muted);">
        当前筛选条件下无匹配软件（提示：iOS 生态多为商店付费软件，若需查找 Shadowrocket/Stash 等请勾选“接受独立付费商店软件”）。
      </div>
      <a v-for="c in candidates" :key="c.clientId" :href="`/clients/${c.clientId}/`" class="ct-card">
        <strong style="font-size:16px; color:var(--ct-ink);">{{ c.name }}</strong>
        <p style="margin-top:6px;">{{ c.reasons.join(' · ') }}</p>
      </a>
    </div>
  </div>
</template>
