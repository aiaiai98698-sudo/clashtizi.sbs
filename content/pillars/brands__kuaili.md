## 一、为什么快狸是全站最具代表性的“D 级受限套餐”样本（展示序 13）

快狸（`kuaili`）在指定商业展示序中排第 13 位，资料记载协议为 <strong>VLESS</strong>、优惠码候选为 <code>kl888</code> 与 <code>kuaili101</code>、留有 <strong>6 条原始价格表格记录</strong>与 <strong>1 张 `2026-08-11 19:52:22` 历史测速截图</strong>。

它之所以在本站被反复用作教学样本，是因为它集中体现了两个极易让消费者踩坑的真实规则（已登记 <strong>`CONF-03`</strong> 与 <strong>`MISS-03`</strong>）：
1. <strong>第三方订阅权限按套餐切分</strong>：原资料明确写出<strong>“自研客户端；Clash 与 Shadowrocket 仅限一次性订阅”</strong>。因此只要你买的是普通月付（15/22/35/95/180 元）或年付档，<strong>就不能据此认定支持 Clash 或 Shadowrocket</strong>！在我们的 [订阅兼容性检查器](/tools/compatibility-check/) 与 [套餐匹配器](/tools/plan-matcher/) 中，选择“快狸 + Clash + 月付”会被严格判定为 <strong>F 级（不能判定支持）</strong>；切到“一次性”才会显示 <strong>D 级（需进一步核实）</strong>。
2. <strong>原始文本含重复协议错误链接</strong>：快狸原始档案中存在一条 `https://https://...` 双协议头错误字符串。本站已拦截该错误链接禁止直接跳转，仅在后台审计记录保留原文供溯源。

## 二、六条原始套餐记录与缺失信息清单

| 套餐名称 | 标价 | 流量口径说明 | 能否默认当成支持 Clash | 核验提醒 |
|---|---:|---|---|---|
| 月付 50GB 档 | 15 元/月 | 每月 50GB | <strong>否（不能认定）</strong> | 原文将 Clash/SR 限定在一次性订阅 |
| 月付 100GB 档 | 22 元/月 | 每月 100GB | <strong>否（不能认定）</strong> | 若仅使用自研客户端可另行核实 |
| 月付 250GB 档 | 35 元/月 | 每月 250GB | <strong>否（不能认定）</strong> | 同上 |
| 月付 500GB 档 | 95 元/月 | 每月 500GB | <strong>否（不能认定）</strong> | 同上 |
| 月付 1TB 档 | 180 元/月 | 每月 1024GB 级 | <strong>否（不能认定）</strong> | 同上 |
| 年付 30GB 档 | 120 元/年 | <strong>重置周期未给（`unknown`）</strong> | <strong>否（不能认定）</strong> | 绝不能默认写成“每月 30GB” |
| <strong>一次性订阅档（缺失）</strong> | <strong>暂无价格表</strong> | <strong>缺失（`MISS-03`）</strong> | 资料提及支持 Clash/SR | 下单前必须核实实时价格与总额度 |

另外，关于两个优惠码候选：资料记载 <code>kl888</code> 八折、<code>kuaili101</code> 三年六折，但<strong>适用套餐与时效均需在结账页复核</strong>；尤其三年付敞口极大，未核清订阅权限与稳定度前不建议盲目使用三年折扣。

## 三、读懂快狸 `2026-08-11` VLESS 测速截图的口径边界

快狸的 `st-20260811-09` 测速图记录时间为 <strong>`2026-08-11 19:52:22 CST`</strong>，使用 `MiaoKo 4.3.3 (696) / 4.7.0 (A11-32)` 界面、<strong>珠海联通 9Gbps 后端</strong>、协议显示为 <strong>VLESS</strong>。必须注意：在同一天的 16 张图里，只有快狸和宇宙云使用了这套 9Gbps MiaoKo 界面，其余 14 家均使用 5Gbps MAI-TEST-BOT（Shadowsocks）。因此<strong>绝不能把快狸的速度数值直接和 5Gbps 组排成高低名次</strong>。

## 四、给想买快狸用户的理性决策树

- <strong>如果你硬性要求使用 Clash / Shadowrocket / OpenWrt 软路由</strong>：先联系快狸客服索要<strong>一次性订阅的最新价格表、总额度、过期时间与是否含节点倍率</strong>；如果对方无法明确给出或价格过高，建议直接转向资料更透明的 [光速云旗舰研究](/brands/guangsuyun/) 或在 [品牌横向比较](/tools/brand-compare/) 中查看其他明确提供第三方订阅的方案。
- <strong>如果你完全可以接受只用官方自研客户端</strong>：则可以从月付 50GB（15 元）或月付 100GB（22 元）小额档验证官方客户端在你全部操作系统上的体验与晚高峰稳定性。
