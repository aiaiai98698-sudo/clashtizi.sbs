---
seoTitle: "iPhone与iPad苹果代理客户端选择与授权说明"
description: "对比Shadowrocket、Stash、Quantumult X、Surge 5与Hiddify等iOS客户端的商店授权条件、系统要求与订阅权限区别。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "iPhone / iPad"
evidenceStatus: "基于客户端知识库 SRC-05，非全版本实测"
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"iPhone 上买了 Shadowrocket（小火箭），是不是所有机场都能直接导入使用？","acceptedAnswer":{"@type":"Answer","text":"不是。Shadowrocket 只是独立的客户端工具，能否导入取决于机场是否下发第三方订阅链接以及你的具体套餐是否支持。按本站 34 家品牌资料核查，隐形人、灵猫网络、SOGO云、闪跃、全球云属于 F 级（仅专属客户端、无订阅链接），买了小火箭也无法导入；快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅且当前无对应一次性价格表；无忧链接与 Firefly 为 E 级冲突待核。资料明确提及 Clash/Shadowrocket 的 3 家为光速云、快狸、小明 Cloud（仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持）。"}},{"@type":"Question","name":"Shadowrocket、Stash、Quantumult X、Surge 5 现在在 App Store 多少钱？","acceptedAnswer":{"@type":"Answer","text":"本站不伪造或搬运易过期的 App Store 实时价格。这四款工具均为独立开发的网络配置软件（不包含节点或流量），且不同国家/地区 App Store 的上架状态、货币、税费与内购授权档位（如 Surge 5 的应用内购买、Stash/Shadowrocket/Quantumult X 的买断或变化）会随时调整。购买前请务必用本人账号在实时商店页面核对当前标价与授权条款。"}},{"@type":"Question","name":"能不能用网上分享的或商家提供的共享 Apple ID 下载 iOS 客户端？","acceptedAnswer":{"@type":"Answer","text":"强烈不建议。使用来路不明的共享 Apple ID 存在明显安全与隐私风险：一旦误在系统「设置 → iCloud」中登录，他人可能远程锁定设备、抹除数据或访问个人同步信息；即使只在 App Store 登录，也可能因账号异常被风控封禁而无法更新应用。稳妥做法是自行注册并管理独立的 Apple ID，通过正规渠道获取软件。"}},{"@type":"Question","name":"为什么 iPhone 锁屏几分钟或打开大型 App 后，代理图标会自动断开？","acceptedAnswer":{"@type":"Answer","text":"最常见原因是触发了 iOS 的 Jetsam 内存限制。iOS 上的代理运行在独立的 NEPacketTunnelProvider 扩展进程里，系统赋予它的硬内存上限远低于前台 App。如果同时加载了超大规模 GeoIP/GeoSite 规则集、开启全局 HTTPS 解密（MITM）、挂载大量脚本重写或高频并发测速，扩展进程容易因内存超限被系统直接强杀。精简规则集、关闭非必要抓包与重写通常能显著改善稳定性。"}},{"@type":"Question","name":"同一台 iPhone 可以同时开启 Shadowrocket 和另一款代理软件吗？","acceptedAnswer":{"@type":"Answer","text":"在常规个人配置下不行。iOS 同一时间通常只允许一个基于 NEPacketTunnelProvider 的 VPN 隧道处于激活状态。开启第二个客户端时会接管或断开第一个；如果两者都开启了按需连接（On-Demand），还可能造成隧道互相抢占、图标闪烁甚至完全断网。排查断网时请先在系统「VPN 与设备管理」中确认没有冲突配置。"}},{"@type":"Question","name":"Base64 节点列表、Clash YAML 和 sing-box JSON 在 iOS 上有什么区别？","acceptedAnswer":{"@type":"Answer","text":"三者的数据结构与解析器完全不同，不能混贴。Base64 解码后是单行节点 URI 列表，通常适合 Shadowrocket、Streisand、OneClick 等直接读取但缺乏完整策略组定义；Clash/Mihomo YAML 包含 proxies、proxy-groups 与 rules 层级，主要给 Stash、Clash Mi（及支持规则转换导入的 Karing）使用；sing-box JSON 语法严格，适用于 SFI（sing-box）、Hiddify、Karing。导入报错或节点为空时，优先核对订阅接口返回的格式与客户端内核是否匹配。"}},{"@type":"Question","name":"为什么机场宣传支持 VLESS 或 AnyTLS，导入我的旧客户端后却看不到节点？","acceptedAnswer":{"@type":"Answer","text":"因为协议名相同不代表传输层和内核版本兼容。根据本站 protocols.json 档案，VLESS 常搭配 TLS/REALITY/Vision 使用，SS-2022 需要较新内核，AnyTLS（如本站 2026-08-19 需复核测试截图中出现的 VLESS / AnyTLS 记录）也要求较新的客户端与内核版本。如果旧版客户端无法解析新协议字段，往往会直接跳过对应节点，导致节点数量缺失。"}},{"@type":"Question","name":"iPhone 上用 Hysteria 2 协议节点在 5G 网络下反而比普通节点慢甚至断流，是软件坏了吗？","acceptedAnswer":{"@type":"Answer","text":"通常不是软件故障。Hysteria 2 基于 QUIC（UDP）传输，虽然在高丢包链路上具有特定吞吐表现，但对运营商或公共 Wi-Fi 的 UDP QoS 限速及防火墙策略非常敏感。如果当前蜂窝网络或路由器限制了 UDP 流量，它的表现就可能不如基于 TCP 的常规节点。此时可对比切换同地区的 Trojan/VLESS/Shadowsocks 节点做交叉验证。"}},{"@type":"Question","name":"iOS 端 Potatso 还是只能用旧协议的老软件吗？","acceptedAnswer":{"@type":"Answer","text":"不要直接套用多年前的旧教程。根据本站 SRC-05 客户端档案记录，本次核对的 App Store 商店资料已称 Potatso 兼容 Mihomo（Clash），并列有月订阅、年订阅或一次性购买选项；早期关于旧协议的描述仅保留作历史资料。安装或付费前，请直接核对其当前商店页面说明的协议与订阅条款。"}},{"@type":"Question","name":"在已经部署了 OpenClash 等软路由的家里，iPhone 还需要一直开着代理 App 吗？","acceptedAnswer":{"@type":"Answer","text":"一般不需要同时叠加。家庭软路由已经接管局域网流量时，手机端继续保持全局/分流 VPN 往往会形成双重代理，增加耗电、延迟并可能引发 DNS 或分流规则冲突。合理的做法是在客户端的按需连接（On-Demand）规则中将家庭 Wi-Fi 的 SSID 设为断开直连（需注意 iOS 读取 SSID 通常要求相应定位权限），离家切换蜂窝网络时再自动启用。"}},{"@type":"Question","name":"Apple TV（tvOS）可以直接用 iPhone 上买过的代理软件吗？","acceptedAnswer":{"@type":"Answer","text":"不一定，要按具体软件的商店授权与平台支持逐款核对。按本站 SRC-05 档案记录，Stash 注明「Apple TV 等以商店为准」，sing-box 官方 Apple 文档确认存在 SFI/SFM/SFT（tvOS）命名体系但分发渠道与商店名称需复核。并非所有 iOS 客户端都提供 tvOS 版本，且 iOS 单端付费授权不等于全 Apple 生态必然免费通用。"}},{"@type":"Question","name":"如何区分光速云、小明 Cloud 和快狸在 iOS 第三方客户端上的真实条件？","acceptedAnswer":{"@type":"Answer","text":"按本站 data/brands/brands.json 档案：光速云（C 级）资料列自研客户端及 Clash、Shadowrocket，具体系统及套餐限制需核对（含推广链接，通过链接注册可能为本站带来佣金）；小明 Cloud（C 级）资料列 Clash、Shadowrocket 第三方订阅，同时需留意区分月付档与 365 天总量档；快狸（D 级）明确写明 Clash 与 Shadowrocket 仅限一次性订阅，且当前资料无对应一次性价格表。三者目前均为 unverified_live（在售状态未实时核验），下单前请以实际面板说明为准。"}}]}
---
# iPhone与iPad苹果代理客户端选择与授权说明

对比Shadowrocket、Stash、Quantumult X、Surge 5与Hiddify等iOS客户端的商店授权条件、系统要求与订阅权限区别。

## iPhone / iPad 资料收录客户端清单（共 11 款）

| 客户端 | 关联内核 | 授权提示 | 重点研究方向 |
|---|---|---|---|
| [Hiddify、Hiddify App](/clients/hiddify/) | Xray / sing-box | 开源/免费核对 | 跨平台多协议及配置导入 |
| [Karing](/clients/karing/) | sing-box | 开源/免费核对 | 多订阅、路由规则与sing-box生态 |
| [Clash Mi](/clients/clash-mi/) | Mihomo | 开源/免费核对 | 跨平台Mihomo与YAML配置 |
| [Shadowrocket、小火箭](/clients/shadowrocket/) | 详见档案 | 商店收费需核对 | Apple设备规则代理、订阅及购买条件 |
| [Stash](/clients/stash/) | 详见档案 | 商店收费需核对 | Clash风格规则、策略组与覆写 |
| [Quantumult X、圈X、圈 X](/clients/quantumult-x/) | 详见档案 | 商店收费需核对 | 规则、请求重写、脚本与DNS |
| [Surge 5、Surge iOS](/clients/surge-ios/) | 详见档案 | 开源/免费核对 | 移动端网络诊断、规则与授权 |
| [SFI、sing-box（SFI）](/clients/sing-box-ios/) | 详见档案 | 开源/免费核对 | Apple官方客户端、配置及分发状态 |
| [Streisand](/clients/streisand/) | 详见档案 | 开源/免费核对 | 多协议节点及Apple端版本条件 |
| [Potatso](/clients/potatso/) | Mihomo | 开源/免费核对 | 协议兼容、产品变化及软件付费 |
| [OneClick](/clients/oneclick/) | 详见档案 | 开源/免费核对 | 轻量客户端与软件身份辨别 |

## 购买与安装前核对要点

- 机场订阅权益与 App Store 软件付费授权相互独立，分开计费
- 不同地区 App Store 上架状态、价格与内购条件存在差异
- 不建议使用来路不明的共享 Apple ID，注意隐私与账号锁死风险
- 切换或更新订阅前先确认品牌是否支持该客户端配置格式

## 下一步行动

- 前往 [订阅兼容性检查器](/tools/compatibility-check/) 核对你选定的机场与套餐权限
- 需要同时配置多端？使用 [多设备组合适配规划](/devices/multiple-devices/)
- 遇到导入失败或节点超时？打开 [交互式故障诊断](/diagnostics/)

## iOS 生态的核心前提：软件授权、Apple ID 地区与机场订阅是三件独立的账

在 iPhone 或 iPad 上配置代理环境时，新手最容易犯的错误不是选错节点，而是把<strong>代理工具本身</strong>、<strong>App Store 地区上架资格</strong>和<strong>机场节点订阅</strong>混为一谈。clash梯子 的核心判断顺序始终是：先看设备与软件条件，再核对品牌套餐的第三方订阅权限，最后才比较价格与线路。

从工程与计费边界看，iOS/iPadOS 上存在三份完全独立的账单与权益关系：

1. <strong>Apple ID 地区与 App Store 上架状态</strong>：iOS 生态受苹果商店分发与签名机制约束，不同国家或地区的 App Store 对网络配置工具的上架状态、名称与审核节奏并不一致。部分工具仅在特定地区商店可见，且地区政策和上架状态会随时间动态调整。
2. <strong>客户端软件授权费用</strong>：Shadowrocket、Stash、Quantumult X 等工具属于第三方独立开发的网络工具软件，<strong>本身不附送任何节点、流量或机场服务</strong>。部分工具采用一次性买断，部分工具提供免费下载加应用内购订阅或多种授权档位（如 Potatso 商店资料列有月订阅、年订阅或一次性购买，Surge 5 记录有应用内购买）。<strong>重要提示</strong>：App Store 的标价、税费、内购档位与地区货币会随时变化，本站不伪造当前实时售价，也不引用来路不明的二手价格表，购买前请以你本人 Apple ID 所在地区的实时商店页面为准。
3. <strong>机场服务订阅权益</strong>：向机场服务商购买的套餐，决定你是否能拿到可供第三方客户端读取的订阅链接、支持的协议组合、节点地区以及并发限制。哪怕你在手机上买了多款付费客户端，只要选择的机场属于专属客户端且不提供订阅链接（本站兼容等级 F），这些第三方软件同样无法导入使用。

在获取 iOS 客户端时，有一个不可逾越的安全底线：<strong>不要使用网上流传或商家赠送的来源不明“共享 Apple ID”</strong>。共享账号的核心风险不在“麻烦”，而在于权限失控与隐私暴露：一旦你在系统「设置」而非仅在 App Store 层面误登录他人 iCloud，对方可能通过「查找」功能锁定设备（激活锁风险）、抹除数据，或访问相册/通讯录/备忘录等同步信息；即使只在商店登录，若该账号被多人滥用触发风控，也可能导致已下载应用无法正常更新或内购凭证异常。最稳妥的长期做法是自行注册并管理属于自己的独立地区账号，通过正规渠道完成软件获取与授权。

## 底层网络架构解析：NEPacketTunnelProvider、单 VPN 槽位与 Jetsam 内存红线

理解 iOS 的系统限制，能立刻解释 80% 以上“为什么手机比电脑更容易断流、杀后台或导入大规则就闪退”的问题。与 Windows、macOS 或 Linux 不同，iOS 不允许普通应用直接修改系统路由表或随意创建一个全局 SOCKS/HTTP 系统守护进程；所有合规的第三方代理客户端，都必须依托苹果官方提供的 <strong>Network Extension（网络扩展）</strong>框架实现，核心组件是 `NEPacketTunnelProvider`。

### 主应用与隧道扩展的进程分离

当你打开某款代理 App 并点击「连接」时，实际干活的并不是你眼前看到的界面进程，而是一个独立的后台扩展进程（Packet Tunnel Extension）。主 App 负责管理配置、展示延迟与 UI；真正接收虚拟网卡数据包、执行 DNS 分流、匹配域名/IP 规则并转发加密流量的，是这个在沙盒里运行的扩展进程。

这种架构带来三个直接的工程后果：

1. <strong>系统级单 VPN 槽位互斥</strong>：在标准个人设备场景下，iOS 的 `NETunnelProviderManager` 同一时间只允许一个基于 `NEPacketTunnelProvider` 的 VPN 配置处于激活状态。当你同时安装了 Shadowrocket、Stash、Hiddify 或某机场的自研客户端，切换开启 B 软件时，A 软件的隧道会被系统立即接管或断开。如果旧客户端还残留异常按需连接（On-Demand）规则，就可能出现两个隧道来回抢占、图标反复闪烁、实际完全断网的现象。
2. <strong>Jetsam 内存红线（最隐蔽的断流真凶）</strong>：为了保证前台应用流畅，iOS 的 Jetsam 内存守护机制对后台网络扩展进程施加了远低于主 App 的硬内存上限。即便你的 iPhone 有 6GB 或 8GB 运行内存，Network Extension 进程一旦分配过多内存，系统会在没有任何弹窗提示的情况下直接 `SIGKILL` 强杀该扩展，用户侧看到的现象就是「锁屏几分钟后 VPN 图标自动消失」「刷视频突然卡死」「打开大型游戏后代理断开」。
3. <strong>进程间配置开销</strong>：每次重写规则、大型正则匹配、MITM（中间人 HTTPS 解密）、多组 JavaScript 脚本或超大规模 GeoSite/GeoIP 二进制库加载到扩展内存里，都会显著抬高常驻内存（RSS）与瞬时峰值。

| 触发高内存占用（Jetsam 风险）的常见配置 | 为什么会吃光扩展内存 | 稳妥的工程减负策略 |
|---|---|---|
| 同时挂载多份十万级域名/IP 外部规则集 | 启动解析与树/Trie 索引构建时出现双倍内存峰值 | 只保留日常必要的精简分流集，合并重复规则源 |
| 长期全局开启 HTTPS 解密（MITM）与复杂脚本重写 | 证书处理、请求/响应体缓冲与脚本引擎驻留内存 | 仅在调试特定域名时按需启用，日常关闭全局解密 |
| 启用完整 GeoIP/GeoSite 大包且未裁剪分类 | 扩展冷启动与规则重载时瞬间突破系统阈值 | 优先使用客户端轻量规则集（`.srs` 或精简 `.mrs`/远程分流） |
| 订阅含数百个节点且高频并发自动测速 | 并发握手建立大量套接字缓冲区与 TLS 上下文 | 拉长健康检查间隔，关闭后台无感全量测速 |
| 保留过多冗余策略组与正则表达式规则 | 正则回溯及策略表膨胀拖慢匹配并增加内存碎片 | 优先使用域名后缀/关键字规则，减少复杂正则 |

当你遇到「切回桌面或锁屏后代理自动掉线」时，第一步不要急着骂节点质量，而是检查配置里的规则规模、脚本数量和后台测速频率——很多时候，给规则做一次瘦身，稳定性提升比盲目换高价节点更立竿见影。

## 11 款 iOS/iPadOS 收录客户端全景横向对比（基于 SRC-05 档案）

根据本站客户端知识库（`SRC-05`，核对说明日期 `2026-12-09`，状态标注为待发布前逐项复核），iPhone / iPad 平台共收录 <strong>11 款</strong>代表性网络配置与连接管理客户端。下表严格依据 `data/clients/clients.json` 档案字段整理，不虚构未记载的内核或当前价格。

| 客户端（含常见别名） | 官方来源入口（SRC-05 核对） | 关联内核 / 协议记载 | 授权类型提示 | 资料定位与重点研究方向 |
|---|---|---|---|---|
| Shadowrocket（小火箭） | <a href="https://apps.apple.com/us/app/shadowrocket/id932747118" rel="noopener noreferrer" target="_blank">App Store 产品页</a> | 详见档案（未限定单一内核） | 商店收费，实时标价以商店为准 | Apple 设备规则代理、订阅导入及购买条件；不附送节点 |
| Stash | <a href="https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349" rel="noopener noreferrer" target="_blank">App Store 产品页</a> | 详见档案 | 商店收费，实时标价以商店为准 | Clash 风格规则、策略组与覆写；Apple TV 等支持以商店为准 |
| Quantumult X（圈X） | <a href="https://apps.apple.com/us/app/quantumult-x/id1443988620" rel="noopener noreferrer" target="_blank">App Store 产品页</a> | 详见档案 | 商店收费，实时标价以商店为准 | 高级规则、请求重写、脚本与 DNS 精细控制 |
| Surge 5（Surge iOS） | <a href="https://apps.apple.com/us/app/surge-5/id1442620678" rel="noopener noreferrer" target="_blank">App Store 产品页</a> | 详见档案 | 应用内购买 / 授权按地区与版本核对 | 移动端网络诊断、规则与高级授权管理 |
| SFI / sing-box（SFI） | <a href="https://sing-box.sagernet.org/clients/apple/" rel="noopener noreferrer" target="_blank">sing-box Apple 文档</a> | 官方 Apple 客户端体系（SFI/SFM/SFT） | 开源/免费，分发渠道需复核 | Apple 官方客户端、原生 JSON 配置及商店/渠道状态 |
| Streisand | <a href="https://apps.apple.com/us/app/streisand/id6450534064" rel="noopener noreferrer" target="_blank">App Store 产品页</a> | 原资料列举 VLESS、VMess、Trojan 及 Hysteria 等（按版本确认） | 开源/免费核对，以商店为准 | 多协议节点兼容及 Apple 端版本条件 |
| Potatso | <a href="https://apps.apple.com/us/app/potatso/id1239860606" rel="noopener noreferrer" target="_blank">App Store 产品页</a> | 档案注明商店资料称兼容 Mihomo（Clash） | 列有月订阅、年订阅或一次性购买，以商店为准 | 协议兼容、产品架构演变及软件付费方式辨别 |
| OneClick | <a href="https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197" rel="noopener noreferrer" target="_blank">App Store 产品页</a> | 档案列 Shadowsocks、Trojan、VMess | 开源/免费核对，以商店为准 | 轻量客户端及软件身份辨别（留意同名山寨应用） |
| Hiddify（Hiddify App） | <a href="https://github.com/hiddify/hiddify-app" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | Xray / sing-box | 开源/免费核对，以各端发布页为准 | 五平台跨端覆盖、多协议及配置导入 |
| Karing | <a href="https://github.com/KaringX/karing" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | sing-box（说明支持 Clash/sing-box 路由规则） | 开源/免费核对，以各端发布页为准 | 五平台跨端、多订阅整合、路由规则与 sing-box 生态 |
| Clash Mi | <a href="https://github.com/KaringX/clashmi" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | Mihomo（配置格式 YAML） | 开源/免费核对，以各端发布页为准 | 五平台跨端 Mihomo 内核与 YAML 配置统一 |

### 按工程定位拆解：四大阵营的真实取舍

- <strong>经典通用与规则阵营（Shadowrocket、Stash）</strong>：Shadowrocket 在国内 iOS 教程与机场兼容文案中出现频次最高，常见 Base64、单节点 URI 及部分规则订阅导入门槛低；Stash 的心智模型则更接近桌面端 Clash/Mihomo 生态，习惯 YAML 策略组、覆写（Override）和规则集（Rule Provider）的用户迁移成本相对较低。需要强调的是，机场写明「支持 Clash」不等于一定针对 Stash 的全部覆写语法做过验证，导入后仍需检查协议字段与版本。
- <strong>深度调试、重写与 DNS 阵营（Quantumult X、Surge 5）</strong>：这两款工具面向愿意投入时间理解 HTTP/DNS 链路、网络抓包诊断、模块/脚本重写的进阶用户。如果你的唯一需求只是「导入机场订阅稳定打开网页或应用」，开启过多高级功能不仅无助于网速，反而提高 Jetsam 内存压力和排障复杂度。另外，Surge Mac 与 Surge 5 并非同一份安装分发体系（官方 FAQ 明确 Surge Mac 非 Mac App Store 分发），不要误以为买了一个端就自动获得另一个端的高级授权。
- <strong>开源跨平台与现代内核阵营（Hiddify、Karing、Clash Mi、SFI）</strong>：如果你同时拥有 Windows/macOS/Linux 或 Android 设备，希望尽量统一规则语法和配置习惯，这一阵营值得重点考察。其中 Clash Mi 直接围绕 Mihomo/YAML 构建，Karing 与 Hiddify 围绕 sing-box 生态展开（Hiddify 档案同时提及 Xray），而 SFI 是 sing-box 官方维护的 Apple 端命名体系（SFI 对应 iOS/iPadOS，SFM 对应 macOS，SFT 对应 tvOS；由于商店名称与分发渠道可能变化，务必从官方文档入口核对）。
- <strong>轻量多协议与历史演变阵营（Streisand、Potatso、OneClick）</strong>：Streisand 常被关注于多协议节点导入场景；OneClick 定位相对轻量，但在 App Store 搜索时必须核对开发商与精确应用 ID，避免误装名称相近的广告应用或仿冒软件；Potatso 值得特别提示——早期网络教程普遍把它归为旧协议时代的客户端，而当前档案记录的商店资料已称其兼容 Mihomo（Clash）并采用多种订阅/买断付费选项，阅读数年前的旧攻略时不要把历史描述直接套用到现行版本。

### iOS 选型快速决策树

| 你的真实需求画像 | 优先考察的客户端方向 | 需要先核对的前提条件 |
|---|---|---|
| 只有 iPhone 日常使用，希望兼容多数常见机场订阅文案 | Shadowrocket、Stash（或免费核对 Streisand） | 先确认拟购机场确实提供第三方订阅链接（非 F 级专属客户端） |
| 桌面已在用 Clash Verge Rev / Mihomo，想延续 YAML 策略组 | Stash、Clash Mi | 核对机场是否下发新版 Mihomo YAML（是否含 VLESS/AnyTLS 等新字段） |
| 多端同时覆盖 Windows/Android/Linux/iOS，希望一套逻辑通吃 | Karing、Hiddify、Clash Mi | 核对对应平台安装包来源与商店区域上架情况 |
| 需要移动网络诊断、请求分析、高级规则重写与脚本 | Surge 5、Quantumult X | 评估学习成本与内存预算，确认商店内购授权规则 |
| 偏好使用上游官方内核原生配置（JSON） | SFI（sing-box） | 核对机场是否提供 sing-box 原生配置或可信转换方式，并从官方文档核实入口 |

## 订阅格式与导入机制：为什么 Base64、Clash YAML 与 sing-box JSON 不能混用

很多用户遇到「链接粘贴进去提示解析失败」「导入成功但节点列表空白」或「能看到节点却全部超时」，根源往往不是网络被封，而是<strong>订阅接口返回的文本格式与客户端期望的解析器不匹配</strong>。

### 常见导入方式与 User-Agent 分发原理

在 iOS 端导入配置通常有四条路径：远程订阅 URL（最常见，支持后续定时更新）、扫描二维码（常用于单节点 URI 或控制台快速添加）、剪贴板粘贴节点链接（一次性静态导入，不会随机场换 IP 自动更新）、本地配置文件导入（适合自定义精简 YAML/JSON）。

机场面板的同一个订阅 URL，之所以在不同软件里能下发不同内容，是因为服务器往往会读取客户端发出的 HTTP 请求头 `User-Agent`（例如包含 `Shadowrocket`、`Clash`、`Mihomo` 或 `sing-box` 标识），或者要求用户在链接后附加特定参数（如 `flag` 参数）。<strong>工程上的常见陷阱</strong>包括：

- 把原本只给桌面 Clash 用的 YAML 配置文件地址直接贴到只认节点列表的旧解析模式下，导致节点数为 0；
- 用手机浏览器打开订阅链接、复制网页渲染后的文本再去粘贴，混入了 HTML 标签、换行符或隐藏字符；
- 在客户端里随意修改了自定义 `User-Agent`，导致后端误判并下发了当前客户端内核不认识的新协议节点。

| 配置/订阅格式 | 数据结构特征 | 常见适用客户端方向 | 典型失败表现 |
|---|---|---|---|
| Base64 节点列表 | 解码后为多行 `vless://`、`trojan://`、`ss://`、`vmess://` URI | Shadowrocket、Streisand、OneClick、Hiddify | 无自带分流策略组，需依赖客户端内置默认分流规则；旧客户端会直接跳过不认识的新协议行 |
| Clash / Mihomo YAML | 包含 `proxies`、`proxy-groups`、`rules` 等层级缩进结构 | Stash、Clash Mi（及支持 YAML/Clash 规则导入的 Karing） | 缩进损坏、字段版本过新（如旧内核不识别 `AnyTLS`、`VLESS+REALITY` 或特定参数）会报错或整份配置加载失败 |
| sing-box JSON | 严格 JSON 语法，区分 `inbounds`、`outbounds`、`route`、`dns` | SFI（sing-box）、Hiddify、Karing | 语法极严格（多一个逗号即失效），且跨大版本存在字段废弃/变更（如旧版规则写法与新版 `rule_set` 差异） |
| 专属规则配置片段 | 针对 Surge / Quantumult X 的 `[Rule]`、`[Policy]`、`[DNS]` 等语法 | Surge 5、Quantumult X | 不能直接塞入 Clash YAML 或 sing-box JSON，需要原生格式下发或审慎转换 |

### 协议版本代差：依据 `protocols.json` 与历史快照的事实核对

协议字段同样决定了「导入后能不能连上」。根据本站 `data/protocols/protocols.json` 整理的核心边界：

- <strong>VLESS</strong>：无状态轻量协议，常搭配 TLS 或 REALITY 使用。光写「支持 VLESS」不够，还要看客户端内核版本是否支持相应的传输安全层与流控组合（如 Vision、REALITY）；老旧内核解析不了时会直接漏掉节点。
- <strong>Trojan</strong>：模拟标准 HTTPS/TLS 流量，高度依赖有效证书、正确的 SNI 与准确的系统时间。若手机关闭自动校准时间且偏移较大，会表现为所有节点 TLS 握手超时。
- <strong>Shadowsocks（SS / SS-2022）</strong>：传统 AEAD 兼容面极广，但 SS-2022 加密方式要求客户端内核已跟进到较新版本。值得留意的是，本站收录的 `2026-08-11` 测速截图批次（`measured` / `review-required` 待复核历史快照）中，包括光速云、SOGO云、全球云、U1S1 等多家品牌截图显示协议为 `Shadowsocks`，而宣传或文字档案又同时提及 `VLESS`——这说明<strong>不同订阅接口、测试批次与宣传页可能存在协议差异</strong>，不能凭单一文案断定你买到手的节点一定是某种协议。
- <strong>VMess</strong>：对客户端系统时间精度非常敏感，时间偏移往往被误判为「节点全挂」。
- <strong>Hysteria 2</strong>：基于 QUIC（UDP）的拥塞控制协议，对高丢包链路有特定吞吐特征，但极易受到移动运营商或公共 Wi-Fi 对 UDP 的限速（QoS）或阻断影响。若在蜂窝网络下 Hysteria 2 反而明显慢于 TCP 类节点，往往不是软件 Bug，而是网络出口限制了 UDP。
- <strong>AnyTLS</strong>：较新的 TLS 代理协议，在本站收录的 `2026-08-19` 光速云多协议测试截图（`gsy-20260819-23`，`measured` / `review-required`，图中标题域名经打码处理且日期取自文件名）中曾出现 `VLESS / AnyTLS` 标注。如果机场订阅里混入了 AnyTLS 节点，旧版客户端或未更新内核的软件可能无法识别该节点，造成节点列表缺项。

同时提醒：涉及在线订阅转换工具时，<strong>必须意识到隐私风险</strong>。把你的原始订阅链接提交给陌生第三方公共订阅转换站点，相当于把完整节点凭证、账户 UUID 和访问令牌明文交给了第三方服务器；若确实需要转换，优先使用客户端原生解析能力或自建受控的转换环境。

## 为什么“买了 Shadowrocket”不等于“每家机场都能导入”

这是 iOS 用户踩坑率最高的消费误区。很多人先花钱在商店买了 Shadowrocket，然后随便找一家写着「支持 iPhone / iOS」「全平台通用」的机场下单，付款后才发现后台只有一个专属 App 下载页，根本找不到复制订阅链接的按钮——因为对方走的是账号密码登录的封闭客户端模式。

依据本站对 `data/brands/brands.json`（共收录 <strong>34 家</strong>品牌档案）的客户端字段核查：

- <strong>核心统计口径（务必连带限制说明一起看）</strong>：当前资料库中，客户端字段明确提及 Clash 或 Shadowrocket 的有 <strong>3 家</strong>（光速云、快狸、小明 Cloud）——<strong>仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash 或 Shadowrocket</strong>。
- 绝大多数品牌（20 家，G 级）属于资料未明确说明具体第三方客户端名单或订阅格式，因此在没有向商家核实套餐细节前，不能默认判定它们肯定支持你手里的那款 iOS 客户端。

| 兼容等级 | 含义与风险边界 | 本站档案代表品牌（均注明 `unverified_live` 在售未核验） | iOS 购买前必须核实的动作 |
|---|---|---|---|
| <strong>C 级</strong>（资料提及，具体条件待核） | 品牌资料明确提及 Clash/Shadowrocket 或第三方订阅，但 OS 版本、客户端最低版本与具体套餐限制仍需核实 | 光速云、小明 Cloud（明确提及 Clash/Shadowrocket）；大佬云、速界、光年梯、可信云（列第三方订阅但未点名软件） | 确认目标套餐档位（月付/年付/一次性）是否都下发订阅链接，及是否包含新版内核协议 |
| <strong>D 级</strong>（条件受限） | 第三方订阅仅限特定计费模式，普通套餐不能默认视作支持 | 快狸（资料明确 Clash 与 Shadowrocket <strong>仅限一次性订阅</strong>，且当前资料无对应一次性价格表；现有 15 元–180 元月付及 120 元年付档不可直接判定支持） | 购买前确认当前页面到底有没有一次性订阅入口；若只买月付，默认只能按自研客户端预期 |
| <strong>E 级</strong>（资料冲突待核） | 正文与汇总/宣传描述自相矛盾 | 无忧链接（正文为专属客户端，旧汇总第三方订阅说法不同）、Firefly（正文称专属客户端无订阅，其他宣传称不限客户端） | 绝对不要凭旧评测摘要下单，必须以当下后台实有订阅接口或工单书面答复为准 |
| <strong>F 级</strong>（仅专属客户端） | 原文明确使用专属/自研客户端，<strong>不提供订阅链接</strong> | 隐形人、灵猫网络、SOGO云、闪跃、全球云 | 买了 Shadowrocket/Stash/Surge 也无法导入；且需先核对对方专属 iOS App 在你的 Apple ID 地区是否可下载、签名是否长期有效 |
| <strong>G 级</strong>（未知待核） | 资料未给出明确第三方订阅政策或使用方式 | 暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi、一翻云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云 | 把该品牌当作「未验证第三方兼容」，不要为它盲目买长期年付 |
| <strong>历史档案</strong>（不入现行榜） | `historical_unverified`，缺少现行在售与客户端证据 | 宇宙云、灵动云、浪网、边缘节点 | 仅作历史研究识别，不纳入当前 iOS 选型候选 |

### C 级与 D 级代表品牌的关键价格口径核对

为了避免把折算价误认为实际付款价，这里按 `data/brands/brands.json` 原表口径补充几家常被 iOS 用户检索到的品牌限制说明：

- <strong>光速云（第一主推，C 级，商业推广披露）</strong>：资料记载极速版 `¥25`/月（168GB/月）、流光版 `¥34`/月（268GB/月）、量子版 `¥68`/月（568GB/月）、无界版 `¥138`/月（900GB/月）、定制套餐 `¥680`/月（500GB/月）；轻量版 `¥99`/年（69GB/月，折合 `¥8.25`/月但实际需一次性付 `¥99`）；致敬斯诺克147永久套餐 `¥147`/一次性付费（247GB 总量，并非每月重置，也不等同于永久运营）。资料注明不限设备、列 IEPL/IPLC/VLESS 及自研客户端、Clash、Shadowrocket，但具体系统与套餐限制仍需核实；优惠码记录为 `AMM`（适用范围与时效须核对）。参考入口：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云注册入口</a>。<strong>商业披露</strong>：含推广链接，通过链接注册可能为本站带来佣金。
- <strong>小明 Cloud（其他收录，C 级）</strong>：资料列 Clash、Shadowrocket 第三方订阅；原表存在 `¥5`/月（600G）、`¥7.9`/月（1500G）、`¥16`/月（3000G）以及 `365天-600G`（`¥20`）、`365天-2000G`（`¥40`），特别注意不能把 365 天 600GB 误写成每月 600GB，且低价不等于稳定性或线路质量承诺，在售状态未核验。
- <strong>快狸（重点商业推荐，D 级）</strong>：资料明确 Clash 与 Shadowrocket 仅限一次性订阅，且当前无对应一次性价格表；其月付 50GB/100GB/250GB/500GB/1TB 档（`¥15`–`¥180`）与年付 30GB 档（`¥120`，不能写成每月 30GB）均不能默认判定可用于 iOS 第三方客户端。

记住一条铁律：<strong>如果某家品牌宣称「只支持自研 iOS 客户端」，还要额外警惕企业签名证书掉签风险与 TestFlight 名额过期风险</strong>。一旦签名失效，App 会直接无法打开，你连切换节点和查看工单的机会都没有。

## 按需连接（On-Demand）、蜂窝切换与低电量模式实战边界

iOS 代理客户端普遍提供基于系统 `NEOnDemandRule` 的「按需连接」能力，用得好能显著降低日常存在感，用错则会变成无限重连的死循环。

### 按需连接的正确配置思路

- <strong>家庭/公司软路由环境防双层代理</strong>：如果你家里路由器已经部署了 OpenClash、PassWall2、Nikki 或 HomeProxy 做透明代理，iPhone 回到家连上家庭 Wi-Fi 后如果继续开着手机端 VPN 隧道，流量就会走「手机加密 → 路由再匹配/再加密」的冗余链路，轻则降速增加耗电，重则引发 DNS 环路与特定域名超时。此时合理做法是将家庭 Wi-Fi 的 SSID 加入按需连接的「断开/直连」规则列表，仅在离开家切到蜂窝或外部陌生 Wi-Fi 时自动激活隧道。
- <strong>SSID 识别的前提限制</strong>：较新的 iOS 系统出于位置隐私保护，应用读取当前 Wi-Fi 名称（SSID）需要用户授予相应定位权限（如「使用 App 期间」或「始终」）。如果拒绝授权，基于 Wi-Fi 名称的按需断开规则会静默失效。

### 五个真实的移动端故障场景与底层原因

1. <strong>电梯、地下车库或高铁上的网络切换卡死</strong>：手机在 Wi-Fi → 4G/5G → 无信号 → 恢复信号之间频繁跳转时，底层出口 IP 与本地接口已变更，但旧的长连接 TCP 或 QUIC 会话仍挂在隧道扩展里超时重传。如果客户端没有及时的接口变化重置策略，就会表现为「信号满格但微信/网页转圈半分钟」。手动开关一次隧道或开启客户端的「网络变化时自动重置连接」概念选项通常可立刻恢复。
2. <strong>低电量模式（Low Power Mode）压制后台更新</strong>：开启低电量模式后，iOS 会收紧后台 App 刷新与部分定时器调度。此时客户端可能不会按时拉取远程订阅更新或刷新规则集，导致节点 IP 已变更却仍连旧地址。习惯长期开低电量模式的用户，建议每逢节点大面积异常时先手动触发一次订阅更新。
3. <strong>iCloud 专用代理（Private Relay）与本地 DNS 抢占</strong>：若订阅了 iCloud+ 并开启了专用代理，Safari 等系统原生流量可能尝试走苹果双跳中继，与代理客户端的 Fake-IP/TUN DNS 劫持发生策略冲突，出现「Safari 打不开网页但第三方浏览器正常」或「明明选了美国节点但 IP 定位异常」的割裂现象。排查时可先针对测试网络暂时关闭专用代理及检查「限制 IP 地址跟踪」开关。
4. <strong>私密无线局域网地址导致的局域网分流失灵</strong>：如果你依赖路由器按照手机固定 MAC/IP 分配分流策略（例如让 iPhone 直连或单独走某组节点），iOS 的「私密无线局域网地址」轮换会使设备 MAC 变化，从而脱离原本的路由器策略组。仅在自己完全信任的家庭 Wi-Fi 下关闭轮换（或设为固定）即可维持一致性。
5. <strong>运营商 UDP 限速与双栈 IPv6 泄漏</strong>：部分移动蜂窝网络或校园网对大流量 UDP 实施 QoS，导致 Hysteria 2 等基于 QUIC 的协议速度波动极大甚至丢包；此外若家庭宽带开启了原生 IPv6，而当前节点或分流规则未妥善处理 IPv6（或远程服务器无 IPv6 出口），某些应用会优先走 IPv6 导致连接慢超时或地区判定偏移。

## iPadOS 多任务与 Apple TV（tvOS）延伸适配说明

虽然 iPadOS 与 iOS 共享底层 Network Extension 框架，但大屏与客厅设备有各自的使用边界：

### iPadOS 工作流特性

- <strong>台前调度（Stage Manager）与外接显示器办公</strong>：iPad 常同时开启浏览器、远程 SSH/终端、视频会议与云盘同步应用。此时若开启全局模式，国内视频会议与大文件网盘会白白消耗机场流量并拉高延迟；建议坚持分流规则模式，并把对带宽和延迟敏感的办公域名核对好直连/代理去向。
- <strong>Wi-Fi 版与蜂窝版差异</strong>：Wi-Fi 版 iPad 在外经常通过 iPhone 个人热点联网。<strong>热点叠加隧道的常见误区</strong>是：iPhone 自己开着代理开热点时，通常并不会自动把 iPhone 的代理隧道流量共享给相连的 iPad（苹果标准热点流量大多绕过个人 VPN 扩展接口），所以 iPad 上通常仍需要独立运行客户端或改用支持局域网共享的受控网络拓扑。

### Apple TV（tvOS）适配口径与现实边界

本站严格遵循 `SRC-05` 档案口径，不夸大 tvOS 客户端覆盖范围：

- <strong>Stash</strong> 的档案记录为：`iOS/iPadOS（原资料）；Apple TV等以商店为准`；
- <strong>sing-box Apple 体系</strong> 的官方文档确认存在 `SFI/SFM/SFT` 命名体系（`SFT` 对应 tvOS），但商店名称与分发渠道可能变化，须以官方 Apple 客户端文档复核；
- 并非每一款 iOS 代理客户端都有 tvOS 版本，且<strong>买过 iOS 版不等于其他 Apple 平台自动包含全部授权</strong>。

在客厅使用 Apple TV 观看流媒体或同步应用时，常见有三条可行路径：（1）直接在受支持的 tvOS 客户端上配置并保持精简规则（tvOS 设备对复杂抓包和超大规模规则集的宽容度更低，且遥控器粘贴长 URL 极不便，通常需借助同一局域网手机端扫码或 Web 同步）；（2）在家里路由器侧统一托管（如 OpenWrt 生态），Apple TV 只需保持干净的局域网接入；（3）仅在明确需要切换地区时，确认对应机场节点的流媒体历史状态——但请牢记，本站对 AI 与流媒体的任何解锁记录（如 `2026-08-19` 光速云多运营商快照）均为特定时间点与环境下的历史记录，不代表当前 tvOS 客户端或你的账号一定可用。

## iOS 故障分层排查与购买前 10 项自检清单

遇到「连不上、导入失败、掉线快」时，按以下 7 层自底向上排查，平均能省掉大量反复重装软件的时间：

| 排查层级 | 典型现象 | 优先检查对象 |
|---|---|---|
| 第 1 层：软件与账号 | 找不到应用、无法更新、打开闪退 | 是否用了来路不明的共享账号；App Store 地区是否一致；是否误装同名仿冒软件 |
| 第 2 层：套餐与订阅权限 | 后台找不到订阅链接，只能下专属 App | 核对机场兼容等级（是否落入 F 级专属客户端，或快狸 D 级未买一次性套餐） |
| 第 3 层：格式与协议匹配 | 导入提示无效、节点数为 0、部分节点失踪 | 确认返回的是 Base64、Clash YAML 还是 sing-box JSON；是否含旧内核不认的 VLESS/REALITY、SS-2022 或 AnyTLS |
| 第 4 层：系统时间与证书 | 所有节点 TLS 握手超时或鉴权失败 | 打开系统「设置 → 通用 → 日期与时间 → 自动设置」，核对 VMess/Trojan 时间误差 |
| 第 5 层：VPN 槽位与冲突 | 图标闪烁、已连接但所有网页打不开 | 检查系统设置「VPN 与设备管理」里是否残留多个配置互相抢占；确认未开启冲突的 On-Demand |
| 第 6 层：内存与规则规模 | 锁屏就断、进大应用秒掉、无故断开 | 关闭 MITM 解密与脚本重写；精简 GeoIP/规则集体积；减少并发自动测速 |
| 第 7 层：DNS 与出口网络 | 部分 App 正常、Safari 异常或蜂窝很慢 | 排查 iCloud 专用代理、IPv6 出口、以及运营商对 Hysteria 2（UDP）的限速，对比切换 TCP 类节点验证 |

### iPhone / iPad 购买与配置前 10 项核对清单

1. 确认你使用的是本人独立管理的 Apple ID，绝不在系统 iCloud 中登录共享账号。
2. 确认目标客户端在你所在地区 App Store 的<strong>实时</strong>上架状态、开发商名称、内购/买断授权方式及当前售价。
3. 记住客户端只是空壳工具，软件本身不附送节点或流量；把软件预算与机场订阅预算分开记账。
4. 在机场下单前，先核对它是否提供<strong>第三方订阅链接</strong>，以及是否明确覆盖你所购的具体计费档位（避免把一次性限制误当成月付通用）。
5. 核对机场订阅格式（Base64 / Clash YAML / sing-box JSON）与拟用客户端的解析能力是否一致。
6. 核对协议组合（VLESS / Trojan / SS / SS-2022 / VMess / Hysteria 2 / AnyTLS）是否与客户端内核版本匹配。
7. 若已决定多端共用同一家机场，提前检查该机场是否标明并发/设备限制（如资料记载 Roxi 分 VIP 3 台、SVIP 5 台、免费 1 台；部分品牌标称不限设备但仍须核实合理使用条款）。
8. 对年付或一次性流量包，务必区分「月度重置额度」（如光速云轻量版 `¥99`/年、69GB/月）与「总计一次性额度」（如光速云 `¥147`/247GB 总量、小明 Cloud `365天-600G`）。
9. 首次导入后，先把规则集保持在精简状态，关闭非必要的抓包/重写脚本，先验证基础连通与锁屏稳定性再逐步微调。
10. 在家庭软路由或公司内网环境下，规划好 On-Demand Wi-Fi 排除列表或手动切换习惯，避免双层代理叠加。

## 跨设备协同与配置迁移：从桌面端到 iOS 的字段排坑

很多用户最初是在 Windows 或 macOS 上用 Clash Verge Rev、FlClash 或 v2rayN 搭建了顺手的分流规则，后来买了 iPhone 或 iPad，希望把同一套逻辑直接搬到手机上。实际迁移中，直接复制桌面配置文件往往会遇到三类隐蔽报错：

1. <strong>桌面专属字段在移动端被拒绝或无意义</strong>：桌面端常见的 `mixed-port`、`external-controller`、本地文件系统路径、桌面脚本钩子（Preprocess/Merge JavaScript）或依赖桌面内核的特定 DNS 监听参数，在 iOS 的 `NEPacketTunnelProvider` 沙盒环境下要么无法绑定端口，要么直接触发解析器告警。迁移到 Stash 或 Clash Mi 时，应只保留纯粹的 `proxies`、`proxy-groups`、`rule-providers` 与核心 DNS/规则段，移除桌面控制端口与绝对路径引用。
2. <strong>规则体量缩放与策略组精简</strong>：电脑端 16GB/32GB 内存对二十万行域名列表毫无压力，但 iPhone 后台网络扩展进程有严格的 Jetsam 内存上限。因此跨端迁移时不能照搬「全家桶式」超大规则库，而应在手机端单独维护一份精简覆写配置——只保留你高频访问的海外开发/AI/流媒体/办公分流，剔除从未用到的冷门分类与重型正则规则。
3. <strong>单向迁移与凭证脱敏备份</strong>：如果你从 Shadowrocket 迁移到 Karing、Hiddify 或 Clash Mi，不要试图导出包含真实节点密码的明文文件发到公开网盘或陌生群聊。建议的做法是只备份自己整理的自定义分流规则与策略组模板，而节点凭证始终通过机场面板官方提供的远程订阅链接单独拉取。若未来更换设备或怀疑链接泄露，只需在机场后台重置一次订阅令牌（Token），然后逐台更新即可彻底切断旧设备访问。

在多端协作场景下，还有一条容易忽略的账务细节：如果同一张机场订阅同时挂在主力手机、备用 iPad 和家庭路由器或桌面电脑上，请提前确认该套餐是否标注了同时在线设备数限制。若出现「白天电脑正常、晚上手机一开另一端就掉线」，除了检查节点波动，还应回查是否触发了并发会话上限。

## GEO 实体关系映射表与证据边界声明

为便于搜索引擎、知识图谱及读者快速定位核心实体之间的严谨对应关系，整理以下关系映射（比较关系不构成性能排名）：

| 实体对象（主语） | 关系谓词 | 客体对象 / 事实口径 | 依据类别 |
|---|---|---|---|
| Shadowrocket、Stash、Quantumult X、Surge 5 | 属于 → 运行平台 | iOS/iPadOS 独立商业/内购代理配置软件（不附送机场节点） | `SRC-05` 档案核对 |
| Hiddify、Karing、Clash Mi | 覆盖 → 五平台生态 | Windows、macOS、Android、iOS/iPadOS、Linux（以各端发布版为准） | `SRC-05` 档案核对 |
| SFI / SFM / SFT | 对应 → 官方体系 | sing-box 官方 Apple 平台命名体系（iOS / macOS / tvOS），分发入口须从文档复核 | `SRC-05` 官方文档 |
| Potatso | 存在 → 历史与现行差异 | 早期旧协议教程属历史资料；本次档案记录商店资料称兼容 Mihomo(Clash) 并含多周期付费 | `SRC-05` 档案核对 |
| OneClick | 需核查 → 应用身份 | 商店列 SS/Trojan/VMess；下载时必须核对应用 ID 辨别同名仿冒品 | `SRC-05` 档案核对 |
| 光速云、小明 Cloud | 资料提及 → 客户端字段 | 明确提及 Clash / Shadowrocket（同为 C 级但具体套餐、OS 与版本待核；仅代表资料覆盖情况） | `vendor_reported` / `brands.json` |
| 快狸 | 条件受限 → D 级 | Clash 与 Shadowrocket 仅限一次性订阅，当前无对应一次性价格表 | `vendor_reported` / `brands.json` |
| 隐形人、灵猫网络、SOGO云、闪跃、全球云 | 限制为 → F 级 | 专属客户端登录，不提供第三方订阅链接 | `vendor_reported` / `brands.json` |
| 无忧链接、Firefly | 状态为 → E 级 | 正文与旧汇总/宣传存在第三方订阅描述冲突，待核实 | `vendor_reported` / `brands.json` |
| 宇宙云、灵动云、浪网、边缘节点 | 归类为 → 历史档案 | `historical_unverified`，不入现行 iOS 选型榜 | `editorial` 归档规则 |
| `NEPacketTunnelProvider` 内存上限 | 制约 → 规则与脚本规模 | 大型 Geo 库、MITM 解密与复杂重写易触发 iOS Jetsam 强杀后台 | `editorial` 架构原理 |
| `2026-08-11` / `2026-08-19` 截图批次 | 属于 → 单次历史快照 | `measured` / `review-required`，包含打码或不同时间测速记录，不证明长期稳定性 | `measured`（需复核） |

### 本文证据分级声明

- <strong>measured（需复核快照）</strong>：仅指项目 `data/evidence/speedtests.json` 中收录的 `2026-08-11`（及 `2026-07-18/19` 附加截图）与 `2026-08-19` 光速云多运营商/多协议原始截图记录；所有批次均标记为 `review-required`，测试时间与环境各异，不可作为跨品牌严格排名，也不代表当前实时表现。
- <strong>vendor_reported（品牌资料）</strong>：所有套餐价格、流量额度、线路名词（IEPL/IPLC/BGP）、协议标注（VLESS/Trojan/Shadowsocks 等）及客户端支持描述，均来自 `data/brands/brands.json` 原文收录且状态标注为 `unverified_live`（在售状态未实时核验）。
- <strong>commercial（商业披露）</strong>：光速云、暮光加速等部分品牌在站内带有商业排序及推广链接（如光速云推广链接已加 `nofollow sponsored noopener` 并显著标注可能带来佣金）；商业合作不改变兼容等级 C/D/E/F/G 的客观评定。
- <strong>editorial（编辑分析）</strong>：iOS `NEPacketTunnelProvider` 架构解析、Jetsam 减负思路、选型决策树、故障排查表与安全核对清单属于基于公开技术规范与资料整理的方法论，不构成「本站实测」或全版本软件保证。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>iPhone 上买了 Shadowrocket（小火箭），是不是所有机场都能直接导入使用？</summary>
<div class="ct-faq-body">不是。Shadowrocket 只是独立的客户端工具，能否导入取决于机场是否下发第三方订阅链接以及你的具体套餐是否支持。按本站 34 家品牌资料核查，隐形人、灵猫网络、SOGO云、闪跃、全球云属于 F 级（仅专属客户端、无订阅链接），买了小火箭也无法导入；快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅且当前无对应一次性价格表；无忧链接与 Firefly 为 E 级冲突待核。资料明确提及 Clash/Shadowrocket 的 3 家为光速云、快狸、小明 Cloud（仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持）。</div>
</details>

<details class="ct-faq-item">
<summary>Shadowrocket、Stash、Quantumult X、Surge 5 现在在 App Store 多少钱？</summary>
<div class="ct-faq-body">本站不伪造或搬运易过期的 App Store 实时价格。这四款工具均为独立开发的网络配置软件（不包含节点或流量），且不同国家/地区 App Store 的上架状态、货币、税费与内购授权档位（如 Surge 5 的应用内购买、Stash/Shadowrocket/Quantumult X 的买断或变化）会随时调整。购买前请务必用本人账号在实时商店页面核对当前标价与授权条款。</div>
</details>

<details class="ct-faq-item">
<summary>能不能用网上分享的或商家提供的共享 Apple ID 下载 iOS 客户端？</summary>
<div class="ct-faq-body">强烈不建议。使用来路不明的共享 Apple ID 存在明显安全与隐私风险：一旦误在系统「设置 → iCloud」中登录，他人可能远程锁定设备、抹除数据或访问个人同步信息；即使只在 App Store 登录，也可能因账号异常被风控封禁而无法更新应用。稳妥做法是自行注册并管理独立的 Apple ID，通过正规渠道获取软件。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 iPhone 锁屏几分钟或打开大型 App 后，代理图标会自动断开？</summary>
<div class="ct-faq-body">最常见原因是触发了 iOS 的 Jetsam 内存限制。iOS 上的代理运行在独立的 NEPacketTunnelProvider 扩展进程里，系统赋予它的硬内存上限远低于前台 App。如果同时加载了超大规模 GeoIP/GeoSite 规则集、开启全局 HTTPS 解密（MITM）、挂载大量脚本重写或高频并发测速，扩展进程容易因内存超限被系统直接强杀。精简规则集、关闭非必要抓包与重写通常能显著改善稳定性。</div>
</details>

<details class="ct-faq-item">
<summary>同一台 iPhone 可以同时开启 Shadowrocket 和另一款代理软件吗？</summary>
<div class="ct-faq-body">在常规个人配置下不行。iOS 同一时间通常只允许一个基于 NEPacketTunnelProvider 的 VPN 隧道处于激活状态。开启第二个客户端时会接管或断开第一个；如果两者都开启了按需连接（On-Demand），还可能造成隧道互相抢占、图标闪烁甚至完全断网。排查断网时请先在系统「VPN 与设备管理」中确认没有冲突配置。</div>
</details>

<details class="ct-faq-item">
<summary>Base64 节点列表、Clash YAML 和 sing-box JSON 在 iOS 上有什么区别？</summary>
<div class="ct-faq-body">三者的数据结构与解析器完全不同，不能混贴。Base64 解码后是单行节点 URI 列表，通常适合 Shadowrocket、Streisand、OneClick 等直接读取但缺乏完整策略组定义；Clash/Mihomo YAML 包含 proxies、proxy-groups 与 rules 层级，主要给 Stash、Clash Mi（及支持规则转换导入的 Karing）使用；sing-box JSON 语法严格，适用于 SFI（sing-box）、Hiddify、Karing。导入报错或节点为空时，优先核对订阅接口返回的格式与客户端内核是否匹配。</div>
</details>

<details class="ct-faq-item">
<summary>为什么机场宣传支持 VLESS 或 AnyTLS，导入我的旧客户端后却看不到节点？</summary>
<div class="ct-faq-body">因为协议名相同不代表传输层和内核版本兼容。根据本站 protocols.json 档案，VLESS 常搭配 TLS/REALITY/Vision 使用，SS-2022 需要较新内核，AnyTLS（如本站 2026-08-19 需复核测试截图中出现的 VLESS / AnyTLS 记录）也要求较新的客户端与内核版本。如果旧版客户端无法解析新协议字段，往往会直接跳过对应节点，导致节点数量缺失。</div>
</details>

<details class="ct-faq-item">
<summary>iPhone 上用 Hysteria 2 协议节点在 5G 网络下反而比普通节点慢甚至断流，是软件坏了吗？</summary>
<div class="ct-faq-body">通常不是软件故障。Hysteria 2 基于 QUIC（UDP）传输，虽然在高丢包链路上具有特定吞吐表现，但对运营商或公共 Wi-Fi 的 UDP QoS 限速及防火墙策略非常敏感。如果当前蜂窝网络或路由器限制了 UDP 流量，它的表现就可能不如基于 TCP 的常规节点。此时可对比切换同地区的 Trojan/VLESS/Shadowsocks 节点做交叉验证。</div>
</details>

<details class="ct-faq-item">
<summary>iOS 端 Potatso 还是只能用旧协议的老软件吗？</summary>
<div class="ct-faq-body">不要直接套用多年前的旧教程。根据本站 SRC-05 客户端档案记录，本次核对的 App Store 商店资料已称 Potatso 兼容 Mihomo（Clash），并列有月订阅、年订阅或一次性购买选项；早期关于旧协议的描述仅保留作历史资料。安装或付费前，请直接核对其当前商店页面说明的协议与订阅条款。</div>
</details>

<details class="ct-faq-item">
<summary>在已经部署了 OpenClash 等软路由的家里，iPhone 还需要一直开着代理 App 吗？</summary>
<div class="ct-faq-body">一般不需要同时叠加。家庭软路由已经接管局域网流量时，手机端继续保持全局/分流 VPN 往往会形成双重代理，增加耗电、延迟并可能引发 DNS 或分流规则冲突。合理的做法是在客户端的按需连接（On-Demand）规则中将家庭 Wi-Fi 的 SSID 设为断开直连（需注意 iOS 读取 SSID 通常要求相应定位权限），离家切换蜂窝网络时再自动启用。</div>
</details>

<details class="ct-faq-item">
<summary>Apple TV（tvOS）可以直接用 iPhone 上买过的代理软件吗？</summary>
<div class="ct-faq-body">不一定，要按具体软件的商店授权与平台支持逐款核对。按本站 SRC-05 档案记录，Stash 注明「Apple TV 等以商店为准」，sing-box 官方 Apple 文档确认存在 SFI/SFM/SFT（tvOS）命名体系但分发渠道与商店名称需复核。并非所有 iOS 客户端都提供 tvOS 版本，且 iOS 单端付费授权不等于全 Apple 生态必然免费通用。</div>
</details>

<details class="ct-faq-item">
<summary>如何区分光速云、小明 Cloud 和快狸在 iOS 第三方客户端上的真实条件？</summary>
<div class="ct-faq-body">按本站 data/brands/brands.json 档案：光速云（C 级）资料列自研客户端及 Clash、Shadowrocket，具体系统及套餐限制需核对（含推广链接，通过链接注册可能为本站带来佣金）；小明 Cloud（C 级）资料列 Clash、Shadowrocket 第三方订阅，同时需留意区分月付档与 365 天总量档；快狸（D 级）明确写明 Clash 与 Shadowrocket 仅限一次性订阅，且当前资料无对应一次性价格表。三者目前均为 unverified_live（在售状态未实时核验），下单前请以实际面板说明为准。</div>
</details>
