---
seoTitle: "Hiddify、Hiddify App 客户端指南：支持平台、内核条件与订阅核对"
description: "了解Hiddify的官方入口、跨平台多协议及配置导入、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "Hiddify、Hiddify App"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Hiddify、Hiddify App","applicationCategory":"UtilitiesApplication","operatingSystem":"Windows、Android、iOS/iPadOS、macOS、Linux","url":"https://clashtizi.sbs/clients/hiddify/","description":"Hiddify是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台多协议及配置导入，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Hiddify（Hiddify App）支持哪些操作系统？","acceptedAnswer":{"@type":"Answer","text":"根据项目客户端知识库（SRC-05），Hiddify 覆盖五大主流平台：Windows、Android、iOS/iPadOS、macOS 与 Linux，非常适合希望多端统一界面的用户。"}},{"@type":"Question","name":"Hiddify 和 Clash Verge Rev 最大的区别是什么？","acceptedAnswer":{"@type":"Answer","text":"Clash Verge Rev 仅面向 Windows/macOS/Linux 三大桌面平台，围绕 Mihomo 内核与 YAML/Merge 覆写；Hiddify 则额外覆盖 Android 与 iOS/iPadOS，主打五平台统一轻量体验。"}},{"@type":"Question","name":"Hiddify 在 iPhone 上免费吗？所有地区 App Store 都能搜到吗？","acceptedAnswer":{"@type":"Answer","text":"开源项目本身不强制收取软件买断费，但不同地区 App Store 的上架状态、合规条件与费用政策存在差异，请以官方 GitHub 仓库指向的合法商店实时页面为准。"}},{"@type":"Question","name":"装好 Hiddify 就能直接上网了吗？","acceptedAnswer":{"@type":"Answer","text":"不能。Hiddify 只是本地代理客户端软件，本身不包含任何节点服务器或流量，必须导入合法有效的机场订阅或自建节点配置后才能连接。"}},{"@type":"Question","name":"为什么兼容性检查器里“光速云 × Hiddify”显示 G 级而不是 C 级？","acceptedAnswer":{"@type":"Answer","text":"因为光速云原始客户端字段明确点名的是“自研客户端、Clash、Shadowrocket”，没有逐一点名 Hiddify。出于严谨原则，未点名组合保持 G 级待核实。"}},{"@type":"Question","name":"Hiddify 导入订阅后提示超时或 0 节点，先查什么？","acceptedAnswer":{"@type":"Answer","text":"先确认品牌是否允许第三方订阅、复制的链接无空格或双 https:// 错误、本机系统时间准确，并切换一次蜂窝热点测试是否受本地网络/DNS 干扰。"}},{"@type":"Question","name":"Hiddify 支持所有 34 家机场吗？","acceptedAnswer":{"@type":"Answer","text":"不支持。F 级 5 家专属客户端品牌（隐形人、灵猫网络、SOGO云、闪跃、全球云）不提供第三方订阅链接，无法导入 Hiddify。"}},{"@type":"Question","name":"在哪里下载官方正版 Hiddify 最安全？","acceptedAnswer":{"@type":"Answer","text":"仅通过官方 GitHub 仓库（https://github.com/hiddify/hiddify-app）或其明确指向的合法官方应用商店下载，切勿从第三方修改包站获取。"}}]}]
---
# Hiddify、Hiddify App 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>Hiddify是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台多协议及配置导入，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `hiddify` |
| 平台范围 | Windows、Android、iOS/iPadOS、macOS、Linux |
| 关联内核 | Xray / sing-box |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | sing-box |
| 授权方式提示 | 开源项目或免费工具，请以官方许可证为准 |
| 资料来源入口 | <a href="https://github.com/hiddify/hiddify-app" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。
- <strong>独立研究重点：</strong>跨平台多协议及配置导入
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 Hiddify、Hiddify App 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)

## 一、Hiddify 的核心优势：真正的五平台统一开源生态

Hiddify（常见别名：`Hiddify App`、`hiddify`）是当前开源客户端生态里极具代表性的<strong>五平台全覆盖工具</strong>——资料记载支持 <strong>Windows、Android、iOS/iPadOS、macOS、Linux</strong>（官方项目入口：`https://github.com/hiddify/hiddify-app`）。

对于不想在 Windows 学一套 Clash、到 Android 学一套 v2rayNG、到 iPhone 又学一套付费小火箭的多设备用户，Hiddify 的最大价值在于<strong>交互逻辑一致、跨端学习成本极低、且基于现代 sing-box 生态演进，对多协议与订阅格式兼容性友好</strong>。

同时需要注意两项事实边界：
- 虽然开源版本免费（`open_source_or_free_check`），但<strong>各平台发行方式与 iOS/macOS App Store 区域上架状态以官方实时页为准</strong>；
- 客户端本身不附带任何节点，<strong>软件安装成功 ≠ 已有可用网络连接</strong>。

## 二、Hiddify vs Karing vs Clash Mi（三大五平台客户端怎么选？）

在 `data/clients/clients.json`（28 款实体）中，同时覆盖桌面三大系统 + Android + iOS 的代表工具正好有三款：

| 维度 | Hiddify | Karing | Clash Mi |
|---|---|---|---|
| <strong>官方仓库来源</strong> | `hiddify/hiddify-app` | `KaringX/karing` | `KaringX/clashmi` |
| <strong>生态内核倾向</strong> | sing-box 系生态 | 兼容多格式跨端（`KaringX` 组织） | <strong>专注 Mihomo（Clash Meta）内核</strong> |
| <strong>界面与上手门槛</strong> | 极简清爽、新手友好 | 功能较全面、多格式兼容 | 轻量简洁、偏 Clash 用户习惯 |
| <strong>高级规则覆写</strong> | 中等（主打易用） | 较丰富 | 较贴近 Clash YAML 体系 |

一句话选型法：<strong>偏向纯小白多端省心 → 先看 Hiddify；需要多格式兼容性强且兼顾 5 端 → 看 Karing；桌面原本就是 Clash 老用户想延伸到手机 → 看 Clash Mi。</strong>

## 三、五平台安装与架构核对速查表

| 平台 | 核对要点 | 常见避坑 |
|---|---|---|
| <strong>Windows</strong> | 确认 `x64` / `arm64`，仅从官方 Release 下载 | 排查 Defender 误报前先核对 SHA-256，切勿永久关杀软 |
| <strong>macOS</strong> | 区分 Apple Silicon 与 Intel，核对 DMG/PKG 或商店版 | 首次打开留意 Gatekeeper 提示，绝不关闭 SIP |
| <strong>Android</strong> | 确认 APK ABI（`arm64-v8a` 等） | 检查系统单 VPN 槽位与国产 ROM 后台省电冻结 |
| <strong>iPhone / iPad</strong> | 仅通过合法地区官方 App Store 获取 | <strong>严禁使用陌生共享 Apple ID</strong>；留意 Jetsam 内存上限 |
| <strong>Linux</strong> | 区分 AppImage / DEB / RPM 与架构 | 若开启 TUN 需合理权限并避开 Docker/UFW 冲突 |

## 四、订阅格式与 34 家品牌兼容性提醒

由于 Hiddify 支持的格式面较广，导入失败时仍要按以下顺序排查：
1. <strong>先查品牌有没有给第三方订阅</strong>：F 级 5 家（隐形人、灵猫网络、SOGO云、闪跃、全球云）无订阅链接，快狸（D 级）仅限一次性套餐支持 Clash/SR，E 级 2 家（无忧链接、Firefly）存在描述冲突；
2. <strong>核对当前版本与节点协议</strong>：若机场下发较新 `VLESS REALITY`、`Hysteria 2` 或 `AnyTLS` 节点，确保 Hiddify 处于较新正式版而非长期未更新旧包；
3. <strong>留意区域与 DNS 设置</strong>：首次使用建议保持简洁默认分流（区分直连与代理），确认连通后再微调 TUN 或分应用代理。

在我们的兼容性矩阵中，Hiddify 与大多数未明确逐一点名该软件的品牌（包括光速云）目前均如实保留为 <strong>G 级待核实</strong>——不代表不能用，只代表没有完成对应版本的官方点名或本站独立实测。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>Hiddify（Hiddify App）支持哪些操作系统？</summary>
<div class="ct-faq-body">根据项目客户端知识库（SRC-05），Hiddify 覆盖五大主流平台：Windows、Android、iOS/iPadOS、macOS 与 Linux，非常适合希望多端统一界面的用户。</div>
</details>

<details class="ct-faq-item">
<summary>Hiddify 和 Clash Verge Rev 最大的区别是什么？</summary>
<div class="ct-faq-body">Clash Verge Rev 仅面向 Windows/macOS/Linux 三大桌面平台，围绕 Mihomo 内核与 YAML/Merge 覆写；Hiddify 则额外覆盖 Android 与 iOS/iPadOS，主打五平台统一轻量体验。</div>
</details>

<details class="ct-faq-item">
<summary>Hiddify 在 iPhone 上免费吗？所有地区 App Store 都能搜到吗？</summary>
<div class="ct-faq-body">开源项目本身不强制收取软件买断费，但不同地区 App Store 的上架状态、合规条件与费用政策存在差异，请以官方 GitHub 仓库指向的合法商店实时页面为准。</div>
</details>

<details class="ct-faq-item">
<summary>装好 Hiddify 就能直接上网了吗？</summary>
<div class="ct-faq-body">不能。Hiddify 只是本地代理客户端软件，本身不包含任何节点服务器或流量，必须导入合法有效的机场订阅或自建节点配置后才能连接。</div>
</details>

<details class="ct-faq-item">
<summary>为什么兼容性检查器里“光速云 × Hiddify”显示 G 级而不是 C 级？</summary>
<div class="ct-faq-body">因为光速云原始客户端字段明确点名的是“自研客户端、Clash、Shadowrocket”，没有逐一点名 Hiddify。出于严谨原则，未点名组合保持 G 级待核实。</div>
</details>

<details class="ct-faq-item">
<summary>Hiddify 导入订阅后提示超时或 0 节点，先查什么？</summary>
<div class="ct-faq-body">先确认品牌是否允许第三方订阅、复制的链接无空格或双 https:// 错误、本机系统时间准确，并切换一次蜂窝热点测试是否受本地网络/DNS 干扰。</div>
</details>

<details class="ct-faq-item">
<summary>Hiddify 支持所有 34 家机场吗？</summary>
<div class="ct-faq-body">不支持。F 级 5 家专属客户端品牌（隐形人、灵猫网络、SOGO云、闪跃、全球云）不提供第三方订阅链接，无法导入 Hiddify。</div>
</details>

<details class="ct-faq-item">
<summary>在哪里下载官方正版 Hiddify 最安全？</summary>
<div class="ct-faq-body">仅通过官方 GitHub 仓库（<code>https://github.com/hiddify/hiddify-app</code>）或其明确指向的合法官方应用商店下载，切勿从第三方修改包站获取。</div>
</details>
