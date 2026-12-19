## 一、为什么“挑客户端”不应该只看别人推荐的第一名

很多新手一上来就问“全网最好用的客户端是哪个？”，但这个问题本身就没有唯一答案。一个只用 Windows 看网页的办公用户、一个同时带 MacBook + iPhone 出差的自由职业者、一个管理全家 OpenWrt 软路由的折腾玩家，和一个只有 Linux 命令行服务器的开发者，最适合的软件完全不同。

上方客户端选择向导摒弃了毫无依据的“9.9 分排行榜”，而是用<strong>四个硬条件过滤</strong>帮你从 <strong>28 个真实归并实体</strong>里缩小范围：

1. <strong>当前设备平台</strong>：先过滤掉根本不支持你操作系统的软件；
2. <strong>是否接受独立付费商店软件</strong>：苹果生态（iOS/iPadOS 与 Surge Mac）多款成熟软件需在合法地区 App Store 另行付费买断/订阅，不勾选则自动隐藏，避免买完机场才发现预算超支；
3. <strong>是否优先跨 3+ 平台统一软件</strong>：减少多设备同时学习两三套界面和配置规范的心智负担；
4. <strong>是否关注规则 / TUN 管理能力</strong>：高亮资料中明确提及规则分流与 TUN 机制的软件候选。

## 二、按八大真实用户画像快速对照（可直接照着选）

| 用户画像 | 优先关注候选（严格取自 `clients.json`） | 关键理由 | 避坑提醒 |
|---|---|---|---|
| <strong>Windows/macOS 桌面主力</strong> | Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Party、v2rayN | 开源桌面生态成熟，围绕 Mihomo 或多核心管理 | 安装前核对 x64 / arm64 架构，不要下载停更旧版 CFW |
| <strong>Windows + Android 双端统一</strong> | FlClash、Clash Mi、Hiddify、Karing | 跨 4–5 端界面逻辑统一，减少重复学习 | 手机端须单独配置后台保活与分应用代理 |
| <strong>iPhone / iPad（接受商店付费）</strong> | Shadowrocket、Stash、Quantumult X、Surge 5 | 苹果生态积累深、规则生态丰富 | 务必用自有合法地区账号购买，<strong>严禁共享 Apple ID</strong> |
| <strong>iPhone / iPad（希望免费/跨端）</strong> | Hiddify、Karing、Clash Mi、sing-box for iOS | 多端统一核对方便，部分免费入口以商店为准 | 注意各地区 App Store 上架状态动态变化 |
| <strong>Android 轻量多协议</strong> | v2rayNG、FlClash、Clash Meta for Android、sing-box (SFA) | 对 Base64 URI 或 Mihomo YAML 支持明确 | <strong>警惕 NekoBox for Android（2026-11-21 归档与 Play 风险）</strong> |
| <strong>Linux 桌面 / 无头主机</strong> | Clash Verge Rev、v2rayA、sing-box for Desktop、v2rayN | 覆盖桌面 GUI 与 WebUI/服务模式 | 控制台端口务必绑定 `127.0.0.1` 防公网暴露 |
| <strong>OpenWrt / ImmortalWrt 软路由</strong> | OpenClash、PassWall2、Nikki、HomeProxy | 面向固件路由与全家局域网透明代理 | 先查 fw3/fw4、RAM/Flash 并做全量固件备份 |
| <strong>极客多核心排错</strong> | v2rayN（桌面）、sing-box 全系列 | 可按需对比 Xray / sing-box / Mihomo 核心差异 | 切换核心前确认订阅格式匹配（JSON vs YAML vs URI） |

## 三、跨平台软件“统一体验”背后的真实妥协

勾选“优先跨 3+ 平台统一软件”时，你通常会在 <strong>Hiddify、Karing、Clash Mi（5 端）</strong> 或 <strong>FlClash（4 端）</strong> 之间做选择。跨端统一确实省心，但也要提前知道两类客观权衡：
- <strong>高级平台特性深度</strong>：跨平台框架为了兼容多端往往走均衡路线，在极少数 macOS 原生调试、iOS 深度脚本重写或 OpenWrt 固件联动等专精场景下，原生单平台软件（如 Surge Mac、Quantumult X、OpenClash）仍具独特细粒度控制力。
- <strong>配置文件不能无脑直接复制</strong>：即使两端都装了同一个软件名称，桌面端开启的 TUN 权限、端口设置、系统代理选项与手机端 VpnService / Network Extension 依然各有独立边界，迁配置时建议只同步经过核对的订阅或核心规则。

## 四、选定客户端后的三步安全核验动作

1. 点击卡片进入该客户端的独立档案（总表见 [客户端知识中心](/clients/)），只从标注的官方 GitHub 仓库或合法商店入口获取软件；
2. 留意仓库迁移与归档动态（例如 `FlClash` 曾发生 `chen08209/FlClash` → `concord-net/FlClash` 跳转，`Clash Party` 涉及原 `Mihomo Party` 更名，`NekoBox` 已于 `2026-11-21` 归档）；
3. 带着选定的客户端去 [订阅兼容性检查器](/tools/compatibility-check/) 反向核对你的机场品牌与套餐是否明确支持导入。
