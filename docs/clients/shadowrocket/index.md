---
seoTitle: "Shadowrocket、小火箭 客户端指南：支持平台、内核条件与订阅核对"
description: "了解Shadowrocket的官方入口、Apple设备规则代理、订阅及购买条件、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "Shadowrocket、小火箭"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Shadowrocket、小火箭","applicationCategory":"UtilitiesApplication","operatingSystem":"iOS/iPadOS（原资料）；其他Apple设备以商店为准","url":"https://clashtizi.sbs/clients/shadowrocket/","description":"Shadowrocket是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究Apple设备规则代理、订阅及购买条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；软件是网络工具，不附送机场服务或节点。"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"买了 Shadowrocket（小火箭）后，是不是所有机场的节点都能直接导入使用？","acceptedAnswer":{"@type":"Answer","text":"不能。Shadowrocket 只是独立的 iOS/iPadOS 网络工具软件，本身不附送节点或流量，能否导入完全取决于机场套餐是否提供第三方订阅链接。依据本站 34 家品牌档案，隐形人、灵猫网络、SOGO云、闪跃、全球云属于 F 级（专属客户端、无订阅链接），小火箭无法导入；快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅且当前无对应一次性价格表；无忧链接与 Firefly 为 E 级冲突待核。当前资料字段明确提及 Clash/Shadowrocket 的仅有 3 家（光速云、快狸、小明 Cloud），但这仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持。"}},{"@type":"Question","name":"Shadowrocket 现在在 App Store 到底多少钱？为什么不直接标出具体价格？","acceptedAnswer":{"@type":"Answer","text":"本站不伪造或搬运易过期的 App Store 实时价格。不同国家/地区的商店上架状态、货币税费及开发者定价策略会随时调整，且网络上流传的二手报价截图往往已经失效。查阅 Shadowrocket、Stash、Quantumult X 或 Surge 5 时，唯一可信依据是你本人 Apple ID 所在地区的实时 App Store 结算页面（官方美区页面 ID 为 id932747118）。"}},{"@type":"Question","name":"可以用网上免费分享的共享 Apple ID 或商家赠送账号下载 Shadowrocket 吗？","acceptedAnswer":{"@type":"Answer","text":"绝对不建议。一旦误在系统「设置 → 顶栏 Apple 账户（iCloud）」而非「App Store → 媒体与购买项目」登录共享账号，对方可通过「查找」锁定或抹除设备，并可能触发通讯录、照片、备忘录等隐私同步外泄。即便只在商店登录，共享账号也极易因异地风控被停用，导致无法更新协议兼容版本。稳妥做法是自行注册并独立管理对应地区的 Apple ID，开启双重认证。"}},{"@type":"Question","name":"Shadowrocket 和 Stash、Quantumult X、Surge 5、Clash Mi 有什么核心区别？","acceptedAnswer":{"@type":"Answer","text":"五者定位与配置格式不同，并非速度排名。Shadowrocket 擅长轻量导入 Base64/URI 节点列表与原生 .conf 规则；Stash 与 Clash Mi 面向 Clash/Mihomo YAML 策略组，适合桌面端也在用 Clash 系的用户；Quantumult X 侧重高阶分流规则、请求重写与脚本；Surge 5 定位移动端专业网络诊断与调试（资料列含应用内购买）。此外 SFI、Hiddify、Karing 为跨平台/sing-box 生态常见备选，选型前应先核对自己的机场订阅格式。"}},{"@type":"Question","name":"为什么导入订阅后节点列表是空的，或者比机场网页上显示的少了很多？","acceptedAnswer":{"@type":"Answer","text":"常见原因有四类：第一，复制了格式不匹配的接口（如 sing-box JSON 或含复杂字段的 Clash 模板）；第二，订阅链接已过期、被防火墙拦截或套餐流量耗尽；第三，订阅里混入了旧版客户端不认识的新协议（如 AnyTLS 或含 REALITY/Vision 新参数的 VLESS，旧解析器会静默跳过节点）；第四，机场属于 F 级专属客户端模式不发第三方订阅。排查时先在浏览器核对订阅是否返回文本，再确认客户端是否为官方商店较新版。"}},{"@type":"Question","name":"Shadowrocket 连接后测速全部超时，第一步最该查什么？","acceptedAnswer":{"@type":"Answer","text":"优先查三件事：一是手机「设置 → 通用 → 日期与时间」是否开启自动对时（VMess 与 Trojan 对系统时钟精度和 TLS 证书有效窗口非常敏感，时间偏差会表现为看似全节点超时）；二是关闭代理后原生浏览器能否正常联网（排查酒店/校园网 Captive Portal 认证页）；三是切到蜂窝热点复测，排除当前局域网防火墙阻断代理端口。排除本地环境后，再核查机场账户有效期与并发设备上限。"}},{"@type":"Question","name":"为什么 iPhone 锁屏几分钟或打开大型游戏后，Shadowrocket 会自动断开？","acceptedAnswer":{"@type":"Answer","text":"最常见原因是触发了 iOS 的 Jetsam 内存强杀机制。所有 iOS 代理工具都运行在独立的 NEPacketTunnelProvider 扩展进程里，系统赋予它的后台内存上限远低于前台 App。同时挂载多份十万级域名/IP 规则集、长期开启全局 HTTPS 解密（MITM）、堆叠大量正则脚本或高并发测速都会推高内存峰值，被系统静默 SIGKILL。精简规则与模块、日常关闭 MITM 通常能显著改善稳定性。"}},{"@type":"Question","name":"普通上网、看视频或使用 AI 工具，需要安装 Shadowrocket 的 CA 根证书开启 HTTPS 解密吗？","acceptedAnswer":{"@type":"Answer","text":"完全不需要。HTTPS 解密（MitM）会授予代理工具伪造任意站点 TLS 证书并查看明文请求的权限，属于全设备级信任降级。绝对不要下载和信任群文件、博客或陌生教程分享的现成根证书，也不要开启 hostname = * 全局解密，否则不仅会导致银行、支付等采用证书固定的 App 报错断网，还会暴露敏感凭证并拉高内存消耗。仅在开发者本人明确需要调试特定非敏感域名时，才可用本机随机生成的新证书短时开启。"}},{"@type":"Question","name":"Shadowrocket 的全局路由里「配置」「代理」「直连」「场景」应该怎么选？","acceptedAnswer":{"@type":"Answer","text":"日常主力选「配置（Config）」，按规则实现国内直连与海外分流；「代理（Proxy）」适合短期排障验证节点本身是否可用，长期开启会迅速消耗流量且拖慢国内应用；「直连（Direct）」保持隧道开启但不转发到代理节点，仅用于临时对比原生网络；「场景（Scene）」配合按需连接可实现按 Wi-Fi SSID 自动切换，例如回到部署了 OpenClash 软路由的家里自动断开手机代理，避免双层套娃。"}},{"@type":"Question","name":"为什么手机在 5G 蜂窝网络下 Hysteria 2 节点经常断流或不如 TCP 节点稳？","acceptedAnswer":{"@type":"Answer","text":"Hysteria 2 基于 QUIC（UDP）传输，依据本站 protocols.json 资料，它对运营商 UDP QoS 限速和路由器防火墙策略非常敏感。在部分时段或校园/企业 Wi-Fi、蜂窝基站上，UDP 数据包会被限速或直接丢弃，导致实际体验反而不如常规 TCP 类节点。遇到此类情况时，只需切换到同一订阅下的 VLESS/TLS、Trojan 等 TCP 节点进行对比，不必误判为整条机场瘫痪。"}},{"@type":"Question","name":"同一个 iPhone 可以同时开启 Shadowrocket 和另一款代理软件（如 Stash 或自研 App）吗？","acceptedAnswer":{"@type":"Answer","text":"常规个人配置下不行。iOS 同一时间通常只允许一个基于 NEPacketTunnelProvider 的 VPN 隧道处于激活状态。若两款工具都开启了「按需连接（On-Demand）」，切换网络时会触发两个隧道互相抢占、状态栏图标闪烁甚至彻底断网。排查时请在系统「设置 → VPN」中检查并只保留一款工具启用按需连接。"}},{"@type":"Question","name":"光速云、快狸、小明 Cloud 在 Shadowrocket 上的实际适配条件有何区别？","acceptedAnswer":{"@type":"Answer","text":"按本站资料库记录：光速云为 C 级，资料明确提及自研客户端及 Clash、Shadowrocket（含 99 元/年轻量版 69GB/月与 147 元一次性 247GB 总额等七档套餐，注意非实际 8.25 元月付；2026-08-19 复核截图含 Shadowsocks/VLESS/AnyTLS 记录），具体系统与套餐限制仍需核对；快狸为 D 级，Clash 与 Shadowrocket 仅限一次性订阅且当前无对应价格表，普通月付不可判支持；小明 Cloud 为 C 级，资料列 Clash/Shadowrocket 第三方订阅（注意 365 天 600GB/2000GB 为年总额而非月额度）。"}}]}]
---
# Shadowrocket、小火箭 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>Shadowrocket是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究Apple设备规则代理、订阅及购买条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；软件是网络工具，不附送机场服务或节点。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `shadowrocket` |
| 平台范围 | iOS/iPadOS（原资料）；其他Apple设备以商店为准 |
| 关联内核 | 需以官方发布说明为准 |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | 需核对官方文档 |
| 授权方式提示 | 应用商店付费/内购需按地区核对，与机场订阅分开计费 |
| 资料来源入口 | <a href="https://apps.apple.com/us/app/shadowrocket/id932747118" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>App Store产品页已核对；软件是网络工具，不附送机场服务或节点。
- <strong>独立研究重点：</strong>Apple设备规则代理、订阅及购买条件
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 Shadowrocket、小火箭 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)

## 三层权责边界：App Store 账号、Shadowrocket 授权与机场订阅必须分开算账

在 iPhone 或 iPad 上搭建规则代理环境时，最常见的误判并不是选错某一条节点，而是把<strong>客户端工具软件</strong>、<strong>苹果商店地区分发资格</strong>以及<strong>机场订阅服务</strong>混为一谈。clash梯子始终坚持同一套核查顺序：先确认设备系统与软件获取条件，再核对机场套餐的第三方订阅权限，最后才比较价格、协议与线路。

按照本站 `data/clients/clients.json` 档案（核查备注 `2026-12-09`，入口已查阅，具体安装包与授权条件待发布前核验），Shadowrocket（中文俗称“小火箭”）的官方 App Store 入口为 <a href="https://apps.apple.com/us/app/shadowrocket/id932747118" rel="noopener noreferrer" target="_blank">Shadowrocket 官方 App Store 页面</a>，平台字段标注为 <strong>iOS/iPadOS（原资料）；其他 Apple 设备以商店为准</strong>，许可类型为 `paid_store_check`（付费商店核验），核心特征说明非常明确：<strong>软件是独立开发的网络工具，不附送任何机场服务或节点</strong>。

把 iOS 端投入拆成三份互不相干的账单，能立刻消除九成以上的售后纠纷：

| 权责层次 | 负责主体 | 决定了什么 | 不决定什么 | 常见误区 |
|---|---|---|---|---|
| Apple ID 与商店地区 | Apple 与本人账号 | 能否在对应地区 App Store 搜索、下载并更新该应用 | 不代表软件免费，不含代理线路 | 误以为换区后已购记录自动同步 |
| Shadowrocket 软件授权 | 开发者与 App Store | 获得 iOS/iPadOS 规则代理工具本体使用与更新权 | 不含节点 IP、带宽、流量或 AI 解锁 | 误以为买完即可上外网 |
| 机场节点订阅服务 | 第三方订阅商 | 是否提供兼容订阅、节点地区、协议与并发额度 | 不代替开发者处理 iOS 内存与系统兼容 | 买了 F 级机场却找小火箭客服 |

关于价格，本站<strong>绝不伪造或搬运易过期的 App Store 实时售价</strong>。商店标价随地区税率、汇率及内购档位动态变化，唯一可信依据是你本人 Apple ID 所在地区的实时商店页面。搜索时也需警惕图标近似的仿冒 App 或“包月加速器”，认准官方页面 ID `id932747118` 与开发者名称，任何要求先买月度会员的软件都与原版 Shadowrocket 无关。

## Apple ID 与分发合规防线：为什么绝对不能碰“共享账号”与非商店安装包

由于不同国家/地区的 App Store 对网络工具上架政策不同，网上充斥着“免费共享美区 Apple ID”“买机场送小火箭账号”和企业签名侧载包。站在安全角度，这些捷径带来的风险远超省下的注册时间。

### 共享 Apple ID 与侧载包的四类风险

1. <strong>iCloud 激活锁与远程抹除</strong>：误在「设置 → 顶栏 Apple 账户」而非「App Store → 媒体与购买项目」登录共享账号时，对方可通过「查找」锁定或抹除整台设备。
2. <strong>隐私数据静默同步</strong>：哪怕短暂误开 iCloud 同步，通讯录、照片、备忘录和钥匙串信息都可能上传至他人云端，极难彻底剥离。
3. <strong>风控停用导致断更</strong>：共享账号频繁异地登录极易被锁定停用，已装应用将无法更新协议兼容（如 AnyTLS 解析），系统升级后还可能反复弹窗锁死。
4. <strong>非商店侧载包劫持</strong>：代理软件接管全设备流量与 DNS，安装来历不明的 `.ipa` 破解包或企业签等同于把流量入口交给不可审计的第三方。

稳妥做法只有一条：<strong>自行注册并独立掌控对应地区的 Apple ID，开启双重认证，仅在商店购买项目内下载，绝不向他人泄露密码或验证码</strong>。

## 横向选型对比：Shadowrocket 与七款 iOS 主流客户端的能力边界

在 `data/clients/clients.json` 收录的 Apple 移动端生态中，Shadowrocket 并非唯一选择，也不是在所有维度都最强的工具。选错软件往往会带来无谓的格式转换折腾或功能浪费。下面结合资料库已核查的真实字段，将 Shadowrocket 与七款常见对比对象——Stash、Quantumult X、Surge 5、SFI（sing-box for iOS）、Hiddify、Karing、Clash Mi——以及三款轻量补充工具（Streisand、Potatso、OneClick）放在同一张工程矩阵里对照：

| 客户端名称 | 资料库记录官方入口来源 | 许可核验类型 | 核心 / 配置定位 | 最适合的工程场景 | 主要短板与核查提示 |
|---|---|---|---|---|---|
| <strong>Shadowrocket（小火箭）</strong> | App Store `id932747118` | `paid_store_check` | 独立规则代理，支持 URI 节点列表与 `.conf` 规则配置 | 追求轻量导入、快速切换节点、需要基础规则与按需连接的用户 | 复杂策略组与多层 Clash YAML 覆写体验不如 Clash 系客户端；版本更新需核对商店地区 |
| <strong>Stash</strong> | App Store `id1596063349` | `paid_store_check` | Clash 风格规则、策略组与覆写（资料注 Apple TV 等以商店为准） | 桌面端已使用 Clash Verge Rev/OpenClash，想复用同类 YAML 策略组逻辑的用户 | 对只习惯单条 URI 粘贴的新手学习曲线略高；具体协议与平台支持按版本核对 |
| <strong>Quantumult X（圈 X）</strong> | App Store `id1443988620` | `paid_store_check` | 高级规则、请求重写、脚本与 DNS 调试 | 重度折腾分流规则、本地重写与 HTTP 调试策略的进阶玩家 | 配置文件语法独树一帜，机场原生下发格式常需转换；高阶脚本易拉高扩展内存 |
| <strong>Surge 5</strong> | App Store `id1442620678` | 资料列含应用内购买，需核验 | 移动端网络诊断、抓包分析、规则与专业授权 | 网络工程师、开发者需要深度排查移动端请求链路与协议异常 | 授权体系与内购档位较复杂（具体功能按地区与版本核对），不适合纯小白盲买 |
| <strong>SFI（sing-box for iOS）</strong> | 官方 Apple 客户端文档 | 开源/免费核验 | sing-box 官方原生体系（SFI/SFM/SFT） | 使用自建 sing-box JSON 或多端统一 sing-box 核心的高级用户 | App Store 名称与分发渠道可能变化，须从官方文档复核；JSON 语法对新手不友好 |
| <strong>Hiddify</strong> | GitHub `hiddify/hiddify-app` | 开源/免费核验 | 跨五平台（含 iOS），涉及 sing-box/Xray 核心 | 希望手机、电脑、平板统一同一套免费跨平台界面与订阅格式 | 不同平台的发行版功能存在差异；iOS 端需确认官方分发入口与商店状态 |
| <strong>Karing</strong> | GitHub `KaringX/karing` | 开源/免费核验 | 跨五平台，sing-box 系，支持 Clash/sing-box 路由规则 | 同时拥有多条机场订阅、希望跨端管理路由分流规则的用户 | 多订阅合并与规则优先级需仔细校验，避免误伤直连或引发回环 |
| <strong>Clash Mi</strong> | GitHub `KaringX/clashmi` | 开源/免费核验 | 跨五平台，Mihomo 核心与 YAML 配置 | 习惯 Mihomo 生态、需要桌面与 iOS 共用 YAML 逻辑的轻量用户 | 具体 iOS 发布包、签名分发方式与系统版本要求须以项目当期发布为准 |

此外，资料库中还有三款常被问及的 iOS 轻量客户端可供备选辨析：<strong>Streisand</strong>（App Store `id6450534064`，资料列举 VLESS、VMess、Trojan 及 Hysteria 等，具体版本支持需确认）、<strong>Potatso</strong>（App Store `id1239860606`，本次商店资料称兼容 Mihomo(Clash)，并列出月订阅、年订阅或一次性购买，旧协议描述已归为历史资料，选型时务必区分“老教程里的 Potatso”和“现行内购版 Potatso”）以及 <strong>OneClick</strong>（App Store `id1545555197`，轻量客户端，商店资料列出 Shadowsocks、Trojan、VMess 等，适合基础协议辨识）。

### 快速选型决策树

- <strong>追求轻量导入与社区资料丰富</strong>：优先考虑 Shadowrocket，前提是已确认机场下发第三方订阅（非 F 级）。
- <strong>桌面端已重度使用 Mihomo YAML 策略组</strong>：Stash 或 Clash Mi 配置心智一致，可减少订阅反复转换。
- <strong>需要抓包调试、DNS 追踪或深度重写</strong>：Surge 5 或 Quantumult X 更贴合诊断场景，但须先核清授权档位与内存开销。
- <strong>不想在商店购买闭源工具、希望跨端开源统一</strong>：从官方渠道核对 SFI、Hiddify、Karing 与 Clash Mi 当期分发入口。

<strong>以上对比仅反映软件定位与公开资料边界，不代表速度排名</strong>。链路与协议一致、未触发内存强杀的前提下，实际网速主要由出口线路、中转质量、运营商互联与本地信号决定。

## 订阅格式与解析机制：Base64 节点列表、规则配置与多协议兼容边界

把订阅链接复制进 Shadowrocket 后，看似只点了一次“添加订阅”，后台其实经历了一套完整的拉取、解码、字段校验与对象实例化流程。一旦订阅内容格式与客户端解析器不匹配，最常见的表象就是“更新成功但节点数为 0”“只导入了一半节点”或“节点都在，一测速全超时”。

### 三种常见订阅返回形态的差异

1. <strong>Base64 编码的单行 URI 列表（Shadowrocket 最常见兼容形态）</strong>：服务器返回一段经过 Base64 编码的文本，解码后每一行都是一条独立的节点 URI（例如 `ss://`、`trojan://`、`vmess://`、`vless://` 等）。Shadowrocket 对这类列表的容错度很高，但缺点是<strong>它只携带节点参数，不携带分流规则与策略组结构</strong>。你必须另外挂载一份本地或远程的 `.conf` 配置文件，才能实现国内外分流、去重与直连豁免。
2. <strong>Shadowrocket 原生 `.conf` 配置文件</strong>：采用 `[General]`、`[Proxy]`、`[Proxy Group]`、`[Rule]`、`[URL Rewrite]`、`[MITM]`、`[Host]` 等 INI 风格分段结构。它与 Surge/Quantumult X 的规则语法有相近之处但并不完全互通，直接把 Surge 模块或 QX 脚本原样塞入 Shadowrocket 往往会导致部分语法被静默忽略或规则失效。
3. <strong>Clash / Mihomo YAML 与 sing-box JSON</strong>：YAML 文件包含完整的 `proxies`、`proxy-groups`、`rules`、`dns` 层级，而 sing-box JSON 采用严格强类型的 `inbounds`/`outbounds`/`route`/`dns` 结构。虽然部分较新版本的客户端对 Clash YAML 订阅具备一定的节点提取或转换导入能力，但它<strong>并不能无损还原所有 Mihomo 高级字段（例如复杂的 `proxy-providers` 外部集合、自定义 `sniffer` 规则或特定 `geox` 逻辑）</strong>。如果在导入 Clash 专用链接时出现字段缺失，最稳妥的做法是回到机场后台寻找专门的“通用/Shadowrocket 订阅”接口，或切换到原生吃 YAML/JSON 的客户端。

还有一条隐蔽的工程坑：部分机场后台通过 HTTP 请求头中的 `User-Agent` 动态判断返回什么格式。当 Shadowrocket 拉取订阅时发送自身的 UA，正常情况下后端会返回 URI 列表；但如果用户手滑把“带 Clash 转换参数的固定链接”粘了进去，或者机场后端的转换网关（subconverter）版本陈旧、未同步支持新协议，就会把 `vless://` 或 `anytls://` 字段吞掉或改错，导致客户端里只剩老旧节点甚至一片空白。

### 六大主流协议在 Shadowrocket 中的兼容与排雷清单

结合本站 `data/protocols/protocols.json` 档案的核查结论，下表梳理了六类协议在移动端最容易踩的坑。请特别注意，<strong>协议名称相同，并不代表所有传输层子参数和旧版客户端都能正常解析</strong>：

| 协议名称 | 底层特征与核心依赖 | Shadowrocket 与 iOS 端适配提示 | 常见失效现象与排查重点 |
|---|---|---|---|
| <strong>VLESS</strong> | 无状态轻量传输协议，本身不强制内置加密，通常依赖 TLS 或 REALITY 等安全层 | 需核对客户端版本是否覆盖对应传输组合（如 REALITY、Vision 流控、XTLS 参数） | 机场宣传支持 VLESS，不等于旧版客户端或转换网关能完整识别其 `pbk`/`sid`/`spx`/`flow` 参数；参数被截断即表现为握手失败 |
| <strong>Trojan</strong> | 模仿标准 TLS/HTTPS 流量，依赖有效 TLS 证书与密码鉴权 | Shadowrocket、Stash、sing-box 等普遍支持常见 Trojan 配置 | 域名证书过期、手机系统时间偏移、SNI 填写错误或 ALPN 不匹配，都会表现为全部 Trojan 节点 TLS 握手超时 |
| <strong>Shadowsocks (SS)</strong> | 经典轻量加密协议，分传统 AEAD 与较新的 SS-2022 加密套件 | 传统 AEAD 兼容面极广；SS-2022 需较新客户端版本与精确密钥格式 | 本站资料显示，部分品牌宣传页写 VLESS 而 `2026-08-11` 复核测速截图显示 Shadowsocks，常源于不同订阅接口或历史批次差异 |
| <strong>VMess</strong> | V2Ray 生态早期协议，依赖 UUID 鉴权，支持多种传输方式 | 主流版本普遍支持标准 VMess 节点，注意核对 `alterId` 与 TLS/WS 路径 | 对客户端系统时钟误差极度敏感；如果关闭了自动对时且时间偏差超出允许窗口，会出现看似节点全灭的鉴权失败 |
| <strong>Hysteria 2</strong> | 基于 QUIC（UDP）的拥塞控制传输协议，主打高丢包/高延迟链路吞吐 | 需较新版本客户端及匹配的认证、带宽与端口跳跃字段支持 | 在蜂窝网络或严格的企业/校园 Wi-Fi 下极易触发运营商 UDP QoS 限速或直接封禁 UDP，此时表现反而可能不如常规 TCP 协议 |
| <strong>AnyTLS</strong> | 较新的 TLS 代理协议，在本站 `2026-08-19` 复核快照（如光速云相关截图）中已可见 | 对客户端与内核版本要求较新，旧版工具可能完全无法识别该协议头 | 订阅中混入 AnyTLS 节点时，旧客户端往往直接跳过不导入，造成“节点数量对不上”；优先升级正规来源的新版本再核对 |

看到这里就能理解为什么本站一直反对“一上来就用旧版客户端测速评价机场”：当你手里拿的是长期未更新的旧安装包、或者走了一个老化的订阅转换接口时，VLESS/REALITY、SS-2022、Hysteria 2 与 AnyTLS 都有可能在解析阶段直接“人间蒸发”，你以为是机场节点缩水，实际上是本地客户端解析断代。

## iOS 底层隧道约束：NEPacketTunnelProvider、单 VPN 槽位与 Jetsam 内存治理

很多用户从桌面电脑切到 iPhone 后会有强烈落差：“同样的订阅、同样的 Wi-Fi，为什么电脑开一周稳如泰山，手机锁屏半小时图标就没了？”答案并不在节点质量，而在苹果 iOS 操作系统对第三方网络工具施加的三道硬约束。

### 第一道约束：主应用与隧道扩展进程的物理分离

iOS 不允许第三方 App 直接篡改系统内核路由表，也不允许长期挂载无界面后台守护进程。Shadowrocket、Stash、Quantumult X、Surge 5 与 SFI 都必须建立在苹果官方的 <strong>Network Extension（网络扩展）</strong>框架之上，实际转发数据包的组件名为 `NEPacketTunnelProvider`。

点击 Shadowrocket 首页开关时，App 主界面只是发了一条控制指令，真正创建虚拟网卡、接收系统 TCP/UDP 报文、执行 DNS 解析、遍历规则并转发加密隧道的，是另一个被系统严格关在沙盒里的扩展进程（Packet Tunnel Extension）。即便你随后划掉主 App 的多任务卡片，只要隧道扩展本身没有崩掉，代理依然会继续工作；反过来，哪怕主 App 还挂在后台，只要扩展进程被系统杀掉，你的手机也会瞬间退回直连或断网。

### 第二道约束：标准个人设备的单 VPN 槽位互斥

在常规个人 iPhone/iPad 配置下，iOS 的 `NETunnelProviderManager` 同一时间只允许一个基于 `NEPacketTunnelProvider` 的 VPN 配置处于激活状态。如果你的手机同时装了 Shadowrocket、Stash、Hiddify 以及某个机场的自研 App，甚至还装着公司办公 VPN，它们都在争夺这唯一一个系统槽位。

常见事故场景是这样的：用户昨天给软件 A 开启了“按需连接（On-Demand）”，今天又打开软件 B 点了连接。软件 B 强行接管槽位后，一旦切换 Wi-Fi 或唤醒屏幕，软件 A 的按需规则又触发重新拉起，两个隧道在后台来回抢占，用户看到的现象就是屏幕右上角 VPN 图标疯狂闪烁、网页转圈打不开。<strong>排错第一准则：在同一台 iOS 设备上，只保留一个启用“按需连接”的代理工具，其余备用工具的按需开关一律关闭。</strong>

### 第三道约束：Jetsam 内存红线与静默强杀

为了保证微信、相机或大型游戏拥有充足可用内存，iOS 的 <strong>Jetsam</strong> 内存守护机制会给后台扩展进程设定远低于前台 App 的硬内存上限。哪怕你用的是最新旗舰 Pro Max 机型，后台网络扩展能安全动用的常驻内存依然极其克制。一旦内存峰值越线，系统会直接发出不可捕获的 `SIGKILL` 将扩展强行杀掉——没有任何错误弹窗，只有状态栏里的 VPN 图标悄悄消失。

| 高危内存消耗源 | 为什么会触发 Jetsam 强杀 | 稳妥的工程减负方案 |
|---|---|---|
| 同时加载多份十万级域名/IP 规则集 | 更新与编译阶段会同时保留旧树与新树，瞬时峰值直接翻倍 | 合并重复来源，仅保留日常必须的精简规则集合；把大库留给软路由或桌面端 |
| 长期常驻大量正则重写与复杂 JS 脚本 | JavaScript 引擎常驻堆内存与正则回溯缓冲持续占用扩展空间 | 删除“装了半年没用过”的远程重写和脚本，只按需开启少量透明可审计规则 |
| 全量开启 HTTPS 解密（MITM）与大包抓包日志 | TLS 双向握手会话、证书缓存及 HTTP 请求/响应体留存在内存里 | 日常使用坚决关闭全局 MITM 与详细抓包记录，排查完问题立刻停用 |
| 在低内存状态下触发全量高并发节点测速 | 同时向几十上百个节点建立 TLS/QUIC 握手会瞬间推高缓冲占用 | 分组或降低并发测速数，优先针对当前常用地区测活 |
| 维护过期的巨型远程模块堆叠 | 不同作者的模块反复覆盖相同域名，冗余条目徒增解析开销 | 定期做“模块大扫除”，用最小规则集跑通日常流量 |

理解了这三条底层机制，遇到“刷短视频突然断流”“打开重度 3D 手游后代理掉线”“夜间充电锁屏后清晨发现 VPN 掉了”这类问题时，你就不会盲目换机场或重置手机，而是优先给 Shadowrocket 的扩展进程“瘦身”。

## 规则、模块与远程重写卫生：精简加载策略与不可信脚本排查

Shadowrocket 之所以在 iOS 圈长期流行，一个重要原因是生态里有大量现成的远程 `.conf` 配置、`.sgmodule` 风格模块与重写脚本。但对于安全与稳定性要求稍高一点的用户来说，<strong>“一键导入网友整理的超级全能懒人配置”恰恰是最大的隐患来源</strong>。

### 什么是“配置卫生（Config Hygiene）”？

一份健康的规则配置应当具备四个特征：<strong>来源可溯、体积克制、权责清晰、更新可控</strong>。如果你导入了一份你完全看不懂里面写了什么的远程配置，实际上发生了三件事：

1. <strong>分流策略被黑盒接管</strong>：你无法确定作者有没有把某些金融、网银、政企或个人域名误写进代理组（导致风控封号或延迟飙升），也无法确认作者有没有把某些广告追踪甚至钓鱼域名导向奇怪的代理出口。
2. <strong>远程依赖链条极其脆弱</strong>：很多所谓的“懒人包”内部嵌套引用了七八个不同 GitHub 仓库或短链的远程 rule-set 和脚本。只要其中某一个上游仓库删库、改名、被劫持或遭遇 DNS 污染，你的 Shadowrocket 就会在更新时报错、规则退化甚至回退到异常分支。
3. <strong>静默引入重写与隐私风险</strong>：更危险的是包含 `[URL Rewrite]`、`[Script]` 和 `[MITM]` 的远程模块。一旦你照着教程一路点“信任证书并启用模块”，那些远程脚本就获得了修改你浏览请求头、读取 API 返回体甚至提取登录凭证的技术能力。哪怕你当时看上的只是一个“界面去广告”或“某 App 增强”的小功能，背后附带的远端脚本如果后续被作者悄悄更新或遭仓库劫持，风险边界是完全失控的。

### 推荐的精简规则分层思路

构建一份自己能掌控的 Shadowrocket 配置时，可以遵循由轻到重的四层结构，且每一层都应当有明确的退出机制：

- <strong>第一层：本地局域网与系统关键服务直连</strong>。包括 RFC 1918 私有网段（`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`）、mDNS/AirDrop/CarPlay 局域网发现、Apple 推送通知（APNs）及系统时间同步域名。这一层放最顶部且全部 `DIRECT`，避免开启代理后连不上家里路由器后台、打印机或收不到通知。
- <strong>第二层：高频明确直连与明确代理域名</strong>。把你确定要直连的国内网银、支付、政务、视频网站放直连；把你明确要走代理的常用工具、AI 对话平台与海外文档站单独建组（例如 `AI-Services` 策略组），方便单独切换合规地区节点而不影响其他网页。
- <strong>第三层：精简的 GeoIP / 兜底规则</strong>。通过维护良好、体积精简的国内 IP 列表匹配 `DIRECT`，最后一条以 `FINAL` 规则统一兜底。这样既不用往手机内存里塞入几十万条零碎域名，也能在日常 99% 的场景下获得准确分流。
- <strong>第四层：独立可开关的调试/增强模块（默认全关）</strong>。任何涉及脚本、重写或 HTTPS 解密的模块都必须与主配置物理剥离，平时处于关闭状态，仅在明确知道自己要做什么的几分钟内按需启用。

### 审视远程配置的快速五问清单

导入任何网络 `.conf` 或模块前，用文本编辑器核对五点：是否含 `[MITM]` `hostname = *`（含则丢弃）；是否引用陌生短链或明文 `http://`（有则拒用）；`[Rule]` 有无指向未知 IP/节点（有则剔除）；体积是否动辄数 MB（警惕 Jetsam 强杀）；维护者停更后能否独立接管（不能就勿作主力）。

## HTTPS 解密（MitM）安全边界：根证书原理、风险清单与禁用场景

在 iOS 网络工具的教程区，“如何生成并信任 CA 根证书开启 HTTPS 解密（MitM）”几乎是流量最高的话题之一，但也是最容易被新手低估风险的操作。作为一名负责任的技术编辑，必须先把底层原理和真实后果讲透。

### MitM 的本质是什么？

正常情况下，当你用手机浏览器访问银行官网或登录邮箱时，TLS 端到端加密保证了中间任何节点（包括代理软件本身）都只能看到目标域名（SNI）和加密乱码，看不到你的密码、Cookie、聊天记录和表单内容。

而当你开启 <strong>HTTPS 解密（MitM，Man-in-the-Middle 中间人）</strong>并在 iOS「设置 → 通用 → 关于本机 → 证书信任设置」中手动打开了某张根证书的完全信任开关后，你的手机系统就等于签发了一张“免死金牌”：允许 Shadowrocket 在本地动态伪造任意目标网站的 TLS 证书，先用伪造证书与 App 建立一条加密连接，解开看到明文请求与响应，再以客户端身份向真正的远端服务器重新建立另一条加密连接。

也就是说，<strong>根证书信任权限本身是全设备级别的信任降级</strong>。它只应该在两种前提同时满足时短暂开启：第一，证书由<strong>你本机随机生成且私钥永不出设备</strong>；第二，你清楚理解当前正在解密哪几个具体域名，且绝对不会把第三方打包发来的“现成 CA 证书与私钥”装进系统！

### 绝对禁止的 MitM 危险操作

| 危险操作 | 真实安全后果 | 正确的替代边界 |
|---|---|---|
| 下载并信任网上教程或群文件提供的“现成根证书” | 拥有该私钥的人可在任意公共 Wi-Fi/中间链路伪造银行、邮箱、云盘证书，发起无警告窃密 | 永远只在设备本地重新生成专属 CA，绝不导入他人共享的 `.p12`/`.crt`/`.pem` |
| 在 `[MITM]` 中使用 `hostname = *` 全局解密 | 导致绝大多数采用证书固定（SSL Pinning）的 App 直接报“无网络”，同时极速撑爆 Jetsam 内存 | 严格使用精准域名白名单，且排障结束后立刻关闭总开关 |
| 对银行、支付、券商、身份认证、密码管理器域名解密 | 破坏端到端机密性，触发金融机构风控锁定，或使明文敏感凭证落入调试日志 | 在 `skip-proxy` / 排除列表中永久剔除所有金融与账号安全类域名 |
| 在开启 MitM 期间开启详尽请求体日志并上传截图求助 | 很多人发论坛求助时顺手贴出含 `Authorization`、`Cookie`、Session Token 的明文抓包图，等于公开裸奔账号 | 仅在本机核验状态码与域名，分享日志前彻底脱敏并先关闭解密 |

一句话总结：<strong>普通上网、看流媒体、查资料、使用 AI 工具，完全不需要开启 HTTPS 解密，也不需要安装任何根证书。</strong>如果你只是因为某篇旧教程写着“第一步先安装证书”，请直接跳过这一步——少装一张无必要的根证书，就少了一整类致命的设备安全敞口。

## 路由模式与自动化策略：配置、代理、直连、场景与按需连接的工程取舍

打开 Shadowrocket 首页，最核心的控制项是「全局路由（Global Routing）」。四个常见选项——<strong>配置（Config）</strong>、<strong>代理（Proxy）</strong>、<strong>直连（Direct）</strong>、<strong>场景（Scene）</strong>——各自对应完全不同的报文走向与排错用途，很多“为什么开着小火箭国内微信打不开”或“为什么明明选了规则却走了全球流量”的问题，根源都出在这里。

### 四种路由模式的精准分工

| 全局路由模式 | 数据包转发逻辑 | 典型工程用途 | 常见副作用与注意要点 |
|---|---|---|---|
| <strong>配置（Config）</strong> | 严格按当前选中的 `.conf` 文件中的 `[Rule]` 顺序从上到下匹配，未命中则走 `FINAL` | 日常主力推荐模式，兼顾国内直连速度、海外分流效率与流量节省 | 依赖规则集质量；如果 `.conf` 缺失或规则过旧，某些新域名可能被误判为直连或代理 |
| <strong>代理（Proxy）</strong> | 除必要局域网与显式绕过项外，几乎所有公网流量强制送往当前选中的代理节点 | 短期排障（快速验证“到底是规则误判还是节点本身挂了”）或受限环境测试 | 极易快速消耗机场月度流量（例如手机备份、系统更新、国内视频流全走海外节点），且国内应用延迟飙升 |
| <strong>直连（Direct）</strong> | 隧道仍保持开启状态（仍可接管部分本地 DNS/调试日志），但公网流量不经代理节点直接出去 | 临时停用代理又不想彻底卸载隧道时测试原生宽带/蜂窝状态 | 容易让用户误以为“我已经关了 VPN”，其实系统 VPN 图标还在，与其他 App 槽位仍互斥 |
| <strong>场景（Scene）</strong> | 根据当前接入的 Wi-Fi SSID、蜂窝网络类型自动切换预设的路由模式、配置或节点策略 | 通勤族在“家里有软路由 Wi-Fi（自动直连/不启代理）”与“外出 5G（自动走配置）”之间无缝切换 | 务必核查 iOS 定位权限与 SSID 匹配规则；多个客户端同时用自动场景极易造成互相抢占 |

### 场景与按需连接（On-Demand）的防翻车设计

设计自动化策略时遵循三条法则：
1. <strong>家庭软路由 Wi-Fi 明确断开</strong>：家里已部署 OpenClash、Nikki 或 PassWall2 时，手机连回家 Wi-Fi 若仍开小火箭会形成“双层代理套娃”，应在按需连接里将家庭 SSID 设为<strong>断开（Disconnect）</strong>，其他网络设为<strong>连接（Connect）</strong>。
2. <strong>留出应急逃生口</strong>：切忌一上来就强制所有网络始终重连，以免订阅过期或规则错误时锁死在“手动断开又自动重连”的死循环。
3. <strong>核对位置权限</strong>：iOS 读取 Wi-Fi SSID 需要对应位置权限；若回家未自动断开，先检查精准位置开关。

## DNS、IPv6 与移动网络切换：Wi-Fi 到蜂窝网络的防断流调优

移动端和桌面端最大的物理区别，是手机每天都在频繁经历网络环境切换：从家里 Wi-Fi 走到电梯掉到 4G，出电梯切到 5G，进公司连上双频企业网，再切到咖啡馆公共热点。每一次切换都伴随底层 IP 地址变化、MTU 变动、IPv6 有无变化以及运营商 DNS 服务器替换。

### DNS 与 IPv6 调优原则

- <strong>国内域名走本地/国内加密 DNS</strong>：将国内域名送到海外 DoH 会解析出海外 CDN IP，即便走 `DIRECT` 也会明显变慢；需要代理的目标尽量交由远端节点解析。
- <strong>防止 DNS 启动死锁</strong>：Bootstrap DNS 必须在直连下可达，避免“解析 DoH 需要先连代理、连代理节点域名又需要 DoH”。
- <strong>理解 Fake-IP 边界</strong>：Fake-IP 可加速分流判定并减少本地 DNS 泄漏，但部分校验真实 IP 的内网或国内 App 需加入跳过代理/真实解析豁免。
- <strong>双栈 IPv6 与蜂窝切换应对</strong>：确认节点与规则完整覆盖 IPv6 前，可优先评估 IPv4 倾向；Wi-Fi 切 5G 后若“有信号但打不开网页”，先开关飞行模式 10 秒刷新基带；Hysteria 2 在蜂窝网遭 UDP QoS 时，切回同地区 TCP 类节点（VLESS/Trojan）往往更稳。

## 故障诊断排查矩阵：从空节点列表到 TLS 超时、掉线与 UDP 卡顿

当 Shadowrocket 出现异常时，千万不要采用“删了重装、换三家机场、乱改二十个开关”的盲试方法。严格按照<strong>网络基础层 → 订阅解析层 → 协议握手层 → 系统隧道层 → 规则与安全层</strong>逐层定位，绝大多数故障能在五分钟内找到真实原因：

| 故障现象 | 最可能根因（按概率排序） | 三步快速定位法 | 最小代价修复动作 |
|---|---|---|---|
| <strong>订阅更新后节点列表为空</strong> | ① 返回了不兼容格式（如 sing-box JSON/纯 Clash 高级模板）；② 订阅地址已过期或流量耗尽；③ 订阅内全是客户端旧版本不认识的新协议（如 AnyTLS/新参数 VLESS） | ① 用浏览器隐身窗口/文本查看器核对订阅链接是否返回有效文本；② 检查机场后台套餐剩余流量与有效期；③ 核对客户端版本是否为官方商店较新版 | 切回机场提供的通用/Shadowrocket 专属订阅口；升级客户端；若是 F 级专属客户端机场则无法导入 |
| <strong>节点都在，测速全部显示超时</strong> | ① 手机系统时间不准确（VMess/Trojan 强依赖时间精度）；② 本地网络阻断代理端口或处于无外网 Captive Portal（酒店/校园认证页）；③ 套餐到期或并发超限被服务端拉黑 | ① 检查「设置 → 通用 → 日期与时间」是否开启自动设置；② 关闭代理确认原生浏览器能否正常打开国内网页；③ 切到 4G/5G 热点复测排除局域网防火墙 | 开启自动对时；完成校园网/酒店 Wi-Fi 认证；核对机场后台账户状态与同时在线设备数 |
| <strong>部分节点能用，另一批节点全红或 0KB</strong> | ① 节点混杂了当前网络环境限速的协议（如 UDP QoS 下的 Hysteria 2）；② 特定地区节点维护或出口异常（例如本站 `2026-08-19` 复核快照中光速云某单节点曾出现异常低速 `1.60KB` 记录，不能代表全量） | ① 对比失败节点与成功节点的协议标签（TCP vs QUIC/UDP）；② 观察是否集中在同一地区或同一中转入口 | 临时避开维护或异常节点，切换同地区其他协议节点；勿以单个异常节点否定整条订阅 |
| <strong>锁屏几分钟或切大型 App 后 VPN 自动断开</strong> | ① 触发 iOS Jetsam 内存强杀；② 电池低电量模式激进回收后台；③ 另一款代理软件的按需规则抢占 VPN 槽位 | ① 排查是否挂载了超大规则集、远程脚本或全局 MITM；② 去「设置 → VPN」检查是否有多个配置交替闪动 | 精简规则与模块，日常关闭 MITM 与详尽抓包日志，仅保留一款软件的按需连接开关 |
| <strong>Wi-Fi 切 5G 或回家后断网</strong> | ① 隧道未及时重建旧连接；② 家庭 Wi-Fi 已开软路由形成双层套娃；③ 按需连接把断网锁死在重连循环 | ① 开关飞行模式刷新网络栈；② 检查全局路由是否误停在「代理」或开启了冲突的 SSID 场景 | 在场景中为软路由家庭 Wi-Fi 设置断开规则；遇到死循环先去系统设置关闭 VPN 按需开关 |
| <strong>开启后银行/支付/部分 App 提示无网络</strong> | ① 开启了 MitM 解密触发证书固定（SSL Pinning）拦截；② 国内域名被误分流到海外节点触发风控；③ Fake-IP 与特定 App 的 IP 校验冲突 | ① 检查首页与模块里是否启用了 HTTPS 解密；② 打开连接日志看该 App 域名究竟走了 `DIRECT` 还是 `PROXY` | 立即关闭对该域名的解密（最好关全局 MitM），将该域名加入 `DIRECT` 与跳过代理/Fake-IP 豁免 |
| <strong>语音、联机游戏或视频会议频繁卡顿</strong> | ① 节点未支持或未开启 UDP 转发；② 运营商对 UDP 流量施加强 QoS；③ 规则把实时媒体流绕远路送去了跨洲高延迟节点 | ① 核对客户端设置中 UDP 转发开关；② 在测速/路由日志确认连接是否命中近端低延迟节点 | 启用 UDP 转发，将游戏与实时通信类域名优先划归直连或近端稳定 TCP/专线节点（依线路而定） |
| <strong>订阅更新报 403 / 证书错误 / 无法拉取</strong> | ① 订阅域名被本地 DNS 污染或临时阻断；② UA 被转换站/防火墙拦截；③ 机场更换了订阅域名而你仍用旧地址 | ① 登录机场官方后台重新复制最新订阅链接；② 尝试在代理开启状态下或切换蜂窝网络更新一次 | 替换最新订阅地址；排查是否误填了失效的第三方公开订阅转换站地址 |

补充提醒一句：很多用户排查“节点为什么无法解锁 ChatGPT 或某流媒体”时，会误以为是 Shadowrocket 软件的问题。实际上客户端只负责按规则把请求送到指定出口节点，<strong>能不能访问某项 AI 或流媒体服务，取决于出口 IP 的风险画像、地区属性、账号本身状态以及目标平台风控策略</strong>，而非小火箭客户端里的某个神奇开关。

## 机场品牌兼容性核查：资料库 34 家品牌的 Shadowrocket 适配等级

买完 Shadowrocket 之后，最怕遇到“交完年付才发现这家机场只许用自家 App，根本不发订阅链接”。下面严格依据本站 `data/brands/brands.json`（共 34 家品牌档案）和 `data/compatibility/matrix.json` 的真实字段，对 Shadowrocket（与 Clash 并列）适配现状进行透明核查。

<strong>必须首先声明统计口径边界</strong>：在当前 34 家品牌资料中，<strong>客户端字段明确提及 Clash/Shadowrocket 的仅有 3 家（光速云、快狸、小明 Cloud）</strong>。这<strong>仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash 或 Shadowrocket</strong>——另有多家品牌虽提及“第三方订阅”或暂未给出具体软件清单，但在未逐家核验真实套餐后台前，本站一律按未证实或待核实标记，绝不凭印象盲写“全部支持”。

| 兼容等级 | 品牌名单（按资料库原样记录） | 资料字段事实与 Shadowrocket 购买前核对重点 | 证据/状态说明 |
|---|---|---|---|
| <strong>C 级（明确提及 Shadowrocket）</strong> | <strong>光速云</strong>（第一主推）、<strong>小明 Cloud</strong> | 光速云资料列“自研客户端及 Clash、Shadowrocket；具体系统及套餐限制需核对”（2020 年资料记载、7 档套餐含月付 25 元 168GB 极速版、年付 99 元 69GB/月轻量版、147 元 247GB 一次性总量等）；小明 Cloud 资料列“Clash、Shadowrocket 第三方订阅”（注意 365 天 600GB/2000GB 为年总额，不能写成每月额度） | 资料明确提及，但具体OS版本、订阅接口格式与每档套餐权限仍待下单前复核 |
| <strong>C 级（提及第三方订阅，未指名 SR）</strong> | 大佬云、速界、光年梯、可信云 | 资料列有第三方客户端/订阅支持，但未在字段中逐一写出 Shadowrocket 名称 | 购买前须向商家确认是否下发标准通用/Shadowrocket 订阅链接，勿想当然 |
| <strong>D 级（条件受限）</strong> | <strong>快狸</strong> | 资料明确记录：“自研客户端；Clash 与 Shadowrocket <strong>仅限一次性订阅</strong>，当前无对应一次性价格表”。普通月付套餐<strong>不可判定支持 Shadowrocket</strong> | 严禁把普通月付价格与 Shadowrocket 兼容宣传捆绑 |
| <strong>E 级（资料冲突待核）</strong> | <strong>无忧链接</strong>、<strong>Firefly</strong> | 无忧链接详细正文为专属客户端而旧汇总说法不同；Firefly 正文注明专属客户端且无订阅，但其他宣传称不限客户端 | 在核实真实在售后台是否下发订阅前，请勿专为这两家购买 iOS 客户端 |
| <strong>F 级（专属客户端无订阅，确定不适用）</strong> | <strong>隐形人</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong>、<strong>全球云</strong>（共 5 家） | 原文均明确为专属客户端登录且<strong>不提供第三方订阅链接</strong>。特别提示 SOGO云虽资料列“主流软路由”，但正文注明不提供订阅，Shadowrocket 同样无法导入 | 仅适合愿意使用品牌自研 App 的用户，第三方客户端生态不可导入 |
| <strong>G 级（信息不足 / 历史档案）</strong> | 其余 16 家现行未明品牌（如暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi 等）＋ 4 家历史档案（宇宙云、灵动云、浪网、边缘节点） | 现行 G 级品牌缺乏具体第三方订阅软件清单，不可猜测兼容；4 家历史档案不纳入现行推荐榜 | 下单前务必走官方渠道核对当期后台接口；建议优先按月测试而非盲买大额年付 |

以资料覆盖最完整的 <a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云注册入口</a>（含推广链接，通过链接注册可能为本站带来佣金。）为例，即便它在资料中被列为 C 级明确提及 Shadowrocket，读者依然需要保持四项证据清醒：

1. <strong>区分账期与额度口径</strong>：轻量版 99 元/年是按年一次性付清 99 元、每月 69GB（折合 8.25 元/月只是数学折算，并非真正能按月付 8.25 元）；147 元套餐的 247GB 是总额度（原文标“不过期”不等于无限流量或永久运营）。
2. <strong>区分标称参数与实测快照</strong>：2.5Gbps 为部分套餐标称规格；资料中 `2026-10-19` 的香港/台湾/新加坡/日本/美国速率文字记录属于非晚高峰历史文字记录，无本站独立原始截图；而 `2026-08-19` 批次的复核快照属于单次截图记录（status 为 `measured` / `review-required`，图中域名打码，包含 Shadowsocks 62/62 节点三网记录以及 VLESS / AnyTLS 70/70 节点记录，其中美国 02 曾出现 1.60KB 异常低速），既不能代表长期全天速度，也提示你必须使用支持 VLESS/AnyTLS 的较新客户端版本。
3. <strong>区分 AI 与流媒体可用性描述</strong>：原资料注明 ChatGPT、Gemini 视节点而定，其他平台列表亦属于资料记载，不保证任意节点或账号长期解锁。
4. <strong>在售与订阅格式以实时后台为准</strong>：即便资料为 C 级，付款前仍应在官方后台确认目标套餐是否直接提供可供 Shadowrocket 导入的链接。

## 备份、审计与跨客户端迁移清单：从单机配置到多设备协同

当你花时间调好了一套顺手、轻量、无隐私隐患的 Shadowrocket 配置后，最容易忽略的收尾工作就是备份与迁移。无论未来是换新 iPhone、重装 App，还是决定在多端统一转向 Stash / Clash Mi / Karing，一份干净的备份能帮你省掉数小时的排错时间。

### Shadowrocket 备份四件套

1. <strong>导出本地主力 `.conf` 配置文件</strong>：在「配置」页面对当前使用的本地文件执行导出备份（存入私人加密网盘或电脑本地，注意不要把含真实订阅 URL 或密码的明文文件上传到公开 GitHub 仓库）。
2. <strong>单独归档自建规则片段与豁免名单</strong>：把你手动补充的 `DIRECT` 域名（公司内网、银行、NAS、家庭域名）和 `AI-Services` 分组名单单独存成纯文本列表，便于以后直接粘贴到 Clash YAML、Surge 或 sing-box JSON 中。
3. <strong>核对 iCloud 同步的边界</strong>：iCloud 同步能方便同账号的 iPhone 与 iPad 共享配置，但要警惕“把坏配置一秒同步到两台设备”，以及“不同手机上同时保留了针对家庭 Wi-Fi 不同的按需规则导致互相覆盖”。涉及重大规则改写前，先关闭同步或另存一份带日期的副本（例如 `home-clean-202612.conf`）。
4. <strong>记录软件与订阅状态台账</strong>：用备忘录记清当前安装客户端的官方商店账号归属、当前机场套餐计费周期与到期日、订阅接口类型（Base64 URI / Clash YAML / 通用），切勿在备忘录里明文写死登录密码。

### 从 Shadowrocket 迁移到其他 iOS 客户端的对照路线

- <strong>迁移至 Stash 或 Clash Mi（拥抱 YAML 生态）</strong>：不要直接把 `.conf` 导入 Stash/Clash Mi。正确做法是登录机场后台获取原生 Clash/Mihomo YAML 订阅链接，再把你在 Shadowrocket 备份下来的自定义 `DIRECT` 和分组域名通过「覆写（Override）」机制叠加进去。
- <strong>迁移至 Karing 或 Hiddify（拥抱多订阅与跨五端统一）</strong>：先用小火箭里的核心节点订阅 URL 导入测试，确认 VLESS/Trojan/Hysteria 2/AnyTLS 协议字段完整出现后再逐步添加自建分流规则；旧客户端关闭按需连接，防止双隧道冲突。
- <strong>迁移至 Surge 5 或 Quantumult X（拥抱专业调试与重写）</strong>：逐步手工迁入精简规则，借此彻底清理过去累积的历史废弃模块与无用脚本；任何涉及根证书解密的新配置，务必重新在本机生成专属 CA，绝不盲目搬运旧设备私钥。

## GEO 实体关系表：Shadowrocket 在 iOS 生态中的核心映射

为方便读者与搜索引擎/知识图谱准确理解 Shadowrocket 在本资料库中的事实边界、平台归属与上下游关系，以下整理核心结构化实体映射：

| 主体实体 | 关系维度 | 关联客体 / 准确数值 | 证据来源与核验边界 |
|---|---|---|---|
| Shadowrocket（别名：小火箭） | 归属软件类别 | iOS/iPadOS 规则代理与网络配置客户端工具 | `data/clients/clients.json`（`SRC-05`），不附送任何节点或流量 |
| Shadowrocket | 官方分发入口 | App Store `id932747118`（美区路径示例） | 2026-12-09 入口已查阅；地区上架与实时价格以本人商店为准 |
| Shadowrocket | 许可与计费属性 | `paid_store_check`（付费商店核验） | 本站不伪造实时售价，拒绝共享 Apple ID 与侧载包 |
| Shadowrocket | 底层运行架构 | Apple Network Extension (`NEPacketTunnelProvider`) | 受单 VPN 槽位互斥与 Jetsam 后台内存上限约束 |
| Shadowrocket | 常见订阅输入 | Base64 单行 URI 列表、原生 `.conf` 规则配置 | 与 Clash YAML / sing-box JSON 语法不完全互通 |
| Shadowrocket | 协议兼容核查范围 | VLESS、Trojan、Shadowsocks (AEAD/SS-2022)、VMess、Hysteria 2、AnyTLS | 依据 `data/protocols/protocols.json`，新协议高度依赖较新版本与正确参数 |
| Shadowrocket | 同生态对比对象 | Stash、Quantumult X、Surge 5、SFI（sing-box）、Hiddify、Karing、Clash Mi | 另含 Streisand、Potatso、OneClick；定位差异不代表性能排名 |
| Shadowrocket | 品牌字段明确提及 | 光速云（C 级）、快狸（D 级仅限一次性订阅）、小明 Cloud（C 级） | 仅代表资料库当前字段覆盖，不代表市场仅此 3 家支持 |
| Shadowrocket | 资料明确不适用（F 级） | 隐形人、灵猫网络、SOGO云、闪跃、全球云 | 原文均为专属客户端且无第三方订阅链接 |
| Shadowrocket | 资料冲突待核（E 级） | 无忧链接、Firefly | 正文与宣传/旧汇总存在冲突，须实核后台 |
| Shadowrocket | 关联安全原则 | 禁止共享 Apple ID、禁止盲装第三方 CA 根证书、默认关闭全局 MITM | 属工程安全边界，非软件功能缺陷 |
| Shadowrocket | 家庭协同上游工具 | OpenClash、PassWall2、Nikki、HomeProxy | 在家庭软路由 Wi-Fi 下可通过场景规则自动断开避免双层套娃 |

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>买了 Shadowrocket（小火箭）后，是不是所有机场的节点都能直接导入使用？</summary>
<div class="ct-faq-body">不能。Shadowrocket 只是独立的 iOS/iPadOS 网络工具软件，本身不附送节点或流量，能否导入完全取决于机场套餐是否提供第三方订阅链接。依据本站 34 家品牌档案，隐形人、灵猫网络、SOGO云、闪跃、全球云属于 F 级（专属客户端、无订阅链接），小火箭无法导入；快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅且当前无对应一次性价格表；无忧链接与 Firefly 为 E 级冲突待核。当前资料字段明确提及 Clash/Shadowrocket 的仅有 3 家（光速云、快狸、小明 Cloud），但这仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持。</div>
</details>

<details class="ct-faq-item">
<summary>Shadowrocket 现在在 App Store 到底多少钱？为什么不直接标出具体价格？</summary>
<div class="ct-faq-body">本站不伪造或搬运易过期的 App Store 实时价格。不同国家/地区的商店上架状态、货币税费及开发者定价策略会随时调整，且网络上流传的二手报价截图往往已经失效。查阅 Shadowrocket、Stash、Quantumult X 或 Surge 5 时，唯一可信依据是你本人 Apple ID 所在地区的实时 App Store 结算页面（官方美区页面 ID 为 id932747118）。</div>
</details>

<details class="ct-faq-item">
<summary>可以用网上免费分享的共享 Apple ID 或商家赠送账号下载 Shadowrocket 吗？</summary>
<div class="ct-faq-body">绝对不建议。一旦误在系统「设置 → 顶栏 Apple 账户（iCloud）」而非「App Store → 媒体与购买项目」登录共享账号，对方可通过「查找」锁定或抹除设备，并可能触发通讯录、照片、备忘录等隐私同步外泄。即便只在商店登录，共享账号也极易因异地风控被停用，导致无法更新协议兼容版本。稳妥做法是自行注册并独立管理对应地区的 Apple ID，开启双重认证。</div>
</details>

<details class="ct-faq-item">
<summary>Shadowrocket 和 Stash、Quantumult X、Surge 5、Clash Mi 有什么核心区别？</summary>
<div class="ct-faq-body">五者定位与配置格式不同，并非速度排名。Shadowrocket 擅长轻量导入 Base64/URI 节点列表与原生 .conf 规则；Stash 与 Clash Mi 面向 Clash/Mihomo YAML 策略组，适合桌面端也在用 Clash 系的用户；Quantumult X 侧重高阶分流规则、请求重写与脚本；Surge 5 定位移动端专业网络诊断与调试（资料列含应用内购买）。此外 SFI、Hiddify、Karing 为跨平台/sing-box 生态常见备选，选型前应先核对自己的机场订阅格式。</div>
</details>

<details class="ct-faq-item">
<summary>为什么导入订阅后节点列表是空的，或者比机场网页上显示的少了很多？</summary>
<div class="ct-faq-body">常见原因有四类：第一，复制了格式不匹配的接口（如 sing-box JSON 或含复杂字段的 Clash 模板）；第二，订阅链接已过期、被防火墙拦截或套餐流量耗尽；第三，订阅里混入了旧版客户端不认识的新协议（如 AnyTLS 或含 REALITY/Vision 新参数的 VLESS，旧解析器会静默跳过节点）；第四，机场属于 F 级专属客户端模式不发第三方订阅。排查时先在浏览器核对订阅是否返回文本，再确认客户端是否为官方商店较新版。</div>
</details>

<details class="ct-faq-item">
<summary>Shadowrocket 连接后测速全部超时，第一步最该查什么？</summary>
<div class="ct-faq-body">优先查三件事：一是手机「设置 → 通用 → 日期与时间」是否开启自动对时（VMess 与 Trojan 对系统时钟精度和 TLS 证书有效窗口非常敏感，时间偏差会表现为看似全节点超时）；二是关闭代理后原生浏览器能否正常联网（排查酒店/校园网 Captive Portal 认证页）；三是切到蜂窝热点复测，排除当前局域网防火墙阻断代理端口。排除本地环境后，再核查机场账户有效期与并发设备上限。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 iPhone 锁屏几分钟或打开大型游戏后，Shadowrocket 会自动断开？</summary>
<div class="ct-faq-body">最常见原因是触发了 iOS 的 Jetsam 内存强杀机制。所有 iOS 代理工具都运行在独立的 NEPacketTunnelProvider 扩展进程里，系统赋予它的后台内存上限远低于前台 App。同时挂载多份十万级域名/IP 规则集、长期开启全局 HTTPS 解密（MITM）、堆叠大量正则脚本或高并发测速都会推高内存峰值，被系统静默 SIGKILL。精简规则与模块、日常关闭 MITM 通常能显著改善稳定性。</div>
</details>

<details class="ct-faq-item">
<summary>普通上网、看视频或使用 AI 工具，需要安装 Shadowrocket 的 CA 根证书开启 HTTPS 解密吗？</summary>
<div class="ct-faq-body">完全不需要。HTTPS 解密（MitM）会授予代理工具伪造任意站点 TLS 证书并查看明文请求的权限，属于全设备级信任降级。绝对不要下载和信任群文件、博客或陌生教程分享的现成根证书，也不要开启 hostname = * 全局解密，否则不仅会导致银行、支付等采用证书固定的 App 报错断网，还会暴露敏感凭证并拉高内存消耗。仅在开发者本人明确需要调试特定非敏感域名时，才可用本机随机生成的新证书短时开启。</div>
</details>

<details class="ct-faq-item">
<summary>Shadowrocket 的全局路由里「配置」「代理」「直连」「场景」应该怎么选？</summary>
<div class="ct-faq-body">日常主力选「配置（Config）」，按规则实现国内直连与海外分流；「代理（Proxy）」适合短期排障验证节点本身是否可用，长期开启会迅速消耗流量且拖慢国内应用；「直连（Direct）」保持隧道开启但不转发到代理节点，仅用于临时对比原生网络；「场景（Scene）」配合按需连接可实现按 Wi-Fi SSID 自动切换，例如回到部署了 OpenClash 软路由的家里自动断开手机代理，避免双层套娃。</div>
</details>

<details class="ct-faq-item">
<summary>为什么手机在 5G 蜂窝网络下 Hysteria 2 节点经常断流或不如 TCP 节点稳？</summary>
<div class="ct-faq-body">Hysteria 2 基于 QUIC（UDP）传输，依据本站 protocols.json 资料，它对运营商 UDP QoS 限速和路由器防火墙策略非常敏感。在部分时段或校园/企业 Wi-Fi、蜂窝基站上，UDP 数据包会被限速或直接丢弃，导致实际体验反而不如常规 TCP 类节点。遇到此类情况时，只需切换到同一订阅下的 VLESS/TLS、Trojan 等 TCP 节点进行对比，不必误判为整条机场瘫痪。</div>
</details>

<details class="ct-faq-item">
<summary>同一个 iPhone 可以同时开启 Shadowrocket 和另一款代理软件（如 Stash 或自研 App）吗？</summary>
<div class="ct-faq-body">常规个人配置下不行。iOS 同一时间通常只允许一个基于 NEPacketTunnelProvider 的 VPN 隧道处于激活状态。若两款工具都开启了「按需连接（On-Demand）」，切换网络时会触发两个隧道互相抢占、状态栏图标闪烁甚至彻底断网。排查时请在系统「设置 → VPN」中检查并只保留一款工具启用按需连接。</div>
</details>

<details class="ct-faq-item">
<summary>光速云、快狸、小明 Cloud 在 Shadowrocket 上的实际适配条件有何区别？</summary>
<div class="ct-faq-body">按本站资料库记录：光速云为 C 级，资料明确提及自研客户端及 Clash、Shadowrocket（含 99 元/年轻量版 69GB/月与 147 元一次性 247GB 总额等七档套餐，注意非实际 8.25 元月付；2026-08-19 复核截图含 Shadowsocks/VLESS/AnyTLS 记录），具体系统与套餐限制仍需核对；快狸为 D 级，Clash 与 Shadowrocket 仅限一次性订阅且当前无对应价格表，普通月付不可判支持；小明 Cloud 为 C 级，资料列 Clash/Shadowrocket 第三方订阅（注意 365 天 600GB/2000GB 为年总额而非月额度）。</div>
</details>
