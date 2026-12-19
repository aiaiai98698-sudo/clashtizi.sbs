import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DOCS = path.join(ROOT, 'docs')
const DATA = path.join(ROOT, 'data')
const TODAY = '2026-12-19'
const SITE = 'https://clashtizi.sbs'
const GSY_AFF = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y'
const DISCLOSURE = '含推广链接，通过链接注册可能为本站带来佣金。'

const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(DATA, rel), 'utf-8'))

const brands = readJson('brands/brands.json')
const clients = readJson('clients/clients.json')
const protocols = readJson('protocols/protocols.json')
const speedtests = readJson('evidence/speedtests.json')
const aiTools = readJson('ai/ai-tools.json')
const shortDrama = readJson('ai/short-drama.json')
const freeResources = readJson('resources/free-resources.json')
const rawPlans = readJson('plans/raw-plans.json')

const GRADE_TXT = {
  A: '本站实测通过',
  B: '官方资料明确',
  C: '资料明确提及',
  D: '指定条件/套餐',
  E: '资料存在冲突',
  F: '明确不支持',
  G: '信息不足待核实',
}

function escYaml(s) {
  return JSON.stringify(String(s || '').replace(/\s+/g, ' ').trim())
}

function safeMdCell(s) {
  return String(s ?? '—')
    .replace(/\|/g, '｜')
    .replace(/\r?\n/g, ' ')
    .replace(/\*\*/g, '')
    .trim()
}

function safeInlineText(s) {
  // Prevent stray bare URLs touching CJK punctuation and prevent unparsed bold markers
  return String(s || '')
    .replace(/https?:\/\/[^\s`<>()\[\]"'）)，。；、】【]+/g, (u) => {
      const clean = u.replace(/[.,;:!?]+$/, '')
      return `\`${clean}\``
    })
    .replace(/\*\*/g, '')
    .trim()
}

const PILLARS_DIR = path.join(ROOT, 'content', 'pillars')

function relToPillarKey(relPath) {
  return relPath.replace(/\.md$/, '').replace(/\/index$/, '__index').replace(/\//g, '__')
}

function loadPillarAddon(relPath) {
  const key = relToPillarKey(relPath)
  const candidates = [key]
  if (key.endsWith('__index')) {
    const shortKey = key.replace(/__index$/, '')
    if (shortKey) candidates.push(shortKey)
  }
  for (const cand of candidates) {
    const mdPath = path.join(PILLARS_DIR, `${cand}.md`)
    if (fs.existsSync(mdPath)) {
      const md = fs.readFileSync(mdPath, 'utf-8').trim()
      const faqPath = path.join(PILLARS_DIR, `${cand}.faq.json`)
      let faqs = []
      if (fs.existsSync(faqPath)) {
        try { faqs = JSON.parse(fs.readFileSync(faqPath, 'utf-8')) } catch {}
      }
      return { md, faqs }
    }
  }
  return { md: '', faqs: [] }
}

function mergeJsonLd(existing, extraFaqSchema) {
  if (!extraFaqSchema) return existing
  const arr = !existing ? [] : Array.isArray(existing) ? existing.slice() : [existing]
  // Replace existing FAQPage if pillar provides expanded synced FAQ list
  const filtered = arr.filter((x) => !(x && x['@type'] === 'FAQPage'))
  filtered.push(extraFaqSchema)
  return filtered.length === 1 ? filtered[0] : filtered
}

function dedupH2AgainstExisting(existingBody, addonMd) {
  const existingH2 = new Set(
    Array.from(existingBody.matchAll(/^##\s+(.+)$/gm)).map((m) => m[1].trim())
  )
  return addonMd.replace(/^##\s+(.+)$/gm, (full, title) => {
    const clean = title.trim()
    if (existingH2.has(clean)) {
      return `## ${clean}（深度扩展）`
    }
    existingH2.add(clean)
    return full
  })
}

function writePage(relPath, fm, body) {
  const full = path.join(DOCS, relPath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  const addon = loadPillarAddon(relPath)
  let finalBody = body.trim()
  let finalFm = { ...fm }
  if (addon.md) {
    const safeAddon = dedupH2AgainstExisting(finalBody, addon.md)
    finalBody += '\n\n' + safeAddon
    if (addon.faqs && addon.faqs.length) {
      finalBody += '\n\n## 深度FAQ：高频实战问答（AEO直接答案）\n\n' + renderFaqSection(addon.faqs)
      finalFm.jsonLd = mergeJsonLd(finalFm.jsonLd, faqSchema(addon.faqs))
    }
  }
  const yamlLines = ['---']
  for (const [k, v] of Object.entries(finalFm)) {
    if (v === undefined || v === null) continue
    if (typeof v === 'object') {
      yamlLines.push(`${k}: ${JSON.stringify(v)}`)
    } else if (typeof v === 'boolean' || typeof v === 'number') {
      yamlLines.push(`${k}: ${v}`)
    } else {
      yamlLines.push(`${k}: ${escYaml(v)}`)
    }
  }
  yamlLines.push('---', '')
  // Convert markdown [label](url){rel="..." target="..."} inline attrs into real HTML <a> tags
  const withAffHtml = finalBody.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)\{rel="([^"]+)"\s+target="([^"]+)"\}/g,
    (_m, label, url, rel, target) => `<a href="${url}" rel="${rel}" target="${target}">${label}</a>`
  )
  // Convert any remaining markdown **bold** safely to <strong>...</strong> so CJK punctuation never breaks bold parsing
  const sanitizedBody = withAffHtml.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
  fs.writeFileSync(full, yamlLines.join('\n') + sanitizedBody + '\n', 'utf-8')
}

function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: String(f.question || f.q).trim(),
      acceptedAnswer: { '@type': 'Answer', text: String(f.answer || f.a).trim() },
    })),
  }
}

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function safeFaqAnswerHtml(s) {
  // Wrap any URLs in <code> so they never appear as bare URLs adjacent to CJK punctuation inside raw HTML blocks
  const raw = String(s || '').replace(/\*\*/g, '').trim()
  return escapeHtml(raw).replace(
    /https?:\/\/[^\s<>()"'）)，。；、】【]+/g,
    (u) => {
      const clean = u.replace(/[.,;:!?]+$/, '')
      const tail = u.slice(clean.length)
      return `<code>${clean}</code>${tail}`
    }
  )
}

function renderFaqSection(faqs) {
  return faqs
    .map(
      (f) => `<details class="ct-faq-item">
<summary>${escapeHtml(String(f.question || f.q).replace(/\*\*/g, '').trim())}</summary>
<div class="ct-faq-body">${safeFaqAnswerHtml(f.answer || f.a)}</div>
</details>`
    )
    .join('\n\n')
}

// Track generated HTML sitemap groups
const sitemapGroups = []

// ---------------------------------------------------------------------------
// 1. HOME & 404
// ---------------------------------------------------------------------------
const homeFaqs = [
  { q: '光速云支持Clash吗？', a: '光速云提供的品牌资料明确提及Clash和Shadowrocket，并同时提供自研客户端。但具体套餐、操作系统、客户端版本及配置格式仍需分别核实，当前没有覆盖全部版本的本站独立安装实测。' },
  { q: '快狸月付套餐可以使用Clash吗？', a: '不能据此认定支持。当前资料将快狸的Clash与Shadowrocket支持明确限定在一次性订阅范围，普通月付档不能直接视为支持，且现有清单缺少对应的一次性价格表。' },
  { q: '购买机场后还需要单独购买客户端吗？', a: '机场订阅提供网络服务权益，客户端承担配置和连接管理。部分客户端开源免费（如Clash Verge Rev、FlClash），部分iOS/macOS商店软件需独立一次性授权（如Shadowrocket、Stash）。' },
  { q: '34家机场里真的只有3家支持Clash吗？', a: '不是。当前“客户端字段明确提及Clash”的3家（光速云、快狸、小明 Cloud）仅代表现有原始资料字段的覆盖情况，绝不等于市场上只有这三家支持Clash。' },
  { q: '本站展示的测速截图可以直接用来排名吗？', a: '不能。2026-08-11批次16张测速图与其他历史截图测试时间、后端带宽及协议不完全一致，均标记为review-required历史单日快照，不用于跨品牌严格排名，也不证明长期稳定或全部解锁。' },
]

writePage(
  'index.md',
  {
    layout: 'home',
    seoTitle: 'clash梯子 - Clash客户端、机场推荐与订阅兼容性指南',
    description:
      '查询Windows、macOS、Android、iPhone及路由器适用的Clash客户端，比较机场订阅条件、品牌套餐与设备限制，查看使用教程、故障排查和可追溯的研究资料。',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'clash梯子',
        alternateName: 'CLASH TIZI',
        url: SITE + '/',
        inLanguage: 'zh-CN',
        description: '先看设备，再选订阅。Clash客户端、设备适配、订阅兼容性与机场品牌研究平台。',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'clash梯子',
        url: SITE + '/',
        logo: SITE + '/logo.svg',
      },
      faqSchema(homeFaqs),
    ],
  },
  '# 先看设备，再选订阅。\n'
)

writePage(
  '404.md',
  {
    seoTitle: '页面未找到｜clash梯子',
    description: '你访问的页面不存在或已迁移，可返回首页、使用站内搜索或查看HTML网站地图。',
    noindex: true,
    breadcrumb: '404',
  },
  `# 页面未找到（404）

你要访问的地址不存在、已被合并或暂未发布。

- 返回 [clash梯子首页](/)
- 查看 [HTML 网站地图](/sitemap/)
- 使用顶部搜索（快捷键 \`Ctrl+K\` / \`⌘K\`）检索品牌、客户端或故障现象
- 进入 [订阅兼容性检查器](/tools/compatibility-check/) 或 [交互式故障诊断](/diagnostics/)
`
)

// ---------------------------------------------------------------------------
// 2. DEVICES HUB & 7 PLATFORM PAGES
// ---------------------------------------------------------------------------
const devicePages = [
  {
    slug: 'windows',
    name: 'Windows',
    title: 'Windows Clash客户端与设备适配指南',
    desc: '梳理Windows平台可用的Clash Verge Rev、FlClash、v2rayN、Clash Mi等软件资料、架构核对与系统代理/TUN注意事项。',
    checks: ['确认 Windows 10/11 版本与 CPU 架构（x64 或 ARM64）', '桌面安装通常需核对 WebView2 / VC++ 运行库依赖', '系统代理与 TUN 模式行为不同，开启 TUN 前先备份原配置', '卸载或升级旧版 Clash for Windows 前先导出 YAML 与规则文件'],
  },
  {
    slug: 'macos',
    name: 'macOS',
    title: 'macOS Clash客户端与Apple Silicon适配指南',
    desc: '整理macOS平台区分Apple Silicon（arm64）与Intel（x86_64）的客户端清单、DMG/PKG安装核对与权限要点。',
    checks: ['先在“关于本机”确认芯片类型（M系列 arm64 或 Intel x86_64）', '仅从官方 GitHub Release 或合法 Mac App Store 获取安装包', '留意 macOS 网络扩展与系统代理授权弹窗，避免关闭 SIP 等系统安全机制', '多端共用的订阅链接可能仍需微调路径与 DNS 配置'],
  },
  {
    slug: 'android',
    name: 'Android',
    title: 'Android 安卓代理客户端与APK架构适配指南',
    desc: '覆盖v2rayNG、FlClash、Clash Meta for Android、NekoBox与sing-box for Android的平台资料与权限说明。',
    checks: ['区分 APK ABI 架构（arm64-v8a / armeabi-v7a / universal）', '首次连接会申请系统 VPN 权限，属于代理接管正常机制', '检查手机厂商后台省电/清理策略，防止息屏断连', '核对包名与开发者签名，远离来源不明的修改版 APK'],
  },
  {
    slug: 'ios',
    name: 'iPhone / iPad',
    title: 'iPhone与iPad苹果代理客户端选择与授权说明',
    desc: '对比Shadowrocket、Stash、Quantumult X、Surge 5与Hiddify等iOS客户端的商店授权条件、系统要求与订阅权限区别。',
    checks: ['机场订阅权益与 App Store 软件付费授权相互独立，分开计费', '不同地区 App Store 上架状态、价格与内购条件存在差异', '不建议使用来路不明的共享 Apple ID，注意隐私与账号锁死风险', '切换或更新订阅前先确认品牌是否支持该客户端配置格式'],
  },
  {
    slug: 'linux',
    name: 'Linux',
    title: 'Linux 代理客户端与桌面/主机适配指南',
    desc: '整理Clash Verge Rev、v2rayN、FlClash、v2rayA与sing-box在Linux桌面及无头环境下的发行版与权限要点。',
    checks: ['确认发行版系（Debian/Ubuntu、Fedora/RHEL、Arch）与 CPU 架构', '区分 AppImage、DEB、RPM 与二进制核心，不可混用安装包', '无图形界面环境优先使用服务模式或 Web UI 管理（如 v2rayA）', '修改系统代理或 iptables/nftables 路由规则前保留回滚脚本'],
  },
  {
    slug: 'router',
    name: '路由器 (OpenWrt)',
    title: 'OpenWrt 软路由客户端适配（OpenClash/PassWall2/Nikki/HomeProxy）',
    desc: '梳理软路由插件与固件版本、firewall4、LuCI、闪存空间和配置回滚的关键检查项目。',
    checks: ['确认固件发行分支（OpenWrt / ImmortalWrt）及防火墙（fw3 / fw4）', '检查路由器 CPU 架构、可用闪存空间与内核模块依赖', '操作前务必导出完整固件配置备份，避免断网无法恢复管理后台', '家庭多设备共享出口时须关注套餐并发限制与后台流量消耗'],
  },
]

const deviceLinks = []
writePage(
  'devices/index.md',
  {
    seoTitle: '设备适配中心：按Windows/macOS/Android/iPhone/Linux/路由器选客户端',
    description: '从你的设备操作系统出发查询适用客户端、内核与订阅核对清单，并提供多设备组合规划入口。',
    updatedAt: TODAY,
    sourceRef: 'SRC-05',
    breadcrumb: '设备适配',
    wide: true,
  },
  `# 设备适配中心

先确认你的设备与操作系统，再匹配客户端软件、代理内核和机场套餐订阅权限。本站不默认推荐“单一万能软件”，而是按平台边界给出可核查的候选列表。

<div class="ct-grid-3" style="margin:20px 0;">
${devicePages
  .map(
    (d) => `<a href="/devices/${d.slug}/" class="ct-card"><h3>${d.name}</h3><p>${d.desc}</p></a>`
  )
  .join('\n')}
</div>

## 多设备组合规划

如果你同时使用电脑、手机或软路由，建议直接打开组合规划器识别跨平台统一客户端与独立软件授权差异。

<MultiDevicePlanner />
`
)
deviceLinks.push({ title: '设备适配中心', href: '/devices/' })

for (const d of devicePages) {
  const matchedClients = clients.filter((c) => c.platforms.includes(d.slug))
  const rows = matchedClients
    .map(
      (c) =>
        `| [${c.name}](/clients/${c.clientId}/) | ${safeMdCell(c.cores.join(' / ') || '详见档案')} | ${c.licenseType === 'paid_store_check' ? '商店收费需核对' : '开源/免费核对'} | ${safeMdCell(c.researchFocus)} |`
    )
    .join('\n')

  writePage(
    `devices/${d.slug}/index.md`,
    {
      seoTitle: d.title,
      description: d.desc,
      updatedAt: TODAY,
      sourceRef: 'SRC-05',
      breadcrumb: d.name,
      evidenceStatus: '基于客户端知识库 SRC-05，非全版本实测',
    },
    `# ${d.title}

${d.desc}

## ${d.name} 资料收录客户端清单（共 ${matchedClients.length} 款）

| 客户端 | 关联内核 | 授权提示 | 重点研究方向 |
|---|---|---|---|
${rows}

## 购买与安装前核对要点

${d.checks.map((c) => `- ${c}`).join('\n')}

## 下一步行动

- 前往 [订阅兼容性检查器](/tools/compatibility-check/) 核对你选定的机场与套餐权限
- 需要同时配置多端？使用 [多设备组合适配规划](/devices/multiple-devices/)
- 遇到导入失败或节点超时？打开 [交互式故障诊断](/diagnostics/)
`
  )
  deviceLinks.push({ title: `${d.name} 适配`, href: `/devices/${d.slug}/` })
}

writePage(
  'devices/multiple-devices/index.md',
  {
    seoTitle: '多设备组合适配：跨平台客户端与并发使用条件核对',
    description: '支持同时勾选Windows、macOS、Android、iPhone、Linux与路由器，识别跨平台软件与品牌同时在线限制。',
    updatedAt: TODAY,
    sourceRef: 'SRC-05',
    breadcrumb: '多设备组合',
    wide: true,
  },
  `# 多设备组合适配规划

很多用户会在购买机场后才发现：电脑能用但手机需要额外买软件授权，或者“不限设备”却因多端同时在线触发限制。使用下方工具先核对设备组合。

<MultiDevicePlanner />

## 核心概念区分

| 维度 | 含义 | 常见误区 |
|---|---|---|
| 可安装设备数 | 允许在多少台设备导入配置 | 误认为等于无限同时在线 |
| 同时在线会话 | 同一时刻允许连接节点的终端数 | 忘记路由器挂机与手机蜂窝IP并发 |
| 软件授权范围 | 客户端本身是否跨平台免费 | 误以为买一次机场就包含 iOS 商店软件 |
| 订阅格式兼容 | 不同设备软件是否读取相同配置 | 将 Base64 或 JSON 直接导入仅认 YAML 的端 |

延伸阅读：[品牌兼容性矩阵](/compatibility/) · [不限设备与同时在线的区别](/compatibility/device-limits/)
`
)
deviceLinks.push({ title: '多设备组合适配', href: '/devices/multiple-devices/' })
sitemapGroups.push({ title: '设备适配', items: deviceLinks })

// ---------------------------------------------------------------------------
// 3. CLIENTS HUB & 28 CLIENT PROFILES
// ---------------------------------------------------------------------------
const clientLinks = [{ title: '客户端知识中心（28款）', href: '/clients/' }]
writePage(
  'clients/index.md',
  {
    seoTitle: '代理客户端大全（28款）：Clash/Mihomo/v2rayN/Shadowrocket跨平台对照',
    description: '完整收录28个归并后的客户端实体档案，按平台、内核、授权方式与官方入口整理，区分软件本身与机场订阅服务。',
    updatedAt: TODAY,
    sourceRef: 'SRC-05',
    breadcrumb: '客户端',
    wide: true,
  },
  `# 客户端知识中心（共 ${clients.length} 款实体档案）

客户端是负责**配置管理与本地连接**的软件，与**机场订阅服务**、**代理内核**和**传输协议**是四个不同实体。本站仅登记官方项目或合法应用商店线索，不提供破解版、盗版或共享账号。

## 按条件快速筛选客户端

<ClientSelector />

## 全部 28 款客户端实体总表

| 编号 | 客户端 | 资料记载平台 | 关联内核 | 授权提示 | 重点研究方向 |
|---|---|---|---|---|---|
${clients
  .map(
    (c) =>
      `| ${String(c.order).padStart(2, '0')} | [${c.name}](/clients/${c.clientId}/) | ${safeMdCell(c.platformsRaw)} | ${safeMdCell(c.cores.join(' / ') || '详见档案')} | ${c.licenseType === 'paid_store_check' ? '商店付费核对' : '开源/免费核对'} | ${safeMdCell(c.researchFocus)} |`
  )
  .join('\n')}
`
)

for (const c of clients) {
  const safeOfficial = c.officialUrl && /^https?:\/\//.test(c.officialUrl)
    ? `[查看官方项目或商店入口](${c.officialUrl}){rel="noopener noreferrer" target="_blank"}`
    : '待补充已核验官方入口'
  const cFaqs = (c.faqs || []).slice(0, 3)

  writePage(
    `clients/${c.clientId}/index.md`,
    {
      seoTitle: `${c.name} 客户端指南：支持平台、内核条件与订阅核对`,
      description: c.metaDescription || `了解 ${c.name} 的支持平台、核心能力、官方入口与订阅兼容性注意事项。`,
      updatedAt: TODAY,
      sourceRef: 'SRC-05',
      breadcrumb: c.name,
      evidenceStatus: '资料级档案（未执行本站全平台安装测试）',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: c.name,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: c.platformsRaw,
          url: `${SITE}/clients/${c.clientId}/`,
          description: c.answerFirst || c.features,
        },
        ...(cFaqs.length ? [faqSchema(cFaqs)] : []),
      ],
    },
    `# ${c.name} 客户端档案与适配指南

> **直接结论（Answer-First）：**${safeInlineText(c.answerFirst || c.features)}

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | \`${c.clientId}\` |
| 平台范围 | ${safeMdCell(c.platformsRaw)} |
| 关联内核 | ${safeMdCell(c.cores.join(' / ') || '需以官方发布说明为准')} |
| 涉及协议 | ${safeMdCell(c.protocolsMentioned.join(' / ') || '依选用内核与版本而定')} |
| 配置格式 | ${safeMdCell(c.configFormats.join(' / ') || '需核对官方文档')} |
| 授权方式提示 | ${c.licenseType === 'paid_store_check' ? '应用商店付费/内购需按地区核对，与机场订阅分开计费' : '开源项目或免费工具，请以官方许可证为准'} |
| 资料来源入口 | ${safeOfficial} |
| 检查说明 | ${safeMdCell(c.checkedNote || '待发布前核验')} |

## 核心功能与研究方向

- **功能事实记录：**${safeInlineText(c.features || '详见官方发布说明。')}
- **独立研究重点：**${safeInlineText(c.researchFocus || '订阅兼容性与配置管理')}
- **边界提醒：**机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。

${
  cFaqs.length
    ? `## 常见问题\n\n${renderFaqSection(cFaqs)}`
    : ''
}

## 相关工具与延伸

- [用兼容性检查器验证 ${c.name} 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)
`
  )
  clientLinks.push({ title: c.name, href: `/clients/${c.clientId}/` })
}
sitemapGroups.push({ title: '客户端知识中心', items: clientLinks })

// ---------------------------------------------------------------------------
// 4. BRANDS HUB & 34 BRAND PROFILES (GUANGSUYUN FLAGSHIP!)
// ---------------------------------------------------------------------------
const brandLinks = [{ title: '品牌研究总览（34家）', href: '/brands/' }]
writePage(
  'brands/index.md',
  {
    seoTitle: '机场品牌数据库（34家）：客户端兼容性、套餐价格与证据等级对照',
    description: '完整收录34家机场品牌档案（15家指定商业展示＋19家其他收录含4家历史档案），按A–G证据等级与原始价格记录透明展示。',
    updatedAt: TODAY,
    sourceRef: 'SRC-02',
    breadcrumb: '品牌研究',
    hasAffiliate: true,
    wide: true,
  },
  `# 机场品牌研究数据库（共 34 家）

本站将 34 家机场品牌按原始资料逐条建档，其中 15 家按指定商业展示顺序排列，4 家（宇宙云、灵动云、浪网、边缘节点）作为历史档案保留。所有客观兼容性筛选、价格比较与证据等级**不受推广佣金影响**。

<BrandMatrixTable />

## 证据等级说明（A–G）

| 等级 | 含义 | 本站当前使用说明 |
|---|---|---|
| A | 本站真实测试通过 | 当前无覆盖全OS/全版本的安装实测，严禁冒充 |
| B | 官方资料明确 | 须具备可追溯官方文档截图或公告 |
| C | 品牌资料明确提及 | 如光速云、小明 Cloud，具体套餐与版本仍待核实 |
| D | 指定条件或部分套餐支持 | 如快狸仅限一次性订阅，普通月付不可判支持 |
| E | 资料存在冲突 | 如无忧链接、Firefly，待人工核对前不判兼容 |
| F | 明确不支持第三方订阅 | 如隐形人、灵猫网络、闪跃、全球云、SOGO云 |
| G | 信息不足待核实 | 保留未知状态，绝不画绿色对勾 |
`
)

for (const b of brands) {
  const isGsy = b.brandId === 'guangsuyun'
  const cs = b.clientSummary
  const gLabel = GRADE_TXT[cs.compatibilityGrade] || '信息不足待核实'
  const safePlansRows = (b.plans || []).length
    ? b.plans
        .map(
          (p) =>
            `| ${safeMdCell(p.planName)} | ${safeMdCell(p.priceText || '—')} | ${safeMdCell(p.trafficText || '缺失')} | ${p.trafficScope === 'total' ? '一次性总额' : p.trafficScope === 'yearly_total' ? '全年总量' : p.trafficScope === 'monthly' ? '每月' : '待核'} | ${p.isHistorical ? '历史档案' : p.comparableStatus === 'raw_extracted' ? '可比记录' : '待核实'} |`
        )
        .join('\n')
    : '| 暂无可提取表格记录 | — | — | — | 待核实 |'

  const affBlock =
    b.brandId === 'guangsuyun'
      ? `> **商业推广入口（含披露）：**${DISCLOSURE} [前往光速云推广注册入口（优惠码 AMM）](${GSY_AFF}){rel="nofollow sponsored noopener" target="_blank"}`
      : b.commercialStatus === 'historical_archive'
        ? '> **历史档案提示：**该品牌在原始资料中作为历史档案处理，当前运营状态与官网归属均未核验，本站不提供现行推广跳转。'
        : b.officialEntry && !b.officialEntry.startsWith('https://https://') && cs.compatibilityGrade !== 'E'
          ? `> **原始入口记录（归属与有效性待发布前核验）：**\`${b.officialEntry}\`。${DISCLOSURE} 在入口完成核验前，优先建议核对套餐条款与客户端权限。`
          : '> **入口状态：**当前原始记录存在重复/冲突或缺失，已暂停直接跳转，仅保留站内档案供查证。'

  const bFaqs = (b.faqs || []).slice(0, 6)
  const bEv = speedtests.records.filter((r) => r.brand === b.name)

  // Extra flagship research monograph for Guangsuyun
  const flagshipDeepSection = isGsy
    ? `
## 深度研究：设备、客户端与订阅权限全维核查

### 1. 自研客户端与第三方订阅差异
光速云在专项资料与综合清单中同时提及了**自研客户端**以及 **Clash、Shadowrocket** 等第三方客户端。两者在使用体验与迁移成本上的核心差异如下：

- **自研客户端**：通常主打登录即用、降低新手导入门槛，适合只希望在单台设备快速开启连接的用户；但客户端闭源特性、更新节奏及自定义分流规则灵活度受品牌方控制。
- **第三方通用客户端（Clash / Mihomo / Shadowrocket）**：将节点管理权与连接规则保留在用户本地，便于跨品牌迁移、多设备规则统一与精细化排查；前提是所选**具体套餐**必须提供合法有效的第三方订阅链接，且本地内核版本支持订阅内的协议字段。

### 2. 六大操作系统使用条件核查

| 平台 | 常见候选客户端 | 必须核对的关键条件 | 当前证据状态 |
|---|---|---|---|
| Windows | Clash Verge Rev / FlClash / v2rayN | x64/ARM64架构、WebView2依赖、系统代理与TUN管理员权限 | G（待实测） |
| macOS | Clash Verge Rev / FlClash / Stash | Apple Silicon 与 Intel 区分、网络扩展权限 | G（待实测） |
| Android | FlClash / v2rayNG / Clash Meta for Android | APK ABI 架构、VPN权限、后台保活 | G（待实测） |
| iPhone / iPad | Shadowrocket / Stash / Hiddify | 合法商店地区与独立软件付费授权、订阅格式 | C（资料提及SR） |
| Linux | Clash Verge Rev / v2rayA / sing-box Desktop | 发行版包格式、权限与无头服务模式 | G（待实测） |
| 路由器 | OpenClash / PassWall2 / Nikki | OpenWrt固件版本、firewall4、闪存空间与回滚备份 | G（待实测） |

### 3. 四档重点套餐与三档待核实记录对比

专项资料（\`SRC-01\`）明确列出了 4 档重点套餐，综合清单（\`SRC-02\`）另列 3 条月付记录（34元/268GB、68元/568GB、138元/900GB）。本站将全部 7 条原始记录如实保留，并严格区分：

- **轻量版（99元/年，69GB/月）**：按年一次付款，折合 **8.25 元/月**（不是每月只需支付8.25元），资料说明不打折、不限设备。适合轻度网页、邮件与低频办公用户；若你的月流量需求达 70GB/月，则该档按月额度不足。
- **极速版（25元/月，168GB/月）**：资料记载全球 IPLC、全节点 ×1 倍率、单节点标称最高 2.5Gbps、不限设备。若连续月付 12 个月未计折扣合计 **300 元**；另有半年 9 折、年付 8 折、两年 75 折、三年 7 折的折扣资料，但长期预付仍须自行评估风险。
- **致敬斯诺克 147 永久套餐（147元一次性，247GB总量）**：不按月重置！按每月实际消耗 20GB 估算，12 个月累计消耗 240GB，**额外剩余 7GB**。适合低频备用场景，不适合把 247GB 误读为每月 247GB。
- **定制版（680元/月，500GB/月）**：资料说明按需独立部署，独享原生 IP 与独立带宽等条件需一对一联系客服书面确认，不可仅凭宣传页默认承诺。
- **其他 3 条记录（34/68/138元）**：专项资料未列，当前在售状态待核实，不直接作为现售主力推荐。

### 4. 多设备使用、绑定与流量共享边界
资料记载多档套餐“不限设备”。在消费决策时必须把三个概念拆开核对：
1. **不限客户端安装数**：你可以在笔记本、手机、平板同时配置；
2. **不限同时在线/并发IP**：异地多IP高频并发是否触发风控仍以品牌最新服务条款为准；
3. **流量共享**：所有设备共用同一账户的月度/总量额度，若某台设备在后台自动更新系统或视频同步，会直接消耗其他设备可用流量。

### 5. 协议、线路与历史性能证据（严禁冒充本站实测）
- **协议与线路冲突提示**：专项文字资料记载采用 IEPL/IPLC 与 VLESS；但保留的 2026-08-11 测速图显示为 **Shadowsocks**，2026-08-19 测速图分别出现 **Shadowsocks** 与 **VLESS / AnyTLS**。这提示不同订阅分组或不同时期的节点协议存在差异，客户端内核应保持较新版本。
- **2026-10-19 非晚高峰历史文字记录**（无本站独立原始截图）：香港 22ms / 529Mbps、台湾 41ms / 114Mbps、新加坡 46ms / 387Mbps、日本 57ms / 135Mbps、美国 143ms / 18Mbps。
- **保留的历史截图证据（2026-08-11 与 2026-08-19）**：全部标注为 \`review-required\`，图中同时存在 \`0B\` 节点（如 2026-08-11 香港02）与异常低速节点（如 2026-08-19 美国02 \`1.60KB\`），本站未作美化删除，亦不据此宣称“长期稳定”或“全部解锁”。

### 6. 横向适配比较：光速云 vs 快狸 vs 小明 Cloud vs 专属客户端品牌

| 对比维度 | 光速云 | 快狸 | 小明 Cloud | 隐形人 / 灵猫 / 闪跃 / 全球云 / SOGO云 |
|---|---|---|---|---|
| Clash字段状态 | C · 资料明确提及 | D · 仅限一次性订阅 | C · 列出第三方订阅 | F · 明确专属客户端无订阅 |
| 已知套餐透明度 | 4档重点＋3档待核 | 缺少一次性价格表 | 5档（含全年总量档） | 详见各自独立档案 |
| 多端自由度 | 提及自研＋第三方 | 依赖所购套餐类型 | 资料列Clash/SR | 仅限官方专属客户端 |
| 当前核实缺口 | 各OS版本与套餐实测 | 一次性订阅细则 | 现行入口与版本核实 | 长期维护与跨平台受限 |

### 7. 购买前核查清单与风险说明
- 优先使用月付或低额档位核验你的真实设备、运营商与目标应用环境，不要盲目拉长预付周期。
- 新人优惠码 \`AMM\` 与长期折扣规则均以结账页面实际计算为准。
- 支付方式资料记载支持支付宝 / 微信 / USDT，付款前留意收款主体与退款条款。
- AI 与流媒体（ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok）实际可用性高度依赖节点出口 IP 变动与平台风控，不存在永久解锁保证。
`
    : ''

  writePage(
    `brands/${b.slug}/index.md`,
    {
      seoTitle: isGsy
        ? '光速云旗舰研究：客户端兼容性、套餐价格、历史证据与核查清单'
        : b.seo.title || `${b.name}品牌档案与客户端适配研究`,
      description: b.seo.description || `${b.name}原始套餐记录、客户端兼容性等级（${cs.compatibilityGrade}）、协议资料与购买前核对事项。`,
      updatedAt: TODAY,
      sourceRef: b.sourceReferences.join(' / '),
      breadcrumb: b.name,
      tier: isGsy ? 'S级 · 主推旗舰研究' : b.commercialOrder ? `商业展示序 ${String(b.commercialOrder).padStart(2, '0')}` : b.commercialStatus === 'historical_archive' ? '历史档案' : '其他收录',
      evidenceStatus: `兼容等级 ${cs.compatibilityGrade}：${gLabel}`,
      hasAffiliate: true,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: isGsy ? '光速云支持哪些客户端？设备适配、套餐权限与历史证据深度研究' : `${b.name}品牌档案与客户端兼容性研究`,
          dateModified: TODAY,
          inLanguage: 'zh-CN',
          publisher: { '@type': 'Organization', name: 'clash梯子', url: SITE + '/' },
        },
        ...(bFaqs.length ? [faqSchema(bFaqs)] : []),
      ],
    },
    `# ${isGsy ? '光速云旗舰研究：设备适配、Clash兼容性与套餐全维核查' : `${b.name}品牌档案与客户端适配研究`}

> **核心结论（Answer-First）：**${safeInlineText(b.answerFirst || cs.note)}

${affBlock}

## 基础资料与兼容性摘要

| 字段 | 资料记载 |
|---|---|
| 品牌实体 ID | \`${b.brandId}\` |
| 兼容证据等级 | **${cs.compatibilityGrade} · ${gLabel}** |
| 客户端字段原文 | ${safeMdCell(cs.rawText || '未明确记载')} |
| 协议记载 | ${safeMdCell(b.protocols.join(' / ') || '未给出')} |
| 线路类型记载 | ${safeMdCell(b.networkTypes.join(' / ') || '未给出')} |
| 地区覆盖记载 | ${safeMdCell(b.regions.join('、') || '未给出')} |
| 设备限制记载 | ${safeMdCell(b.deviceLimit || '待核实')} |
| 记载开业年份 | ${b.launchYear ? `${b.launchYear} 年（资料记载）` : '未记载'} |
| 支付方式记载 | ${safeMdCell(b.paymentMethods.join(' / ') || '未给出')} |
| 优惠码 / 邀请码候选 | ${b.discountCodes.length ? b.discountCodes.map((c) => `\`${c}\``).join('、') : '未给出'} |

## 原始套餐价格记录（共 ${b.planCount} 条，含待核实项）

| 套餐名称 | 原始价格文本 | 流量文本 | 周期口径 | 可比状态 |
|---|---|---|---|---|
${safePlansRows}

${b.limitations ? `## 已知限制与风险提醒\n\n- ${safeInlineText(b.limitations)}\n` : ''}
${flagshipDeepSection}
${
  bEv.length
    ? `## 关联历史测速与解锁截图（${bEv.length} 张 · review-required）\n\n<EvidenceGallery brand-filter="${b.name}" />\n`
    : ''
}
${
  b.performanceTextRecord && !isGsy
    ? `## 历史性能文字记录\n\n> ${safeInlineText(b.performanceTextRecord)}\n\n注：无本站独立原始截图，不得解读为“本站实测”或长期稳定表现。\n`
    : ''
}
${
  bFaqs.length
    ? `## 常见问题（FAQ）\n\n${renderFaqSection(bFaqs)}`
    : ''
}

## 下一步工具

- [在兼容性检查器中核对 ${b.name}](/tools/compatibility-check/)
- [与光速云、快狸、小明 Cloud 横向比较](/tools/brand-compare/)
- [生成购买前适配核对清单](/tools/prepurchase-checklist/)
`
  )
  brandLinks.push({ title: b.name, href: `/brands/${b.slug}/` })
}
sitemapGroups.push({ title: '机场品牌档案（34家）', items: brandLinks })

// ---------------------------------------------------------------------------
// 5. COMPATIBILITY, PRICING, PROTOCOLS, DIAGNOSTICS, GUIDES, RESEARCH, RISK
// ---------------------------------------------------------------------------
const compatPages = [
  ['compatibility/index.md', '订阅兼容性研究总览', '基于34家机场资料与28款客户端建立的A–G证据等级兼容性数据库与专项研究。', `
# 订阅兼容性研究总览

这是 <strong>clash梯子</strong> 区别于普通机场推荐站的核心数据资产：我们将品牌、套餐、操作系统、客户端、内核、协议与证据等级拆开建模，绝不把“未知”画成绿色对勾。

<div class="ct-hub-visual"><img src="/images/hub-research.webp" alt="模块化半透明翡翠绿玻璃矩阵结构，象征多维兼容性核验模型" width="1000" height="563" loading="lazy" /></div>

<CompatibilityChecker />

## 当前资料覆盖快照（34 家品牌客户端字段）

- **明确提及 Clash（等级 C/D）：**光速云（C）、快狸（D · 仅限一次性订阅）、小明 Cloud（C）。**再次提醒：这仅代表当前资料字段覆盖情况，不代表市场上仅 3 家支持 Clash。**
- **明确专属客户端且不提供订阅链接（等级 F）：**隐形人、灵猫网络、SOGO云、闪跃、全球云。
- **存在资料冲突待核实（等级 E）：**无忧链接、Firefly。
- **其他未明确或待核实（等级 G）：**24 家。

## 专题分册

- [订阅格式与跨平台差异](/compatibility/subscriptions/)
- [协议支持与Clash内核关系](/compatibility/protocols/)
- [设备数量与同时在线限制](/compatibility/device-limits/)
- [完整34家品牌兼容性矩阵](/brands/)
`],
  ['compatibility/subscriptions/index.md', '订阅链接、配置文件与跨平台兼容性研究', '解释Base64、Clash YAML、sing-box JSON与Windows/macOS跨平台配置差异。', `
# 订阅链接、配置文件与跨平台差异

> **核心结论：**订阅链接是服务端动态下发的地址，配置文件是本地客户端直接读取的静态文本（如 Clash YAML 或 sing-box JSON）。Windows 与 macOS 使用相同的 Mihomo 内核时配置主体通常相通，但系统代理、TUN 权限与本地路径仍需分别核对。

## 常见订阅与配置格式对照

| 格式 | 常见适用客户端 | 核心注意事项 |
|---|---|---|
| Clash YAML (\`proxies/proxy-groups/rules\`) | Clash Verge Rev、FlClash、Clash Mi、Stash、OpenClash | 老版 Clash 内核不支持 VLESS/REALITY/AnyTLS 等新字段 |
| sing-box JSON | sing-box (Android/iOS/macOS/Desktop)、部分新客户端 | 结构与 YAML 完全不同，不能直接混用导入 |
| Base64 URI 列表 | v2rayN、v2rayNG、Shadowrocket | 节点级链接，不包含完整分流规则组 |
| 品牌专属登录 | 隐形人、灵猫网络、闪跃、全球云、SOGO云 | 仅限官方客户端登录，无通用第三方订阅链接 |
`],
  ['compatibility/protocols/index.md', '支持VLESS就一定能使用Clash吗？协议与内核关系', '解析VLESS、AnyTLS、Hysteria 2与旧版Clash/Mihomo/sing-box内核的真实兼容边界。', `
# 支持 VLESS 就一定能使用 Clash 吗？

> **直接答案：不一定。**原版 Clash 已停止维护且对 VLESS、REALITY、Hysteria 2、AnyTLS 等新协议支持有限；现代所谓的“Clash客户端”绝大多数已底层切换至 **Mihomo（原 Clash.Meta）** 内核。

## 为什么会“协议匹配却导入失败”？

1. 客户端内置内核版本过旧，无法解析订阅中的 \`reality-opts\`、\`flow\` 或 \`AnyTLS\` 字段。
2. 订阅链接返回的是 Base64 或 JSON，而非客户端期望的 Clash YAML 格式。
3. 机场仅对特定套餐或特定 UA（User-Agent）请求头返回 Clash 格式配置。
4. 节点本身使用 Shadowsocks 而宣传页统称支持 VLESS（不同分组协议混用）。

延伸阅读：[网络协议百科](/network/) · [客户端知识中心](/clients/)
`],
  ['compatibility/device-limits/index.md', '不限设备是否意味着不限同时在线？', '区分客户端安装数量、并发会话、异地IP风控与流量共享四个概念。', `
# “不限设备”是否意味着不限同时在线？

> **直接答案：不必然等同。**“不限设备”在不同机场服务条款中可能指“不限制绑定设备数”，但仍可能限制同时在线的终端数量、并发连接数或跨地域 IP 同时登录。

## 购买前核对四维度

1. **安装/导入设备数**：手机、平板、电脑是否都能导入同一订阅；
2. **并发在线数**：例如 Roxi 资料明确区分 VIP 3台 / SVIP 5台 / 免费 1台同时在线；
3. **IP 变动风控**：路由器与外出手机同时走流量可能触发“多地异常登录”封禁；
4. **流量总额共享**：所有设备共用同一账户额度，需关注后台同步与视频预加载。
`],
]
for (const [p, t, d, body] of compatPages) {
  writePage(p, { seoTitle: t, description: d, updatedAt: TODAY, sourceRef: 'SRC-02 / SRC-05', breadcrumb: t.slice(0, 10), wide: p === 'compatibility/index.md' }, body)
}
sitemapGroups.push({ title: '兼容性研究', items: compatPages.map(([p, t]) => ({ title: t.slice(0, 16), href: '/' + p.replace(/index\.md$/, '') })) })

// Tools hub + individual interactive tool pages
const toolDefs = [
  ['compatibility-check', '订阅兼容性检查器', '按操作系统、客户端、机场品牌与套餐类型核对证据等级与未知项。', '<CompatibilityChecker />'],
  ['client-selector', '客户端选择向导', '依据设备、付费软件接受度、多平台与规则需求筛选客户端候选。', '<ClientSelector />'],
  ['brand-compare', '品牌横向客观比较', '支持 2–4 家品牌并排比较客户端条件、协议、价格与档案状态。', '<BrandCompare />'],
  ['plan-matcher', '兼容性优先套餐匹配器', '先校验 Clash 兼容条件，再校验首次付款与月流量，严格区分未知项。', '<PlanMatcher />'],
  ['traffic-calculator', '流量与真实价格计算器', '计算月均流量公式、折合月价、每GB名义成本与一次性包覆盖期。', '<TrafficPriceCalc />'],
  ['multi-device', '多设备组合适配规划', '勾选多个设备识别跨平台客户端与独立商店授权需求。', '<MultiDevicePlanner />'],
  ['prepurchase-checklist', '购买前适配核对清单', '逐项勾选 10 条核心核对项，支持本地导出不含敏感信息的 TXT 或打印。', '<PrepurchaseChecklist />'],
  ['speedtest-analyzer', '本地测试记录统计分析', '在浏览器本地计算中位数、最小值、最大值与波动范围（用户自行输入）。', '<SpeedtestAnalyzer />'],
  ['short-drama-cost', 'AI 短剧成本与传输估算', '按镜头数、重试次数、自填单价与素材体积估算预算与流量传输量。', '<ShortDramaCostCalc />'],
]
writePage(
  'tools/index.md',
  { seoTitle: '选购与诊断工具箱（浏览器本地计算，零数据上传）', description: '集合订阅兼容性检查、客户端向导、品牌横向比较、套餐匹配、流量价格计算、购买前清单与本地测速分析。', updatedAt: TODAY, breadcrumb: '选购工具', wide: true },
  `# 选购与消费决策工具箱

所有工具均在你的**浏览器本地运行**，无需登录，不收集订阅链接，不上传日志。

<div class="ct-grid-3" style="margin-top:20px;">
${toolDefs.map(([s, t, d]) => `<a href="/tools/${s}/" class="ct-card"><h3 style="margin-top:0;">${t}</h3><p>${d}</p></a>`).join('\n')}
<a href="/diagnostics/" class="ct-card"><h3 style="margin-top:0;">交互式故障诊断</h3><p>三层分支式排查助手，一次只改一个条件。</p></a>
</div>
`
)
for (const [slug, title, desc, comp] of toolDefs) {
  const extraGuide = slug === 'compatibility-check'
    ? '\n## 如何使用本检查器\n\n本页面聚焦实时交互判定：依次选择操作系统、目标客户端、机场品牌与套餐周期后，浏览器本地立即输出 A–G 等级与缺失条件清单。如需了解方法论与 34 家整体统计，请阅读 [订阅兼容性研究总览](/compatibility/)。\n'
    : ''
  writePage(`tools/${slug}/index.md`, { seoTitle: title, description: desc, updatedAt: TODAY, breadcrumb: title, wide: true }, `# ${title}\n\n${desc}\n\n${comp}${extraGuide}\n`)
}
sitemapGroups.push({ title: '选购工具', items: [{ title: '工具总览', href: '/tools/' }, ...toolDefs.map(([s, t]) => ({ title: t, href: `/tools/${s}/` }))] })

// Diagnostics with genuinely distinct, specific domain content per issue
const diagDefs = [
  ['subscription-failed', '订阅导入或更新失败排查', '区分权限限制、返回格式不兼容、TLS/时间错误与网络环境异常。', '先确认当前套餐是否具备第三方订阅权限，再检查设备时间与网络切换。', [
    '核对品牌与具体套餐：如快狸仅一次性套餐支持 Clash，专属客户端品牌（隐形人等）不提供订阅链接。',
    '观察 HTTP 状态码：403 常见于订阅令牌失效或 UA 被拦；404 多为链接过期或拼写截断；502/504 属于服务端网关波动。',
    '检查空节点现象：更新提示成功但节点为 0，往往是订阅返回了新协议字段（VLESS/AnyTLS），当前客户端内核过旧无法识别。',
    '切换接入网络测试一次：用手机热点或蜂窝网络重试更新，区分本地 DNS 污染还是订阅域名异常。',
  ]],
  ['timeout', '节点全部超时排查流程', '按系统时间、流量余额、TLS握手与UDP限制四步定位节点全部红字问题。', '单个节点超时常见于维护或UDP QoS；全部节点超时优先查系统时间与到期/流量余额。', [
    '校对设备系统时间：Trojan 与 VMess 依赖精确时间戳或 TLS 证书校验，时间偏差超过 1 分钟会造成大面积握手超时。',
    '核对账户剩余额度：确认套餐未到期且流量未耗尽，尤其注意“一次性总额包”（如 247GB）用完后不会按月重置。',
    '辨别测试协议特征：若仅 Hysteria 2 节点超时而 TCP 节点正常，通常与运营商 UDP 限速或防火墙策略有关。',
    '单独排查节点波动：参考 2026-08-11 历史截图，个别节点本就可能出现 0B 或高延迟，优先换同地区其他节点测试。',
  ]],
  ['startup', '客户端无法启动排查', '核对安装包架构、运行库依赖、官方来源与配置目录备份策略。', '不要直接重装覆盖旧目录，先备份 profiles 配置再排查缺失依赖。', [
    '核对平台与 CPU 架构：Windows 区分 x64/ARM64；macOS 区分 Apple Silicon 与 Intel；Android 区分 arm64-v8a 与 v7a。',
    '补齐桌面运行依赖：Windows 版部分基于 Tauri/Electron 的软件依赖 WebView2 Runtime 或 VC++ Redistributable。',
    '检查权限与安全提示：macOS 首次启动第三方开源应用需按官方说明确认发布者签名，切勿永久关闭 SIP。',
    '保留备份后排查坏配置：将本地 profiles 目录改名备份，再用空白配置测试是否能正常拉起主界面。',
  ]],
  ['config-import', '配置格式解析报错排查', '解决 YAML 字段弃用、Base64 与 JSON 格式混用导致的解析异常。', '确认订阅链接返回的格式与当前客户端内核版本相匹配。', [
    '核对文件类型与客户端匹配：Clash Verge Rev / FlClash / Stash 读取 YAML；sing-box 读取 JSON；v2rayNG 常读取 Base64 URI。',
    '定位报错行号：YAML 对缩进极其敏感，全角冒号、Tab 制表符或多余空格都会导致解析器直接中断。',
    '处理大版本字段弃用：从旧版 Clash 迁移至 Mihomo 内核时，留意 `proxy-providers`、`dns`、`sniffer` 等字段变更说明。',
    '禁止使用陌生在线转换站：包含 Token 的真实订阅地址一旦提交给未知转换器，存在节点与流量被盗用风险。',
  ]],
  ['dns', 'DNS 异常与解析失败排查', '区分域名解析失败、Fake-IP 缓存残留与切换网络后的 DNS 劫持现象。', '网页域名无法解析但 IP 直连正常，或切换 Wi-Fi 后断网，优先检查 DNS 缓存与接管模式。', [
    '清空系统与浏览器 DNS 缓存：切换家庭宽带、公司内网与手机热点后，旧解析记录可能指向失效地址。',
    '留意 Fake-IP 与 Redir-Host 差异：关闭代理后若个别应用仍无法解析，检查网卡 DNS 是否被异常残留。',
    '排查 IPv6 干扰：部分局域网环境分配了不可达的 IPv6 地址，导致双栈应用超时后再回退 IPv4。',
    '避免盲目开启过多上游 DoH：优先使用稳定可信的公共 DNS，逐项测试响应耗时而非叠加复杂规则。',
  ]],
  ['network', '部分应用异常与切换网络断连', '解释系统代理与TUN模式差异、局域网DNS缓存与IPv6切换影响。', '浏览器正常但终端/桌面应用不通时，通常是因为应用未遵循系统代理环境变量。', [
    '区分应用代理感知能力：浏览器一般读取系统 HTTP/SOCKS 代理；命令行工具、部分客户端软件需单独配置环境变量或使用 TUN。',
    '评估 TUN 虚拟网卡权限：TUN 可接管全局 TCP/UDP，但可能与企业 VPN、虚拟机网桥或游戏加速驱动冲突。',
    '对比手机与电脑表现：手机正常电脑异常时，重点检查 Windows 防火墙、杀软代理模块或本地网卡多出口优先级。',
    '恢复默认路径：排错结束前关闭不必要的高级接管，确保断开客户端后本地正常上网不受影响。',
  ]],
  ['device-limit', '设备在线数量限制与流量耗尽', '排查多端并发断开、后台同步偷跑与流量倍率导致的额度骤减。', '断开闲置设备的重复连接，并检查节点倍率（×1 / ×2）与重置周期。', [
    '核对并发会话条款：“不限设备”≠“无限同时在线”，多地 IP 同时使用可能触发品牌风控限制。',
    '排查后台隐性消耗：云盘自动同步、系统大版本更新、流媒体 4K 预加载与软路由挂机是最常见的流量突增源。',
    '核对节点流量倍率：例如标注 ×2 倍率的专线节点，实际下载 10GB 会扣除 20GB 套餐额度。',
    '复核额度重置类型：按月重置套餐当月清零不累计；一次性总量包（如 147元/247GB）耗尽即止。',
  ]],
]
writePage(
  'diagnostics/index.md',
  { seoTitle: '交互式网络故障诊断中心', description: '三层分支式故障诊断助手，覆盖订阅失败、节点超时、客户端启动、格式错误、DNS/TUN与设备限制。', updatedAt: TODAY, breadcrumb: '故障排查', wide: true },
  `# 交互式网络故障诊断

遇到连接问题时，请遵循三个安全原则：<strong>一次只修改一个条件 · 提前备份原配置 · 不关闭系统防火墙与安全防护</strong>。切勿向任何网站上传完整日志或私人订阅链接。

<div class="ct-hub-visual"><img src="/images/hub-diagnostics.webp" alt="薄荷绿磨砂玻璃诊断节点与琥珀色核查点示意图，象征分层故障排查流程" width="1000" height="563" loading="lazy" /></div>

<DiagnosticsWizard />

## 分项排查指南

<div class="ct-grid-3">
${diagDefs.map(([s, t, d]) => `<a href="/diagnostics/${s}/" class="ct-card"><h3 style="margin-top:0;">${t}</h3><p>${d}</p></a>`).join('\n')}
</div>
`
)
for (const [slug, title, desc, tip, steps] of diagDefs) {
  writePage(
    `diagnostics/${slug}/index.md`,
    { seoTitle: title, description: desc, updatedAt: TODAY, breadcrumb: title },
    `# ${title}

> <strong>快速判断：</strong>${tip}

## 针对性检查要点

${steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## 安全回滚原则

修改前保留原配置副本，每次只调整一个参数；切勿将完整日志或订阅链接粘贴到公开页面。

## 关联工具

- 返回 [交互式故障诊断助手](/diagnostics/) 切换分支
- 使用 [订阅兼容性检查器](/tools/compatibility-check/) 核对品牌支持条件
`
  )
}
sitemapGroups.push({ title: '故障排查', items: [{ title: '故障诊断助手', href: '/diagnostics/' }, ...diagDefs.map(([s, t]) => ({ title: t, href: `/diagnostics/${s}/` }))] })

// Guides
const guideItems = [
  ['beginners', '新手入门：购买机场后为什么还需要客户端？', '机场提供网络服务权益，客户端负责本地配置与连接管理。'],
  ['subscription', '订阅更新与客户端迁移安全指南', '迁移前备份原配置，不把订阅 URL 粘贴至在线转换或公共工具。'],
  ['rules', '分流规则基础概念与常见误区', '理解直连、代理、拒绝三类动作与规则命中顺序。'],
  ['dns', 'DNS 异常与订阅异常如何区分', '域名无法解析与节点连接超时在表现和排查路径上完全不同。'],
  ['tun', '系统代理与 TUN 模式的基本差别', '对比应用层代理环境变量与虚拟网卡流量接管的适用边界。'],
]
writePage(
  'guides/index.md',
  { seoTitle: 'Clash与代理客户端使用教程中心', description: '从新手概念、订阅迁移、分流规则、DNS排查到TUN模式差异的实用中文教程。', updatedAt: TODAY, breadcrumb: '使用教程' },
  `# 使用教程中心

${guideItems.map(([s, t, d]) => `- [${t}](/guides/${s}/) — ${d}`).join('\n')}
`
)
for (const [slug, title, desc] of guideItems) {
  writePage(
    `guides/${slug}/index.md`,
    { seoTitle: title, description: desc, updatedAt: TODAY, breadcrumb: title.slice(0, 10) },
    `# ${title}

> **核心结论：**${desc}

## 关键知识点

- 明确分层：设备系统 → 客户端软件 → 代理内核 → 套餐订阅权限。
- 避免混淆：软件付费授权（如 iOS 商店工具）与机场网络服务订阅是两笔独立消费。
- 保持克制：不要盲目关闭系统安全防护或套用不明来源的远程脚本规则。

## 关联入口

- [设备适配中心](/devices/)
- [订阅兼容性检查器](/tools/compatibility-check/)
- [交互式故障诊断](/diagnostics/)
`
  )
}

// Network & Protocols
writePage(
  'network/index.md',
  { seoTitle: '网络协议与线路技术百科（VLESS/Trojan/SS/Hysteria 2/IEPL/IPLC）', description: '客观解释代理协议、内核兼容性、专线概念、延迟抖动与带宽阅读方法。', updatedAt: TODAY, breadcrumb: '网络技术' },
  `# 网络协议与线路技术百科

| 协议 / 概念 | 说明 | 兼容与使用提醒 |
|---|---|---|
${protocols.map((p) => `| [${p.name}](/network/${p.slug}/) | ${safeMdCell(p.summary)} | ${safeMdCell(p.pitfall)} |`).join('\n')}
| [IEPL / IPLC 专线概念](/network/iepl/) | 服务商常用线路宣传术语 | 测速截图本身不能证明线路是否为真实IEPL/IPLC |
| [延迟低为何下载仍然缓慢](/network/latency/) | RTT、带宽、单线程与丢包的差异 | 不能仅凭 Ping 数值判断大文件或视频体验 |
`
)
for (const p of protocols) {
  writePage(
    `network/${p.slug}/index.md`,
    { seoTitle: `${p.name} 协议说明与客户端兼容要点`, description: p.summary, updatedAt: TODAY, breadcrumb: p.name },
    `# ${p.name} 协议说明

> **一句话定义：**${p.summary}

## 客户端兼容提醒

${p.clientNote}

## 常见误区与排查要点

${p.pitfall}

关联入口：[协议与Clash内核兼容专题](/compatibility/protocols/) · [客户端知识中心](/clients/)
`
  )
}
writePage(
  'network/iepl/index.md',
  { seoTitle: 'IEPL与IPLC专线宣传怎么核实？', description: '说明IEPL/IPLC/BGP概念边界，强调测速截图本身无法证明真实专线属性。', updatedAt: TODAY, breadcrumb: 'IEPL/IPLC' },
  `# IEPL 与 IPLC 线路概念边界

> **核心提示：**节点测速截图只能反映当次测试环境下的延迟与吞吐结果，**不能证明**该节点使用了真实 IEPL、IPLC、原生 IP 或住宅 IP。

- 购买前把线路名词当作**服务商声明（vendor_reported）**而非独立实测结论。
- 多留意晚高峰波动、协议版本与自身本地宽带运营商（电信/联通/移动）的匹配度。
`
)
writePage(
  'network/latency/index.md',
  { seoTitle: '网络延迟低为什么下载仍然缓慢？', description: '解析RTT延迟、丢包率、抖动、单线程与多线程测速以及标称带宽的阅读方法。', updatedAt: TODAY, breadcrumb: '延迟与带宽' },
  `# 网络延迟低为什么下载仍然缓慢？

- **延迟（RTT）**衡量往返响应快慢；**吞吐量（带宽）**衡量单位时间传输的数据量。
- 测速图中的“32线程总带宽”通常远高于日常单线程网页加载或视频缓冲速度。
- 若存在丢包率升高或运营商限速，即使首包延迟低，实际下载速率也会明显下降。
- 单节点标称“最高 2.5Gbps”是指理论峰值规格，不等于每位用户都能独享该速度。

可使用 [本地测试记录统计分析器](/tools/speedtest-analyzer/) 计算你自己的多次测量中位数与波动范围。
`
)

// Pricing hub
const monthlySample = rawPlans.filter((p) => p.billingCycle === 'monthly' && typeof p.priceCny === 'number' && !p.isHistorical).slice(0, 25)
const yearlySample = rawPlans.filter((p) => p.billingCycle === 'yearly' && typeof p.priceCny === 'number' && !p.isHistorical).slice(0, 25)
const oneTimeSample = rawPlans.filter((p) => p.billingCycle === 'one-time' && typeof p.priceCny === 'number' && !p.isHistorical)

writePage(
  'pricing/index.md',
  { seoTitle: '机场套餐价格数据库（231条原始记录）：月付/年付/一次性比较', description: '客观汇总原始价格表格记录，区分可比记录、近似折算价与历史档案，支持真实成本计算。', updatedAt: TODAY, sourceRef: 'SRC-02', breadcrumb: '套餐价格', wide: true },
  `# 套餐价格数据库（原始记录 ${rawPlans.length} 条）

> **口径声明：**价格排行榜与套餐比较严格区分“月度实际付款”“年付折算均价”与“一次性总量”。历史档案品牌（宇宙云、灵动云、浪网、边缘节点）不纳入现行价格榜。

<TrafficPriceCalc />

## 分周期查看

- [月付套餐记录](/pricing/monthly/)
- [年付套餐记录](/pricing/yearly/)
- [一次性 / 永久总量记录](/pricing/one-time/)
- [价格历史基准说明](/pricing/history/)
`
)
writePage('pricing/monthly/index.md', { seoTitle: '月付机场套餐记录对照', description: '展示非历史档案的月付原始价格与流量记录。', updatedAt: TODAY, breadcrumb: '月付对比', wide: true }, `# 月付套餐记录（前 25 条示例）\n\n| 品牌 | 套餐 | 原始价格 | 流量字段 |\n|---|---|---|---|\n${monthlySample.map((p) => `| [${p.brandName}](/brands/${p.brandId}/) | ${safeMdCell(p.planName)} | ${safeMdCell(p.priceText)} | ${safeMdCell(p.trafficText || '缺失')} |`).join('\n')}\n`)
writePage('pricing/yearly/index.md', { seoTitle: '年付机场套餐记录对照', description: '区分年付一次实付与折合月价，避免把折算价误认为月付。', updatedAt: TODAY, breadcrumb: '年付对比', wide: true }, `# 年付套餐记录（前 25 条示例）\n\n| 品牌 | 套餐 | 原始价格 | 流量字段 |\n|---|---|---|---|\n${yearlySample.map((p) => `| [${p.brandName}](/brands/${p.brandId}/) | ${safeMdCell(p.planName)} | ${safeMdCell(p.priceText)} | ${safeMdCell(p.trafficText || '缺失')} |`).join('\n')}\n`)
writePage('pricing/one-time/index.md', { seoTitle: '一次性 / 永久总量套餐记录', description: '汇总一次性总额套餐，提醒用户不按月重置需自行换算覆盖期。', updatedAt: TODAY, breadcrumb: '一次性对比', wide: true }, `# 一次性 / 永久总量套餐记录（共 ${oneTimeSample.length} 条）\n\n| 品牌 | 套餐 | 原始价格 | 流量字段 |\n|---|---|---|---|\n${oneTimeSample.map((p) => `| [${p.brandName}](/brands/${p.brandId}/) | ${safeMdCell(p.planName)} | ${safeMdCell(p.priceText)} | ${safeMdCell(p.trafficText || '缺失')} |`).join('\n')}\n`)
writePage('pricing/history/index.md', { seoTitle: '历史价格追踪说明', description: '记录建库基准快照（2026-12-19），不虚构历史涨跌曲线。', updatedAt: TODAY, breadcrumb: '历史价格' }, `# 历史价格追踪机制\n\n当前建库基准快照日期为 **${TODAY}**（\`data/price-history/history.json\`）。由于原始资料未提供连续多期价格时间戳，本站**不绘制虚构历史涨跌曲线**，后续核验更新时按日期追加真实快照。\n`)

// Research & Evidence Pack (24 real WebP images!)
writePage(
  'research/index.md',
  { seoTitle: '数据研究与测速证据库（24张历史截图）', description: '公开34家客户端字段统计、订阅权限分类、24张历史测速与解锁截图及核验方法论。', updatedAt: TODAY, sourceRef: 'SRC-02 / IMG-PACK-ST / IMG-PACK-GSY', breadcrumb: '数据研究', wide: true },
  `# 数据研究与真实证据库

<div class="ct-hub-visual"><img src="/images/hub-research.webp" alt="模块化半透明翡翠绿玻璃矩阵结构，象征可追溯的数据审计与证据分层体系" width="1000" height="563" loading="lazy" /></div>

- [24 张历史测速与解锁截图库（review-required）](/research/performance/)
- [34 家机场客户端支持资料调查](/research/client-support/)
- [订阅权限分类：专属登录 vs 第三方订阅 vs 冲突](/research/subscription-rights/)
- [数据方法论与审核标准](/research/methodology/)
`
)
writePage(
  'research/performance/index.md',
  { seoTitle: '历史节点测速与解锁截图证据库（24张）', description: '完整保留2026-08-11批次16张测速图、3张附加历史图及光速云2026-08-19测试解锁图，全部标注review-required。', updatedAt: TODAY, breadcrumb: '测速证据库', evidenceStatus: 'review-required 历史快照', wide: true },
  `# 历史节点测速与解锁截图证据库（共 ${speedtests.totalRecords} 张）

> **重要声明：**全部截图均按 \`measured\` 历史快照证据管理，状态为 **review-required**。不同品牌测试时间、后端带宽与协议不同，**不能**用于跨品牌严格排名，也**不能**证明长期稳定性、线路真实性（IEPL/IPLC）或未来全部可用。图中 \`0B\` 与异常低速节点均原样保留。

<EvidenceGallery />
`
)
writePage(
  'research/client-support/index.md',
  { seoTitle: '34家机场中哪些资料明确提到Clash？', description: '基于原始资料字段的真实统计结果，附完整口径与局限说明。', updatedAt: TODAY, sourceRef: 'SRC-02', breadcrumb: 'Clash支持调查' },
  `# 34 家机场中哪些资料明确提到 Clash？

> **直接答案：**在现有 34 家机场的客户端条件字段中，明确提及 Clash 的共有 **3 家**：光速云（等级 C）、快狸（等级 D · 仅限一次性订阅）、小明 Cloud（等级 C）。

**统计口径与边界：**该结果仅反映 \`SRC-02\` 当前“客户端/订阅条件”字段的文本覆盖情况，绝不代表市场上或这 34 家中只有 3 家实际支持 Clash。对于标注为 G（待核实）的品牌，须核查最新官方帮助文档后再决定购买。
`
)
writePage(
  'research/subscription-rights/index.md',
  { seoTitle: '仅专属客户端无订阅 vs 第三方订阅品牌对照', description: '整理5家明确不提供订阅链接的品牌与2家存在冲突的品牌。', updatedAt: TODAY, sourceRef: 'SRC-02', breadcrumb: '订阅权限对照' },
  `# 专属客户端 vs 第三方订阅品牌资料对照

- **明确专属/自研客户端且不提供订阅链接（等级 F，共 5 家）：**[隐形人](/brands/invisible/)、[灵猫网络](/brands/civetnet/)、[SOGO云](/brands/sogoyun/)、[闪跃](/brands/flashleap/)、[全球云](/brands/globalcloud/)
- **原文存在描述冲突（等级 E，共 2 家）：**[无忧链接](/brands/worryfree/)、[Firefly](/brands/firefly/)
- **明确限定套餐类型（等级 D）：**[快狸](/brands/kuaili/)（Clash/Shadowrocket 仅限一次性订阅）

延伸使用：[订阅兼容性检查器](/tools/compatibility-check/)
`
)
writePage(
  'research/methodology/index.md',
  { seoTitle: '数据方法论与核验边界', description: '公开本站的数据分级（measured/vendor/commercial/editorial/mock）与A–G兼容性判定原则。', updatedAt: TODAY, breadcrumb: '研究方法论' },
  `# 数据方法论与核验边界

1. **五类数据分层**：\`measured\`（原始测试截图）、\`vendor\`（品牌声明）、\`commercial\`（推广与优惠码）、\`editorial\`（编辑分析）、\`mock\`（严禁进入正式推荐与 Schema）。
2. **禁止虚假实测**：不存在独立安装与原始机器数据前，不使用“本站亲测/最新实测/绝对稳定”。
3. **禁止商业干预**：推广顺序仅应用于明确的展示区块，不改变兼容性判定、客观价格核算与匹配结果。
`
)

// Risk pages
writePage('risk/index.md', { seoTitle: '风险提示与消费保障指南', description: '汇总订阅信息泄露防护、长期预付风险、退款核对与停运/失联风险常识。', updatedAt: TODAY, breadcrumb: '风险保障' }, `# 风险提示与消费保障\n\n- [订阅链接安全防护指南](/risk/subscription/)\n- [退款政策与长期预付风险](/risk/refund/)\n- [客户端隐私与合法来源](/risk/privacy/)\n`)
writePage('risk/subscription/index.md', { seoTitle: '如何保护你的订阅链接不泄露？', description: '不要把私人订阅URL粘贴到未知在线订阅转换、截图群聊或公共测速站。', updatedAt: TODAY, breadcrumb: '订阅安全' }, `# 订阅信息保护要点\n\n1. 绝不将包含 Token 的订阅链接发到公开群聊或未知在线转换平台；\n2. 怀疑泄露时立即在品牌后台执行“重置订阅”；\n3. 避免在公用电脑保存明文配置。\n`)
writePage('risk/refund/index.md', { seoTitle: '长期预付机场套餐的风险与退款核查', description: '理性看待年付/两年付/三年付折扣，关注历史档案品牌提示。', updatedAt: TODAY, breadcrumb: '退款与预付' }, `# 长期预付风险与退款核查\n\n机场服务具有较强的运营波动性。折扣越深（如两年 75 折、三年 7 折），预付沉没成本越高。购买前务必查阅退款条件、服务状态及备选方案，优先从小额或短周期开始验证。\n`)
writePage('risk/privacy/index.md', { seoTitle: '客户端软件安全与隐私边界', description: '仅使用官方开源仓库或合法应用商店，不关闭系统安全防护。', updatedAt: TODAY, breadcrumb: '客户端隐私' }, `# 客户端安全与合法来源\n\n不要使用来源不明的“破解客户端”“汉化修改版”或共享付费账号。商店隐私标签仅代表开发者声明，不等于独立安全审计。\n`)

// ---------------------------------------------------------------------------
// 6. AI TOOLS (45), AI SHORT DRAMA (40 + 6 cats + 20 FAQs), FREE RESOURCES (48)
// ---------------------------------------------------------------------------
writePage(
  'ai/index.md',
  { seoTitle: `AI 工具知识库（${aiTools.length}款）与 AI 短剧专题`, description: '登记45份AI工具档案，结合办公场景、平台条件、费用结构与官方来源线索整理。', updatedAt: TODAY, sourceRef: 'SRC-07', breadcrumb: 'AI工具', wide: true },
  `# AI 工具知识库（共 ${aiTools.length} 份档案）

作为 clash梯子 的扩展知识专题，本栏目收录 AI 办公、创作、开发与效率工具的客观资料与官方入口线索。工具本身的地区政策、账号资格与网络连接相互独立。

- 垂直专题：[AI 短剧与 AI 漫剧制作大全（40 款工具 · 9 步工作流 · 成本估算）](/ai/short-drama/)

## 全部 45 份 AI 工具档案

| 编号 | 工具 | 分类 | 适用平台 | 定价提示 | 官方线索 |
|---|---|---|---|---|---|
${aiTools
  .map(
    (t) =>
      `| ${t.toolId} | **${safeMdCell(t.name)}** | ${safeMdCell(t.category)} | ${safeMdCell(t.platforms)} | ${safeMdCell(t.pricingModel)} | ${t.officialUrl ? `[入口](${t.officialUrl}){rel="noopener noreferrer" target="_blank"}` : '待核'} |`
  )
  .join('\n')}
`
)

writePage(
  'ai/short-drama/index.md',
  {
    seoTitle: `AI 短剧与 AI 漫剧制作大全（${shortDrama.toolCount}款工具 · 九步流程 · 成本估算）`,
    description: '整合40份AI短剧工具档案、6类分工、9步制作工作流、预算与文件传输计算器及20条专题级FAQ。',
    updatedAt: TODAY,
    sourceRef: 'SRC-08',
    breadcrumb: 'AI短剧',
    wide: true,
    jsonLd: faqSchema(shortDrama.topicFaqs),
  },
  `# AI 短剧与 AI 漫剧制作专题

本专题为扩展栏目，不改变本站以 Clash 客户端与设备适配为核心的品牌定位。

## 六类工具体系

<div class="ct-grid-3" style="margin:16px 0;">
${shortDrama.categories.map((c) => `<div class="ct-card"><h3 style="margin-top:0;">${c.name}</h3><p>${c.desc}</p></div>`).join('\n')}
</div>

## 九步制作工作流

1. 选题与原创故事梗概 → 2. 分集大纲与冲突钩子 → 3. 角色设定卡与固定参考素材 → 4. 分镜脚本与景别标注 → 5. 关键帧图像生成 → 6. 图生/文生视频镜头生成 → 7. 配音、音效与背景音乐 → 8. 剪辑合成、字幕校对与超分 → 9. 版权、素材授权与成片合规核查。

## 制作成本与云端素材传输估算

<ShortDramaCostCalc />

## 40 份 AI 短剧工具档案

| 编号 | 工具 | 分类 | 核心定位 | 官方线索 |
|---|---|---|---|---|
${shortDrama.tools
  .map(
    (t) =>
      `| ${t.dramaToolId} | **${safeMdCell(t.name)}** | ${safeMdCell(t.category)} | ${safeMdCell(t.summary)} | ${t.officialUrl ? `[入口](${t.officialUrl}){rel="noopener noreferrer" target="_blank"}` : '待核'} |`
  )
  .join('\n')}

## 专题常见问题（20 条）

${renderFaqSection(shortDrama.topicFaqs)}
`
)

// Free resources (48 grouped by category)
const resByCat = {}
for (const r of freeResources) {
  ;(resByCat[r.category] ||= []).push(r)
}
writePage(
  'resources/index.md',
  { seoTitle: `免费资源分享库（${freeResources.length}份）：测速/SEO/开源/AI/学习资源`, description: '完整收录48份合法免费资源档案，明确区分免费公共服务、开源授权、免费额度与商业许可。', updatedAt: TODAY, sourceRef: 'SRC-06', breadcrumb: '免费资源', wide: true },
  `# 免费资源知识库（共 ${freeResources.length} 份档案）

严格区分**免费公共服务**、**免费试用/额度**、**开源软件授权**与**商用许可范围**，全部仅收录官方或合法公共入口。

${Object.entries(resByCat)
  .map(
    ([cat, items]) => `## ${cat}（${items.length}份）

| 编号 | 资源名称 | 免费类型 | 平台 | 说明 | 官方入口 |
|---|---|---|---|---|---|
${items
  .map(
    (r) =>
      `| ${r.resourceId} | **${safeMdCell(r.name)}** | ${safeMdCell(r.freeType)} | ${safeMdCell(r.platform)} | ${safeMdCell(r.summary)} | ${r.officialUrl ? `[入口](${r.officialUrl}){rel="noopener noreferrer" target="_blank"}` : '待核'} |`
  )
  .join('\n')}`
  )
  .join('\n\n')}
`
)

// ---------------------------------------------------------------------------
// 7. GOVERNANCE & HTML SITEMAP
// ---------------------------------------------------------------------------
writePage('about/index.md', { seoTitle: '关于 clash梯子（clashtizi.sbs）', description: '独立中文Clash客户端适配、订阅兼容性研究与消费决策平台定位说明。', updatedAt: TODAY, breadcrumb: '关于本站' }, `# 关于 clash梯子\n\n**clash梯子（CLASH TIZI，clashtizi.sbs）**是一个以“先看设备，再选订阅”为核心理念的中文网络工具与机场品牌研究平台。我们非 Clash、Mihomo 或任何机场品牌的官方机构。\n\n即使关闭全部推广链接，本站依然致力于提供可靠的设备适配表、客户端知识、故障诊断流程与本地计算工具。\n`)
writePage('contact/index.md', { seoTitle: '联系我们与纠错反馈', description: '站长Telegram联系方式与资料勘误提交说明。', updatedAt: TODAY, breadcrumb: '联系我们' }, `# 联系我们\n\n- 站长 Telegram：[@XXFF555333](https://t.me/XXFF555333){rel="noopener noreferrer" target="_blank"}\n- 欢迎提交资料勘误、失效链接提醒或品牌条款更新说明。\n- **安全提醒：**请勿通过私信发送你的个人订阅链接、账号密码或完整客户端日志。\n`)
writePage('editorial-policy/index.md', { seoTitle: '编辑与事实核验标准', description: '公开A–G兼容性分级、review-required证据管理与反伪造实测原则。', updatedAt: TODAY, breadcrumb: '编辑标准' }, `# 编辑与事实核验标准\n\n- 所有数据严格区分：\`measured\` / \`vendor\` / \`commercial\` / \`editorial\` / \`mock\`。\n- 禁止虚构评分、虚假测试经历、虚假实时状态或伪造人工签核。\n- 重要变更须更新日期（\`YYYY-MM-DD\`）并重新进入审核流程。\n`)
writePage('disclosure/index.md', { seoTitle: '商业推广与利益关系披露', description: '透明说明本站推广链接属性、商业展示顺序与客观判定分离机制。', updatedAt: TODAY, breadcrumb: '推广披露' }, `# 商业推广与利益关系披露\n\n本站部分品牌页面与注册按钮包含推广链接（统一标注 \`rel="nofollow sponsored noopener"\`），用户通过推广链接注册可能为本站带来佣金，但不会增加你的额外费用。\n\n- 光速云为本站第一主推品牌；前 15 家品牌采用指定商业展示顺序。\n- **独立性承诺：**兼容性判定等级（A–G）、客观套餐价格核算与匹配过滤结果不受佣金干预。\n`)
writePage('privacy/index.md', { seoTitle: '隐私政策与浏览器本地计算说明', description: '所有兼容性检查、流量计算、清单导出与测速统计均在本地完成。', updatedAt: TODAY, breadcrumb: '隐私政策' }, `# 隐私政策\n\n本站提供的全部 12 项交互工具均在你的浏览器本地运行，不会收集、存储或上传你的私人订阅链接、网络日志或测试数据。\n`)
writePage('disclaimer/index.md', { seoTitle: '免责声明', description: '使用网络服务与软件须遵守当地法律法规，服务变动以品牌最新条款为准。', updatedAt: TODAY, breadcrumb: '免责声明' }, `# 免责声明\n\n本站所有内容仅供技术研究与消费信息参考，不构成任何收益、稳定性、隐私绝对安全或永久解锁承诺。使用任何代理软件与网络服务均须遵守所在地法律法规。\n`)

sitemapGroups.push({
  title: '教程、协议与数据研究',
  items: [
    { title: '使用教程中心', href: '/guides/' },
    { title: '网络协议百科', href: '/network/' },
    { title: '套餐价格数据库', href: '/pricing/' },
    { title: '测速与解锁证据库', href: '/research/performance/' },
    { title: '风险与消费保障', href: '/risk/' },
    { title: 'AI 工具知识库', href: '/ai/' },
    { title: 'AI 短剧专题', href: '/ai/short-drama/' },
    { title: '免费资源库', href: '/resources/' },
  ],
})
sitemapGroups.push({
  title: '站点信息',
  items: [
    { title: '关于本站', href: '/about/' },
    { title: '联系我们', href: '/contact/' },
    { title: '编辑标准', href: '/editorial-policy/' },
    { title: '推广披露', href: '/disclosure/' },
    { title: '隐私政策', href: '/privacy/' },
    { title: '免责声明', href: '/disclaimer/' },
  ],
})

writePage(
  'sitemap/index.md',
  { seoTitle: 'HTML 网站地图', description: '完整列出clash梯子全部设备、客户端、品牌、工具、研究与知识专题页面。', updatedAt: TODAY, breadcrumb: '网站地图', wide: true },
  `# HTML 网站地图\n\n${sitemapGroups.map((g) => `## ${g.title}\n\n${g.items.map((i) => `- [${i.title}](${i.href})`).join('\n')}`).join('\n\n')}\n`
)

console.log('Generated all Markdown pages successfully!')
