<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { NAV_ITEMS, AFFILIATE_DISCLOSURE } from './data'
import SearchModal from './components/SearchModal.vue'
import HomePage from './components/HomePage.vue'

const { frontmatter, page } = useData()
const route = useRoute()

const searchOpen = ref(false)
const mobileOpen = ref(false)
const openMenu = ref<string | null>(null)
const tocItems = ref<{ id: string; text: string; level: number }[]>([])

const isHome = computed(() => frontmatter.value.layout === 'home')
const isWide = computed(() => Boolean(frontmatter.value.wide))

function isActive(pattern: string) {
  return new RegExp(pattern).test(route.path)
}

function buildToc() {
  if (typeof document === 'undefined' || isHome.value || isWide.value) {
    tocItems.value = []
    return
  }
  const headings = Array.from(document.querySelectorAll('.ct-article h2, .ct-article h3'))
  tocItems.value = headings
    .filter((el) => el.id && el.textContent)
    .map((el) => ({
      id: el.id,
      text: el.textContent?.replace(/^#\s*/, '').trim() || '',
      level: el.tagName === 'H3' ? 3 : 2,
    }))
}

function formatDate(d?: string) {
  if (!d) return ''
  return String(d).slice(0, 10)
}

const breadcrumbs = computed(() => {
  const parts = route.path.replace(/\.html$/, '').split('/').filter(Boolean)
  const labelMap: Record<string, string> = {
    devices: '设备适配',
    windows: 'Windows',
    macos: 'macOS',
    android: 'Android',
    ios: 'iPhone / iPad',
    linux: 'Linux',
    router: '路由器',
    clients: '客户端',
    compatibility: '兼容性研究',
    brands: '品牌研究',
    guides: '使用教程',
    diagnostics: '故障排查',
    tools: '选购工具',
    pricing: '套餐价格',
    network: '网络技术',
    research: '数据研究',
    risk: '风险保障',
    ai: 'AI工具',
    'short-drama': 'AI短剧',
    resources: '免费资源',
  }
  const list = [{ label: '首页', href: '/' }]
  let acc = ''
  parts.forEach((p, idx) => {
    acc += '/' + p
    const isLast = idx === parts.length - 1
    list.push({
      label: isLast && frontmatter.value.breadcrumb ? frontmatter.value.breadcrumb : (labelMap[p] || p),
      href: isLast ? route.path : acc + '/',
    })
  })
  return list
})

function onGlobalKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKey)
  setTimeout(buildToc, 80)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKey))

watch(() => route.path, () => {
  mobileOpen.value = false
  openMenu.value = null
  setTimeout(buildToc, 100)
})
</script>

<template>
  <div class="ct-shell">
    <header class="ct-header" role="banner">
      <div class="ct-container ct-header-inner">
        <a href="/" class="ct-brand" aria-label="clash梯子首页">
          <img src="/logo.svg" alt="clash梯子" width="165" height="36" />
        </a>

        <nav class="ct-nav" aria-label="主导航">
          <div
            v-for="item in NAV_ITEMS"
            :key="item.href"
            class="ct-nav-item"
            :class="{ 'is-open': openMenu === item.href }"
            @mouseleave="openMenu = null"
          >
            <a
              :href="item.href"
              class="ct-nav-link"
              :class="{ 'is-active': isActive(item.match) }"
              :aria-expanded="item.children ? (openMenu === item.href ? 'true' : 'false') : undefined"
              @focus="item.children && (openMenu = item.href)"
            >
              {{ item.label }}
              <svg v-if="item.children" class="ct-caret" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <div v-if="item.children" class="ct-dropdown" role="menu">
              <a v-for="sub in item.children" :key="sub.href" :href="sub.href" role="menuitem">
                {{ sub.label }}
                <span>{{ sub.desc }}</span>
              </a>
            </div>
          </div>
        </nav>

        <div class="ct-header-actions">
          <button type="button" class="ct-search-btn" aria-label="打开站内搜索" @click="searchOpen = true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
            <span class="ct-search-label">搜索客户端/品牌…</span>
            <kbd class="ct-kbd">⌘K</kbd>
          </button>

          <button type="button" class="ct-mobile-toggle" aria-label="打开菜单" @click="mobileOpen = true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16"/>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Drawer -->
    <div v-if="mobileOpen" class="ct-drawer-backdrop" @click="mobileOpen = false"></div>
    <aside v-if="mobileOpen" class="ct-drawer" aria-label="移动端导航">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
        <img src="/logo.svg" alt="clash梯子" width="142" height="31" />
        <button type="button" class="ct-mobile-toggle" style="display:inline-flex" aria-label="关闭菜单" @click="mobileOpen = false">×</button>
      </div>
      <div v-for="item in NAV_ITEMS" :key="item.href" class="ct-drawer-group">
        <a :href="item.href" class="ct-drawer-title">{{ item.label }}</a>
        <div v-if="item.children" class="ct-drawer-sub">
          <a v-for="sub in item.children" :key="sub.href" :href="sub.href">{{ sub.label }}</a>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <main id="main-content" role="main">
      <HomePage v-if="isHome" />

      <div v-else-if="page.isNotFound" class="ct-page">
        <div class="ct-container" style="max-width:720px; text-align:center; padding:56px 24px;">
          <div class="ct-eyebrow" style="margin-bottom:16px;">404 · 页面未找到</div>
          <h1 style="font-size:36px; color:var(--ct-ink); margin:0 0 14px;">抱歉，你要访问的页面不存在</h1>
          <p style="font-size:16px; color:var(--ct-muted); margin:0 0 28px; line-height:1.7;">
            该地址可能已被合并、调整路径或暂未发布。你可以使用顶部搜索（快捷键 <code>⌘K</code>）或从下方入口继续浏览。
          </p>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px;">
            <a href="/" class="ct-btn ct-btn-primary">返回首页</a>
            <a href="/tools/compatibility-check/" class="ct-btn ct-btn-secondary">兼容性检查器</a>
            <a href="/diagnostics/" class="ct-btn ct-btn-secondary">故障排查</a>
            <a href="/sitemap/" class="ct-btn ct-btn-secondary">HTML 网站地图</a>
          </div>
        </div>
      </div>

      <div v-else class="ct-page">
        <div class="ct-container">
          <nav class="ct-breadcrumb" aria-label="面包屑导航" data-pagefind-ignore>
            <template v-for="(bc, idx) in breadcrumbs" :key="bc.href">
              <a v-if="idx < breadcrumbs.length - 1" :href="bc.href">{{ bc.label }}</a>
              <span v-else style="color:var(--ct-ink); font-weight:600;">{{ bc.label }}</span>
              <span v-if="idx < breadcrumbs.length - 1" aria-hidden="true">/</span>
            </template>
          </nav>

          <div class="ct-page-layout" :class="{ 'is-wide': isWide }">
            <article class="ct-article" data-pagefind-body>
              <div v-if="frontmatter.updatedAt || frontmatter.evidenceStatus || frontmatter.tier" class="ct-meta-bar" data-pagefind-ignore>
                <span v-if="frontmatter.tier" class="ct-badge ct-badge-ok">{{ frontmatter.tier }}</span>
                <span v-if="frontmatter.evidenceStatus" class="ct-badge ct-badge-cond">{{ frontmatter.evidenceStatus }}</span>
                <span v-if="frontmatter.updatedAt">更新日期：<strong class="ct-num">{{ formatDate(frontmatter.updatedAt) }}</strong></span>
                <span v-if="frontmatter.sourceRef">来源编号：<code>{{ frontmatter.sourceRef }}</code></span>
              </div>

              <div v-if="frontmatter.hasAffiliate" class="ct-disclosure" data-pagefind-ignore>
                <strong>推广披露：</strong>{{ AFFILIATE_DISCLOSURE }}客观排序、兼容性判定与价格核算不受佣金影响。
              </div>

              <details v-if="tocItems.length > 2" class="ct-mobile-toc" data-pagefind-ignore>
                <summary>本页目录（{{ tocItems.length }} 节）</summary>
                <div class="ct-mobile-toc-list">
                  <a
                    v-for="item in tocItems"
                    :key="'m-' + item.id"
                    :href="'#' + item.id"
                    :class="{ 'is-lvl3': item.level === 3 }"
                  >{{ item.text }}</a>
                </div>
              </details>

              <Content />
            </article>

            <aside v-if="tocItems.length > 1" class="ct-toc" aria-label="本页目录" data-pagefind-ignore>
              <div class="ct-toc-title">本页目录</div>
              <a
                v-for="item in tocItems"
                :key="item.id"
                :href="'#' + item.id"
                :class="{ 'is-lvl3': item.level === 3 }"
              >{{ item.text }}</a>
            </aside>
          </div>
        </div>
      </div>
    </main>

    <footer class="ct-footer" role="contentinfo" data-pagefind-ignore>
      <div class="ct-container">
        <div class="ct-footer-grid">
          <div>
            <img src="/logo.svg" alt="clash梯子" width="150" height="33" style="margin-bottom:12px;" />
            <p style="margin:0 0 12px; line-height:1.65;">
              <strong>先看设备，再选订阅。</strong><br />
              聚焦 Clash 客户端、跨平台设备适配、订阅兼容性数据库、故障排查与可追溯的机场品牌研究。
            </p>
            <p style="margin:0; font-size:13px;">
              站长联系：<a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer">@XXFF555333</a>
            </p>
          </div>
          <div>
            <h4>设备与客户端</h4>
            <ul>
              <li><a href="/devices/windows/">Windows 适配</a></li>
              <li><a href="/devices/macos/">macOS 适配</a></li>
              <li><a href="/devices/android/">Android 适配</a></li>
              <li><a href="/devices/ios/">iPhone / iPad</a></li>
              <li><a href="/devices/router/">OpenWrt 软路由</a></li>
              <li><a href="/clients/">全部28款客户端</a></li>
            </ul>
          </div>
          <div>
            <h4>研究与数据库</h4>
            <ul>
              <li><a href="/brands/">34家品牌档案</a></li>
              <li><a href="/brands/guangsuyun/">光速云旗舰研究</a></li>
              <li><a href="/compatibility/">订阅兼容性矩阵</a></li>
              <li><a href="/pricing/">套餐价格对比</a></li>
              <li><a href="/research/">测速与解锁证据库</a></li>
            </ul>
          </div>
          <div>
            <h4>实用工具</h4>
            <ul>
              <li><a href="/tools/compatibility-check/">兼容性检查器</a></li>
              <li><a href="/tools/client-selector/">客户端选择向导</a></li>
              <li><a href="/tools/brand-compare/">品牌横向比较</a></li>
              <li><a href="/tools/plan-matcher/">套餐匹配器</a></li>
              <li><a href="/diagnostics/">交互式故障诊断</a></li>
            </ul>
          </div>
          <div>
            <h4>站点治理</h4>
            <ul>
              <li><a href="/about/">关于本站</a></li>
              <li><a href="/editorial-policy/">编辑与核验标准</a></li>
              <li><a href="/disclosure/">推广关系披露</a></li>
              <li><a href="/privacy/">隐私与本地计算</a></li>
              <li><a href="/disclaimer/">免责声明</a></li>
              <li><a href="/sitemap/">HTML 网站地图</a></li>
            </ul>
          </div>
        </div>

        <div class="ct-footer-bottom">
          <span>© 2026 clash梯子（clashtizi.sbs）· 独立设备适配与网络知识平台，非 Clash / Mihomo 官方站点。</span>
          <span>部分页面含推广链接，均已显著标注。未知数据保持“待核实”，不冒充本站实测。</span>
        </div>
      </div>
    </footer>

    <SearchModal :open="searchOpen" @close="searchOpen = false" />
  </div>
</template>
