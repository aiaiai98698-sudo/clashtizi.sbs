<script setup lang="ts">
import { ref, computed } from 'vue'
import { clients } from '../data'

const selected = ref<string[]>(['windows', 'ios'])

const devList = [
  { id: 'windows', label: 'Windows 电脑' },
  { id: 'macos', label: 'macOS 电脑' },
  { id: 'android', label: 'Android 手机/平板' },
  { id: 'ios', label: 'iPhone / iPad' },
  { id: 'linux', label: 'Linux 桌面/主机' },
  { id: 'router', label: 'OpenWrt 路由器' },
]

function toggle(id: string) {
  if (selected.value.includes(id)) {
    if (selected.value.length > 1) selected.value = selected.value.filter((x) => x !== id)
  } else {
    selected.value = [...selected.value, id]
  }
}

const crossPlatform = computed(() =>
  clients.filter((c) => selected.value.length >= 2 && selected.value.every((p) => c.platforms.includes(p)))
)

const perPlatform = computed(() =>
  selected.value.map((pid) => ({
    id: pid,
    label: devList.find((d) => d.id === pid)?.label || pid,
    items: clients.filter((c) => c.platforms.includes(pid)),
  }))
)
</script>

<template>
  <div class="ct-tool-box">
    <h3 style="margin-top:0;">多设备组合适配规划</h3>
    <p style="font-size:14px; color:var(--ct-muted); margin-top:-6px;">
      同时勾选你拥有的全部设备，识别哪些客户端可跨平台统一管理，哪些平台需独立安装或单独购买商店授权。
    </p>

    <div class="ct-chip-group" style="margin-bottom:18px;">
      <button
        v-for="d in devList"
        :key="d.id"
        type="button"
        class="ct-chip"
        :class="{ 'is-active': selected.includes(d.id) }"
        @click="toggle(d.id)"
      >{{ d.label }}</button>
    </div>

    <div class="ct-result-box">
      <div v-if="selected.length >= 2" style="margin-bottom:16px;">
        <strong style="display:block; font-size:15px; color:var(--ct-deep); margin-bottom:8px;">
          资料收录同时覆盖全部所选设备（{{ selected.length }}端）的软件：{{ crossPlatform.length }} 款
        </strong>
        <div v-if="crossPlatform.length" class="ct-chip-group">
          <a v-for="c in crossPlatform" :key="c.clientId" :href="`/clients/${c.clientId}/`" class="ct-badge ct-badge-ok" style="padding:6px 12px; font-size:13px;">
            {{ c.name }}（{{ c.cores.join('/') || '详见档案' }}）
          </a>
        </div>
        <p v-else style="margin:0; font-size:13.5px; color:var(--ct-body);">
          当前没有单款客户端同时覆盖你勾选的全部设备，需要按下方分端搭配安装，并留意是否需分别购买软件授权。
        </p>
      </div>

      <div class="ct-grid-2">
        <div v-for="grp in perPlatform" :key="grp.id" style="background:#FFF; border:1px solid var(--ct-border); border-radius:10px; padding:14px;">
          <strong style="display:block; color:var(--ct-ink); margin-bottom:8px;">{{ grp.label }} 候选（{{ grp.items.length }}款）</strong>
          <ul style="margin:0; padding-left:18px; font-size:13.5px; display:grid; gap:4px;">
            <li v-for="c in grp.items.slice(0, 6)" :key="c.clientId">
              <a :href="`/clients/${c.clientId}/`">{{ c.name }}</a>
              <span style="color:var(--ct-muted); font-size:12px;"> — {{ c.licenseType === 'paid_store_check' ? '需留意独立商店付费' : '开源/免费核对' }}</span>
            </li>
          </ul>
        </div>
      </div>

      <p style="margin:14px 0 0; font-size:13px; color:var(--ct-muted);">
        提醒：多设备同时使用前务必确认机场套餐是否支持第三方订阅、是否限制同时在线终端数量（“不限设备”≠“不限同时在线/异地并发”）。
      </p>
    </div>
  </div>
</template>
