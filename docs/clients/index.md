---
seoTitle: "代理客户端大全（28款）：Clash/Mihomo/v2rayN/Shadowrocket跨平台对照"
description: "完整收录28个归并后的客户端实体档案，按平台、内核、授权方式与官方入口整理，区分软件本身与机场订阅服务。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "客户端"
wide: true
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"五层实体解耦框架把代理连接拆成哪五个独立对象？","acceptedAnswer":{"@type":"Answer","text":"五个对象分别是：客户端 GUI 前端壳（交互与配置管理）、网络代理内核（Mihomo、Xray、sing-box、v2fly 等实际发包引擎）、代理传输协议（VLESS、Trojan、Shadowsocks、VMess、Hysteria 2、AnyTLS）、订阅与配置格式（Clash YAML、sing-box JSON、Base64 节点 URI 等）以及机场服务与套餐权益。把五层分开才能准确区分是界面故障、内核过旧、协议被限速、格式错配还是套餐根本未开放订阅。"}},{"@type":"Question","name":"客户端知识库 SRC-05 收录的 28 款软件里，哪些附带免费节点或机场流量？","acceptedAnswer":{"@type":"Answer","text":"零款。资料库收录的全部 28 款客户端（无论开源免费还是付费商店应用）都只负责本地代理转发、规则分流与连接管理，本身不附送任何跨境节点、流量或机场订阅。节点与流量必须另行通过机场服务获取，切勿轻信宣称“破解版内置永久免费节点”的第三方安装包。"}},{"@type":"Question","name":"哪些客户端真正同时覆盖 Windows、macOS、Linux、Android 与 iOS 五大终端？","acceptedAnswer":{"@type":"Answer","text":"按 data/clients/clients.json 的结构化平台标签统计，真正覆盖五大终端的共有 3 款：Hiddify（关联 Xray 与 sing-box）、Karing（关联 sing-box）以及 Clash Mi（关联 Mihomo）。FlClash 覆盖 Windows、macOS、Linux 与 Android 四端，不包含 iOS。各端实际发行包状态与功能完整度仍需按对应平台版本单独复核。"}},{"@type":"Question","name":"28 款客户端中有哪些属于付费授权或含应用内购买？","acceptedAnswer":{"@type":"Answer","text":"结构化字段 licenseType 标为 paid_store_check 的共 4 款：Shadowrocket、Stash、Quantumult X 与 Surge Mac（其中 Surge Mac 官方购买 FAQ 明确其非 Mac App Store 分发）。此外，Surge 5（iOS）与 Potatso 虽基础字段标为 open_source_or_free_check，但商店资料均提示存在应用内购买或月付/年付/一次性购买选项。具体价格随区服与政策变化，请以官方页为准。"}},{"@type":"Question","name":"NekoBox for Android 现在还能给新手机安装使用吗？","acceptedAnswer":{"@type":"Answer","text":"不建议。根据资料库 SRC-05 记录，原项目 MatsuriDayo/NekoBoxForAndroid 已于 2026-11-21 归档，同时存在同名 Google Play 版本被第三方控制的严重警示。新设备应避开该名称并改从官方渠道核验 Clash Meta for Android、FlClash、v2rayNG、Hiddify 或 SFA 等在维护项目，存量用户也应规划迁移。"}},{"@type":"Question","name":"为什么部分旧教程里的 FlClash 或 Mihomo Party 名称与链接对不上？","acceptedAnswer":{"@type":"Answer","text":"因为上游项目发生了维护状态变更：FlClash 原仓库 chen08209/FlClash 在资料查阅时已跳转至 concord-net/FlClash；而原常用名 Mihomo Party 的项目已正式更名为 Clash Party（官方仓库 mihomo-party-org/clash-party，旧名仅保留为别名）。下载和排查时应以跳转或更名后的官方入口为准。"}},{"@type":"Question","name":"“客户端字段明确提及 Clash 的有 3 家”是否说明市场上只有这 3 家机场支持 Clash？","acceptedAnswer":{"@type":"Answer","text":"不是。这 3 家（光速云 C 级、小明 Cloud C 级、快狸 D 级仅限一次性订阅）仅代表本站当前 34 家品牌资料的 clientSummary 字段覆盖情况，不代表市场上仅这 3 家支持 Clash。例如大佬云、速界、光年梯、可信云也提及了第三方订阅但未列出具体软件名，购买前仍需以品牌当前说明为准。"}},{"@type":"Question","name":"为什么 Clash YAML、sing-box JSON 和 Base64 节点 URI 不能随意互换导入？","acceptedAnswer":{"@type":"Answer","text":"三者是完全不同的语法容器：Clash YAML 是面向 Mihomo/Clash 生态的缩进式完整配置，sing-box JSON 是强版本约束的结构化 JSON 配置，Base64 URI 则是逐行编码的单节点链接集合。把错配格式直接粘贴到仅支持另一种格式的解析器中会触发语法报错或节点为空，但这只说明格式不匹配，并不证明节点本身失效。"}},{"@type":"Question","name":"订阅导入不报错但节点列表少了一截或为空，常见原因是什么？","acceptedAnswer":{"@type":"Answer","text":"最常见原因有三类：一是客户端关联内核版本过旧，无法解析订阅里混入的新协议（例如 VLESS REALITY、Hysteria 2、SS-2022 或较新的 AnyTLS）；二是机场下发的是 HTML 报错页/人机验证页而非有效配置；三是套餐本身属于 F 级专属客户端或 D 级条件限制，根本未下发兼容节点。排查时应先查看响应体开头文本与内核版本号。"}},{"@type":"Question","name":"资料库中的 F 级品牌（如隐形人、灵猫网络、SOGO云、闪跃、全球云）能否用第三方客户端？","acceptedAnswer":{"@type":"Answer","text":"按现有资料记录不能直接导入。这 5 家品牌在原文中均明确仅支持专属客户端登录、不提供订阅链接，因此即使某些品牌宣称覆盖多个系统甚至软路由，也无法直接将节点导入 Clash Verge Rev、v2rayN、Shadowrocket 或 OpenClash。另需注意无忧链接与 Firefly 属于 E 级资料冲突状态，购买前须向客服核实。"}},{"@type":"Question","name":"iOS 端获取付费代理客户端时，为什么严禁把共享 Apple ID 登录进系统 iCloud？","acceptedAnswer":{"@type":"Answer","text":"在系统设置主 iCloud 登录来源不明的共享账号，存在被恶意修改密码并远程开启“查找我的 iPhone”锁机勒索、以及个人照片和通讯录被同步泄露的严重安全风险，同时还可能随时失去后续应用更新权限。如需获取付费应用，应仅使用本人完全掌控的账号并通过合规方式自行购买。"}},{"@type":"Question","name":"从旧客户端迁移到新客户端时，为什么不建议先卸载旧软件？","acceptedAnswer":{"@type":"Answer","text":"直接卸载会丢失现有订阅链接、本地覆写脚本、端口映射与 DNS 排障基准，一旦新客户端与当前网络环境或协议栈出现不兼容就会瞬间断网且无法回退。正确做法是先脱敏备份全部参数，桌面端错开监听端口并行校验（移动端受单 VPN 槽位限制需断开旧隧道再测新端），完成五类业务冒烟验收并稳定观察 3 至 7 天后再清理旧软件。"}}]}
---
# 客户端知识中心（共 28 款实体档案）

客户端是负责<strong>配置管理与本地连接</strong>的软件，与<strong>机场订阅服务</strong>、<strong>代理内核</strong>和<strong>传输协议</strong>是四个不同实体。本站仅登记官方项目或合法应用商店线索，不提供破解版、盗版或共享账号。

## 按条件快速筛选客户端

<ClientSelector />

## 全部 28 款客户端实体总表

| 编号 | 客户端 | 资料记载平台 | 关联内核 | 授权提示 | 重点研究方向 |
|---|---|---|---|---|---|
| 01 | [Clash Verge Rev](/clients/clash-verge-rev/) | Windows、macOS、Linux | Mihomo | 开源/免费核对 | Mihomo、Clash YAML、系统代理与TUN |
| 02 | [v2rayN](/clients/v2rayn/) | Windows、macOS、Linux | Xray / sing-box | 开源/免费核对 | 多核心、节点管理与配置格式 |
| 03 | [FlClash](/clients/flclash/) | Windows、Android、macOS、Linux | 详见档案 | 开源/免费核对 | 跨平台规则管理与Clash配置 |
| 04 | [Clash Nyanpasu](/clients/clash-nyanpasu/) | Windows、macOS、Linux | 详见档案 | 开源/免费核对 | 桌面配置增强、内核与迁移 |
| 05 | [Hiddify、Hiddify App](/clients/hiddify/) | Windows、Android、iOS/iPadOS、macOS、Linux | Xray / sing-box | 开源/免费核对 | 跨平台多协议及配置导入 |
| 06 | [Karing](/clients/karing/) | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box | 开源/免费核对 | 多订阅、路由规则与sing-box生态 |
| 07 | [Clash Mi](/clients/clash-mi/) | Windows、Android、iOS/iPadOS、macOS、Linux | Mihomo | 开源/免费核对 | 跨平台Mihomo与YAML配置 |
| 08 | [Mihomo Party、Clash Party](/clients/clash-party/) | Windows（原资料）；macOS、Linux安装包需按发行版核对 | 详见档案 | 开源/免费核对 | 项目更名、配置迁移及覆写 |
| 09 | [v2rayNG](/clients/v2rayng/) | Android | Xray / v2ray | 开源/免费核对 | Android节点管理、Xray与v2fly |
| 10 | [Clash Meta for Android、CMFA](/clients/clash-meta-for-android/) | Android | 详见档案 | 开源/免费核对 | Android规则配置、VPN权限及订阅 |
| 11 | [NekoBox for Android、NekoBox](/clients/nekobox-android/) | Android | 详见档案 | 开源/免费核对 | 历史客户端、维护归档及迁移 |
| 12 | [SFA、sing-box for Android](/clients/sing-box-android/) | Android | sing-box | 开源/免费核对 | 官方图形客户端与原生配置 |
| 13 | [Shadowrocket、小火箭](/clients/shadowrocket/) | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 详见档案 | 商店付费核对 | Apple设备规则代理、订阅及购买条件 |
| 14 | [Stash](/clients/stash/) | iOS/iPadOS（原资料）；Apple TV等以商店为准 | 详见档案 | 商店付费核对 | Clash风格规则、策略组与覆写 |
| 15 | [Quantumult X、圈X、圈 X](/clients/quantumult-x/) | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 详见档案 | 商店付费核对 | 规则、请求重写、脚本与DNS |
| 16 | [Surge 5、Surge iOS](/clients/surge-ios/) | iOS/iPadOS | 详见档案 | 开源/免费核对 | 移动端网络诊断、规则与授权 |
| 17 | [SFI、sing-box（SFI）](/clients/sing-box-ios/) | iOS/iPadOS | 详见档案 | 开源/免费核对 | Apple官方客户端、配置及分发状态 |
| 18 | [Streisand](/clients/streisand/) | iOS/iPadOS | 详见档案 | 开源/免费核对 | 多协议节点及Apple端版本条件 |
| 19 | [Potatso](/clients/potatso/) | iOS/iPadOS（原资料） | Mihomo | 开源/免费核对 | 协议兼容、产品变化及软件付费 |
| 20 | [OneClick](/clients/oneclick/) | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 详见档案 | 开源/免费核对 | 轻量客户端与软件身份辨别 |
| 21 | [Surge Mac](/clients/surge-mac/) | macOS | 详见档案 | 商店付费核对 | 桌面网络调试、授权及版本迁移 |
| 22 | [SFM、sing-box for macOS](/clients/sing-box-macos/) | macOS | 详见档案 | 开源/免费核对 | Apple原生配置与独立安装包 |
| 23 | [v2rayA](/clients/v2raya/) | Linux、部分路由与网关（原资料）；项目亦列Windows、macOS | Xray | 开源/免费核对 | Web管理、Linux主机及透明代理 |
| 24 | [sing-box for Desktop、SFW、SFL（名称按发行版核实）](/clients/sing-box-desktop/) | Linux（原资料）；官方目录另列Windows | 详见档案 | 开源/免费核对 | 官方桌面客户端与核心程序区分 |
| 25 | [OpenClash](/clients/openclash/) | OpenWrt | Mihomo | 开源/免费核对 | 路由器规则代理与依赖核查 |
| 26 | [PassWall2、luci-app-passwall2](/clients/passwall2/) | OpenWrt | Xray / sing-box | 开源/免费核对 | LuCI、多核心及访问控制 |
| 27 | [Nikki、luci-app-nikki](/clients/nikki/) | OpenWrt | Mihomo | 开源/免费核对 | Mihomo透明代理与固件前置条件 |
| 28 | [HomeProxy](/clients/homeproxy/) | OpenWrt/ImmortalWrt环境（具体固件需核实） | sing-box | 开源/免费核对 | sing-box路由代理、固件与架构 |

## 五层实体解耦框架：客户端 GUI、网络内核、协议、订阅格式与机场权益

在代理网络排障与选型中，最普遍也最昂贵的认知偏差，是把五个本质完全不同的技术与商业实体混为一谈。用户常说的“Clash 不能用”“某机场节点连不上”或“订阅导不进去”，背后可能分别涉及图形界面异常、后台核心版本过旧、协议握手失败、配置语法格式错配，或者单纯是套餐根本没有开放第三方订阅权限。本站秉持<strong>先看设备，再选订阅</strong>，在客户端知识中心内进一步将全部排查与决策拆解为五个独立实体，确保每一次判断都指向可核验的具体对象。

```text
[实体 1] 客户端 GUI / 前端壳 (Clash Verge Rev / FlClash / v2rayN / Shadowrocket / OpenClash ...)
   └── 负责窗口交互、系统托盘、权限调用、配置覆写、订阅定时拉取、状态展示
        │  通过 IPC / 本地控制接口 / 启动参数 调用
        ▼
[实体 2] 网络代理内核 (Mihomo / Xray / sing-box / v2fly)
   └── 负责真正的数据包转发、路由分流、DNS 解析、TLS/QUIC 握手、TUN 或透明代理收发包
        │  按照约定参数建立加密传输隧道
        ▼
[实体 3] 代理传输协议 (VLESS / Trojan / Shadowsocks / VMess / Hysteria 2 / AnyTLS)
   └── 负责身份鉴权、流量加密与传输层封装（TCP / TLS / REALITY / QUIC-UDP）
        │  协议节点与规则以特定文本结构下发
        ▼
[实体 4] 订阅与配置格式 (Clash YAML / sing-box JSON / Base64 节点 URI 列表 / Surge 规则格式)
   └── 负责承载服务器地址、端口、密钥、路由策略组与分流规则的语法容器
        │  是否下发、含哪些协议与地区，由商业合约决定
        ▼
[实体 5] 机场服务与套餐权益 (光速云 / 小明 Cloud / 快狸 / 专属客户端品牌等)
   └── 负责跨境出口带宽、节点地区、同时在线设备数、流量周期与第三方订阅开关
```

理解五层解耦后，许多看似矛盾的现象就能立刻定位。第一，<strong>GUI 与内核不是一对一绑定关系</strong>。例如在 `data/clients/clients.json`（来源编号 `SRC-05`，查阅备注日期 2026-12-09）的记录中，<strong>Mihomo</strong> 内核同时服务于桌面端的 [Clash Verge Rev](/clients/clash-verge-rev/)、全平台的 [Clash Mi](/clients/clash-mi/)、iOS 商店端的 [Potatso](/clients/potatso/)（商店资料称其兼容 Mihomo）以及路由器端的 [OpenClash](/clients/openclash/) 与 [Nikki](/clients/nikki/)；而 <strong>sing-box</strong> 则同时出现在 [v2rayN](/clients/v2rayn/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[SFA](/clients/sing-box-android/)、[PassWall2](/clients/passwall2/) 与 [HomeProxy](/clients/homeproxy/) 等多类前端中。换一个界面更好看的客户端，如果底层内核仍是旧版，原本无法解析的新协议节点依然不会神奇出现。

第二，<strong>内核与代理协议属于“能力集合”与“规范标准”的关系</strong>。依据本站协议库（`data/protocols/protocols.json`），[VLESS](/network/vless/) 本身不强制内置加密，通常配合 TLS 或 REALITY 使用；[Hysteria 2](/network/hysteria2/) 基于 QUIC（UDP），对运营商 UDP QoS 和路由器防火墙策略敏感；[AnyTLS](/network/anytls/) 则是较新的 TLS 代理协议，在部分最新节点与测试截图中可见（如光速云 `gsy-20260819-23` 记录，属于待复核快照）。机场宣传写明“支持 VLESS”或“支持最新协议”，绝不代表旧版 Clash 内核能够识别，必须把协议名称、传输组合与内核版本三者对齐核查。

第三，<strong>订阅格式只是语法外壳，不是服务质量标签</strong>。同一台代理节点既可以写成 Clash YAML 里的一段字典对象，也可以写成 sing-box JSON 里的一个 outbound 节点对象，还可以编码为 Base64 字符串里的 `vless://`、`trojan://` 或 `ss://` URI 行。把 sing-box JSON 直接喂给只解析 Clash YAML 的旧客户端，会立刻触发语法解析错误；但这说明的是第 4 层格式不匹配，并不说明第 5 层机场节点已宕机。

| 实体层级 | 典型误判说法 | 工程上的真实归因 | 可验证的核查动作 |
|---|---|---|---|
| 客户端 GUI 层 | “这个梯子软件卡死了、打不开” | 渲染框架异常（如 WebView2 空白）、权限弹窗未通过、安装包与 CPU 架构不匹配 | 核对官方 GitHub/App Store 包、检查运行库、查看客户端自身日志 |
| 网络内核层 | “机场节点全部失联、列表变空” | 内核版本过旧不识别 VLESS REALITY、SS-2022 或 AnyTLS；安全软件误杀内核可执行文件 | 查看内核名称与版本号，对照核心变更记录及杀毒软件隔离区 |
| 代理协议层 | “测速正常但某宽带下死活不通” | Hysteria 2 的 UDP/QUIC 被本地网络限速或阻断；Trojan/VMess 因本机时钟偏差导致握手/鉴权失败 | 切换 TCP 类协议对照、校准系统自动时间、检查防火墙出站规则 |
| 订阅格式层 | “复制了订阅地址却提示解析失败” | 将 Base64 URI、HTML 登录页或 sing-box JSON 误当 Clash YAML 导入，或代理拉取订阅被超时拦截 | 在浏览器或终端核对响应体开头格式（如 `proxies:`、`{` 或 Base64 密文） |
| 机场权益层 | “官方写了全平台，为什么没有 Clash 订阅” | 品牌仅提供账号登录式专属客户端（F 级），或仅对一次性套餐开放第三方订阅（D 级） | 核对品牌当前套餐页条款、后台是否存在订阅入口以及本站兼容等级 |

需要重复明确一条底线原则：<strong>资料库内收录的全部 28 款客户端软件均不附送任何节点、流量或跨境订阅服务</strong>。开源或免费客户端解决的是本地路由与转发，付费商店客户端解决的是特定操作系统的原生集成、脚本扩展与调试能力，真正承载跨境流量与持续费用的是第 5 层的订阅服务。把软件选型与服务采购拆开决策，是避免重复花钱和踩中“无订阅闭源客户端”陷阱的前提。

## 28 款客户端授权模式与维护状态分类审查

仅看客户端的功能列表远远不够，在真实部署中，决定一款软件是否值得长期托付给主力设备的两个硬指标，是<strong>授权与付费模式</strong>以及<strong>上游项目的维护状态</strong>。根据 `data/clients/clients.json`（`SRC-05`，查阅核验备注日期为 2026-12-09，全部记录 `reviewStatus` 均保持 `needs_verification`，意指发布与安装前仍需复核具体安装包和最新条款），28 款客户端在结构化字段 `licenseType` 上明确划分为两类：24 款标为 `open_source_or_free_check`（开源或免费模式待核对），4 款标为 `paid_store_check`（付费商店或官网授权待核对）。

不过，结构化标签并不能替代细读商店与官网说明。尤其是 Apple 生态中，免费下载不代表全部功能免费，官网直售与 App Store 也不能混为一谈。下表梳理了全部涉及付费核验、应用内购买、分发渠道特殊性以及历史维护风险的关键分类。

| 分类维度 | 涉及客户端（资料库名称） | 原始字段与资料记录特征 | 安装或付费前的强制核验动作 |
|---|---|---|---|
| 明确付费商店/授权核对（`paid_store_check`，共 4 款） | [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、[Surge Mac](/clients/surge-mac/) | 前三款为 App Store 产品页已核对的 iOS/iPadOS 工具；Surge Mac 官方购买说明明确其<strong>并非 Mac App Store 分发</strong>，须走官网体系核对授权与版本迁移 | 确认目标区服商店是否上架、核对开发者身份与最新定价（本站不编造未核实实时售价）；Mac 版务必从 `nssurge.com` 核对授权协议 |
| 基础免费但商店提示内购/订阅（字段 `open_source_or_free_check`） | [Surge 5（iOS）](/clients/surge-ios/)、[Potatso](/clients/potatso/) | Surge 5 原资料记录含应用内购买；Potatso 本次商店资料称其兼容 Mihomo（Clash），并列出月订阅、年订阅或一次性购买（旧协议描述作历史资料） | 不要仅凭“免费获取”按钮就认定零成本；逐项核对高级规则、重写、Mihomo 解析等功能是否触发付费解锁 |
| 开源仓库跳转/迁移（须警惕旧教程链接） | [FlClash](/clients/flclash/) | 原仓库 `chen08209/FlClash` 在资料查阅时已跳转至 `concord-net/FlClash`；项目基于 ClashMeta，保留原地址仅供历史教程识别 | 点击旧教程里的仓库地址时注意域名与组织名变化，以跳转后的官方仓库 Release 页面和签名说明为准 |
| 开源项目正式更名（旧名保留为别名） | [Clash Party](/clients/clash-party/) | 原常用名 <strong>Mihomo Party</strong>，资料查阅时项目已统一使用 <strong>Clash Party</strong> 名称（官方仓库 `mihomo-party-org/clash-party`），发布页仍可见发布记录 | 检索问题时同时覆盖新旧名称；迁移或重装时确认配置文件目录及安装包前缀，防止新旧版本并存冲突 |
| 项目归档与第三方冒用警告（高风险） | [NekoBox for Android](/clients/nekobox-android/) | 原项目 `MatsuriDayo/NekoBoxForAndroid` 已于 <strong>2026-11-21 归档</strong>；原资料同时记录其同名 Google Play 版本被第三方控制的严重警告 | <strong>不再建议新设备部署</strong>，更禁止直接从 Google Play 搜索同名安装；存量用户应规划向在维护客户端迁移 |
| 官方命名体系演进与多端区分 | [SFA](/clients/sing-box-android/)、[SFI](/clients/sing-box-ios/)、[SFM](/clients/sing-box-macos/)、[sing-box for Desktop](/clients/sing-box-desktop/) | 官方 Apple 文档确认 SFI/SFM/SFT 命名体系；Desktop 目录同时列出 Windows 与 Linux 入口（SFW/SFL 名称按发行版核实）；App Store 名称与分发渠道可能变化 | 从 `sing-box.sagernet.org/clients/` 总目录进入对应平台页，严格区分“图形客户端”与纯命令行 `sing-box` 核心二进制 |
| 同源项目跨端易混识别 | [v2rayN](/clients/v2rayn/) vs [v2rayNG](/clients/v2rayng/) vs [v2rayA](/clients/v2raya/) | v2rayN 面向三大桌面系统；v2rayNG 仅限 Android；v2rayA 为 Web 管理界面（涉及 Linux 及 Win/macOS，透明代理需按文档核对） | 搜索下载或套用教程时必须核对末尾字母，避免将桌面配置文件路径或服务参数直接套用到移动端或 Web 端 |
| 路由器固件分支与硬门槛限制 | [OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/)、[Nikki](/clients/nikki/)、[HomeProxy](/clients/homeproxy/) | Nikki README 列出 OpenWrt ≥ 24.10、Linux 内核 ≥ 5.13 及 `firewall4`；HomeProxy 定位 ImmortalWrt 且明确 ARM64/AMD64，不适配全部 OpenWrt 设备 | 在路由终端提前查清发行版（OpenWrt vs ImmortalWrt）、内核版本、防火墙后端与架构，避免强装失败导致断网 |

从上述审查可以看出，<strong>“维护状态漂移”正在成为仅次于“协议不兼容”的第二大踩坑来源</strong>。以 [NekoBox for Android](/clients/nekobox-android/) 为例，大量早年撰写的中文教程仍在推荐它作为 Android 端全能工具，却未同步标注 2026-11-21 归档以及同名商店应用被第三方控制的警告。同样，[FlClash](/clients/flclash/) 的仓库跳转和 [Clash Party](/clients/clash-party/) 的更名，也意味着搜索引擎里依然存有大量旧链接和旧命名讨论。在正式下载或向他人推荐之前，花两分钟查阅官方入口状态，比事后排查崩溃或安全风险划算得多。

## 六大平台与 28 款客户端全景覆盖矩阵

为了避免在零散文章中遗漏候选软件，下表将 `data/clients/clients.json` 中的全部 28 款客户端完整映射到六个平台维度（Windows、macOS、Linux、Android、iOS/iPadOS、OpenWrt/软路由）。矩阵中的“✓”严格对应数据库 `platforms` 结构化数组标签，“△”表示 `platformsRaw` 中带有发行版或商店核对附注；空值代表当前档案未将该平台列为支持对象。

按列求和统计：<strong>Windows 共 10 款、macOS 共 11 款、Linux 共 10 款、Android 共 8 款、iOS/iPadOS 共 11 款、OpenWrt/软路由共 4 款</strong>。因为存在跨平台重叠，各列之和大于 28。

| 序号 | 客户端实体（点击查看档案） | Win | macOS | Linux | Android | iOS | Router | 档案关联内核 | 档案配置格式 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | [Clash Verge Rev](/clients/clash-verge-rev/) | ✓ | ✓ | ✓ | — | — | — | Mihomo | Clash YAML, YAML |
| 2 | [v2rayN](/clients/v2rayn/) | ✓ | ✓ | ✓ | — | — | — | Xray, sing-box | sing-box |
| 3 | [FlClash](/clients/flclash/) | ✓ | ✓ | ✓ | ✓ | — | — | 待核对（资料记基于 ClashMeta） | 待按版本核对 |
| 4 | [Clash Nyanpasu](/clients/clash-nyanpasu/) | ✓ | ✓ | ✓ | — | — | — | 待核对（资料记多内核） | 待按版本核对 |
| 5 | [Hiddify](/clients/hiddify/) | ✓ | ✓ | ✓ | ✓ | ✓ | — | Xray, sing-box | sing-box |
| 6 | [Karing](/clients/karing/) | ✓ | ✓ | ✓ | ✓ | ✓ | — | sing-box | sing-box |
| 7 | [Clash Mi](/clients/clash-mi/) | ✓ | ✓ | ✓ | ✓ | ✓ | — | Mihomo | YAML |
| 8 | [Clash Party（原 Mihomo Party）](/clients/clash-party/) | ✓ | △ | △ | — | — | — | 待按发行版核对 | 待按版本核对 |
| 9 | [v2rayNG](/clients/v2rayng/) | — | — | — | ✓ | — | — | Xray, v2ray | 待按版本核对 |
| 10 | [Clash Meta for Android（CMFA）](/clients/clash-meta-for-android/) | — | — | — | ✓ | — | — | 待核对（包名 `metacubex.clash.meta`） | 待按版本核对 |
| 11 | [NekoBox for Android（已归档）](/clients/nekobox-android/) | — | — | — | ✓ | — | — | 历史归档 | 历史归档 |
| 12 | [SFA（sing-box for Android）](/clients/sing-box-android/) | — | — | — | ✓ | — | — | sing-box | sing-box |
| 13 | [Shadowrocket（小火箭）](/clients/shadowrocket/) | — | — | — | — | △ | — | 商店核对 | 商店核对 |
| 14 | [Stash](/clients/stash/) | — | — | — | — | △ | — | 商店核对 | 商店核对 |
| 15 | [Quantumult X（圈X）](/clients/quantumult-x/) | — | — | — | — | △ | — | 商店核对 | 商店核对 |
| 16 | [Surge 5（Surge iOS）](/clients/surge-ios/) | — | — | — | — | ✓ | — | 商店核对 | 商店核对 |
| 17 | [SFI（sing-box for iOS）](/clients/sing-box-ios/) | — | — | — | — | ✓ | — | 商店/官方核对 | 官方核对 |
| 18 | [Streisand](/clients/streisand/) | — | — | — | — | ✓ | — | 资料列 VLESS/VMess/Trojan | 商店核对 |
| 19 | [Potatso](/clients/potatso/) | — | — | — | — | ✓ | — | Mihomo | 商店核对 |
| 20 | [OneClick](/clients/oneclick/) | — | — | — | — | △ | — | 资料列 VMess/SS/Trojan | 商店核对 |
| 21 | [Surge Mac](/clients/surge-mac/) | — | ✓ | — | — | — | — | 官网独立授权 | 官网核对 |
| 22 | [SFM（sing-box for macOS）](/clients/sing-box-macos/) | — | ✓ | — | — | — | — | 官方文档核对 | 官方核对 |
| 23 | [v2rayA](/clients/v2raya/) | ✓ | ✓ | ✓ | — | — | — | Xray | 待按版本核对 |
| 24 | [sing-box for Desktop（SFW/SFL）](/clients/sing-box-desktop/) | ✓ | — | ✓ | — | — | — | 官方目录核对 | 官方核对 |
| 25 | [OpenClash](/clients/openclash/) | — | — | — | — | — | ✓ | Mihomo | 待按版本核对 |
| 26 | [PassWall2](/clients/passwall2/) | — | — | — | — | — | ✓ | Xray, sing-box | sing-box |
| 27 | [Nikki](/clients/nikki/) | — | — | — | — | — | ✓ | Mihomo | 待按版本核对 |
| 28 | [HomeProxy](/clients/homeproxy/) | — | — | — | — | — | ✓ | sing-box | sing-box |

矩阵里还隐藏着两个极其实用的工程观察。其一，<strong>“字段为空”绝不等于“软件无此能力”</strong>。例如 [Stash](/clients/stash/) 在 `cores` 和 `configFormats` 结构化字段里留空，但档案文字摘要明确其研究焦点为 Clash 风格规则、策略组与覆写；[Clash Meta for Android](/clients/clash-meta-for-android/) 亦是如此，包名 `com.github.metacubex.clash.meta` 本身就说明其源于 MetaCubeX 规则体系。阅读知识库时必须同时结合 `features`、`researchFocus` 和官方入口核对。

其二，<strong>跨平台覆盖的梯队非常清晰</strong>：第一梯队是同时覆盖五大终端系统的 3 款——[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)；第二梯队是覆盖四端（不含 iOS）的 [FlClash](/clients/flclash/)；第三梯队是覆盖三大桌面端的 5 款——[Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[Clash Party](/clients/clash-party/)、[v2rayA](/clients/v2raya/)；其余则为面向单一操作系统或路由器生态的专精工具。选型时先确认你的设备组合落在哪个梯队，就能迅速把 28 个选项压缩到 2 至 4 个候选。

需要深入了解单个系统的权限模型与排障细则，可跳转至本站设备中心：[Windows 适配](/devices/windows/)、[macOS 适配](/devices/macos/)、[Linux 适配](/devices/linux/)、[Android 适配](/devices/android/)、[iOS 适配](/devices/ios/) 与 [OpenWrt 路由器适配](/devices/router/)。

## 按使用画像的决策框架与选型路径树

对于绝大多数用户而言，不存在“全网最好用”的单一客户端，只存在“最匹配你设备组合、维护意愿与排障能力”的最小复杂度方案。下面给出基于五类真实用户画像的工程决策树，以及每条路径的典型权衡与前置检查点。

```text
你的首要部署目标是什么？
├─ [A] 单台日常设备，希望低学习成本快速导入与切换
│   ├─ 桌面端 (Win/macOS/Linux) → 优先核验 Clash Verge Rev / FlClash / v2rayN
│   ├─ Android → 优先核验 CMFA / FlClash / v2rayNG (避开已归档的 NekoBox)
│   └─ iOS/iPadOS → 核验 Shadowrocket (付费) / Streisand / Hiddify / Karing (视分发与协议)
├─ [B] 多设备协同 (Win/Mac + 手机/平板)，希望统一操作心智与订阅格式
│   ├─ 偏好 Clash YAML / Mihomo 生态 → 桌面 Clash Verge Rev + 移动 Clash Mi 或 CMFA / Stash
│   ├─ 偏好五端同款应用 → Hiddify (Xray/sing-box) 或 Karing (sing-box) 或 Clash Mi (Mihomo)
│   └─ 仅 Win/Mac/Linux/Android (无 iOS) → FlClash 四端统一体验
├─ [C] 高级规则编排、脚本覆写、请求重写与抓包调试
│   ├─ macOS / iOS 深度调试 → Surge Mac + Surge 5 / Quantumult X / Stash
│   └─ 跨桌面 YAML 与覆写自动化 → Clash Verge Rev (Merge/Script) / Clash Nyanpasu / Clash Party
├─ [D] 无头 Linux 服务器、NAS 或局域网网关（无桌面环境）
│   └─ Web 浏览器远程管理 → v2rayA (需核对透明代理依赖与管理端口访问控制)
│       或 官方桌面/核心文档路线 (sing-box for Desktop 与纯核心程序分开核验)
└─ [E] OpenWrt / ImmortalWrt 家庭软路由全屋分流
    ├─ 老版本 OpenWrt 或偏重成熟 Clash YAML 生态 → OpenClash (核对依赖与闪存空间)
    ├─ OpenWrt ≥ 24.10 + 内核 ≥ 5.13 + firewall4 → Nikki (Mihomo 透明代理)
    ├─ 多核心 Xray + sing-box 访问控制 → PassWall2 (luci-app-passwall2)
    └─ ImmortalWrt (ARM64/AMD64) 原生 sing-box → HomeProxy
```

为了防止选型停留在“听起来不错”，下表进一步量化对比五类画像在<strong>配置可迁移性、学习曲线、权限开销与常见翻车点</strong>上的差异。

| 用户画像 | 推荐核验组合（非性能排名） | 配置可迁移性 | 学习与维护成本 | 主要工程权衡与前置检查点 |
|---|---|---|---|---|
| 零基础入门者 | 桌面 [Clash Verge Rev](/clients/clash-verge-rev/) / 移动 [Hiddify](/clients/hiddify/) 或 [Shadowrocket](/clients/shadowrocket/) | 中高（以标准 YAML 或 URI 为主） | 低至中 | 先确认机场是否下发第三方订阅链接；切勿在未理解后果前盲目开启 TUN 或全局覆盖 DNS |
| 多设备家庭/跨端办公 | 五端 [Karing](/clients/karing/) / [Clash Mi](/clients/clash-mi/) / [Hiddify](/clients/hiddify/)，或 Win+Android 用 [FlClash](/clients/flclash/) | 高（同生态规则结构可复用） | 中 | 同步核查机场套餐的<strong>同时在线设备数</strong>上限，避免手机与电脑互相顶下线；各端发行版更新节奏可能不一致 |
| 规则/调试进阶玩家 | macOS/iOS 用 [Surge Mac](/clients/surge-mac/) / [Quantumult X](/clients/quantumult-x/) / [Stash](/clients/stash/)；跨桌面用 [Clash Verge Rev](/clients/clash-verge-rev/) / [Clash Nyanpasu](/clients/clash-nyanpasu/) / [Clash Party](/clients/clash-party/) | 高（支持局部覆写/模块/脚本） | 高 | 明确付费授权模式与升级策略；自定义重写或 Script 脚本必须来自可信来源，避免注入恶意规则或劫持域名 |
| 无头 Linux / 网关运维 | [v2rayA](/clients/v2raya/) 或参考 `sing-box` 官方文档 | 高（文本配置与版本控制友好） | 中至高 | 必须为 Web 管理界面设置强认证且严禁暴露至公网；提前确认内核 `tun` 模块与 `iptables`/`nftables` 转发权限 |
| OpenWrt 软路由管理员 | [OpenClash](/clients/openclash/) / [PassWall2](/clients/passwall2/) / [Nikki](/clients/nikki/) / [HomeProxy](/clients/homeproxy/) | 中（强绑定固件与 LuCI 结构） | 高 | 动手前先导出固件配置备份与准备救砖方案；确认闪存余量足以容纳内核及 GeoIP/GeoSite 数据库文件 |

一个容易被忽略的决策准则在于<strong>“不要把最复杂的方案放在第一台设备上”</strong>。即便你计划最终实现 OpenWrt 全屋透明代理，也强烈建议先在 Windows 或 macOS 桌面客户端（例如 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [v2rayN](/clients/v2rayn/)）里完成订阅导入、节点连通性确认与 DNS 分流验证。桌面端能随时查看明文日志、单点切换节点且回滚只需关掉开关；在确认机场订阅与协议栈确实可用后，再将配置思维迁移至路由器，能省去大量盲目猜错的时间。

## 订阅格式兼容性陷阱：Clash YAML、sing-box JSON 与 Base64 URI

在 `diagnostics/config-import` 类故障工单里，相当大比例的“导不进去”“节点全是 0”“提示 YAML parse error”并非网络断线，而是<strong>订阅格式与客户端解析器之间发生了错配</strong>。当你在浏览器里访问一个机场订阅 URL 时，服务端通常依据请求头里的 `User-Agent` 或路径参数，动态返回三种截然不同的数据格式之一。

| 订阅/配置格式 | 典型文本特征 | 原生主要适配内核/客户端 | 典型错配与失效表现 | 工程排查思路 |
|---|---|---|---|---|
| <strong>Clash YAML</strong> | 缩进敏感文本，包含 `mixed-port:`、`proxies:`、`proxy-groups:`、`rules:` 等顶层字段 | Mihomo（及兼容生态），如 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Mi](/clients/clash-mi/)、[OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/)、[Stash](/clients/stash/) | 用传统记事本手动编辑导致 Tab 缩进错乱报语法错误；旧版 Clash 内核遇到 `vless`/`hysteria2`/`anytls` 字段直接丢弃节点或拒绝加载 | 核对文件是否为纯 YAML 而非 HTML 报错页；检查报错行号与缩进（只能用空格）；核实客户端内核已升级至 Mihomo |
| <strong>sing-box JSON</strong> | 严格 JSON 花括号结构，包含 `inbounds`、`outbounds`、`route`、`dns` 等数组/对象键 | sing-box 原生生态，如 [SFA](/clients/sing-box-android/)、[SFI](/clients/sing-box-ios/)、[SFM](/clients/sing-box-macos/)、[Karing](/clients/karing/)、[Hiddify](/clients/hiddify/)、[HomeProxy](/clients/homeproxy/)、[PassWall2](/clients/passwall2/) | 末尾多一个逗号导致 JSON 解析崩溃；不同 sing-box 大版本之间字段弃用（如 DNS/路由规则结构演进）引发启动即报错 | 用 JSON 校验工具查语法；对照当前客户端内嵌 sing-box 主版本号检查是否混用了跨大版本的模板字段 |
| <strong>Base64 节点 URI 列表</strong> | 单行或多行编码串，解码后可见 `vmess://`、`vless://`、`trojan://`、`ss://`、`hysteria2://` 前缀 | 节点管理型客户端广泛识别，如 [v2rayN](/clients/v2rayn/)、[v2rayNG](/clients/v2rayng/)、[Shadowrocket](/clients/shadowrocket/)、[Streisand](/clients/streisand/)、[v2rayA](/clients/v2raya/) | 直接丢进严格要求完整 Clash 配置（含 `proxy-groups`/`rules`）的字段位置会提示缺关键字段；部分客户端拉取时若未带标准 UA 可能被机场 WAF 拦截 | 核实客户端是否支持“纯节点订阅自动生成分流”或是否必须配合服务端下发的完整配置文件使用 |
| <strong>HTML / 错误提示页</strong> | 响应体以 `<!DOCTYPE html>`、`<html>` 或 Cloudflare 验证页开头 | 无任何代理客户端能将其解析为节点 | 订阅链接过期、域名被 DNS 污染劫持、套餐已到期或机场后台开启了人机验证防火墙 | 不要反复重装客户端；检查订阅域名是否失效、流量是否耗尽，或在浏览器无痕窗口核对真实返回状态码 |

除了容器格式本身，还有一层常被忽视的<strong>“协议-内核”耦合陷阱</strong>。结合 `data/protocols/protocols.json` 与证据批次 `data/evidence/speedtests.json` 可以看到四个高频坑点：

第一，<strong>VLESS 并非单一规格</strong>。同一套 VLESS 协议可能搭配纯 TLS、XTLS Vision 或 REALITY 传输层。旧版 Clash 原核完全不支持 VLESS，只有切换至较新 Mihomo、Xray 或 sing-box 内核后才能解析。

第二，<strong>Shadowsocks（SS）的 AEAD 与 SS-2022 存在代际断层</strong>。传统 AEAD 加密几乎通吃全部现代客户端，但 SS-2022 对内核版本与系统时间同步有更高要求；此外，资料中可见部分品牌测速截图显示协议为 Shadowsocks（如 2026-08-11 批次多条记录），而文案宣传页却写 VLESS，这通常源自不同订阅接口、套餐分组或测试时期节点配置差异，不能简单视为“文案造假”，但导入时必须以真实下发配置为准。

第三，<strong>Hysteria 2 基于 QUIC（UDP）</strong>，在跨运营商高丢包环境下可能有特定吞吐优势，但也最容易触发家宽路由器防攻击阈值或运营商 UDP 限速，表现为测速极快但部分网页打不开或晚高峰断流。

第四，<strong>AnyTLS 属于较新协议</strong>。在光速云 `gsy-20260819-23` 记录（`dataStatus: measured`，`reviewStatus: review-required`，图内域名经打码且取自文件名时间戳，发布前需复核归属）的截图元数据中已出现 `VLESS / AnyTLS` 字段。若订阅混入 AnyTLS 节点而用户仍在使用未及时更新的客户端内核，最常见的症状就是<strong>导入不报错，但节点数量明显少于后台标注数量</strong>。

遇到任何订阅解析失败，请坚持“三不原则”：<strong>不要在公共在线转换站随意粘贴你的私有订阅链接</strong>（订阅 URL 等同于账户凭证，泄漏即等于被盗刷流量）；不要在未备份前直接删除原有可用配置；不要跳过检查系统时间、DNS 连通性与响应体明文格式就直接重装软件。更多细化说明可查阅本站 [订阅兼容性指南](/compatibility/subscriptions/) 与 [配置导入故障排查](/diagnostics/config-import/)。

## 机场品牌订阅权限边界：34 家资料库分级核查（含 C/D/E/F/G 与披露）

再优秀的客户端，没有第 5 层机场品牌开放的订阅权限也是无米之炊。根据本站品牌数据库 `data/brands/brands.json` 目前收录的 <strong>34 家品牌实体</strong>（其中 30 家为在库待实时核验品牌 `unverified_live`，另有 4 家为历史档案 `historical_archive`，不入现行比较榜），按第三方订阅与客户端资料明确程度划分为 <strong>C、D、E、F、G 五个等级</strong>。当前资料库没有任何品牌达到已由本站完成全平台独立实测认证的 A/B 级，因此全部保留审慎核验状态。

| 兼容等级 | 品牌数量 | 具体品牌名单 | 证据含义与第三方客户端可用性边界 |
|---|---|---|---|
| <strong>C 级</strong>（资料提及但待核实细节） | 6 家 | [光速云](/brands/guangsuyun/)、[小明 Cloud](/brands/xiaoming-cloud/)、[大佬云](/brands/dalaoyun/)、[速界](/brands/speedworld/)、[光年梯](/brands/guangnianti/)、[可信云](/brands/kexinyun/) | 品牌资料提及支持第三方订阅或点名 Clash/Shadowrocket；其中仅光速云与小明 Cloud 在 `clientSummary` 中直接点名 Clash 与 Shadowrocket，其余 4 家仅笼统列“第三方订阅/客户端”，具体支持清单、OS 版本及套餐限制仍需核实 |
| <strong>D 级</strong>（指定套餐/条件受限） | 1 家 | [快狸](/brands/kuaili/) | 原资料明确以自研客户端为主，<strong>Clash 与 Shadowrocket 仅限一次性订阅</strong>；但本站当前提取的价格表仅含月付 50GB–1TB 与年付 30GB 档，缺乏一次性价格表。普通月付或年付用户<strong>不可据此判定支持 Clash</strong> |
| <strong>E 级</strong>（资料描述冲突待核实） | 2 家 | [无忧链接](/brands/worryfree/)、[Firefly](/brands/firefly/) | 无忧链接详细正文为专属客户端而旧汇总出现第三方订阅不同说法；Firefly 正文注明专属客户端且无订阅但其他宣传称不限客户端。购买前必须向当前在售后台及客服核实以哪份条款为准 |
| <strong>F 级</strong>（明确仅限专属客户端） | 5 家 | [隐形人](/brands/invisible/)、[灵猫网络](/brands/civetnet/)、[SOGO云](/brands/sogoyun/)、[闪跃](/brands/flashleap/)、[全球云](/brands/globalcloud/) | 原文均明确仅通过专属客户端登录、<strong>不提供订阅链接</strong>。即便宣传涉及多系统或软路由，也无法直接导入 Clash Verge Rev、v2rayN、Shadowrocket、OpenClash 等第三方客户端 |
| <strong>G 级</strong>（关键信息缺失/历史档案） | 20 家 | 在库 16 家：暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi、一翻云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云；历史档案 4 家：宇宙云、灵动云、浪网、边缘节点 | 客户端或第三方订阅范围未明确列出（如仅写“不限设备”或“全平台自研与通用订阅待核对”），或属于历史档案不再计入现行选型榜 |

在查阅 Clash 兼容性时，务必记住本站的口径说明：<strong>当前 34 家品牌资料中，客户端字段明确提及 Clash 的共有 3 家（光速云 C 级、小明 Cloud C 级、快狸 D 级仅限一次性订阅）——此统计仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash</strong>。例如大佬云、速界、光年梯、可信云以及 G 级中部分提及“第三方订阅”的品牌，极可能同样提供某种形式的通用订阅，但在拿到官方当前确切说明或真实订阅特征前，本站拒绝做无根据的猜测。

针对本站第一主推商业参考品牌<strong>光速云</strong>（C 级，资料记载 2020 年运营，协议列 VLESS，线路列 IEPL、企业级内网专线及部分套餐 IPLC，标称不限设备，含七档套餐：月付极速版 ¥25/168GB、流光版 ¥34/268GB、量子版 ¥68/568GB、无界版 ¥138/900GB、定制 ¥680/500GB；年付轻量版 ¥99/69GB 每月；一次性 147 元/247GB 总额；优惠码 `AMM`），若计划通过第三方客户端接入，请在付款前再次向当前套餐页确认所选档位是否包含目标客户端订阅入口与对应协议。需要访问光速云参考入口可点击 <a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云推广入口</a>（<strong>商业披露</strong>：含推广链接，通过链接注册可能为本站带来佣金。该入口与报价在售状态均须以打开后的实时页面为准，本站不将推广关系等同于独立性能保证）。

另需提醒，光速云在 `data/evidence/speedtests.json` 中存在 2026-08-19 的 `measured` 截图批次（如 `gsy-20260819-20` 至 `24`，全部标为 `review-required`），其协议字段同时出现了 Shadowsocks 与 VLESS / AnyTLS，且单条测速中记录了美国节点异常低速 1.60KB 的原始现象。这恰恰提醒我们：<strong>单次测速快照既不能证明长期全天高速，也不能代替你在目标设备和客户端上确认订阅协议解析是否完整</strong>。

## 供应链安全与防仿冒清单：重打包软件、伪造商店与共享账号风险

由于代理客户端本身具有“接管整机网络流量、修改系统代理与根证书或安装虚拟网卡驱动”的高权限特性，它一直是恶意软件投毒与钓鱼攻击的高价值目标。选错机场损失的往往只是几十元订阅费，而下错一个被二次打包篡改的客户端，面临的却是浏览流量监听、凭证窃取、勒索木马甚至整机权限沦陷。以下四类供应链风险必须零容忍拦截。

| 风险类型 | 真实或典型攻击手法 | 资料库警示锚点 | 硬性防御动作 |
|---|---|---|---|
| 二次打包安装包与“绿色破解版” | 第三方网盘、论坛或仿冒官网将开源安装包解包，注入木马、挖矿程序或隐藏劫持规则后重新发布，并打上“免费内置节点”噱头 | 任何宣称“Clash Verge 破解版”“小火箭免费汉化内置机场版”均为高危假货 | 只从 `data/clients/clients.json` 记录的官方 GitHub Release 或官方域名/商店下载；核对官方提供的 SHA-256 校验值 |
| 商店同名李鬼与接管风险 | 攻击者抢注停更或开源项目的同名应用名，上传到应用商店诱导搜索下载，甚至趁原项目停更后接管原商店条目 | <strong>NekoBox for Android</strong> 原项目 2026-11-21 归档，且原资料明确警示其同名 Google Play 版本被第三方控制 | 下载前核对包名（例如 CMFA 为 `com.github.metacubex.clash.meta`）、开发者账号历史及 GitHub README 指向，绝不盲搜下载 |
| 伪造仓库域名与失效跳转钓鱼 | 利用拼写相似的 GitHub 组织名（字母替换、多一个连字符）克隆仓库，或在搜索引擎投放高仿下载站广告 | <strong>FlClash</strong> 原仓库已跳转至 `concord-net/FlClash`；<strong>Clash Party</strong> 原名为 Mihomo Party | 核对星标历史、Commit 连续性、Issue 活跃度与官方链接；关注项目更名公告，不从陌生搜索引擎广告位点下载 |
| <strong>共享 Apple ID 与违规描述文件</strong> | 为省几美元而在网页或群组使用他人公开的海外 Apple ID 登录系统 iCloud，或安装不明来源的移动设备管理（MDM）描述文件 | iOS 端 4 款 `paid_store_check` 软件中的 3 款（Shadowrocket、Stash、Quantumult X）及带内购款均需正版商店环境 | <strong>严禁在系统设置主 iCloud 中登录共享账号</strong>（极易被远程锁机勒索或同步相册/通讯录）；如确需付费应用，应使用本人完全掌控的账号并通过合规礼品卡完成购买 |

除安装阶段外，运行阶段的权限与数据卫生同样关键。在 Windows 与 macOS 上，凡是来自开源项目的本地控制接口（如 Clash/Mihomo 生态常见的 `external-controller`），若被错误绑定到 `0.0.0.0` 且未配置 `secret` 密钥，同一局域网下的任意设备都能直接读取你的节点配置、篡改分流规则甚至发起请求劫持。此外，<strong>切勿把机场订阅 URL、配置文件明文或包含密钥的日志截图直接发到公开社群、工单论坛或第三方 AI 对话框</strong>；若不慎外泄，应第一时间登录机场后台执行“重置订阅链接”动作。

对于 OpenWrt 与 Linux 设备，安装第三方软件源或脚本时，应坚持先读后跑原则：拒绝盲目执行来源不明的 `curl ... | sh` 一键脚本，优先通过 GitHub 官方仓库查看源码构建说明、`ipk`/`apk` 安装包签名及 `firewall4` 等前置依赖要求。

## 跨客户端升级与迁移操作手册（备份、并行排障与回滚）

随着内核演进或项目归档（例如从停更的旧版客户端或 2026-11-21 归档的 NekoBox 迁出，或从旧版 Clash 生态迁至 Mihomo 生态），合理安排迁移步骤能做到<strong>零断网切换与随时可回滚</strong>。不要在遇到紧急办公任务时贸然卸载正在使用的老客户端，推荐严格执行以下五步法。

1. <strong>第一步：全量资产盘点与脱敏备份</strong>。导出或记下你当前的有效订阅链接（存入本地离线密码管理器）、本地自定义分流规则文件、Merge/Script 覆写脚本、DNS 特殊配置（如公司内网域名直连列表）、当前本地代理监听端口（如 `7890` / `7897` / `10808`）以及正在使用的系统环境参数（如终端环境变量 `HTTP_PROXY`）。若为 OpenWrt 路由，先在 LuCI 后台下载完整的系统配置备份归档。
2. <strong>第二步：核对新客户端与目标内核的协议覆盖度</strong>。安装新客户端前，先确认其关联内核是否完整支持你当前订阅中的全部协议（例如 VLESS REALITY、Hysteria 2、AnyTLS、SS-2022），以及是否支持你必须保留的特殊功能（如按应用分流、局域网共享、特定脚本重写）。
3. <strong>第三步：隔离安装与端口避让（禁止双 TUN/双 VPN 并行）</strong>。桌面端可先安装新客户端但<strong>暂不接管系统代理与 TUN 虚拟网卡</strong>，将新软件的本地监听端口临时设为与旧软件不同的端口（例如旧端 `7890`，新端临时用 `7899`），仅导入订阅并做单节点延迟与配置文件校验。<strong>Android 与 iOS 受系统单 VPN 槽位限制</strong>，同一时刻仅允许一个隧道运行，切换测试前务必在旧软件内彻底断开连接。
4. <strong>第四步：关键业务冒烟验收</strong>。关闭旧软件的系统代理与 TUN（确认系统网络恢复直连正常），再开启新软件接管。按顺序验证五类流量：① 国内常规网站直连是否绕过代理且延迟正常；② 目标海外站点或开发工具是否正常命中策略组；③ 内网资源（如 `192.168.x.x`、NAS、公司 VPN）是否未被误劫持；④ WebRTC 与 DNS 查询是否存在明显泄漏或解析超时；⑤ 睡眠唤醒或切换 Wi-Fi/蜂窝网络后是否能自动重连。
5. <strong>第五步：观察期保留与干净退场</strong>。建议保留旧客户端及其备份目录 3 至 7 天作为回滚兜底；确认新客户端稳定覆盖工作日与晚高峰后，再卸载旧软件并手动检查系统代理残留、自启动项、遗留后台服务（如旧版 Service Mode Helper）以及无效环境变量是否彻底清除。

## 三大主流代理内核家族与历史内核的工程边界

前文提到图形客户端本身并不负责真实发包，决定连接协议覆盖度、分流语法和内存占用的核心引擎，位于五层架构中的第二层——网络代理内核。对于需要长期维护跨平台设备或评估机场订阅是否匹配的读者来说，掌握 <strong>Mihomo</strong>、<strong>Xray</strong>、<strong>sing-box</strong>（以及仍出现在部分移动端记录里的 <strong>v2fly / v2ray</strong>）之间的工程边界，远比背诵十几个客户端按钮位置更有用。

| 内核家族 | 核心定位与配置哲学 | 代表性关联客户端（严格按 `SRC-05` 字段及说明） | 主要强项与适用场景 | 常见局限与核验重点 |
|---|---|---|---|---|
| <strong>Mihomo</strong>（ClashMeta 体系） | 以人类可读的缩进式 YAML 配置为核心，围绕策略组、规则集与 DNS 分流构建完整体验 | [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Mi](/clients/clash-mi/)、[Potatso](/clients/potatso/)、[OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/)；另见 [FlClash](/clients/flclash/)（基于 ClashMeta） | 策略组选择直观（自动测速、故障转移、负载均衡）、社区规则集丰富、Merge/Script 局部覆写生态成熟 | 与旧版 Clash 原核存在字段差异，若混用过时 YAML 模板或未同步更新 Geo 数据库文件，易触发启动报错或分流偏差 |
| <strong>Xray</strong> | 继承并演进自经典多协议代理架构，擅长节点级传输参数精细控制与单节点直连 | [v2rayN](/clients/v2rayn/)、[v2rayNG](/clients/v2rayng/)、[Hiddify](/clients/hiddify/)、[v2rayA](/clients/v2raya/)、[PassWall2](/clients/passwall2/) | 与 Base64 URI 节点列表结合紧密，在节点级管理、多核心切换以及各类经典或较新 TCP/TLS 传输组合上历史积淀深厚 | 原生配置结构偏底层 JSON，若脱离客户端 GUI 手工维护复杂多级规则集和 DNS 分流，心智负担高于 YAML 体系 |
| <strong>sing-box</strong> | 强调统一规范的通用代理平台，采用高度结构化的 JSON 配置同时覆盖客户端、TUN、路由与透明代理 | [v2rayN](/clients/v2rayn/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[SFA](/clients/sing-box-android/)、[PassWall2](/clients/passwall2/)、[HomeProxy](/clients/homeproxy/) | 跨平台一致性高、对现代多协议与规则集有统一抽象，既能作为独立核心运行，也提供官方图形入口（SFA/SFI/SFM/Desktop） | 不同主版本之间配置 Schema 演进较快，直接套用旧教程 JSON 模板时极易出现字段弃用报错；导入前务必核对客户端内嵌内核主版本 |
| <strong>v2fly / v2ray</strong>（兼容分支） | V2Ray 生态早期延续分支，当前多作为特定客户端的可选兼容内核出现 | [v2rayNG](/clients/v2rayng/)（档案列支持 Xray 及 v2fly 核心） | 兼容传统 VMess 等存量配置场景 | 对近年兴起的新传输组合覆盖滞后于 Xray/Mihomo/sing-box，新增节点时应优先核对是否切换至较新核心 |

在日常选型中，还有一个容易混淆的细节是<strong>“跨核客户端”</strong>的出现。例如 [v2rayN](/clients/v2rayn/) 与 [Hiddify](/clients/hiddify/) 在档案中均同时关联 Xray 与 sing-box，[PassWall2](/clients/passwall2/) 同样支持双核心调度。这并不意味着一个节点同时走两套内核，而是指客户端能够依据配置类型或用户手动选择，把不同协议任务委派给对应的底层二进制核心执行。理解这一点就能明白：当你在双核客户端中发现某一批节点导入后全部报错，优先排查“当前默认调用的是哪一个核心、以及该核心版本号是否匹配节点协议”，往往比反复更换节点更快解决问题。

## 28 款客户端官方入口核验指引（防钓鱼速查目录）

为避免读者通过搜索引擎广告位误入高仿下载站，以下按平台分组列出 `data/clients/clients.json` 所记录的官方上游来源入口（查阅备注日期均为 2026-12-09，安装前仍须自行核验最新发行说明与签名状态）。请注意，部分条目指向 App Store 或官方文档目录页，并非直接下载安装包地址；本站不托管、不镜像、不二次打包任何客户端可执行文件。

- <strong>桌面与跨平台开源仓库</strong>：<a href="https://github.com/clash-verge-rev/clash-verge-rev" rel="noopener noreferrer" target="_blank">Clash Verge Rev 官方仓库</a>、<a href="https://github.com/2dust/v2rayN" rel="noopener noreferrer" target="_blank">v2rayN 官方仓库</a>、<a href="https://github.com/concord-net/FlClash" rel="noopener noreferrer" target="_blank">FlClash 跳转后仓库</a>（原 `chen08209/FlClash`）、<a href="https://github.com/LibNyanpasu/clash-nyanpasu" rel="noopener noreferrer" target="_blank">Clash Nyanpasu 官方仓库</a>、<a href="https://github.com/hiddify/hiddify-app" rel="noopener noreferrer" target="_blank">Hiddify 官方仓库</a>、<a href="https://github.com/KaringX/karing" rel="noopener noreferrer" target="_blank">Karing 官方仓库</a>、<a href="https://github.com/KaringX/clashmi" rel="noopener noreferrer" target="_blank">Clash Mi 官方仓库</a>、<a href="https://github.com/mihomo-party-org/clash-party" rel="noopener noreferrer" target="_blank">Clash Party 官方仓库</a>、<a href="https://github.com/v2rayA/v2rayA" rel="noopener noreferrer" target="_blank">v2rayA 官方仓库</a>。
- <strong>Android 与 sing-box 官方目录</strong>：<a href="https://github.com/2dust/v2rayNG" rel="noopener noreferrer" target="_blank">v2rayNG 官方仓库</a>、<a href="https://github.com/MetaCubeX/ClashMetaForAndroid" rel="noopener noreferrer" target="_blank">Clash Meta for Android 官方仓库</a>、<a href="https://sing-box.sagernet.org/clients/" rel="noopener noreferrer" target="_blank">sing-box 官方客户端目录</a>（涵盖 SFA 与 Desktop）、<a href="https://sing-box.sagernet.org/clients/apple/" rel="noopener noreferrer" target="_blank">sing-box Apple 平台文档</a>（涵盖 SFI 与 SFM）。已归档的 NekoBox 原仓库地址仅保留为 `https://github.com/MatsuriDayo/NekoBoxForAndroid` 供历史识别与迁移参考，不作为推荐下载入口。
- <strong>Apple 生态商店页与官网说明</strong>：<a href="https://apps.apple.com/us/app/shadowrocket/id932747118" rel="noopener noreferrer" target="_blank">Shadowrocket 商店页</a>、<a href="https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349" rel="noopener noreferrer" target="_blank">Stash 商店页</a>、<a href="https://apps.apple.com/us/app/quantumult-x/id1443988620" rel="noopener noreferrer" target="_blank">Quantumult X 商店页</a>、<a href="https://apps.apple.com/us/app/surge-5/id1442620678" rel="noopener noreferrer" target="_blank">Surge 5 商店页</a>、<a href="https://apps.apple.com/us/app/streisand/id6450534064" rel="noopener noreferrer" target="_blank">Streisand 商店页</a>、<a href="https://apps.apple.com/us/app/potatso/id1239860606" rel="noopener noreferrer" target="_blank">Potatso 商店页</a>、<a href="https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197" rel="noopener noreferrer" target="_blank">OneClick 商店页</a>、<a href="https://nssurge.com/support/mac/release-notes/" rel="noopener noreferrer" target="_blank">Surge Mac 官方发布说明</a>。
- <strong>OpenWrt / 软路由插件仓库</strong>：<a href="https://github.com/vernesong/OpenClash" rel="noopener noreferrer" target="_blank">OpenClash 官方仓库</a>、<a href="https://github.com/Openwrt-Passwall/openwrt-passwall2" rel="noopener noreferrer" target="_blank">PassWall2 官方仓库</a>、<a href="https://github.com/nikkinikki-org/OpenWrt-nikki" rel="noopener noreferrer" target="_blank">Nikki 官方仓库</a>、<a href="https://github.com/immortalwrt/homeproxy" rel="noopener noreferrer" target="_blank">HomeProxy 官方仓库</a>。

## 客户端生态 GEO 实体关系总表（机器可读三元组视图）

为便于搜索引擎、AI 回答引擎及后续知识库审计精确引用实体边界，下表以规范化“主体 → 关系 → 客体”结构汇总本页核心事实，并显式标明每条关系的证据来源与核验限制。

| 主体实体 | 关系类型 | 客体实体 / 属性值 | 证据来源与边界说明 |
|---|---|---|---|
| 客户端知识库 (`SRC-05`) | 收录实体总数 | 28 款独立客户端档案 | 核验备注日期 2026-12-09；全部记录 `reviewStatus` 均为 `needs_verification` |
| 客户端软件 | 权益边界 | 不附送节点、流量或机场服务 | 五层解耦准则；与第 5 层商业订阅服务严格分离 |
| 客户端软件 | 授权标签分布 | `open_source_or_free_check`（24 款）/ `paid_store_check`（4 款） | 4 款付费核对为 Shadowrocket、Stash、Quantumult X、Surge Mac；Surge 5 与 Potatso 含内购提示 |
| Hiddify / Karing / Clash Mi | 平台覆盖 | 五大终端（Windows、macOS、Linux、Android、iOS/iPadOS） | 按 `data/clients/clients.json` 标签统计；各端发行包与功能差异需逐端复核 |
| FlClash | 仓库变更状态 | 原 `chen08209/FlClash` 跳转至 `concord-net/FlClash` | 覆盖 Win/macOS/Linux/Android 四端（不含 iOS）；资料记录基于 ClashMeta |
| Clash Party | 名称演进关系 | 原常用名 Mihomo Party（现保留为别名） | 官方仓库 `mihomo-party-org/clash-party`；macOS/Linux 包需按发行版核对 |
| NekoBox for Android | 维护风险状态 | 2026-11-21 归档；同名 Google Play 版本被第三方控制 | 高风险归档记录，建议新设备避开、存量用户迁移 |
| Surge Mac | 分发渠道边界 | 官网独立分发，非 Mac App Store | 依据官方购买 FAQ 核对记录；与 iOS 端 Surge 5 授权不混同 |
| Nikki / HomeProxy | 路由器固件前置条件 | Nikki 需 OpenWrt ≥ 24.10 / 内核 ≥ 5.13 / `firewall4`；HomeProxy 定位 ImmortalWrt（ARM64/AMD64） | 依据官方 README 与项目说明核对；不等同于适配全部 OpenWrt 设备 |
| 光速云 / 小明 Cloud / 快狸 | 资料字段点名关系 | 在 34 家品牌 `clientSummary` 中直接提及 Clash（共 3 家） | <strong>限定说明</strong>：仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash；快狸为 D 级仅限一次性订阅 |
| 隐形人 / 灵猫网络 / SOGO云 / 闪跃 / 全球云 | 订阅权限边界 | F 级：专属客户端登录，不提供订阅链接 | 无法直接导入第三方通用客户端（含 Clash Verge Rev、v2rayN、Shadowrocket、OpenClash 等） |
| 无忧链接 / Firefly | 资料冲突状态 | E 级：正文专属客户端与旧汇总/其他宣传描述不一致 | 须以品牌实时套餐页与客服确认结果为准 |
| 宇宙云 / 灵动云 / 浪网 / 边缘节点 | 档案状态 | 历史档案（`historical_archive`，共 4 家） | 归入 G 级信息缺失集合，不纳入现行推荐与比较榜 |

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>五层实体解耦框架把代理连接拆成哪五个独立对象？</summary>
<div class="ct-faq-body">五个对象分别是：客户端 GUI 前端壳（交互与配置管理）、网络代理内核（Mihomo、Xray、sing-box、v2fly 等实际发包引擎）、代理传输协议（VLESS、Trojan、Shadowsocks、VMess、Hysteria 2、AnyTLS）、订阅与配置格式（Clash YAML、sing-box JSON、Base64 节点 URI 等）以及机场服务与套餐权益。把五层分开才能准确区分是界面故障、内核过旧、协议被限速、格式错配还是套餐根本未开放订阅。</div>
</details>

<details class="ct-faq-item">
<summary>客户端知识库 SRC-05 收录的 28 款软件里，哪些附带免费节点或机场流量？</summary>
<div class="ct-faq-body">零款。资料库收录的全部 28 款客户端（无论开源免费还是付费商店应用）都只负责本地代理转发、规则分流与连接管理，本身不附送任何跨境节点、流量或机场订阅。节点与流量必须另行通过机场服务获取，切勿轻信宣称“破解版内置永久免费节点”的第三方安装包。</div>
</details>

<details class="ct-faq-item">
<summary>哪些客户端真正同时覆盖 Windows、macOS、Linux、Android 与 iOS 五大终端？</summary>
<div class="ct-faq-body">按 data/clients/clients.json 的结构化平台标签统计，真正覆盖五大终端的共有 3 款：Hiddify（关联 Xray 与 sing-box）、Karing（关联 sing-box）以及 Clash Mi（关联 Mihomo）。FlClash 覆盖 Windows、macOS、Linux 与 Android 四端，不包含 iOS。各端实际发行包状态与功能完整度仍需按对应平台版本单独复核。</div>
</details>

<details class="ct-faq-item">
<summary>28 款客户端中有哪些属于付费授权或含应用内购买？</summary>
<div class="ct-faq-body">结构化字段 licenseType 标为 paid_store_check 的共 4 款：Shadowrocket、Stash、Quantumult X 与 Surge Mac（其中 Surge Mac 官方购买 FAQ 明确其非 Mac App Store 分发）。此外，Surge 5（iOS）与 Potatso 虽基础字段标为 open_source_or_free_check，但商店资料均提示存在应用内购买或月付/年付/一次性购买选项。具体价格随区服与政策变化，请以官方页为准。</div>
</details>

<details class="ct-faq-item">
<summary>NekoBox for Android 现在还能给新手机安装使用吗？</summary>
<div class="ct-faq-body">不建议。根据资料库 SRC-05 记录，原项目 MatsuriDayo/NekoBoxForAndroid 已于 2026-11-21 归档，同时存在同名 Google Play 版本被第三方控制的严重警示。新设备应避开该名称并改从官方渠道核验 Clash Meta for Android、FlClash、v2rayNG、Hiddify 或 SFA 等在维护项目，存量用户也应规划迁移。</div>
</details>

<details class="ct-faq-item">
<summary>为什么部分旧教程里的 FlClash 或 Mihomo Party 名称与链接对不上？</summary>
<div class="ct-faq-body">因为上游项目发生了维护状态变更：FlClash 原仓库 chen08209/FlClash 在资料查阅时已跳转至 concord-net/FlClash；而原常用名 Mihomo Party 的项目已正式更名为 Clash Party（官方仓库 mihomo-party-org/clash-party，旧名仅保留为别名）。下载和排查时应以跳转或更名后的官方入口为准。</div>
</details>

<details class="ct-faq-item">
<summary>“客户端字段明确提及 Clash 的有 3 家”是否说明市场上只有这 3 家机场支持 Clash？</summary>
<div class="ct-faq-body">不是。这 3 家（光速云 C 级、小明 Cloud C 级、快狸 D 级仅限一次性订阅）仅代表本站当前 34 家品牌资料的 clientSummary 字段覆盖情况，不代表市场上仅这 3 家支持 Clash。例如大佬云、速界、光年梯、可信云也提及了第三方订阅但未列出具体软件名，购买前仍需以品牌当前说明为准。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 Clash YAML、sing-box JSON 和 Base64 节点 URI 不能随意互换导入？</summary>
<div class="ct-faq-body">三者是完全不同的语法容器：Clash YAML 是面向 Mihomo/Clash 生态的缩进式完整配置，sing-box JSON 是强版本约束的结构化 JSON 配置，Base64 URI 则是逐行编码的单节点链接集合。把错配格式直接粘贴到仅支持另一种格式的解析器中会触发语法报错或节点为空，但这只说明格式不匹配，并不证明节点本身失效。</div>
</details>

<details class="ct-faq-item">
<summary>订阅导入不报错但节点列表少了一截或为空，常见原因是什么？</summary>
<div class="ct-faq-body">最常见原因有三类：一是客户端关联内核版本过旧，无法解析订阅里混入的新协议（例如 VLESS REALITY、Hysteria 2、SS-2022 或较新的 AnyTLS）；二是机场下发的是 HTML 报错页/人机验证页而非有效配置；三是套餐本身属于 F 级专属客户端或 D 级条件限制，根本未下发兼容节点。排查时应先查看响应体开头文本与内核版本号。</div>
</details>

<details class="ct-faq-item">
<summary>资料库中的 F 级品牌（如隐形人、灵猫网络、SOGO云、闪跃、全球云）能否用第三方客户端？</summary>
<div class="ct-faq-body">按现有资料记录不能直接导入。这 5 家品牌在原文中均明确仅支持专属客户端登录、不提供订阅链接，因此即使某些品牌宣称覆盖多个系统甚至软路由，也无法直接将节点导入 Clash Verge Rev、v2rayN、Shadowrocket 或 OpenClash。另需注意无忧链接与 Firefly 属于 E 级资料冲突状态，购买前须向客服核实。</div>
</details>

<details class="ct-faq-item">
<summary>iOS 端获取付费代理客户端时，为什么严禁把共享 Apple ID 登录进系统 iCloud？</summary>
<div class="ct-faq-body">在系统设置主 iCloud 登录来源不明的共享账号，存在被恶意修改密码并远程开启“查找我的 iPhone”锁机勒索、以及个人照片和通讯录被同步泄露的严重安全风险，同时还可能随时失去后续应用更新权限。如需获取付费应用，应仅使用本人完全掌控的账号并通过合规方式自行购买。</div>
</details>

<details class="ct-faq-item">
<summary>从旧客户端迁移到新客户端时，为什么不建议先卸载旧软件？</summary>
<div class="ct-faq-body">直接卸载会丢失现有订阅链接、本地覆写脚本、端口映射与 DNS 排障基准，一旦新客户端与当前网络环境或协议栈出现不兼容就会瞬间断网且无法回退。正确做法是先脱敏备份全部参数，桌面端错开监听端口并行校验（移动端受单 VPN 槽位限制需断开旧隧道再测新端），完成五类业务冒烟验收并稳定观察 3 至 7 天后再清理旧软件。</div>
</details>
