---
seoTitle: "订阅链接、配置文件与跨平台兼容性研究"
description: "解释Base64、Clash YAML、sing-box JSON与Windows/macOS跨平台配置差异。"
updatedAt: "2026-12-19"
sourceRef: "SRC-02 / SRC-05"
breadcrumb: "订阅链接、配置文件与"
wide: false
---
# 订阅链接、配置文件与跨平台差异

> <strong>核心结论：</strong>订阅链接是服务端动态下发的地址，配置文件是本地客户端直接读取的静态文本（如 Clash YAML 或 sing-box JSON）。Windows 与 macOS 使用相同的 Mihomo 内核时配置主体通常相通，但系统代理、TUN 权限与本地路径仍需分别核对。

## 常见订阅与配置格式对照

| 格式 | 常见适用客户端 | 核心注意事项 |
|---|---|---|
| Clash YAML (`proxies/proxy-groups/rules`) | Clash Verge Rev、FlClash、Clash Mi、Stash、OpenClash | 老版 Clash 内核不支持 VLESS/REALITY/AnyTLS 等新字段 |
| sing-box JSON | sing-box (Android/iOS/macOS/Desktop)、部分新客户端 | 结构与 YAML 完全不同，不能直接混用导入 |
| Base64 URI 列表 | v2rayN、v2rayNG、Shadowrocket | 节点级链接，不包含完整分流规则组 |
| 品牌专属登录 | 隐形人、灵猫网络、闪跃、全球云、SOGO云 | 仅限官方客户端登录，无通用第三方订阅链接 |
