import brandsRaw from '../../../data/brands/brands.json'
import clientsRaw from '../../../data/clients/clients.json'
import platformsRaw from '../../../data/platforms/platforms.json'
import matrixRaw from '../../../data/compatibility/matrix.json'
import protocolsRaw from '../../../data/protocols/protocols.json'
import speedtestsRaw from '../../../data/evidence/speedtests.json'
import aiToolsRaw from '../../../data/ai/ai-tools.json'
import shortDramaRaw from '../../../data/ai/short-drama.json'
import freeResourcesRaw from '../../../data/resources/free-resources.json'

export type CompatGrade = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'

export const GRADE_META: Record<CompatGrade, { label: string; short: string; cls: string; icon: string }> = {
  A: { label: '本站实测通过', short: '实测通过', cls: 'ct-badge-ok', icon: '✓' },
  B: { label: '官方资料明确', short: '官方明确', cls: 'ct-badge-ok', icon: '●' },
  C: { label: '资料明确提及', short: '资料提及', cls: 'ct-badge-cond', icon: '◐' },
  D: { label: '指定条件/套餐', short: '限定套餐', cls: 'ct-badge-warn', icon: '△' },
  E: { label: '资料存在冲突', short: '存在冲突', cls: 'ct-badge-err', icon: '!' },
  F: { label: '明确不支持', short: '不支持', cls: 'ct-badge-err', icon: '×' },
  G: { label: '信息不足待核实', short: '待核实', cls: 'ct-badge-muted', icon: '?' },
}

export const brands = brandsRaw as any[]
export const clients = clientsRaw as any[]
export const platforms = platformsRaw as any[]
export const compatMatrix = matrixRaw as any[]
export const protocols = protocolsRaw as any[]
export const speedtests = speedtestsRaw as { manifest: any; totalRecords: number; records: any[] }
export const aiTools = aiToolsRaw as any[]
export const shortDrama = shortDramaRaw as any
export const freeResources = freeResourcesRaw as any[]

export const GUANGSUYUN_AFF_URL = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y'
export const AFFILIATE_DISCLOSURE = '含推广链接，通过链接注册可能为本站带来佣金。'

export const NAV_ITEMS = [
  { label: '首页', href: '/', match: '^/$' },
  {
    label: '设备适配',
    href: '/devices/',
    match: '^/devices/',
    children: [
      { label: 'Windows 适配', href: '/devices/windows/', desc: '桌面端与系统代理/TUN' },
      { label: 'macOS 适配', href: '/devices/macos/', desc: 'Apple Silicon 与 Intel' },
      { label: 'Android 适配', href: '/devices/android/', desc: 'APK 架构与 VPN 权限' },
      { label: 'iPhone / iPad', href: '/devices/ios/', desc: '商店区域与软件授权' },
      { label: 'Linux 适配', href: '/devices/linux/', desc: '发行版与命令行内核' },
      { label: '路由器 OpenWrt', href: '/devices/router/', desc: '软路由插件与回滚' },
      { label: '多设备组合适配', href: '/devices/multiple-devices/', desc: '跨平台软件与并发核对' },
    ],
  },
  {
    label: '客户端',
    href: '/clients/',
    match: '^/clients/',
    children: [
      { label: '客户端大全（28款）', href: '/clients/', desc: '按平台与内核筛选' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/', desc: '桌面 Mihomo 主力' },
      { label: 'FlClash', href: '/clients/flclash/', desc: '多端统一界面' },
      { label: 'Clash Mi', href: '/clients/clash-mi/', desc: '跨平台轻量选择' },
      { label: 'v2rayN / v2rayNG', href: '/clients/v2rayn/', desc: '多核心通用管理' },
      { label: 'Shadowrocket', href: '/clients/shadowrocket/', desc: 'iOS 常见付费工具' },
      { label: 'OpenClash 软路由', href: '/clients/openclash/', desc: 'OpenWrt 固件适配' },
    ],
  },
  {
    label: '品牌研究',
    href: '/brands/',
    match: '^/(brands|compatibility|pricing|research)/',
    children: [
      { label: '全部品牌档案（34家）', href: '/brands/', desc: '按商业展示或客观条件筛选' },
      { label: '光速云旗舰研究', href: '/brands/guangsuyun/', desc: '设备、订阅与套餐全核查' },
      { label: '订阅兼容性矩阵', href: '/compatibility/', desc: 'A–G 证据等级总表' },
      { label: '套餐价格对比', href: '/pricing/', desc: '月付 / 年付 / 一次性' },
      { label: '数据与测速证据库', href: '/research/', desc: '24张历史测速与解锁截图' },
    ],
  },
  {
    label: '故障排查',
    href: '/diagnostics/',
    match: '^/(diagnostics|guides|network|risk)/',
    children: [
      { label: '交互式故障诊断', href: '/diagnostics/', desc: '三层分支排查助手' },
      { label: '订阅导入/更新失败', href: '/diagnostics/subscription-failed/', desc: '权限、格式与网络核查' },
      { label: '节点全部超时排查', href: '/diagnostics/timeout/', desc: '系统时间、DNS与TLS' },
      { label: '使用教程中心', href: '/guides/', desc: '新手、规则、DNS与TUN' },
      { label: '网络协议百科', href: '/network/', desc: 'VLESS/Trojan/IEPL/IPLC' },
      { label: '风险与消费保障', href: '/risk/', desc: '订阅安全与预付风险' },
    ],
  },
  {
    label: '选购工具',
    href: '/tools/',
    match: '^/(tools|ai|resources)/',
    children: [
      { label: '全部工具总览（12款）', href: '/tools/', desc: '浏览器本地计算零上传' },
      { label: '兼容性检查器', href: '/tools/compatibility-check/', desc: '按设备+品牌+套餐核对' },
      { label: '客户端选择向导', href: '/tools/client-selector/', desc: '依据使用条件推荐' },
      { label: '品牌横向比较', href: '/tools/brand-compare/', desc: '2–4家客观字段对照' },
      { label: '套餐匹配器', href: '/tools/plan-matcher/', desc: '先查兼容再看预算' },
      { label: '流量与价格计算器', href: '/tools/traffic-calculator/', desc: '含公式与口径说明' },
      { label: 'AI 工具与短剧专题', href: '/ai/', desc: '45款AI与40款短剧工具' },
      { label: '免费资源库（48份）', href: '/resources/', desc: '测速/SEO/开源工具' },
    ],
  },
]
