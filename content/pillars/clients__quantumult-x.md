## 一、Quantumult X（圈 X）的核心特征与适用人群

Quantumult X（常见别名：圈 X、`quantumult-x`）是面向 iOS / iPadOS（其他 Apple 设备以商店实时说明为准）的<strong>高阶规则、请求重写（Rewrite）、脚本与 DNS 管理工具</strong>（App Store 官方产品页：`id1443988620`）。

它最适合两类用户：一是熟悉自定义规则、DNS 分流与网络请求调试的进阶苹果用户；二是希望精细掌控分流逻辑与策略图标展示的长期玩家。但如果你只是想“点一下复制订阅、30 秒连上网页办公”，那么圈 X 偏高的配置门槛反而不如 Shadowrocket 或跨平台 Clash Mi 省心。

同样需要牢记：Quantumult X 属于<strong>独立 App Store 付费软件</strong>（`paid_store_check`），不同地区商店售价与上架条件以官方商店实时页为准；<strong>与机场订阅费用完全独立，严禁使用共享 Apple ID。</strong>

## 二、Quantumult X 格式差异：为什么不能直接粘贴 Clash YAML？

圈 X 使用<strong>自有 INI 风格分块配置格式</strong>（`[general]`、`[dns]`、`[policy]`、`[filter_remote]`、`[server_remote]`、`[rewrite_remote]`、`[mitm]`），这与 Clash YAML 和 sing-box JSON 语法完全不同。因此：
- <strong>切勿直接把 Clash YAML 链接塞进圈 X 节点订阅框</strong>；
- 优先查看机场后台是否提供专门的 `Quantumult X` 格式入口，或使用可信本地工具核对节点列表（<strong>再次警告：绝不要把含个人 Token 的私人订阅 URL 交给陌生在线转换站！</strong>）。

## 三、重写脚本、远程资源与 MitM 安全红线

圈 X 社区流传着大量“去广告重写”“脚本自动化”远程链接。在使用前必须守住三条安全底线：
1. <strong>绝不盲装陌生脚本与 MitM 根证书</strong>：开启 `[mitm]` 并信任自定义 CA 后，脚本理论上有权读取对应主机名的 HTTPS 明文通信（含 Cookie 或令牌）。
2. <strong>警惕巨型远程分流列表</strong>：和 Stash / Shadowrocket 一样，iOS 网络扩展对内存极其敏感，只保留真正需要的精简分流，避免 Jetsam 强杀断流。
3. <strong>保持最小权限原则</strong>：若只需要分流访问网页与 AI 工具，只需配置 `[server_remote]` + 基础 `[filter_local]`/`[filter_remote]` + 合理的 `[dns]`，完全不需要启用重写与 MitM。

## 四、与其他 iOS 主流客户端横向对照

| 客户端 | 配置上手难度 | 规则/重写能力 | 与桌面 Clash 协同度 | 适合人群 |
|---|---|---|---|---|
| <strong>Quantumult X</strong> | 中高（自有分块语法） | <strong>极强（重写/脚本生态）</strong> | 较低（格式不互通） | 进阶苹果玩家、熟悉重写与分流 |
| <strong>Shadowrocket</strong> | 低（导入即用） | 中（基础模块足够） | 一般 | 追求轻量快速上手的 iOS 用户 |
| <strong>Stash</strong> | 低中（Clash YAML） | 强（覆写与规则） | <strong>高</strong> | 桌面主力用 Clash 的双端用户 |
| <strong>Clash Mi / Hiddify / Karing</strong> | 低 | 基础至进阶 | 高（跨 5 端） | 追求跨系统免费/统一体验的用户 |

## 五、常见问题排查与品牌兼容提示

- <strong>导入订阅后节点不显示或协议缺失</strong>：核对订阅格式是否为圈 X 节点格式，并检查软件版本是否跟上机场使用的协议（如 VLESS / Trojan / Shadowsocks / Hysteria 2）。
- <strong>DNS 解析异常或切网断连</strong>：检查 `[dns]` 段内是否叠加了过多慢速 DoH 上游或 `no-system` 设置导致切换 Wi-Fi / 蜂窝网络时无法回退。
- <strong>机场兼容性</strong>：在当前 34 家数据库里，F 级 5 家专属客户端（隐形人、灵猫网络、SOGO云、闪跃、全球云）均不支持导入圈 X；光速云（C）、小明 Cloud（C）、快狸（D 仅限一次性）等须确认后台是否下发圈 X 兼容格式。
