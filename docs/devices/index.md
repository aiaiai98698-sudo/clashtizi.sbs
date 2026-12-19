---
seoTitle: "设备适配中心：按Windows/macOS/Android/iPhone/Linux/路由器选客户端"
description: "从你的设备操作系统出发查询适用客户端、内核与订阅核对清单，并提供多设备组合规划入口。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "设备适配"
wide: true
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"本站设备适配中心说的“四层适配模型”具体指哪四层？","acceptedAnswer":{"@type":"Answer","text":"四层分别是：第 1 层设备硬件与操作系统（CPU架构、OS版本、VPN/TUN权限）、第 2 层客户端软件（官方渠道、授权模式、维护状态）、第 3 层代理内核（Mihomo、Xray、sing-box、v2fly）以及第 4 层机场套餐订阅权限（是否提供订阅链接、套餐限制、协议与设备上限）。只有四层全部匹配，连接才能稳定可用。"}},{"@type":"Question","name":"资料库收录的 28 款客户端里，哪些真正覆盖了五大终端平台？","acceptedAnswer":{"@type":"Answer","text":"根据 data/clients/clients.json 当前平台标签，同时覆盖 Windows、macOS、Linux、Android 与 iOS/iPadOS 的客户端共 3 款：Hiddify（Xray/sing-box）、Karing（sing-box）和 Clash Mi（Mihomo）。FlClash 覆盖 Windows、macOS、Linux 与 Android 四端，不包含 iOS。各端安装包与功能差异仍需按官方版本核对。"}},{"@type":"Question","name":"“客户端字段明确提及 Clash 的有 3 家”是不是说市场上只有这 3 家支持 Clash？","acceptedAnswer":{"@type":"Answer","text":"不是。这 3 家（光速云 C 级、快狸 D 级仅限一次性订阅、小明 Cloud C 级）仅代表本站当前 34 家品牌资料的字段覆盖情况，不代表市场上仅这 3 家支持 Clash。例如大佬云、速界、光年梯、可信云也提及了第三方订阅但未列具体软件名，购买前仍需向品牌确认。"}},{"@type":"Question","name":"开源或免费的代理客户端是不是就自带免费节点或流量？","acceptedAnswer":{"@type":"Answer","text":"不是。所有资料库收录的客户端（无论免费开源还是 App Store 付费商店软件）都只是本地网络代理与规则管理软件，本身不附送任何跨境节点、流量或机场服务。节点和流量需要另行通过第 4 层的机场订阅服务获取，两类成本应分开核算。"}},{"@type":"Question","name":"28 款客户端里有哪些需要特别注意付费授权或应用内购买？","acceptedAnswer":{"@type":"Answer","text":"在结构化字段 licenseType 中，Shadowrocket、Stash、Quantumult X 与 Surge Mac 共 4 款标为 paid_store_check。此外，Surge 5（iOS）与 Potatso 虽然基础字段标为 open_source_or_free_check，但其商店资料明确提示包含应用内购买或订阅/一次性购买选项。具体价格随区服和开发者策略变化，请以官方商店页为准。"}},{"@type":"Question","name":"为什么部分机场写了“全平台支持”，却不能导入 Clash 或 OpenClash？","acceptedAnswer":{"@type":"Answer","text":"因为“全平台支持”经常是指品牌自己提供了 Windows、macOS、Android、iOS 的专属登录客户端，并不等价于开放标准订阅链接。资料库中的 F 级品牌（隐形人、灵猫网络、SOGO云、闪跃、全球云）均明确记录为专属客户端、不提供订阅链接，无法直接用于第三方通用客户端。"}},{"@type":"Question","name":"快狸的 Clash 支持为什么被评为 D 级而不是 C 级？","acceptedAnswer":{"@type":"Answer","text":"因为快狸原资料明确写明：自研客户端为主，Clash 与 Shadowrocket 仅限一次性订阅，且本站当前提取的快狸价格表仅含月付 50GB–1TB 与年付 30GB 档，缺少对应一次性价格表。普通月付或年付用户不能据此判定支持 Clash，所以必须归为 D 级（指定条件/套餐）。"}},{"@type":"Question","name":"NekoBox for Android 现在还能继续下载安装吗？","acceptedAnswer":{"@type":"Answer","text":"不建议将其作为新建设备的首选。根据 SRC-05 档案记录，NekoBox for Android 原项目已于 2026-11-21 归档，且原资料同时记录了其同名 Google Play 版本被第三方控制的警告。现存用户建议规划迁移至仍在维护的 v2rayNG、Clash Meta for Android、FlClash 或 sing-box for Android (SFA)。"}},{"@type":"Question","name":"换了新手机或电脑后，迁移代理配置最安全的步骤是什么？","acceptedAnswer":{"@type":"Answer","text":"推荐四步法：先在旧机完整备份订阅地址、规则与覆写配置；确认新机系统架构和目标客户端配置格式（YAML vs sing-box JSON）；在新机并行安装验证连通性、DNS 与设备在线数，暂不卸载旧机；确认新机稳定后再删除旧机配置、卸载软件并在机场面板重置订阅 Token。"}},{"@type":"Question","name":"机场品牌介绍里写了 VLESS，为什么旧版 Clash 导入后节点丢失或报错？","acceptedAnswer":{"@type":"Answer","text":"VLESS（尤其是搭配 REALITY 或 Vision）以及较新的 AnyTLS、Hysteria 2 协议高度依赖客户端底层内核版本。旧版 Clash 内核早已停止跟进这些新协议参数，必须升级到 Mihomo、较新 Xray 或 sing-box 等现代内核客户端，并核对订阅模板是否与目标内核兼容。"}},{"@type":"Question","name":"OpenWrt 软路由安装代理插件前必须检查哪几项硬指标？","acceptedAnswer":{"@type":"Answer","text":"至少核对四项：一是固件分支（如 HomeProxy 面向 ImmortalWrt 而非全部 OpenWrt）；二是 OpenWrt 版本、Linux 内核与防火墙框架（如 Nikki 要求 OpenWrt ≥ 24.10、内核 ≥ 5.13 及 firewall4）；三是 CPU 架构（如 ARM64/AMD64）；四是 /overlay 可用闪存空间与内存，防止写满变砖。"}},{"@type":"Question","name":"本站 2026-08-11 与 2026-08-19 的测速截图能用来给机场排快慢吗？","acceptedAnswer":{"@type":"Answer","text":"不能。data/evidence/speedtests.json 收录的 24 条记录全部标记为 review-required 单日快照，不同品牌测试时间与环境并不一致，也不包含长期稳定性与全天并发样本，更不能覆盖全部 AI/流媒体账号可用性。这些截图仅用于辅助核对当时出现的协议字段（如 Shadowsocks、VLESS、AnyTLS）与节点存在记录。"}}]}
---
# 设备适配中心

先确认你的设备与操作系统，再匹配客户端软件、代理内核和机场套餐订阅权限。本站不默认推荐“单一万能软件”，而是按平台边界给出可核查的候选列表。

<div class="ct-grid-3" style="margin:20px 0;">
<a href="/devices/windows/" class="ct-card"><h3>Windows</h3><p>梳理Windows平台可用的Clash Verge Rev、FlClash、v2rayN、Clash Mi等软件资料、架构核对与系统代理/TUN注意事项。</p></a>
<a href="/devices/macos/" class="ct-card"><h3>macOS</h3><p>整理macOS平台区分Apple Silicon（arm64）与Intel（x86_64）的客户端清单、DMG/PKG安装核对与权限要点。</p></a>
<a href="/devices/android/" class="ct-card"><h3>Android</h3><p>覆盖v2rayNG、FlClash、Clash Meta for Android、NekoBox与sing-box for Android的平台资料与权限说明。</p></a>
<a href="/devices/ios/" class="ct-card"><h3>iPhone / iPad</h3><p>对比Shadowrocket、Stash、Quantumult X、Surge 5与Hiddify等iOS客户端的商店授权条件、系统要求与订阅权限区别。</p></a>
<a href="/devices/linux/" class="ct-card"><h3>Linux</h3><p>整理Clash Verge Rev、v2rayN、FlClash、v2rayA与sing-box在Linux桌面及无头环境下的发行版与权限要点。</p></a>
<a href="/devices/router/" class="ct-card"><h3>路由器 (OpenWrt)</h3><p>梳理软路由插件与固件版本、firewall4、LuCI、闪存空间和配置回滚的关键检查项目。</p></a>
</div>

## 多设备组合规划

如果你同时使用电脑、手机或软路由，建议直接打开组合规划器识别跨平台统一客户端与独立软件授权差异。

<MultiDevicePlanner />

## 四层适配模型：设备硬件、客户端、代理内核与订阅权限

选购代理服务或排查连接故障时，最常见的误区是把“连不上”“节点缺失”或“无法导入”笼统归咎于某一款软件或某一家机场。从网络工程角度看，一次可用且可控的代理连接必须同时满足四个相互独立的层级条件，任何一层出现不匹配，上层体验都会直接失效。本站坚持<strong>先看设备，再选订阅</strong>，本质上就是要求用户在付款和安装前先完成这四层的逐一核验。

```text
[第 1 层] 设备硬件与操作系统层 (CPU架构 / OS版本 / 权限模型 / 存储与内存)
    └── 决定能否安装软件、驱动是否签名、后台是否被系统回收
[第 2 层] 客户端软件层 (GUI/CLI交互 / 配置管理 / 授权模式 / 维护状态)
    └── 决定交互体验、订阅更新方式、软件是否收费及是否仍在维护
[第 3 层] 代理内核层 (Mihomo / Xray / sing-box / v2fly)
    └── 决定能否解析特定配置格式与加密传输协议（VLESS / Hysteria 2 / AnyTLS等）
[第 4 层] 机场套餐订阅权限层 (第三方订阅开关 / 协议矩阵 / 套餐限制 / 设备上限)
    └── 决定品牌是否真正开放订阅链接，以及所购档位是否包含目标客户端权限
```

四层模型的工程价值在于隔离问题边界。例如，某款旧版客户端本身没有损坏，但因为底层内核不支持较新的 AnyTLS 或 VLESS REALITY 参数，导入机场订阅后就会出现节点列表为空；又或者某个品牌在宣传物料中列出多平台图标，但实际只提供账号登录式的专属客户端，并不下发 Clash YAML 或 sing-box 配置链接，此时无论换用多新的第三方软件都无法接入。把四个层级拆开后，每一次选型和排障都可以对应到具体可验证的证据点。

| 适配层级 | 关键核验要素 | 常见失效现象 | 独立核验方式 |
|---|---|---|---|
| 第 1 层：硬件与 OS | CPU 指令集（x64/amd64、ARM64、armeabi-v7a）、OS 最低版本、VPN/TUN 权限、路由器闪存与内存 | 安装包提示不兼容、闪退、TUN 无法创建虚拟网卡、后台频繁断连 | 查看系统信息页、终端 `uname -m`、固件 `firewall4`/内核版本 |
| 第 2 层：客户端软件 | 发行渠道真实性、是否归档或更名、是否含应用内购买、是否支持系统代理/TUN/透明代理 | 找不到正版入口、误装仿冒商店包、提示未授权付费、订阅无法定时刷新 | 核对官方 GitHub Release 或 App Store 开发者与产品 ID |
| 第 3 层：代理内核 | 内核家族（Mihomo、Xray、sing-box、v2fly）、配置 Schema 兼容、协议特性支持 | 订阅成功拉取但全部超时、解析 YAML/JSON 报错、部分新协议节点被过滤 | 对照客户端档案内关联内核及官方协议变更日志 |
| 第 4 层：订阅与套餐 | 品牌是否提供通用订阅、是否按月付/一次性分档授权、协议与地区分布、同时在线设备数 | 后台无“复制订阅”按钮、月付用户被提示仅限专属端、账号异地互踢 | 付款前核对当前套餐页条款、本站兼容等级（C/D/E/F/G）及客服回复 |

需要特别强调的是，<strong>客户端软件本身不附送任何节点、流量或机场服务</strong>。开源或免费软件解决的是“本地转发与规则调度”，付费商店客户端解决的是“特定系统的原生体验与高级调试”，而真正产生跨境链路和月度成本的是第 4 层的机场订阅服务。把这四层混淆在一起，正是新手误购专属客户端套餐或重复购买付费 App 的首要原因。

## 跨平台六大系统全景对比矩阵（基于 28 款资料收录客户端）

根据本站客户端知识库（`data/clients/clients.json`，来源编号 `SRC-05`，查阅核验备注日期为 2026-12-09）当前收录的 <strong>28 款真实客户端实体</strong>，各操作系统平台的候选数量并非互斥，而是存在跨平台重叠。按平台标签统计，Windows 收录 10 款、macOS 收录 11 款、Linux 收录 10 款、Android 收录 8 款、iOS/iPadOS 收录 11 款、OpenWrt/软路由收录 4 款。下面这张全景矩阵用于快速比较六大平台在底层网络接管、权限门槛、配置生态与授权结构上的根本差异。

| 操作系统平台 | 资料收录款数 | 核心网络接管机制 | 主要配置/内核生态 | 软件授权分布特征 | 典型系统级限制与维护提示 |
|---|---|---|---|---|---|
| Windows (10/11) | 10 款 | WinINET 系统代理、环境变量、Wintun TUN 虚拟网卡 | Mihomo (YAML)、Xray、sing-box (JSON) | 10 款在档案中均标为 `open_source_or_free_check` | 需核对 x64/ARM64 与 WebView2/VC++ 运行库；安全软件易对代理核心误报 |
| macOS | 11 款 | 系统代理、NetworkExtension / utun TUN、增强模式 | Mihomo (YAML)、Xray、sing-box、Surge 生态 | 10 款开源/免费核对；1 款商店/官网付费核对（Surge Mac） | 需严格区分 Apple Silicon (arm64) 与 Intel (x86_64)；Surge Mac 非 Mac App Store 分发 |
| Linux | 10 款 | 系统代理/环境变量、TUN、iptables/nftables 透明代理、Web 管理 | Mihomo (YAML)、Xray、sing-box (JSON) | 10 款在档案中均标为 `open_source_or_free_check` | 需区分桌面 GUI 与无头服务器场景，注意 glibc/musl 及系统服务权限 |
| Android | 8 款 | 系统级 VPNService 隧道（单槽位互斥）、分应用代理 | Xray/v2fly、Mihomo/ClashMeta、sing-box | 8 款在档案中均标为 `open_source_or_free_check` | 厂商 ROM 后台省电策略易杀进程；NekoBox 原仓库已于 2026-11-21 归档且有仿冒警告 |
| iOS / iPadOS | 11 款 | NEPacketTunnelProvider（VPN 扩展） | Shadowrocket、Mihomo、sing-box、Surge/Stash/圈X | 3 款档案标为 `paid_store_check`，另有内购/订阅提示款 | 依赖非国区 Apple ID 或对应商店分发状态；后台内存受系统严格限制 |
| OpenWrt / 软路由 | 4 款 | TPROXY / REDIRECT / TUN 透明代理（nftables/firewall4） | Mihomo、Xray、sing-box | 4 款开源/免费核对（LuCI 插件形态） | 高度依赖固件分支（OpenWrt vs ImmortalWrt）、内核版本与闪存/内存余量 |

从生态覆盖角度观察，真正横跨五大终端平台（Windows、macOS、Linux、Android、iOS/iPadOS）的客户端在资料库中共有 3 款，分别是 <strong>Hiddify</strong>（Xray / sing-box）、<strong>Karing</strong>（sing-box）与 <strong>Clash Mi</strong>（Mihomo）。覆盖四大平台（Windows、macOS、Android、Linux，不含 iOS）的则是 <strong>FlClash</strong>（原仓库 `chen08209/FlClash` 已跳转至 `concord-net/FlClash`，项目基于 ClashMeta）。这四款跨平台软件对于多设备用户具有较低的心智切换成本，但具体各平台的发行包状态、功能完整度与协议解析能力仍需按各端实际版本单独核对，不能把桌面端能力简单等同于移动端。

此外，在平台能力之外还存在明显的“项目维护状态漂移”。除了前述 FlClash 仓库地址跳转外，<strong>Mihomo Party</strong> 已更名为 <strong>Clash Party</strong>（旧名称保留为别名），而 <strong>NekoBox for Android</strong> 原项目在资料记录中已于 2026-11-21 归档，且存在同名 Google Play 版本被第三方控制的警示。如果用户在第三方教程里看到两三年前的下载链接或包名，直接照抄往往会踩中失效链接、停止维护版本甚至仿冒应用风险。

## 28 款客户端档案总览：平台归属、内核家族与官方来源核对

为方便你在单页内横向查全所有实体并直达对应档案，下表完整列出 `data/clients/clients.json` 中的 28 款客户端记录。表中“关联内核”“配置格式”“协议字段”均严格取自数据库原始字段；字段写为“待按版本核对”并不代表软件不支持相关内核，仅表示当前结构化字段尚未统一录入，查阅时应同步核验官方来源页。

| 序号 | 客户端（含常见别名） | 档案覆盖平台 | 档案关联内核 | 授权字段标签 | 维护或核验要点 |
|---|---|---|---|---|---|
| 1 | [Clash Verge Rev](/clients/clash-verge-rev/) | Win / macOS / Linux | Mihomo | 开源/免费核对 | 主打 Clash YAML、系统代理与 TUN |
| 2 | [v2rayN](/clients/v2rayn/) | Win / macOS / Linux | Xray / sing-box | 开源/免费核对 | 多核心与 sing-box 格式，勿与 Android 端混同 |
| 3 | [FlClash](/clients/flclash/) | Win / macOS / Linux / Android | 待按版本核对 | 开源/免费核对 | 原仓库跳转至 `concord-net/FlClash`，基于 ClashMeta |
| 4 | [Clash Nyanpasu](/clients/clash-nyanpasu/) | Win / macOS / Linux | 待按版本核对 | 开源/免费核对 | 桌面配置增强与多内核，资产以版本为准 |
| 5 | [Hiddify](/clients/hiddify/) | Win / macOS / Linux / Android / iOS | Xray / sing-box | 开源/免费核对 | 跨五平台，列出 sing-box 格式 |
| 6 | [Karing](/clients/karing/) | Win / macOS / Linux / Android / iOS | sing-box | 开源/免费核对 | 跨五平台，说明支持 Clash/sing-box 路由规则 |
| 7 | [Clash Mi](/clients/clash-mi/) | Win / macOS / Linux / Android / iOS | Mihomo | 开源/免费核对 | 跨五平台，YAML 配置格式 |
| 8 | [Clash Party](/clients/clash-party/) | Win / macOS / Linux | 待按版本核对 | 开源/免费核对 | 原名 Mihomo Party，macOS/Linux 包需核对发行版 |
| 9 | [v2rayNG](/clients/v2rayng/) | Android | Xray / v2ray | 开源/免费核对 | Android 独立客户端，勿与桌面 v2rayN 混同 |
| 10 | [Clash Meta for Android](/clients/clash-meta-for-android/) | Android | 待按版本核对 | 开源/免费核对 | 简称 CMFA，包名 `com.github.metacubex.clash.meta` |
| 11 | [NekoBox for Android](/clients/nekobox-android/) | Android | 待按版本核对 | 开源/免费核对 | 2026-11-21 已归档；警惕同名 Play 仿冒版 |
| 12 | [SFA / sing-box for Android](/clients/sing-box-android/) | Android | sing-box | 开源/免费核对 | 官方客户端目录确认入口，原生配置 |
| 13 | [Shadowrocket（小火箭）](/clients/shadowrocket/) | iOS / iPadOS | 待按版本核对 | 付费商店核对 | App Store 产品 ID `id932747118` |
| 14 | [Stash](/clients/stash/) | iOS / iPadOS | 待按版本核对 | 付费商店核对 | Clash 风格规则与覆写，ID `id1596063349` |
| 15 | [Quantumult X（圈X）](/clients/quantumult-x/) | iOS / iPadOS | 待按版本核对 | 付费商店核对 | 规则、重写、脚本与 DNS，ID `id1443988620` |
| 16 | [Surge 5（Surge iOS）](/clients/surge-ios/) | iOS / iPadOS | 待按版本核对 | 开源/免费核对（含内购提示） | App Store 注明含应用内购买，实际授权以商店为准 |
| 17 | [SFI / sing-box（iOS）](/clients/sing-box-ios/) | iOS / iPadOS | 待按版本核对 | 开源/免费核对 | 官方 Apple 文档 SFI/SFM/SFT 体系，关注分发变化 |
| 18 | [Streisand](/clients/streisand/) | iOS / iPadOS | 待按版本核对 | 开源/免费核对 | 字段列 VLESS/VMess/Trojan，其他协议待确认版本 |
| 19 | [Potatso](/clients/potatso/) | iOS / iPadOS | Mihomo | 开源/免费核对（含付费说明） | 商店资料称兼容 Mihomo 并列月/年/一次性购买 |
| 20 | [OneClick](/clients/oneclick/) | iOS / iPadOS | 待按版本核对 | 开源/免费核对 | 字段列 VMess/Shadowsocks/Trojan，注意同名辨别 |
| 21 | [Surge Mac](/clients/surge-mac/) | macOS | 待按版本核对 | 付费商店核对 | 官方购买 FAQ 明确非 Mac App Store 分发 |
| 22 | [SFM / sing-box for macOS](/clients/sing-box-macos/) | macOS | 待按版本核对 | 开源/免费核对 | 官方 Apple 文档独立包，需核对 CPU 架构 |
| 23 | [v2rayA](/clients/v2raya/) | Win / macOS / Linux | Xray | 开源/免费核对 | Web 管理客户端，Linux 主机与透明代理场景常用 |
| 24 | [sing-box for Desktop](/clients/sing-box-desktop/) | Win / Linux | 待按版本核对 | 开源/免费核对 | 官方目录列 Windows/Linux 桌面入口，与核心程序区分 |
| 25 | [OpenClash](/clients/openclash/) | OpenWrt | Mihomo | 开源/免费核对 | LuCI 规则代理与透明代理，需核查依赖包 |
| 26 | [PassWall2](/clients/passwall2/) | OpenWrt | Xray / sing-box | 开源/免费核对 | `luci-app-passwall2`，多核心与访问控制 |
| 27 | [Nikki](/clients/nikki/) | OpenWrt | Mihomo | 开源/免费核对 | README 明确 OpenWrt ≥ 24.10、内核 ≥ 5.13、firewall4 |
| 28 | [HomeProxy](/clients/homeproxy/) | OpenWrt/ImmortalWrt | sing-box | 开源/免费核对 | 定位 ImmortalWrt，明确 ARM64/AMD64，勿泛化适配 |

表中有两点细节最值得设备选型者留意。第一，<strong>字段区分“应用内付费”与“基础授权标签”</strong>：`Surge 5` 与 `Potatso` 在结构化字段 `licenseType` 中保留了 `open_source_or_free_check`，但它们的原始核验说明分别明确记录了“应用内购买”和“月订阅、年订阅或一次性购买”。因此判断软件是否需要花钱，永远不能只看“能否免费下载”，而要核对 App Store 产品页的 In-App Purchases 条目以及功能锁边界。第二，<strong>名字相近不等于配置互通</strong>：`v2rayN` 与 `v2rayNG` 是同一作者体系下的桌面端与 Android 端；`Surge 5` 与 `Surge Mac` 的分发渠道和授权体系完全独立；`sing-box` 则同时存在核心二进制程序与 SFI/SFM/SFA/Desktop 图形客户端之分。

## 硬件架构与操作系统边界审计方法

在点击任何下载链接之前，花 60 秒确认硬件架构与系统边界，能避免绝大多数“装不上、打不开、开了断网”的问题。不同平台需要核验的物理与系统约束差异极大，以下按六大终端给出可直接执行的审计步骤。

### 桌面端：Windows 与 macOS 的架构及权限分界

在 Windows 设备上，首先进入“设置 → 系统 → 系统信息”，核对“系统类型”是 <strong>基于 x64 的处理器</strong> 还是 <strong>基于 ARM 的处理器</strong>（例如高通骁龙平台）。虽然部分 ARM64 Windows 设备可以通过仿真层运行 x64 图形界面，但涉及 Wintun 驱动、TUN 虚拟网卡以及高频网络包转发时，架构不匹配会带来显著性能损耗甚至驱动加载失败。其次需确认 Windows 10/11 是否具备 WebView2 Runtime 与 Visual C++ 运行库（完整细节见 [Windows 设备适配指南](/devices/windows/)）。

在 macOS 设备上，点击左上角“关于本机”即可区分 <strong>Apple Silicon（M 系列芯片，arm64）</strong> 与 <strong>Intel（x86_64）</strong>。安装包通常提供 `.dmg` 或 `.pkg`，并分别标注 `arm64`、`aarch64`、`x64` 或 `universal`。还需注意 macOS 的系统安全机制（Gatekeeper）会对未公证的开源应用发出拦截提示，且开启增强模式或 TUN 往往需要安装系统网络扩展或赋予管理员辅助服务权限。对于非 Mac App Store 分发的软件（例如 Surge Mac），务必仅从官方发布说明页获取下载入口。

### 移动端：Android 的 ABI 与后台保活，Apple 的商店区域与内存上限

Android 设备的 CPU 架构常见为 `arm64-v8a`（绝大多数近代手机）与较旧的 `armeabi-v7a`，部分模拟器或桌面容器为 `x86_64`。从 GitHub 下载 APK 时，若选错 ABI 会直接提示解析包失败或安装后闪退。更重要的是权限与系统限制：Android 在同一时刻<strong>仅允许一个应用占用系统 VPNService 通道</strong>，因此无法同时开启代理客户端和需要创建 VPN 接口的广告拦截器或企业 VPN。此外，国内定制 ROM 的激进省电调度经常在锁屏数分钟后杀死后台代理核心，用户必须主动为可信客户端配置“电池无限制”与自启动白名单。

iOS/iPadOS 的硬边界则集中在两条线：<strong>分发渠道（商店地区/Apple ID）</strong> 与 <strong>NEPacketTunnelProvider 扩展内存限制</strong>。由于苹果封闭的沙盒机制，用户无法像 Android 那样自由侧载 APK，Shadowrocket、Stash、Quantumult X、Surge 5 等客户端必须通过具备购买/下载权限的 App Store 账号安装。而在运行期，当导入包含数万条规则集（Rule Provider）或超大 GeoSite/GeoIP 数据库的配置文件时，低内存旧款 iPhone 极易触发系统 OOM（内存超限）强杀 VPN 扩展，表现为“开关自动弹回关闭”或“息屏断流”。遇到此类情况，精简规则集、关闭不必要的脚本和本地重写往往比频繁换节点有效得多。

### 进阶端：Linux 发行版与 OpenWrt 固件硬指标

Linux 环境必须先区分“带图形界面的桌面工作站”（如 Ubuntu/Fedora GNOME、KDE）与“无头服务器/软路由”（SSH 管理）。桌面用户可从 Clash Verge Rev、FlClash、v2rayN 等客户端中按 `.deb` / `.rpm` / `.AppImage` 发行包选择，但仍需留意 glibc 版本与 Wayland/X11 兼容性。无头主机或小型网关则更适合使用 Web 界面管理的 <strong>v2rayA</strong> 或官方核心配合 systemd 服务托管，同时提前规划好 iptables 与 nftables 防火墙规则。

OpenWrt 软路由是硬件与固件约束最严格的平台。在安装任意插件前，建议通过 SSH 执行基础体检命令，确认三类硬指标：

| 审计维度 | OpenWrt 常见核查命令 | 为什么必须先查 | 对应资料库提示 |
|---|---|---|---|
| 固件发行分支 | `cat /etc/openwrt_release` | 原版 OpenWrt 与 ImmortalWrt 软件源、插件依赖不完全兼容 | HomeProxy 明确面向 ImmortalWrt，不能泛化至全部 OpenWrt |
| 内核与防火墙框架 | `uname -r` 与 `which fw4` | firewall4 (nftables) 与旧版 firewall3 (iptables) 透明代理机制不同 | Nikki README 明确要求 OpenWrt ≥ 24.10、内核 ≥ 5.13 及 firewall4 |
| CPU 架构与剩余空间 | `uname -m` 与 `df -h /overlay` | 代理核心与 Geo 数据文件体积较大，16MB/32MB 小闪存极易写满变砖 | HomeProxy 明确 ARM64/AMD64；安装前应确认 `/overlay` 可用余量 |

## 客户端软件授权成本与机场订阅成本的拆分核算

很多用户在做预算时容易把两笔完全不同的钱混在一起：一是<strong>一次性或周期性的客户端软件授权费</strong>，二是<strong>按月、按年或按流量总额计费的机场订阅费</strong>。清晰地拆分这两类成本，不仅能防止花冤枉钱，还能规避“免费送付费客户端账号”带来的隐私与供应链风险。

根据本站 `data/clients/clients.json` 当前统计，28 款收录客户端中有 <strong>24 款标记为 `open_source_or_free_check`</strong>，<strong>4 款标记为 `paid_store_check`</strong>（Shadowrocket、Stash、Quantumult X、Surge Mac）。但请务必结合上文所述的细节说明：标注为 `open_source_or_free_check` 的 `Surge 5` 与 `Potatso` 在商店页说明中涉及应用内购买或订阅制授权，因此实际核算时应当把 Apple 生态里的商业客户端视为独立支出项。由于各区 App Store 汇率、税费和开发者调价随时变化，本站<strong>不写死或臆造任何商店客户端的实时价格</strong>，购买前请直接以官方商店页面显示金额为准。

| 成本类别 | 代表对象 | 计费模式特征 | 常见误区与避坑建议 |
|---|---|---|---|
| 客户端软件授权（可选） | Shadowrocket、Stash、Quantumult X、Surge Mac、Surge 5（内购）、Potatso（内购/订阅） | 商店一次性买断、功能分层内购或独立订阅授权 | 不要在淘宝/闲鱼或群聊购买“共享已购 Apple ID”登录 iCloud，极易导致设备锁机与数据外泄；若不想付费买客户端，可先核对 Hiddify、Karing、Clash Mi 等跨平台免费方案 |
| 免费/开源客户端 | Clash Verge Rev、v2rayN、FlClash、v2rayNG、CMFA、OpenClash 等 | 开源或免费分发，无官方节点附赠 | 免费客户端不等于免费网络服务；任何要求输入机场密码才能下载的“魔改版客户端”都应警惕后门与流量劫持 |
| 机场订阅服务（必选） | 光速云、暮光加速、小明 Cloud 等品牌套餐 | 月付、年付折算或一次性流量包（总额非月度重置） | 务必区分“年付折算月均”与“真实月付价格”，并区分“每月重置流量”与“一次性总流量”。例如光速云轻量版原表为 99元/年（69GB/月），折合 8.25元/月但须一次付 99元；147元套餐则是 247GB 一次性总量而非每月重置 |
| 平台生态附加条件 | 非国区 Apple ID 充值、软路由硬件购置 | 礼品卡/海外支付方式或硬件一次性投入 | 仅有一部 iPhone 轻度使用时，先评估是否真的需要购置软路由；先确认品牌是否支持通用订阅，再为 Stash/Surge 等高阶客户端付费 |

一套理性的多设备预算顺序应该是：<strong>先确定主力设备集合 → 优先挑选覆盖最多终端的免费开源客户端验证可行性 → 再确认目标机场品牌及具体套餐是否开放第三方订阅 → 仅当确认免费端无法满足特定需求（如 iOS 高级重写、网络抓包调试、Apple TV 规则托管）时，再投入商店客户端授权费</strong>。如果你已经拥有 Windows PC、Mac 和 Android 手机，完全可以先在免费客户端生态内跑通全部配置，避免把预算提前锁死在某一套封闭工具里。

## 34 家机场品牌兼容等级边界与字段审计（C/D/E/F/G 全景）

选择完客户端之后，真正的分水岭在于第 4 层：<strong>你准备购买的机场品牌，究竟有没有在当前资料中明确允许使用第三方客户端订阅？</strong>很多用户看到某款机场写着“全平台支持”“不限设备”，就默认它一定能导入 Clash Verge Rev 或 Shadowrocket，这是一个极其昂贵却高频发生的误判。因为“全平台支持”在不少厂商语境里，指的是“我们自己打包了 Windows/macOS/Android/iOS 四个专属客户端”，并不代表它会向用户开放标准订阅 URL。

本站依据 `data/brands/brands.json` 对全部 <strong>34 家收录品牌</strong>（含 30 家现行待核验品牌 `unverified_live` 与 4 家历史档案品牌 `historical_unverified`）进行了严格的客户端字段审计，采用 A–G 七级兼容性分级，其中 A（本站实测通过）与 B（官方资料明确完整验证）目前均为 0 家——这体现了本站对“未进行全版本独立实测绝不虚标 A/B”的证据克制。其余等级分布如下：

| 兼容等级 | 品牌数量 | 判定口径说明 | 代表品牌明细 | 购前核心动作 |
|---|---|---|---|---|
| C 级 | 6 家 | 资料明确提及相关客户端或第三方订阅，但具体 OS/版本/套餐限制仍待核实 | 光速云、小明 Cloud、大佬云、速界、光年梯、可信云 | 下单前确认所购套餐是否默认含通用订阅及格式类型（YAML/sing-box/URI） |
| D 级 | 1 家 | 仅在指定条件或特定套餐下提及支持第三方客户端，普通档位不可外推 | 快狸（Clash 与 Shadowrocket 仅限一次性订阅，当前清单无对应一次性价格表） | 普通月付/年付买家切勿假定支持 Clash，必须先向商家确认一次性套餐是否在售 |
| E 级 | 2 家 | 品牌不同来源资料存在直接描述冲突，须核实最新口径 | 无忧链接（正文专属端 vs 旧汇总第三方订阅）、Firefly（正文专属无订阅 vs 其他宣传不限客户端） | 视为“未确认”，避免以第三方客户端为核心诉求时盲目年付 |
| F 级 | 5 家 | 资料明确记载仅提供专属/自研客户端，不提供订阅链接 | 隐形人、灵猫网络、SOGO云、闪跃、全球云 | 若你的核心诉求是使用 Clash、Shadowrocket 或 OpenClash 软路由，直接排除该档 |
| G 级 | 20 家 | 客户端字段信息不足，或为历史档案（不入现行榜） | 现行待核实 16 家（暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi、一翻云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云）＋历史档案 4 家（宇宙云、灵动云、浪网、边缘节点） | 购买前一律按“未知”处理，优先选择可短期试错或能先查清订阅政策的方案 |

这里必须反复强调一个高频被引用的统计口径：<strong>在当前资料库的 34 家品牌中，“客户端字段”明确提及 Clash 的共有 3 家</strong>，分别是 <strong>光速云（C 级）</strong>、<strong>快狸（D 级，仅限一次性订阅）</strong> 与 <strong>小明 Cloud（C 级）</strong>。<strong>特别声明：这一数字仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash。</strong>同样，虽然大佬云、速界、光年梯、可信云（同属 C 级）的资料提及了“第三方订阅/第三方客户端”，但因为没有逐一列出具体软件名称，编辑部不会替商家补全为“支持 Clash”。另一方面，全库共有 20 家品牌的字段提及了自研或专属客户端，其中部分（如光速云、大佬云、速界、光年梯）属于“自研＋第三方并行”，而另一些（如 F 级的 5 家）则是“专属封闭、无订阅链接”。

如果你准备将机场用于 <strong>OpenWrt 软路由、Linux 无头主机或 Apple 生态进阶客户端（Stash / Quantumult X / Surge）</strong>，这份分级边界尤为关键。因为 F 级品牌（隐形人、灵猫网络、SOGO云、闪跃、全球云）即使自研端宣称覆盖多个系统，只要没有开放订阅链接，通常就无法把节点配置导入 OpenClash、PassWall2、Nikki 或 HomeProxy（注：SOGO云原始文字虽提及软路由，但正文同时注明不提供订阅，同样属于需要高度警惕且标为 F 级的冲突/封闭风险项）。此外，4 家历史档案品牌（宇宙云、灵动云、浪网、边缘节点）状态为 `historical_unverified`，不计入现行选购榜，仅保留作为历史记录与证据对比。

## 更换手机、电脑或重装系统时的跨设备迁移决策树

更换主力设备是代理配置最容易出现断流、配置丢失或账号风控的时刻。不同平台组合的迁移路径并不相同，核心原则只有一条：<strong>先保留旧机可用状态并导出纯配置资产，在新机完成校验且稳定运行后再清理旧机与轮换敏感凭证</strong>。

```text
准备更换或新增设备？
 ├── 场景 A：同类系统迁移（Win→Win / Android→Android / iPhone→iPhone）
 │    └── 确认新机架构/OS → 安装官方新版客户端 → 重新拉取订阅（或加密迁移配置文件）→ 检查 DNS/TUN
 ├── 场景 B：跨桌面系统（Windows ↔ macOS 或 Linux）
 │    └── 优先沿用同一客户端生态（Clash Verge Rev / FlClash / v2rayN / Karing / Hiddify）
 │         → 重写仅针对 OS 的网络设置（Wintun vs NetworkExtension / 绕过列表），勿直接照搬系统注册表项
 ├── 场景 C：跨移动系统（Android ↔ iOS/iPadOS）
 │    ├── 希望降低配置学习成本：可评估 Karing / Hiddify / Clash Mi 等跨五平台客户端
 │    └── 希望使用 iOS 原生强生态：从 Clash YAML 迁往 Stash，或确认订阅链接是否兼容 Shadowrocket/圈X
 ├── 场景 D：旧版停止维护客户端迁移
 │    ├── Windows 旧版 Clash for Windows → Mihomo 系（Clash Verge Rev / FlClash / Clash Party）
 │    └── Android 已归档 NekoBox → v2rayNG / CMFA / FlClash / sing-box for Android (SFA)
 └── 场景 E：从单机客户端扩展到家庭 OpenWrt 软路由
      └── 核查路由器固件/内核/fw4/空间 → 确认品牌非 F 级封闭端 → 先备份原路由配置再启用透明代理
```

### 迁移四步标准作业清单（避免断网与订阅泄露）

1. <strong>盘点与导出本地资产</strong>：在旧设备上记录你当前的客户端名称与内核版本、机场订阅 URL（切勿公开截图）、本地自定义规则（Rules）、分流策略组偏好、DNS 设置以及任何覆写脚本（Mixin/Override/Script）。如果是重装旧电脑，务必提前把导出文件备份到离线介质或加密笔记中。
2. <strong>核对格式转换与字段废弃</strong>：跨核心迁移最常见的坑是配置格式不一致。Clash/Mihomo 使用 YAML 格式；sing-box 使用 JSON Schema；v2rayN/v2rayNG 常用订阅 URI 列表或 Base64 节点串。当你从 Mihomo 迁往 sing-box 系客户端时，不要强行把 YAML 原文件当作 JSON 导入，而应先确认机场后台是否提供对应客户端格式，或者选用像 Karing 这样档案说明支持 Clash/sing-box 路由规则的客户端过渡。
3. <strong>并行验收与故障回滚</strong>：不要在新机未跑通之前就卸载旧机软件或重置机场订阅链接。先在新机关闭系统代理与 TUN 的冲突项，完成订阅拉取、节点延迟检测、国内直连站点访问、目标跨境服务访问及 DNS 泄漏自查。若出现“机场提示设备数超限”，先核对是否达到该套餐的同时在线上限（如部分品牌注明 VIP 3 台、SVIP 5 台，另一些标注不限设备但仍可能有风控策略）。
4. <strong>旧机退场与凭证轮换</strong>：如果旧手机或旧电脑准备出售、送人或交给他人维修，必须先在客户端内删除配置与订阅，再彻底卸载软件；随后进入机场管理面板<strong>重置订阅 Token</strong>（如果面板提供该功能），确保原设备即便残存缓存也无法继续消耗你的流量额度。

## 多设备安全基线与供应链防伪核查

代理客户端拥有极高的网络权限——系统代理可以接管浏览器与大部分应用流量，TUN 虚拟网卡与透明代理甚至能触达操作系统底层的所有 TCP/UDP 报文。因此，下载来路不明的“破解版”“去广告整合包”“机场内置未知魔改版”所带来的安全风险，远高于普通的办公软件。

在建立个人与家庭的多设备安全基线时，建议严格落实五条防伪与最小权限原则：

- <strong>唯一官方来源原则</strong>：任何开源客户端都只从其官方 GitHub Releases、官方文档目录或经核实的 App Store 产品 ID 获取。注意核对仓库重定向与更名动态，例如 FlClash 当前仓库跳转为 `concord-net/FlClash`，Mihomo Party 已更名为 Clash Party。对于已经归档的 NekoBox for Android，本站数据库明确记录了其同名 Google Play 版本被第三方控制的警告，务必拒绝从非核实渠道继续安装。
- <strong>安装包与签名校验</strong>：Windows/Linux 下载二进制文件后，养成核对 Release 页面附带的 SHA-256 哈希值的习惯；macOS 尽量优先使用经过开发者签名的发行版；Android 安装 APK 前确认包名一致性（例如 Clash Meta for Android 官方仓库注明包名为 `com.github.metacubex.clash.meta`）；iOS 安装前对照 App Store 页面底部开发者名称及 ID（例如 Shadowrocket `id932747118`、Stash `id1596063349`、Quantumult X `id1443988620`、Surge 5 `id1442620678`、Streisand `id6450534064`、Potatso `id1239860606`、OneClick `id1545555197`）。
- <strong>订阅链接视为密码管理</strong>：订阅 URL 本质上是携带鉴权密钥的拉取凭证，泄露订阅链接等于把账号流量余额交给对方。不要把带有 Token 的完整订阅链接粘贴进公开论坛、工单截图或来源不明的“在线订阅转换网站”；如果必须转换格式，优先选择客户端原生支持或本地可信转换工具。
- <strong>拒绝全局关闭系统防护</strong>：无论是 Windows Defender 还是企业终端安全软件，遇到代理核心误报时，都应该先核实文件哈希和来源，再对单一可信目录做精细化排除，绝不要图省事永久关闭实时防护或系统防火墙。
- <strong>区分私人设备与公用/办公设备</strong>：在公司受控电脑或校园公用机上部署代理软件、修改系统路由表或安装未知根证书，可能触发终端安全合规审计甚至影响公司内网 VPN 连通性。工作设备应优先遵守所在组织的网络合规策略。

## 核心协议与客户端生态的配合边界

设备选型还必须向下打通第 3 层代理内核与传输协议。根据本站协议库 `data/protocols/protocols.json`，目前主流订阅与测试资料中常见的六类协议是 <strong>VLESS</strong>、<strong>Trojan</strong>、<strong>Shadowsocks (SS)</strong>、<strong>VMess</strong>、<strong>Hysteria 2</strong> 与 <strong>AnyTLS</strong>。每一类协议对客户端内核版本和网络环境的敏感点各不相同。

| 协议名称 | 传输与安全特征 | 内核/客户端依赖要点 | 跨设备常见踩坑点 |
|---|---|---|---|
| VLESS | 无状态轻量协议，常配合 TLS 或 REALITY 使用 | 需较新 Mihomo、Xray 或 sing-box；具体 Vision/REALITY 组合高度依赖内核版本 | 机场写“支持 VLESS”不等于旧版 Clash 可用，旧核无法解析新字段 |
| Trojan | 模仿标准 HTTPS/TLS 流量，依赖有效证书与密码 | Clash/Mihomo、Shadowrocket、Stash、v2rayN/NG、sing-box 普遍支持常见配置 | 客户端系统时间偏差过大、证书过期或 SNI 不匹配时全部节点 TLS 超时 |
| Shadowsocks (SS) | 经典轻量加密协议，含传统 AEAD 与 SS-2022 | 传统 AEAD 兼容极广，但 SS-2022 需要较新的内核版本 | 宣传页写 VLESS 而历史测速图显示 SS（如部分 2026-08-11/19 快照），通常源于不同订阅接口或节点批次差异 |
| VMess | V2Ray 生态早期协议，UUID 鉴权 | v2rayN/NG、Mihomo、sing-box、Shadowrocket 均支持标准配置 | 对本地系统时间精度敏感，手机或路由器 NTP 未同步会直接鉴权失败 |
| Hysteria 2 | 基于 QUIC (UDP) 的拥塞控制协议 | 需较新的 Mihomo、sing-box、Shadowrocket、Stash 等客户端与内核 | 受运营商 UDP QoS 或路由器防火墙限制明显，特定宽带下吞吐可能反而不如 TCP |
| AnyTLS | 较新的 TLS 代理协议 | 对内核版本要求较新（如光速云 2026-08-19 截图已可见 VLESS / AnyTLS） | 混入旧版 Clash 客户端订阅后，常见表现为节点被静默丢弃或导入报错 |

把协议库和 2026-08-11 / 2026-08-19 的测速快照放在一起看，可以得出一个非常关键的工程经验：<strong>品牌文字介绍页里的协议标签，往往滞后或区别于实际下发订阅时的节点协议</strong>。例如在 `data/evidence/speedtests.json` 收录的 24 条历史快照（均标注为 `review-required` 单日非受控快照，不用于跨品牌严格排名）中，光速云既有标注 `VLESS` 与 `VLESS / AnyTLS` 的 2026-08-19 记录，也有标注 `Shadowsocks` 的 2026-08-11 及 2026-08-19 记录。对设备用户而言，这意味着选客户端时应尽量优先考虑<strong>持续维护、内核版本跟进及时</strong>的软件（如 Mihomo、sing-box、Xray 主流分支），才能在机场调整节点协议时保持平滑兼容。

## 典型多设备组合方案与客户端统一策略

对于同时拥有电脑、手机甚至软路由的用户，最耗费精力的往往不是单台设备的安装，而是“每台设备一套不同的规则逻辑，改一次分流要维护三四个软件”。下面结合 `data/clients/clients.json` 的真实平台标签，整理五组最常见家庭与办公设备组合的统一策略，并列出每组组合在客户端授权、订阅格式与设备数量上最容易忽视的检查点。

| 设备组合场景 | 优先考虑的统一客户端路径 | 原生/生态强化替代方案 | 必须提前核对的约束 |
|---|---|---|---|
| Windows ＋ Android（高性价比跨端） | FlClash（四端覆盖）、Clash Mi（Mihomo/YAML）、Karing（sing-box）、Hiddify | Windows 用 Clash Verge Rev，Android 用 CMFA 或 v2rayNG | 两者均为免费/开源核对标签，无商店授权费；核对是否同为 Mihomo 或同为 Xray/sing-box 生态以复用规则 |
| macOS ＋ iPhone / iPad（Apple 生态） | Clash Mi 或 Karing 或 Hiddify（若追求跨端零商店付费） | macOS 用 Clash Verge Rev 或 Surge Mac；iOS 用 Shadowrocket、Stash 或 Quantumult X | 需单独核算 iOS 商店授权与 Surge Mac 独立官网授权；若使用 Stash，配置思维最接近 Clash YAML |
| Windows ＋ iPhone（主流办公双端） | Clash Mi（统一 YAML）、Karing（sing-box）、Hiddify | Windows 用 Clash Verge Rev 或 v2rayN；iOS 用 Shadowrocket 或 Stash | 最常见的误区是误以为 Windows 免费端可用，iOS 就无需核对 Apple ID 区域或品牌是否支持 Shadowrocket |
| 三端及以上混合（Win＋Mac＋Android＋iOS） | Hiddify、Karing、Clash Mi（资料库仅此 3 款覆盖全部五端） | 按桌面与移动端各自选主流内核工具，通过机场统一订阅分别拉取 | 务必核对机场套餐的同时在线设备上限（如 Roxi 资料记 VIP 3 台、SVIP 5 台，部分品牌标不限设备但仍须确认并发风控） |
| 桌面/手机 ＋ OpenWrt 家庭软路由 | 桌面用 Clash Verge Rev / Clash Mi，软路由用 OpenClash 或 Nikki（同属 Mihomo 生态） | 若主力为 sing-box 生态，软路由侧评估 HomeProxy（ImmortalWrt）或 PassWall2 | 绝不要买 F 级封闭专属端品牌去配软路由；软路由部署前确认 `/overlay` 空间、内核版本与 `firewall4` |

在实践中有两条经验能大幅减少维护成本：第一，<strong>尽量在同一台设备的同一种协议族内只保留一套主规则源</strong>，避免桌面端走 Clash YAML 分流、手机端走另一套自建 URI 清单，导致同一网站在不同设备上行为不一致；第二，<strong>出门在外与家庭软路由的边界要清晰</strong>——手机连回家庭 Wi-Fi 时如果路由器已经开启透明代理，务必关闭手机本地代理客户端，防止发生“双重代理嵌套”造成的延迟翻倍、MTU 分片异常或域名解析死循环。如需交互式测算你的设备组合，可直接前往 [多设备组合适配规划](/devices/multiple-devices/) 或 [客户端筛选工具](/tools/client-selector/)。

## GEO 实体关系总表与证据分级说明

为了使人机阅读都能清晰追踪本站设备适配知识的事实边界，下表以标准“主体实体 → 关系 → 目标实体 → 证据状态”的方式汇总核心拓扑。在所有引用中，本站严格区分四类信息来源：<strong>测量快照（measured，当前批次均属 review-required）</strong>、<strong>厂商/资料声明（vendor_reported / user_supplied）</strong>、<strong>商业推广披露（commercial）</strong>与<strong>编辑分类分析（editorial）</strong>。

| 主体实体 | 关系类型 | 目标实体 / 结论 | 证据口径与状态 |
|---|---|---|---|
| 设备适配中心 | 收录客户端总量 | 28 款独立客户端实体（`data/clients/clients.json`） | `SRC-05` 入口查阅（2026-12-09），具体安装包待发布前核验 |
| 平台维度统计 | 覆盖分布（可重叠） | Win 10 款、macOS 11 款、Linux 10 款、Android 8 款、iOS 11 款、OpenWrt 4 款 | 基于 JSON 平台标签实时汇总 |
| 全五端跨平台客户端 | 覆盖 Win/macOS/Linux/Android/iOS | Hiddify、Karing、Clash Mi（FlClash 覆盖四端不含 iOS） | 仓库资料明确，不代表各端功能完全一致 |
| 品牌库审计范围 | 总计收录 | 34 家（30 家 `unverified_live`＋4 家历史档案 `historical_unverified`） | `data/brands/brands.json`；历史档案不入现行榜 |
| 兼容等级统计 | 按 C/D/E/F/G 分级 | A=0，B=0，C=6，D=1，E=2，F=5，G=20 | 未经全版本独立实测不虚标 A/B |
| Clash 字段覆盖 | 明确提及 Clash 的品牌 | 光速云 (C)、快狸 (D，仅一次性)、小明 Cloud (C)（共 3 家） | 仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash |
| 封闭客户端档位 | 明确无订阅链接 (F 级) | 隐形人、灵猫网络、SOGO云、闪跃、全球云（共 5 家） | `vendor_reported` 字段审计，不适合第三方通用订阅需求 |
| 光速云商业入口 | 原始推广注册链接 | <a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云注册入口</a> | 商业披露：含推广链接，通过链接注册可能为本站带来佣金。链接有效性及现行套餐需核验 |
| 历史测速与解锁快照 | 单批次记录总数 | 24 张图片记录（2026-08-11 批 16 张＋附加历史 3 张＋光速云 2026-08-19 批 5 张） | `measured` / `review-required`，单日非受控环境，不用于跨品牌速度排名 |
| NekoBox for Android | 维护与安全状态 | 原项目 2026-11-21 归档；记录同名 Google Play 仿冒警示 | `SRC-05` 资料提示，建议评估迁移至现行维护客户端 |

完成本页的全局概念核查后，建议按你的主力设备继续进入分平台专题页：[Windows 设备适配](/devices/windows/)、[macOS 设备适配](/devices/macos/)、[Android 设备适配](/devices/android/)、[iPhone/iPad 设备适配](/devices/ios/)、[Linux 设备适配](/devices/linux/)、[OpenWrt 路由器适配](/devices/router/)。如果你同时持有两台以上设备，请使用 [多设备组合适配规划](/devices/multiple-devices/)；若已选定某个机场品牌准备核查订阅条件，可直接打开 [订阅兼容性检查器](/tools/compatibility-check/) 与 [购前核验清单](/tools/prepurchase-checklist/) 逐项打勾确认。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>本站设备适配中心说的“四层适配模型”具体指哪四层？</summary>
<div class="ct-faq-body">四层分别是：第 1 层设备硬件与操作系统（CPU架构、OS版本、VPN/TUN权限）、第 2 层客户端软件（官方渠道、授权模式、维护状态）、第 3 层代理内核（Mihomo、Xray、sing-box、v2fly）以及第 4 层机场套餐订阅权限（是否提供订阅链接、套餐限制、协议与设备上限）。只有四层全部匹配，连接才能稳定可用。</div>
</details>

<details class="ct-faq-item">
<summary>资料库收录的 28 款客户端里，哪些真正覆盖了五大终端平台？</summary>
<div class="ct-faq-body">根据 data/clients/clients.json 当前平台标签，同时覆盖 Windows、macOS、Linux、Android 与 iOS/iPadOS 的客户端共 3 款：Hiddify（Xray/sing-box）、Karing（sing-box）和 Clash Mi（Mihomo）。FlClash 覆盖 Windows、macOS、Linux 与 Android 四端，不包含 iOS。各端安装包与功能差异仍需按官方版本核对。</div>
</details>

<details class="ct-faq-item">
<summary>“客户端字段明确提及 Clash 的有 3 家”是不是说市场上只有这 3 家支持 Clash？</summary>
<div class="ct-faq-body">不是。这 3 家（光速云 C 级、快狸 D 级仅限一次性订阅、小明 Cloud C 级）仅代表本站当前 34 家品牌资料的字段覆盖情况，不代表市场上仅这 3 家支持 Clash。例如大佬云、速界、光年梯、可信云也提及了第三方订阅但未列具体软件名，购买前仍需向品牌确认。</div>
</details>

<details class="ct-faq-item">
<summary>开源或免费的代理客户端是不是就自带免费节点或流量？</summary>
<div class="ct-faq-body">不是。所有资料库收录的客户端（无论免费开源还是 App Store 付费商店软件）都只是本地网络代理与规则管理软件，本身不附送任何跨境节点、流量或机场服务。节点和流量需要另行通过第 4 层的机场订阅服务获取，两类成本应分开核算。</div>
</details>

<details class="ct-faq-item">
<summary>28 款客户端里有哪些需要特别注意付费授权或应用内购买？</summary>
<div class="ct-faq-body">在结构化字段 licenseType 中，Shadowrocket、Stash、Quantumult X 与 Surge Mac 共 4 款标为 paid_store_check。此外，Surge 5（iOS）与 Potatso 虽然基础字段标为 open_source_or_free_check，但其商店资料明确提示包含应用内购买或订阅/一次性购买选项。具体价格随区服和开发者策略变化，请以官方商店页为准。</div>
</details>

<details class="ct-faq-item">
<summary>为什么部分机场写了“全平台支持”，却不能导入 Clash 或 OpenClash？</summary>
<div class="ct-faq-body">因为“全平台支持”经常是指品牌自己提供了 Windows、macOS、Android、iOS 的专属登录客户端，并不等价于开放标准订阅链接。资料库中的 F 级品牌（隐形人、灵猫网络、SOGO云、闪跃、全球云）均明确记录为专属客户端、不提供订阅链接，无法直接用于第三方通用客户端。</div>
</details>

<details class="ct-faq-item">
<summary>快狸的 Clash 支持为什么被评为 D 级而不是 C 级？</summary>
<div class="ct-faq-body">因为快狸原资料明确写明：自研客户端为主，Clash 与 Shadowrocket 仅限一次性订阅，且本站当前提取的快狸价格表仅含月付 50GB–1TB 与年付 30GB 档，缺少对应一次性价格表。普通月付或年付用户不能据此判定支持 Clash，所以必须归为 D 级（指定条件/套餐）。</div>
</details>

<details class="ct-faq-item">
<summary>NekoBox for Android 现在还能继续下载安装吗？</summary>
<div class="ct-faq-body">不建议将其作为新建设备的首选。根据 SRC-05 档案记录，NekoBox for Android 原项目已于 2026-11-21 归档，且原资料同时记录了其同名 Google Play 版本被第三方控制的警告。现存用户建议规划迁移至仍在维护的 v2rayNG、Clash Meta for Android、FlClash 或 sing-box for Android (SFA)。</div>
</details>

<details class="ct-faq-item">
<summary>换了新手机或电脑后，迁移代理配置最安全的步骤是什么？</summary>
<div class="ct-faq-body">推荐四步法：先在旧机完整备份订阅地址、规则与覆写配置；确认新机系统架构和目标客户端配置格式（YAML vs sing-box JSON）；在新机并行安装验证连通性、DNS 与设备在线数，暂不卸载旧机；确认新机稳定后再删除旧机配置、卸载软件并在机场面板重置订阅 Token。</div>
</details>

<details class="ct-faq-item">
<summary>机场品牌介绍里写了 VLESS，为什么旧版 Clash 导入后节点丢失或报错？</summary>
<div class="ct-faq-body">VLESS（尤其是搭配 REALITY 或 Vision）以及较新的 AnyTLS、Hysteria 2 协议高度依赖客户端底层内核版本。旧版 Clash 内核早已停止跟进这些新协议参数，必须升级到 Mihomo、较新 Xray 或 sing-box 等现代内核客户端，并核对订阅模板是否与目标内核兼容。</div>
</details>

<details class="ct-faq-item">
<summary>OpenWrt 软路由安装代理插件前必须检查哪几项硬指标？</summary>
<div class="ct-faq-body">至少核对四项：一是固件分支（如 HomeProxy 面向 ImmortalWrt 而非全部 OpenWrt）；二是 OpenWrt 版本、Linux 内核与防火墙框架（如 Nikki 要求 OpenWrt ≥ 24.10、内核 ≥ 5.13 及 firewall4）；三是 CPU 架构（如 ARM64/AMD64）；四是 /overlay 可用闪存空间与内存，防止写满变砖。</div>
</details>

<details class="ct-faq-item">
<summary>本站 2026-08-11 与 2026-08-19 的测速截图能用来给机场排快慢吗？</summary>
<div class="ct-faq-body">不能。data/evidence/speedtests.json 收录的 24 条记录全部标记为 review-required 单日快照，不同品牌测试时间与环境并不一致，也不包含长期稳定性与全天并发样本，更不能覆盖全部 AI/流媒体账号可用性。这些截图仅用于辅助核对当时出现的协议字段（如 Shadowsocks、VLESS、AnyTLS）与节点存在记录。</div>
</details>
