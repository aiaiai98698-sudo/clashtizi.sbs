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
