---
seoTitle: "Quantumult X、圈X、圈 X 客户端指南：支持平台、内核条件与订阅核对"
description: "了解Quantumult X的官方入口、规则、请求重写、脚本与DNS、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "Quantumult X、圈X、圈 X"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Quantumult X、圈X、圈 X","applicationCategory":"UtilitiesApplication","operatingSystem":"iOS/iPadOS（原资料）；其他Apple设备以商店为准","url":"https://clashtizi.sbs/clients/quantumult-x/","description":"Quantumult X是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究规则、请求重写、脚本与DNS，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录高级规则、重写、脚本功能。"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Quantumult X（圈 X）可以直接导入 Clash YAML 订阅链接吗？","acceptedAnswer":{"@type":"Answer","text":"通常不能直接混用。圈 X 使用自有的分块配置语法（[server_remote]/[filter_remote] 等），与 Clash YAML 完全不同，须确认机场提供对应格式入口。"}},{"@type":"Question","name":"新手第一次买 iPhone 代理客户端，应该选圈 X 还是小火箭？","acceptedAnswer":{"@type":"Answer","text":"如果你只希望快速导入订阅、简单分流上网，Shadowrocket（小火箭）上手更快；如果你本来就喜欢研究重写脚本、DNS 策略与精细化配置，Quantumult X 更契合。"}},{"@type":"Question","name":"网上传的圈 X “一键去广告重写脚本”安全吗？","acceptedAnswer":{"@type":"Answer","text":"存在较高隐私与安全风险。部分重写需要开启 HTTPS 解密（MitM）并信任根证书，陌生脚本一旦被篡改或包含恶意逻辑即可读取敏感通信，普通用户不建议盲装。"}},{"@type":"Question","name":"圈 X 的售价是多少？包含机场节点吗？","acceptedAnswer":{"@type":"Answer","text":"圈 X 是独立 App Store 付费软件，不包含任何机场节点服务。不同地区商店售价与上架条件会变动，本站不编造固定价格，请以你自有合法商店页面为准。"}},{"@type":"Question","name":"可以把私人订阅地址放进在线工具转成圈 X 格式吗？","acceptedAnswer":{"@type":"Answer","text":"强烈不建议。私人订阅 URL 等同明文账号密码，贴进陌生在线转换站容易导致流量被盗刷与账户泄露。"}},{"@type":"Question","name":"圈 X 用久了偶尔闪退断连，最先查什么？","acceptedAnswer":{"@type":"Answer","text":"优先排查是否挂载了过多/过大的远程规则集、重写脚本或图标资源，触发了 iOS Network Extension 的 Jetsam 内存上限。"}},{"@type":"Question","name":"圈 X 需要关闭 iPhone 的 iCloud 私密继传吗？","acceptedAnswer":{"@type":"Answer","text":"同时开启 iCloud Private Relay 与第三方代理扩展有时会造成 Safari 流量走向冲突或分流失效，排错时建议先留意两者是否冲突。"}},{"@type":"Question","name":"为什么不建议用共享 Apple ID 买圈 X？","acceptedAnswer":{"@type":"Answer","text":"共享账号存在被恶意锁定设备、同步泄露个人隐私以及无法正常升级应用等严重风险，务必使用自己掌控的合法账号。"}}]}]
---
# Quantumult X、圈X、圈 X 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>Quantumult X是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究规则、请求重写、脚本与DNS，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录高级规则、重写、脚本功能。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `quantumult-x` |
| 平台范围 | iOS/iPadOS（原资料）；其他Apple设备以商店为准 |
| 关联内核 | 需以官方发布说明为准 |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | 需核对官方文档 |
| 授权方式提示 | 应用商店付费/内购需按地区核对，与机场订阅分开计费 |
| 资料来源入口 | <a href="https://apps.apple.com/us/app/quantumult-x/id1443988620" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>App Store产品页已核对；原资料记录高级规则、重写、脚本功能。
- <strong>独立研究重点：</strong>规则、请求重写、脚本与DNS
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 Quantumult X、圈X、圈 X 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)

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

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>Quantumult X（圈 X）可以直接导入 Clash YAML 订阅链接吗？</summary>
<div class="ct-faq-body">通常不能直接混用。圈 X 使用自有的分块配置语法（[server_remote]/[filter_remote] 等），与 Clash YAML 完全不同，须确认机场提供对应格式入口。</div>
</details>

<details class="ct-faq-item">
<summary>新手第一次买 iPhone 代理客户端，应该选圈 X 还是小火箭？</summary>
<div class="ct-faq-body">如果你只希望快速导入订阅、简单分流上网，Shadowrocket（小火箭）上手更快；如果你本来就喜欢研究重写脚本、DNS 策略与精细化配置，Quantumult X 更契合。</div>
</details>

<details class="ct-faq-item">
<summary>网上传的圈 X “一键去广告重写脚本”安全吗？</summary>
<div class="ct-faq-body">存在较高隐私与安全风险。部分重写需要开启 HTTPS 解密（MitM）并信任根证书，陌生脚本一旦被篡改或包含恶意逻辑即可读取敏感通信，普通用户不建议盲装。</div>
</details>

<details class="ct-faq-item">
<summary>圈 X 的售价是多少？包含机场节点吗？</summary>
<div class="ct-faq-body">圈 X 是独立 App Store 付费软件，不包含任何机场节点服务。不同地区商店售价与上架条件会变动，本站不编造固定价格，请以你自有合法商店页面为准。</div>
</details>

<details class="ct-faq-item">
<summary>可以把私人订阅地址放进在线工具转成圈 X 格式吗？</summary>
<div class="ct-faq-body">强烈不建议。私人订阅 URL 等同明文账号密码，贴进陌生在线转换站容易导致流量被盗刷与账户泄露。</div>
</details>

<details class="ct-faq-item">
<summary>圈 X 用久了偶尔闪退断连，最先查什么？</summary>
<div class="ct-faq-body">优先排查是否挂载了过多/过大的远程规则集、重写脚本或图标资源，触发了 iOS Network Extension 的 Jetsam 内存上限。</div>
</details>

<details class="ct-faq-item">
<summary>圈 X 需要关闭 iPhone 的 iCloud 私密继传吗？</summary>
<div class="ct-faq-body">同时开启 iCloud Private Relay 与第三方代理扩展有时会造成 Safari 流量走向冲突或分流失效，排错时建议先留意两者是否冲突。</div>
</details>

<details class="ct-faq-item">
<summary>为什么不建议用共享 Apple ID 买圈 X？</summary>
<div class="ct-faq-body">共享账号存在被恶意锁定设备、同步泄露个人隐私以及无法正常升级应用等严重风险，务必使用自己掌控的合法账号。</div>
</details>
