<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const query = ref('')
const results = ref<any[]>([])
const loading = ref(false)
const activeFilter = ref('全部')
const selectedIndex = ref(0)
const inputEl = ref<HTMLInputElement | null>(null)
const pfReady = ref(false)
const pfError = ref('')
let pagefind: any = null

const filters = ['全部', '品牌', '客户端', '故障', '工具', 'AI', '资源']
const hotTerms = ['光速云', 'Clash Verge Rev', 'Shadowrocket', '订阅失败', '节点超时', '第三方订阅', '多设备', '99元', '147元', 'AI短剧']

const ALIASES: Record<string, string> = {
  '小火箭': 'Shadowrocket',
  '圈x': 'Quantumult X',
  '软路由': 'OpenClash',
  '不限时': '147',
  '永久': '147',
  '苹果': 'iPhone',
  '安卓': 'Android',
}

async function ensurePagefind() {
  if (pagefind) return pagefind
  try {
    const modPath = '/pagefind/pagefind.js'
    pagefind = await (new Function('p', 'return import(p)'))(modPath)
    if (pagefind.init) await pagefind.init()
    pfReady.value = true
    pfError.value = ''
    return pagefind
  } catch {
    pfError.value = '搜索索引将在执行完整生产构建（npm run build）后自动生成并启用。'
    return null
  }
}

async function runSearch() {
  const qRaw = query.value.trim()
  if (!qRaw) {
    results.value = []
    return
  }
  loading.value = true
  const pf = await ensurePagefind()
  if (!pf) {
    loading.value = false
    return
  }
  const normalized = ALIASES[qRaw.toLowerCase()] || qRaw
  try {
    const res = await pf.search(normalized)
    const slice = res.results.slice(0, 24)
    const items = await Promise.all(slice.map((r: any) => r.data()))
    results.value = items
      .filter((item) => {
        if (activeFilter.value === '全部') return true
        const url: string = item.url || ''
        if (activeFilter.value === '品牌') return url.includes('/brands/')
        if (activeFilter.value === '客户端') return url.includes('/clients/') || url.includes('/devices/')
        if (activeFilter.value === '故障') return url.includes('/diagnostics/')
        if (activeFilter.value === '工具') return url.includes('/tools/') || url.includes('/pricing/')
        if (activeFilter.value === 'AI') return url.includes('/ai/')
        if (activeFilter.value === '资源') return url.includes('/resources/')
        return true
      })
      .slice(0, 12)
    selectedIndex.value = 0
  } catch {
    results.value = []
  } finally {
    loading.value = false
  }
}

let timer: any = null
watch([query, activeFilter], () => {
  clearTimeout(timer)
  timer = setTimeout(runSearch, 120)
})

watch(() => props.open, async (val) => {
  if (val) {
    await nextTick()
    inputEl.value?.focus()
    ensurePagefind()
  }
})

function onKey(e: KeyboardEvent) {
  if (!props.open) return
  if (e.key === 'Escape') {
    emit('close')
  } else if (e.key === 'ArrowDown' && results.value.length) {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value + 1) % results.value.length
  } else if (e.key === 'ArrowUp' && results.value.length) {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value - 1 + results.value.length) % results.value.length
  } else if (e.key === 'Enter' && results.value[selectedIndex.value]) {
    window.location.href = results.value[selectedIndex.value].url
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="ct-modal-backdrop" role="dialog" aria-modal="true" aria-label="站内全文搜索" @click.self="emit('close')">
      <div class="ct-modal">
        <div class="ct-modal-input-row">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#006B50" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            ref="inputEl"
            v-model="query"
            type="search"
            placeholder="搜索品牌、客户端、故障现象、协议或工具（如：光速云、订阅失败）…"
            aria-label="搜索关键词"
          />
          <button type="button" class="ct-kbd" style="cursor:pointer" @click="emit('close')">Esc</button>
        </div>

        <div style="padding:10px 16px; border-bottom:1px solid var(--ct-border); display:flex; flex-wrap:wrap; gap:6px;">
          <button
            v-for="f in filters"
            :key="f"
            type="button"
            class="ct-chip"
            :class="{ 'is-active': activeFilter === f }"
            style="padding:4px 11px; font-size:12.5px;"
            @click="activeFilter = f"
          >{{ f }}</button>
        </div>

        <div class="ct-modal-body">
          <div v-if="pfError" style="padding:16px; font-size:14px; color:var(--ct-muted);">
            {{ pfError }}
            <div style="margin-top:10px;">
              也可直接访问 <a href="/brands/" @click="emit('close')">品牌研究</a>、
              <a href="/clients/" @click="emit('close')">客户端大全</a> 或
              <a href="/diagnostics/" @click="emit('close')">故障诊断</a>。
            </div>
          </div>

          <div v-else-if="!query.trim()" style="padding:8px 4px;">
            <div style="font-size:12.5px; color:var(--ct-muted); margin-bottom:10px; font-weight:600;">常用检索词</div>
            <div class="ct-chip-group">
              <button
                v-for="t in hotTerms"
                :key="t"
                type="button"
                class="ct-chip"
                @click="query = t"
              >{{ t }}</button>
            </div>
          </div>

          <div v-else-if="loading" style="padding:24px; text-align:center; color:var(--ct-muted); font-size:14px;">
            正在检索…
          </div>

          <div v-else-if="results.length === 0" style="padding:24px; text-align:center; color:var(--ct-muted); font-size:14px;">
            未找到与“{{ query }}”直接匹配的内容，可尝试更换关键词或前往
            <a href="/sitemap/" @click="emit('close')">HTML 网站地图</a>。
          </div>

          <div v-else>
            <a
              v-for="(item, i) in results"
              :key="item.url"
              :href="item.url"
              class="ct-search-hit"
              :class="{ 'is-selected': i === selectedIndex }"
              @click="emit('close')"
            >
              <strong>{{ item.meta?.title || item.url }}</strong>
              <p v-html="item.excerpt"></p>
              <span style="font-size:11.5px; color:var(--ct-primary); font-family:var(--ct-mono);">{{ item.url }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
