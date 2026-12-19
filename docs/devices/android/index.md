---
seoTitle: "Android 安卓代理客户端与APK架构适配指南"
description: "覆盖v2rayNG、FlClash、Clash Meta for Android、NekoBox与sing-box for Android的平台资料与权限说明。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "Android"
evidenceStatus: "基于客户端知识库 SRC-05，非全版本实测"
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Android 下载 APK 时应该选 arm64-v8a、armeabi-v7a 还是 universal？","acceptedAnswer":{"@type":"Answer","text":"近几年的绝大多数主流智能手机和平板都应优先选择 arm64-v8a，体积适中且原生性能最好；极少数老旧 32 位手机或低配 32 位系统的电视盒子需要 armeabi-v7a；x86_64 仅用于模拟器或 ChromeOS 等 x86 设备。如果不确定目标设备架构，可选体积更大但兼容性最省心的 universal 通用包。有电脑时可用 adb shell getprop ro.product.cpu.abilist 确认真实 ABI。"}},{"@type":"Question","name":"NekoBox for Android 还能从 Google Play 下载使用吗？","acceptedAnswer":{"@type":"Answer","text":"强烈不建议。依据本站 SRC-05 记录，原开源项目 MatsuriDayo/NekoBoxForAndroid 已于 2026-11-21 归档（停止维护），并且原资料记录了其同名 Google Play 版本被第三方控制的警告。现有用户建议导出或重新获取官方订阅链接后，尽快迁移至仍在维护的 v2rayNG、FlClash、CMFA、Hiddify、Karing 或 SFA。"}},{"@type":"Question","name":"为什么 Android 上不能同时开启代理客户端和公司 VPN 或 Tailscale？","acceptedAnswer":{"@type":"Answer","text":"因为 Android 普通无 Root 环境统一通过 android.net.VpnService 建立隧道，而系统在单个用户空间内强制限制同一时刻只能存在 1 个活跃 VPN 槽位。后启动的 VPN 应用会自动顶掉先前的连接。常见处理方式是按场景手动切换、将广告拦截等规则整合进代理客户端本身，或将部分需求迁移至家庭软路由网关。"}},{"@type":"Question","name":"小米、华为、OPPO、三星手机锁屏后代理总是自动断开怎么办？","acceptedAnswer":{"@type":"Answer","text":"这通常是 Android Doze 休眠叠加国产定制 ROM 后台查杀导致，而不一定是节点故障。应对方法包括：将客户端电池/省电策略改为无限制或允许完全后台行为、开启自启动与关联启动、在最近任务界面将卡片加锁、保留客户端前台常驻通知权限（Android 14+ 尤其重要），并排查“睡眠待机优化”或“深度休眠未使用应用”列表。"}},{"@type":"Question","name":"怎么核对 Clash Meta for Android（CMFA）和 v2rayNG 是不是官方正版 APK？","acceptedAnswer":{"@type":"Answer","text":"首先核对官方 GitHub 仓库地址（CMFA 为 MetaCubeX/ClashMetaForAndroid，官方资料记录包名为 com.github.metacubex.clash.meta；v2rayNG 为 2dust/v2rayNG，注意勿与桌面端 v2rayN 混同）。其次可在下载后用 shasum -a 256 比对官方 Release 校验值，并用 apksigner verify --print-certs 检查新旧版本签名指纹是否一致；远离任何第三方“破解版/整合版”下载站。"}},{"@type":"Question","name":"FlClash 官方 GitHub 仓库打不开或跳转了怎么办？","acceptedAnswer":{"@type":"Answer","text":"依据本站 SRC-05 于 2026-12-09 的入口核查，FlClash 原仓库 chen08209/FlClash 已跳转至 concord-net/FlClash。保留对旧地址的识别仅用于阅读早期教程，实际获取安卓 APK 应以跳转后的官方仓库 Release 页面为准，不要在搜索引擎里随便下载同名 fork 项目。"}},{"@type":"Question","name":"Android 的“私密 DNS（Private DNS）”会不会导致代理分流失效或无法上网？","acceptedAnswer":{"@type":"Answer","text":"会。当你在 Android 系统设置里手动填写海外 DoT 主机名（如 dns.google）时，连接代理前可能连 DNS 解析本身都失败，导致整机显示无网络；而在已连接状态下，853 端口的私密 DNS 也可能绕过客户端的 Fake-IP 或分流 DNS 劫持。排查奇怪的解析失败或时通时断时，建议先将系统私密 DNS 临时设为“关闭”再重连对照测试。"}},{"@type":"Question","name":"开启分应用代理时，白名单模式和黑名单模式该怎么选？","acceptedAnswer":{"@type":"Answer","text":"绝大多数日常用户更适合从白名单模式起步（仅勾选需要走代理的海外 App、浏览器及必要的 Google Play 服务框架），这样银行、政务、外卖、打车和国内视频 App 完全不受影响，也最省流量和电量。如果你依赖大量海外工具与跨应用跳转，再考虑黑名单模式，同时务必勾选绕过银行与敏感应用，并确认已开启“绕过局域网”以保护投屏和 NAS。"}},{"@type":"Question","name":"为什么手机开了代理后再开 Wi-Fi 热点，连热点的电脑和平板还是没有走代理？","acceptedAnswer":{"@type":"Answer","text":"这是 Android 的默认网络路由限制：普通 Wi-Fi 热点流量走内核转发路径，默认不会自动进入手机本机的 VpnService 虚拟隧道。因此不要指望单靠开启系统热点就能把手机 VPN 分享给电脑、电视或游戏机。多设备共享应改为各自安装对应客户端，或在路由器端部署 OpenWrt 等网关方案。"}},{"@type":"Question","name":"从 Wi-Fi 走到 5G 蜂窝网络时，为什么钥匙图标还在却刷不出网页？","acceptedAnswer":{"@type":"Answer","text":"切换网络导致出口 IP、网关与 MTU 变化，原有的 TCP 长连接或 QUIC/Hysteria 2 会话可能处于半开假死状态；此外部分运营商 5G 网络对 UDP 存在限速或干扰。可先等待 10–15 秒看是否自动重连，若无响应则短暂切换一次代理开关；如果在 5G 下仅 Hysteria 2 不稳，建议改测同品牌的 TCP 协议节点（如 VLESS/Trojan/Shadowsocks）。"}},{"@type":"Question","name":"资料库中的 34 家机场是不是只有 3 家能在安卓上用 Clash？","acceptedAnswer":{"@type":"Answer","text":"不是。资料库中“客户端字段明确提及 Clash”的 3 家（光速云、快狸、小明 Cloud）仅代表现有原始资料字段覆盖情况，绝不代表市场上仅这 3 家支持 Clash。另有多家 C 级品牌提及第三方订阅但未点名软件，以及 16 家现行 G 级待核实品牌。此外需特别注意：快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅，普通月付不可判支持。"}},{"@type":"Question","name":"隐形人、灵猫网络、SOGO云、闪跃、全球云可以在安卓上用 FlClash 或 v2rayNG 导入吗？","acceptedAnswer":{"@type":"Answer","text":"依据当前资料核对，这 5 家品牌均为 F 级，资料明确说明采用专属客户端登录且不提供第三方订阅链接，因此不能直接导入 FlClash、CMFA、v2rayNG、Karing 或 SFA。在安卓上选用这些品牌前，应重点核查其官方自有 APK 的获取来源安全性、CPU ABI 匹配情况、更新记录以及在自身手机 ROM 上的后台保活表现。"}}]}
---
# Android 安卓代理客户端与APK架构适配指南

覆盖v2rayNG、FlClash、Clash Meta for Android、NekoBox与sing-box for Android的平台资料与权限说明。

## Android 资料收录客户端清单（共 8 款）

| 客户端 | 关联内核 | 授权提示 | 重点研究方向 |
|---|---|---|---|
| [FlClash](/clients/flclash/) | 详见档案 | 开源/免费核对 | 跨平台规则管理与Clash配置 |
| [Hiddify、Hiddify App](/clients/hiddify/) | Xray / sing-box | 开源/免费核对 | 跨平台多协议及配置导入 |
| [Karing](/clients/karing/) | sing-box | 开源/免费核对 | 多订阅、路由规则与sing-box生态 |
| [Clash Mi](/clients/clash-mi/) | Mihomo | 开源/免费核对 | 跨平台Mihomo与YAML配置 |
| [v2rayNG](/clients/v2rayng/) | Xray / v2ray | 开源/免费核对 | Android节点管理、Xray与v2fly |
| [Clash Meta for Android、CMFA](/clients/clash-meta-for-android/) | 详见档案 | 开源/免费核对 | Android规则配置、VPN权限及订阅 |
| [NekoBox for Android、NekoBox](/clients/nekobox-android/) | 详见档案 | 开源/免费核对 | 历史客户端、维护归档及迁移 |
| [SFA、sing-box for Android](/clients/sing-box-android/) | sing-box | 开源/免费核对 | 官方图形客户端与原生配置 |

## 购买与安装前核对要点

- 区分 APK ABI 架构（arm64-v8a / armeabi-v7a / universal）
- 首次连接会申请系统 VPN 权限，属于代理接管正常机制
- 检查手机厂商后台省电/清理策略，防止息屏断连
- 核对包名与开发者签名，远离来源不明的修改版 APK

## 下一步行动

- 前往 [订阅兼容性检查器](/tools/compatibility-check/) 核对你选定的机场与套餐权限
- 需要同时配置多端？使用 [多设备组合适配规划](/devices/multiple-devices/)
- 遇到导入失败或节点超时？打开 [交互式故障诊断](/diagnostics/)

## 一、Android 选型决策路径：先核对架构与来源，再看系统权限与订阅

在 Android 设备上配置代理连接，面临的系统约束与桌面端截然不同。桌面系统往往提供独立的“系统代理”开关给浏览器读取，而 Android 普通应用并没有统一可靠的全局 HTTP 代理遵循标准，因此绝大多数代理客户端必须通过系统级 <strong>`VpnService`</strong> 接口建立用户态隧道来接管流量。与此同时，Android 生态还叠加了三大独有挑战：<strong>APK CPU 指令集（ABI）分化</strong>、<strong>来源混乱的仿冒包与已归档项目风险</strong>，以及<strong>国产定制 ROM 极强的后台查杀与省电策略</strong>。

遵循工程上最稳妥的先后顺序：<strong>先确认设备 ABI 与系统类型（手机 / 平板 / 电视盒子），再核验官方仓库来源、包名与签名，随后规划客户端与 `VpnService` 权限策略，最后对照机场品牌及具体套餐的订阅权限</strong>。同样需要牢记：客户端软件本身不附带任何节点或流量，机场订阅与客户端是两件独立的事情。

```text
Android 选型决策树
├── 第 1 步：确认设备类型与处理器 ABI
│   ├── 近几年主流智能手机 / 平板       → 优先选 arm64-v8a（若不确定可选 universal 包）
│   ├── 老旧 32 位设备 / 低配电视盒子   → 核对 armeabi-v7a 或 universal 包
│   └── 模拟器 / ChromeOS / x86 平板    → 仅匹配 x86_64（或 x86 / universal）
│
├── 第 2 步：核对官方分发来源与风险警示（严禁来路不明修改版 APK）
│   ├── 官方 GitHub Release             → 核对组织名、仓库重定向、包名与 SHA-256 / 证书指纹
│   └── Google Play                     → 警惕同名被接管风险（重点避坑 NekoBox 同名版本）
│
├── 第 3 步：核对品牌与具体套餐订阅形态（先查后买）
│   ├── 明确支持 Clash / YAML 订阅      → 可评估 FlClash / Clash Meta for Android（CMFA） / Clash Mi
│   ├── 偏重 VLESS / Xray / sing-box    → 可评估 v2rayNG / SFA（sing-box for Android） / Hiddify / Karing
│   └── 专属客户端且无订阅链接（F 级）  → 无法导入上述第三方客户端，需审查品牌自有 APK 来源与更新机制
│
└── 第 4 步：完成系统层保活与分流设置
    └── 授予 VPN 与通知权限 → 关闭电池优化/锁定后台 → 核对分应用代理、绕过局域网与私密 DNS 冲突
```

数据口径说明：以下 8 款 Android 客户端信息均整理自本站知识库 `SRC-05`（`2026-12-09` 查阅官方入口），<strong>不代表对各版本 APK 的全量实测</strong>；34 家机场品牌数据来自 `data/brands/brands.json`（标明 `vendor_reported` 或 `user_supplied` 待核验状态），历史测速截图均标记为 `review-required` 单日快照，不作为长期稳定性保证或跨品牌严格排名。

## 二、APK ABI 指令集架构详析：arm64-v8a、armeabi-v7a、x86_64 与 Universal

代理客户端的图形界面通常基于 Kotlin/Java 或 Flutter 编写，但真正承担加密解密、规则匹配和连接转发的核心（如 Mihomo、Xray、v2fly、sing-box）一般由 Go 或 C/C++ 编译为原生动态库（`.so` 文件）随 APK 打包。因此，Android 上的安装包经常按 <strong>ABI（Application Binary Interface，应用二进制接口）</strong> 拆分成多个变体。如果选错 ABI，系统安装器会直接报错拒绝安装（常见提示“安装包与设备不兼容”或 `INSTALL_FAILED_NO_MATCHING_ABIS`）。

| APK 文件名常见后缀 | 目标指令集 | 常见对应设备 | 体积与性能特征 | 选型建议 |
|---|---|---|---|---|
| <strong>`arm64-v8a`</strong> | 64 位 ARM | 绝大多数近 6–8 年的中高端及主流 Android 手机与平板 | 体积适中，原生 64 位指令吞吐效率最优、内存寻址完整 | <strong>主流手机首选</strong>，不要无故下载 32 位包 |
| <strong>`armeabi-v7a`</strong> | 32 位 ARM | 早期老旧安卓手机、部分低成本入门机或老款 Android TV 盒子 | 体积最小，仅支持 32 位寻址 | 仅在设备确为纯 32 位系统时选用（例如极旧盒子） |
| <strong>`x86_64` / `x86`</strong> | 64/32 位 x86 | Android Studio 模拟器、部分 ChromeOS 设备或 x86 架构平板 | 仅适配 Intel/AMD 处理器内核的安卓环境 | 普通 ARM 手机绝对不要下载此包 |
| <strong>`universal`（通用包）</strong> | 多架构合集 | 同时包含 `arm64-v8a`、`armeabi-v7a` 等多种原生库 | <strong>体积显著更大</strong>（可能翻倍），但安装兼容性最省心 | 不确定目标设备架构或给长辈远程发包时最稳妥 |

### 如何准确查明 Android 设备的真实 ABI

如果你手里有电脑且开启了 USB 调试，可以用一行只读 ADB 命令查看设备支持的完整 ABI 列表（按优先级从高到低排列，第一项通常就是最优选择）：

```bash
# 查看设备原生支持的 ABI 优先级列表（只读查询）
adb shell getprop ro.product.cpu.abilist

# 查看当前 Android 系统主版本与 SDK 级别
adb shell getprop ro.build.version.release
adb shell getprop ro.build.version.sdk
```

没有电脑时，也可以在应用商店或可信系统信息工具中查看 CPU 架构说明；注意不要只看“处理器型号名字”猜架构——有些老款电视盒子搭载 64 位芯片却预装了 32 位 Android 系统固件（例如 `ro.product.cpu.abilist` 仅返回 `armeabi-v7a`），这种情况下强行安装 `arm64-v8a` APK 必然失败。

### 独立 APK 与 Split APKs（`.apks` / `.xapk` / App Bundle）区别

- <strong>GitHub Release 分发的独立 APK</strong>：单个 `.apk` 文件即可直接由系统安装器安装、离线备份和校验签名，最适合需要明确核对版本与哈希值的场景。
- <strong>Split APKs / Google Play 动态分发</strong>：Google Play 为了节省下载流量，常将语言包、屏幕密度与 ABI 拆成多个分片下发。<strong>不要使用来源不明的第三方 `.xapk` 打包站点下载代理客户端</strong>，因为二次重打包过程中既无法直接对照官方 GitHub 的校验值，也可能被植入恶意 SDK 或劫持订阅请求。

## 三、安装包来源安全与校验：GitHub Releases、F-Droid 与 Google Play 风险辨析

Android 允许侧载（Sideload）APK 的开放性是一把双刃剑：它让你能直接获取开源项目的最新官方构建，但也让搜索结果充斥着大量“去广告版”“破解版”“中文汉化整合版”“内置免费节点版”修改包。代理客户端掌握着你的全部出站流量元数据与订阅地址令牌，<strong>一旦安装被篡改的 APK，等同于把整部手机的网络请求明文交给未知第三方</strong>。

### 必须牢记的四项安全事实与避坑警告（依据 SRC-05）

1. <strong>NekoBox for Android（高危避坑警告）</strong>：本站 `SRC-05` 记录显示，原开源仓库 `MatsuriDayo/NekoBoxForAndroid` 已于 <strong>`2026-11-21` 归档（停止维护）</strong>，且原资料同时记录了<strong>其同名 Google Play 版本被第三方控制的警告</strong>。这意味着继续在 Google Play 搜索安装同名 NekoBox 存在明确的安全与信任风险，现有老用户应当规划向仍在维护的客户端（如 v2rayNG、FlClash、Hiddify、Karing 或 SFA）平滑迁移。
2. <strong>FlClash 官方仓库跳转核对</strong>：大量早期教程仍贴着 `chen08209/FlClash`，但 `2026-12-09` 核查时该仓库已跳转至 `concord-net/FlClash`。下载 APK 前请确认最终地址落地在官方组织下，切勿轻信搜索出来的新建同名 fork。
3. <strong>Clash Meta for Android（CMFA）包名识别</strong>：官方仓库为 `MetaCubeX/ClashMetaForAndroid`，其资料记录的正式包名为 <strong>`com.github.metacubex.clash.meta`</strong>。如果别人发给你的安装包或某个商店页里的“Clash Meta”包名完全不同，应立即停止安装。
4. <strong>v2rayNG 与 v2rayN 身份区分</strong>：Android 客户端是 <strong>`v2rayNG`</strong>（官方仓库 `2dust/v2rayNG`），桌面端（Windows/macOS/Linux）才是 <strong>`v2rayN`</strong>（官方仓库 `2dust/v2rayN`）。搜索时若看到打着“v2rayN 安卓官方版”旗号的不明下载站，基本可以判定为山寨或搬运站。

### APK 完整性与签名证书校验命令

升级 Android 客户端时，系统之所以会检查新旧 APK 是否来自同一个签名密钥，就是为了防止恶意包冒名覆盖安装。如果你有电脑并安装了 Android SDK Build-Tools 或 JDK，可以在侧载前做以下只读核验：

```bash
# 1. 核对下载的 APK 文件 SHA-256（与官方 GitHub Release 页提供的校验值比对）
shasum -a 256 ~/Downloads/待核验客户端.apk

# 2. 查看 APK 的真实包名与版本号（需 Android SDK build-tools 中的 aapt/aapt2）
aapt dump badging ~/Downloads/待核验客户端.apk | grep -E "package:|native-code:"

# 3. 检查 APK 签名证书指纹（升级前对比新旧两版 SHA-256 digest 是否一致）
apksigner verify --print-certs ~/Downloads/待核验客户端.apk
```

<strong>关键安全原则</strong>：如果某次“更新”提示签名不一致、要求你必须先卸载旧版才能装新版，先别急着卸载——立刻回到官方 GitHub Release 页面确认是不是仓库真的更换了签名密钥并在更新日志（Release Notes）中做了公告。没有官方公告的签名变更，一律按高风险仿冒包处理。另外，遇到部分国产 ROM 在侧载时弹出“发现风险/纯净模式拦截”提示，<strong>应优先核实安装包来源本身是否确为官方 Release</strong>，切勿为了装一个来路不明的包而永久关闭系统的安装安全校验。

## 四、Android VpnService 权限机制深度剖析与单槽位限制

在没有 Root 权限的普通 Android 手机上，所有第三方代理客户端（无论基于 Clash/Mihomo、Xray 还是 sing-box）都必须申请系统 <strong>`android.net.VpnService`</strong> 权限。首次点击连接时，系统弹出“网络连接请求：是否允许创建 VPN 连接”以及状态栏顶部出现一把小钥匙图标，这是 Android 操作系统强制的透明保护机制，<strong>并不是手机中毒，也不是软件在盗取系统权限</strong>。

### 必须理解的“单槽位 VPN 限制”

Android 对每一个用户空间（User Profile）强制实行 <strong>同一时刻最多只允许一个活跃 `VpnService` 连接</strong> 的硬限制。这意味着在日常使用中，以下几类软件<strong>无法同时开启</strong>：

| 常见冲突软件类别 | 典型例子 | 与代理客户端冲突表现 | 可行的工程共存思路 |
|---|---|---|---|
| <strong>企业远程办公 VPN</strong> | 公司 SSL VPN、OpenConnect、WireGuard 企业入口 | 打开公司 VPN 会立即顶掉代理客户端（钥匙图标交接），反之亦然 | 按工作场景手动切换；若确需并发，可在支持工作资料（Work Profile）的设备上隔离两个用户空间 |
| <strong>组网工具</strong> | Tailscale、ZeroTier 移动客户端 | 开启异地组网后代理断连 | 仅在需要访问家里 NAS/电脑时切换，或改由家里软路由/网关统一承担透明代理 |
| <strong>本地 DNS / 广告过滤应用</strong> | 运行在本地 VPN 模式的 AdGuard / DNS 拦截器 | 互相抢占 `VpnService` 槽位，谁后启动谁生效 | 将广告/拦截规则直接整合进代理客户端的规则集（如支持时），不再叠加第二个 VPN 应用 |
| <strong>部分安全类/抓包工具</strong> | 移动端本地抓包器、部分游戏加速器 | 无法同时抓取代理隧道里的流量或相互踢下线 | 调试时明确单开抓包，日常使用时关闭抓包工具 |

### “始终开启的 VPN”与“阻止未经 VPN 的连接”的利弊权衡

在 Android 的“系统设置 → 网络和互联网 → VPN → 对应客户端设置图标”里，通常会看到两个系统级开关：

- <strong>始终开启的 VPN（Always-on VPN）</strong>：希望系统在重启或客户端意外被回收后自动拉起隧道。优点是能显著提升连接连续性；但缺点是在某些深度定制 ROM 上，若系统本身禁止该应用后台自启，可能依然无法可靠重启。
- <strong>阻止未经 VPN 的连接（Block connections without VPN，俗称 Kill Switch）</strong>：一旦 VPN 隧道中断，直接阻断整机一切联网流量，防止流量回退至运营商直连。<strong>普通日常用户慎用此项</strong>，因为它的副作用非常明显：连上酒店/机场/校园需要网页认证的 Wi-Fi 时，你会完全打不开登录页；另外一旦代理节点异常或客户端崩溃，微信、电话导航与银行 App 都会同步彻底断网，甚至让人误以为手机硬件或 SIM 卡坏了。

### 工作资料（Work Profile）与双开空间的隔离方案

对于必须同时使用公司办公 VPN 和个人代理客户端的工程师，可以在支持“工作资料”的系统（或合规的开源工作空间隔离工具）里创建独立的工作用户空间。Android 的单槽位限制是<strong>按用户空间独立计算</strong>的：主空间可以运行个人代理客户端，工作空间内的企业邮箱、IM 与公司 VPN 则在另一个独立的 VPN 槽位内运行，互不顶掉。不过需要提前确认企业 MDM 安全策略是否允许个人设备自行启用独立用户空间，避免违反公司合规制度；同时注意开启双空间会带来额外的后台内存与电量开销，不适合运行内存本就紧张的老旧机型。

此外，在开启分应用代理时，如果手机里同时装有系统自带应用分身（例如双开微信或双开办公软件），部分 ROM 给分身应用分配的 UID 与主空间不同，在分应用代理列表中需要单独核对是否出现了第二条同名应用，避免主号直连而分身误走代理（或相反）。

## 五、Android 核心客户端横向矩阵与场景选型（依据 SRC-05）

依据 `data/clients/clients.json`（`SRC-05`），本站收录的 Android 客户端共 <strong>8 款</strong>（其中 NekoBox for Android 已标注归档风险，作为历史迁移档案保留）。下表严格忠实原始字段：

| 客户端 | 资料记录内核 | 资料记录配置格式 | 维护/风险态势 | 官方来源（查阅日期 2026-12-09） | 资料重点研究方向 |
|---|---|---|---|---|---|
| <strong>FlClash</strong> | 详见档案（备注基于 ClashMeta） | 以版本为准 | 活跃关注（仓库已跳转） | <a href="https://github.com/concord-net/FlClash" rel="noopener noreferrer" target="_blank">GitHub</a> | 跨平台规则管理与 Clash 配置（原 `chen08209/FlClash` 跳转至此） |
| <strong>Clash Meta for Android（CMFA）</strong> | 详见档案（包名 `com.github.metacubex.clash.meta`） | 以版本为准 | 活跃关注 | <a href="https://github.com/MetaCubeX/ClashMetaForAndroid" rel="noopener noreferrer" target="_blank">GitHub</a> | Android 规则配置、VPN 权限及订阅管理 |
| <strong>Clash Mi</strong> | Mihomo | YAML | 活跃关注 | <a href="https://github.com/KaringX/clashmi" rel="noopener noreferrer" target="_blank">GitHub</a> | 覆盖五类系统的 Mihomo 与 YAML 配置管理 |
| <strong>v2rayNG</strong> | Xray、v2fly（资料字段记为 v2ray） | 以版本为准 | 活跃关注（勿与 v2rayN 混同） | <a href="https://github.com/2dust/v2rayNG" rel="noopener noreferrer" target="_blank">GitHub</a> | Android 节点管理、Xray 与 v2fly 核心生态 |
| <strong>Hiddify / Hiddify App</strong> | Xray、sing-box | sing-box | 活跃关注 | <a href="https://github.com/hiddify/hiddify-app" rel="noopener noreferrer" target="_blank">GitHub</a> | 跨平台多协议及配置导入 |
| <strong>Karing</strong> | sing-box | sing-box（说明兼容 Clash/sing-box 路由规则） | 活跃关注 | <a href="https://github.com/KaringX/karing" rel="noopener noreferrer" target="_blank">GitHub</a> | 多订阅、路由规则与 sing-box 生态 |
| <strong>SFA（sing-box for Android）</strong> | sing-box | sing-box | 官方图形端 | <a href="https://sing-box.sagernet.org/clients/" rel="noopener noreferrer" target="_blank">官方目录</a> | 官方图形客户端与原生配置，按官方文档核对协议 |
| <strong>NekoBox for Android（历史归档）</strong> | 详见档案 | 以历史版本为准 | <strong>已归档（2026-11-21）</strong>；同名 Play 版有被第三方控制警告 | <a href="https://github.com/MatsuriDayo/NekoBoxForAndroid" rel="noopener noreferrer" target="_blank">GitHub</a> | 仅作历史客户端识别与向新客户端迁移参考 |

### 按需求场景选择 Android 客户端（非性能排名）

1. <strong>已有 Clash / Mihomo YAML 订阅，追求清晰的分流策略组界面</strong>：重点在 <strong>FlClash</strong>、<strong>CMFA（Clash Meta for Android）</strong> 与 <strong>Clash Mi</strong> 之间比较。若你在电脑端（Windows/macOS/Linux）也用 FlClash 或 Clash Mi，操作心智和配置文件可以保持高度连贯；若只关注 Android 端纯规则隧道且希望核对固定包名 `com.github.metacubex.clash.meta`，可查看 CMFA。
2. <strong>订阅给的是 VLESS / VMess / Trojan / Shadowsocks 单节点链接，不想折腾复杂 YAML</strong>：<strong>v2rayNG</strong> 是 Android 上最经典的节点管理客户端之一；如果同时跨多个系统使用，也可考虑 <strong>Hiddify</strong> 或 <strong>Karing</strong>。
3. <strong>偏好 sing-box 原生 JSON 配置、希望严格贴近上游核心演进</strong>：查看官方的 <strong>SFA（sing-box for Android）</strong> 或 <strong>Karing</strong>。注意不同版本的 sing-box 配置字段变动较快，导入旧版机场 JSON 订阅时应关注客户端日志中的废弃字段提示。
4. <strong>目前仍在使用旧版 NekoBox for Android 的迁移路线</strong>：先导出或从机场后台重新获取最新的官方订阅链接（不要只靠截图迁移）；若你主要用节点 URI 列表，可优先迁往 <strong>v2rayNG</strong> 或 <strong>Hiddify</strong>；若你主要用 Clash YAML / sing-box 规则订阅，可迁往 <strong>FlClash</strong>、<strong>CMFA</strong>、<strong>Karing</strong> 或 <strong>SFA</strong>。确认新客户端验证可用后，彻底卸载旧 NekoBox，不要把已停止安全更新的应用长期留在设备上。

## 六、国产定制 ROM 后台保活与电池优化实战清单

Android 手机用户最常抱怨的问题不是“连不上”，而是“亮屏时好好的，锁屏放口袋 10 分钟后就断开了，甚至消息收不到，点开 App 发现进程已被系统杀掉”。这通常与代理客户端本身或机场节点无关，而是源于 <strong>Android 原生 Doze 休眠机制 + 手机厂商激进的后台冻结与内存清理策略</strong>。

### 主流定制系统后台放行路径对比（具体菜单名称因小版本略有差异）

| 系统 / 厂商 | 必须开启或调整的关键项 | 常见容易漏掉的隐藏开关 |
|---|---|---|
| <strong>MIUI / HyperOS（小米 / Redmi）</strong> | 应用信息 → 省电策略设为“无限制”；开启“自启动”；最近任务界面下拉或长按卡片<strong>锁定后台</strong> | “省电与电池”中的<strong>睡眠待机优化 / 智能场景省电</strong>有时会在深夜统一断网清理；部分机型需同时允许“后台弹出界面”或关联启动 |
| <strong>HarmonyOS / EMUI（华为 / 荣耀）</strong> | 设置 → 应用 → 应用启动管理 → 找到客户端改为<strong>手动管理</strong>，同时打开“允许自启动”“允许关联启动”“允许后台活动”；电池优化设为“不允许” | 最近任务视图下滑加锁；注意排查“休眠时始终保持网络连接”开关在 WLAN 高级设置中是否开启 |
| <strong>ColorOS / Realme UI / OxygenOS（OPPO / 一加 / 真我）</strong> | 应用信息 → 耗电管理 → 开启“允许完全后台行为”与“允许后台自启动”；最近任务列表锁定卡片 | 系统“电池 → 更多设置 → 睡眠待机优化”可能限制夜间后台数据收发；如使用智能后台冻结，需把代理客户端移出受限名单 |
| <strong>OneUI（三星）</strong> | 应用信息 → 电池 → 设为“不受限制”；设置 → 电池和设备维护 → 电池 → 后台使用限制 → 将客户端加入<strong>“从不休眠的应用程序”</strong> | 若开启了“自适应电池”或“休眠未使用的应用”，长期不主动打开 App 界面（仅后台跑 VPN）可能被系统误判为“未使用”而冻结 |
| <strong>原生 Android / Pixel / Android 13–15+</strong> | 应用信息 → 电池 → “不受限制”；<strong>必须授予通知权限</strong>（否则前台服务常驻通知被屏蔽，更容易遭系统回收或让用户误以为未运行） | 若开启了省电模式（Battery Saver），部分版本会进一步限制后台同步与网络唤醒 |

### 三个实用保活验证细节

1. <strong>保留前台常驻通知</strong>：Android 14+ 对前台服务类型（Foreground Service）监管更严，关闭客户端的通知权限并不会真正省电，反而容易让你错过“连接已断开/重连失败”的状态提示，甚至影响某些 ROM 对活跃 VPN 服务的存活评分。
2. <strong>警惕“一键加速 / 手机管家清理”</strong>：即使加了白名单，部分第三方清理软件或桌面一键清理按钮仍可能强制结束未加锁的客户端进程。最稳妥的习惯是在最近任务列表给常用代理客户端“上锁”。
3. <strong>区分“省电杀后台”与“节点掉线”</strong>：如果亮屏点进 App 发现显示“未连接”且需要重新点启动开关，大概率是 ROM 杀了进程；如果一直显示“已连接”、小钥匙图标都在，但网页打不开、测延迟超时，则应当按网络切换、DNS 冲突或节点协议问题去排查。

## 七、分应用代理（Per-App Proxy）、绕过局域网与私密 DNS 冲突

Android 客户端相对桌面端的一大优势，是能够直接基于 <strong>应用包名（UID）</strong> 实施“分应用代理”。合理配置它不仅能让手机更省电、更少消耗机场流量，还能大幅减少国内 App 异常风控、支付验证卡顿或局域网设备失联。

### 分应用代理：白名单 vs 黑名单决策逻辑

| 模式 | 工作方式 | 适用人群与场景 | 常见坑点 |
|---|---|---|---|
| <strong>白名单模式（仅代理勾选的应用）</strong> | 只有你主动选中的海外 App / 浏览器 / 开发工具走隧道，其余全部默认直连 | <strong>绝大多数日常用户最省心的起步策略</strong>：银行、政务、外卖、打车、网盘、视频客户端完全不受影响，最省流量与电量 | 新装了一个海外应用后，如果忘记勾选它，会发现它连不上；另外部分系统组件（如 Google Play 服务框架 / WebView / 商店更新）需要一并纳入 |
| <strong>黑名单模式（绕过勾选的应用，其余走规则）</strong> | 默认全部进隧道，由客户端内建分流规则决定直连或代理，同时把少数敏感 App 排除在 VPN 之外 | 需要大量海外 App、网页与跨应用链接协同工作的重度用户 | 如果依赖黑名单且不常更新规则集，某些国内大流量视频或云盘可能误走代理耗尽月度套餐流量 |

<strong>工程建议</strong>：无论使用哪一种模式，<strong>金融银行类、政务实名认证类、公司内网打卡 App</strong> 若对海外出口 IP 或代理检测敏感，建议在分应用策略中直接绕过 VPN；而如果你同时需要用手机访问 Google 账号、同步或 Play 商店，在白名单模式下切记不要漏掉 `Google Play 服务`（若设备具备 GMS 框架）与 `Google Play 商店` 本体。

### 绕过局域网（Bypass LAN）：保护投屏、打印机与 NAS

开启代理后，“投屏搜不到电视”“连不上家里 NAS 的 SMB 共享”“无线打印机离线”“微信互传/快传变慢”，九成都是因为私有局域网网段被误送进了 `VpnService` 隧道。排查时务必确认客户端已开启“绕过局域网 / 私有地址”，覆盖如下标准保留地址范围：

- IPv4 私有网段与本地回环：`127.0.0.0/8`、`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`169.254.0.0/16`（链路本地地址）。
- 若手机启用了 IPv6，同样需关注本地链路地址 `fe80::/10` 与唯一本地地址 `fc00::/7`，以免局域网 IPv6 发现协议（如 mDNS/SSDP）失效。

### Android “私密 DNS（Private DNS / DoT）”冲突全解析

Android 9 及以上版本在“设置 → 网络和互联网 → 私密 DNS”中内置了 DNS over TLS（DoT）开关（常见选项为“自动”“关闭”或手动填入 `dns.google` / `one.one.one.one` 等主机名）。这是一个<strong>非常隐蔽的高频故障源</strong>：

1. <strong>手动填入海外 DoT 主机名时</strong>：当你在国内直连网络尚未建立代理，或 VPN 刚唤醒尚未就绪时，手机尝试直连海外 DoT 域名解析本身就被阻断，表现为整机右上角出现“感叹号 / 无互联网连接”，代理客户端也解析不了机场域名或节点入口域名。
2. <strong>与 Fake-IP / 客户端劫持 DNS 冲突时</strong>：即便连接成功，Android 系统层把部分应用 DNS 请求强制走私密 DNS 通道（853 端口），绕过了客户端对 53 端口的拦截，可能导致分流规则命中错乱、国内站点解析到远端海外节点、或者部分应用反复超时。
3. <strong>排查推荐动作</strong>：当你在 Android 上使用带内置 DNS 分流或 Fake-IP 的客户端（如 FlClash、CMFA、Karing、SFA）出现奇怪的“时通时断”或“节点域名无法解析”时，先进入系统设置将 <strong>私密 DNS 临时设为“关闭”</strong>，随后重连代理客户端做对照测试，往往能立刻确认冲突根因。

## 八、Wi-Fi 与 5G/蜂窝切换断连、协议适配与典型故障排查

移动设备不同于固定在桌面的 MacBook：一天之内可能经历家里 Wi-Fi → 电梯弱网 → 5G 基站 → 地铁切换 → 公司 Wi-Fi 数十次网络拓扑变化。每次切换 IP、网关与 MTU 时，代理连接都面临重构压力。

### 高频故障矩阵与定位流程

| 现象 | 常见根因 | 排查与恢复步骤 |
|---|---|---|
| <strong>从 Wi-Fi 走出切换为 5G 后，钥匙图标还在但刷不出内容</strong> | 底层公网出口 IP 变更，旧的长连接（TCP/TLS）或 QUIC 会话处于半开假死态 | 观察等待 10–15 秒是否自动重建；若持续无响应，在快捷设置下拉栏切换一次代理开关或点击客户端内“重载/重测” |
| <strong>在蜂窝 5G 下某些节点彻底连不上，但 Wi-Fi 下正常</strong> | 运营商移动网络对 <strong>UDP（如 Hysteria 2 依赖的 QUIC）</strong> 存在限速、干扰或阻断；或手机处于 IPv6-only/NAT64 特殊环境 | 切换到基于 TCP 的协议节点（如 VLESS/Trojan/Shadowsocks）对比测试；若仅在特定运营商出现，不要误判整个机场失效 |
| <strong>连上商场/高铁/酒店 Wi-Fi 后没有弹认证页，整机断网</strong> | 活跃 VPN 接管了 Captive Portal 探测域名或 DNS 返回 Fake-IP | 暂时关闭代理开关，完成 Wi-Fi 网页认证并确认可直连上网后，再重新打开连接 |
| <strong>手机发烫、后台异常耗电</strong> | 规则过于庞大、日志级别设为 `debug`、节点全部失效导致后台高频重试连接，或高频定时测延迟 | 将日志级别调回 `info`/`warning`；关闭不必要的后台高频健康检查；检查是否误用过期订阅导致持续重连风暴 |
| <strong>导入订阅成功但全部节点显示超时（-1）</strong> | 手机系统时间不准确（严重影响 VMess/Trojan TLS 鉴权）、本地私密 DNS 阻断，或订阅中含较新协议（如 `AnyTLS` / 特定 `VLESS` 组合）而客户端内核过旧 | 打开“系统设置 → 系统 → 日期和时间 → 自动设置时间”；检查系统私密 DNS；核对客户端版本是否支持订阅协议 |
| <strong>打开某些 App 时提示“检测到代理/VPN”导致功能受限</strong> | 部分金融、游戏或反作弊 SDK 会主动检测 `tun0` 接口或 `ConnectivityManager` VPN 标志 | 在分应用代理中将该应用加入绕过列表（不走 VPN 隧道）；不要试图用高风险 Root 模块强行欺骗安全校验 |

### 双卡双待与运营商 DNS 细节

对于使用双卡（例如主卡通话、副卡流量，或漫游流量卡）的 Android 手机，切换默认数据 SIM 卡时系统会重建蜂窝数据连接并更换 DNS。部分代理客户端如果缓存了旧网卡句柄，在切换数据卡后可能短暂出现解析失败。遇到此类情况时，先确认新卡本身在关闭代理状态下能否正常打开普通国内网页，排除流量卡欠费/限速/APN 配置问题后，再重新连接客户端。

### IPv6 泄漏与运营商移动网络 MTU 问题

国内主流 4G/5G 蜂窝网络已普遍下发公网 IPv6 地址。如果 Android 代理客户端仅接管了 IPv4 流量而没有正确接管或拦截 IPv6，某些同时支持双栈解析的海外应用会直接走运营商原生的 IPv6 链路出站，轻则造成分流失效、地域判断错乱，重则出现网页图片或视频流一直转圈。另一方面，部分移动网络的底层隧道 MTU 较小，当代理协议再叠加一层封装后，大包可能因为分片受阻而出现“能 ping 通、能打开小文字页面，但打不开大图、下载文件卡死或视频缓冲不动”的怪现象。排查顺序通常是：先在客户端配置中核查 IPv6 开关与自身节点/订阅是否支持 IPv6（若不支持可按客户端说明谨慎关闭隧道内 IPv6 转发并阻断泄露），再结合切换 Wi-Fi 与蜂窝网络做对照实验，即可迅速判断问题出在蜂窝网络链路还是订阅节点本身。

## 九、Android 平板、折叠屏、Android TV / 电视盒子与跨端迁移要点

“Android”不只意味着竖屏手机。在实际场景中，平板电脑、折叠屏、Android TV / Google TV 电视盒子以及车载/投影设备都属于 Android 阵营，但它们的交互方式、硬件性能和网络共享限制差别很大。

| 设备形态 | 硬件与交互特征 | 选型与配置注意事项 |
|---|---|---|
| <strong>Android 平板 / 折叠屏</strong> | 大屏横屏、分屏/平行视界、常用于长时视频与文档办公 | 关注客户端是否适配横屏布局与分屏切换（避免竖屏强制锁定导致界面畸变）；大屏多任务切换时同样要加锁防后台回收 |
| <strong>Android TV / Google TV / 电视盒子</strong> | <strong>无触控屏，纯遥控器十字键（D-pad）操作</strong>；常见低内存或 32 位 `armeabi-v7a` 固件 | 侧载前先查清真实 ABI；选界面焦点清晰、支持遥控器方向键完整操作且资源占用克制的客户端；规则集不宜过度臃肿，避免低配盒子内存溢出（OOM）崩溃 |
| <strong>手机开热点给电脑/平板共享 VPN</strong> | <strong>默认不生效！</strong> | Android 标准 Wi-Fi 热点走内核转发路径，<strong>默认不会把连接热点的其他设备流量导入手机上的 `VpnService` 隧道</strong>。切勿以为“手机开了代理再开热点，连上热点的 Mac/Switch 就能自动分流”；若有多设备共享需求，应改为每台设备各自运行对应客户端，或部署 OpenWrt 等路由器方案 |
| <strong>无 GMS 框架设备（如部分国产平板/阅读器）</strong> | 无 Google Play 商店，无法依赖 Play 自动更新 | 只能通过官方 GitHub Release 获取独立 APK 并定期手动复核更新日志与校验值；若设备主要使用国内阅读/办公软件，建议搭配白名单模式控制功耗 |

### 更换新手机或淘汰归档客户端（如 NekoBox）的清洁迁移清单

1. <strong>记录关键信息而非打包缓存</strong>：记下当前有效订阅源（保存在安全的密码管理器中，不要明文发到微信文件传输助手长期留存）、你自定义的分应用代理白名单/黑名单以及绕过局域网设置。
2. <strong>新机从零获取官方最新 APK</strong>：不要用“手机搬家 / 一键换机”工具把旧手机上两年前甚至可能来源不明的旧 APK 直接克隆过来——新手机大概率需要更新的 `arm64-v8a` 版本，且换机工具经常迁移出异常残留配置。
3. <strong>先验证单应用连通，再设保活与分流</strong>：在新机完成官方安装后，先用单节点或默认规则测试基础网页与国内直连是否符合预期，再逐项配置 ROM 电池无限制、自启动、任务锁和私密 DNS。
4. <strong>确认稳定后彻底清理旧环境</strong>：若旧机上安装了已归档的 NekoBox for Android（`2026-11-21` 归档），确认新客户端稳定接班后再在旧机卸载，避免旧凭据或过期安装包继续传播。

## 十、Android 端品牌订阅权限核验与专属客户端边界

许多 Android 用户在购买机场时最容易犯的错误是：看到宣传页写着“支持安卓/全平台”，就默认买完一定会收到能导进 FlClash、CMFA 或 v2rayNG 的订阅链接。实际上，<strong>“提供安卓专属 App 登录”和“提供第三方通用订阅链接”是完全不同的两回事</strong>。

以下清单严格基于本站 `data/brands/brands.json`（收录 34 家品牌档案，其中 4 家为 `historical_unverified` 历史档案不入现行榜）。再次明确口径限制：<strong>当前资料库中“客户端字段明确提及 Clash”的品牌为 3 家（光速云、快狸、小明 Cloud），但这仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash</strong>。其余 16 家现行 G 级品牌（如暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi 等）因现有资料未明确第三方订阅名单，购买前须自行核实。

| 兼容评级 | 资料库代表品牌（现行档案） | Android 使用方式与订阅资料原意 | 安卓用户买前必查事项 |
|---|---|---|---|
| <strong>C 级（资料提及 Clash/Shadowrocket，具体条件待核）</strong> | <strong>光速云</strong>（第一主推，2020 年资料记载） | 自研客户端及 Clash、Shadowrocket；具体系统及套餐限制需核对 | 资料列 7 档套餐（极速版 25 元/月 168GB、轻量版 99 元/年 69GB/月折合 8.25 元/月非实际月付、147 元一次性 247GB 总量）；资料列 IEPL/IPLC、VLESS；`2026-08-19` `review-required` 截图另见 Shadowsocks、VLESS、AnyTLS。入口：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云注册入口</a>（含推广链接，通过链接注册可能为本站带来佣金。） |
| <strong>C 级（资料提及 Clash/Shadowrocket，具体条件待核）</strong> | <strong>小明 Cloud</strong>（2024 年资料记载） | 资料列 Clash、Shadowrocket 第三方订阅 | 资料列 VLESS 及 5 档套餐（如月付-600G 5 元/月起）；买前核实当前安卓第三方导入格式、节点在售状态与稳定性 |
| <strong>C 级（提及第三方订阅，未点名软件）</strong> | <strong>大佬云、速界、光年梯、可信云</strong> | 资料列第三方客户端/订阅支持，但未具体列出客户端软件名 | 均列 VLESS 与 IEPL；在 Android 上决定用 FlClash/CMFA 还是 v2rayNG/SFA 前，需确认机场后台实际下发的订阅格式 |
| <strong>D 级（严格限套餐）</strong> | <strong>快狸</strong> | 自研客户端；Clash 与 Shadowrocket <strong>仅限一次性订阅</strong> | 普通月付档（15/22/35/95 元等）<strong>不能判定支持导入第三方 Clash 客户端</strong>，且当前清单缺少对应一次性价格表；安卓重度依赖 FlClash/CMFA 的用户务必先问清 |
| <strong>E 级（资料冲突，须核实）</strong> | <strong>无忧链接、Firefly</strong> | 正文称专属客户端且无订阅，旧汇总或宣传出现不同说法 | 资料前后矛盾，<strong>不要凭推测下单</strong>；购买前须核查后台实际是否存在可导入第三方 Android 客户端的订阅按钮 |
| <strong>F 级（专属客户端，无订阅链接）</strong> | <strong>隐形人、灵猫网络、SOGO云、闪跃、全球云</strong> | 明确仅专属客户端登录，<strong>不提供第三方订阅链接</strong> | <strong>无法导入 v2rayNG、FlClash、CMFA、Karing 或 SFA</strong>；在 Android 端若选择此类品牌，重点应转为核验其官方 APK 的下载来源、ABI 兼容性、后台保活体验与更新记录，并警惕非官方渠道流传的同名 APK |
| <strong>历史档案（不入现行榜）</strong> | <strong>宇宙云、灵动云、浪网、边缘节点</strong> | `historical_unverified` 历史未核验档案 | 不参与现行推荐与比较，避免依据过时信息充值 |

### 协议字段对 Android 客户端内核的约束

结合 `data/protocols/protocols.json`，买订阅前也应核对协议与安卓客户端版本的匹配度：
- <strong>VLESS</strong>：需要较新的 Mihomo、Xray 或 sing-box 内核才能支持常见传输组合（如 TLS、REALITY、Vision），切勿再用年久失修的旧版 Clash for Android。
- <strong>AnyTLS</strong>：已在光速云 `2026-08-19` `review-required` 历史多协议截图中出现，属于较新 TLS 代理协议，旧客户端可能无法解析或丢失对应节点。
- <strong>Hysteria 2</strong>：如一翻云等资料提及，基于 QUIC（UDP），在手机移动网络（4G/5G）切换或部分运营商 UDP QoS 策略下波动可能比 TCP 节点更明显，建议同时保留 TCP 协议备用节点。
- <strong>Trojan / VMess / Shadowsocks (SS)</strong>：跨平台兼容性较广，但 Trojan 与 VMess 分别对 TLS 证书有效性和手机系统时间精度敏感；若遇到宣传页写 VLESS 而 `2026-08-11` 历史测速图显示 `Shadowsocks`，往往属于不同订阅接口或历史节点差异，须以当前真实下发配置为准。

## 十一、GEO 实体关系表与资料边界说明

下表以三元组形式固化 Android 适配的关键实体关系，供读者与检索系统准确区分事实来源与边界：

| 实体 / 主题 | 关系 | 关联对象 / 条件 | 证据类别与边界 |
|---|---|---|---|
| `Android` | 安装包架构分支 | `arm64-v8a`、`armeabi-v7a`、`x86_64`、`universal` | Android 系统通用 ABI 规范（editorial） |
| `Android` | 隧道与权限限制 | `android.net.VpnService`（单用户空间同一时刻仅允许 1 个活跃 VPN 槽位） | Android 平台安全机制（editorial） |
| `Android 后台保活` | 厂商策略影响 | `MIUI/HyperOS`、`HarmonyOS/EMUI`、`ColorOS`、`OneUI`、Android Doze 与通知权限 | 系统行为规律（editorial，菜单随版本微调） |
| `Clash Meta for Android (CMFA)` | 包名 / 来源 | `com.github.metacubex.clash.meta` / `MetaCubeX/ClashMetaForAndroid` | `SRC-05`（2026-12-09 查阅） |
| `FlClash` | 仓库跳转 | 原 `chen08209/FlClash` → 现 `concord-net/FlClash`（备注基于 ClashMeta） | `SRC-05`（2026-12-09 查阅） |
| `NekoBox for Android` | 维护与安全警告 | `2026-11-21` 原项目归档；原资料记录同名 Google Play 版被第三方控制警告 | `SRC-05`（历史风险警告，须迁移） |
| `v2rayNG` | 身份边界 | Android 客户端（`Xray / v2fly`），区别于桌面端 `v2rayN` | `SRC-05`（2026-12-09 查阅） |
| `SFA / Hiddify / Karing / Clash Mi` | 生态定位 | 分别对应官方 sing-box 图形端、多协议跨平台、sing-box 生态、Mihomo/YAML 跨平台 | `SRC-05`（`needs_verification`，未全版本实测） |
| `光速云` | 兼容评级 / 商业披露 | `C` 级（资料提及 Clash/Shadowrocket 及自研客户端；具体 OS/套餐待核实）；含推广链接披露 | `vendor_reported` / `commercial` |
| `快狸` | 套餐限制 | `D` 级（Clash/Shadowrocket 仅限一次性订阅，普通月付不可判支持） | `vendor_reported`（资料核对） |
| `小明 Cloud` | 兼容评级 | `C` 级（资料列 Clash、Shadowrocket 第三方订阅） | `vendor_reported`（资料核对） |
| `隐形人 / 灵猫网络 / SOGO云 / 闪跃 / 全球云` | 订阅限制 | `F` 级（专属客户端登录，无第三方订阅链接） | `vendor_reported`（资料核对） |
| `2026-08-11 / 2026-08-19 测速截图` | 证据定位 | `measured` 但标记为 `review-required` 单日快照，不同品牌测试时间与环境不一致 | 非跨品牌排名，不证明长期稳定性 |

延伸工具入口：在付款或安装前，可使用 [订阅兼容性检查器](/tools/compatibility-check/) 核对品牌与套餐条件；如同时使用手机与电脑/软路由，请查阅 [多设备组合适配规划](/devices/multiple-devices/)；遇到具体报错、息屏断连或私密 DNS 冲突时，可打开 [交互式故障诊断](/diagnostics/) 逐步排查。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>Android 下载 APK 时应该选 arm64-v8a、armeabi-v7a 还是 universal？</summary>
<div class="ct-faq-body">近几年的绝大多数主流智能手机和平板都应优先选择 arm64-v8a，体积适中且原生性能最好；极少数老旧 32 位手机或低配 32 位系统的电视盒子需要 armeabi-v7a；x86_64 仅用于模拟器或 ChromeOS 等 x86 设备。如果不确定目标设备架构，可选体积更大但兼容性最省心的 universal 通用包。有电脑时可用 adb shell getprop ro.product.cpu.abilist 确认真实 ABI。</div>
</details>

<details class="ct-faq-item">
<summary>NekoBox for Android 还能从 Google Play 下载使用吗？</summary>
<div class="ct-faq-body">强烈不建议。依据本站 SRC-05 记录，原开源项目 MatsuriDayo/NekoBoxForAndroid 已于 2026-11-21 归档（停止维护），并且原资料记录了其同名 Google Play 版本被第三方控制的警告。现有用户建议导出或重新获取官方订阅链接后，尽快迁移至仍在维护的 v2rayNG、FlClash、CMFA、Hiddify、Karing 或 SFA。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 Android 上不能同时开启代理客户端和公司 VPN 或 Tailscale？</summary>
<div class="ct-faq-body">因为 Android 普通无 Root 环境统一通过 android.net.VpnService 建立隧道，而系统在单个用户空间内强制限制同一时刻只能存在 1 个活跃 VPN 槽位。后启动的 VPN 应用会自动顶掉先前的连接。常见处理方式是按场景手动切换、将广告拦截等规则整合进代理客户端本身，或将部分需求迁移至家庭软路由网关。</div>
</details>

<details class="ct-faq-item">
<summary>小米、华为、OPPO、三星手机锁屏后代理总是自动断开怎么办？</summary>
<div class="ct-faq-body">这通常是 Android Doze 休眠叠加国产定制 ROM 后台查杀导致，而不一定是节点故障。应对方法包括：将客户端电池/省电策略改为无限制或允许完全后台行为、开启自启动与关联启动、在最近任务界面将卡片加锁、保留客户端前台常驻通知权限（Android 14+ 尤其重要），并排查“睡眠待机优化”或“深度休眠未使用应用”列表。</div>
</details>

<details class="ct-faq-item">
<summary>怎么核对 Clash Meta for Android（CMFA）和 v2rayNG 是不是官方正版 APK？</summary>
<div class="ct-faq-body">首先核对官方 GitHub 仓库地址（CMFA 为 MetaCubeX/ClashMetaForAndroid，官方资料记录包名为 com.github.metacubex.clash.meta；v2rayNG 为 2dust/v2rayNG，注意勿与桌面端 v2rayN 混同）。其次可在下载后用 shasum -a 256 比对官方 Release 校验值，并用 apksigner verify --print-certs 检查新旧版本签名指纹是否一致；远离任何第三方“破解版/整合版”下载站。</div>
</details>

<details class="ct-faq-item">
<summary>FlClash 官方 GitHub 仓库打不开或跳转了怎么办？</summary>
<div class="ct-faq-body">依据本站 SRC-05 于 2026-12-09 的入口核查，FlClash 原仓库 chen08209/FlClash 已跳转至 concord-net/FlClash。保留对旧地址的识别仅用于阅读早期教程，实际获取安卓 APK 应以跳转后的官方仓库 Release 页面为准，不要在搜索引擎里随便下载同名 fork 项目。</div>
</details>

<details class="ct-faq-item">
<summary>Android 的“私密 DNS（Private DNS）”会不会导致代理分流失效或无法上网？</summary>
<div class="ct-faq-body">会。当你在 Android 系统设置里手动填写海外 DoT 主机名（如 dns.google）时，连接代理前可能连 DNS 解析本身都失败，导致整机显示无网络；而在已连接状态下，853 端口的私密 DNS 也可能绕过客户端的 Fake-IP 或分流 DNS 劫持。排查奇怪的解析失败或时通时断时，建议先将系统私密 DNS 临时设为“关闭”再重连对照测试。</div>
</details>

<details class="ct-faq-item">
<summary>开启分应用代理时，白名单模式和黑名单模式该怎么选？</summary>
<div class="ct-faq-body">绝大多数日常用户更适合从白名单模式起步（仅勾选需要走代理的海外 App、浏览器及必要的 Google Play 服务框架），这样银行、政务、外卖、打车和国内视频 App 完全不受影响，也最省流量和电量。如果你依赖大量海外工具与跨应用跳转，再考虑黑名单模式，同时务必勾选绕过银行与敏感应用，并确认已开启“绕过局域网”以保护投屏和 NAS。</div>
</details>

<details class="ct-faq-item">
<summary>为什么手机开了代理后再开 Wi-Fi 热点，连热点的电脑和平板还是没有走代理？</summary>
<div class="ct-faq-body">这是 Android 的默认网络路由限制：普通 Wi-Fi 热点流量走内核转发路径，默认不会自动进入手机本机的 VpnService 虚拟隧道。因此不要指望单靠开启系统热点就能把手机 VPN 分享给电脑、电视或游戏机。多设备共享应改为各自安装对应客户端，或在路由器端部署 OpenWrt 等网关方案。</div>
</details>

<details class="ct-faq-item">
<summary>从 Wi-Fi 走到 5G 蜂窝网络时，为什么钥匙图标还在却刷不出网页？</summary>
<div class="ct-faq-body">切换网络导致出口 IP、网关与 MTU 变化，原有的 TCP 长连接或 QUIC/Hysteria 2 会话可能处于半开假死状态；此外部分运营商 5G 网络对 UDP 存在限速或干扰。可先等待 10–15 秒看是否自动重连，若无响应则短暂切换一次代理开关；如果在 5G 下仅 Hysteria 2 不稳，建议改测同品牌的 TCP 协议节点（如 VLESS/Trojan/Shadowsocks）。</div>
</details>

<details class="ct-faq-item">
<summary>资料库中的 34 家机场是不是只有 3 家能在安卓上用 Clash？</summary>
<div class="ct-faq-body">不是。资料库中“客户端字段明确提及 Clash”的 3 家（光速云、快狸、小明 Cloud）仅代表现有原始资料字段覆盖情况，绝不代表市场上仅这 3 家支持 Clash。另有多家 C 级品牌提及第三方订阅但未点名软件，以及 16 家现行 G 级待核实品牌。此外需特别注意：快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅，普通月付不可判支持。</div>
</details>

<details class="ct-faq-item">
<summary>隐形人、灵猫网络、SOGO云、闪跃、全球云可以在安卓上用 FlClash 或 v2rayNG 导入吗？</summary>
<div class="ct-faq-body">依据当前资料核对，这 5 家品牌均为 F 级，资料明确说明采用专属客户端登录且不提供第三方订阅链接，因此不能直接导入 FlClash、CMFA、v2rayNG、Karing 或 SFA。在安卓上选用这些品牌前，应重点核查其官方自有 APK 的获取来源安全性、CPU ABI 匹配情况、更新记录以及在自身手机 ROM 上的后台保活表现。</div>
</details>
