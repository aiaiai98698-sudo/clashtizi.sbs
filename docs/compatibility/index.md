---
seoTitle: "订阅兼容性研究总览"
description: "基于34家机场资料与28款客户端建立的A–G证据等级兼容性数据库与专项研究。"
updatedAt: "2026-12-19"
sourceRef: "SRC-02 / SRC-05"
breadcrumb: "订阅兼容性研究总览"
wide: true
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"compatibility 兼容性研究页和兼容性检查器工具有什么区别？","acceptedAnswer":{"@type":"Answer","text":"兼容性研究页负责系统解释七维兼容模型、374 条关系数据库的真实等级分布、订阅格式与内核差异及 5 个典型品牌案例；兼容性检查器工具则聚焦实时交互筛选，输入设备、客户端、品牌与周期即可即时查看判定。"}},{"@type":"Question","name":"374 条品牌×客户端兼容关系中，为什么 G 级待核实占了 75.4%？","acceptedAnswer":{"@type":"Answer","text":"因为 34 家品牌中大部分品牌的原始资料并未逐一列明支持哪些具体第三方客户端与版本。本站坚持“未知不画绿色对勾”的原则，将缺少明确依据的 282 条记录保留为 G 级待核实。"}},{"@type":"Question","name":"“品牌支持 Clash”是不是代表它旗下所有套餐都支持 Clash？","acceptedAnswer":{"@type":"Answer","text":"不是。最典型的反例是快狸：其原始资料明确将 Clash 与 Shadowrocket 支持限定在一次性订阅范围内，普通月付或年付档位不能据此认定支持。"}},{"@type":"Question","name":"为什么客户端字段明确提及 Clash 的只有 3 家品牌？","acceptedAnswer":{"@type":"Answer","text":"光速云（C）、快狸（D）与小明 Cloud（C）仅代表当前原始资料“客户端条件字段”的文本覆盖情况，绝不代表市场上或这 34 家中只有这 3 家实际支持 Clash。"}},{"@type":"Question","name":"订阅链接更新提示成功，但节点列表为 0，最常见原因是什么？","acceptedAnswer":{"@type":"Answer","text":"最常见的两类原因是：第一，返回格式错配（例如把 Base64 或 sing-box JSON 导入了仅读 Clash YAML 的端）；第二，客户端内核版本过旧，无法解析订阅中的 VLESS/REALITY/AnyTLS 等新协议字段。"}},{"@type":"Question","name":"在浏览器打开订阅链接看到乱码或 403，是不是代表订阅坏了？","acceptedAnswer":{"@type":"Answer","text":"不一定。许多订阅服务会根据客户端请求的 User-Agent（如 clash/mihomo 或 v2rayN）动态下发格式，对普通浏览器可能返回 Base64 编码文本或拦截响应。切勿为此把订阅链接贴进陌生在线转换站。"}},{"@type":"Question","name":"原版 Clash、Mihomo、Xray 和 sing-box 是什么关系？","acceptedAnswer":{"@type":"Answer","text":"它们是不同的底层代理内核（发动机），负责协议握手与路由转发；而 Clash Verge Rev、FlClash、v2rayN、v2rayNG 等是外层的图形界面客户端（外壳）。现代新协议主要依赖较新的 Mihomo、Xray 或 sing-box 内核。"}},{"@type":"Question","name":"Windows 上的 Clash YAML 配置能直接给 Android v2rayNG 用吗？","acceptedAnswer":{"@type":"Answer","text":"通常不能直接混用。v2rayNG 主要读取 Base64 URI 列表或单节点分享链接，而 Clash Verge Rev/FlClash 使用 Clash YAML 格式，跨生态迁移时须确认品牌提供对应格式的订阅入口。"}},{"@type":"Question","name":"SOGO云、隐形人、灵猫网络、闪跃、全球云还能用 OpenClash 吗？","acceptedAnswer":{"@type":"Answer","text":"按现有资料不能判定支持。这 5 家均被标为 F 级（明确专属客户端登录且不提供订阅链接），尤其是 SOGO云 虽宣传提及软路由但正文注明不提供订阅，无法按常规订阅方式导入 OpenClash。"}},{"@type":"Question","name":"无忧链接和 Firefly 的兼容状态为什么是 E 级？","acceptedAnswer":{"@type":"Answer","text":"因为它们的原始资料内部互相矛盾：无忧链接正文写专属客户端而旧汇总写第三方订阅；Firefly 正文写专属无订阅而其他宣传称不限客户端。在取得客服书面核实前，本站不会自动判定其兼容或完全不兼容。"}},{"@type":"Question","name":"找人帮忙排查订阅兼容性时，应该怎么保护账号安全？","acceptedAnswer":{"@type":"Answer","text":"绝对不要发送完整的订阅 URL、UUID、密码或未脱敏的配置文件。只需说明客户端名称与版本号、内核版本、报错提示行号及字段名即可；若订阅链接不慎泄露，应立即在品牌后台重置订阅令牌。"}},{"@type":"Question","name":"未来本站什么情况下才会把某条记录升级为 A 级（本站实测通过）？","acceptedAnswer":{"@type":"Answer","text":"只有在真实设备上完成对应操作系统、具体客户端版本、具体套餐的独立安装、导入、连接与回滚验证，并留存可核查的测试日期、环境与记录后，才会升级为 A 级；绝不会靠文字宣传或单次测速截图提前升级。"}}]}
---
# 订阅兼容性研究总览

这是 <strong>clash梯子</strong> 区别于普通机场推荐站的核心数据资产：我们将品牌、套餐、操作系统、客户端、内核、协议与证据等级拆开建模，绝不把“未知”画成绿色对勾。

<div class="ct-hub-visual"><img src="/images/hub-research.webp" alt="模块化半透明翡翠绿玻璃矩阵结构，象征多维兼容性核验模型" width="1000" height="563" loading="lazy" /></div>

<CompatibilityChecker />

## 当前资料覆盖快照（34 家品牌客户端字段）

- <strong>明确提及 Clash（等级 C/D）：</strong>光速云（C）、快狸（D · 仅限一次性订阅）、小明 Cloud（C）。<strong>再次提醒：这仅代表当前资料字段覆盖情况，不代表市场上仅 3 家支持 Clash。</strong>
- <strong>明确专属客户端且不提供订阅链接（等级 F）：</strong>隐形人、灵猫网络、SOGO云、闪跃、全球云。
- <strong>存在资料冲突待核实（等级 E）：</strong>无忧链接、Firefly。
- <strong>其他未明确或待核实（等级 G）：</strong>24 家。

## 专题分册

- [订阅格式与跨平台差异](/compatibility/subscriptions/)
- [协议支持与Clash内核关系](/compatibility/protocols/)
- [设备数量与同时在线限制](/compatibility/device-limits/)
- [完整34家品牌兼容性矩阵](/brands/)

## 一、为什么“机场宣传支持 Clash”不等于“你的设备和套餐一定能用”

绝大多数购买后遇到“导入失败”“节点全部消失”或者“电脑能用手机不行”的用户，根源都在于把<strong>品牌名义支持</strong>直接等同于<strong>全场景兼容</strong>。在 clash梯子（clashtizi.sbs）的兼容性研究体系里，任何一条真实可用的兼容性判断都必须同时穿过<strong>七个独立维度</strong>：

1. <strong>品牌维度（brand）</strong>：该服务商是否允许用户使用第三方客户端订阅，还是只提供需要账号密码登录的专属软件。
2. <strong>具体套餐维度（plan）</strong>：同一个品牌下，不同价位、不同付款周期的订阅权限可能并不一致。最典型的真实样本是<strong>快狸</strong>——原始资料明确将其 Clash 与 Shadowrocket 支持限定在<strong>一次性订阅</strong>范围，普通月付档不能据此认定支持。
3. <strong>操作系统与芯片架构维度（platform / arch）</strong>：Windows x64 与 ARM64、macOS Apple Silicon 与 Intel、Android `arm64-v8a` 与 `v7a`、OpenWrt `fw3` 与 `fw4`，任何一个错位都会导致软件根本启动不了。
4. <strong>客户端软件维度（client）</strong>：不同软件支持的导入格式完全不同。Clash Verge Rev、FlClash、Clash Mi、Stash、OpenClash 主打 Clash YAML；sing-box 系读取 JSON；v2rayN/v2rayNG/Shadowrocket 常读取 Base64 URI 或自有规则格式。
5. <strong>客户端与内核版本维度（version / core）</strong>：原版 Clash 停止维护后，现代配置里常见的 `VLESS`、`REALITY`、`Hysteria 2`、`AnyTLS` 字段高度依赖较新的 <strong>Mihomo（原 Clash.Meta）</strong>、<strong>Xray</strong> 或 <strong>sing-box</strong> 内核版本。
6. <strong>协议与传输层维度（protocol / transport）</strong>：即使客户端和品牌都写“支持 VLESS”，底层传输（TCP / WS / gRPC / Vision / REALITY）与 UDP QoS 限制仍可能导致连接失败。
7. <strong>证据与核实状态维度（evidence）</strong>：是本站亲手完成安装与连接测试（A 级），还是来自官方文档（B 级）、品牌文字记载（C 级）、受限条件记载（D 级）、互相矛盾的记录（E 级）、明确不支持（F 级），抑或信息缺失（G 级）。

只要以上七个维度中任意一环缺失或冲突，负责任的做法都不是“猜一个绿色对勾”，而是把缺口明明白白写出来。这正是本站建立 <strong>374 条品牌×客户端关系记录</strong>（34 家品牌 × 11 款高频客户端）的核心初衷。

## 二、374 条品牌×客户端关系数据库的真实分布全貌

截至建库日 `2026-12-19`，底层数据库 `data/compatibility/matrix.json` 覆盖 34 家机场品牌与 11 款代表性客户端（`clash-verge-rev`、`flclash`、`clash-mi`、`v2rayn`、`v2rayng`、`shadowrocket`、`stash`、`sing-box-android`、`hiddify`、`karing`、`openclash`）。全部 374 条关系记录的证据等级分布如下：

| 证据等级 | 判定定义 | 关系记录数 | 占比 | 品牌主评级数（34家） | 典型真实案例 |
|---|---|---:|---:|---:|---|
| <strong>A</strong> | 本站真实测试通过 | 0 | 0.0% | 0 | 当前暂无覆盖全 OS 与版本的本站独立安装实测 |
| <strong>B</strong> | 有明确官方资料支持 | 0 | 0.0% | 0 | 须附可追溯官方文档截图或公告 |
| <strong>C</strong> | 品牌资料明确提及 | 10 | 2.7% | 6 | 光速云（提及Clash/SR）、小明 Cloud（列Clash/SR）；另4家提及第三方订阅但未点名软件 |
| <strong>D</strong> | 指定条件或部分套餐支持 | 5 | 1.3% | 1 | 快狸：仅限一次性订阅支持 Clash / Shadowrocket |
| <strong>E</strong> | 资料存在冲突 | 22 | 5.9% | 2 | 无忧链接（专属 vs 第三方矛盾）、Firefly（专属无订阅 vs 不限客户端矛盾） |
| <strong>F</strong> | 资料明确不支持 | 55 | 14.7% | 5 | 隐形人、灵猫网络、SOGO云、闪跃、全球云（5家×11款=55条） |
| <strong>G</strong> | 信息不足，待核实 | 282 | 75.4% | 20 | 包含其余 16 家未明示品牌 + 4 家历史档案（宇宙云/灵动云/浪网/边缘节点） |

读完这张表，你应该立刻抓住两个反直觉但极为重要的真相：

- <strong>真相一：75.4% 的细粒度组合是 G 级（待核实），而不是“全部支持”。</strong>很多推荐站为了页面好看，会给每一家机场的 Windows、macOS、Android、iOS、路由器全打上绿色对勾。这种做法把“没查到”包装成了“能用”，最终买单承担麻烦的是用户自己。
- <strong>真相二：F 级（55 条）与 E 级（22 条）加起来已经超过总记录的五分之一（20.6%）。</strong>这意味着如果你是一个硬性要求使用 Clash 或 OpenWrt 软路由的用户，光靠提前筛掉这两类品牌，就能直接避开大量“买了才发现没订阅链接”的消费纠纷。

## 三、五大典型案例深度剖析：把规则落到真实品牌身上

### 案例一：光速云（等级 C —— 资料提及但不等于全版本实测）
光速云在专项资料与综合清单中均提及<strong>自研客户端、Clash、Shadowrocket 与第三方订阅</strong>。在 11 款矩阵客户端里，它针对 Clash 系列（Clash Verge Rev / FlClash / Clash Mi / OpenClash）与 Shadowrocket 均记录了 C 级依据，而其余未点名客户端（如 Stash、sing-box、Hiddify、Karing、v2rayN/NG）仍保持 G 级。此外，从 `2026-08-11` 与 `2026-08-19` 保留的历史截图可见，节点协议同时出现 <strong>Shadowsocks</strong> 与 <strong>VLESS / AnyTLS</strong>，说明使用较新内核版本尤为关键。如拟查看推广入口，可参考 [光速云旗舰深度研究](/brands/guangsuyun/)（含推广链接：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">前往光速云入口</a>，含推广链接，通过链接注册可能为本站带来佣金。）。

### 案例二：快狸（等级 D —— 同一品牌不同套餐权限差异）
快狸是目前资料库里最具有警示意义的样本：如果只扫一眼“品牌简介里写了 Clash”，就会误导大量月付用户。原文明确写明<strong>Clash 与 Shadowrocket 仅限一次性订阅</strong>，普通月付或年付档不能据此认定支持；同时现有清单还缺少对应一次性套餐的价格表（已登记为 <code>MISS-03</code>），且原文含有一条重复 <code>https://https://</code> 的错误链接（<code>CONF-03</code>）。因此在兼容性检查器里，只要用户选择“快狸 + Clash Verge Rev + 月付/季付”，结果会严格显示 <strong>F 级（不能判定支持）</strong>；切到“一次性/永久包”才会显示 <strong>D 级（需进一步核实价格与细则）</strong>。

### 案例三：小明 Cloud（等级 C —— 第三方订阅明确但流量口径易错）
小明 Cloud 的客户端条件字段明确列出 <strong>Clash 与 Shadowrocket 第三方订阅</strong>，协议记载为 VLESS。它是除光速云、快狸之外，当前原始资料客户端字段中明确点名 Clash 的第 3 家品牌。但再次强调：<strong>“3 家明确提及 Clash”仅代表当前资料字段覆盖情况，绝不代表市场上仅这 3 家支持 Clash。</strong>核查小明 Cloud 时，重点风险不在 Clash 字段，而在其 365 天 600GB 与 2000GB 属于<strong>全年总量</strong>而非每月重置。

### 案例四：5 家 F 级专属客户端品牌（隐形人 / 灵猫网络 / SOGO云 / 闪跃 / 全球云）
这 5 家品牌在原始正文中均明确标注“专属客户端登录”或“不提供订阅链接”。其中最容易引发误解的是 <strong>SOGO云</strong>：其宣传概述里提到了“四大系统及主流软路由”，但正文紧接着注明“不提供订阅”。如果用户只看概括句买了套餐打算往 OpenClash 里填订阅地址，就会彻底卡死。<strong>判断原则永远是：正文限制条款优先级高于营销概括句。</strong>

### 案例五：2 家 E 级描述冲突品牌（无忧链接 / Firefly）
无忧链接的详细正文写“专属客户端”，但旧汇总出现“第三方订阅”；Firefly 的正文注明“专属客户端且无订阅”，其他宣传却称“不限客户端”，同时括号里“按月购买”与 96 元/年表格相互冲突。对于 E 级冲突品牌，<strong>任何单方面断言“支持”或“绝对不支持”都是不负责任的</strong>，唯一严谨的动作是向客服取得书面确认或暂缓选购。

## 四、四种订阅与配置格式全对比：为什么格式错配会出现“更新成功但 0 节点”

即使机场明确提供了第三方订阅，如果格式与客户端不匹配，依然会导入失败或变成空列表。下表是中文网络环境中最常见的四类交付机制：

| 格式 / 交付形态 | 核心数据结构 | 典型匹配客户端 | 能否包含完整分流规则 | 常见导入失败原因 |
|---|---|---|---|---|
| <strong>Clash YAML</strong> | `proxies` / `proxy-groups` / `rules` 缩进文本 | Clash Verge Rev、FlClash、Clash Mi、Stash、OpenClash、Nikki | 可以（含策略组与规则集） | 缩进/编码错误、老内核不识别 VLESS/AnyTLS 字段 |
| <strong>sing-box JSON</strong> | `outbounds` / `route` / `dns` JSON 对象 | sing-box (Android/iOS/macOS/Desktop)、HomeProxy | 可以（现代规则集体系） | 错把 YAML 或 Base64 粘贴进 JSON 导入框 |
| <strong>Base64 URI 列表</strong> | 加密编码的单节点 URI 行（`vless://`、`ss://`、`trojan://` 等） | v2rayN、v2rayNG、Shadowrocket | 仅含节点，规则需客户端另配 | 某一行协议参数损坏或客户端不认新传输参数 |
| <strong>专属客户端登录</strong> | 账号密码 + 私有 API 下发节点 | 品牌自研/定制软件（如 F 级 5 家） | 依赖官方客户端内置策略 | 根本无第三方订阅 URL，无法导出给 Clash 或软路由 |

### User-Agent（UA）协商机制：为什么浏览器能打开，客户端却报错？
很多现代机场订阅后端采用<strong>同一条 URL 按请求头 <code>User-Agent</code> 返回不同格式</strong>的机制。比如请求头里带有 `clash` / `mihomo` 时返回 YAML，带有 `v2rayN` 时返回 Base64，普通浏览器访问时有时返回纯文本、有时出于防爬直接返回 `403`。因此排查导入问题时，切勿凭“浏览器打开是乱码”就断定订阅坏了；同时<strong>绝不要为了测试把你的私人订阅 URL 扔进陌生在线订阅转换站</strong>。

## 五、内核演进与协议兼容矩阵：原版 Clash、Mihomo、Xray 与 sing-box

很多文章仍然笼统地写“支持 Clash”。但实际上，客户端 GUI（外壳）和网络内核（发动机）是两回事：

| 协议 | 典型传输层 | 时间敏感度 | 老版 Clash 内核 | 现代 Mihomo 内核 | Xray 内核 | sing-box 内核 | 常见排雷提示 |
|---|---|---|---|---|---|---|---|
| <strong>Shadowsocks (AEAD)</strong> | TCP / UDP | 低 | 支持 | 支持 | 支持 | 支持 | 传统加密兼容性最广；SS-2022 须较新内核 |
| <strong>Trojan</strong> | TCP + TLS | 中（校证书时间） | 常见支持 | 支持 | 支持 | 支持 | 域名证书过期或系统时间错会全部红字 |
| <strong>VMess</strong> | TCP / WS / gRPC | 高（误差影响鉴权） | 常见支持 | 支持 | 支持 | 支持 | 设备时间偏差超过阈值易导致看似节点超时 |
| <strong>VLESS</strong> | TCP / Vision / REALITY | 中 | <strong>多数不支持新特性</strong> | 较新版本支持 | 原生主力支持 | 较新版本支持 | 订阅含 `reality-opts` 或 `flow` 时必须升级内核 |
| <strong>Hysteria 2</strong> | QUIC (UDP) | 中 | <strong>不支持</strong> | 较新版本支持 | 视版本/插件而定 | 较新版本支持 | 若宽带对 UDP 限速或丢包严重，体感可能不如 TCP |
| <strong>AnyTLS</strong> | TLS | 中 | <strong>不支持</strong> | 较新版本支持 | 视版本而定 | 较新版本支持 | 光速云 2026-08-19 历史图中可见，旧版端会漏节点 |

理解这张表之后，你就能瞬间看懂为什么“订阅里写了支持 VLESS，但我导入之后节点还是空的”——大概率不是你操作错了，也不是节点全挂了，而是你的客户端外壳里装的还是陈旧内核。

## 六、跨平台配置迁移的五条黄金守则

当你换了新手机、买了 MacBook 或打算在家里加一台 OpenWrt 软路由时，遵循以下五条守则能大幅减少返工：

1. <strong>先查目标端内核，再导出配置</strong>：从 Windows Clash Verge Rev 迁到 macOS FlClash 通常最平滑（同属 Mihomo + YAML）；但从桌面 Clash 迁到 Android v2rayNG 就不能直接套用同一份 YAML，必须使用 Base64 订阅或品牌对应的专用格式。
2. <strong>不要假设本地文件路径与端口通用</strong>：Windows 的盘符路径、macOS 的 `/Users`、Linux 的权限目录、OpenWrt 的 `/etc/openclash/` 互不相通；`7890` 与 `7897` 等本地混合端口也要按目标端实际设置核对。
3. <strong>把规则覆写（Override）和原始订阅解耦</strong>：把你自定义的直连域名、AI 固定地区策略组保存在本地覆写文件中，订阅更新时才不会丢失个人习惯。
4. <strong>始终先做小范围验证再覆盖生产端</strong>：尤其是软路由 OpenWrt，先在电脑或手机确认新订阅格式与协议能正常连通，再修改路由器规则并提前备份完整固件配置。
5. <strong>迁移结束立即清理旧设备上的失效令牌</strong>：出售旧电脑、旧手机或换新订阅地址前，先删除旧配置并在品牌后台按需重置订阅令牌。

## 七、不泄露订阅令牌的 6 步自助兼容性核验法

很多新手担心兼容性，第一反应是把订阅地址发到群里让人帮忙看。<strong>这是最危险的做法</strong>，等同于把账号密码贴在公告栏里。你可以完全靠自己在本地完成 6 步核验：

1. <strong>核对官方软件与架构</strong>：对照 [客户端知识中心](/clients/) 确认你安装的是官方仓库或合法应用商店版本，避免第三方二次打包。
2. <strong>核对平台与套餐权限</strong>：打开本站 [订阅兼容性检查器](/tools/compatibility-check/) 选好“设备 + 客户端 + 品牌 + 套餐周期”，看清是 C/D 还是 E/F/G。
3. <strong>本地查看格式特征（不外传）</strong>：在可信本地编辑器里看导入后的配置文件头——出现 `proxies:` 多为 Clash YAML，出现 `"outbounds":` 多为 sing-box JSON。
4. <strong>检查客户端内核版本号</strong>：在软件“设置 / 内核管理”中确认是否为较新 Mihomo / Xray / sing-box 分支。
5. <strong>核对节点协议字段与报错日志（先脱敏）</strong>：若解析报错，查看日志里指出的行号和字段名（例如 `unknown field` 或 `unsupported proxy type`），截图求助前务必打码域名、IP、UUID 与密码。
6. <strong>区分单节点故障与全局权限问题</strong>：若导入成功有 50 个节点，其中 48 个绿灯、2 个超时，那是节点波动而非兼容性失败；若 0 节点或全部报 `403`，则回到订阅权限与格式层面排查。

## 八、兼容数据库实体关系与后续升级路线（GEO 结构）

| 关系路径 | 当前库规模 | 说明与边界 |
|---|---|---|
| 品牌 → 套餐 → 订阅权限 | 34 品牌 / 231 原始套餐行 | 需防止把品牌宣传自动推广到全部套餐（如快狸 D 级） |
| 客户端 → 操作系统 → 架构 | 28 客户端 / 6 平台 | 跨平台软件（5端/4端/3端）与单端软件（iOS/Android/OpenWrt）分开登记 |
| 客户端 → 内核 → 协议 | Mihomo / Xray / sing-box × 6 类协议 | 协议支持度随内核版本迭代动态变化 |
| 品牌 × 客户端 → 证据等级 | 374 条关系记录 | 当前 A=0、B=0、C=10、D=5、E=22、F=55、G=282 |
| 兼容异常 → 诊断流程 | 7 篇分项排查指南 | 见 [故障排查中心](/diagnostics/)，不盲目把所有故障引流为重新购买 |

后续升级优先级按真实用户影响排序：第一优先核实 15 家商业展示品牌中 G 级与 E 级样本的官方订阅说明；第二优先补齐快狸一次性套餐价格表（<code>MISS-03</code>）；第三优先在取得真实测试环境与机器可读记录后，逐步建立可复现的 A 级实测样本，绝不提前虚标。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>compatibility 兼容性研究页和兼容性检查器工具有什么区别？</summary>
<div class="ct-faq-body">兼容性研究页负责系统解释七维兼容模型、374 条关系数据库的真实等级分布、订阅格式与内核差异及 5 个典型品牌案例；兼容性检查器工具则聚焦实时交互筛选，输入设备、客户端、品牌与周期即可即时查看判定。</div>
</details>

<details class="ct-faq-item">
<summary>374 条品牌×客户端兼容关系中，为什么 G 级待核实占了 75.4%？</summary>
<div class="ct-faq-body">因为 34 家品牌中大部分品牌的原始资料并未逐一列明支持哪些具体第三方客户端与版本。本站坚持“未知不画绿色对勾”的原则，将缺少明确依据的 282 条记录保留为 G 级待核实。</div>
</details>

<details class="ct-faq-item">
<summary>“品牌支持 Clash”是不是代表它旗下所有套餐都支持 Clash？</summary>
<div class="ct-faq-body">不是。最典型的反例是快狸：其原始资料明确将 Clash 与 Shadowrocket 支持限定在一次性订阅范围内，普通月付或年付档位不能据此认定支持。</div>
</details>

<details class="ct-faq-item">
<summary>为什么客户端字段明确提及 Clash 的只有 3 家品牌？</summary>
<div class="ct-faq-body">光速云（C）、快狸（D）与小明 Cloud（C）仅代表当前原始资料“客户端条件字段”的文本覆盖情况，绝不代表市场上或这 34 家中只有这 3 家实际支持 Clash。</div>
</details>

<details class="ct-faq-item">
<summary>订阅链接更新提示成功，但节点列表为 0，最常见原因是什么？</summary>
<div class="ct-faq-body">最常见的两类原因是：第一，返回格式错配（例如把 Base64 或 sing-box JSON 导入了仅读 Clash YAML 的端）；第二，客户端内核版本过旧，无法解析订阅中的 VLESS/REALITY/AnyTLS 等新协议字段。</div>
</details>

<details class="ct-faq-item">
<summary>在浏览器打开订阅链接看到乱码或 403，是不是代表订阅坏了？</summary>
<div class="ct-faq-body">不一定。许多订阅服务会根据客户端请求的 User-Agent（如 clash/mihomo 或 v2rayN）动态下发格式，对普通浏览器可能返回 Base64 编码文本或拦截响应。切勿为此把订阅链接贴进陌生在线转换站。</div>
</details>

<details class="ct-faq-item">
<summary>原版 Clash、Mihomo、Xray 和 sing-box 是什么关系？</summary>
<div class="ct-faq-body">它们是不同的底层代理内核（发动机），负责协议握手与路由转发；而 Clash Verge Rev、FlClash、v2rayN、v2rayNG 等是外层的图形界面客户端（外壳）。现代新协议主要依赖较新的 Mihomo、Xray 或 sing-box 内核。</div>
</details>

<details class="ct-faq-item">
<summary>Windows 上的 Clash YAML 配置能直接给 Android v2rayNG 用吗？</summary>
<div class="ct-faq-body">通常不能直接混用。v2rayNG 主要读取 Base64 URI 列表或单节点分享链接，而 Clash Verge Rev/FlClash 使用 Clash YAML 格式，跨生态迁移时须确认品牌提供对应格式的订阅入口。</div>
</details>

<details class="ct-faq-item">
<summary>SOGO云、隐形人、灵猫网络、闪跃、全球云还能用 OpenClash 吗？</summary>
<div class="ct-faq-body">按现有资料不能判定支持。这 5 家均被标为 F 级（明确专属客户端登录且不提供订阅链接），尤其是 SOGO云 虽宣传提及软路由但正文注明不提供订阅，无法按常规订阅方式导入 OpenClash。</div>
</details>

<details class="ct-faq-item">
<summary>无忧链接和 Firefly 的兼容状态为什么是 E 级？</summary>
<div class="ct-faq-body">因为它们的原始资料内部互相矛盾：无忧链接正文写专属客户端而旧汇总写第三方订阅；Firefly 正文写专属无订阅而其他宣传称不限客户端。在取得客服书面核实前，本站不会自动判定其兼容或完全不兼容。</div>
</details>

<details class="ct-faq-item">
<summary>找人帮忙排查订阅兼容性时，应该怎么保护账号安全？</summary>
<div class="ct-faq-body">绝对不要发送完整的订阅 URL、UUID、密码或未脱敏的配置文件。只需说明客户端名称与版本号、内核版本、报错提示行号及字段名即可；若订阅链接不慎泄露，应立即在品牌后台重置订阅令牌。</div>
</details>

<details class="ct-faq-item">
<summary>未来本站什么情况下才会把某条记录升级为 A 级（本站实测通过）？</summary>
<div class="ct-faq-body">只有在真实设备上完成对应操作系统、具体客户端版本、具体套餐的独立安装、导入、连接与回滚验证，并留存可核查的测试日期、环境与记录后，才会升级为 A 级；绝不会靠文字宣传或单次测速截图提前升级。</div>
</details>
