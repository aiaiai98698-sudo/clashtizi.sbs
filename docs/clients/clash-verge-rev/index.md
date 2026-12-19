---
seoTitle: "Clash Verge Rev 客户端指南：支持平台、内核条件与订阅核对"
description: "了解Clash Verge Rev的官方入口、Mihomo、Clash YAML、系统代理与TUN、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "Clash Verge Rev"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Clash Verge Rev","applicationCategory":"UtilitiesApplication","operatingSystem":"Windows、macOS、Linux","url":"https://clashtizi.sbs/clients/clash-verge-rev/","description":"Clash Verge Rev是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究Mihomo、Clash YAML、系统代理与TUN，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Clash Verge Rev 的官方上游下载入口是什么，它自带免费节点吗？","acceptedAnswer":{"@type":"Answer","text":"根据客户端知识库 SRC-05 记录，Clash Verge Rev 的官方上游仓库是 https://github.com/clash-verge-rev/clash-verge-rev（查阅备注 2026-12-09，状态 needs_verification）。它只是一款开源桌面图形客户端，本身不附送任何跨境节点、流量或机场订阅；任何宣称“内置永久免费节点/破解版”的安装包均属伪造风险。"}},{"@type":"Question","name":"Clash Verge Rev 和已停更的 Clash for Windows、Clash Party、Clash Nyanpasu 有什么区别？","acceptedAnswer":{"@type":"Answer","text":"Clash for Windows（CFW）是已停止维护的历史桌面软件；Clash Verge Rev、Clash Nyanpasu 与 Clash Party（原常用名 Mihomo Party，现保留为别名）则是各自独立维护的社区开源桌面客户端，界面实现、配置目录、覆写方式与发行包互不通用，不可混用目录直接覆盖。"}},{"@type":"Question","name":"为什么 Clash Verge Rev 界面白屏了，但浏览器有时还能继续走代理？","acceptedAnswer":{"@type":"Answer","text":"因为它采用 Tauri + 系统 WebView 外壳（Windows 用 WebView2、macOS 用 WKWebView、Linux 用 WebKitGTK）与独立 Mihomo Sidecar 内核进程分离的架构。界面白屏通常是前端渲染层或 WebView2 运行时异常，而负责真正转发流量的 Mihomo 内核仍在后台独立运行。"}},{"@type":"Question","name":"系统代理（System Proxy）、Service Mode 和 TUN 模式分别有什么区别？","acceptedAnswer":{"@type":"Answer","text":"系统代理只修改 OS 代理设置，仅覆盖遵循系统代理的浏览器和部分桌面应用；TUN 模式创建虚拟网卡并接管路由表，可覆盖命令行、游戏和不支持代理设置的程序；Service Mode 则是辅助提权守护进程，用于在不开管理员窗口的情况下代内核拉起 TUN，本身不决定代理规则。"}},{"@type":"Question","name":"为什么不建议同时开启 Clash Verge Rev TUN 和企业 VPN 或另一款代理客户端的 TUN？","acceptedAnswer":{"@type":"Answer","text":"两个虚拟网卡模式会同时修改操作系统默认路由表和 DNS 解析路径，产生严重的路由抢占与环路冲突，轻则内网资源断连或网页超时，重则整机失联。同一时刻仅应保留一个活跃的 TUN 接管，并在覆写中排除公司内网与局域网网段。"}},{"@type":"Question","name":"为什么直接修改导入的机场订阅 YAML 后，过一天配置全被还原了？","acceptedAnswer":{"@type":"Answer","text":"因为远端订阅自动刷新时会用服务端返回的最新 YAML 覆盖本地缓存源文件。正确做法是将个人自定义规则、fake-ip-filter 和 DNS 加固放进本地 Merge（YAML 合并覆写）或 Script（JavaScript 脚本覆写）中，让本地增强层在每次订阅更新后自动叠加。"}},{"@type":"Question","name":"Clash YAML 订阅导入不报错，但节点列表变空或数量明显变少，该先查什么？","acceptedAnswer":{"@type":"Answer","text":"优先排查两项：第一，当前订阅是否混入了旧版内核不支持的新协议（如 VLESS REALITY、Hysteria 2、SS-2022 或较新的 AnyTLS，如光速云待复核记录 gsy-20260819-23 中出现的 VLESS/AnyTLS 字段），检查 Mihomo 内核版本是否过旧；第二，先禁用全部本地 Merge/Script 覆写做纯净对照，确认是否脚本误删了 proxies 数组。"}},{"@type":"Question","name":"从旧版 Clash for Windows 迁到 Clash Verge Rev 后，命令行 git 或 curl 报错怎么处理？","acceptedAnswer":{"@type":"Answer","text":"这通常源于端口差异：旧版 CFW 常用 7890，而 Clash Verge Rev 常见默认 mixed-port 为 7897。先核对当前客户端监听端口，再同步更新终端环境变量（HTTP_PROXY/HTTPS_PROXY）、.gitconfig、.npmrc 或浏览器扩展里的硬编码端口，或按需在客户端内统一调整监听端口。"}},{"@type":"Question","name":"Windows 上 Clash Verge Rev 提示 Service Mode 安装或启动失败怎么办？","acceptedAnswer":{"@type":"Answer","text":"先确认客户端源自官方仓库，然后依次检查：是否通过了管理员提权弹窗、杀毒软件是否拦截或隔离了辅助服务文件、升级前是否残留旧版本僵尸服务。建议先在软件内卸载旧服务并彻底退出相关进程，再重新安装服务并检查安全软件拦截日志。"}},{"@type":"Question","name":"配置里的 external-controller 和 secret 应该如何设置才安全？","acceptedAnswer":{"@type":"Answer","text":"external-controller 必须严格绑定在本地回环地址 127.0.0.1:<端口>，严禁在未保护的局域网或公共 Wi-Fi 下写成 0.0.0.0:<端口>，同时应配置足够长度的随机 secret 密钥。否则同一局域网下的任意设备都能直接读取节点信息、查看连接记录甚至远程篡改分流规则。"}},{"@type":"Question","name":"本站 34 家机场品牌里，哪些能确定用于 Clash Verge Rev？","acceptedAnswer":{"@type":"Answer","text":"按 data/brands/brands.json 当前字段统计，客户端字段明确提及 Clash 的共有 3 家（仅代表资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash）：光速云（C 级，细节待核实）、小明 Cloud（C 级，细节待核实）与快狸（D 级，仅限一次性订阅，当前价格表无一次性档故普通月付不可判支持）。F 级 5 家（隐形人、灵猫网络、SOGO云、闪跃、全球云）明确仅限专属客户端无订阅链接，E 级 2 家（无忧链接、Firefly）描述冲突待核实。"}},{"@type":"Question","name":"升级 Clash Verge Rev 或 Mihomo 内核前应该备份哪些东西？","acceptedAnswer":{"@type":"Answer","text":"至少备份 6 项：当前主程序与 Mihomo 内核版本号及旧安装包、脱敏保存到密码管理器的订阅 URL、本地自定义 YAML 与 Merge/Script 覆写文件、关键开关状态截图（系统代理/TUN/Service Mode/监听端口）、依赖该端口的外部工具配置（终端环境变量/Git/IDE）以及确保当前无不可中断任务。升级后应保留旧备份观察 3 至 7 天。"}}]}]
---
# Clash Verge Rev 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>Clash Verge Rev是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究Mihomo、Clash YAML、系统代理与TUN，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `clash-verge-rev` |
| 平台范围 | Windows、macOS、Linux |
| 关联内核 | Mihomo |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | Clash YAML / YAML |
| 授权方式提示 | 开源项目或免费工具，请以官方许可证为准 |
| 资料来源入口 | <a href="https://github.com/clash-verge-rev/clash-verge-rev" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。
- <strong>独立研究重点：</strong>Mihomo、Clash YAML、系统代理与TUN
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 Clash Verge Rev 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)

## 官方仓库边界与跨系统安装前核验（Windows / macOS / Linux）

在搜索“Clash 桌面客户端”时，中文互联网依然充斥着大量过期教程、同名分叉项目以及二次打包站。对于计划部署 <strong>Clash Verge Rev</strong> 的用户，第一步不是急着点击下载按钮，而是把<strong>项目身份、发行渠道与系统架构边界</strong>核对清楚。依据本站客户端知识库（`data/clients/clients.json`，来源编号 `SRC-05`，查阅备注日期 2026-12-09，状态 `needs_verification`），Clash Verge Rev 的官方上游入口是 <a href="https://github.com/clash-verge-rev/clash-verge-rev" rel="noopener noreferrer" target="_blank">clash-verge-rev 官方 GitHub 仓库</a>，定位为面向 Windows、macOS 与 Linux 的开源桌面图形客户端（`licenseType: open_source_or_free_check`），核心研究主题为 <strong>Mihomo 内核、Clash YAML 配置、系统代理与 TUN 虚拟网卡</strong>。

需要特别说明的是，本站不编造未经逐一实时下载验证的具体最新小版本号、安装包字节大小或虚假实测跑分；所有具体安装包资产与系统最低版本要求，均应以打开上述官方仓库 Releases 页面时所列明的当期说明为准。在核验“下对没有”时，必须把它与历史上或同期活跃的四个易混对象区分开：

| 对象名称 | 与 Clash Verge Rev 的关系 | 典型辨识与避坑要点 |
|---|---|---|
| 旧版 <strong>Clash for Windows（CFW）</strong> | 已停止维护的历史桌面软件（非同一项目） | 网上大量标着“Clash 下载”的网盘包其实是停更 CFW 或其篡改包，且内置旧版内核不支持较新的 VLESS REALITY / Hysteria 2 / AnyTLS |
| 早期原版 Clash Verge | 历史上游项目，已淡出主流维护 | Clash Verge Rev 为社区延续维护的独立分支仓库；核对组织名是否为 `clash-verge-rev` 而非其他镜像或拼写变体 |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | 同为三大桌面端图形客户端（可横向比较对象） | 官方仓库为 `LibNyanpasu/clash-nyanpasu`；虽然配置管理思路相近，但界面实现、配置目录、内核切换策略与发行包互相独立 |
| [Clash Party](/clients/clash-party/) | 同为桌面端分支（原常用名 <strong>Mihomo Party</strong>） | 官方仓库为 `mihomo-party-org/clash-party`；不要把 Clash Party 的覆写参数或目录结构直接覆盖到 Clash Verge Rev 目录 |

选定官方仓库后，三大桌面操作系统在安装资产核验上各自存在关键门槛：

| 操作系统 | 安装前必查系统条件 | 常见发行资产形态（以官方当期页面为准） | 安装阶段的典型拦截点 |
|---|---|---|---|
| <strong>Windows</strong> | CPU 架构（主流 x64 / `amd64` vs ARM64 笔记本）；是否已具备系统 WebView2 运行时 | NSIS 安装包、MSI 或便携包（优先核对架构后缀） | 缺少 WebView2 导致打开白屏；杀毒软件或 Defender 误报隔离 Sidecar 内核文件；旧版 CFW 未清理残留端口 `7890` |
| <strong>macOS</strong> | 严格区分 <strong>Apple Silicon（M 系列 `aarch64` / `arm64`）</strong> 与 Intel（`x86_64`）；检查 macOS 版本 | 对应芯片架构的 `.dmg` 镜像 | 首次运行触发 Gatekeeper 未签名/来源警告，须先确认包哈希确系官方仓库后再按系统安全机制核准；勿混装芯片架构包 |
| <strong>Linux</strong> | 发行版包管理体系（Debian/Ubuntu/Fedora/Arch）、桌面环境与 WebKitGTK 依赖、CPU 架构 | `.deb`、`.rpm` 或 `.AppImage` 等常见形态 | 无头服务器环境不适合直接跑桌面 GUI（可改评估 [v2rayA](/clients/v2raya/)）；缺少依赖库或未配置 `tun`/授权导致虚拟网卡无法启用 |

再次重申底线：<strong>Clash Verge Rev 本身只是一款本地网络配置与代理管理软件，不附送任何节点、订阅或机场流量</strong>。任何打着“Clash Verge Rev 破解VIP版”“内置永久免费高速节点”旗号的安装包均为高危伪造软件，绝不可运行。

## Tauri / WebView2 架构与 Mihomo 内核的职责解耦

很多桌面用户对 Clash Verge Rev 有个误解：认为它像一个单体大程序一样“既画界面又发流量”。从软件工程角度看，它采用典型的<strong>前后端分离 + Sidecar（边车）内核进程</strong>架构，由三个职责清晰、可以独立崩溃或独立升级的模块组成。

```text
+-------------------------------------------------------------------+
|  [模块 A] Tauri 桌面外壳 + 系统 WebView 渲染层                     |
|  Windows: WebView2 | macOS: WKWebView | Linux: WebKitGTK          |
|  负责：窗口界面、订阅列表、Merge/Script 编辑器、节点测速按钮展示    |
+-------------------------------------------------------------------+
                │  本地 IPC / HTTP 控制接口 (external-controller)
                │  常见本地监听 127.0.0.1:9097 或配置指定端口 + secret
                ▼
+-------------------------------------------------------------------+
|  [模块 B] Mihomo 代理内核进程 (独立二进制 Sidecar)                 |
|  负责：解析最终合并后的 YAML、DNS 分流、规则匹配、TLS/QUIC 握手     |
|  监听本地 mixed-port (常见默认或常见配置 7897 / 7890)              |
+-------------------------------------------------------------------+
                ▲
                │  可选提权通道 (仅 TUN / 虚拟网卡 / 高权路由操作需要)
+-------------------------------------------------------------------+
|  [模块 C] Service Mode 辅助服务 (系统后台常驻守护进程)             |
|  负责：在不以管理员身份长期运行 GUI 的前提下，代内核拉起 TUN 网卡   |
+-------------------------------------------------------------------+
```

拆解这三个模块后，三个令人困惑的日常现象就立刻说得通了：

第一，<strong>为什么窗口白屏、打不开或界面卡死，但浏览器有时还能继续翻墙？</strong> 因为界面渲染归模块 A（Tauri + WebView2/WebKit）负责，而实际流量转发归模块 B（Mihomo 进程）负责。如果 Windows 的 WebView2 运行时损坏或显卡硬件加速冲突，可能仅仅是前端面板渲染失效，后台内核进程仍在监听代理端口继续工作；反之，如果杀毒软件把 Mihomo 二进制文件移入隔离区，界面本身能正常打开，但所有测速都会超时、系统代理开启后全部网页断网。

第二，<strong>为什么相比传统 Electron 壳客户端，Tauri 架构通常在内存基线上更轻量？</strong> 因为 Electron 需要在安装包里完整内置一套 Chromium 浏览器内核，而 Tauri 直接复用操作系统原生的 WebView 组件（Windows 上的 WebView2、macOS 上的 WKWebView、Linux 上的 WebKitGTK）。不过这种设计也带来一个工程权衡：不同用户机器上的系统 WebView 版本与显卡驱动状态参差不齐，因此少数精简版 Windows 系统会比 Electron 应用更容易遇到“缺少 WebView2 运行库”或“白屏”问题。

第三，<strong>为什么软件更新和内核更新不是一回事？</strong> Clash Verge Rev 负责的是外壳交互、配置覆写引擎和调用逻辑，而 VLESS REALITY、Hysteria 2、SS-2022 或较新的 AnyTLS 协议解析能力完全取决于内嵌或用户选用的 <strong>Mihomo 内核二进制版本</strong>。若订阅里新增了较新协议节点导致“导入后节点数变少”，排查重点应当落在内核版本与官方更新日志，而不是反复重置界面皮肤或重装语言包。

## 系统代理、服务模式（Service Mode）与 TUN 虚拟网卡深度对比

在 Clash Verge Rev 主面板里，新手最容易同时乱点两个开关：<strong>System Proxy（系统代理）</strong> 和 <strong>TUN Mode（虚拟网卡模式）</strong>，顺带还要面对一个让人摸不着头脑的 <strong>Service Mode（服务模式）</strong>。这三者不是“低中高三档速度加速”，而是<strong>三种完全不同的流量接管层位与权限机制</strong>。

```text
[路径一：System Proxy（系统代理）]
浏览器 / 支持系统代理的应用 ──► 读取 OS HTTP/SOCKS 设置 (127.0.0.1:7897) ──► Mihomo 内核 ──► 远端节点
终端命令行 / 游戏 / 部分 UWP / 忽略代理的程序 ──────────────────────────► 直接绕过本地网卡直连（不经代理）

[路径二：TUN Mode（虚拟网卡透明接管）]
几乎所有应用 (浏览器 / CLI / Git / Docker / 游戏 / 桌面客户端)
        │  产生原始 IP/UDP/TCP 数据包
        ▼
操作系统路由表 ──► 虚拟网卡 (Wintun / utun / tun) ──► Mihomo 内核 (含 Sniffer 与 Fake-IP DNS) ──► 远端节点
```

下表给出三种机制在工程行为、权限要求、副作用与适用场景上的精确对照。

| 维度 | 系统代理（System Proxy） | 服务模式（Service Mode） | TUN 模式（虚拟网卡） |
|---|---|---|---|
| 本质定位 | 修改操作系统网络设置中的 HTTP/SOCKS 代理地址 | <strong>提权辅助守护进程</strong>（自身不直接决定是否走代理） | 创建系统级虚拟网卡并接管路由表流量 |
| 流量覆盖范围 | 仅限遵循系统代理设置的应用（多数浏览器、部分桌面 App） | 为内核提供创建虚拟网卡与修改系统路由所需的特权能力 | 几乎覆盖整机全部 TCP/UDP 应用（含 CLI、不读系统代理的桌面软件） |
| 管理员权限需求 | 普通用户权限即可开关 | 安装与启动服务时需一次系统提权（Windows UAC / macOS 授权） | 需要管理员权限或通过 <strong>Service Mode</strong> 代为提权运行 |
| DNS 接管与防泄漏 | 较弱；部分应用仍可能先行在本地发起明文 DNS 请求 | 不适用 | 较强；配合内核 `dns` 模块（常见 `fake-ip`）统一接管域名解析 |
| 典型副作用与风险 | 若软件异常崩溃或强杀进程，OS 系统代理设置可能残留，导致关闭软件后反而无法上网 | 若版本升级时旧服务与新主程序通信协议不匹配，会出现“核心启动失败”或状态标红 | 可能与企业 VPN、Docker 网桥、虚拟机网卡、局域网投屏或另一款代理 TUN 发生路由冲突 |
| 推荐开启时机 | 日常办公、网页浏览、开发工具可显式配置代理端口时的首选 | 仅当你确定需要免管理员弹窗长期启用 TUN 时安装 | 明确需要代理命令行工具、UDP 应用或不支持代理设置的桌面软件时开启 |

两条硬性工程纪律务必牢记：第一，<strong>不要在同一台电脑上同时开启两个软件的 TUN 模式</strong>（例如同时开 Clash Verge Rev TUN 与企业 SSL VPN 或另一款代理客户端 TUN），两者会互相争夺默认路由表与 DNS，轻则网页转圈、重则整机失联。第二，<strong>非必须时不要同时把未知公司内网/NAS 网段无脑塞入 TUN</strong>；若确需开启 TUN，应在配置覆写里提前维护好局域网网段排除（如 `route-exclude-address` 或直连规则），确保打印机、路由器后台与本地 SSH 通信不受影响。关于系统代理与虚拟网卡更通用的原理，可延伸查阅本站 [TUN 模式指南](/guides/tun/) 与 [DNS 分流指南](/guides/dns/)。

## Clash YAML 核心结构精讲（通用概念示例，非品牌订阅）

即便日常只是导入机场订阅链接，懂一点 <strong>Clash YAML</strong> 的顶层结构也能让你在 30 秒内看穿配置报错、节点丢失与 DNS 异常。下面提供一段<strong>完全脱敏的通用概念示例</strong>（使用 RFC 保留测试域名与占位参数，<strong>绝非任何机场品牌的真实订阅内容</strong>），用于逐块讲解 Mihomo 内核读入的六大核心段落。

```yaml
# 通用概念示例：仅用于演示 Mihomo/Clash YAML 字段职责，非真实可用订阅
mixed-port: 7897                  # 本地混合代理监听端口（同时支持 HTTP 与 SOCKS5）
allow-lan: false                  # 仅本机使用；设为 true 前必须评估局域网安全风险
bind-address: "127.0.0.1"         # 严格绑定本地回环，禁止无保护暴露给公网网卡
mode: rule                        # rule(规则分流) / global(全局) / direct(直连)
log-level: info                   # 排障时可临时改为 debug，日常建议 info 或 warning
external-controller: 127.0.0.1:9097  # 本地控制 API 地址，严禁无密钥写 0.0.0.0
secret: "REPLACE_WITH_STRONG_RANDOM_TOKEN"

sniffer:                          # 流量嗅探：从 TLS SNI / HTTP Host 还原域名供规则匹配
  enable: true
  sniff:
    TLS:
      ports: [443, 8443]
    HTTP:
      ports: [80, 8080-8880]

dns:
  enable: true
  enhanced-mode: fake-ip          # 常见增强模式；遇到特殊软件兼容问题需结合 filter 排除
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"                # 防止系统校时域名被 fake-ip 干扰引发 TLS/VMess 故障
  nameserver:
    - https://dns.alidns.com/dns-query
  fallback:
    - https://1.1.1.1/dns-query

proxies:                          # 单个代理节点列表（实际参数由订阅源动态下发）
  - name: "示例-节点A"
    type: vless                   # 仅作语法示意：实际可能为 ss / trojan / vmess / hysteria2 等
    server: proxy-a.example.com
    port: 443
    uuid: 00000000-0000-0000-0000-000000000000
    tls: true

proxy-groups:                     # 策略组：决定界面上能点选的分组与自动测速逻辑
  - name: "节点选择"
    type: select
    proxies:
      - "自动优选"
      - "示例-节点A"
      - DIRECT
  - name: "自动优选"
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    proxies:
      - "示例-节点A"

rule-providers:                   # 外部规则集引用（避免单个 YAML 膨胀到数万行）
  private-domain:
    type: http
    behavior: domain
    url: "https://rules.example.org/private.yaml"
    path: ./ruleset/private.yaml
    interval: 86400

rules:                            # 自上而下按顺序匹配，命中第一条即终止！
  - RULE-SET,private-domain,DIRECT
  - DOMAIN-SUFFIX,example.org,节点选择
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,节点选择                # 兜底规则：必须放在最后一行
```

阅读或审计这份结构时，有四个工程细节直接决定你的日常体验：

1. <strong>`rules` 是严格“自上而下、首条命中即停止”的</strong>。如果你把一条宽泛的 `MATCH` 或高优先级 `DOMAIN-SUFFIX` 放在了公司内网直连规则之上，后面的直连规则永远不会被执行。同时，`IP-CIDR` 规则末尾的 `no-resolve` 参数非常关键——它告诉内核“如果当前请求还是域名且尚未解析，不要为了匹配这条 IP 规则而提前在本地触发 DNS 查询”，这能有效降低国内明文 DNS 抢答与泄漏风险。
2. <strong>`proxy-groups` 中的四种常见类型各有适用边界</strong>：`select` 为手动选择；`url-test` 为定期探测最低延迟并自动切换（适合容忍偶发切换的浏览场景，但在需要固定出口 IP 的 AI 或银行会话中容易引发风控验证）；`fallback` 仅在当前主节点失效时才切往备用节点（适合办公会话稳定优先）；`load-balance` 则将请求分散到多个节点（<strong>不适合需要同一会话保持相同出口 IP 的网站</strong>）。
3. <strong>`dns.enhanced-mode: fake-ip` 与 `fake-ip-filter` 是一对孪生设计</strong>。Fake-IP 会给待查域名先返回一个 `198.18.x.x` 保留网段虚拟地址，极大加快应用首包响应并减少远端域名抢答；但对于系统校时（NTP）、局域网发现（`.lan` / `.local`）、某些企业客户端以及依赖真实 IP 校验的服务，必须通过 `fake-ip-filter` 放行真实解析，否则会出现“时钟同步失败 → 证书校验失败 → 节点全部超时”的连锁反应。
4. <strong>`sniffer`（域名嗅探）解决的是“应用直接连接 IP 时域名规则失效”的痛点</strong>。某些桌面应用自带内置 DNS 或缓存了真实 IP，发给 TUN 网卡的流量里没有域名信息；开启 `sniffer` 后，内核会在 TLS 握手初期读取明文 SNI 或 HTTP Host 头部，从而重新让基于域名的分流规则精准生效。同时需要注意，YAML 语法<strong>绝对禁止使用 Tab 制表符缩进</strong>，只能用统一空格（通常 2 个空格）。

## Merge 与 Script 配置增强模式：让本地覆写无惧订阅更新

很多刚从简单客户端转来的用户都有过同样的崩溃经历：辛辛苦苦花了半小时打开机场订阅对应的 YAML 文件，往里面加了十几条办公域名直连规则、改了 `fake-ip-filter`、加了 DNS 排除项，结果第二天机场订阅自动刷新，<strong>所有手工修改被远端配置覆盖得一干二净</strong>。

Clash Verge Rev 解决这个问题的标准工程机制，是把“远端订阅基线”与“本地增强层”彻底解耦，通过 <strong>Merge（YAML 合并覆写）</strong> 与 <strong>Script（JavaScript 脚本覆写）</strong> 两种模式，在每次订阅更新或配置加载时动态叠加你的个人规则。这意味着远端机场可以随时增删节点、更换域名，而你的个性化分流与安全加固永远稳固保留。

| 增强机制 | 适用复杂度 | 典型用途 | 核心优点 | 常见踩坑点 |
|---|---|---|---|---|
| <strong>直接修改订阅源文件</strong> | 禁止推荐 | 仅限临时断网排障验证 | 立即见效 | <strong>订阅一更新就被全部清空</strong>，且难以对比差异与回滚 |
| <strong>全局 / 局部 Merge（YAML 合并）</strong> | 中低（绝大多数用户首选） | 前置/后置规则注入（如内网直连、特定 AI 域名分流）、覆盖 `dns`、`sniffer`、`fake-ip-filter` 参数 | 语法直观、静态可读、误伤面小 | 若把整个数组字段直接覆写（而非使用扩展前缀如 `prepend-rules` 等），可能会意外清空原订阅自带的全部规则 |
| <strong>Script（JavaScript 动态脚本）</strong> | 高（进阶运维用户） | 按正则批量清洗节点、动态注入多个自定义策略组、多订阅字段标准化、按区域自动构建 `fallback` 组 | 逻辑表达能力极强，可做条件判断与去重 | 脚本若引用了不存在的组名或返回畸形对象会导致整份配置校验失败；<strong>严禁直接粘贴运行来源不明的远程 JS 覆写脚本</strong> |

下面以脱敏概念示例展示一个典型的<strong>局部 Merge 增强思路</strong>（注：不同版本的 Clash Verge Rev 在扩展覆写键名与 UI 分页入口上可能存在细微演进，请以当前版本编辑器内官方提示与文档为准；核心理念永远是“前置插入 + 定向覆写”而非全量替换）：

```yaml
# 通用概念示例：展示如何在不改动远端订阅正文的前提下安全叠加规则与 DNS 排除
# （具体增强键名如 prepend-rules / profile 合并策略请对照当前版本官方文档核验）
sniffer:
  enable: true

dns:
  fake-ip-filter:
    - "*.internal.example"
    - "nas.local"
    - "time.*.com"

# 思路示例：将公司内网与特定工具强制前置直连，将 AI 域名指向稳定手动组
prepend-rules:
  - DOMAIN-SUFFIX,internal.example,DIRECT
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - DOMAIN-SUFFIX,openai.com,节点选择
```

对于需要使用 <strong>Script 覆写</strong> 的进阶用户，请严格遵循三条“防御式编程”准则：第一，修改数组前先用 `Array.isArray(...)` 判断字段存在且非空，避免对 `undefined` 执行 `push`/`unshift` 导致整个订阅直接解析失败；第二，动态创建指向某个策略组的规则前，先校验该策略组名称确实存在于 `config['proxy-groups']` 中，否则 Mihomo 内核会在启动检查阶段拒绝加载并报策略组不存在；第三，在 Merge/Script 生效后，利用客户端自带的配置预览或日志面板核查<strong>最终合并后的配置结果</strong>（确保 `external-controller` 仍绑定回环、兜底规则 `MATCH` 仍位于最后一行、没有重复端口）。

```javascript
// 通用概念示例：防御式 JavaScript 覆写思路（非绑定特定版本的完整模板）
function main(config) {
  if (!config || typeof config !== "object") return config;

  // 1. 仅在数组存在时安全前置内网直连规则，防止破坏原订阅规则顺序
  const localDirectRules = [
    "DOMAIN-SUFFIX,internal.example,DIRECT",
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve"
  ];
  if (Array.isArray(config.rules)) {
    config.rules = [...localDirectRules, ...config.rules];
  } else {
    config.rules = localDirectRules;
  }

  // 2. 保护本地控制接口：严禁意外暴露到公网网卡
  if (typeof config["external-controller"] === "string" &&
      config["external-controller"].startsWith("0.0.0.0:")) {
    config["external-controller"] =
      config["external-controller"].replace("0.0.0.0:", "127.0.0.1:");
  }

  // 3. 安全补充 DNS fake-ip 过滤项（去重）
  if (config.dns && typeof config.dns === "object") {
    const existing = Array.isArray(config.dns["fake-ip-filter"])
      ? config.dns["fake-ip-filter"]
      : [];
    const mustBypass = ["*.lan", "*.local", "time.*.com"];
    config.dns["fake-ip-filter"] = [...new Set([...existing, ...mustBypass])];
  }
  return config;
}
```

如果导入一份机场订阅后发现每次开启本地 Script 都提示脚本错误，请立即采用“二分定位法”：先将 Script 与 Merge 全部禁用，确认纯净远端订阅能否正常启动；若纯净订阅可用，说明问题百分百出在本地增强脚本的语法、空值访问或不存在的策略组引用上，再逐块恢复调试即可。

## 办公与开发场景的终端代理衔接：不强开 TUN 也能覆盖 CLI

很多开发者在打开系统代理后发现一个常见怪象：浏览器已经能顺畅访问海外文档，但终端里的 `git clone`、`curl`、`npm` 或 `pip` 却依然报连接超时。原因非常简单——<strong>绝大多数命令行工具默认不读取操作系统的图形界面系统代理设置</strong>，它们只认环境变量或自身配置文件。

如果你不希望为了偶尔拉取代码而长期开启权限更重、容易与企业 VPN 或 Docker 冲突的 TUN 模式，完全可以通过“<strong>系统代理 + 按需注入本地端口环境变量</strong>”实现更可控、可随时撤回的精准衔接。以 Clash Verge Rev 常见的 `7897` 混合端口为例（若你自定义了 `7890` 或其他端口，请同步替换）：

- <strong>macOS / Linux Shell 临时开关（当前终端会话有效）</strong>：在终端按需执行 `export HTTPS_PROXY=http://127.0.0.1:7897 HTTP_PROXY=http://127.0.0.1:7897 ALL_PROXY=socks5://127.0.0.1:7897`；退出代理时执行 `unset HTTPS_PROXY HTTP_PROXY ALL_PROXY`。同时务必配合 `NO_PROXY=localhost,127.0.0.1,192.168.0.0/16,10.0.0.0/8,.local`，防止本地开发服务和内网接口请求被绕进代理内核引发 502 错误。
- <strong>Windows PowerShell 临时会话</strong>：在当前窗口设置 `$env:HTTP_PROXY="http://127.0.0.1:7897"` 与 `$env:HTTPS_PROXY="http://127.0.0.1:7897"`，关闭窗口即自动失效，不会污染全局系统环境。
- <strong>Git / 包管理器局部代理与端口一致性检查</strong>：很多人从旧版 Clash for Windows 迁移到 Clash Verge Rev 后，命令行工具之所以突然全部报“连接被拒绝”，正是因为 `.gitconfig`、`~/.npmrc` 或 IDE 设置里仍硬编码着旧端口 `7890`。遇到此类报错时，先用排查命令确认实际监听端口与软件设置一致，再决定是统一改到 `7897`，还是在 Clash Verge Rev 里将 `mixed-port` 改回 `7890`。
- <strong>本地开发与多开测试的端口规划</strong>：在同时运行 Docker 容器、虚拟机、IDE 调试器与浏览器代理插件时，强烈建议为代理客户端固定一个独一无二且不与常用开发端口撞车的混合端口，并避免把 `ALL_PROXY` 永久写入全局系统环境变量——一旦客户端处于关闭状态，全局残留环境变量会导致各类命令行更新、软件授权校验和本地工具集体瘫痪。

对于确实需要接管无法识别环境变量的桌面软件（如部分原生游戏客户端、跨国会议工具或闭源桌面应用），再单独评估开启 <strong>Service Mode + TUN</strong>，并在 Merge 覆写里显式放行公司内网域名、企业 VPN 网段与本地开发子域，把影响面收敛到最小。

## 从旧版 Clash for Windows 迁移与桌面端同类客户端横向对比

大量用户接触 Clash Verge Rev 的直接动因，是原本使用的旧版 Clash for Windows（CFW）早已停止维护，且其内置旧核心无法解析新协议订阅。完成从 CFW 的平滑迁移，核心在于映射清四个“代际差异点”：

| 迁移维度 | 旧版 Clash for Windows（停更） | Clash Verge Rev（Mihomo 生态） | 迁移时的实操检查点 |
|---|---|---|---|
| 底层代理内核 | 旧版 Clash 原核（或手动替换旧 Meta） | <strong>Mihomo</strong> 内核 | 旧订阅若含 VLESS REALITY、Hysteria 2、SS-2022 或 AnyTLS，迁入后需确认内核版本支持并重测节点完整性 |
| 配置覆写方式 | Parsers / Mixin | <strong>Merge / Script</strong> 扩展覆写 | 切勿把旧 Mixin 文本原样照搬，应逐段拆解为本地 YAML Merge 或校验后的 JS Script，并重验策略组引用 |
| 默认监听端口习惯 | 常见 `7890` | 常见 `7897`（可自定义调整） | 若你的终端环境变量、Git 代理、浏览器扩展（如 SwitchyOmega）硬编码了 `7890`，迁移后需同步修改端口或按需在客户端统一端口 |
| GEO 分流数据库 | 早期 `Country.mmdb` | Mihomo 生态常用 GeoIP/GeoSite（如 `geoip.dat`、`geosite.dat` 或 `.mrs` 规则集） | 检查本地离线规则文件更新状态，避免 `GEOSITE` 或 `GEOIP` 规则因数据库缺失报错 |

如果你正在评估除了 Clash Verge Rev 之外还有哪些桌面替代方案，下表严格基于 `data/clients/clients.json` 档案特征与研究焦点，提供面向五大主流桌面客户端的<strong>中性横向对比（不代表性能排名）</strong>：

| 对比维度 | Clash Verge Rev | [Clash Nyanpasu](/clients/clash-nyanpasu/) | [FlClash](/clients/flclash/) | [Clash Party](/clients/clash-party/)（原 Mihomo Party） | [v2rayN](/clients/v2rayn/) |
|---|---|---|---|---|---|
| 覆盖平台（按档案） | Win / macOS / Linux | Win / macOS / Linux | Win / macOS / Linux / <strong>Android</strong> | Win（原资料）；macOS/Linux 按发行版核对 | Win / macOS / Linux |
| 档案内核与格式特征 | Mihomo；Clash YAML | 原资料记桌面配置管理与多内核（按版本核对） | 基于 ClashMeta；四端统一体验 | Mihomo 生态分支；更名自 Mihomo Party | <strong>Xray + sing-box</strong>；支持 sing-box 格式 |
| 官方仓库核验要点 | `clash-verge-rev/clash-verge-rev` | `LibNyanpasu/clash-nyanpasu` | 原 `chen08209/FlClash` <strong>已跳转</strong>至 `concord-net/FlClash` | `mihomo-party-org/clash-party`（保留旧名别名） | `2dust/v2rayN`（注意与 Android 端 `v2rayNG` 区分） |
| 核心定位差异 | 聚焦 Mihomo、YAML 规则、Merge/Script 与 TUN 的主力桌面工具 | 侧重桌面配置增强、内核管理与迁移体验 | 唯一同时覆盖桌面三端 + Android 的 ClashMeta 系客户端，跨端心智统一 | 侧重覆写体验；搜索历史资料需兼顾新旧名称 | 偏重多核心、单节点列表与 Base64 URI/sing-box 混合管理 |
| 适合切换的场景 | 已有标准 Clash YAML 订阅，追求清晰规则与脚本覆写 | 希望比较不同多内核管理界面与迁移工作流 | 希望电脑与安卓手机使用同一款软件界面与操作逻辑 | 习惯 Clash Party 分支的覆写与交互习惯 | 机场下发的是 Base64 URI/VLESS 单节点而非完整 Clash YAML，或需切换 Xray/sing-box 内核 |

选型提示：如果你手中已经同时拥有 Android 设备和桌面电脑，且非常在意界面一致性，[FlClash](/clients/flclash/) 是强有力的候选；如果你的订阅仅提供纯节点 URI 列表而无规则模板，[v2rayN](/clients/v2rayn/) 通常比严格依赖完整 YAML 的 Mihomo 前端更省心；而如果你主力在桌面端深度维护 Clash YAML 规则、DNS 与 TUN，Clash Verge Rev 依然是资料最丰富、概念路径最清晰的选择之一。

## 真实高频故障排查矩阵（从现象直达根因与验证动作）

在桌面代理日常运维中，90% 的故障都集中在以下九类明确场景。排查时请遵循<strong>“先看日志与进程，再查格式与端口，最后怀疑机场节点”</strong>的顺序，切勿一上来就卸载重装或清空全部订阅。

| 故障现象 | 高概率根因层 | 具体工程原因 | 一步到位验证与处理动作 |
|---|---|---|---|
| Windows 打开软件<strong>完全白屏或闪退</strong> | GUI 渲染层（模块 A） | WebView2 运行时缺失/损坏、显卡硬件加速冲突、非官方残缺包 | 检查 Windows 是否安装 Microsoft Edge WebView2 Runtime；确认安装包来自官方仓库且与 CPU 架构匹配（x64 vs ARM64） |
| 开启 TUN 提示 <strong>Service Mode 安装或启动失败</strong> | 提权服务层（模块 C） | 缺少管理员授权、杀毒软件拦截服务注册、旧版本遗留僵尸服务与新版本冲突 | 先在软件内卸载旧服务并完全退出程序（含任务管理器检查残留进程），再以官方指引重装服务并检查安全软件拦截日志 |
| <strong>导入订阅报错 / YAML parse error</strong> | 订阅格式层 | 订阅返回的是 HTML 登录/验证页、Base64 URI、sing-box JSON，或手动编辑混入了 Tab 制表符/错误缩进 | 在无痕浏览器检查响应体前几行（正常 YAML 应含 `proxies:` 等键）；确认不是链接过期或域名被污染；用专业编辑器开启不可见字符查缩进 |
| <strong>端口冲突（常见 7897 / 7890 / 9097）</strong> | 本地网络层 | 旧版 CFW、另一款代理软件、本地开发服务或上次异常退出的 Mihomo 进程仍占用目标端口 | 检查系统残留进程（Windows `netstat -ano`、macOS/Linux `lsof -i :7897`）；彻底结束旧进程或在设置中调整为未占用端口 |
| <strong>导入成功不报错，但节点列表为空或明显变少</strong> | 内核与协议层（模块 B） | 订阅含较新协议（如 VLESS REALITY、Hysteria 2、SS-2022、AnyTLS）而当前 Mihomo 内核过旧；或 Merge/Script 误删了 `proxies` 数组 | 查看客户端内核版本号与日志中的忽略/未知字段警告；先关闭全部本地 Merge/Script 覆写做最小对照测试 |
| <strong>测速全部超时（Timeout），但换手机正常</strong> | 协议/系统时钟层 | 本机系统时间偏差过大（影响 VMess 鉴权与 TLS/Trojan 证书验证）；杀毒软件/防火墙拦截 Mihomo 出站；或本地网络限速 UDP/QUIC（影响 Hysteria 2） | 开启操作系统自动同步网络时间；临时切换至 TCP 类协议节点验证；检查防火墙是否允许 Mihomo 核心程序联网 |
| <strong>软件关闭后，浏览器彻底无法上网</strong> | 系统代理残留层 | 此前异常强杀进程或关机，系统代理设置仍指向已关闭的 `127.0.0.1:7897` | 打开系统网络设置，手动关闭“使用代理服务器”（Windows）或清除 Web/HTTPS/SOCKS 代理勾选项（macOS） |
| <strong>开启 TUN 后打不开公司内网、NAS 或打印机</strong> | 路由与 DNS 层 | Fake-IP 劫持了内网域名（`.lan` / `.local`），或局域网网段流量被误送入虚拟网卡 | 在覆写中补充 `fake-ip-filter` 与局域网 `IP-CIDR` 直连规则（加 `no-resolve`）；检查企业 VPN 与 TUN 是否发生默认路由抢占 |
| <strong>杀毒软件提示木马并导致核心消失</strong> | 安全软件误报/供应链 | 代理核心具备网络转发与虚拟网卡特性易触发启发式误报；<em>但也可能是真下到了被篡改的第三方假包</em> | <strong>首先复核安装包来源与 SHA-256 是否确系官方仓库</strong>；仅在百分百确认源自官方后，才评估将核心目录加入受信任排除项 |

若上述排查仍未定位，请打开 Clash Verge Rev 的日志面板，将日志级别临时调至 `debug` 并复现一次请求，重点抓取包含 `error`、`dial`、`failed`、`timeout` 或 `dns` 的单行报错（分享求助前务必<strong>打码订阅 URL、节点服务器域名、密码、UUID 与 `secret`</strong>）。你也可以结合本站 [配置导入排障](/diagnostics/config-import/)、[订阅拉取失败排障](/diagnostics/subscription-failed/) 与 [连接超时排障](/diagnostics/timeout/) 做交叉定位。

## 安全加固清单：保护控制接口、订阅凭证与本地规则链

代理客户端拥有整机流量调度权，部署完毕后花三分钟完成安全加固，能拦住绝大多数局域网横向攻击与凭证泄漏风险。以下五项检查建议作为每次安装或迁移后的强制动作：

1. <strong>锁死控制接口 `external-controller` 并启用强 `secret`</strong>：确认配置中 `external-controller` 绑定的是 `127.0.0.1:<端口>` 而<strong>绝非 `0.0.0.0:<端口>`</strong>，并配置足够长度的随机 `secret` 访问密钥。如果曾经在公用 Wi-Fi、校园网或公司办公网下无密钥暴露过控制端口，任何同网段设备都能直接通过网页面板查看你的全部节点配置、实时连接域名记录甚至远程切换分流规则将流量劫持至恶意代理。
2. <strong>审慎管理 `allow-lan` 局域网共享开关</strong>：仅当你在完全信任的家庭局域网内、且明确需要让另一台手机/电视借用电脑代理时才临时打开 `allow-lan`；办公笔记本外出连接酒店、咖啡厅或公共 Wi-Fi 前务必关闭，同时在系统防火墙限制代理端口入站访问来源。
3. <strong>将订阅 URL 视同银行卡密码级别对待</strong>：机场订阅链接通常内置个人身份令牌（Token），一旦被复制发到公开群聊、GitHub 公开仓库、在线 YAML 格式化网站或公共“订阅转换站”，他人就能直接导入并耗尽你的月度流量，甚至反向关联个人账号。若怀疑泄漏，请立即在机场后台重置订阅链接并更新客户端。
4. <strong>拒绝来源不明的远程 Merge / Script 覆写代码</strong>：JavaScript 覆写脚本与远程规则集链接具有极高的流量控制权。一条恶意前置规则就能把你的银行、邮箱或开发仓库域名悄悄重定向至中间人节点。只引入自己读懂并审查过逻辑的本地规则，外部规则集仅选用长期透明维护的公开来源。
5. <strong>保持客户端、Mihomo 内核与操作系统安全补丁同步</strong>：尤其是内核涉及 TLS 校验、HTTP/SOCKS 解析与本地控制 API 的修复更新。切勿为了“界面顺手”而长期停留在两三年前存在已知漏洞的历史版本上。

## 机场品牌订阅兼容核查（基于 34 家资料库与披露说明）

回到本站核心准则——<strong>先看设备，再选订阅</strong>。即便你把 Clash Verge Rev 调校得再完善，前提仍是所选机场品牌真正开放了兼容的 Clash YAML / Mihomo 订阅权限。以下严格基于 `data/brands/brands.json`（共 34 家品牌实体：30 家在库待实时核验品牌 + 4 家历史档案），梳理各等级品牌与 Clash Verge Rev 的兼容边界：

| 兼容等级 | 品牌名单 | 对 Clash Verge Rev 用户的真实可用性判断 | 必须核验的限制与风险 |
|---|---|---|---|
| <strong>C 级（直接点名 Clash）</strong> | [光速云](/brands/guangsuyun/)、[小明 Cloud](/brands/xiaoming-cloud/) | 资料 `clientSummary` 字段明确提及 Clash（与 Shadowrocket）订阅，属于资料层可优先核查对象 | 具体 OS 版本、套餐档位差异及是否包含最新协议仍需在购买页确认；当前无本站独立长期实测背书 |
| <strong>C 级（泛指第三方订阅）</strong> | [大佬云](/brands/dalaoyun/)、[速界](/brands/speedworld/)、[光年梯](/brands/guangnianti/)、[可信云](/brands/kexinyun/) | 资料提及支持第三方订阅/客户端，但未逐一点名 Clash | 付款前需向品牌确认是否下发标准 Clash YAML / Mihomo 格式订阅 |
| <strong>D 级（条件受限）</strong> | [快狸](/brands/kuaili/) | 资料明确自研客户端为主，<strong>Clash 与 Shadowrocket 仅限一次性订阅</strong> | 本站当前提取的快狸价格表仅含月付 50GB–1TB 与年付 30GB，缺少一次性价格表；<strong>普通月付/年付用户不能据此认定支持 Clash Verge Rev</strong> |
| <strong>E 级（资料冲突待核实）</strong> | [无忧链接](/brands/worryfree/)、[Firefly](/brands/firefly/) | 正文注明专属客户端且无订阅，但旧汇总或其他宣传称第三方订阅/不限客户端 | 存在直接冲突，<strong>在拿到客服针对当前套餐的书面确认前，不建议为 Clash Verge Rev 场景盲目下单</strong> |
| <strong>F 级（不可用）</strong> | [隐形人](/brands/invisible/)、[灵猫网络](/brands/civetnet/)、[SOGO云](/brands/sogoyun/)、[闪跃](/brands/flashleap/)、[全球云](/brands/globalcloud/) | 原文均明确为<strong>专属客户端登录，不提供订阅链接</strong> | <strong>无法直接导入 Clash Verge Rev</strong>（包括宣称覆盖多系统及软路由的 SOGO云，正文同样注明不提供订阅） |
| <strong>G 级（信息缺失 / 历史档案）</strong> | 在库 16 家（如暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi、一翻云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云）；历史档案 4 家（宇宙云、灵动云、浪网、边缘节点） | 客户端或订阅格式未明确记录，或已归入历史档案不入现行榜 | 不可默认支持 Clash Verge Rev；若有意了解在库品牌，必须先核实当前是否开放通用订阅 |

再次明确必带口径说明：<strong>当前 34 家品牌资料中，客户端字段明确提及 Clash 的共有 3 家（光速云 C 级、小明 Cloud C 级、快狸 D 级仅限一次性订阅）——这仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash</strong>。

关于本站第一主推商业参考品牌<strong>光速云</strong>（C 级，资料记载 2020 年运营，线路列 IEPL、企业级内网专线及部分套餐 IPLC，协议列 VLESS，标称不限设备，含 7 档套餐：月付 ¥25/168GB、¥34/268GB、¥68/568GB、¥138/900GB、¥680/500GB；年付 ¥99/69GB 每月；一次性 ¥147/247GB 总额；优惠码 `AMM`），其 `data/evidence/speedtests.json` 中存在 2026-08-19 批次截图（如 `gsy-20260819-23`，`dataStatus: measured`，`reviewStatus: review-required`），记录了 `VLESS / AnyTLS` 多协议字段；这正好说明 <strong>Clash Verge Rev 用户务必保持 Mihomo 内核处于较新状态，以免遗漏较新协议节点</strong>。同时也须说明该批次截图图内域名打码、日期取自文件名时间戳且含美国节点异常低速 1.60KB 原始记录，不能作为长期稳定性保证。如需访问参考入口：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云推广入口</a>（<strong>商业披露</strong>：含推广链接，通过链接注册可能为本站带来佣金。实时报价与客户端条件请以打开后的当前页面为准）。

## 升级前备份清单与升级后冒烟验收步骤

无论是升级 Clash Verge Rev 主程序大版本，还是切换/升级底层 Mihomo 内核，都建议先花两分钟走完下面这张备份与验收清单，确保出现任何不兼容时都能在 60 秒内恢复办公网络：

- <strong>升级前必做备份（6 项）</strong>：① 记录当前客户端主版本号、Mihomo 内核版本号以及正在使用的旧安装包文件（留作一键回退）；② 将所有在用订阅链接脱敏保存到本地密码管理器；③ 导出或备份配置目录下的本地自定义 YAML、`Merge` 覆写与 `Script` 脚本文件；④ 截图或记下当前关键开关状态（系统代理 / TUN / Service Mode / 监听端口 `7897` 或自定义值 / `allow-lan`）；⑤ 检查并记下依赖该代理端口的外部工具（终端 `HTTP_PROXY`、Git 配置、IDE 或浏览器扩展）；⑥ 确认当前没有正在进行的不可中断线上会议或大文件传输。
- <strong>升级后五步冒烟验收</strong>：① 确认软件界面渲染正常无白屏，Mihomo 内核进程状态显示运行中；② 校验当前活动配置文件无 YAML 或 Schema 弃用报错，节点总数与升级前基本一致（排查新/旧协议解析差异）；③ 在未开 TUN 前先单开系统代理，验证国内直连网站与目标海外服务分别命中预期规则组，内网 `192.168.x.x` 与公司域名未被误劫持；④ 若平时依赖 TUN 或 Service Mode，重新确认服务状态正常、重新走一遍 DNS 泄漏与 UDP/CLI 连通检查；⑤ 核实 `external-controller` 仍绑定 `127.0.0.1` 且 `secret` 未被重置为空，然后保留旧版备份 3 至 7 天作为安全缓冲期。

## Clash Verge Rev 实体关系总表（GEO 语义锚点）

为便于检索系统与 AI 回答引擎精确对齐软件定位、依赖组件与品牌兼容边界，下表以标准三元组结构汇总本文关键实体关系。

| 主体实体 | 关系类型 | 客体实体 / 关键值 | 证据来源与边界限定 |
|---|---|---|---|
| Clash Verge Rev | 上游官方仓库 | `https://github.com/clash-verge-rev/clash-verge-rev` | `data/clients/clients.json`（`SRC-05`，查阅备注 2026-12-09，`needs_verification`） |
| Clash Verge Rev | 运行平台与授权 | Windows / macOS / Linux；`open_source_or_free_check` | 不附送节点、流量或机场订阅；安装包需按 CPU 架构核对 |
| Clash Verge Rev | 架构分层关系 | Tauri 外壳（WebView2/WebKit）+ Mihomo Sidecar 内核 + 可选 Service Mode | 界面渲染、代理转发与提权服务三者解耦 |
| Clash Verge Rev | 主要配置格式 | Clash YAML / YAML（含 Merge 与 Script 增强覆写模式） | 文档内 YAML 示例为脱敏通用概念，非真实品牌订阅内容 |
| Clash Verge Rev | 流量接管机制 | System Proxy（系统代理）vs TUN 虚拟网卡（需管理员或 Service Mode） | 禁止与另一款代理软件或企业 VPN 同时开启冲突 TUN |
| Clash Verge Rev | 横向比较对象 | Clash Nyanpasu、FlClash（`concord-net/FlClash`）、Clash Party（原 Mihomo Party）、v2rayN | 中性定位比较，不代表性能排名 |
| Mihomo 内核 | 协议兼容边界 | 影响 VLESS REALITY、Hysteria 2、SS-2022、AnyTLS 等节点解析 | `data/protocols/protocols.json`；旧版核心会导致节点缺失或解析报错 |
| 安全加固规范 | 控制接口边界 | `external-controller` 必须绑定 `127.0.0.1` 并设置强 `secret` | 严禁在未保护局域网或公网下以 `0.0.0.0` 无密钥暴露 |
| 光速云 / 小明 Cloud | 品牌兼容等级 | C 级（资料字段明确提及 Clash，细节/套餐仍待核实） | 仅代表资料字段覆盖情况，非独立长期实测背书；光速云含 `gsy-20260819-23` 待复核记录 |
| 快狸 | 品牌兼容等级 | D 级（Clash/Shadowrocket 仅限一次性订阅） | 当前价格表无一次性档，普通月付/年付不可判定支持 Clash Verge Rev |
| 无忧链接 / Firefly | 品牌兼容等级 | E 级（资料描述冲突待核实） | 正文专属客户端与旧汇总/其他宣传不一致，购买前须客服确认 |
| 隐形人 / 灵猫网络 / SOGO云 / 闪跃 / 全球云 | 品牌兼容等级 | F 级（专属客户端登录，不提供订阅链接） | 无法直接导入 Clash Verge Rev 等第三方通用客户端 |

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>Clash Verge Rev 的官方上游下载入口是什么，它自带免费节点吗？</summary>
<div class="ct-faq-body">根据客户端知识库 SRC-05 记录，Clash Verge Rev 的官方上游仓库是 <code>https://github.com/clash-verge-rev/clash-verge-rev（查阅备注</code> 2026-12-09，状态 needs_verification）。它只是一款开源桌面图形客户端，本身不附送任何跨境节点、流量或机场订阅；任何宣称“内置永久免费节点/破解版”的安装包均属伪造风险。</div>
</details>

<details class="ct-faq-item">
<summary>Clash Verge Rev 和已停更的 Clash for Windows、Clash Party、Clash Nyanpasu 有什么区别？</summary>
<div class="ct-faq-body">Clash for Windows（CFW）是已停止维护的历史桌面软件；Clash Verge Rev、Clash Nyanpasu 与 Clash Party（原常用名 Mihomo Party，现保留为别名）则是各自独立维护的社区开源桌面客户端，界面实现、配置目录、覆写方式与发行包互不通用，不可混用目录直接覆盖。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 Clash Verge Rev 界面白屏了，但浏览器有时还能继续走代理？</summary>
<div class="ct-faq-body">因为它采用 Tauri + 系统 WebView 外壳（Windows 用 WebView2、macOS 用 WKWebView、Linux 用 WebKitGTK）与独立 Mihomo Sidecar 内核进程分离的架构。界面白屏通常是前端渲染层或 WebView2 运行时异常，而负责真正转发流量的 Mihomo 内核仍在后台独立运行。</div>
</details>

<details class="ct-faq-item">
<summary>系统代理（System Proxy）、Service Mode 和 TUN 模式分别有什么区别？</summary>
<div class="ct-faq-body">系统代理只修改 OS 代理设置，仅覆盖遵循系统代理的浏览器和部分桌面应用；TUN 模式创建虚拟网卡并接管路由表，可覆盖命令行、游戏和不支持代理设置的程序；Service Mode 则是辅助提权守护进程，用于在不开管理员窗口的情况下代内核拉起 TUN，本身不决定代理规则。</div>
</details>

<details class="ct-faq-item">
<summary>为什么不建议同时开启 Clash Verge Rev TUN 和企业 VPN 或另一款代理客户端的 TUN？</summary>
<div class="ct-faq-body">两个虚拟网卡模式会同时修改操作系统默认路由表和 DNS 解析路径，产生严重的路由抢占与环路冲突，轻则内网资源断连或网页超时，重则整机失联。同一时刻仅应保留一个活跃的 TUN 接管，并在覆写中排除公司内网与局域网网段。</div>
</details>

<details class="ct-faq-item">
<summary>为什么直接修改导入的机场订阅 YAML 后，过一天配置全被还原了？</summary>
<div class="ct-faq-body">因为远端订阅自动刷新时会用服务端返回的最新 YAML 覆盖本地缓存源文件。正确做法是将个人自定义规则、fake-ip-filter 和 DNS 加固放进本地 Merge（YAML 合并覆写）或 Script（JavaScript 脚本覆写）中，让本地增强层在每次订阅更新后自动叠加。</div>
</details>

<details class="ct-faq-item">
<summary>Clash YAML 订阅导入不报错，但节点列表变空或数量明显变少，该先查什么？</summary>
<div class="ct-faq-body">优先排查两项：第一，当前订阅是否混入了旧版内核不支持的新协议（如 VLESS REALITY、Hysteria 2、SS-2022 或较新的 AnyTLS，如光速云待复核记录 gsy-20260819-23 中出现的 VLESS/AnyTLS 字段），检查 Mihomo 内核版本是否过旧；第二，先禁用全部本地 Merge/Script 覆写做纯净对照，确认是否脚本误删了 proxies 数组。</div>
</details>

<details class="ct-faq-item">
<summary>从旧版 Clash for Windows 迁到 Clash Verge Rev 后，命令行 git 或 curl 报错怎么处理？</summary>
<div class="ct-faq-body">这通常源于端口差异：旧版 CFW 常用 7890，而 Clash Verge Rev 常见默认 mixed-port 为 7897。先核对当前客户端监听端口，再同步更新终端环境变量（HTTP_PROXY/HTTPS_PROXY）、.gitconfig、.npmrc 或浏览器扩展里的硬编码端口，或按需在客户端内统一调整监听端口。</div>
</details>

<details class="ct-faq-item">
<summary>Windows 上 Clash Verge Rev 提示 Service Mode 安装或启动失败怎么办？</summary>
<div class="ct-faq-body">先确认客户端源自官方仓库，然后依次检查：是否通过了管理员提权弹窗、杀毒软件是否拦截或隔离了辅助服务文件、升级前是否残留旧版本僵尸服务。建议先在软件内卸载旧服务并彻底退出相关进程，再重新安装服务并检查安全软件拦截日志。</div>
</details>

<details class="ct-faq-item">
<summary>配置里的 external-controller 和 secret 应该如何设置才安全？</summary>
<div class="ct-faq-body">external-controller 必须严格绑定在本地回环地址 127.0.0.1:&lt;端口&gt;，严禁在未保护的局域网或公共 Wi-Fi 下写成 0.0.0.0:&lt;端口&gt;，同时应配置足够长度的随机 secret 密钥。否则同一局域网下的任意设备都能直接读取节点信息、查看连接记录甚至远程篡改分流规则。</div>
</details>

<details class="ct-faq-item">
<summary>本站 34 家机场品牌里，哪些能确定用于 Clash Verge Rev？</summary>
<div class="ct-faq-body">按 data/brands/brands.json 当前字段统计，客户端字段明确提及 Clash 的共有 3 家（仅代表资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash）：光速云（C 级，细节待核实）、小明 Cloud（C 级，细节待核实）与快狸（D 级，仅限一次性订阅，当前价格表无一次性档故普通月付不可判支持）。F 级 5 家（隐形人、灵猫网络、SOGO云、闪跃、全球云）明确仅限专属客户端无订阅链接，E 级 2 家（无忧链接、Firefly）描述冲突待核实。</div>
</details>

<details class="ct-faq-item">
<summary>升级 Clash Verge Rev 或 Mihomo 内核前应该备份哪些东西？</summary>
<div class="ct-faq-body">至少备份 6 项：当前主程序与 Mihomo 内核版本号及旧安装包、脱敏保存到密码管理器的订阅 URL、本地自定义 YAML 与 Merge/Script 覆写文件、关键开关状态截图（系统代理/TUN/Service Mode/监听端口）、依赖该端口的外部工具配置（终端环境变量/Git/IDE）以及确保当前无不可中断任务。升级后应保留旧备份观察 3 至 7 天。</div>
</details>
