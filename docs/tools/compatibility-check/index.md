---
seoTitle: "订阅兼容性检查器"
description: "按操作系统、客户端、机场品牌与套餐类型核对证据等级与未知项。"
updatedAt: "2026-12-19"
breadcrumb: "订阅兼容性检查器"
wide: true
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"为什么选“Windows + 快狸 + 月付”时检查器显示 F 级，换成“一次性”就变成 D 级？","acceptedAnswer":{"@type":"Answer","text":"因为快狸原始资料明确将 Clash 和 Shadowrocket 支持限定在一次性订阅范围内。因此普通月付/年付档不能认定支持（F 级）；选择一次性套餐也因当前缺少价格表而标记为 D 级（需进一步核实）。"}},{"@type":"Question","name":"为什么检查器里没有任何组合能得到 A 级（本站实测通过）？","acceptedAnswer":{"@type":"Answer","text":"因为当前本站尚未完成覆盖全部操作系统、客户端版本和具体套餐的独立安装实测。严禁把文字资料或单次测速截图冒充为 A 级实测通过。"}},{"@type":"Question","name":"检查器提示“平台不匹配”怎么办？","acceptedAnswer":{"@type":"Answer","text":"说明你选的客户端并未收录目标操作系统（例如把桌面端 Clash Verge Rev 选到了 iPhone 上）。只需在下拉框中更换为支持该平台的软件即可。"}},{"@type":"Question","name":"我能不能把我的订阅链接粘贴进来让检查器直接验一下？","acceptedAnswer":{"@type":"Answer","text":"不需要也不支持。为了保护你的账号安全，本检查器故意设计为纯本地规则校验，绝不收集任何个人订阅链接、Token 或日志文件。"}},{"@type":"Question","name":"品牌资料写了“支持 Clash”，检查器为什么还提示我核对内核版本？","acceptedAnswer":{"@type":"Answer","text":"因为老版 Clash 内核早已停更，不支持 VLESS REALITY、Hysteria 2 与 AnyTLS 等新字段；若实际订阅含新协议，必须搭配较新的 Mihomo / Xray / sing-box 内核才能导入。"}},{"@type":"Question","name":"如果我想在 OpenWrt 软路由上用 SOGO云，检查器会怎么判？","acceptedAnswer":{"@type":"Answer","text":"会判定为 F 级（明确不支持）。尽管 SOGO云 概述提及软路由，但其正文明确注明不提供订阅链接，无法按第三方订阅方式导入 OpenClash。"}},{"@type":"Question","name":"检查器里显示“资料存在冲突（E 级）”的品牌还能买吗？","acceptedAnswer":{"@type":"Answer","text":"只有在你通过官方客服获得了明确书面确认（例如确认所选套餐提供标准订阅链接且写清限制）后，才适合小额试错；否则建议优先选择条款清晰的品牌。"}},{"@type":"Question","name":"这个工具的数据更新频率是什么？","acceptedAnswer":{"@type":"Answer","text":"目前基准数据库日期为 2026-12-19，随资料库核验记录持续增量更新；实际购买前仍建议以品牌结账页与最新服务条款为准。"}},{"@type":"Question","name":"为什么选“光速云 + Stash”目前显示 G 级而不是 C 级？","acceptedAnswer":{"@type":"Answer","text":"因为光速云的原始客户端字段明确点名的是“自研客户端、Clash、Shadowrocket”，并未逐一点名 Stash。出于严谨原则，未点名软件仍保持 G 级待核实。"}},{"@type":"Question","name":"多台设备都要检查，有更快的方法吗？","acceptedAnswer":{"@type":"Answer","text":"可以先打开多设备组合适配规划页一次勾选全部设备找出跨平台候选软件，再回到本检查器核验目标品牌与套餐周期。"}}]}
---
# 订阅兼容性检查器

按操作系统、客户端、机场品牌与套餐类型核对证据等级与未知项。

<CompatibilityChecker />
## 如何使用本检查器

本页面聚焦实时交互判定：依次选择操作系统、目标客户端、机场品牌与套餐周期后，浏览器本地立即输出 A–G 等级与缺失条件清单。如需了解方法论与 34 家整体统计，请阅读 [订阅兼容性研究总览](/compatibility/)。

## 一、四步操作解读：如何读懂上方检查器给出的每一个等级

上方交互检查器会实时交叉比对两份底层数据：一是 `data/clients/clients.json` 中的<strong>平台支持记录</strong>，二是 `data/compatibility/matrix.json` 中的<strong>品牌×客户端条件关系</strong>。每次点击切换，结果区都会严格按以下优先级裁决：

1. <strong>先查“平台硬匹配”</strong>：如果你选了 `Windows + Stash` 或 `iPhone + Clash Verge Rev`，由于目标软件并未收录该平台记录，检查器会<strong>直接拦截判 F 级（平台不匹配）</strong>，根本不会继续放行品牌条款。
2. <strong>再查“特殊套餐限制”</strong>：目前最典型的特例是 <strong>快狸</strong>——如果你选了 Clash 系或 Shadowrocket，检查器会进一步查看第 4 项“打算购买的套餐类型”：选“月付/季付/年付”直接判 <strong>F 级（不能判定支持）</strong>；选“一次性/永久包”则判 <strong>D 级（指定条件，但当前缺一次性价格表，须核实细则）</strong>。
3. <strong>再查“品牌矩阵状态”</strong>：F 级专属客户端（隐形人/灵猫网络/SOGO云/闪跃/全球云）统一判 <strong>F 级</strong>；E 级冲突（无忧链接/Firefly）统一判 <strong>E 级</strong>；光速云与小明 Cloud 对应已点名客户端判 <strong>C 级</strong>；其余未明确记载的组合全部严格保留 <strong>G 级（待核实）</strong>。
4. <strong>同步输出“软件授权提醒”</strong>：在结果右下角自动区分“开源或免费核对”与“商店付费软件，与机场订阅分开计费”。

## 二、六个经典自测组合速查（一看就懂判别逻辑）

| 组合输入（设备 / 客户端 / 品牌 / 周期） | 预期输出等级 | 背后的真实依据 | 下一步正确操作 |
|---|---|---|---|
| Windows / Clash Verge Rev / 光速云 / 月付 | <strong>C · 资料明确提及</strong> | 平台匹配 + 品牌资料明确提及 Clash，但无 A 级全版本实测 | 核对实际套餐下发的协议（VLESS/SS/AnyTLS）与内核版本 |
| iPhone / Clash Verge Rev / 光速云 / 月付 | <strong>F · 平台不匹配</strong> | Clash Verge Rev 为桌面端软件，未收录 iOS 支持 | 改选 Shadowrocket / Stash / Clash Mi / Hiddify / Karing |
| Windows / Clash Verge Rev / 快狸 / 月付 | <strong>F · 明确不支持</strong> | 快狸原文限定 Clash/SR 仅限一次性订阅 | 切勿按月付档当成 Clash 订阅购买 |
| Windows / Clash Verge Rev / 快狸 / 一次性 | <strong>D · 指定条件/套餐</strong> | 原文提及一次性支持，但缺失一次性价格表（`MISS-03`） | 购买前向客服核实一次性价格、额度与重置规则 |
| Android / FlClash / 隐形人 / 任意 | <strong>F · 明确不支持</strong> | 隐形人明确仅用专属客户端且无订阅链接 | 如有硬性 Clash 需求，更换其他候选品牌 |
| macOS / Clash Mi / Firefly / 任意 | <strong>E · 资料存在冲突</strong> | 正文“专属无订阅”与其他宣传“不限客户端”矛盾 | 未拿到书面答复前暂停下单 |

## 三、当检查器给出 C / D / E / G 时，你该分别怎么做？

- <strong>遇到 C 级（资料明确提及）</strong>：说明值得进入下一步，但仍建议用最低门槛的月付或小额档先验证你的真实设备系统、客户端版本和运营商晚高峰表现。
- <strong>遇到 D 级（限定条件/套餐）</strong>：高度盯紧“你买的那一档”到底有没有订阅权限，尤其是缺失价格表的档位务必先问清书面条款。
- <strong>遇到 E 级（资料存在冲突）</strong>：宁可多花 3 分钟找客服核实，也不要带着侥幸心理直接预付年费；若客服含糊回避，直接换下一家。
- <strong>遇到 F 级（明确不支持或平台不匹配）</strong>：立即调整组合——如果是平台不匹配就换客户端；如果是品牌专属锁死且你坚持用第三方软件就换品牌。
- <strong>遇到 G 级（信息不足待核实）</strong>：先去品牌官网帮助中心查是否明确写了 Clash YAML / Shadowrocket / sing-box 支持，不要仅凭猜测下单。

如需系统理解背后的七维模型、格式转换陷阱与全部 374 条关系的统计全貌，请阅读 [订阅兼容性研究总览](/compatibility/)。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>为什么选“Windows + 快狸 + 月付”时检查器显示 F 级，换成“一次性”就变成 D 级？</summary>
<div class="ct-faq-body">因为快狸原始资料明确将 Clash 和 Shadowrocket 支持限定在一次性订阅范围内。因此普通月付/年付档不能认定支持（F 级）；选择一次性套餐也因当前缺少价格表而标记为 D 级（需进一步核实）。</div>
</details>

<details class="ct-faq-item">
<summary>为什么检查器里没有任何组合能得到 A 级（本站实测通过）？</summary>
<div class="ct-faq-body">因为当前本站尚未完成覆盖全部操作系统、客户端版本和具体套餐的独立安装实测。严禁把文字资料或单次测速截图冒充为 A 级实测通过。</div>
</details>

<details class="ct-faq-item">
<summary>检查器提示“平台不匹配”怎么办？</summary>
<div class="ct-faq-body">说明你选的客户端并未收录目标操作系统（例如把桌面端 Clash Verge Rev 选到了 iPhone 上）。只需在下拉框中更换为支持该平台的软件即可。</div>
</details>

<details class="ct-faq-item">
<summary>我能不能把我的订阅链接粘贴进来让检查器直接验一下？</summary>
<div class="ct-faq-body">不需要也不支持。为了保护你的账号安全，本检查器故意设计为纯本地规则校验，绝不收集任何个人订阅链接、Token 或日志文件。</div>
</details>

<details class="ct-faq-item">
<summary>品牌资料写了“支持 Clash”，检查器为什么还提示我核对内核版本？</summary>
<div class="ct-faq-body">因为老版 Clash 内核早已停更，不支持 VLESS REALITY、Hysteria 2 与 AnyTLS 等新字段；若实际订阅含新协议，必须搭配较新的 Mihomo / Xray / sing-box 内核才能导入。</div>
</details>

<details class="ct-faq-item">
<summary>如果我想在 OpenWrt 软路由上用 SOGO云，检查器会怎么判？</summary>
<div class="ct-faq-body">会判定为 F 级（明确不支持）。尽管 SOGO云 概述提及软路由，但其正文明确注明不提供订阅链接，无法按第三方订阅方式导入 OpenClash。</div>
</details>

<details class="ct-faq-item">
<summary>检查器里显示“资料存在冲突（E 级）”的品牌还能买吗？</summary>
<div class="ct-faq-body">只有在你通过官方客服获得了明确书面确认（例如确认所选套餐提供标准订阅链接且写清限制）后，才适合小额试错；否则建议优先选择条款清晰的品牌。</div>
</details>

<details class="ct-faq-item">
<summary>这个工具的数据更新频率是什么？</summary>
<div class="ct-faq-body">目前基准数据库日期为 2026-12-19，随资料库核验记录持续增量更新；实际购买前仍建议以品牌结账页与最新服务条款为准。</div>
</details>

<details class="ct-faq-item">
<summary>为什么选“光速云 + Stash”目前显示 G 级而不是 C 级？</summary>
<div class="ct-faq-body">因为光速云的原始客户端字段明确点名的是“自研客户端、Clash、Shadowrocket”，并未逐一点名 Stash。出于严谨原则，未点名软件仍保持 G 级待核实。</div>
</details>

<details class="ct-faq-item">
<summary>多台设备都要检查，有更快的方法吗？</summary>
<div class="ct-faq-body">可以先打开多设备组合适配规划页一次勾选全部设备找出跨平台候选软件，再回到本检查器核验目标品牌与套餐周期。</div>
</details>
