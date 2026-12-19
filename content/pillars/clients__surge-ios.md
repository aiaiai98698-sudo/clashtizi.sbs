## 一、Surge 5（Surge iOS）的工程定位与授权特征

Surge 5（`surge-ios`）是面向 iOS / iPadOS 的<strong>专业级网络调试、规则分流与抓包工具</strong>（官方 App Store 产品页：`id1442620678`）。它与普通“代理客户端”的最大区别，在于它本质上是给<strong>开发者、网络工程师与进阶折腾用户</strong>准备的完整网络工具箱。

在费用与授权上，必须准确区分（切勿被旧文章误导）：
- `data/clients/clients.json` 备注指出：App Store 中 Surge 5 显示为<strong>免费下载，但核心完整功能涉及应用内购买（IAP / Pro 授权）</strong>，且具体价格与许可政策因地区及版本变化（<strong>本站绝不编造固定价格</strong>）；
- 它与桌面端 <strong>Surge Mac</strong>（`surge-mac`，未上架 Mac App Store，采用官方站点分发）是<strong>两个独立的软件实体与授权体系</strong>，不能默认买一份两端通用；
- 无论哪一端，都<strong>不包含任何机场节点订阅服务</strong>，且严禁使用共享账号或破解包。

## 二、什么时候值得考虑 Surge 5，什么时候没必要？

- <strong>值得考虑</strong>：你需要深度 HTTP/HTTPS/TCP/UDP 请求分析、清晰的 Dashboard 实时连接排查、精细的规则集与模块（Module）体系、多网络环境自动切换（SSID 策略）等专业能力。
- <strong>没必要多花授权成本</strong>：如果你的日常需求只是稳定使用 AI 工具、查资料、看视频、导入一份机场订阅省心上网，那么 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/) 或跨平台开源工具（[Clash Mi](/clients/clash-mi/)、Hiddify、Karing）已经完全够用。

## 三、Surge 配置格式、模块卫生与调试安全

Surge 使用自有的 `.conf` 配置与 `.sgmodule` 模块体系，<strong>不直接原生读取未经适配的 Clash YAML 文件</strong>：
1. <strong>核对机场是否提供原生 Surge 订阅格式</strong>：导入前先看后台是否提供明确标注的 Surge 配置入口，绝不要把私人 Token 扔进陌生在线转换站。
2. <strong>审慎管理 HTTPS 抓包与 CA 证书</strong>：抓包调试确实是 Surge 强项，但在日常上网时务必关闭对敏感银行/隐私域名的解密，且仅在自己信任的测试设备上安装自签根证书。
3. <strong>留意 iOS 后台内存与电池消耗</strong>：长期开启大规模日志记录或海量规则集会明显推高内存与耗电，日常模式应关掉不必要的全量抓包。

## 四、跨平台与品牌兼容性边界提醒

- <strong>与桌面端协同</strong>：只有当 Mac 上也使用 Surge Mac 时，才具备最一致的 `.conf` 体验；如果电脑用的是 Clash Verge Rev / FlClash / v2rayN，则更建议理解清楚两套规则语法差异后再决定。
- <strong>机场品牌兼容核验</strong>：在当前 34 家数据库里，F 级 5 家专属客户端品牌（隐形人、灵猫网络、SOGO云、闪跃、全球云）均不支持导入 Surge；光速云（C）、小明 Cloud（C）等未在原始字段里逐一点名 Surge，购前仍需确认后台是否下发 Surge 兼容订阅。
