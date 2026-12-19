<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  brands,
  clients,
  speedtests,
  GRADE_META,
  GUANGSUYUN_AFF_URL,
  AFFILIATE_DISCLOSURE,
  type CompatGrade,
} from '../data'

const selectedDevice = ref('windows')
const matrixFilter = ref<'featured' | 'all' | 'clash' | 'native' | 'conflict'>('featured')

const deviceDefs = [
  { id: 'windows', label: 'Windows', path: '/devices/windows/', note: '需核对系统版本、CPU架构（x64/ARM64）、系统代理与TUN管理员权限。' },
  { id: 'macos', label: 'macOS', path: '/devices/macos/', note: '区分 Apple Silicon（arm64）与 Intel（x86_64），留意系统网络扩展授权。' },
  { id: 'android', label: 'Android', path: '/devices/android/', note: '安装前核对 APK ABI 架构、VPN 权限提示与后台省电策略。' },
  { id: 'ios', label: 'iPhone', path: '/devices/ios/', note: '区分 App Store 区域、独立软件授权费用与机场订阅权益。' },
  { id: 'linux', label: 'Linux', path: '/devices/linux/', note: '区分桌面发行版与服务器环境，检查 AppImage/DEB/RPM 与权限。' },
  { id: 'router', label: '路由器', path: '/devices/router/', note: 'OpenWrt 需核对固件版本、firewall4/LuCI 依赖、空间及回滚备份。' },
]

const currentDevice = computed(() => deviceDefs.find((d) => d.id === selectedDevice.value)!)
const deviceClients = computed(() =>
  clients.filter((c) => c.platforms.includes(selectedDevice.value)).slice(0, 6)
)

const clashBrandCount = computed(() => brands.filter((b) => b.clientSummary.mentionsClashInClientField).length)
const gsy = computed(() => brands.find((b) => b.brandId === 'guangsuyun'))
const gsyEvidence = computed(() =>
  speedtests.records.filter((r) => r.brand === '光速云').slice(0, 3)
)

const filteredBrands = computed(() => {
  if (matrixFilter.value === 'featured') return brands.filter((b) => b.commercialOrder !== null)
  if (matrixFilter.value === 'clash') return brands.filter((b) => b.clientSummary.mentionsClashInClientField)
  if (matrixFilter.value === 'native') return brands.filter((b) => b.clientSummary.subscriptionStatus === 'native_only')
  if (matrixFilter.value === 'conflict') return brands.filter((b) => b.clientSummary.subscriptionStatus === 'conflict')
  return brands
})

function gradeBadge(grade: string) {
  return GRADE_META[(grade as CompatGrade) || 'G'] || GRADE_META.G
}

const researchCards = [
  { tag: '品牌研究', title: '光速云支持哪些客户端？', desc: '梳理自研客户端、Clash、Shadowrocket资料边界、7条原始套餐记录与历史测速证据。', href: '/brands/guangsuyun/' },
  { tag: '故障排查', title: '订阅导入失败，先查哪一步？', desc: '区分权限限制、格式不兼容、客户端旧内核与本地网络异常四类根因。', href: '/diagnostics/subscription-failed/' },
  { tag: '跨平台', title: 'Windows和macOS能否使用相同配置？', desc: '核心YAML通常相通，但系统代理、TUN权限与文件路径仍需分别核对。', href: '/compatibility/subscriptions/' },
  { tag: '协议真相', title: '支持VLESS就一定能使用Clash吗？', desc: '原版Clash与Mihomo内核差异显著，旧客户端无法直接解析新传输字段。', href: '/compatibility/protocols/' },
  { tag: '订阅权限', title: '自研客户端和第三方订阅有什么区别？', desc: '对比34家品牌资料：明确专属登录无订阅的5家与存在冲突的2家。', href: '/research/subscription-rights/' },
  { tag: '设备限制', title: '不限设备是否意味着不限同时在线？', desc: '核对“安装数量”“并发在线”“IP异常风控”与流量共享四个独立维度。', href: '/compatibility/device-limits/' },
]

const diagShortcuts = [
  { title: '订阅更新失败', desc: '返回超时或空节点', href: '/diagnostics/subscription-failed/' },
  { title: '节点全部超时', desc: 'TLS/时间/DNS排查', href: '/diagnostics/timeout/' },
  { title: '客户端无法启动', desc: '依赖、权限与安全软件', href: '/diagnostics/startup/' },
  { title: '浏览器正常其他异常', desc: '系统代理与TUN差异', href: '/diagnostics/network/' },
  { title: '手机正常电脑异常', desc: '跨设备与局域网核查', href: '/diagnostics/network/' },
  { title: '切换网络后无法连接', desc: 'DNS缓存与IPv6策略', href: '/diagnostics/dns/' },
  { title: '配置格式不兼容', desc: 'YAML与内核版本核对', href: '/diagnostics/config-import/' },
  { title: '流量耗尽或超额', desc: '重置周期与倍率检查', href: '/diagnostics/device-limit/' },
  { title: '设备在线数量限制', desc: '并发会话与绑定规则', href: '/diagnostics/device-limit/' },
]

const homeFaqs = [
  { q: '光速云支持Clash吗？', a: '光速云提供的品牌资料明确提及Clash和Shadowrocket，并同时提供自研客户端。但具体套餐、操作系统、客户端版本及配置格式仍需分别核实，当前没有覆盖全部版本的本站独立安装实测。' },
  { q: '快狸月付套餐可以使用Clash吗？', a: '不能据此认定支持。当前资料将快狸的Clash与Shadowrocket支持明确限定在一次性订阅范围，普通月付档不能直接视为支持，且现有清单缺少对应的一次性价格表。' },
  { q: '购买机场后还需要单独购买客户端吗？', a: '机场订阅提供网络服务权益，客户端承担配置和连接管理。部分客户端开源免费（如Clash Verge Rev、FlClash），部分iOS/macOS商店软件需独立一次性授权（如Shadowrocket、Stash）。' },
  { q: '34家机场里真的只有3家支持Clash吗？', a: '不是。当前“客户端字段明确提及Clash”的3家（光速云、快狸、小明 Cloud）仅代表现有原始资料字段的覆盖情况，绝不等于市场上只有这三家支持Clash。' },
  { q: '本站展示的测速截图可以直接用来排名吗？', a: '不能。2026-08-11批次16张测速图与其他历史截图测试时间、后端带宽及协议不完全一致，均标记为review-required历史单日快照，不用于跨品牌严格排名，也不证明长期稳定或全部解锁。' },
]
</script>

<template>
  <!-- 02 Hero -->
  <section class="ct-hero" aria-labelledby="hero-title">
    <div class="ct-container ct-hero-grid">
      <div>
        <div class="ct-eyebrow">CLASH 设备适配指南</div>
        <h1 id="hero-title" class="ct-hero-h1">
          先看设备，
          <span>再选订阅。</span>
        </h1>
        <p class="ct-hero-sub">
          核对系统、客户端和套餐权限，少走弯路。把设备、内核、订阅格式与真实资料边界放在一起查清楚。
        </p>
        <div class="ct-hero-cta">
          <a href="/tools/compatibility-check/" class="ct-btn ct-btn-primary">检查兼容性</a>
          <a href="/diagnostics/" class="ct-btn ct-btn-secondary">排查故障</a>
        </div>
        <div class="ct-hero-meta ct-num">
          <span><strong>34</strong> 家机场档案</span>
          <span><strong>28</strong> 款客户端实体</span>
          <span><strong>231</strong> 条原始价格记录</span>
          <span><strong>24</strong> 张历史测速/解锁图</span>
        </div>
      </div>

      <div class="ct-hero-visual">
        <img
          src="/images/hero-devices.webp"
          alt="笔记本电脑、智能手机与双天线路由器组合于薄荷绿玻璃阶梯底座上的原创多设备适配主视觉"
          width="1200"
          height="900"
          loading="eager"
          fetchpriority="high"
        />
      </div>
    </div>
  </section>

  <!-- 03 Device Selector -->
  <section class="ct-container" aria-label="核心设备选择器">
    <div class="ct-device-panel">
      <div style="display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:8px; margin-bottom:16px;">
        <h2 style="margin:0; font-size:21px; color:var(--ct-ink);">你正在用什么设备？</h2>
        <span style="font-size:13px; color:var(--ct-muted);">点击切换设备，即时查看客户端候选与订阅核对重点</span>
      </div>

      <div class="ct-device-tabs" role="tablist" aria-label="设备平台">
        <button
          v-for="d in deviceDefs"
          :key="d.id"
          type="button"
          role="tab"
          :aria-selected="selectedDevice === d.id"
          class="ct-device-tab"
          :class="{ 'is-active': selectedDevice === d.id }"
          @click="selectedDevice = d.id"
        >
          <!-- Simple unified line icons -->
          <svg v-if="d.id === 'windows'" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>
          <svg v-else-if="d.id === 'macos'" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="11" rx="2"/><path d="M2 18h20"/></svg>
          <svg v-else-if="d.id === 'android'" viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M10 18h4"/></svg>
          <svg v-else-if="d.id === 'ios'" viewBox="0 0 24 24"><rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 5.5h3"/></svg>
          <svg v-else-if="d.id === 'linux'" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>
          <svg v-else viewBox="0 0 24 24"><rect x="3" y="12" width="18" height="7" rx="2"/><path d="M7 12V6M17 12V6M7 15.5h.01M11 15.5h.01"/></svg>
          <span>{{ d.label }}</span>
        </button>
      </div>

      <div class="ct-device-result">
        <div>
          <div style="font-size:13px; color:var(--ct-primary); font-weight:700; margin-bottom:6px;">
            {{ currentDevice.label }} 资料收录客户端（{{ deviceClients.length }}款常用展示）
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:10px;">
            <a
              v-for="c in deviceClients"
              :key="c.clientId"
              :href="`/clients/${c.clientId}/`"
              style="display:block; padding:11px 13px; border:1px solid var(--ct-border); border-radius:10px; background:var(--ct-cloud);"
            >
              <strong style="display:block; font-size:14px; color:var(--ct-ink);">{{ c.name }}</strong>
              <span style="display:block; font-size:12px; color:var(--ct-muted); margin-top:2px;">
                {{ c.cores.length ? c.cores.join(' / ') : '内核详见档案' }} · {{ c.licenseType === 'paid_store_check' ? '商店收费需核对' : '开源/免费待核' }}
              </span>
            </a>
          </div>
        </div>

        <div style="background:var(--ct-soft-mint); border:1px solid #C9E8DC; border-radius:12px; padding:18px;">
          <strong style="display:block; font-size:15px; color:var(--ct-deep); margin-bottom:6px;">
            {{ currentDevice.label }} 购买前核对重点
          </strong>
          <p style="margin:0 0 12px; font-size:14px; color:var(--ct-body); line-height:1.65;">{{ currentDevice.note }}</p>
          <ul style="margin:0 0 14px; padding-left:18px; font-size:13.5px; color:var(--ct-body); display:grid; gap:4px;">
            <li>确认品牌是否提供第三方订阅而非仅限专属登录</li>
            <li>确认所选具体套餐（月付/一次性）具备订阅权限</li>
            <li>升级客户端前先备份现有配置文件与规则</li>
          </ul>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <a :href="currentDevice.path" class="ct-btn ct-btn-primary ct-btn-sm">进入 {{ currentDevice.label }} 专题</a>
            <a href="/tools/multi-device/" class="ct-btn ct-btn-secondary ct-btn-sm">多设备组合规划</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 04 Editorial Research -->
  <section class="ct-section">
    <div class="ct-container">
      <div class="ct-section-head">
        <div>
          <h2 class="ct-section-title">适配研究</h2>
          <p class="ct-section-desc">从设备、内核、订阅权限与真实限制出发的独立技术专题</p>
        </div>
        <a href="/compatibility/" class="ct-btn ct-btn-secondary ct-btn-sm">查看全部研究 →</a>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1.65fr; gap:24px; align-items:start;" class="ct-research-wrap">
        <div style="border:1px solid var(--ct-border); border-radius:16px; overflow:hidden; background:var(--ct-cloud);">
          <img
            src="/images/editorial-layers.webp"
            alt="设备、客户端、内核与订阅协议四层模块化玻璃结构示意图"
            width="1000"
            height="563"
            loading="lazy"
          />
          <div style="padding:18px;">
            <span class="ct-badge ct-badge-ok" style="margin-bottom:8px;">方法论</span>
            <h3 style="margin:0 0 6px; font-size:17px; color:var(--ct-ink);">四层拆解模型</h3>
            <p style="margin:0; font-size:13.5px; color:var(--ct-muted); line-height:1.6;">
              设备系统 → 客户端软件 → 代理内核 → 套餐订阅权限。任一层不匹配，都会表现为“订阅失败”或“节点超时”。
            </p>
          </div>
        </div>

        <div class="ct-grid-2">
          <a v-for="card in researchCards" :key="card.href" :href="card.href" class="ct-card">
            <span class="ct-badge ct-badge-cond">{{ card.tag }}</span>
            <h3>{{ card.title }}</h3>
            <p>{{ card.desc }}</p>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 05 Brand Compatibility Matrix -->
  <section class="ct-section ct-section-alt">
    <div class="ct-container">
      <div class="ct-section-head">
        <div>
          <h2 class="ct-section-title">品牌兼容性矩阵</h2>
          <p class="ct-section-desc">
            严格区分证据等级（A实测 / B官方 / C资料提及 / D限定套餐 / E冲突 / F不支持 / G待核实），不把未知画成对勾。
          </p>
        </div>
        <div class="ct-chip-group">
          <button type="button" class="ct-chip" :class="{ 'is-active': matrixFilter === 'featured' }" @click="matrixFilter = 'featured'">商业展示 15家</button>
          <button type="button" class="ct-chip" :class="{ 'is-active': matrixFilter === 'clash' }" @click="matrixFilter = 'clash'">字段提及Clash ({{ clashBrandCount }})</button>
          <button type="button" class="ct-chip" :class="{ 'is-active': matrixFilter === 'native' }" @click="matrixFilter = 'native'">专属客户端无订阅 (5)</button>
          <button type="button" class="ct-chip" :class="{ 'is-active': matrixFilter === 'conflict' }" @click="matrixFilter = 'conflict'">资料冲突 (2)</button>
          <button type="button" class="ct-chip" :class="{ 'is-active': matrixFilter === 'all' }" @click="matrixFilter = 'all'">全部 34家</button>
        </div>
      </div>

      <div class="ct-table-wrap">
        <table class="ct-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>证据等级</th>
              <th>Clash资料字段</th>
              <th>自研/专属</th>
              <th>协议记载</th>
              <th>设备条件</th>
              <th>资料说明</th>
              <th>档案</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in filteredBrands" :key="b.brandId">
              <td>
                <strong style="color:var(--ct-ink);">{{ b.name }}</strong>
                <div v-if="b.commercialOrder" style="font-size:11.5px; color:var(--ct-muted);">展示序 {{ String(b.commercialOrder).padStart(2, '0') }}</div>
                <div v-else-if="b.commercialStatus === 'historical_archive'" style="font-size:11.5px; color:var(--ct-warn);">历史档案</div>
              </td>
              <td>
                <span class="ct-badge" :class="gradeBadge(b.clientSummary.compatibilityGrade).cls">
                  <span>{{ gradeBadge(b.clientSummary.compatibilityGrade).icon }}</span>
                  <span>{{ b.clientSummary.compatibilityGrade }} · {{ gradeBadge(b.clientSummary.compatibilityGrade).short }}</span>
                </span>
              </td>
              <td>
                <span v-if="b.brandId === 'kuaili'" class="ct-badge ct-badge-warn">△ 仅限一次性</span>
                <span v-else-if="b.clientSummary.mentionsClashInClientField" class="ct-badge ct-badge-cond">◐ 资料提及</span>
                <span v-else class="ct-badge ct-badge-muted">? 未明确</span>
              </td>
              <td>{{ b.clientSummary.mentionsNativeClient ? '提及' : '待核' }}</td>
              <td>{{ b.protocols.length ? b.protocols.join(' / ') : '未给出' }}</td>
              <td>{{ b.deviceLimit || '待核实' }}</td>
              <td style="min-width:220px; max-width:340px; font-size:13px; color:var(--ct-muted);">
                {{ b.clientSummary.rawText || b.clientSummary.note }}
              </td>
              <td><a :href="`/brands/${b.slug}/`" style="font-weight:600; white-space:nowrap;">详情 →</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style="margin:12px 0 0; font-size:12.5px; color:var(--ct-muted);">
        注：上方“商业展示15家”顺序按项目指定展示序排列；客观筛选与价格排序不受推广关系影响。“字段提及Clash”仅反映当前原始资料字段覆盖情况，不代表市场上仅3家支持Clash。
      </p>
    </div>
  </section>

  <!-- 06 Guangsuyun Flagship Spotlight -->
  <section class="ct-section" v-if="gsy">
    <div class="ct-container">
      <div class="ct-spotlight">
        <div class="ct-spotlight-grid">
          <div>
            <span class="ct-badge ct-badge-ok" style="margin-bottom:12px;">本站主推品牌 · 旗舰研究</span>
            <h2 style="margin:0 0 10px; font-size:clamp(24px,2.8vw,32px); color:var(--ct-ink); line-height:1.25;">
              光速云支持哪些客户端？<br />从设备、订阅和套餐权限开始核对
            </h2>
            <p style="margin:0 0 16px; font-size:15px; line-height:1.7; color:var(--ct-body);">
              资料记载 2020 年运营，采用 IEPL/IPLC 相关专线资料与 VLESS/Shadowsocks 节点记录；明确提及自研客户端、Clash 与 Shadowrocket，但覆盖全部系统与客户端版本的本站独立实测尚未完成。
            </p>
            <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; margin-bottom:18px;" class="ct-num">
              <div style="background:#FFF; border:1px solid var(--ct-border); border-radius:10px; padding:12px;">
                <div style="font-size:12px; color:var(--ct-muted);">轻量版（年付折算）</div>
                <strong style="font-size:18px; color:var(--ct-ink);">99元/年</strong>
                <div style="font-size:12px; color:var(--ct-muted);">69GB/月 · 折合 8.25元/月</div>
              </div>
              <div style="background:#FFF; border:1px solid var(--ct-border); border-radius:10px; padding:12px;">
                <div style="font-size:12px; color:var(--ct-muted);">极速版（月付）</div>
                <strong style="font-size:18px; color:var(--ct-ink);">25元/月</strong>
                <div style="font-size:12px; color:var(--ct-muted);">168GB/月 · 全球IPLC</div>
              </div>
              <div style="background:#FFF; border:1px solid var(--ct-border); border-radius:10px; padding:12px;">
                <div style="font-size:12px; color:var(--ct-muted);">致敬斯诺克147</div>
                <strong style="font-size:18px; color:var(--ct-ink);">147元/次</strong>
                <div style="font-size:12px; color:var(--ct-muted);">247GB 一次性总量</div>
              </div>
              <div style="background:#FFF; border:1px solid var(--ct-border); border-radius:10px; padding:12px;">
                <div style="font-size:12px; color:var(--ct-muted);">定制版（按需）</div>
                <strong style="font-size:18px; color:var(--ct-ink);">680元/月</strong>
                <div style="font-size:12px; color:var(--ct-muted);">500GB/月 · 需客服确认</div>
              </div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
              <a href="/brands/guangsuyun/" class="ct-btn ct-btn-primary">阅读万字深度研究</a>
              <a
                :href="GUANGSUYUN_AFF_URL"
                target="_blank"
                rel="nofollow sponsored noopener"
                class="ct-btn ct-btn-secondary"
              >访问推广入口（优惠码 AMM）↗</a>
            </div>
            <div style="font-size:12.5px; color:var(--ct-muted);">
              推广披露：{{ AFFILIATE_DISCLOSURE }}综合清单另有 34/68/138 元月付记录，当前在售状态待核实。
            </div>
          </div>

          <div>
            <div style="font-size:13px; font-weight:700; color:var(--ct-ink); margin-bottom:10px;">
              保留的历史测速与解锁截图（review-required）
            </div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:12px;">
              <a v-for="ev in gsyEvidence" :key="ev.evidenceId" href="/research/performance/" class="ct-ev-card" style="text-decoration:none;">
                <img :src="ev.publicImage" :alt="`光速云 ${ev.testedAt.slice(0,10)} 测试截图`" :width="ev.width || 300" :height="ev.height || 375" loading="lazy" />
                <div class="ct-ev-card-body" style="padding:8px; font-size:11.5px;">
                  <strong>{{ ev.testedAt.slice(0, 10) }}</strong>
                  {{ ev.protocolDisplayed }}
                </div>
              </a>
            </div>
            <div style="font-size:12.5px; color:var(--ct-muted); line-height:1.6; background:#FFF; border:1px solid var(--ct-border); border-radius:10px; padding:12px;">
              <strong>证据边界：</strong>截图仅反映当次测试环境与时间点（含 0B 异常节点及域名打码项），不代表长期稳定性、全部套餐权限或所有 AI/流媒体当前均可用。
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 07 Quick Diagnostics -->
  <section class="ct-section ct-section-alt">
    <div class="ct-container">
      <div class="ct-section-head">
        <div>
          <h2 class="ct-section-title">故障快速诊断</h2>
          <p class="ct-section-desc">一次只改一个条件，先备份配置，不上传日志与订阅地址</p>
        </div>
        <a href="/diagnostics/" class="ct-btn ct-btn-primary ct-btn-sm">打开分支诊断助手 →</a>
      </div>
      <div class="ct-grid-3">
        <a v-for="d in diagShortcuts" :key="d.title" :href="d.href" class="ct-card">
          <h3 style="margin-top:0;">{{ d.title }}</h3>
          <p>{{ d.desc }} →</p>
        </a>
      </div>
    </div>
  </section>

  <!-- 08 Decision Tools -->
  <section class="ct-section">
    <div class="ct-container">
      <div class="ct-section-head">
        <div>
          <h2 class="ct-section-title">选购与消费决策工具</h2>
          <p class="ct-section-desc">全部在浏览器本地计算，先验证兼容性条件，再比较价格与流量</p>
        </div>
        <a href="/tools/" class="ct-btn ct-btn-secondary ct-btn-sm">查看全部 12 款工具 →</a>
      </div>
      <div class="ct-grid-4">
        <a href="/tools/compatibility-check/" class="ct-card"><span class="ct-badge ct-badge-ok">核心</span><h3>订阅兼容性检查器</h3><p>选择设备、客户端与品牌套餐，查看依据与未知项。</p></a>
        <a href="/tools/plan-matcher/" class="ct-card"><span class="ct-badge ct-badge-cond">决策</span><h3>套餐匹配器</h3><p>必须支持 Clash 时严格过滤未知与冲突品牌。</p></a>
        <a href="/tools/brand-compare/" class="ct-card"><span class="ct-badge ct-badge-cond">横向</span><h3>品牌横向比较</h3><p>2–4 家品牌按字段并排对照，差异高亮。</p></a>
        <a href="/tools/traffic-calculator/" class="ct-card"><span class="ct-badge ct-badge-muted">核算</span><h3>流量与价格计算器</h3><p>月付/年付/一次性总量覆盖期与公式透明展示。</p></a>
      </div>
    </div>
  </section>

  <!-- 09 FAQ -->
  <section class="ct-section ct-section-alt">
    <div class="ct-container" style="max-width:900px;">
      <div class="ct-section-head">
        <div>
          <h2 class="ct-section-title">常见问题</h2>
          <p class="ct-section-desc">Answer-First 直接回答与数据边界说明（与 FAQPage 结构化数据逐字一致）</p>
        </div>
      </div>
      <div class="ct-faq-list">
        <details v-for="(item, idx) in homeFaqs" :key="item.q" class="ct-faq-item" :open="idx === 0">
          <summary>{{ item.q }}</summary>
          <div class="ct-faq-body">{{ item.a }}</div>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
@media (max-width: 960px) {
  .ct-research-wrap { grid-template-columns: 1fr !important; }
}
</style>
