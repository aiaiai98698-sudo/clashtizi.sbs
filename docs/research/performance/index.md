---
seoTitle: "历史节点测速与解锁截图证据库（24张）"
description: "完整保留2026-08-11批次16张测速图、3张附加历史图及光速云2026-08-19测试解锁图，全部标注review-required。"
updatedAt: "2026-12-19"
breadcrumb: "测速证据库"
evidenceStatus: "review-required 历史快照"
wide: true
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"这 24 张测速与解锁截图能证明哪家机场是“最快”的吗？","acceptedAnswer":{"@type":"Answer","text":"不能。24 张图跨了 3 个批次、不同时段（从凌晨 00:21 到晚高峰 22:46）、不同后端带宽（5Gbps / 9Gbps / 2Gbps）以及不同线程数（32 / 6 / 1），没有控制变量，严禁用于跨品牌严格排名。"}},{"@type":"Question","name":"为什么快狸和宇宙云的测速图不能直接和另外 14 家对比？","acceptedAnswer":{"@type":"Answer","text":"因为在 2026-08-11 批次中，其余 14 家使用 MAI-TEST-BOT（珠海联通 5Gbps、Shadowsocks），而快狸与宇宙云使用 MiaoKo 界面（珠海联通 9Gbps、VLESS），测试工具、后端与协议完全不同。"}},{"@type":"Question","name":"可信云 2026-08-11 测速图有什么特别需要注意的地方？","acceptedAnswer":{"@type":"Answer","text":"该图底部未清晰显示完整公历日期，只看到时间 15:32:35 CST。本站按所属压缩包批次暂记为 2026-08-11，并标记 CONF-09 / review-required 提示发布前核对原始记录。"}},{"@type":"Question","name":"为什么测速截图里会出现 0B 或 1.60KB 的节点，本站不删除它们？","acceptedAnswer":{"@type":"Answer","text":"因为 0B（如 2026-08-11 光速云香港02）与 1.60KB（如 2026-08-19 光速云美国02）属于真实原始测试结果的一部分，绝不能为了美化品牌而裁切或静默删除。"}},{"@type":"Question","name":"UDP 类型显示 Unknown 是不是说明节点一定不能用语音或游戏？","acceptedAnswer":{"@type":"Answer","text":"不一定。Unknown 仅表示在当次测试环境与协议下未能探测出明确的 NAT 类型，不必然等于节点完全禁用 UDP。"}},{"@type":"Question","name":"为什么一次全节点多线程测速会消耗这么多流量？","acceptedAnswer":{"@type":"Answer","text":"以 2026-08-11 光速云 32 线程全节点压测图为例，图底明确记载单次压测消耗了 19.4GB 流量。对于月额度仅 69GB 或购买一次性总量包的用户，切忌频繁跑全量多线程测速。"}},{"@type":"Question","name":"批次 B 的 3 张图（微风网络、无忧链接）为什么不在 speedtest-manifest.json 里？","acceptedAnswer":{"@type":"Answer","text":"它们位于资料包文件夹内但未被原始 manifest JSON 收录。本站通过逐图核对可见时间（2026-07-18 / 2026-07-19）与协议（VLESS）后单独补录并透明标注来源。"}},{"@type":"Question","name":"从测速图能看出机场是不是真实 IEPL / IPLC 专线吗？","acceptedAnswer":{"@type":"Answer","text":"不能。测速图只能证明在当次条件下测得的 RTT 与吞吐数值，无法证明底层物理线路是否为真实 IEPL、IPLC、原生 IP 或住宅 IP。"}},{"@type":"Question","name":"光速云 2026-08-19 的解锁截图为什么也要标 review-required？","acceptedAnswer":{"@type":"Answer","text":"因为 5 张截图顶部的订阅域名均经过打码处理且无完整日历日期头（日期取自文件名时间戳），无法单独证明它们对应哪一档现售套餐，也不能保证未来平台风控不变。"}},{"@type":"Question","name":"流媒体测试图里写“仅 APP(HK)”和“送中(CN)”是什么意思？","acceptedAnswer":{"@type":"Answer","text":"“仅 APP(HK)”一般指该节点在测试时仅被检测到移动端 App 可用而非完整网页端；“送中(CN)”指出口 IP 被目标平台（常见于 YouTube）归类到了中国大陆区域。"}},{"@type":"Question","name":"普通家庭用户怎么自测才比看老截图更有参考价值？","acceptedAnswer":{"@type":"Answer","text":"建议固定同一台有线设备、同一本地宽带，分别在白天与晚高峰（21:00–22:00）对常用节点连测 3–5 次，将数值填入本站本地统计分析器查看中位数和波动范围。"}},{"@type":"Question","name":"为什么本站不直接对截图里的数字做 OCR 生成全站均速排行？","acceptedAnswer":{"@type":"Answer","text":"原始截图缺少机器可读 CSV/JSON 文件，且不同工具单位口径存在差异；未经人工复核对截图做 OCR 聚合容易制造虚假精确统计，违背本站数据治理原则。"}}]}
---
# 历史节点测速与解锁截图证据库（共 24 张）

> <strong>重要声明：</strong>全部截图均按 `measured` 历史快照证据管理，状态为 <strong>review-required</strong>。不同品牌测试时间、后端带宽与协议不同，<strong>不能</strong>用于跨品牌严格排名，也<strong>不能</strong>证明长期稳定性、线路真实性（IEPL/IPLC）或未来全部可用。图中 `0B` 与异常低速节点均原样保留。

<EvidenceGallery />

## 一、这 24 张历史截图到底记录了什么（三批次全清单）

上方图库完整展示了本站保留的 <strong>24 张原始测试截图（已无损转存为 WebP 并保留原图宽高比例）</strong>。阅读前必须先弄清它们来自三个不同批次、使用过不同测试工具和不同网络后端，<strong>绝不能混在一起排成“第一名到第十七名”的速度总榜</strong>：

| 批次编号 | 包含品牌与数量 | 测试日期与时段（CST） | 测试工具与后端条件 | 协议字段显示 | 关键审核提醒 |
|---|---|---|---|---|---|
| <strong>批次 A</strong>（`speedtest-manifest.json`） | 16 家（SOGO云、U1S1、二猫云、飞猫云、光年梯、光速云、极连云、可信云、快狸、灵猫网络、全球云、速界、唯兔云、星岛梦、一翻云、宇宙云） | `2026-08-11` 凌晨 `00:21` 至晚间 `22:46`（分散在不同时段） | 14 张为 `MAI-TEST-BOT 2.0.0-dev`（珠海联通 5Gbps / 32 线程 / Ping 5 次）；快狸与宇宙云 2 张为 `MiaoKo 4.3.3 (696) / 4.7.0 (A11-32)`（珠海联通 9Gbps / 32 线程） | 14 张 `Shadowsocks`；快狸与宇宙云为 `VLESS` | 全部 `review-required`；<strong>可信云</strong>底部缺完整公历日期（`CONF-09`）；<strong>宇宙云</strong>为历史档案 |
| <strong>批次 B</strong>（同目录附加文件） | 2 家 3 张（微风网络 1 张 + 无忧链接 2 张：测速+御三家流媒体解锁） | `2026-07-18 21:40–21:47`（无忧链接）；`2026-07-19 18:38`（微风网络） | `MiaoKo 4.3.3 (696) / 4.7.0 (A11-32)` 珠海联通 9Gbps / 32 线程 | 全部显示 `VLESS` | 位于资料包内但未写入 `speedtest-manifest.json`，已通过人工图像核对补录 |
| <strong>批次 C</strong>（光速云专项媒体包） | 1 家 5 张（光速云：3 张三网测速解锁 + 1 张单线程流媒体 + 1 张单线程订阅速度） | `2026-08-19 12:13–12:20`（取自文件名时间戳） | 长沙电信/广西移动/河北联通 `@2Gbps` 6 线程（3 张）；珠海联通 `9Gbps` 单线程（2 张） | 3 张 `Shadowsocks`；2 张 `VLESS` / `AnyTLS` | 全部 `review-required`；图内顶部订阅域名经打码处理且无完整日期头（`CONF-10`） |

## 二、逐张读懂批次 A（2026-08-11）16 张测速图的精确时间轴

为什么我们坚持把每张图的具体测试时刻写出来？因为互联网跨境链路的拥塞曲线在凌晨 01:00、下午 14:00 和晚高峰 22:00 截然不同！把凌晨测出的结果与晚高峰 22:46 测出的结果放在一张排行榜里对比，本身就是严重的统计错误：

| 时间段 | 测试时间（2026-08-11） | 品牌 | 协议显示 | 工具 / 后端 | 特殊标注 |
|---|---|---|---|---|---|
| 凌晨档 | `00:21:30` | 一翻云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 非晚高峰最拥堵点 |
| 凌晨档 | `01:48:13` | 星岛梦 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 凌晨低负载时段 |
| 早间档 | `08:52:30` | 飞猫云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 早间低负载时段 |
| 上午档 | `10:45:27` | 二猫云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 工作日上午 |
| 午后档 | `13:55:08` | 唯兔云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 午间时段 |
| 午后档 | `14:32:56` | 光速云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 图内含香港02 `0B` 原始记录 |
| 午后档 | `14:38:04` | 光年梯 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 午后时段 |
| 午后档 | `15:32:35` | 可信云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | <strong>图底缺完整公历日期，需复核</strong> |
| 午后档 | `15:39:36` | 速界 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 午后时段 |
| 午后档 | `15:50:43` | 全球云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 注意该品牌为 F 级专属客户端 |
| 傍晚档 | `18:45:40` | 灵猫网络 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 注意该品牌为 F 级专属客户端 |
| 傍晚档 | `18:57:59` | SOGO云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 注意该品牌正文注明不提供订阅 |
| 晚间档 | `19:52:22` | 快狸 | VLESS | MiaoKo / 珠海联通 9Gbps | <strong>不同测试后端，不可直比 5Gbps 组</strong> |
| 晚间档 | `21:04:24` | 宇宙云 | VLESS | MiaoKo / 珠海联通 9Gbps | <strong>历史档案 + 不同后端</strong> |
| 晚高峰 | `22:33:29` | U1S1 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 晚间高负载窗口 |
| 晚高峰 | `22:46:50` | 极连云 | Shadowsocks | MAI-TEST-BOT / 珠海联通 5Gbps | 晚间高负载窗口 |

## 三、专业读图手册：截图里的每一个指标到底代表什么？

很多新手看到测速图满屏的绿色、粉色、蓝色柱子就以为“越长越快、越绿越稳”，实际上每个字段都有严格的网络工程定义：

### 1. TLS RTT vs HTTPS 延迟（Ping）
- <strong>RTT / TLS RTT</strong>：衡量完成一次 TCP/TLS 数据交换的往返耗时，越低通常响应越灵敏。但它受物理光缆距离约束——香港到珠海通常在十几到几十毫秒，而美国跨太平洋通常高于 130ms。
- <strong>HTTP / HTTPS 延迟</strong>：在完整建立代理连接后请求目标网页的平均体感耗时，一般显著高于纯 RTT。如果某节点 RTT 只有 30ms 但 HTTPS 延迟高达 1000ms 以上，往往说明出口拥堵、握手重试或存在丢包。

### 2. 平均速度 vs 最高速度 vs 每秒速度曲线
- <strong>32 线程总带宽 vs 单线程速度</strong>：批次 A 和批次 B 大多跑在 <strong>32 线程</strong>并发下，专门用于压测节点峰值吞吐能力；而批次 C 的后两张光速云截图是 <strong>单线程</strong>测试。日常生活中网页加载、单文件下载、短视频起播更接近单线程或少线程体验，不能把 32 线程数字直接等同于你的真实下载体感。
- <strong>“平均”远比“最高”重要</strong>：最高速度可能只是前 0.5 秒的突发缓存；看“每秒速度”小柱状图时，<strong>平直饱满的阶梯</strong>通常优于<strong>前高后断的锯齿</strong>。
- <strong>MB、MB/s 与 Mbps 单位警示</strong>：部分测速机器人界面写 `XX.XX MB`，通常表示每秒兆字节（或工具特定显示口径），未经原始软件源码核实前，<strong>严禁擅自乘以 8 换算成 Mbps 后跨工具横比</strong>。

### 3. UDP / NAT 类型（`FullCone` / `RestrictedCone` / `Unknown`）
- <strong>FullCone（全锥形 NAT）</strong>：对语音通话、P2P 连接、部分游戏联机最友好。
- <strong>RestrictedCone / PortRestrictedCone（受限锥形）</strong>：对特定入站包有限制，部分联机场景可能变差。
- <strong>Unknown</strong>：在测试当时未成功探测出 NAT 类型（<strong>注意：`Unknown` 并不一定等于节点完全不支持 UDP</strong>，可能只是测速工具环境、协议参数或 STUN 探测节点未返回结果，在批次 A 多张 Shadowsocks 图里非常普遍）。

### 4. 为什么要原样保留 `0B` 与 `1.60KB` 的异常节点？
如果你在其他站点看到的测速图永远“全绿满分、没有一个 0B 节点”，那反而需要警惕——对方很可能手动勾选过滤掉了失败节点。在本站保留的真实截图里，你可以明确看到：
- `2026-08-11` 光速云截图里的 <strong>香港02 = 0B</strong>；
- `2026-08-19` 光速云单线程截图里的 <strong>美国02 = 1.60KB</strong>；
- 其他品牌截图里同样存在偶发 `0B`、高延迟与 `Unknown` 记录。
如实保留异常项有两个实用价值：第一，让你知道现实网络世界里个别节点维护或抖动是常态；第二，提醒你购买后要学会切换同地区备用节点，而不是一看到单节点红字就以为全部挂了。

## 四、这 24 张截图“绝对不能证明”的七件事

结合原始资料包 `README_16个机场测速实测资料_最新版.txt` 的强制规则，以下七类越界结论在本站被<strong>明令禁止</strong>：

1. <strong>不能证明长期稳定</strong>：单日单时刻快照无法预测下周、下月或节假日的拥塞与在线率。
2. <strong>不能排“最快/最强/第一名”榜单</strong>：工具版本、后端带宽（5Gbps / 9Gbps / 2Gbps）、线程数（32 / 6 / 1）与时间窗口均不统一。
3. <strong>不能由纯测速图推出 AI / 流媒体解锁</strong>：批次 A 16 张图没有包含任何流媒体或 AI 解锁测试列；即使批次 B/C 含有解锁列，平台风控与 IP 轮换也会随时让绿色格子变成红色失败。
4. <strong>不能证明线路是不是真 IEPL / IPLC / 原生 IP / 住宅 IP</strong>：测速截图只能看 RTT 与吞吐，线路物理属性必须有独立证据来源。
5. <strong>不能证明没有跑路、失联、限速或退款风险</strong>：比如宇宙云也留有一张看起来正常的 `2026-08-11` VLESS 测速图，但它当前在资料库里仍是“历史档案”。
6. <strong>不能证明你家宽带一定能跑出同样速度</strong>：测试机房大多是 2Gbps–9Gbps 骨干接入（珠海联通、长沙电信、广西移动、河北联通），远高于普通家庭 Wi-Fi 与手机蜂窝。
7. <strong>不能通过目测或 OCR 捏造虚假的精确聚合榜单</strong>：在没有拿到原始机器可读 CSV/JSON 文件前，本站拒绝人工抄表算“全站平均分”。

## 五、解读流媒体与 AI 解锁截图（光速云 & 无忧链接）

本站仅在 4 张图中包含解锁字段：无忧链接 `2026-07-18` 御三家解锁图（YouTube / Netflix / Disney+）以及光速云 `2026-08-19` 的 4 张解锁/综合图（含 Disney+ / Netflix / YouTube / OpenAI / Gemini / Bilibili / TikTok / DAZN / Abema / Bahamut / Steam 等字段）。

读这类图时请特别留意三个容易被忽略的细节：
- <strong>“解锁(HK)”不等于“解锁(US)”</strong>：例如某些香港节点能看 Netflix/Disney+(HK)，但在 OpenAI 列显示 <strong>“仅 APP(HK)”</strong>、在 Gemini 列显示 <strong>“失败”</strong>。
- <strong>“送中(CN)”含义</strong>：代表该节点出口 IP 被目标平台（常见于 YouTube）定位回中国大陆区域，导致地区规则与预期不符。
- <strong>截图不能覆盖所有套餐</strong>：特别是光速云 `2026-08-19` 的 5 张图顶部域名经打码处理（`*.*.dev` / `^.com`），在发布前仍需结合实际购买档位核验，不能默认 99 元轻量版与 680 元定制版表现完全一致。

## 六、如果你打算自己做可复现测速，这套方法才靠谱

与其苦苦追问别人的老截图准不准，不如购买小额月付后自己用一套科学方法测 3 天。具体可配合本站 [本地测试记录统计分析器](/tools/speedtest-analyzer/)（纯浏览器本地运行，不上传你的数据）：

1. <strong>固定控制变量</strong>：同一台有线连接设备、同一个宽带运营商、同一个客户端内核与测速目标（如 Cloudflare Speed Test / FAST.com，详见 [免费资源库](/resources/)）。
2. <strong>跨时段多次采样</strong>：至少覆盖 <strong>工作日白天 10:00</strong>、<strong>晚高峰 21:00–22:00</strong> 和 <strong>周末晚间</strong>，每个节点连测 3–5 次。
3. <strong>用中位数与波动范围代替单次峰值</strong>：去掉偶然抖动后看中位数，并记录 `最大值 - 最小值` 的离散度。
4. <strong>别忘记测速会消耗真实套餐流量</strong>：注意批次 A 里光速云那张 32 线程全节点压测单次就消耗了 <strong>19.4GB 流量</strong>！如果你的套餐只有 69GB/月或 247GB 一次性总量，千万不要没事反复跑全量多线程压测，把珍贵流量全烧在了测速上。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>这 24 张测速与解锁截图能证明哪家机场是“最快”的吗？</summary>
<div class="ct-faq-body">不能。24 张图跨了 3 个批次、不同时段（从凌晨 00:21 到晚高峰 22:46）、不同后端带宽（5Gbps / 9Gbps / 2Gbps）以及不同线程数（32 / 6 / 1），没有控制变量，严禁用于跨品牌严格排名。</div>
</details>

<details class="ct-faq-item">
<summary>为什么快狸和宇宙云的测速图不能直接和另外 14 家对比？</summary>
<div class="ct-faq-body">因为在 2026-08-11 批次中，其余 14 家使用 MAI-TEST-BOT（珠海联通 5Gbps、Shadowsocks），而快狸与宇宙云使用 MiaoKo 界面（珠海联通 9Gbps、VLESS），测试工具、后端与协议完全不同。</div>
</details>

<details class="ct-faq-item">
<summary>可信云 2026-08-11 测速图有什么特别需要注意的地方？</summary>
<div class="ct-faq-body">该图底部未清晰显示完整公历日期，只看到时间 15:32:35 CST。本站按所属压缩包批次暂记为 2026-08-11，并标记 CONF-09 / review-required 提示发布前核对原始记录。</div>
</details>

<details class="ct-faq-item">
<summary>为什么测速截图里会出现 0B 或 1.60KB 的节点，本站不删除它们？</summary>
<div class="ct-faq-body">因为 0B（如 2026-08-11 光速云香港02）与 1.60KB（如 2026-08-19 光速云美国02）属于真实原始测试结果的一部分，绝不能为了美化品牌而裁切或静默删除。</div>
</details>

<details class="ct-faq-item">
<summary>UDP 类型显示 Unknown 是不是说明节点一定不能用语音或游戏？</summary>
<div class="ct-faq-body">不一定。Unknown 仅表示在当次测试环境与协议下未能探测出明确的 NAT 类型，不必然等于节点完全禁用 UDP。</div>
</details>

<details class="ct-faq-item">
<summary>为什么一次全节点多线程测速会消耗这么多流量？</summary>
<div class="ct-faq-body">以 2026-08-11 光速云 32 线程全节点压测图为例，图底明确记载单次压测消耗了 19.4GB 流量。对于月额度仅 69GB 或购买一次性总量包的用户，切忌频繁跑全量多线程测速。</div>
</details>

<details class="ct-faq-item">
<summary>批次 B 的 3 张图（微风网络、无忧链接）为什么不在 speedtest-manifest.json 里？</summary>
<div class="ct-faq-body">它们位于资料包文件夹内但未被原始 manifest JSON 收录。本站通过逐图核对可见时间（2026-07-18 / 2026-07-19）与协议（VLESS）后单独补录并透明标注来源。</div>
</details>

<details class="ct-faq-item">
<summary>从测速图能看出机场是不是真实 IEPL / IPLC 专线吗？</summary>
<div class="ct-faq-body">不能。测速图只能证明在当次条件下测得的 RTT 与吞吐数值，无法证明底层物理线路是否为真实 IEPL、IPLC、原生 IP 或住宅 IP。</div>
</details>

<details class="ct-faq-item">
<summary>光速云 2026-08-19 的解锁截图为什么也要标 review-required？</summary>
<div class="ct-faq-body">因为 5 张截图顶部的订阅域名均经过打码处理且无完整日历日期头（日期取自文件名时间戳），无法单独证明它们对应哪一档现售套餐，也不能保证未来平台风控不变。</div>
</details>

<details class="ct-faq-item">
<summary>流媒体测试图里写“仅 APP(HK)”和“送中(CN)”是什么意思？</summary>
<div class="ct-faq-body">“仅 APP(HK)”一般指该节点在测试时仅被检测到移动端 App 可用而非完整网页端；“送中(CN)”指出口 IP 被目标平台（常见于 YouTube）归类到了中国大陆区域。</div>
</details>

<details class="ct-faq-item">
<summary>普通家庭用户怎么自测才比看老截图更有参考价值？</summary>
<div class="ct-faq-body">建议固定同一台有线设备、同一本地宽带，分别在白天与晚高峰（21:00–22:00）对常用节点连测 3–5 次，将数值填入本站本地统计分析器查看中位数和波动范围。</div>
</details>

<details class="ct-faq-item">
<summary>为什么本站不直接对截图里的数字做 OCR 生成全站均速排行？</summary>
<div class="ct-faq-body">原始截图缺少机器可读 CSV/JSON 文件，且不同工具单位口径存在差异；未经人工复核对截图做 OCR 聚合容易制造虚假精确统计，违背本站数据治理原则。</div>
</details>
