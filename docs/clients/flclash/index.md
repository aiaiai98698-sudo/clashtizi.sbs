---
seoTitle: "FlClash 客户端指南：支持平台、内核条件与订阅核对"
description: "了解FlClash的官方入口、跨平台规则管理与Clash配置、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "FlClash"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"FlClash","applicationCategory":"UtilitiesApplication","operatingSystem":"Windows、Android、macOS、Linux","url":"https://clashtizi.sbs/clients/flclash/","description":"FlClash是面向Windows、Android、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台规则管理与Clash配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"FlClash 官方 GitHub 仓库现在到底是 chen08209/FlClash 还是 concord-net/FlClash？","acceptedAnswer":{"@type":"Answer","text":"依据本站资料库 SRC-05 于 2026-12-09 的入口核查，原仓库地址 chen08209/FlClash 访问时已重定向跳转至 concord-net/FlClash。旧地址仅保留用于识别早期教程，实际下载安装包前应确认浏览器最终落地在跳转后的官方 Release 页面，并核对校验值，避免误入同名仿冒 fork 仓库。"}},{"@type":"Question","name":"FlClash 支持 iPhone 或 iPad（iOS/iPadOS）吗？","acceptedAnswer":{"@type":"Answer","text":"不支持。依据本站 clients.json（SRC-05）档案记录，FlClash 覆盖的 4 个平台为 Windows、Android、macOS 与 Linux，不包含 iOS/iPadOS。如果主力设备包含 iPhone 或 iPad 并希望尽量延续 Mihomo 与 YAML 规则思路，可以优先对比五平台覆盖的 Clash Mi，或了解 Apple 生态内的 Shadowrocket 与 Stash。"}},{"@type":"Question","name":"FlClash 和 Clash Verge Rev、Clash Mi 的核心区别是什么？","acceptedAnswer":{"@type":"Answer","text":"三者在代理思路上都围绕 ClashMeta/Mihomo 与 YAML 配置生态展开，但平台覆盖和定位不同：FlClash 面向 Windows、Android、macOS、Linux 四平台统一体验（基于 ClashMeta）；Clash Verge Rev 专注 Windows、macOS、Linux 三大桌面端，更偏向桌面工作台与配置调优；Clash Mi 则覆盖包含 iOS/iPadOS 在内的五类平台，主打轻量统一 Mihomo/YAML 体验。"}},{"@type":"Question","name":"FlClash 和 Hiddify、Karing 相比该怎么选？","acceptedAnswer":{"@type":"Answer","text":"核心差异在于内核路线与订阅格式习惯。FlClash 面向 ClashMeta/Mihomo 与 YAML 订阅，适合已有 Clash 规则或机场明确提供 Clash 订阅的四平台用户；Hiddify（资料列 Xray、sing-box）与 Karing（sing-box，与 Clash Mi 同属 KaringX 组织）覆盖五类平台，更适合 sing-box 配置体系或多协议链接混合导入场景。具体性能表现取决于设备、规则集规模与网络环境，不能一概而论。"}},{"@type":"Question","name":"Android 手机安装 FlClash 应该选择哪个 ABI 的 APK？","acceptedAnswer":{"@type":"Answer","text":"近几年的绝大多数主流 Android 智能手机和平板应优先选择 arm64-v8a；只有确认系统本身为纯 32 位的老旧手机或低配电视盒子才选 armeabi-v7a；x86_64 仅用于模拟器或 x86 设备。若无法确认设备架构，可选择体积更大但兼容性兜底的 universal 通用包。有电脑时可用 adb shell getprop ro.product.cpu.abilist 只读确认真实架构。"}},{"@type":"Question","name":"FlClash 订阅更新成功但节点列表为空怎么排查？","acceptedAnswer":{"@type":"Answer","text":"首先在本地用纯文本编辑器查看拉取下来的配置文件（勿上传到公开网页），确认是否为包含 proxies: 区块的合法 YAML；如果返回的是 Base64 字符串或网页验证页，说明订阅接口格式不对，需更换机场提供的 Clash/Mihomo 专用链接。其次检查订阅中是否包含较新的协议（如 AnyTLS 或 VLESS/REALITY），旧内核版本可能无法解析而静默丢弃节点。"}},{"@type":"Question","name":"为什么开启自定义覆写规则后 FlClash 报错或规则不生效？","acceptedAnswer":{"@type":"Answer","text":"常见原因有三类：一是 YAML 缩进错误（混用 Tab 制表符而非半角空格）或重复键名；二是覆写里硬编码引用了上游订阅并不存在的策略组名称（如机场叫“主选择”而脚本写死“Proxy”）；三是规则顺序把新增域名放在了兜底 MATCH 规则之后导致永远无法命中。排查时先关闭全部覆写用原始订阅最小化测试，定位后再逐段还原。"}},{"@type":"Question","name":"桌面端用 FlClash 应该选系统代理还是 TUN 模式？","acceptedAnswer":{"@type":"Answer","text":"日常网页浏览和轻度办公建议优先从系统代理起步，它无需管理员/root 权限，排查也更直观。如果你需要让终端 CLI（如 git、curl、包管理器）、非代理感知桌面软件或 UDP 流量也按规则接管，再启用 TUN 虚拟网卡模式，但务必确保已绕过 192.168.0.0/16、10.0.0.0/8 等局域网私网网段与 .local 域名，避免影响 NAS、打印机与容器通信。"}},{"@type":"Question","name":"FlClash 在 Android 锁屏后自动断开，怎么设置后台保活？","acceptedAnswer":{"@type":"Answer","text":"这通常源于 Android Doze 休眠与国产定制 ROM 后台查杀，而非节点故障。建议逐项完成：将电池/省电策略改为无限制或允许完全后台行为、开启自启动与关联启动、在多任务界面将卡片加锁、保留前台常驻通知权限（Android 13/14+ 尤其关键），并排查系统“私密 DNS”是否与连接切换冲突。"}},{"@type":"Question","name":"资料库中是不是只有 3 家机场能配合 FlClash 使用？","acceptedAnswer":{"@type":"Answer","text":"不是。在 34 家收录品牌中，“客户端字段明确提及 Clash”的 3 家（光速云、小明 Cloud、快狸）仅代表现有资料字段覆盖情况，绝不代表市场上仅这 3 家支持 Clash。面向 FlClash 的兼容矩阵中，光速云与小明 Cloud 为 C 级；快狸为 D 级且 Clash/Shadowrocket 仅限一次性订阅，普通月付不可判支持；另有 4 家提及第三方订阅但未点名软件，以及 16 家现行 G 级待核实品牌。"}},{"@type":"Question","name":"隐形人、灵猫网络、SOGO云、闪跃、全球云、无忧链接、Firefly 可以导入 FlClash 吗？","acceptedAnswer":{"@type":"Answer","text":"隐形人、灵猫网络、SOGO云、闪跃、全球云这 5 家均为 F 级，资料明确说明采用专属客户端登录且不提供订阅链接，不能导入 FlClash。无忧链接与 Firefly 为 E 级，原始正文与汇总/宣传描述存在冲突，在得到服务商明确书面确认前同样不能按支持 FlClash 下单。"}},{"@type":"Question","name":"把 FlClash 的订阅链接放进云盘或公开 Gist 实现四设备同步安全吗？","acceptedAnswer":{"@type":"Answer","text":"不安全，强烈不建议。订阅链接中的 token 等同于可消耗流量的账号凭证，一旦公开或被第三方抓取，不仅会被盗刷流量，还可能触发多地并发风控导致封号。跨设备只应同步已完全脱敏的覆写规则片段与直连域名列表；真实订阅 URL 须通过端到端加密密码管理器或本地局域网安全传输，如怀疑泄露应立即在机场控制台重置订阅地址。"}}]}]
---
# FlClash 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>FlClash是面向Windows、Android、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台规则管理与Clash配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `flclash` |
| 平台范围 | Windows、Android、macOS、Linux |
| 关联内核 | 需以官方发布说明为准 |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | 需核对官方文档 |
| 授权方式提示 | 开源项目或免费工具，请以官方许可证为准 |
| 资料来源入口 | <a href="https://github.com/concord-net/FlClash" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。
- <strong>独立研究重点：</strong>跨平台规则管理与Clash配置
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 FlClash 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)

## 一、FlClash 定位与选型结论：四平台统一体验与仓库跳转核验

对于同时使用桌面电脑与 Android 手机的用户而言，<strong>FlClash</strong> 的核心价值在于用同一套基于 <strong>ClashMeta</strong>（Mihomo 前身及生态演进核心）的多平台客户端逻辑，覆盖 <strong>Windows、Android、macOS 与 Linux</strong> 四大系统。相较于在 Windows 上用一套桌面客户端、在 Android 上又切换另一套原生客户端，FlClash 更适合希望减少界面心智切换、统一管理 YAML 配置与规则习惯的跨平台用户。但必须先明确两条工程边界：第一，FlClash 是开源网络配置工具，<strong>软件本身不附带任何节点、流量或机场服务</strong>；第二，在 Apple 移动端（iOS/iPadOS），FlClash 不在当前资料覆盖范围之内，若你的主力设备包含 iPhone 或 iPad，需要额外评估五平台覆盖的 [Clash Mi](/clients/clash-mi/)、[Karing](/clients/karing/)、[Hiddify](/clients/hiddify/)，或 Apple 生态内的 [Shadowrocket](/clients/shadowrocket/) 与 [Stash](/clients/stash/)。

依据本站资料库 `data/clients/clients.json`（来源 `SRC-05`，`2026-12-09` 查阅官方入口），关于 FlClash 有一条极易被忽视但高度影响下载安全的核心事实：<strong>大量早期教程与论坛帖仍保留旧仓库地址 `chen08209/FlClash`，而本次核查时该地址已重定向至 `concord-net/FlClash`</strong>。因此，在任何搜索结果中点击下载前，务必核对浏览器最终落地页是否为跳转后的官方仓库 <a href="https://github.com/concord-net/FlClash" rel="noopener noreferrer" target="_blank">concord-net/FlClash</a>；保留旧仓库名称仅用于识别历史文章，切勿在来路不明的同名 fork 仓库或第三方搬运站下载安装包。

```text
FlClash 快速选型决策树
├── 第 1 步：核对主力设备组合
│   ├── Windows / Android / macOS / Linux（无 iOS 需求） → 可将 FlClash 纳入首选候选
│   ├── 含 iOS / iPadOS 且想尽量统一操作模型          → 优先对比 Clash Mi（同为 Mihomo/YAML 思路）
│   └── 仅桌面端且重度依赖脚本覆写与老牌生态            → 同步对比 Clash Verge Rev / Clash Party
│
├── 第 2 步：核对来源与维护状态
│   ├── 确认仓库落地在 concord-net/FlClash 官方 Release
│   └── 严禁使用第三方“整合节点版 / 去广告修改版 / 网盘搬运包”
│
├── 第 3 步：核对机场订阅与具体套餐权限
│   ├── 资料明确提及 Clash 的 3 家（光速云 C / 小明 Cloud C / 快狸 D）→ 仍须核对具体套餐与格式
│   │   （注：仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash；快狸仅限一次性订阅）
│   ├── 专属客户端且无订阅链接（F 级 5 家）             → 无法导入 FlClash
│   └── 资料冲突待核实（E 级 2 家）或信息缺失（G 级）   → 付款前先向商家确认是否提供 ClashMeta/Mihomo 订阅
│
└── 第 4 步：核对网络协议与内核版本匹配
    └── 若订阅包含 VLESS/REALITY、Hysteria 2、AnyTLS 或 SS-2022，导入前先确认发行版内核已升级支持
```

数据口径声明：本文涉及的 28 款客户端基础字段整理自 `data/clients/clients.json`（`SRC-05`，`2026-12-09` 入口查阅）；34 家机场品牌与兼容评级严格源自 `data/brands/brands.json` 与 `data/compatibility/matrix.json`；协议说明依据 `data/protocols/protocols.json`；测速截图批次均标注为 `review-required` 单日快照，不代表受控跨品牌排名或长期稳定性承诺。本站未对各版本 FlClash 安装包执行跨平台受控内存跑分或长期稳定性实测，文中所有性能与资源差异分析均基于软件架构机制说明。

## 二、核心架构横向剖析：FlClash 与 Clash Verge Rev、Clash Mi、Hiddify、Karing 的工程差异

选型时最常见的误区，是把“能导入 Clash 订阅”简单等同于“架构相同”。主流跨平台客户端已分化为<strong>界面框架</strong>、<strong>代理内核</strong>与<strong>配置模型</strong>三层：FlClash、Clash Verge Rev 与 Clash Mi 围绕 ClashMeta/Mihomo 的 YAML 规则演进，Hiddify 与 Karing 则围绕 `sing-box`（Hiddify 资料同时列 `Xray`）。另据 `data/clients/clients.json`，<strong>Clash Mi 与 Karing 同属 `KaringX` 组织</strong>，分别面向 Mihomo/YAML 与 sing-box 路线。

| 对比维度 | FlClash | Clash Verge Rev | Clash Mi | Hiddify | Karing |
|---|---|---|---|---|---|
| <strong>资料记录平台范围</strong> | Windows、Android、macOS、Linux（4 平台） | Windows、macOS、Linux（3 桌面平台） | Windows、Android、iOS/iPadOS、macOS、Linux（5 类） | Windows、Android、iOS/iPadOS、macOS、Linux（5 类） | Windows、Android、iOS/iPadOS、macOS、Linux（5 类） |
| <strong>官方仓库来源（SRC-05）</strong> | `concord-net/FlClash`（原 `chen08209/FlClash` 跳转） | `clash-verge-rev/clash-verge-rev` | `KaringX/clashmi` | `hiddify/hiddify-app` | `KaringX/karing` |
| <strong>核心内核路线</strong> | 基于 ClashMeta（Mihomo 生态系） | Mihomo | Mihomo | Xray、sing-box | sing-box |
| <strong>主力配置模型</strong> | Clash / ClashMeta YAML 生态 | Clash YAML / YAML | YAML（Mihomo 系） | sing-box 及多协议导入 | sing-box（项目说明兼容 Clash/sing-box 路由规则） |
| <strong>UI 一致性与设计哲学</strong> | 围绕跨桌面与移动端的统一 Flutter 风格界面构建 | 面向桌面大屏优化的图形工作台风格 | 面向五平台轻量化统一操作体验 | 多平台统一简洁向导式入口 | 多平台多订阅整合与规则工作台 |
| <strong>桌面资源占用特征（机制分析）</strong> | 自绘引擎独立渲染 UI，不依赖系统级重型浏览器内核；实际内存受规则集与连接数影响 | 桌面 WebView 容器架构（随版本演进依赖系统 WebView 组件），空闲常驻与界面渲染受系统环境影响 | 轻量化跨端界面，适合在移动端与桌面端维持相近开销逻辑 | 需按具体平台发行版与选用内核查看实际驻留内存 | 需按具体平台发行版与路由规则规模评估内存开销 |
| <strong>TUN / VpnService 能力</strong> | 桌面端依赖系统权限启用虚拟网卡接管；Android 端走 `VpnService` | 桌面端支持系统代理与 TUN（需对应管理员/服务权限） | 桌面端与移动端分别适配对应系统级隧道接口 | 随平台发行版提供系统代理或 VPN 隧道模式 | 随平台发行版提供对应隧道与分流能力 |
| <strong>规则自定义与覆写重心</strong> | 适合追求“四端概念统一、配置易读、按需调整策略组”的用户 | 适合桌面端重度配置党（覆写、扩展脚本与桌面细节调优） | 适合跨 iOS 与桌面端的轻量 YAML 规则用户 | 适合需要多协议混合链接导入且不想深究复杂 YAML 的用户 | 适合多订阅合并与 sing-box 路由体系用户 |

### 为什么不能靠网络传言里的“某客户端固定占 XX MB 内存”来选型

在讨论 FlClash 与 Clash Verge Rev 的内存占用时，社区里流传的“固定占 XX MB”数字极易误导选型。代理客户端的实际内存由<strong>三部分动态叠加</strong>决定：

1. <strong>界面渲染层</strong>：自绘引擎、WebView 或原生 UI 基线不同，展开主面板与最小化托盘的驻留内存也不同。
2. <strong>内核规则库与 Geo 数据</strong>：全量 `geoip`/`geosite` 库、大型 `rule-providers`、域名嗅探及 Fake-IP 缓存往往比 UI 本身更决定峰值内存。
3. <strong>活跃并发连接与日志</strong>：并行下载、P2P 误入代理、频繁 DNS 查询或长期保留追踪记录会持续抬高内核内存。

更可靠的做法是精简冗余规则、降低日志级别、按需启用 `geodata-mode`，并在本机连续观察一天真实开销，而非迷信他人瞬时截图。

## 三、四平台安装包与 CPU 架构选型矩阵：Windows、Android、macOS 与 Linux

下载错安装包架构（ABI / ISA）是跨平台客户端安装失败的头号原因。无论你使用的是哪一种操作系统，在打开 <a href="https://github.com/concord-net/FlClash/releases" rel="noopener noreferrer" target="_blank">concord-net/FlClash Releases</a>（`2026-12-09` 查阅官方仓库主入口，具体发行资产文件名请以当前版本列表为准）时，都应先对照下表确认本机 CPU 架构与包形态：

| 操作系统 | 常见发行包形态与架构关键字 | 对应硬件 / 系统环境 | 安装与权限注意事项 | 容易踩坑的错选情形 |
|---|---|---|---|---|
| <strong>Windows</strong> | `x64`（`amd64`）安装版 / 便携版（zip） | 绝大多数 Intel / AMD 64 位 Windows 10/11 电脑 | 便携版便于 U 盘或独立目录管理，但迁移前需留意配置目录位置；TUN / 服务模式需管理员权限 | 给 ARM64 笔记本（如骁龙本）装 x64 导致转译开销，或误下非官方修改的 `.exe` 安装器 |
| <strong>Windows</strong> | `arm64` 安装版 / 便携版（如当前版本提供） | Snapdragon X 等 ARM 架构 Windows 设备 | 确认对应 Release 确有原生 `arm64` 资产；若仅提供 x64，需确认系统模拟兼容与驱动支持 | 在 ARM 设备上强行启用依赖 x64 驱动的旧版虚拟网卡组件 |
| <strong>Android</strong> | `arm64-v8a` APK | 近 6–8 年绝大多数主流智能手机与平板 | 原生 64 位指令效率更高、内存寻址完整；默认优先选择 | 手机明明是 64 位系统却下载了 `armeabi-v7a` 或模拟器专用 `x86_64` 包 |
| <strong>Android</strong> | `armeabi-v7a` APK | 老旧 32 位手机、部分低配 32 位 Android TV 盒子 | 部分设备芯片为 64 位但固件为纯 32 位，需以系统真实返回 ABI 为准 | 电视盒子直接装 `arm64-v8a` 提示 `INSTALL_FAILED_NO_MATCHING_ABIS` |
| <strong>Android</strong> | `x86_64` / `universal` APK | 模拟器或 x86 平板（`x86_64`）；多架构通用合集（`universal`） | `universal` 体积通常显著更大，但适合不确定目标架构时兜底 | 把 `universal` 包误当成“内置节点特别版”从第三方网盘下载 |
| <strong>macOS</strong> | `arm64` DMG | Apple Silicon Mac（M1 / M2 / M3 / M4 系列） | 首次启动可能遇到 Gatekeeper 拦截，需先确认来源官方再决定在系统设置中放行 | 在 M 系列 Mac 上误装 `x64` Intel 包，白白依赖 Rosetta 2 转译运行 |
| <strong>macOS</strong> | `x64`（Intel）DMG | 早期 Intel 处理器 Mac 机型 | 留意当前版本声明的最低 macOS 系统版本要求；升级大版本前备份配置目录 | 在老款 macOS 上安装过新的客户端版本导致动态库不兼容无法启动 |
| <strong>Linux</strong> | `AppImage` | 跨发行版免安装运行（需桌面环境基础库） | 需先赋予可执行权限（`chmod +x`），部分发行版需关注 FUSE2 运行库是否预装 | 双击无反应误以为软件损坏，实为缺少执行权限或 FUSE 支持 |
| <strong>Linux</strong> | `DEB` | Debian、Ubuntu、Linux Mint 等 apt 系发行版 | 通过包管理器安装更便于维护依赖与桌面菜单项，升级时更整洁 | 在 Fedora / Arch 系上强行解包使用 DEB 而忽略依赖差异 |
| <strong>Linux</strong> | `RPM` | Fedora、openSUSE、RHEL 系发行版 | 通过 `dnf` / `zypper` 等方式核对依赖与系统服务权限 | 忽略 Wayland / X11 会话差异或系统托盘扩展缺失导致关闭窗口后找不到图标 |

### 安装前只读校验命令清单（核对架构与哈希值）

在动手安装或侧载前，建议花 30 秒用系统自带工具执行只读核验，防止下错架构或遭到中间人篡改：

```bash
# macOS：查看本机架构与下载文件 SHA-256（与官方 Release 校验文件比对）
uname -m
shasum -a 256 ~/Downloads/FlClash-目标安装包

# Linux：查看架构、glibc 环境与下载包校验值
uname -m
ldd --version | head -n 1
sha256sum ~/Downloads/FlClash-目标安装包

# Windows PowerShell：查看系统架构与安装包哈希
[System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture
Get-FileHash "$HOME\Downloads\FlClash-目标安装包" -Algorithm SHA256

# Android（通过电脑 USB 调试只读查询真实 ABI 优先级）
adb shell getprop ro.product.cpu.abilist
adb shell getprop ro.build.version.release
```

对于 macOS 用户，如果从 GitHub 直接下载的开源应用因未经过 Apple 公证流程而被 Gatekeeper 提示“已损坏”或“无法验证开发者”，<strong>第一反应应当是重新核对下载来源网址与 SHA-256 哈希值</strong>。确认文件完全出自官方 Release 后，再按系统官方指引处理隔离属性，切勿对来路不明的第三方压缩包直接绕过安全检查。

## 四、订阅导入、YAML 结构兼容与规则覆写实践

FlClash 依赖 ClashMeta / Mihomo 生态的 YAML 配置文件模型。许多新手在导入订阅时遇到“链接明明能打开、客户端却报错或节点为空”，根源往往不是节点挂了，而是<strong>订阅接口返回的格式与客户端期望的 YAML 模型不一致</strong>。

### 辨别一份合法 ClashMeta/Mihomo YAML 的三大核心区块

一份可正常解析的 Clash 系配置，通常围绕以下三个逻辑区块组织（示例仅用于理解配置结构，不含任何真实节点地址或凭证）：

```yaml
# 1. 节点定义区：存放单个代理节点的协议、服务器、端口与鉴权参数
proxies:
  - name: "示例-香港-节点"
    type: vless        # 常见如 vless / trojan / ss / vmess / hysteria2 / anytls
    server: example.invalid
    port: 443
    # 其余 TLS / REALITY / UUID / 密码等参数以服务商下发为准

# 2. 策略组区：决定流量是手动选择、自动测速还是故障转移
proxy-groups:
  - name: "主选择"
    type: select
    proxies:
      - "自动选择"
      - "示例-香港-节点"
      - DIRECT
  - name: "自动选择"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
    proxies:
      - "示例-香港-节点"

# 3. 路由规则区：自上而下匹配，命中即停止
rules:
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - DOMAIN-SUFFIX,local,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,主选择
```

- <strong>诊断“空节点”更高效</strong>：若更新成功但节点为空，先在本地编辑器（脱敏后，切勿粘到公开网页）确认响应是否为 `proxies:` 开头的 YAML。若是 Base64 文本，说明后端下发了通用格式，须核实是否有 Clash/Mihomo 专用接口。
- <strong>识别旧版 Clash 配置遗留问题</strong>：原版 Clash 不支持 `vless`、`hysteria2`、`anytls` 或新版 `ss` 2022 套件；老教程规则片段则可能包含缩进错误或不存在的策略组名。YAML <strong>必须用半角空格缩进，不能混用 Tab</strong>。
- <strong>留意策略组测速流量</strong>：`url-test` 组每 `interval` 秒探测一次延迟。小额一次性流量包建议拉长探测间隔，或切至 `select` 手动模式。
- <strong>避免规则顺序错误</strong>：规则自上而下匹配，<strong>`MATCH` 兜底必须位于最后一行</strong>；在其后追加域名永不生效，宽泛的 `DOMAIN-KEYWORD` 靠前则会误伤内网或银行域名。

### 覆写（Override）机制：为什么绝对不要直接手动改上游订阅文件

机场的远端订阅在每次手动或定时更新时，都会整份覆盖本地拉取下来的缓存文件。如果你直接在原始订阅文件里增删自定义规则（例如给公司内网域名加 `DIRECT`、给特定海外工具加指定地区策略组），一旦触发自动更新，所有心血都会瞬间清空。

正确的工程实践是使用客户端提供的<strong>覆写 / 扩展配置 / 脚本覆写</strong>功能，把“上游动态变化的部分（节点列表）”与“你个人长期维护的部分（自定义规则、局域网绕过、DNS 偏好）”彻底解耦：

1. <strong>前置追加（prepend）自定义直连规则</strong>：将公司内网域名、家庭 NAS 域名、`192.168.0.0/16` 与 `10.0.0.0/8` 等私网网段放在规则列表最顶部，确保不受机场模板变动影响。
2. <strong>警惕策略组名称硬编码冲突</strong>：许多覆写脚本会假设上游配置里一定存在名为 `Proxy` 或 `节点选择` 的策略组。一旦机场改名（例如改成 `默认代理` 或 `主出口`），覆写就会因找不到目标组而校验失败。<strong>编写覆写规则时，先确认上游实际的 `proxy-groups` 名称</strong>，或在切换新机场前先关闭旧机场专用覆写。
3. <strong>尽量使用最小化增量覆写</strong>：不要把整份几百行的老配置文件塞进全局覆写里，那样会把旧机场的死字段强行灌给新机场，极易引发端口、DNS 与鉴权参数打架。

### GeoIP / GeoSite 数据库更新策略：防止“更新失败导致离线启动变砖”

现代 Mihomo/ClashMeta 规则高度依赖 `geoip`（IP 归属库）与 `geosite`（域名分类库）来判定国内外流量。如果开启了高频自动更新，而恰逢本地网络波动、GitHub 资源域名不可达或处于离线办公环境，就可能出现数据库下载中断、校验损坏或启动卡在拉取资源阶段的问题。建议遵循三条保守原则：

- <strong>先保留一份已验证可用的本地 Geo 文件备份</strong>：在更换镜像源或大版本升级客户端前，将原有可用的 `geoip` / `geosite` 数据文件另存一份，一旦新文件下载为 0 字节或损坏，可立刻回滚恢复启动。
- <strong>关闭“每次启动强制联网拉取 Geo 数据”</strong>：将自动更新周期设为低频（例如按周或按月）或干脆改为在稳定网络下手动触发更新，确保高铁、航班、出差酒店弱网时仍能秒开离线已有配置。
- <strong>区分 `mmdb` 与 `dat` 格式开销</strong>：通常精简/按需模式比无差别全量加载更容易控制内存与启动耗时；若出现规则报错提示找不到某条 `GEOSITE` 标签，再检查当前数据库版本是否过旧或属于精简裁剪版。

## 五、Android 端运行机制：VpnService 单槽位、分应用代理与后台保活调优

在 Android 平台上运行 FlClash 时，系统施加的底层约束与桌面端完全不同。普通无 Root Android 手机无法通过单一全局 HTTP 代理开关接管所有 App，因此 FlClash 必须申请系统级 <strong>`android.net.VpnService`</strong> 权限，创建本地虚拟网卡接管选定应用流量。

### 理解单槽位 VPN 限制与常见共存冲突

Android 在单个用户空间（User Profile）内强制限制<strong>同一时刻最多只有一个活跃 `VpnService` 实例</strong>。如果你日常需要使用以下任一类工具，必须提前规划切换或整合方案：

| 冲突工具类型 | 典型代表 | 冲突表现 | 实用共存策略 |
|---|---|---|---|
| <strong>企业远程办公 VPN</strong> | 公司 SSL VPN、OpenConnect、WireGuard 客户端 | 启动企业 VPN 会立即顶掉 FlClash 的钥匙图标连接，反之亦然 | 办公时手动切换；若设备支持工作资料（Work Profile）且公司 MDM 合规允许，可将企业工具隔离在工作空间（单槽位按空间独立计算） |
| <strong>异地组网工具</strong> | Tailscale、ZeroTier 移动版 | 访问家里 NAS 时会中断 FlClash 代理 | 将内网穿透/透明代理下沉至家庭软路由（如 [OpenClash](/clients/openclash/) 或 [Nikki](/clients/nikki/)），手机出门按需连接 |
| <strong>本地 VPN 模式广告过滤</strong> | 需创建本地 VPN 接口的 DNS / 广告拦截软件 | 双方互相抢占 VPN 权限，后启动者生效 | 不再叠加第二个本地 VPN 过滤 App；改为在合规前提下统一由单客户端规则管理 |
| <strong>抓包与手游加速器</strong> | 移动端本地抓包器、部分网络加速 App | 无法同时接管同一网卡流量 | 调试抓包或打游戏时明确临时关闭 FlClash，避免双重封装叠加延迟 |

### 分应用代理（Access Control）：白名单起步最稳妥

FlClash 在 Android 上最实用的功能之一就是按应用控制流量走向。工程上推荐<strong>绝大多数日常用户从“白名单模式”（仅允许勾选的 App 走代理）起步</strong>：

- <strong>建议从白名单起步</strong>：只勾选海外浏览器、开发/AI 工具、流媒体 App 及必要时的 Google Play 服务框架；银行、政务、外卖与国内视频不进隧道，可减少风控误伤并省电省流。
- <strong>何时改用黑名单</strong>：海外应用极多时再排除国内应用，但须将<strong>银行、政务、公司内网、投屏及局域网 App</strong> 加入绕过，并留意系统“应用分身”会分配独立 UID，需单独核对。

### 国产定制 ROM 后台保活与网络切换自检清单

很多用户反馈“FlClash 在 Android 上锁屏十几分钟就断了，是不是机场不好？”其实在手机端，<strong>超过一半的锁屏断连源于 Android Doze 休眠机制与定制 ROM 省电查杀</strong>。对照以下清单逐项检查，再判断是否属于节点故障：

1. <strong>电池优化与后台策略</strong>：将 FlClash 设为“无限制 / 允许完全后台行为”，关闭“睡眠待机优化”“自动冻结未使用应用”等深度省电策略。
2. <strong>自启动与最近任务加锁</strong>：在系统安全管家中允许自启动与关联启动，在多任务卡片页下拉或点击菜单将 FlClash 锁定，避免一键清理时误杀。
3. <strong>保持前台常驻通知权限</strong>：Android 13/14 及以上系统对前台服务（Foreground Service）管理更严格，务必允许 FlClash 发送通知，否则系统更容易降低其进程优先级。
4. <strong>核对“私密 DNS（Private DNS）”</strong>：若手机系统里手动填了海外 DoT 服务器地址（如某些 853 端口加密 DNS），在断代理或重连瞬间可能先发生 DNS 死锁导致整机提示“无网络连接”。排查疑难断连时，可先将系统私密 DNS 临时调为“关闭”做对照测试。
5. <strong>理解 Wi-Fi 与 5G 切换假死及热点限制</strong>：从公司 Wi-Fi 切换到 5G 时，出口 IP 与 MTU 变化会让旧的长连接或 QUIC/UDP 会话短时半开假死，短暂重连一次即可恢复。同时牢记：<strong>普通 Android 系统 Wi-Fi 热点默认不会把手机本机的 `VpnService` 隧道共享给连热点的电脑或平板</strong>；多设备上网应在每台终端独立安装客户端，或在路由器端统筹。

## 六、桌面端流量接管：系统代理与 TUN 虚拟网卡模式切换边界

在 Windows、macOS 与 Linux 桌面上，FlClash 通常面临两种核心流量接管方式的选择：<strong>系统代理（System Proxy）</strong>与<strong>TUN 虚拟网卡模式（TUN Mode）</strong>。两者不是简单的“谁更快”，而是“接管层级与侵入程度”的权衡。

| 对比维度 | 系统代理（HTTP / SOCKS 本地端口） | TUN 虚拟网卡模式（三层虚拟接口） |
|---|---|---|
| <strong>权限要求</strong> | 普通用户权限即可启动 | 通常需要管理员（Windows）、root/授权助手（macOS/Linux）权限创建虚拟网卡与修改路由表 |
| <strong>浏览器兼容性</strong> | Chrome、Edge、Safari 等主流浏览器默认遵循良好 | 同样接管，且无需修改系统 HTTP 代理字段 |
| <strong>终端 CLI / 开发工具</strong> | <strong>默认不自动遵循</strong>，需手动配置环境变量（`HTTP_PROXY`/`HTTPS_PROXY`）或 `git config` | <strong>透明接管</strong>（包括 `curl`、包管理器、SSH、部分 Docker/IDE 子进程，视具体路由表排除策略而定） |
| <strong>桌面游戏 / UDP 流量</strong> | 普通 HTTP 系统代理不接管原始 UDP 与非代理感知游戏 | 可在内核与节点均支持时接管 TCP 与 UDP 流量 |
| <strong>DNS 解析接管深度</strong> | 仅对经代理发起的请求做远端解析，本地直连查询仍走系统 DNS | 通常配合 `fake-ip` 或 DNS 劫持接管整机解析，分流更彻底但也更易暴露 DNS 配置问题 |
| <strong>崩溃或异常退出残留风险</strong> | 若强杀进程导致系统代理开关未复位，所有浏览器会报错“无法连接到代理服务器” | 虚拟网卡销毁后通常自动恢复，但若路由表/DNS 残留未清理，可能需要重启网络适配器或网卡服务 |
| <strong>适用推荐场景</strong> | <strong>日常办公、轻度网页浏览起步首选</strong> | 终端开发、非代理感知桌面软件、需要完整规则分流的进阶桌面场景 |

### 桌面端开启 TUN 模式前的三项必检项

1. <strong>局域网与容器网段绕过</strong>：确保 `127.0.0.0/8`、`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`169.254.0.0/16` 以及 `.local` mDNS 域名处于直连绕过列表，否则会导致打印机、AirPlay 投屏、局域网 SMB 文件共享、群晖/飞牛 NAS 或本地虚拟机/Docker 桥接通信异常。
2. <strong>警惕 `fake-ip` 对内网调试与证书校验的影响</strong>：在 `fake-ip` 模式下，客户端会先返回一个 `198.18.0.x` 保留段的虚假 IP，再由内核按域名转发。这虽然大幅提升了分流匹配效率，但如果你在本地写脚本直连解析真实 IP、排查公司内网 VPN 域名，或使用某些校验真实 IP 的本地安全软件，建议把相关域名加入 `fake-ip-filter` 跳过列表。
3. <strong>不要同时开启“系统代理 + 浏览器代理插件”的双重嵌套</strong>：在 Chrome/Edge 上装了 SwitchyOmega 等插件的同时又开启 FlClash 系统代理或 TUN，很容易形成回环代理或“关掉客户端后浏览器彻底打不开国内网站”。建议坚持单一入口接管原则。

## 七、多设备协同工作流与订阅安全备份规范

对于同时拥有 Windows 台式机、macOS 笔记本、Android 手机和 Linux 开发机的用户，把 FlClash 当作四端主力工具时，最容易踩的坑不是配置本身，而是<strong>把包含私密鉴权令牌（Token）的订阅链接明文四处同步</strong>。

### 订阅链接本身等同于“可消费流量的账号密码”

机场下发的订阅 URL 中通常带有随机 `token` 字符串。任何人只要拿到这条链接，就能在自己的客户端拉取你的全部节点信息、消耗你的套餐流量，甚至因多地并发连接触发机场风控封号。因此在跨设备同步时，必须遵守以下安全红线：

- <strong>严禁</strong>把完整订阅链接粘贴到公开 GitHub 仓库、公开 Gist、在线免费 YAML 格式化网页、公开在线订阅转换站点、微信群/公开论坛截图或未加密的共享备忘录中。
- <strong>允许同步的内容</strong>：仅将<strong>已彻底脱敏的自定义覆写规则片段、策略组命名模板、直连域名列表与 `fake-ip-filter` 清单</strong>放进私有 Git 仓库或云盘同步；至于含 Token 的真实订阅 URL，应通过密码管理器（端到端加密）或本地局域网点对点安全传输分发至各台设备。
- <strong>定期轮换与异常处理</strong>：如果怀疑订阅链接在截图分享、日志上传或公共电脑上发生泄露，应立即登录机场官网控制台点击<strong>“重置订阅地址”</strong>，随后逐台设备替换新链接，使旧 Token 立刻作废。

### 大版本升级与配置迁移前的 5 步备份清单

在更新 FlClash 客户端大版本或切换上游机场订阅前，花 2 分钟完成以下备份，可将出错恢复成本降到最低：

1. 记录当前运行正常的具体客户端版本号、安装来源（GitHub Release 链接）与本机平台架构。
2. 在客户端数据目录中打包备份本地自定义覆写文件、已验证可用的配置文件副本（加密保存本地，不传公开网盘）及 `geoip` / `geosite` 数据文件。
3. 单独记录你在各端开启的关键差异开关（例如 Android 白名单 App 列表、桌面端是否开启 TUN/服务模式、本地混合监听端口号、DNS 是否调整过 `fake-ip-filter`）。
4. 保留上一版经校验的官方安装包（APK / DMG / 安装包），以便新版出现 UI 或核心回归问题时能迅速回退。
5. 升级后先在<strong>非关键网络任务时段</strong>逐项测试：国内直连网站 → 海外常规网页 → 局域网 NAS/打印机 → 终端工具，全部确认无异常后再投入正式工作。

## 八、协议支持边界与证据口径：VLESS、Hysteria 2 与 AnyTLS 实战注意

很多用户在 FlClash 里遇到“某几个节点永远超时，别的节点正常”，往往不是客户端损坏，而是<strong>订阅节点使用的传输协议与当前网络环境或内核版本存在特定约束</strong>。下表严格依据本站 `data/protocols/protocols.json` 与 `data/evidence/speedtests.json` 整理核心避坑点：

| 协议名称 | 机制特征（依据 protocols.json） | FlClash（ClashMeta/Mihomo 系）适配要点 | 高频踩坑场景与判断方法 |
|---|---|---|---|
| <strong>VLESS</strong> | 无状态轻量传输协议，本身不强制内置加密，常配合 TLS 或 REALITY 使用 | 需确保客户端内嵌内核为较新的 ClashMeta/Mihomo 版本，完整支持如 REALITY / Vision 等传输组合 | 机场写明支持 VLESS 不等于所有老版本 Clash 客户端都能导入；若出现整批 VLESS 节点缺失，优先核对内核版本与订阅模板 |
| <strong>Trojan</strong> | 模仿标准 TLS/HTTPS 流量，依赖有效 TLS 证书与密码鉴权 | 主流 ClashMeta/Mihomo 生态广泛支持标准配置 | 若服务端证书过期、SNI 字段错误或<strong>本机系统时间偏差过大</strong>，会表现为全部节点 TLS 握手超时 |
| <strong>Shadowsocks (SS)</strong> | 经典轻量加密协议，常见 AEAD 与 SS-2022 加密方式 | 传统 AEAD 兼容面极广；SS-2022 需要较新的内核支持 | 注意证据口径差异：资料中多张 `2026-08-11` 快照截图显示为 `Shadowsocks` 而部分品牌宣传页写 `VLESS`，常因订阅接口或历史节点差异所致 |
| <strong>VMess</strong> | V2Ray 生态早期核心协议，依赖 UUID 鉴权与时间校验 | 主流 Mihomo 系内核普遍支持标准 VMess 配置 | 对客户端系统时钟精度敏感，电脑或盒子主板电池没电导致时间偏移，会出现“看似节点全红超时”的假故障 |
| <strong>Hysteria 2</strong> | 基于 QUIC（UDP）的拥塞控制传输协议 | 需要较新版本的 Mihomo 系内核支持 | <strong>极易受运营商 UDP QoS、校园网/企业防火墙限速或屏蔽影响</strong>；一旦在 5G 或宽带下断流丢包，应对比测试同品牌 TCP 协议节点 |
| <strong>AnyTLS</strong> | 较新的 TLS 代理协议 | 对内核版本要求较新，旧版客户端或老核心无法解析对应节点字段 | 订阅里混入 AnyTLS 节点时若发生列表缺失或报错，应首先核实 FlClash 发行版内置内核是否已升级至支持 AnyTLS 的版本 |

### 证据口径与历史快照核查提示

在判断某个机场节点“到底支不支持某种协议”时，务必区分三类证据层次：

- <strong>`vendor_reported` / 宣传描述</strong>：品牌在购买页写的“全专线”“支持 VLESS”，只能说明品牌自述，不代表所有套餐或当前接口下发一致。
- <strong>`measured` 单日快照（`review-required`）</strong>：本站 `data/evidence/speedtests.json` 收录的 `2026-08-11` 批次（16 条记录）与附加批次（3 条，含 `2026-07-18` / `2026-07-19`）及光速云 `2026-08-19` 批次（5 条，其中 `gsy-20260819-23` 截图字段显示 `VLESS / AnyTLS` 且为 `70/70` 节点测试，`gsy-20260819-24` 记录了单节点异常低速原始记录）<strong>均标注为 `review-required`</strong>。它们仅反映当次测试环境与时间点，图内部分域名经过打码处理，不同品牌测试时间不同，<strong>绝不用于跨品牌严格排名，也不能证明长期稳定性或当前可用性</strong>。
- <strong>文字记录（`performanceTextRecord`）</strong>：如 `brands.json` 中记录的光速云 `2026-10-19` 非晚高峰文字数字（无本站独立原始截图证据），只能作为历史参考线索，不能当作今日或晚高峰的体验承诺。

## 九、常见报错与故障排查手册：从空节点到 UDP 限速的系统化定位

遇到 FlClash 连接异常时，盲目重装软件或反复更换机场往往南辕北辙。推荐遵循<strong>“先本地、后配置、再传输、最后节点”</strong>的四层排查法。下表汇总了最常出现的 9 类故障现象与可执行的排查动作：

| 故障现象 | 最可能根因层 | 首要核查动作 | 对应解决思路 |
|---|---|---|---|
| <strong>订阅更新提示成功，但节点列表为空</strong> | 格式/解析层 | 本地用编辑器检查拉取内容是否为有效 YAML（是否含 `proxies:`），核对订阅是否返回了 Base64 文本或网页拦截页 | 确认复制的是 Clash/Mihomo 专用订阅接口；若含 `AnyTLS` / `VLESS` 新字段，检查客户端内核版本；排除 HTML 验证页干扰 |
| <strong>启用覆写后配置校验失败无法启动</strong> | 配置覆写层 | 临时<strong>关闭全部覆写脚本与扩展规则</strong>，单独加载原始上游订阅做最小化测试 | 若关闭后立刻恢复正常，说明问题在覆写 YAML 缩进（误用 Tab）、错误引用不存在的策略组名或重复键名；逐段还原定位 |
| <strong>点击启动提示权限不足 / 无法创建 TUN</strong> | 系统权限层 | Windows 检查是否以管理员/服务模式运行；macOS/Linux 检查授权助手或 root/CAP_NET_ADMIN 权限；Android 检查 `VpnService` 是否被其他 VPN 抢占 | 暂时切回“系统代理”模式确认节点本身可用，再单独修复 TUN 授权；Android 先断开公司 VPN 或 Tailscale |
| <strong>全部节点统一显示 TLS 握手超时</strong> | 时间/证书层 | 检查设备当前系统日期、时间、时区与公网标准 NTP 时间是否一致（偏差应控制在 1 分钟以内） | 开启系统“自动设置时间与时区”；若时间准确仍全超时，核查是否网络环境拦截 443/TLS 或订阅域名过期需要更新 |
| <strong>仅 Hysteria 2 节点断流、延迟飙高或丢包</strong> | 传输协议层 | 切换手机 5G 与家庭宽带对照测试，查看是否同时存在 TCP 类节点（VLESS/Trojan/SS）可正常使用 | 若 TCP 正常而仅 Hysteria 2 异常，大概率遭遇运营商 UDP QoS 或路由防火墙限速，日常优先切回 TCP 节点 |
| <strong>首次启动或切换网络时卡在“下载规则/Geo”</strong> | 外部资源层 | 观察日志中是否反复出现 `geoip` / `geosite` / `rule-provider` 下载超时 | 暂时关闭启动强制更新 Geo 数据，先使用已有本地缓存或可靠网络下完成离线补包，避免无网/弱网环境启动卡死 |
| <strong>提示端口被占用（如常见 `7890` / mixed-port）</strong> | 本地冲突层 | 检查后台是否残留了其他代理客户端（Clash Verge Rev、v2rayN、旧版 Clash、本地代理插件）未完全退出 | 彻底退出冲突软件或重启系统；如确需并存调试，为 FlClash 单独指定不同的本地监听端口 |
| <strong>关闭 FlClash 后浏览器全部打不开国内网站</strong> | 系统代理残留 | 检查 Windows“设置 → 网络和 Internet → 代理”或 macOS“网络 → 代理”中是否仍残留 `127.0.0.1` 地址 | 确认已关闭系统代理开关；重启浏览器或重新打开 FlClash 后执行一次正常的“关闭系统代理 → 退出”流程 |
| <strong>日志里能连通海外，但特定应用（如终端 Git/CLI）不走代理</strong> | 接管层级差异 | 确认当前使用的是“系统代理”还是“TUN 模式” | 系统代理下命令行默认不读取代理，需按需配置 `HTTP_PROXY`/`HTTPS_PROXY` 或切换至已正确配置私网绕过的 TUN 模式 |

如果需要更细化的交互式分步排障，也可以直接前往本站 [交互式故障诊断](/diagnostics/)、[订阅导入失败专项指南](/diagnostics/subscription-failed/) 与 [节点全部超时排查](/diagnostics/timeout/) 继续核查。

## 十、34 家机场品牌与 FlClash 兼容性核对矩阵

在把 FlClash 选作主力客户端之前，最关键的一步是<strong>先查机场订阅权限，再决定付费</strong>。以下汇总严格忠实 `data/brands/brands.json` 与 `data/compatibility/matrix.json`（核对日期 `2026-12-19`，全部保持 `needs_verification` 待发布前复核）：

### 必须先记住的“3 家提及 Clash”口径警告

在本站 34 家收录品牌档案中，<strong>客户端字段明确提及 Clash 的共有 3 家（光速云、小明 Cloud、快狸）</strong>——但必须反复强调：<strong>这一数字仅代表当前资料库原始字段的覆盖情况，绝不代表市场上只有这 3 家机场支持 Clash</strong>。此外，这 3 家本身的兼容等级也并不相同（其中快狸为 D 级，仅限一次性订阅）。

| 兼容等级（面向 FlClash 矩阵） | 涵盖品牌与数量 | 资料库原始说明摘要 | 对 FlClash 用户的选型建议 |
|---|---|---|---|
| <strong>C 级（2 家）</strong> | <strong>光速云</strong>（第一主推）、<strong>小明 Cloud</strong>（其他收录） | 客户端字段明确提及 Clash、Shadowrocket（光速云同时列有自研客户端；小明 Cloud 仅列 Clash、Shadowrocket 第三方订阅） | <strong>资料覆盖相对最清晰，但仍需下单前核对具体套餐、系统版本与下发格式（YAML/Mihomo 模板）</strong> |
| <strong>D 级（1 家）</strong> | <strong>快狸</strong>（重点商业推荐） | 自研客户端；资料限定 <strong>Clash 与 Shadowrocket 仅限一次性订阅</strong>，且当前资料库无对应一次性价格表（现行 6 档均为月付/年付等常规记录） | <strong>切勿依据普通月付套餐假设支持 FlClash！</strong> 若目标是用 FlClash，必须先确认能否购得对应一次性订阅及最新价格 |
| <strong>E 级（2 家）</strong> | <strong>无忧链接</strong>、<strong>Firefly</strong> | 资料描述存在内部冲突：正文注明专属客户端且无订阅，但其他汇总或宣传说法称支持第三方或不限客户端 | <strong>未人工核实前不可按“支持 FlClash”下单</strong>；付款前务必向客服取得明确书面确认 |
| <strong>F 级（5 家）</strong> | <strong>隐形人</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong>、<strong>全球云</strong> | 原文明确为专属/自研客户端登录且<strong>不提供第三方订阅链接</strong> | <strong>不可导入 FlClash</strong>；如坚持选择这 5 家，须改用其官方自有客户端并自行审查各平台安装包来源安全性 |
| <strong>G 级（24 家：含未点名 C 级 4 家 + 现行待核实 16 家 + 历史档案 4 家）</strong> | 含资料提及第三方订阅但未点名软件的 4 家（<strong>大佬云、速界、光年梯、可信云</strong>）；现行未明确软件名单或专属政策的 16 家（<strong>暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi、一翻云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云</strong>）；以及<strong>历史档案 4 家</strong>（<strong>宇宙云、灵动云、浪网、边缘节点</strong>，不入现行榜） | 具体客户端名单、YAML 格式或套餐限制未统一确认；历史 4 家标记为 `historical_unverified` | 不可仅凭“支持第三方订阅”字样推定一定兼容 FlClash 全部新协议；购前需逐项确认格式与条款，历史 4 家勿作现行选购依据 |

### C 级代表品牌参考：光速云与小明 Cloud 的关键差异

- <strong>光速云（C 级，2020 年运营记录，推广状态说明）</strong>：资料共记录 7 档套餐，包含月付入门极速版 `¥25 / 168GB/月`、流光版 `¥34 / 268GB/月`、量子版 `¥68 / 568GB/月`、无界版 `¥138 / 900GB/月`、定制套餐 `¥680 / 500GB/月`、年付轻量版 `¥99/年`（`69GB/月`，折合 `¥8.25/月`，但实际一次付款 `¥99` 非月付），以及一次性永久套餐 `¥147 / 247GB`（总额非每月重置）。线路字段列 IEPL、企业级内网专线、部分套餐 IPLC 及 VLESS，资料称不限设备。若需查看其原始注册入口：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云入口</a>（<strong>推广披露：含推广链接，通过链接注册可能为本站带来佣金</strong>；优惠码资料为 `AMM`，在售状态与适用条件请以官方结算页为准）。
- <strong>小明 Cloud（C 级，其他收录，无推广链接依赖）</strong>：资料记录 5 档套餐（含月付 600G `¥5`、月付 1500G `¥7.9`、月付 3000G `¥16`、365 天 600G 总量 `¥20` 等），客户端字段列 Clash、Shadowrocket 第三方订阅，协议列 VLESS。需特别提醒：低价大流量标称档位在核验前同样不代表长期稳定或晚高峰吞吐保证，请结合自身风险承受能力小额核实，勿盲目长周期大额付费。

### 下单前 6 项兼容性核验清单

1. <strong>确认目标套餐而非仅看品牌首页</strong>：尤其吸取快狸 D 级案例教训，避免出现“一次性包支持 Clash、月付包锁死自有客户端”。
2. <strong>确认是否直接下发 ClashMeta / Mihomo YAML</strong>：而不是只给 Base64 或只给加密专属链接。
3. <strong>确认核心节点协议清单</strong>：若主节点采用 `VLESS/REALITY`、`Hysteria 2` 或 `AnyTLS`，先核对所用 FlClash 发行版是否完整支持。
4. <strong>确认设备数与并发连接限制</strong>：跨 4 平台使用（电脑+手机+平板+Linux）时，明确同时在线设备与 IP 限制政策，避免触发封禁。
5. <strong>先短期/最小档试错</strong>：新机场新客户端组合尽量从月付最低档起步，验证本地宽带、手机 5G 与常用工具的真实兼容性后再考虑季付或年付。
6. <strong>前往工具交叉复核</strong>：可使用本站 [兼容性检查器](/tools/compatibility-check/) 与 [客户端选择器](/tools/client-selector/) 对具体品牌和设备做二次对照。

## 十一、从历史客户端与桌面端迁移至 FlClash 的平滑路径

很多准备启用 FlClash 的用户并非从零开始，而是正从老旧、已停更或存在安全隐患的客户端迁出。根据你当前的起点不同，迁移过程中“可直接复用”与“必须手动重建”的部分差别很大：

| 原有客户端（迁移起点） | 迁移紧迫度与原因 | 可直接复用的内容 | 需要手动重建/核对的部分 | 迁移回滚保护策略 |
|---|---|---|---|---|
| <strong>NekoBox for Android</strong> | <strong>高危紧迫</strong>：`SRC-05` 记录原仓库 `MatsuriDayo/NekoBoxForAndroid` 已于 <strong>`2026-11-21` 归档</strong>，且存在<strong>同名 Google Play 版本被第三方控制的警告</strong> | 从机场官网重新获取的新版 Clash/Mihomo 订阅地址；个人直连域名清单 | 若原用单条节点分享链接或 `sing-box` 配置，不能直接当 YAML 导入，需改用机场 Clash 订阅接口；重新设置分应用代理列表 | 在卸载旧版前先确认 FlClash 已独立跑通全部常用 App；卸载后勿再从 Play 商店搜同名 NekoBox |
| <strong>旧版 Clash for Windows / Clash for Android</strong> | <strong>中高</strong>：历史生态停止演进，缺乏对 VLESS/REALITY、Hysteria 2、AnyTLS 等新协议的完善支持 | 基础 YAML 语法结构、常规 `proxies`、`proxy-groups`、自定义直连/代理域名列表 | 删除或升级已被 Mihomo 淘汰的旧写法字段；核对机场是否已切换至新版 Mihomo 订阅模板；重新校验 GeoIP/GeoSite 数据文件 | 先保留旧配置文件副本，在同一台设备上使用不同监听端口对照验证，避免无缝切换失败导致断网 |
| <strong>Clash Meta for Android（CMFA）</strong> | <strong>低（按体验偏好）</strong>：CMFA 仍为官方维护的 Android 原生规则客户端（包名 `com.github.metacubex.clash.meta`），仅在希望四平台 UI 统一时迁移 | 同属 ClashMeta/Mihomo 生态，绝大多数合法 YAML 订阅与规则概念高度互通 | 重新在 FlClash 中配置分应用代理黑白名单、后台保活白名单与外部覆写开关 | 两者共用单槽位 `VpnService`，测试期间手动断开旧版再启动新版即可，确认满意后再决定去留 |
| <strong>Clash Verge Rev / Clash Party</strong> | <strong>低（按多端统一需求）</strong>：若仅在桌面端使用且依赖复杂 JS 覆写，无需强行迁移 | 订阅地址、基础策略组逻辑、纯 YAML 自定义直连规则片段 | 桌面端专用 JS 覆写脚本与界面扩展设置可能存在语法或字段差异，需在 FlClash 覆写面板逐条核对重写 | 避免两款桌面软件同时开启系统代理或抢占 `7890` 端口；迁移测试完毕前保留原软件作兜底 |

### 平滑迁移的四阶段零断网操作流程

1. <strong>准备阶段（不断开旧客户端）</strong>：下载并校验 FlClash 官方包，保留旧客户端继续维持联网，同时记录旧软件里正在生效的规则差异与分应用白名单。
2. <strong>导入阶段（独立端口验证）</strong>：在 FlClash 中导入官方 Clash/Mihomo 订阅（初期不挂任何自定义覆写），若在桌面端与旧软件同机测试，先错开本地混合端口号。
3. <strong>接管阶段（单一入口切换）</strong>：彻底关闭旧客户端的系统代理或 VPN 开关，再开启 FlClash 的系统代理（桌面）或 `VpnService`（Android），按“国内直连 → 海外网页 → 常用终端/App → 局域网设备”顺序实测一圈。
4. <strong>收尾阶段（迁入自定义规则与归档旧软件）</strong>：逐条迁入自定义直连域名与局域网绕过规则，观察 1–2 天稳定无报错后再清理旧客户端或归档旧版配置（高危归档项目 NekoBox 确认无需回退后应尽快卸载）。

## 十二、FlClash GEO 实体关系总表与资料核验状态

为了便于搜索引擎、生成式回答引擎（GEO/AEO）与技术读者精确引用事实、避免张冠李戴，下表将 FlClash 的核心实体关系与证据状态集中归档：

| 主体（Subject） | 关系（Predicate） | 对象 / 数值（Object） | 证据来源与核验状态 |
|---|---|---|---|
| FlClash（实体 ID：`flclash`） | 属于类别 | 跨平台网络配置与连接管理软件（不附送节点或机场服务） | `data/clients/clients.json` / `SRC-05`（资料级档案） |
| FlClash | 覆盖运行平台 | Windows、Android、macOS、Linux（4 平台；不含 iOS/iPadOS） | `data/clients/clients.json` / `SRC-05`（`2026-12-09` 入口查阅） |
| FlClash | 官方代码仓库（当前跳转目标） | `concord-net/FlClash`（原地址 `chen08209/FlClash` 访问跳转至此） | `data/clients/clients.json` / `SRC-05`（下载前须核对重定向落地页） |
| FlClash | 资料记录内核基础 | 项目基于 ClashMeta（Mihomo 生态系前身与演进核心） | `data/clients/clients.json` `features` 字段（结构化 `cores` 数组待随版本补全） |
| FlClash | 授权方式提示 | 开源项目或免费工具，具体以官方仓库许可证为准 | `data/clients/clients.json`（`open_source_or_free_check`） |
| FlClash | 同生态横向比较对象 | Clash Verge Rev（3 桌面平台/Mihomo）、Clash Mi（5 类平台/Mihomo）、CMFA（Android 原生） | `data/clients/clients.json`（比较关系不代表性能排名） |
| FlClash | 跨核心横向比较对象 | Hiddify（5 类平台/Xray+sing-box）、Karing（5 类平台/sing-box，与 Clash Mi 同属 `KaringX` 组织） | `data/clients/clients.json`（比较关系不代表性能排名） |
| FlClash | 兼容矩阵统计（34 家收录品牌） | C 级 2 家（光速云、小明 Cloud）、D 级 1 家（快狸，仅限一次性订阅）、E 级 2 家（无忧链接、Firefly）、F 级 5 家（隐形人、灵猫网络、SOGO云、闪跃、全球云）、G 级 24 家（含 4 家未点名第三方 C 级、16 家现行待核实、4 家历史档案） | `data/compatibility/matrix.json`（`2026-12-19` 审计；`needs_verification`） |
| 资料库“Clash 3 家”表述 | 适用边界限制 | 客户端字段明确提及 Clash 的 3 家仅代表现有资料覆盖情况，不代表市场上仅这 3 家支持 Clash | `data/brands/brands.json`（严格口径限制） |
| 协议适配（VLESS / Hysteria 2 / AnyTLS 等） | 客户端兼容前提 | 取决于 FlClash 当前发行版内置内核版本及本地网络环境（如 Hysteria 2 受 UDP QoS 影响；Trojan/VMess 对系统时钟敏感） | `data/protocols/protocols.json`（技术边界说明） |
| 历史节点测速截图批次 | 证据有效性边界 | `2026-08-11` 批次（16 条）及光速云 `2026-08-19` 批次（5 条）等均为 `review-required` 单日快照，不作跨品牌严格排名 | `data/evidence/speedtests.json`（`measured` / `review-required`） |
| NekoBox for Android（迁移起点警示） | 维护状态与风险 | `2026-11-21` 原仓库归档；原资料记录同名 Google Play 版本被第三方控制警告 | `data/clients/clients.json` / `SRC-05`（安全避坑记录） |

### 本站相关工具与延伸阅读

- [客户端选择器](/tools/client-selector/)：按设备组合、维护状态与配置需求快速缩小候选名单
- [兼容性检查器](/tools/compatibility-check/)：交叉核查 FlClash 与 34 家机场品牌的具体订阅等级
- [Clash Mi 客户端深度指南](/clients/clash-mi/)：若你需要覆盖 iOS/iPadOS 的五平台 Mihomo/YAML 方案
- [Clash Verge Rev 客户端指南](/clients/clash-verge-rev/)：若你的主力场景集中在 Windows/macOS/Linux 桌面端
- [Android 设备选型与保活指南](/devices/android/) 与 [多设备协同方案指南](/devices/multiple-devices/)
- [返回 28 款客户端知识中心](/clients/) 与 [订阅兼容性矩阵](/compatibility/)

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>FlClash 官方 GitHub 仓库现在到底是 chen08209/FlClash 还是 concord-net/FlClash？</summary>
<div class="ct-faq-body">依据本站资料库 SRC-05 于 2026-12-09 的入口核查，原仓库地址 chen08209/FlClash 访问时已重定向跳转至 concord-net/FlClash。旧地址仅保留用于识别早期教程，实际下载安装包前应确认浏览器最终落地在跳转后的官方 Release 页面，并核对校验值，避免误入同名仿冒 fork 仓库。</div>
</details>

<details class="ct-faq-item">
<summary>FlClash 支持 iPhone 或 iPad（iOS/iPadOS）吗？</summary>
<div class="ct-faq-body">不支持。依据本站 clients.json（SRC-05）档案记录，FlClash 覆盖的 4 个平台为 Windows、Android、macOS 与 Linux，不包含 iOS/iPadOS。如果主力设备包含 iPhone 或 iPad 并希望尽量延续 Mihomo 与 YAML 规则思路，可以优先对比五平台覆盖的 Clash Mi，或了解 Apple 生态内的 Shadowrocket 与 Stash。</div>
</details>

<details class="ct-faq-item">
<summary>FlClash 和 Clash Verge Rev、Clash Mi 的核心区别是什么？</summary>
<div class="ct-faq-body">三者在代理思路上都围绕 ClashMeta/Mihomo 与 YAML 配置生态展开，但平台覆盖和定位不同：FlClash 面向 Windows、Android、macOS、Linux 四平台统一体验（基于 ClashMeta）；Clash Verge Rev 专注 Windows、macOS、Linux 三大桌面端，更偏向桌面工作台与配置调优；Clash Mi 则覆盖包含 iOS/iPadOS 在内的五类平台，主打轻量统一 Mihomo/YAML 体验。</div>
</details>

<details class="ct-faq-item">
<summary>FlClash 和 Hiddify、Karing 相比该怎么选？</summary>
<div class="ct-faq-body">核心差异在于内核路线与订阅格式习惯。FlClash 面向 ClashMeta/Mihomo 与 YAML 订阅，适合已有 Clash 规则或机场明确提供 Clash 订阅的四平台用户；Hiddify（资料列 Xray、sing-box）与 Karing（sing-box，与 Clash Mi 同属 KaringX 组织）覆盖五类平台，更适合 sing-box 配置体系或多协议链接混合导入场景。具体性能表现取决于设备、规则集规模与网络环境，不能一概而论。</div>
</details>

<details class="ct-faq-item">
<summary>Android 手机安装 FlClash 应该选择哪个 ABI 的 APK？</summary>
<div class="ct-faq-body">近几年的绝大多数主流 Android 智能手机和平板应优先选择 arm64-v8a；只有确认系统本身为纯 32 位的老旧手机或低配电视盒子才选 armeabi-v7a；x86_64 仅用于模拟器或 x86 设备。若无法确认设备架构，可选择体积更大但兼容性兜底的 universal 通用包。有电脑时可用 adb shell getprop ro.product.cpu.abilist 只读确认真实架构。</div>
</details>

<details class="ct-faq-item">
<summary>FlClash 订阅更新成功但节点列表为空怎么排查？</summary>
<div class="ct-faq-body">首先在本地用纯文本编辑器查看拉取下来的配置文件（勿上传到公开网页），确认是否为包含 proxies: 区块的合法 YAML；如果返回的是 Base64 字符串或网页验证页，说明订阅接口格式不对，需更换机场提供的 Clash/Mihomo 专用链接。其次检查订阅中是否包含较新的协议（如 AnyTLS 或 VLESS/REALITY），旧内核版本可能无法解析而静默丢弃节点。</div>
</details>

<details class="ct-faq-item">
<summary>为什么开启自定义覆写规则后 FlClash 报错或规则不生效？</summary>
<div class="ct-faq-body">常见原因有三类：一是 YAML 缩进错误（混用 Tab 制表符而非半角空格）或重复键名；二是覆写里硬编码引用了上游订阅并不存在的策略组名称（如机场叫“主选择”而脚本写死“Proxy”）；三是规则顺序把新增域名放在了兜底 MATCH 规则之后导致永远无法命中。排查时先关闭全部覆写用原始订阅最小化测试，定位后再逐段还原。</div>
</details>

<details class="ct-faq-item">
<summary>桌面端用 FlClash 应该选系统代理还是 TUN 模式？</summary>
<div class="ct-faq-body">日常网页浏览和轻度办公建议优先从系统代理起步，它无需管理员/root 权限，排查也更直观。如果你需要让终端 CLI（如 git、curl、包管理器）、非代理感知桌面软件或 UDP 流量也按规则接管，再启用 TUN 虚拟网卡模式，但务必确保已绕过 192.168.0.0/16、10.0.0.0/8 等局域网私网网段与 .local 域名，避免影响 NAS、打印机与容器通信。</div>
</details>

<details class="ct-faq-item">
<summary>FlClash 在 Android 锁屏后自动断开，怎么设置后台保活？</summary>
<div class="ct-faq-body">这通常源于 Android Doze 休眠与国产定制 ROM 后台查杀，而非节点故障。建议逐项完成：将电池/省电策略改为无限制或允许完全后台行为、开启自启动与关联启动、在多任务界面将卡片加锁、保留前台常驻通知权限（Android 13/14+ 尤其关键），并排查系统“私密 DNS”是否与连接切换冲突。</div>
</details>

<details class="ct-faq-item">
<summary>资料库中是不是只有 3 家机场能配合 FlClash 使用？</summary>
<div class="ct-faq-body">不是。在 34 家收录品牌中，“客户端字段明确提及 Clash”的 3 家（光速云、小明 Cloud、快狸）仅代表现有资料字段覆盖情况，绝不代表市场上仅这 3 家支持 Clash。面向 FlClash 的兼容矩阵中，光速云与小明 Cloud 为 C 级；快狸为 D 级且 Clash/Shadowrocket 仅限一次性订阅，普通月付不可判支持；另有 4 家提及第三方订阅但未点名软件，以及 16 家现行 G 级待核实品牌。</div>
</details>

<details class="ct-faq-item">
<summary>隐形人、灵猫网络、SOGO云、闪跃、全球云、无忧链接、Firefly 可以导入 FlClash 吗？</summary>
<div class="ct-faq-body">隐形人、灵猫网络、SOGO云、闪跃、全球云这 5 家均为 F 级，资料明确说明采用专属客户端登录且不提供订阅链接，不能导入 FlClash。无忧链接与 Firefly 为 E 级，原始正文与汇总/宣传描述存在冲突，在得到服务商明确书面确认前同样不能按支持 FlClash 下单。</div>
</details>

<details class="ct-faq-item">
<summary>把 FlClash 的订阅链接放进云盘或公开 Gist 实现四设备同步安全吗？</summary>
<div class="ct-faq-body">不安全，强烈不建议。订阅链接中的 token 等同于可消耗流量的账号凭证，一旦公开或被第三方抓取，不仅会被盗刷流量，还可能触发多地并发风控导致封号。跨设备只应同步已完全脱敏的覆写规则片段与直连域名列表；真实订阅 URL 须通过端到端加密密码管理器或本地局域网安全传输，如怀疑泄露应立即在机场控制台重置订阅地址。</div>
</details>
