---
seoTitle: "Clash Mi 客户端指南：支持平台、内核条件与订阅核对"
description: "了解Clash Mi的官方入口、跨平台Mihomo与YAML配置、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "Clash Mi"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Clash Mi","applicationCategory":"UtilitiesApplication","operatingSystem":"Windows、Android、iOS/iPadOS、macOS、Linux","url":"https://clashtizi.sbs/clients/clash-mi/","description":"Clash Mi是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台Mihomo与YAML配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Clash Mi 和 Karing 是同一个团队的项目吗？二者有什么区别？","acceptedAnswer":{"@type":"Answer","text":"依据本站 clients.json（SRC-05）记录，Clash Mi 官方仓库为 KaringX/clashmi，Karing 官方仓库为 KaringX/karing，两者同属 KaringX 组织。核心区别在于内核与配置路线：Clash Mi 专注 Mihomo 内核与 YAML 配置，更适合习惯标准 Clash 订阅的用户；Karing 专注 sing-box 内核并支持多订阅聚合与 Clash/sing-box 路由规则。"}},{"@type":"Question","name":"Clash Mi 支持哪些操作系统？","acceptedAnswer":{"@type":"Answer","text":"依据 SRC-05 于 2026-12-09 的资料核对，Clash Mi 项目说明明确覆盖五类平台：Windows、Android、iOS/iPadOS、macOS 与 Linux。但具体每个版本的发布包格式、商店上架状态与最低系统版本要求，仍须以官方仓库当前 Release 及对应商店页面为准。"}},{"@type":"Question","name":"在 iPhone 或 iPad 上下载 Clash Mi 需要多少钱？可以使用共享 Apple ID 吗？","acceptedAnswer":{"@type":"Answer","text":"本站不编造任何地区 App Store 的实时价格，具体是否免费、收费或含内购均须以你所在合规地区官方商店实时页面为准。强烈不建议使用网上购买或公开张贴的共享 Apple ID，尤其切勿登录系统主 iCloud 账户，否则存在设备被远程锁死、隐私泄露以及后续无法安全更新内核漏洞版本的严重风险。"}},{"@type":"Question","name":"Clash Mi 和 FlClash、Clash Verge Rev 怎么选？","acceptedAnswer":{"@type":"Answer","text":"三者都围绕 Mihomo/ClashMeta 与 YAML 配置生态，最直观的分水岭是设备范围：如果主力设备包含 iPhone 或 iPad 并希望五端尽量统一体验，优先考虑 Clash Mi；如果没有 iOS 需求且需要覆盖 Windows、Android、macOS、Linux 四端，可重点对比 FlClash；如果只用三大桌面系统并偏好重度脚本覆写工作台，可优先对比 Clash Verge Rev。"}},{"@type":"Question","name":"Clash Mi 支持 VLESS/REALITY、Hysteria 2 和 AnyTLS 吗？","acceptedAnswer":{"@type":"Answer","text":"Clash Mi 档案记录使用 Mihomo 内核，相较于停更的旧版原版 Clash 更适配新型传输协议，但具体是否支持 VLESS/REALITY、Hysteria 2 或较新的 AnyTLS（如光速云 2026-08-19 review-required 快照截图字段所示），严格取决于你安装的发行版内置内核版本号。若导入后发现新协议节点缺失，应先升级客户端至较新版本再更新订阅。"}},{"@type":"Question","name":"为什么 Clash Mi 在 iOS/iPadOS 上偶尔会无声断开或闪退？","acceptedAnswer":{"@type":"Answer","text":"在 iOS/iPadOS 上，后台运行 VPN 隧道的 Network Extension（Packet Tunnel Provider）是受系统 Jetsam 严格内存限制的独立进程。如果在 iPhone 上照搬桌面端超大的 geoip/geosite 数据库、大量第三方规则集、高频并发探测或长期开启 debug 日志，很容易触顶被系统静默回收。对策是给 iOS 单独精简规则集并保持常规日志级别。"}},{"@type":"Question","name":"导入订阅时报错或节点列表为空，是不是 YAML 和 Base64 格式弄混了？","acceptedAnswer":{"@type":"Answer","text":"非常常见。Clash Mi 记录的核心配置格式为 YAML。如果机场默认下发的是 V2Ray 通用 Base64 字符串或网页验证页而非包含 proxies: 区块的 YAML 文本，就会导致解析失败或空节点。请在本地编辑器脱敏检查拉取内容，优先回机场后台复制 Clash/Mihomo 专用订阅链接，勿把私密订阅丢进不明在线转换网站。"}},{"@type":"Question","name":"在 Android 上运行 Clash Mi 为什么不能同时开公司 VPN 或 Tailscale？","acceptedAnswer":{"@type":"Answer","text":"这是 Android 操作系统的硬性约束：普通无 Root 环境下，同一个用户空间同一时刻最多只允许 1 个活跃的 VpnService 槽位。后启动的 VPN 类应用（企业 SSL VPN、Tailscale、ZeroTier 或本地 VPN 广告拦截器）会直接顶掉 Clash Mi 的连接。日常需按场景手动切换，或将部分需求下沉到家庭软路由网关。"}},{"@type":"Question","name":"只用 Clash Mi 的基础设置够用吗？什么时候需要调整进阶选项？","acceptedAnswer":{"@type":"Answer","text":"对于绝大多数日常用户，保持“规则模式（Rule）+ 默认安全 DNS + 低频自动更新 + 精简规则集”的基础状态最稳定也最省心。仅在终端 CLI/SSH 需要透明接管（桌面端开启 TUN 并绕过私网）、排查内网域名解析冲突（微调 fake-ip-filter）或处理特定节点规则时，才按“一次只动一项、改前先备份”原则调整进阶设置。"}},{"@type":"Question","name":"Hysteria 2 节点在 Wi-Fi 上正常、切到 5G 蜂窝网络就断流怎么解决？","acceptedAnswer":{"@type":"Answer","text":"Hysteria 2 基于 QUIC（UDP）传输，受运营商 UDP QoS 或防火墙策略影响明显，同时 Wi-Fi 切 5G 会引起出口 IP 与 MTU 变化导致旧会话半开假死。可先短暂停顿或重连一次；如果蜂窝网络下持续仅 Hysteria 2 丢包，建议切换测试同一订阅内的 TCP 协议节点（如 VLESS、Trojan 或 Shadowsocks）。"}},{"@type":"Question","name":"资料库中是不是只有 3 家机场支持 Clash Mi？快狸普通月付能用吗？","acceptedAnswer":{"@type":"Answer","text":"不是。资料库 34 家品牌中“客户端字段明确提及 Clash”的 3 家（光速云、小明 Cloud、快狸）仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash。面向 Clash Mi 的矩阵中，光速云与小明 Cloud 为 C 级；快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅且当前缺一次性价格表，普通月付套餐不能判为支持 Clash Mi。"}},{"@type":"Question","name":"隐形人、灵猫网络、SOGO云、闪跃、全球云、无忧链接、Firefly 能不能导入 Clash Mi？","acceptedAnswer":{"@type":"Answer","text":"隐形人、灵猫网络、SOGO云、闪跃、全球云这 5 家均为 F 级，资料明确采用专属客户端登录且不提供订阅链接，不能导入 Clash Mi。无忧链接与 Firefly 为 E 级，原始正文与汇总/宣传说法存在冲突，在获得商家书面核实前同样不应按支持 Clash Mi 下单。"}}]}]
---
# Clash Mi 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>Clash Mi是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台Mihomo与YAML配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `clash-mi` |
| 平台范围 | Windows、Android、iOS/iPadOS、macOS、Linux |
| 关联内核 | Mihomo |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | YAML |
| 授权方式提示 | 开源项目或免费工具，请以官方许可证为准 |
| 资料来源入口 | <a href="https://github.com/KaringX/clashmi" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。
- <strong>独立研究重点：</strong>跨平台Mihomo与YAML配置
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 Clash Mi 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)

## 一、Clash Mi 核心定位：KaringX 组织下的五平台 Mihomo 轻量化方案

如果你的主力设备同时横跨 <strong>iPhone / iPad、Android 手机与 Windows / macOS / Linux 电脑</strong>，又希望在所有设备上尽量沿用同一套 <strong>Mihomo 内核与 YAML 配置模型</strong>，<strong>Clash Mi</strong> 是目前资料库中最具代表性的轻量化候选之一。依据本站 `data/clients/clients.json`（来源 `SRC-05`，`2026-12-09` 查阅官方入口）的实体记录，Clash Mi 官方仓库为 <a href="https://github.com/KaringX/clashmi" rel="noopener noreferrer" target="_blank">KaringX/clashmi</a>，明确覆盖 <strong>Windows、Android、iOS/iPadOS、macOS、Linux 五类系统</strong>，关联核心为 <strong>Mihomo</strong>，核心配置格式为 <strong>YAML</strong>。

从生态谱系看，一个非常值得注意的事实是：<strong>Clash Mi 与 Karing 同属 GitHub 的 `KaringX` 组织</strong>，但两者在内核路线上刻意做了分工——Karing 侧重 `sing-box` 生态与多订阅整合路由，Clash Mi 则专注 <strong>Mihomo 与纯正 Clash YAML 生态</strong>。这种设计让习惯了机场 Clash 订阅与 YAML 规则的跨端用户，不必在“学习 sing-box JSON 结构”与“放弃 iOS 统一客户端”之间艰难二选一。当然，开始前必须再次确认两条基本原则：第一，Clash Mi 是纯粹的网络配置软件，<strong>本身不提供任何节点、流量或订阅服务</strong>；第二，具体发布包形态、最低系统版本与商店上架状态，均须以官方当前发行说明为准。

```text
Clash Mi 快速选型决策树
├── 第 1 步：确认你的设备组合是否包含 iOS / iPadOS
│   ├── 包含 iOS/iPadOS 且想跨五平台统一 Mihomo/YAML 体验 → 重点评估 Clash Mi
│   ├── 包含 iOS/iPadOS 且偏好 sing-box 或多订阅聚合     → 同步对比 Karing / Hiddify
│   ├── 包含 iOS/iPadOS 且仅求 Apple 生态成熟原生体验    → 对比 Shadowrocket / Stash（商店条款以地区为准）
│   └── 不含 iOS/iPadOS（仅桌面 + Android）              → 可与 FlClash / Clash Verge Rev 直接对照
│
├── 第 2 步：核对订阅格式与协议特征
│   ├── 机场明确下发 Clash/Mihomo YAML 订阅             → 契合 Clash Mi 核心模型
│   ├── 机场仅给 Base64 或 sing-box 专用 JSON           → 需先核实是否有 YAML 接口，或转评 Hiddify/Karing
│   └── 专属客户端且无订阅链接（F 级 5 家）             → 无法导入 Clash Mi
│
├── 第 3 步：核对机场兼容等级（34 家资料库口径）
│   ├── 资料明确提及 Clash 的 3 家（光速云 C / 小明 Cloud C / 快狸 D）→ 仍须核实套餐与格式
│   │   （仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash；快狸仅限一次性订阅）
│   └── E 级冲突 2 家 / G 级待核实品牌                   → 下单前先确认下发格式与设备限制
│
└── 第 4 步：核对获取来源安全性
    └── 桌面/安卓认准 GitHub 官方 Release；iOS 认准对应地区官方商店入口，严禁使用共享 Apple ID
```

数据口径说明：本文客户端字段源自 `data/clients/clients.json`（`SRC-05`，`2026-12-09` 查阅）；34 家机场品牌与评级严格依据 `data/brands/brands.json` 与 `data/compatibility/matrix.json`；协议限制源自 `data/protocols/protocols.json`；测速快照批次均来自 `data/evidence/speedtests.json`（标注 `review-required`）。本站未对 Clash Mi 执行跨平台受控基准测试，亦不编造任何地区 App Store 实时售价。

## 二、跨平台与同生态横向对比：Clash Mi 与 Karing、Hiddify、FlClash、Clash Verge Rev、Shadowrocket 及 Stash

评估 Clash Mi 时，最清晰的方法是把它放在两个坐标系里看：横向对比另外两款五平台客户端（<strong>Karing、Hiddify</strong>），纵向对比四平台（<strong>FlClash</strong>）、三平台桌面端（<strong>Clash Verge Rev</strong>）以及 Apple 移动生态老牌工具（<strong>Shadowrocket、Stash</strong>）。

| 客户端 | 覆盖平台范围（SRC-05） | 核心内核路线 | 配置格式倾向 | 授权/获取提示 | 典型适用场景与选型定位 |
|---|---|---|---|---|---|
| <strong>Clash Mi</strong> | 五类：Win / Android / iOS / macOS / Linux | Mihomo | YAML | 开源或免费核对（以官方与商店当前条款为准） | <strong>追求五平台轻量统一 Mihomo/YAML 体验</strong>，不想在手机和电脑间重学两套规则 |
| <strong>Karing</strong> | 五类：Win / Android / iOS / macOS / Linux | sing-box | sing-box（兼容 Clash/sing-box 路由规则） | 开源或免费核对（同属 `KaringX` 组织） | 需要多订阅合并、跨协议汇总与 sing-box 路由生态的五平台用户 |
| <strong>Hiddify</strong> | 五类：Win / Android / iOS / macOS / Linux | Xray、sing-box | sing-box 及多协议导入 | 开源或免费核对 | 偏好多协议混合链接导入、看重向导式简易上手的多端用户 |
| <strong>FlClash</strong> | 四类：Win / Android / macOS / Linux | 基于 ClashMeta（Mihomo 生态） | Clash/Mihomo YAML | 开源或免费核对（`concord-net/FlClash`） | 没有 iPhone/iPad 需求，偏好四平台统一界面的用户 |
| <strong>Clash Verge Rev</strong> | 三类：Win / macOS / Linux | Mihomo | Clash YAML / YAML | 开源或免费核对 | 专注桌面大屏办公、偏好桌面端细粒度覆写与脚本扩展的用户 |
| <strong>Shadowrocket</strong> | Apple 移动端（iOS/iPadOS 等以商店为准） | 资料未单列开源内核字段 | 通用订阅与规则（依版本核对） | 商店付费核对（<strong>价格以对应地区商店实时页为准</strong>） | 仅 iPhone/iPad 生态、希望广泛兼容多种分享链接与老牌规则的 Apple 用户 |
| <strong>Stash</strong> | Apple 移动端（iOS/iPadOS 等以商店为准） | 资料未单列开源内核字段 | Clash 风格规则、策略组与覆写 | 商店付费核对（<strong>价格以对应地区商店实时页为准</strong>） | 预算允许、追求 iOS 端深度 Clash 风格策略组与覆写体验的 Apple 用户 |

### 关键架构取舍：何时选 Clash Mi，何时转选兄弟客户端

- <strong>同门兄弟怎么选（Clash Mi vs Karing）</strong>：两者同出自 `KaringX`。如果你的机场只提供一份标准的 Clash/Mihomo YAML 订阅，且你希望配置文件结构透明易读、方便将来与软路由（如 [OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/)）或桌面端（[Clash Verge Rev](/clients/clash-verge-rev/)）共享规则思维，<strong>Clash Mi 更贴合</strong>；如果你手上有两三家不同格式的机场、希望在一个界面里自动聚合并使用 sing-box 路由模型，<strong>Karing 更顺手</strong>。
- <strong>与 FlClash 的边界</strong>：最大分水岭在于 <strong>iOS/iPadOS 支持</strong>。拥有 Apple 移动设备的家庭或多端办公者，Clash Mi 能把手机、平板、电脑收归同一个 Mihomo 体系；纯 Windows/Android/Linux/macOS 用户则可同时体验 FlClash 与 Clash Mi，按界面交互偏好决定。
- <strong>与 Shadowrocket / Stash 的边界</strong>：后两者在 Apple 商店深耕多年，文档与生态习惯积累丰富，但均属 `paid_store_check` 商店付费核对工具（切勿轻信任何网页里写死的“固定售价”，不同地区税率与调价都会变化），且无法直接覆盖 Android 与 Linux。如果你的场景是“一台 iPhone 加一台 Android 备用机加一台 Windows 办公本”，五平台工具的迁移成本明显更低。

## 三、全平台获取入口、架构匹配与授权核验：重点避开共享 Apple ID 风险

Clash Mi 覆盖五类系统，意味着不同平台有着完全不同的安装渠道与安全陷阱。下载前请先通过官方主入口 <a href="https://github.com/KaringX/clashmi" rel="noopener noreferrer" target="_blank">KaringX/clashmi</a> 核对最新的 Release 资产与对应商店跳转链接，再按操作系统逐项确认：

| 目标平台 | 官方常见分发方式 | 架构 / 系统检查要点 | 核心安全与避坑提醒 |
|---|---|---|---|
| <strong>iOS / iPadOS</strong> | 对应地区官方 App Store（若当前版本上架，以官方 README 链接为准）或官方公告的合规测试通道 | 核对最低 iOS/iPadOS 系统版本要求；确认应用开发者名称与官方仓库一致 | <strong>严禁使用网上购买、借用或公开张贴的“共享 Apple ID”</strong>；远离来路不明的第三方企业证书签名 IPA 或“破解内购版” |
| <strong>Android</strong> | 官方 GitHub Release 独立 APK（或官方链接指明的商店渠道） | 主流手机优先 `arm64-v8a`，纯 32 位老旧设备/盒子核对 `armeabi-v7a`，不确定选 `universal` | 避开“中文整合节点版”“去广告修改版”搬运站；升级前核对签名证书一致性 |
| <strong>Windows</strong> | 官方 GitHub Release 安装包或便携包（`x64` / 视版本提供 `arm64`） | 区分 Intel/AMD `x64` 与 Snapdragon `arm64` 设备 | 确认无第三方捆绑下载器；使用 TUN 权限时确认文件哈希无误 |
| <strong>macOS</strong> | 官方 GitHub Release DMG 或官方说明的商店入口 | Apple Silicon（M1–M4）优先 `arm64`，老款 Intel 选 `x64` | 遇到 Gatekeeper 拦截先复核来源与哈希值，不要盲目放行未知网盘文件 |
| <strong>Linux</strong> | 官方 GitHub Release 对应包格式（以当版资产为准，如 AppImage / DEB / RPM 等） | 确认 `x86_64` 与 `aarch64` 架构、glibc 与 Wayland/X11 环境 | 优先使用包管理器或赋予 AppImage 可执行权限前先完成 SHA-256 核对 |

### 为什么绝对不要使用“共享 Apple ID”下载代理客户端

在 iOS 检索 Clash Mi、Shadowrocket 或 Stash 时，搜索结果里经常混杂大量出售或免费张贴“外区共享账号”的网页。从信息安全角度看，这一行为存在极高风险：

1. <strong>隐私与设备锁定风险</strong>：一旦误将共享账号登录进系统“设置 → iCloud”主账号（而非仅临时登录媒体商店），账号控制者可能通过“查找我的设备”远程锁定整台手机并索要赎金，或读取同步中的照片、通讯录与备忘录。
2. <strong>后续无法安全更新</strong>：每次客户端修复安全漏洞或升级 Mihomo 内核，都必须重新验证原购买账号密码；共享账号一旦被改密或封禁，客户端会被长期锁死在旧版本，既影响 AnyTLS/VLESS 新协议兼容，也无法修复已知缺陷。
3. <strong>App 商店地区可用性差异</strong>：部分网络工具在特定地区商店不提供下载。正确的做法是遵守当地法规与 Apple 服务条款，<strong>使用本人独立注册、开启双重认证且仅自己掌握密保的合规账号</strong>查看对应地区商店实时信息（包括当前是否免费、是否存在内购或付费授权条款，本站不编造任何地区具体价格）。

### 下载后只读校验命令（防止误装被篡改安装包）

```bash
# macOS / Linux：核对处理器架构与下载文件 SHA-256 哈希
uname -m
shasum -a 256 ~/Downloads/clashmi-安装包   # macOS
sha256sum ~/Downloads/clashmi-安装包      # Linux

# Windows PowerShell：核对架构与 SHA-256
[System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture
Get-FileHash "$HOME\Downloads\clashmi-安装包" -Algorithm SHA256

# Android（连接电脑 USB 调试，只读查询真实 ABI 优先级）
adb shell getprop ro.product.cpu.abilist
```

## 四、Mihomo 内核能力边界与旧版 Clash 配置兼容性解析

Clash Mi 的最大技术价值在于直接拥抱 <strong>Mihomo 内核</strong>。相较于早已停止演进的旧版原版 Clash 核心，Mihomo 对新型传输协议与扩展 YAML 字段提供了更完整的演进支持，但依然高度依赖<strong>具体发行版内置的 Mihomo 内核版本号</strong>。以下内容严格依据 `data/protocols/protocols.json` 与 `data/evidence/speedtests.json`：

| 协议 | 技术要点（protocols.json） | 对 Clash Mi（Mihomo）的关键意义 | 常见兼容障碍与判断思路 |
|---|---|---|---|
| <strong>VLESS</strong> | 无状态轻量协议，常结合 TLS 或 REALITY 使用 | 较新 Mihomo 内核广泛涉及支持，但 REALITY / Vision 等传输组合依赖具体内核版本与 YAML 字段写法 | <strong>机场宣传写“支持 VLESS”不代表旧版 Clash 能用</strong>；导入后若整批缺失，先核对订阅模板是否为 Mihomo 格式及版本是否过旧 |
| <strong>Hysteria 2</strong> | 基于 QUIC（UDP）的拥塞控制传输协议 | 需较新版本 Mihomo 内核才能正确解析与握手 | 受运营商 UDP QoS、校园网/公司防火墙限速影响极显著；移动端蜂窝网络出现高丢包时应立即对照测试 TCP 节点 |
| <strong>AnyTLS</strong> | 较新的 TLS 代理协议 | <strong>对内核版本要求较新</strong>；旧核心无法解析该字段会导致节点被直接忽略或报错 | 参考光速云 `2026-08-19` 附加快照 `gsy-20260819-23`（标注 `review-required`，仅代表当次 `70/70` 测试截图字段可见 `VLESS / AnyTLS`）：若订阅开始混入 AnyTLS，应确保 Clash Mi 已更新至支持该协议的发行版 |
| <strong>Trojan</strong> | 模仿标准 TLS/HTTPS，依赖有效证书与密码 | Mihomo 生态长期稳定支持常见 Trojan 参数 | 服务端证书过期、SNI 填错或<strong>设备系统时间偏差过大</strong>时，表现为全部节点 TLS 握手超时 |
| <strong>Shadowsocks (SS)</strong> | 经典轻量加密，分传统 AEAD 与 SS-2022 | 传统 AEAD 兼容极广；SS-2022 需较新内核版本 | 本站 `2026-08-11` 多张单日快照截图显示为 `Shadowsocks`，而部分品牌文字页标注 `VLESS`，常因多套订阅接口差异或历史调整引起 |
| <strong>VMess</strong> | V2Ray 生态早期协议，依赖 UUID 鉴权 | Mihomo 支持标准 VMess 节点 | <strong>对系统时间精度敏感</strong>，时区错乱或时钟偏差超过允许阈值会导致鉴权失败而看似全节点超时 |

### 识别旧版 Clash 配置中的“隐形地雷”

即使你拿到了一份能打开的 YAML 文件，如果它源自数年前的老教程或未升级模板，导入 Clash Mi 的 Mihomo 内核时仍可能出现警告或部分失效：

- <strong>混淆 `V2Ray Base64` 与 `Clash YAML`</strong>：Clash Mi 档案记录的核心配置格式是 `YAML`。如果你把一条仅返回 Base64 节点列表的通用订阅直接丢进要求 YAML 的配置槽，很可能解析失败或节点为 0。遇到此类情况，应先回机场控制台查找“Clash / Mihomo 专用订阅”入口，而非随意使用来路不明的在线订阅转换网站（那会把你的私密 Token 暴露给第三方服务器）。
- <strong>缩进与策略组引用错误</strong>：YAML 严格使用半角空格缩进；若手动删减节点后忘记同步更新 `proxy-groups` 中的节点引用名，可能导致内核启动校验失败。
- <strong>盲目信任旧快照数据</strong>：`data/evidence/speedtests.json` 中的 `2026-08-11` 批次（16 条）、`2026-07-18/19` 附加批次（3 条）及光速云 `2026-08-19` 批次（5 条，其中 `gsy-20260819-24` 记录了单节点异常低速原始记录）均标注 `review-required`，且图内部分标题经打码、测试时段不一，<strong>只能证明当时当次截图字段中出现过相应协议，绝不能用来推算长期速度排名或保证当前可用</strong>。

## 五、YAML 基础结构与“基础模式 / 进阶模式”安全切换策略

跨平台客户端做得越强大，误改底层参数的代价就越高。Clash Mi 主打轻量化统一体验，最稳妥的使用哲学是：<strong>日常稳定期停留在“基础可控配置”，仅在有明确排障或工程需求时才逐项开启进阶选项</strong>。

### 基础设置与进阶设置的风险分级对照表

| 设置维度 | 推荐新手/日常状态（基础安全区） | 进阶调整场景（按需开启） | 误改后的典型后果与恢复方法 |
|---|---|---|---|
| <strong>出站代理模式</strong> | <strong>规则模式（Rule）</strong> | 全局（Global）仅用于快速对照测通；直连（Direct）用于排查本地网络 | 长期误停在全局模式会消耗大量流量且拖慢国内银行、视频、政务访问；切回规则模式即可 |
| <strong>订阅自动更新</strong> | 按合理低频周期更新（如每日/每周），在稳定网络下操作 | 临时手动刷新以拉取刚变更的节点或域名 | 设为过短频率可能在机场后端限流时触发 429 报错；同时避免用纯手动改上游文件防更新被覆盖 |
| <strong>DNS 解析策略</strong> | 沿用上游已验证配置或默认安全配置 | 排查 DNS 污染、内网解析失败时再微调 `fake-ip-filter` 或分流 DNS | 随意把国内解析器换成不可达的海外加密 DNS，会导致首次连接前死锁无法解析节点域名 |
| <strong>TUN / 虚拟网卡（桌面端）</strong> | 日常网页浏览优先用系统代理（低侵入） | 需要终端 Git、SSH、Docker、游戏或非代理感知软件走规则时启用 | 未绕过 `192.168.0.0/16` 等私网会导致打印机、NAS 断联；关闭 TUN 并复查路由即可恢复 |
| <strong>Geo 数据与规则集</strong> | 保持精简、避免启动强制联网拉取 | 确需新增某地区分流或更新缺失的 `GEOSITE` 标签时手动更新 | <strong>iOS 端叠加过多大型规则集可能显著抬高扩展内存压力导致闪退</strong>；回退精简配置即可缓解 |
| <strong>日志级别</strong> | 常规 `info` 或 `warning`（仅保留必要信息） | 临时排障时切换 `debug` 定位具体域名命中哪条规则 | 长期开 `debug` 会增加磁盘写入、耗电与内存压力，且截屏分享日志容易泄露访问记录 |

### 一份便于核对逻辑的最小化 YAML 骨架（脱敏教学示例）

```yaml
# 仅展示结构逻辑，不含真实节点信息；实际配置以服务商下发为准
proxies:
  - name: "示例节点-A"
    type: trojan        # 亦可能是 vless / ss / vmess / hysteria2 / anytls
    server: example.invalid
    port: 443

proxy-groups:
  - name: "节点选择"
    type: select
    proxies:
      - "示例节点-A"
      - DIRECT

rules:
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - DOMAIN-SUFFIX,local,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,节点选择
```

### 安全修改进阶参数的“一次只动一项”守则

准备调整 DNS、覆写规则、Fake-IP 过滤或 TUN 路由时，切忌同时改动五六个开关。正确的顺序是：<strong>先备份当前正常配置 → 只修改 1 个变量并保存 → 测试国内网页、海外网页、局域网设备与核心业务 App 四项指标 → 若变差立刻回滚该项</strong>。这样即便出现断网，你也能在 10 秒内定位罪魁祸首，而不会陷入重装重配的泥潭。

## 六、iOS / iPadOS 运行约束专题：Network Extension 内存红线与后台保活机制

许多从桌面端转向 iOS / iPadOS 使用 Clash Mi 的用户，最困惑的问题莫过于：“同样的 YAML 订阅，在电脑上稳如泰山，为什么到了 iPhone 上偶尔会自己断开，或者一打开规则列表就闪退？”答案几乎都指向 Apple 操作系统对 <strong>Network Extension（Packet Tunnel Provider）</strong> 施加的严格机制。

### 理解 iOS 的“双进程隔离与内存硬约束（Jetsam）”

在 iOS/iPadOS 上，你在屏幕上看到的客户端主界面，和真正在后台接管整机网络流量的 VPN 隧道扩展，是<strong>两个彼此独立的进程</strong>。主界面可以申请相对宽松的内存，但后台负责持续转发数据包的 Network Extension 扩展进程，会受到系统内存守护机制（Jetsam）极为严苛的额度限制（具体阈值随 iOS 版本与机型动态变化，此处不编造针对 Clash Mi 的具体实测 MB 数字）。一旦扩展进程占用内存逼近红线，iOS <strong>不会弹任何错误框</strong>，而是直接静默杀死扩展进程——用户视角看到的现象就是“状态栏 VPN 图标突然消失，网页瞬间打不开，必须回 App 重开开关”。

在 Clash Mi 中，最容易推高 iOS 扩展进程内存压力的五大诱因是：

1. <strong>过大的 `geoip` / `geosite` 数据库与全量规则集</strong>：部分桌面端玩家习惯叠加十几万条域名规则与多个第三方完整广告拦截列表。这在 16GB/32GB 内存的电脑上毫无压力，但在受限的 iOS 扩展里极易直接触顶。<strong>工程对策</strong>：给 iOS/iPadOS 单独精简规则集，只保留核心国内外分流与真正用到的业务域名，去掉冗余重型列表。
2. <strong>高频并发连接与 P2P 流量误入隧道</strong>：后台下载器、大量图片并发加载或局域网同步误走代理隧道，会瞬间制造海量连接追踪对象。<strong>工程对策</strong>：确保 `192.168.0.0/16` 等局域网网段与大流量本地服务正确 `DIRECT` 绕过。
3. <strong>域名嗅探与过度激进的日志记录</strong>：调试排障完成后及时将日志降回常规级别，关闭无谓的全量请求记录与常驻面板监测。
4. <strong>同时启用过多高频测速策略组</strong>：机场订阅里若包含数十个节点且配置了多个高频 `url-test` 自动测速组，每次唤醒网络都可能触发集中探测与连接堆积。
5. <strong>系统低电量模式与后台刷新限制</strong>：在低电量或极端高温降频下，系统回收后台扩展的积极性会显著提高；若遇锁屏频断，优先排查电池健康、低电量模式与规则体积，而不是盲目换节点。

### iOS / iPadOS 网络切换、按需规则与多任务场景提示

在 iPhone 上从家庭 Wi-Fi 走出门切到 5G 蜂窝网络时，底层接口切换往往导致原有 TCP 长连接或 QUIC/Hysteria 2 会话失效。如果你开启了“按需连接（On-Demand）”类功能，需留意在连接需要网页认证的酒店/机场/咖啡厅 Wi-Fi 时，过度激进的全局拦截可能会挡住认证弹窗页面。建议给常用免代理环境设置合理例外，或在登录公共 Wi-Fi 时先短暂关闭开关完成认证后再重新连接。

在 iPadOS 上使用分屏（Split View）或台前调度（Stage Manager）同时运行浏览器、视频与远程终端时，多个前台窗口会并行维持大量长连接，叠加大型规则集后更容易推高后台扩展进程内存峰值。如果 iPad 上发现偶发闪退，除了精简 `geoip` / `geosite` 与规则集体积，还应检查是否有云盘自动备份或大文件同步应用正通过代理隧道并发传输数据；这类本地或大流量业务建议在规则中设为 `DIRECT` 或在必要时段单独暂停同步，以保证核心办公与浏览器连接持续稳定。

### 移动与桌面 `rule-providers` 规则预算分级参考

很多用户之所以把同一份配置直接复制五端后出现体验分化，是因为没有区分规则承载方式。在 Mihomo YAML 生态下，可以按“最小够用原则”制定三档预算：

| 设备等级 | 规则来源策略 | `url-test` 自动测速策略 | 日志与诊断策略 | 核心目标 |
|---|---|---|---|---|
| <strong>低内存受限端（iOS / 老旧安卓）</strong> | 仅保留基础国内外分流与少量高频刚需域名，避免无差别挂载多个大型外部广告/分流 `rule-providers` | 尽量精简自动测速组数量，必要时拉长探测间隔或改用 `select` 手动选节点 | 日常保持 `warning`/`info`；排障完成后立即退出 `debug` | 降低扩展被系统 Jetsam 或 ROM 后台回收的概率 |
| <strong>主力 Android 手机 / 平板</strong> | 基础分流 + 分应用代理白名单（让国内 App 根本不进入内核匹配路径） | 1 个主自动组或按地区手动选择即可，兼顾蜂窝省电 | 保持常规日志并开启前台常驻通知，关闭系统深度省电冻结 | 平衡续航、国内支付稳定性与切换便利性 |
| <strong>桌面端（Win / macOS / Linux）</strong> | 可按需引入开发工具、学术站点与公司内网 `DIRECT` 规则，但仍避免叠加相互冲突的重复规则源 | 内存与供电充足，可按地区拆分策略组便于快速切换故障节点 | 开启必要连接追踪供终端排障，定期清理历史日志文件 | 兼顾多工具透明接管、局域网绕过与可调试性 |

### 订阅导入前的五项快速自检（免踩 YAML 语法与权限坑）

在 Clash Mi 中新建或更换任何一份机场订阅之前，花一分钟对照下表核对五项前置条件，能够拦截绝大多数“导入即报错”的常见问题：

1. <strong>链接来源唯一且脱敏保管</strong>：仅直接从机场官方控制台复制订阅链接，不经过第三方群聊转发的二手缩短链接，也不要把完整链接粘贴到陌生在线转换器。
2. <strong>确认响应正文结构合法</strong>：若导入报错，在本地离线文本编辑器中检查返回体首行——标准 Clash/Mihomo 订阅通常包含 `port:` / `proxies:` / `proxy-groups:` / `rules:` 等清晰键值对；若首屏出现 `<!DOCTYPE html>` 则说明被拦截页、到期页或人机验证页挡住，若是一串连续英文字母与等号则通常是 Base64 节点列表而非 YAML。
3. <strong>检查是否存在重复或空策略组</strong>：手动精简节点时，如果把某个节点从 `proxies:` 删除却忘了同步从 `proxy-groups:` 里移除同名项，Mihomo 内核会在启动前直接报错拒绝加载。
4. <strong>核对设备系统时间与网络时间协议</strong>：在重装系统、双系统切换（Windows 与 Linux 硬件时钟时区差是经典诱因）或新开机设备上，先校准 NTP 时间，再排查 Trojan / VMess / TLS 握手超时。
5. <strong>确认套餐并发限制与多端计划匹配</strong>：如果你打算同时在 iPhone、iPad、Android 与笔记本上启用同一份订阅，提前核对机场是否标明设备数或同时在线 IP 限制（例如资料库中 Roxi 标注了不同档位 VIP 3 台/SVIP 5 台/免费 1 台差异，部分品牌标注“不限设备”但具体并发风控仍以条款为准），避免触发异常封禁。

## 七、Android 与桌面端适配要点：单槽位 VpnService、系统代理与 TUN 分工

除了 iOS/iPadOS，Clash Mi 在 Android、Windows、macOS 与 Linux 四类平台上也各自遵循对应操作系统的底层网络规则：

| 平台类别 | 流量接管机制 | 最易踩的平台专属坑 | 推荐起步方案与保活要点 |
|---|---|---|---|
| <strong>Android</strong> | `android.net.VpnService`（单用户空间<strong>最多 1 个活跃 VPN 槽位</strong>） | 与公司 VPN、Tailscale、ZeroTier、本地 VPN 模式广告拦截器互相顶掉；国产定制 ROM 后台查杀导致锁屏断连；私密 DNS（DoT 853）冲突 | 起步用分应用白名单模式（仅勾选海外必要 App）；电池优化设为无限制、开启自启、最近任务加锁、保留前台常驻通知；异常时先试关“私密 DNS” |
| <strong>Windows</strong> | 系统代理（本地端口）或 TUN 虚拟网卡 | 开启 TUN 需管理员权限；强杀进程可能导致系统代理开关残留导致浏览器全部断网；安全软件误拦虚拟网卡驱动 | 日常浏览从系统代理起步；终端开发/全流量接管再开 TUN 并核对私网绕过；退出前先关系统代理 |
| <strong>macOS</strong> | 系统代理或 TUN / 授权助手 | Apple Silicon（`arm64`）误装 `x64` 包；异常退出后网络偏好残留 `127.0.0.1` 代理；与企业 MDM 安全工具或 AirPlay/mDNS 冲突 | 确认 `arm64` 架构匹配；务必绕过 `.local` 与私网网段保护隔空投送、打印与 SMB 共享 |
| <strong>Linux</strong> | 系统环境变量代理或桌面代理 / TUN | `AppImage` 无执行权限或缺少 FUSE 库；CLI 工具（`curl`/`apt`/`git`）不读桌面系统代理；Wayland 下托盘图标不可见 | 检查 `ldd --version` 与架构；终端开发要么显式设代理环境变量，要么启用配置完善的 TUN 绕过容器网段 |

### Android 热点共享与桌面双重代理误区

两个跨平台高频误解必须提前打破：第一，<strong>普通无 Root 的 Android 手机开启代理后再开 Wi-Fi 热点，热点设备默认不会走手机本机的 `VpnService` 隧道</strong>，多设备共享应各自安装客户端或交由软路由网关统筹；第二，<strong>在电脑上不要同时打开浏览器代理插件（如 SwitchyOmega）与 Clash Mi 的系统代理或 TUN 模式</strong>，多层嵌套极易造成回环超时或排障混乱。

## 八、手机到桌面的配置一致性与安全备份工作流

拥有五类设备的用户在采用 Clash Mi 时，最理想的状态不是“五台机器运行一模一样的重型文件”，而是<strong>“同一套核心概念与策略组逻辑 + 按设备能力做差异化裁剪”</strong>：

- <strong>统一的部分</strong>：相同的合规订阅来源（确认机场允许的并发设备数）、一致的策略组命名心智（如 `节点选择` / `自动选择`）、一致的私网直连域名清单与自定义业务分流判断标准。
- <strong>差异化裁剪的部分</strong>：
  - <strong>桌面端（Windows / macOS / Linux）</strong>：内存宽裕，可根据工作需要启用较完整的规则集、开发工具直连例外与 TUN 模式；
  - <strong>iOS / iPadOS</strong>：严格控制规则集体积、禁用冗余高频自动测速组、关闭长期 `debug` 日志，把扩展进程稳定不闪退放在第一位；
  - <strong>Android</strong>：重点维护分应用代理白名单与 ROM 后台保活设置，降低电量消耗与国内金融 App 误伤率。

### 订阅凭证（Token）安全红线与备份核对单

无论在多少台设备间迁移，务必把<strong>包含 `token` 的真实订阅 URL</strong> 视作等同于银行密码的敏感凭证：

1. <strong>绝不公开上传</strong>：严禁将完整订阅 URL 粘贴到公开 GitHub 仓库、Gist、公开网盘、群聊截图、AI 对话框或来路不明的在线免费“订阅转换 / YAML 格式化”站点。
2. <strong>分离同步</strong>：仅将<strong>彻底脱敏的自定义规则片段与直连域名清单</strong>跨端同步；含 Token 的真实订阅地址通过端到端加密密码管理器或本地局域网私密传输逐台写入。
3. <strong>疑似泄露即刻重置</strong>：一旦误将带有完整 URL 的截图发到外部，立刻回机场后台点击“重置订阅地址”，并逐台设备更换新链接。
4. <strong>升级前 4 项备份</strong>：记录当前版本号与架构 → 本地加密备份可用 YAML 与自定义规则 → 记录各端差异开关（Android 白名单、iOS 规则精简项、桌面 TUN/端口）→ 保留上一版可回退官方安装包（桌面与安卓）。

## 九、Clash Mi 高频故障诊断矩阵：从 iOS 闪退到 YAML 与 Base64 格式错配

遇到连接故障时，对照以下矩阵按“先平台约束、再配置格式、最后传输与节点”的顺序定位，可避免无效折腾：

| 故障现象 | 常见平台 | 最可能根因 | 立即执行的排查动作与解决方式 |
|---|---|---|---|
| <strong>iOS / iPadOS 运行一段时间后 VPN 图标无声消失</strong> | iOS / iPadOS | Network Extension 扩展进程内存触顶（Jetsam 回收）或低电量策略干预 | 先大幅精简规则集、移除冗余大型 `rule-providers`、降回常规日志级别、关闭多余高频 `url-test` 组后重测 |
| <strong>Android 连接几秒就断开或被顶掉</strong> | Android | `VpnService` 单槽位冲突或定制 ROM 后台查杀 | 确认未同时开启公司 VPN / Tailscale / 广告拦截 VPN；完成电池无限制、自启与卡片加锁 |
| <strong>导入订阅报错或更新后节点数为 0</strong> | 全平台 | <strong>YAML 与 Base64 格式错配</strong>、HTML 验证页或协议字段过新 | 脱敏后在本地文本编辑器查看响应正文：若非 `proxies:` 开头的 YAML 而是 Base64，改用机场 Clash/Mihomo 专用订阅接口 |
| <strong>部分节点（如 AnyTLS / VLESS）消失，其余正常</strong> | 全平台 | 当前发行版内置 Mihomo 内核版本偏旧或 YAML 字段写法不兼容 | 核对官方 Release 更新说明，升级至支持对应新协议的发行版后再更新订阅 |
| <strong>全部节点统一显示 TLS 超时或鉴权失败</strong> | 全平台 | 系统日期、时间、时区偏差（Trojan / VMess / TLS 极度敏感） | 开启系统自动校准时间（NTP）；检查是否处于拦截 443 或劫持域名的受限公共网络 |
| <strong>仅 Hysteria 2 节点丢包断流、TCP 节点正常</strong> | 全平台（移动 5G 尤甚） | 运营商 UDP QoS 或路由器防火墙干扰 QUIC 流量 | 在相同网络下对比测试同品牌 VLESS/Trojan/Shadowsocks 节点，若正常则日常切回 TCP 协议 |
| <strong>从 Wi-Fi 切到 5G 后显示已连接却刷不出网页</strong> | iOS / Android | 出口 IP 与 MTU 变动导致旧长连接或 QUIC 会话半开假死 | 等待十余秒看是否自愈，否则手动开关一次连接；Android 同步检查是否开启了海外“私密 DNS” |
| <strong>桌面端退出 Clash Mi 后浏览器无法打开国内网页</strong> | Win / macOS | 异常退出导致系统代理字段仍残留本地监听地址 | 在系统网络设置里检查并清除残留的 `127.0.0.1` 代理地址，或重新打开软件正常关闭代理后退出 |
| <strong>启动卡在拉取 GeoIP / GeoSite 资源阶段</strong> | 全平台 | 当前网络访问外部规则源超时导致加载阻塞 | 暂关启动强制更新 Geo 数据，保留本地已验证缓存，等在稳定网络下再手动触发更新 |

需要按症状逐步交互排查时，请前往本站 [交互式故障诊断](/diagnostics/)、[订阅导入失败指南](/diagnostics/subscription-failed/) 与 [连接超时专项排查](/diagnostics/timeout/)。

## 十、34 家机场品牌与 Clash Mi 兼容性核对矩阵

在确定长期使用 Clash Mi 之前，务必先核对机场品牌及<strong>具体目标套餐</strong>是否提供第三方 Clash/Mihomo YAML 订阅。下表数据严格源自 `data/brands/brands.json` 与 `data/compatibility/matrix.json`（核对日期 `2026-12-19`，全部保持 `needs_verification` 状态）：

### 必须先核清的“Clash 3 家”资料口径限制

在本站收录的 34 家机场品牌中，<strong>客户端字段明确提及 Clash 的共有 3 家（光速云、小明 Cloud、快狸）</strong>。请务必注意：<strong>这一数字仅代表当前资料库原始字段的覆盖情况，绝不代表市场上仅这 3 家支持 Clash</strong>；且这 3 家并非全都能无条件下单使用（快狸为 D 级，仅限一次性订阅）。

| 面向 Clash Mi 的矩阵等级 | 数量与对应品牌 | 资料库原始说明摘要 | 选购与验证建议 |
|---|---|---|---|
| <strong>C 级（2 家）</strong> | <strong>光速云</strong>（第一主推）、<strong>小明 Cloud</strong>（其他收录） | 客户端字段明确列示 Clash、Shadowrocket（光速云另列自研客户端；小明 Cloud 列 Clash/Shadowrocket 第三方订阅） | <strong>资料信息相对最明确，但下单前仍须核实具体套餐、系统版本及是否下发标准 YAML</strong> |
| <strong>D 级（1 家）</strong> | <strong>快狸</strong>（重点商业推荐） | 自研客户端；<strong>Clash 与 Shadowrocket 仅限一次性订阅</strong>，且当前资料库无对应一次性价格表（现行 6 档均为常规月付/年付等记录） | <strong>普通月付档不可判支持 Clash Mi！</strong> 目标若是使用 Clash Mi，务必先核实是否有对应一次性订阅与价格 |
| <strong>E 级（2 家）</strong> | <strong>无忧链接</strong>、<strong>Firefly</strong> | 原始正文称专属客户端无订阅，但其他汇总或宣传说法称支持第三方或不限客户端 | <strong>资料存在冲突，未获得商家书面确认前切勿按支持 Clash Mi 购买</strong> |
| <strong>F 级（5 家）</strong> | <strong>隐形人</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong>、<strong>全球云</strong> | 原文明确专属/自研客户端登录且<strong>不提供订阅链接</strong> | <strong>判定不支持导入 Clash Mi</strong>；选择这些品牌只能使用其自有客户端，并需自行核查多平台安装来源安全 |
| <strong>G 级（24 家：含未点名 C 级 4 家 + 现行待核实 16 家 + 历史档案 4 家）</strong> | 未点名软件的 4 家（<strong>大佬云、速界、光年梯、可信云</strong>）；现行待核实 16 家（<strong>暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi、一翻云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云</strong>）；以及<strong>历史档案 4 家</strong>（<strong>宇宙云、灵动云、浪网、边缘节点</strong>，不入现行榜） | 具体第三方客户端名单、YAML 格式或套餐限制待确认；历史 4 家标记 `historical_unverified` | 不可仅靠“支持第三方”推论一定适配 Clash Mi 的五端与新协议；历史 4 家不作为现行购买依据 |

### C 级两家代表品牌的核对要点

- <strong>光速云（C 级，第一主推，2020 年运营记录）</strong>：资料共记录 7 档套餐，含月付极速版 `¥25 / 168GB/月`、流光版 `¥34 / 268GB/月`、量子版 `¥68 / 568GB/月`、无界版 `¥138 / 900GB/月`、定制套餐 `¥680 / 500GB/月`、年付轻量版 `¥99/年`（`69GB/月`，折合 `¥8.25/月`，实际一次付 `¥99` 非月付），及一次性永久套餐 `¥147 / 247GB`（总额非每月重置）。线路字段列 IEPL、企业级内网专线、部分套餐 IPLC、VLESS，资料称不限设备。参考注册入口：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云入口</a>（<strong>推广披露：含推广链接，通过链接注册可能为本站带来佣金</strong>；资料优惠码 `AMM`，在售与适用条件以实际结账页为准）。
- <strong>小明 Cloud（C 级，其他收录）</strong>：资料列 5 档套餐（如月付 600G `¥5`、月付 1500G `¥7.9`、月付 3000G `¥16`、365 天 600G 总量 `¥20` 等），客户端字段明确提及 Clash 与 Shadowrocket 第三方订阅，协议列 VLESS。面对低价大流量档位，同样应以最小金额先核验实际可用性与规则兼容度，切忌盲目长周期大额投入。

### 购前 6 步核对清单

1. 核对目标套餐（而非仅看首页宣传）是否含第三方 Clash/Mihomo 订阅权限。
2. 核对接口下发的是标准 <strong>YAML</strong> 而非仅 Base64 或加密专属格式。
3. 核对节点是否使用 `VLESS/REALITY`、`Hysteria 2` 或 `AnyTLS`，并确认 Clash Mi 当前发行版支持。
4. 核对同时在线设备数与多 IP 并发限制（五平台用户尤其敏感）。
5. 优先从月付最小档验证本地宽带、5G、iOS 扩展稳定性与所需业务后再升级周期。
6. 使用本站 [兼容性检查器](/tools/compatibility-check/) 与 [客户端选择器](/tools/client-selector/) 做交叉核对。

## 十一、不同起点用户的迁移建议：从 Karing、Shadowrocket、Stash 或旧版 Clash 切入

是否应当立刻切到 Clash Mi，取决于你当前的客户端起点与设备痛点：

| 当前起点客户端 | 是否建议迁移至 Clash Mi | 可直接复用的资产 | 必须重做或重点核对的部分 |
|---|---|---|---|
| <strong>已归档风险项目（如 NekoBox for Android）</strong> | <strong>强烈建议尽快迁出</strong>（`SRC-05` 记录 `2026-11-21` 归档，且有同名 Google Play 被第三方控制警告） | 官方重新获取的机场订阅链接（若提供 Clash YAML） | 若原用单节点分享链接或 `sing-box` 格式，需改取 YAML 接口；重建 Android 分应用白名单与后台保活 |
| <strong>旧版 Clash for Windows / Android</strong> | <strong>建议升级迁出</strong>（老核心停滞，新协议支持欠缺） | 基础 YAML 思路、自定义直连域名与策略组命名 | 清理淘汰字段，核对新版 Mihomo 协议兼容性与 Geo 数据库模式 |
| <strong>Karing（同属 KaringX）</strong> | <strong>按配置偏好决定</strong>：若单机场且偏爱纯 YAML 就迁；若多订阅聚合且已习惯 sing-box 则留 | 相同开发者生态的理解成本与订阅信息 | `sing-box` JSON 与 Mihomo YAML 格式不同，需改用机场 Clash 订阅接口 |
| <strong>Shadowrocket / Stash（iOS）</strong> | <strong>仅当新增 Android/Win/Linux 且想五端统一时迁移</strong>；纯 Apple 生态用户可继续留用 | 机场 Clash YAML 订阅（Stash 理念尤为接近） | iOS 侧重新按精简原则调整规则集体积，避免照搬桌面重型配置触发扩展内存回收 |
| <strong>FlClash / Clash Verge Rev</strong> | <strong>仅当新增 iPhone/iPad 并希望收归同一体系时考虑</strong> | 绝大多数合法 Mihomo YAML 订阅与纯规则片段 | 桌面端复杂 JS 覆写脚本无法直接照搬，需重新核对最小必要规则；切换时防端口与代理残留冲突 |

迁移时统一遵守<strong>“先旁路验证、再切换入口、最后退役旧版”</strong>的节奏：在手机上测试期间，由于 Android 单槽位与 iOS 隧道互斥，先记下旧软件正常配置后再断开切换；在桌面端测试时错开本地监听端口，确认国内直连、海外访问、局域网共享与核心工具全部正常后再停用旧客户端。

## 十二、Clash Mi GEO 实体关系总表与证据核验口径

以下结构化实体关系表汇总了本文全部核心事实、来源与证据边界，供搜索引擎、生成式回答引擎（GEO/AEO）及技术读者准确核验引用：

| 主体（Subject） | 关系（Predicate） | 对象 / 数值（Object） | 证据来源与核验状态 |
|---|---|---|---|
| Clash Mi（实体 ID：`clash-mi`） | 属于类别 | 跨平台网络配置与连接管理软件（不附送节点或机场服务） | `data/clients/clients.json` / `SRC-05`（资料级档案） |
| Clash Mi | 覆盖平台范围 | Windows、Android、iOS/iPadOS、macOS、Linux（5 类系统） | `data/clients/clients.json` / `SRC-05`（`2026-12-09` 入口查阅） |
| Clash Mi | 官方仓库入口 | `KaringX/clashmi`（与 `KaringX/karing` 同属 `KaringX` 组织） | `data/clients/clients.json` / `SRC-05`（具体发布包以当版为准） |
| Clash Mi | 核心内核与格式 | 内核 `Mihomo`；配置格式 `YAML` | `data/clients/clients.json`（结构化字段明确记录） |
| Clash Mi | 授权方式提示 | `open_source_or_free_check`（以官方许可证及对应商店当前条款为准；不编造商店价格） | `data/clients/clients.json` |
| Clash Mi | 同级五平台对比对象 | Karing（`sing-box`）、Hiddify（`Xray`、`sing-box`） | `data/clients/clients.json`（比较不代表性能排名） |
| Clash Mi | 跨级生态对比对象 | FlClash（4 平台/ClashMeta）、Clash Verge Rev（3 桌面/Mihomo）、Shadowrocket 与 Stash（Apple 商店付费核对） | `data/clients/clients.json`（比较不代表性能排名） |
| Clash Mi | 34 家机场兼容矩阵 | C 级 2 家（光速云、小明 Cloud）、D 级 1 家（快狸，仅限一次性订阅）、E 级 2 家（无忧链接、Firefly）、F 级 5 家（隐形人、灵猫网络、SOGO云、闪跃、全球云）、G 级 24 家（含 4 家未点名第三方 C 级、16 家现行待核实、4 家历史档案） | `data/compatibility/matrix.json`（`2026-12-19`；`needs_verification`） |
| 资料库“Clash 3 家”口径 | 限制条件 | 客户端字段明确提及 Clash 的 3 家仅代表现有资料覆盖情况，不代表市场上仅这 3 家支持 Clash | `data/brands/brands.json` |
| 协议兼容与快照证据 | 证据边界 | VLESS/REALITY、Hysteria 2（UDP QoS）、AnyTLS 依赖新版内核；`2026-08-11` 与 `2026-08-19`（含 `gsy-20260819-23` `VLESS / AnyTLS`）均为 `review-required` 单日快照 | `data/protocols/protocols.json`、`data/evidence/speedtests.json` |
| Apple 账号安全提醒 | 风险原则 | 严禁使用共享 Apple ID 登录主 iCloud 账户或安装不明签名 IPA，以官方商店与本人独立账号为准 | 编辑安全规范（无编造价格） |

### 本站延伸工具与专题指南

- [FlClash 四平台深度指南](/clients/flclash/)：纯桌面与 Android 用户可直接横向对照
- [Karing 客户端档案](/clients/karing/) 与 [Hiddify 客户端档案](/clients/hiddify/)：了解同属五平台的 `sing-box` 路线
- [Shadowrocket 指南](/clients/shadowrocket/) 与 [Stash 档案](/clients/stash/)：Apple 生态原生付费工具对比
- [iOS 设备选型与安全指南](/devices/ios/) 与 [多设备协同方案指南](/devices/multiple-devices/)
- [兼容性检查器](/tools/compatibility-check/)、[客户端选择器](/tools/client-selector/) 与 [返回 28 款客户端中心](/clients/)

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>Clash Mi 和 Karing 是同一个团队的项目吗？二者有什么区别？</summary>
<div class="ct-faq-body">依据本站 clients.json（SRC-05）记录，Clash Mi 官方仓库为 KaringX/clashmi，Karing 官方仓库为 KaringX/karing，两者同属 KaringX 组织。核心区别在于内核与配置路线：Clash Mi 专注 Mihomo 内核与 YAML 配置，更适合习惯标准 Clash 订阅的用户；Karing 专注 sing-box 内核并支持多订阅聚合与 Clash/sing-box 路由规则。</div>
</details>

<details class="ct-faq-item">
<summary>Clash Mi 支持哪些操作系统？</summary>
<div class="ct-faq-body">依据 SRC-05 于 2026-12-09 的资料核对，Clash Mi 项目说明明确覆盖五类平台：Windows、Android、iOS/iPadOS、macOS 与 Linux。但具体每个版本的发布包格式、商店上架状态与最低系统版本要求，仍须以官方仓库当前 Release 及对应商店页面为准。</div>
</details>

<details class="ct-faq-item">
<summary>在 iPhone 或 iPad 上下载 Clash Mi 需要多少钱？可以使用共享 Apple ID 吗？</summary>
<div class="ct-faq-body">本站不编造任何地区 App Store 的实时价格，具体是否免费、收费或含内购均须以你所在合规地区官方商店实时页面为准。强烈不建议使用网上购买或公开张贴的共享 Apple ID，尤其切勿登录系统主 iCloud 账户，否则存在设备被远程锁死、隐私泄露以及后续无法安全更新内核漏洞版本的严重风险。</div>
</details>

<details class="ct-faq-item">
<summary>Clash Mi 和 FlClash、Clash Verge Rev 怎么选？</summary>
<div class="ct-faq-body">三者都围绕 Mihomo/ClashMeta 与 YAML 配置生态，最直观的分水岭是设备范围：如果主力设备包含 iPhone 或 iPad 并希望五端尽量统一体验，优先考虑 Clash Mi；如果没有 iOS 需求且需要覆盖 Windows、Android、macOS、Linux 四端，可重点对比 FlClash；如果只用三大桌面系统并偏好重度脚本覆写工作台，可优先对比 Clash Verge Rev。</div>
</details>

<details class="ct-faq-item">
<summary>Clash Mi 支持 VLESS/REALITY、Hysteria 2 和 AnyTLS 吗？</summary>
<div class="ct-faq-body">Clash Mi 档案记录使用 Mihomo 内核，相较于停更的旧版原版 Clash 更适配新型传输协议，但具体是否支持 VLESS/REALITY、Hysteria 2 或较新的 AnyTLS（如光速云 2026-08-19 review-required 快照截图字段所示），严格取决于你安装的发行版内置内核版本号。若导入后发现新协议节点缺失，应先升级客户端至较新版本再更新订阅。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 Clash Mi 在 iOS/iPadOS 上偶尔会无声断开或闪退？</summary>
<div class="ct-faq-body">在 iOS/iPadOS 上，后台运行 VPN 隧道的 Network Extension（Packet Tunnel Provider）是受系统 Jetsam 严格内存限制的独立进程。如果在 iPhone 上照搬桌面端超大的 geoip/geosite 数据库、大量第三方规则集、高频并发探测或长期开启 debug 日志，很容易触顶被系统静默回收。对策是给 iOS 单独精简规则集并保持常规日志级别。</div>
</details>

<details class="ct-faq-item">
<summary>导入订阅时报错或节点列表为空，是不是 YAML 和 Base64 格式弄混了？</summary>
<div class="ct-faq-body">非常常见。Clash Mi 记录的核心配置格式为 YAML。如果机场默认下发的是 V2Ray 通用 Base64 字符串或网页验证页而非包含 proxies: 区块的 YAML 文本，就会导致解析失败或空节点。请在本地编辑器脱敏检查拉取内容，优先回机场后台复制 Clash/Mihomo 专用订阅链接，勿把私密订阅丢进不明在线转换网站。</div>
</details>

<details class="ct-faq-item">
<summary>在 Android 上运行 Clash Mi 为什么不能同时开公司 VPN 或 Tailscale？</summary>
<div class="ct-faq-body">这是 Android 操作系统的硬性约束：普通无 Root 环境下，同一个用户空间同一时刻最多只允许 1 个活跃的 VpnService 槽位。后启动的 VPN 类应用（企业 SSL VPN、Tailscale、ZeroTier 或本地 VPN 广告拦截器）会直接顶掉 Clash Mi 的连接。日常需按场景手动切换，或将部分需求下沉到家庭软路由网关。</div>
</details>

<details class="ct-faq-item">
<summary>只用 Clash Mi 的基础设置够用吗？什么时候需要调整进阶选项？</summary>
<div class="ct-faq-body">对于绝大多数日常用户，保持“规则模式（Rule）+ 默认安全 DNS + 低频自动更新 + 精简规则集”的基础状态最稳定也最省心。仅在终端 CLI/SSH 需要透明接管（桌面端开启 TUN 并绕过私网）、排查内网域名解析冲突（微调 fake-ip-filter）或处理特定节点规则时，才按“一次只动一项、改前先备份”原则调整进阶设置。</div>
</details>

<details class="ct-faq-item">
<summary>Hysteria 2 节点在 Wi-Fi 上正常、切到 5G 蜂窝网络就断流怎么解决？</summary>
<div class="ct-faq-body">Hysteria 2 基于 QUIC（UDP）传输，受运营商 UDP QoS 或防火墙策略影响明显，同时 Wi-Fi 切 5G 会引起出口 IP 与 MTU 变化导致旧会话半开假死。可先短暂停顿或重连一次；如果蜂窝网络下持续仅 Hysteria 2 丢包，建议切换测试同一订阅内的 TCP 协议节点（如 VLESS、Trojan 或 Shadowsocks）。</div>
</details>

<details class="ct-faq-item">
<summary>资料库中是不是只有 3 家机场支持 Clash Mi？快狸普通月付能用吗？</summary>
<div class="ct-faq-body">不是。资料库 34 家品牌中“客户端字段明确提及 Clash”的 3 家（光速云、小明 Cloud、快狸）仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash。面向 Clash Mi 的矩阵中，光速云与小明 Cloud 为 C 级；快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅且当前缺一次性价格表，普通月付套餐不能判为支持 Clash Mi。</div>
</details>

<details class="ct-faq-item">
<summary>隐形人、灵猫网络、SOGO云、闪跃、全球云、无忧链接、Firefly 能不能导入 Clash Mi？</summary>
<div class="ct-faq-body">隐形人、灵猫网络、SOGO云、闪跃、全球云这 5 家均为 F 级，资料明确采用专属客户端登录且不提供订阅链接，不能导入 Clash Mi。无忧链接与 Firefly 为 E 级，原始正文与汇总/宣传说法存在冲突，在获得商家书面核实前同样不应按支持 Clash Mi 下单。</div>
</details>
