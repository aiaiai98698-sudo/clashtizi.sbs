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
