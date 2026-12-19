---
seoTitle: "Stash 客户端指南：支持平台、内核条件与订阅核对"
description: "了解Stash的官方入口、Clash风格规则、策略组与覆写、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "Stash"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Stash","applicationCategory":"UtilitiesApplication","operatingSystem":"iOS/iPadOS（原资料）；Apple TV等以商店为准","url":"https://clashtizi.sbs/clients/stash/","description":"Stash是面向iOS/iPadOS（原资料）；Apple TV等以商店为准的网络配置与连接管理软件档案。本文重点研究Clash风格规则、策略组与覆写，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Stash 和桌面端的 Clash Verge Rev 配置完全通用吗？","acceptedAnswer":{"@type":"Answer","text":"两者都使用 Clash YAML 风格与相似的策略组/规则概念，迁移成本很低；但 iOS 与桌面的系统权限、TUN/扩展内存限制及部分字段细节仍存在差异，不建议不加检查直接复制整份桌面大配置。"}},{"@type":"Question","name":"Stash 需要单独付费购买吗？多少钱？","acceptedAnswer":{"@type":"Answer","text":"Stash 是独立的 App Store 收费软件，与机场订阅分开计费。不同地区商店的价格、上架状态与内购政策存在差异，本站不编造固定价格，请以你自有合法地区 App Store 实时页面为准。"}},{"@type":"Question","name":"可以用网上买的共享 Apple ID 下载 Stash 吗？","acceptedAnswer":{"@type":"Answer","text":"绝对不建议。共享 Apple ID 可能导致 iPhone 被远程锁定勒索、个人隐私同步泄露以及后续无法正常更新软件。"}},{"@type":"Question","name":"为什么 Stash 在兼容性矩阵里和光速云的组合目前是 G 级？","acceptedAnswer":{"@type":"Answer","text":"因为光速云原始资料明确点名的是“自研客户端、Clash、Shadowrocket”，未逐一点名 Stash。出于严谨原则，未直接点名的软件在本库保留 G 级待核实。"}},{"@type":"Question","name":"为什么在 Stash 导入某些机场订阅会提示格式错误？","acceptedAnswer":{"@type":"Answer","text":"常见原因是拿错了 Base64/V2Ray 订阅或 sing-box JSON 链接。Stash 主要读取 Clash YAML 格式，导入前应确认机场后台提供的格式匹配。"}},{"@type":"Question","name":"使用 Stash 时必须开启 HTTPS 解密（MitM）吗？","acceptedAnswer":{"@type":"Answer","text":"完全不需要。普通的规则分流代理根本用不到 MitM 根证书；仅在极少数需要调试或特定脚本的场景下才涉及，普通用户应避免安装来路不明的证书。"}},{"@type":"Question","name":"Stash 在后台用着用着自己断开，常见原因是什么？","acceptedAnswer":{"@type":"Answer","text":"最常见是订阅/规则集过大触发了 iOS Network Extension 的 Jetsam 内存限制，或是蜂窝/Wi-Fi 切换及低电量模式导致。可精简远程规则集后再观察。"}},{"@type":"Question","name":"隐形人、SOGO云等专属客户端品牌能导入 Stash 吗？","acceptedAnswer":{"@type":"Answer","text":"按现有资料不能。隐形人、灵猫网络、SOGO云、闪跃、全球云 5 家均被标为 F 级（明确不提供第三方订阅链接）。"}}]}]
---
# Stash 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>Stash是面向iOS/iPadOS（原资料）；Apple TV等以商店为准的网络配置与连接管理软件档案。本文重点研究Clash风格规则、策略组与覆写，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `stash` |
| 平台范围 | iOS/iPadOS（原资料）；Apple TV等以商店为准 |
| 关联内核 | 需以官方发布说明为准 |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | 需核对官方文档 |
| 授权方式提示 | 应用商店付费/内购需按地区核对，与机场订阅分开计费 |
| 资料来源入口 | <a href="https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。
- <strong>独立研究重点：</strong>Clash风格规则、策略组与覆写
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 Stash 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)

## 一、Stash 在苹果生态里的精准定位（Clash YAML 规则体验）

Stash（`stash`）是面向 iOS / iPadOS（其他 Apple 设备如 Apple TV 等以商店实时说明为准）的<strong>Clash 风格规则代理客户端</strong>，产品页核对入口位于合法 App Store（`id1596063349`）。与 Shadowrocket、Quantumult X 或 Surge 5 相比，它最大的差异点在于<strong>原生拥抱 Clash YAML 语法、策略组（proxy-groups）与覆写（Override）体系</strong>。

对于桌面端已经在用 Clash Verge Rev、FlClash 或 Clash Mi 的用户来说，Stash 的学习曲线是所有苹果商店客户端里最平滑的之一：你几乎可以用同一套规则思维管理手机和电脑。同时必须重申两条费用边界：
- Stash 属于<strong>独立商店付费软件</strong>（`paid_store_check`），不同地区 App Store 上架状态、价格与内购规则各异，<strong>本站绝不编造固定商店售价</strong>；
- 软件授权费用与机场订阅费用<strong>完全分开计算</strong>，<strong>严禁购买或登录陌生共享 Apple ID</strong>。

## 二、Stash vs Shadowrocket vs Quantumult X vs Surge 5 横向选型

| 比较维度 | Stash | Shadowrocket（小火箭） | Quantumult X（圈 X） | Surge 5 |
|---|---|---|---|---|
| <strong>核心配置生态</strong> | Clash YAML + 覆写 | Base64 URI + 自有 `.conf` 模块 | 自有配置 + 重写/脚本 | 自有 `.conf` + 网络调试 |
| <strong>从桌面 Clash 迁移难度</strong> | <strong>最低</strong>（概念最接近） | 低（仅导入节点最快） | 中（重写语法需适应） | 中高（偏进阶网络工程） |
| <strong>规则/脚本深度</strong> | 策略组与覆写清晰 | 轻量模块丰富 | 强重写与脚本生态 | 极强调试与模块化规则 |
| <strong>购买前提</strong> | 自有合法商店账号独立付费 | 自有合法商店账号独立付费 | 自有合法商店账号独立付费 | 商店免费下载 + Pro 内购/授权（以商店为准） |

## 三、Stash 覆写与 iOS 内存（Jetsam）安全卫生

虽然 Clash 风格规则很强大，但 iOS 的 `NEPacketTunnelProvider` 网络扩展有严格的系统内存上限：
1. <strong>精简巨型规则集</strong>：不要盲目叠加动辄十万行的未维护远程 rule-provider，否则容易在后台刷视频或切 App 时被 iOS Jetsam 强制杀掉扩展断流。
2. <strong>用 Override 解耦个人规则</strong>：把本地直连、AI 固定地区组保存在 Stash 的覆写文件里，避免每次机场订阅刷新把你的个性化配置冲掉。
3. <strong>警惕第三方远程脚本与 MitM 根证书</strong>：仅在完全理解用途且来源可信的前提下开启 HTTPS 解密；普通用户只用来代理上网时<strong>完全不需要</strong>安装自定义根证书。

## 四、机场品牌兼容性核查（切勿默认“支持 Clash 就 100% 测过 Stash”）

根据项目 `data/compatibility/matrix.json`（34 家 × 11 款矩阵）：
- <strong>光速云</strong>在原始客户端字段明确点名的是“自研客户端、Clash、Shadowrocket”，并未逐一点名 Stash，因此 `光速云 × Stash` 目前严格标注为 <strong>G 级（待核实）</strong>（尽管 YAML 格式思路相近，仍建议先按实际订阅核对版本协议）。
- <strong>快狸</strong>（D 级）明确仅限一次性订阅支持 Clash/SR，普通月付不可默认支持。
- <strong>隐形人 / 灵猫网络 / SOGO云 / 闪跃 / 全球云</strong>（F 级）明确无订阅链接，无法导入 Stash。
- <strong>无忧链接 / Firefly</strong>（E 级）存在资料冲突，核清前暂停导入假设。

## 五、Stash 常见报错速查表

| 现象 | 最可能原因 | 优先处理动作 |
|---|---|---|
| 导入订阅提示 YAML 解析错误 | 把 Base64 URI 或 sing-box JSON 塞进了 YAML 导入位 | 核对机场后台“Clash / Stash 专用订阅入口” |
| 节点列表缺少 VLESS/AnyTLS | Stash 版本过旧或机场下发格式需更新 | 前往 App Store 检查版本更新与订阅协议 |
| 切换 Wi-Fi / 5G 后偶尔断流 | 移动网络旧连接未及时重建 | 断开再重开一次开关，排查低电量模式 |
| 扩展进程频繁自动断开 | 远程规则集/GeoIP 过大触发 Jetsam 内存上限 | 移除冗余大规则集，保留精简核心分流 |

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>Stash 和桌面端的 Clash Verge Rev 配置完全通用吗？</summary>
<div class="ct-faq-body">两者都使用 Clash YAML 风格与相似的策略组/规则概念，迁移成本很低；但 iOS 与桌面的系统权限、TUN/扩展内存限制及部分字段细节仍存在差异，不建议不加检查直接复制整份桌面大配置。</div>
</details>

<details class="ct-faq-item">
<summary>Stash 需要单独付费购买吗？多少钱？</summary>
<div class="ct-faq-body">Stash 是独立的 App Store 收费软件，与机场订阅分开计费。不同地区商店的价格、上架状态与内购政策存在差异，本站不编造固定价格，请以你自有合法地区 App Store 实时页面为准。</div>
</details>

<details class="ct-faq-item">
<summary>可以用网上买的共享 Apple ID 下载 Stash 吗？</summary>
<div class="ct-faq-body">绝对不建议。共享 Apple ID 可能导致 iPhone 被远程锁定勒索、个人隐私同步泄露以及后续无法正常更新软件。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 Stash 在兼容性矩阵里和光速云的组合目前是 G 级？</summary>
<div class="ct-faq-body">因为光速云原始资料明确点名的是“自研客户端、Clash、Shadowrocket”，未逐一点名 Stash。出于严谨原则，未直接点名的软件在本库保留 G 级待核实。</div>
</details>

<details class="ct-faq-item">
<summary>为什么在 Stash 导入某些机场订阅会提示格式错误？</summary>
<div class="ct-faq-body">常见原因是拿错了 Base64/V2Ray 订阅或 sing-box JSON 链接。Stash 主要读取 Clash YAML 格式，导入前应确认机场后台提供的格式匹配。</div>
</details>

<details class="ct-faq-item">
<summary>使用 Stash 时必须开启 HTTPS 解密（MitM）吗？</summary>
<div class="ct-faq-body">完全不需要。普通的规则分流代理根本用不到 MitM 根证书；仅在极少数需要调试或特定脚本的场景下才涉及，普通用户应避免安装来路不明的证书。</div>
</details>

<details class="ct-faq-item">
<summary>Stash 在后台用着用着自己断开，常见原因是什么？</summary>
<div class="ct-faq-body">最常见是订阅/规则集过大触发了 iOS Network Extension 的 Jetsam 内存限制，或是蜂窝/Wi-Fi 切换及低电量模式导致。可精简远程规则集后再观察。</div>
</details>

<details class="ct-faq-item">
<summary>隐形人、SOGO云等专属客户端品牌能导入 Stash 吗？</summary>
<div class="ct-faq-body">按现有资料不能。隐形人、灵猫网络、SOGO云、闪跃、全球云 5 家均被标为 F 级（明确不提供第三方订阅链接）。</div>
</details>
