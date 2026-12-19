## 一、四大高频多设备组合的“最省心搭配表”

上方规划器实时读取 28 款真实客户端实体。下面按国内用户最常见的 4 类设备组合，直接给出跨端统一方案与需要独立留意授权的边界：

| 设备组合 | 跨端统一首选（开源/免费核对） | 分端专业组合（体验最深） | 最容易踩的坑 |
|---|---|---|---|
| <strong>Windows + iPhone</strong> | Hiddify / Karing / Clash Mi | Windows `Clash Verge Rev` + iOS `Shadowrocket` / `Stash` | 忘记 iOS 商店软件需另付独立授权费用 |
| <strong>macOS + Android</strong> | FlClash / Hiddify / Karing / Clash Mi | Mac `Clash Verge Rev` + Android `FlClash` / `v2rayNG` | 桌面用 YAML 而 `v2rayNG` 需 Base64 URI 格式 |
| <strong>Windows + Android + OpenWrt</strong> | 电脑/手机 `FlClash` + 软路由 `OpenClash`/`Nikki` | 按固件分支搭配 `PassWall2`/`HomeProxy` | 电视/游戏更新经软路由瞬间烧空小流量包 |
| <strong>macOS + iPad + iPhone + Linux</strong> | Hiddify / Karing / Clash Mi | Mac+iOS `Surge` 体系（独立两份授权）或 `Stash`+`Clash Verge Rev` | 异地多 IP 并发触发机场账号风控 |

## 二、使用多设备规划器后，必须复核的三项条款

1. <strong>安装台数 ≠ 同时在线终端数</strong>：Roxi 明确写明 VIP 3台 / SVIP 5台 / 免费 1台同时在线；宣称“不限设备”的品牌（如光速云、星岛梦、U1S1、唯兔云、二猫云等）仍需核对最新条款中的异地并发与 IP 限制。
2. <strong>警惕“多端共享流量”暗坑</strong>：所有设备共用同一账户月度或总量额度，务必检查每台手机/电脑是否关闭了通过代理全量同步云盘与自动系统大更新。
3. <strong>排查专属客户端锁定风险</strong>：如果规划器显示某品牌属于 F 级（隐形人、灵猫网络、SOGO云、闪跃、全球云），一旦它缺少你其中某一台设备（如 Linux 或 OpenWrt 软路由）的官方客户端，整套多设备方案就会卡死。

更多系统层深度分析请见 [多设备组合适配深度指南](/devices/multiple-devices/)。
