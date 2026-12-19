---
seoTitle: "Clash与代理客户端使用教程中心"
description: "从新手概念、订阅迁移、分流规则、DNS排查到TUN模式差异的实用中文教程。"
updatedAt: "2026-12-19"
breadcrumb: "使用教程"
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"购买机场服务后，为什么通常还需要自己安装客户端？","acceptedAnswer":{"@type":"Answer","text":"机场提供的是网络节点与订阅服务权益，而客户端（如 Clash Verge Rev、FlClash、Shadowrocket 等）负责在你本地设备上读取配置、执行分流规则并建立连接。两者属于不同实体。"}},{"@type":"Question","name":"新手第一次使用 Clash，应该先开系统代理还是先开 TUN 模式？","acceptedAnswer":{"@type":"Answer","text":"优先使用“系统代理”模式。它对操作系统改动最小、排错最简单，也能覆盖绝大多数浏览器办公场景。只有当特定应用或终端确实无法走系统代理时，再审慎尝试 TUN 模式。"}},{"@type":"Question","name":"Clash 里的规则列表是越长、行数越多越好吗？","acceptedAnswer":{"@type":"Answer","text":"不是。过于庞大的规则集不仅会拖慢加载速度、增加误分流排查难度，在内存受限的 iPhone（Jetsam 机制）和小闪存 OpenWrt 路由器上甚至会引发闪退或 OOM 重启。"}},{"@type":"Question","name":"为什么我手动改完订阅文件里的规则，过两天又被还原了？","acceptedAnswer":{"@type":"Answer","text":"因为订阅在刷新更新时会用服务端最新内容覆盖本地原文件。正确做法是使用客户端内置的 Merge / Override（合并/覆写）机制，把个人规则独立保存在覆写层。"}},{"@type":"Question","name":"机场代理规则里的 DIRECT、PROXY 和 REJECT 分别代表什么？","acceptedAnswer":{"@type":"Answer","text":"DIRECT 表示直连不走代理（用本地宽带）；PROXY（或自定义策略组）表示经由代理节点转发；REJECT 表示直接拦截拒绝该连接请求。"}},{"@type":"Question","name":"为什么规则里的 MATCH 兜底规则必须放在最下面？","acceptedAnswer":{"@type":"Answer","text":"因为规则按“自上而下、命中即停”执行。如果把宽泛的 MATCH 放前面，后面所有精准的域名直连或地区分流规则都永远不会被执行到。"}},{"@type":"Question","name":"机场代理、传统 VPN 和游戏加速器有什么本质区别？","acceptedAnswer":{"@type":"Answer","text":"机场+第三方客户端擅长精细的域名分流与多协议切换；传统 VPN 偏向厂商专属客户端的全局加密隧道；游戏加速器专门优化特定游戏服务器的 UDP 路由与丢包。它们不应混为一谈。"}},{"@type":"Question","name":"使用 ChatGPT/Claude 等 AI 工具时，为什么不推荐用“自动测速最低延迟”分组？","acceptedAnswer":{"@type":"Answer","text":"自动测速组会因为几十毫秒的波动频繁切换节点甚至跨国家/地区跳 IP，容易触发 AI 平台的异常登录与风控验证。更稳妥的做法是手动固定一个表现平稳、支持该地区的策略组。"}},{"@type":"Question","name":"公司内网 VPN 和 Clash 可以同时开启吗？","acceptedAnswer":{"@type":"Answer","text":"同时开启高概率发生路由表与 DNS 抢占冲突。如果确需访问公司内网，建议优先关闭代理软件的 TUN 模式，并在规则最上方把公司内网域名/IP 段明确设置为 DIRECT 直连。"}},{"@type":"Question","name":"新手应该怎么判断一个开源客户端是不是官方正版？","acceptedAnswer":{"@type":"Answer","text":"核对项目官方 GitHub 仓库组织名、Release 发布记录与开发者署名，下载后按需验证 SHA-256 哈希；切勿从不明网盘、微信群转发或非官方“高速下载站”获取二次打包文件。"}},{"@type":"Question","name":"更新客户端之前忘记备份旧配置文件了，遇到新版本报错怎么办？","acceptedAnswer":{"@type":"Answer","text":"不要立刻清空数据目录。先尝试只读查看报错日志里指出的行号或弃用字段名，把现存 profiles 目录拷贝出来备份，再根据官方版本变更说明做最小改动或回退至上一稳定版本。"}},{"@type":"Question","name":"什么是“本地覆写”，它会把我的自定义规则上传给机场吗？","acceptedAnswer":{"@type":"Answer","text":"不会。本地覆写（Merge / Override）只存在于你自己的客户端设备上，在拉取服务端配置后于本地内存中合并生效，既保护隐私又不受订阅更新影响。"}}]}
---
# 使用教程中心

- [新手入门：购买机场后为什么还需要客户端？](/guides/beginners/) — 机场提供网络服务权益，客户端负责本地配置与连接管理。
- [订阅更新与客户端迁移安全指南](/guides/subscription/) — 迁移前备份原配置，不把订阅 URL 粘贴至在线转换或公共工具。
- [分流规则基础概念与常见误区](/guides/rules/) — 理解直连、代理、拒绝三类动作与规则命中顺序。
- [DNS 异常与订阅异常如何区分](/guides/dns/) — 域名无法解析与节点连接超时在表现和排查路径上完全不同。
- [系统代理与 TUN 模式的基本差别](/guides/tun/) — 对比应用层代理环境变量与虚拟网卡流量接管的适用边界。

## 一、从零到精通：八阶段系统化学习路线图

网上关于代理客户端的教程往往碎片化严重，新手很容易东抄一段规则、西贴一条命令，最后既不知道每一步为什么生效，出故障时也无从下手。本教程中心按真实掌握顺序设计了<strong>八个渐进阶段</strong>，每一步都直接链接到本站已落地的深度专题与交互工具：

| 阶段 | 核心目标 | 必须搞懂的一个概念 | 推荐阅读 / 实操入口 |
|---|---|---|---|
| <strong>阶段 1：建立认知</strong> | 分清服务与软件 | 机场订阅 ≠ 客户端 ≠ 内核 ≠ VPN ≠ 游戏加速器 | [新手入门](/guides/beginners/) / [设备适配中心](/devices/) |
| <strong>阶段 2：选对工具</strong> | 按设备和预算选软件 | 官方来源、CPU 架构、独立商店授权与开源免费边界 | [客户端大全（28款）](/clients/) / [客户端选择向导](/tools/client-selector/) |
| <strong>阶段 3：核验权限</strong> | 确认套餐能导入 | 品牌级 C/D/E/F/G 等级与套餐级差异 | [兼容性检查器](/tools/compatibility-check/) / [品牌研究](/brands/) |
| <strong>阶段 4：安全导入</strong> | 保护令牌完成首连 | 订阅 URL 等于密码、严禁交由陌生在线转换站 | [订阅与迁移安全](/guides/subscription/) |
| <strong>阶段 5：代理模式</strong> | 用对连接接管层 | 系统代理 vs Service/TUN 虚拟网卡 vs 软路由旁路由 | [系统代理与 TUN 差别](/guides/tun/) |
| <strong>阶段 6：规则分流</strong> | 让流量各走其道 | `DOMAIN-SUFFIX` / `IP-CIDR` / `GEOIP` / `MATCH` 顺序 | [分流规则基础](/guides/rules/) |
| <strong>阶段 7：DNS 与切网</strong> | 杜绝污染与断连 | DoH / DoT、Fake-IP vs Redir-Host、IPv6 回退 | [DNS 异常与排查](/guides/dns/) / [故障诊断助手](/diagnostics/) |
| <strong>阶段 8：升级与运维</strong> | 长期稳定省心使用 | 先备份后升级、用本地覆写解耦订阅、监控流量倍率 | [购买前核对清单](/tools/prepurchase-checklist/) / [风险保障](/risk/) |

## 二、阶段一核心补课：代理服务、VPN 与游戏加速器分别解决什么？

很多新手购买前最大的问题是把所有“能改网络路径的工具”都叫 VPN 或梯子。用一张表彻底理清四类产品：

| 产品类型 | 核心设计目标 | 典型流量范围 | 常见配置形态 | 关键注意事项 |
|---|---|---|---|---|
| <strong>机场订阅 + 代理客户端</strong> | 按规则分流指定域名/应用至海外或特定地区出口 | 精细分流（国内外分离） | 客户端（Clash/Mihomo/SR 等）+ 订阅 URL | 订阅费与部分 iOS 软件费独立计算 |
| <strong>传统商业 VPN</strong> | 在全局设备与 VPN 服务器之间建立加密隧道 | 通常全局接管 | 厂商自有 App 账号登录 | 规则自定义弹性一般低于 Mihomo/SR |
| <strong>游戏加速器</strong> | 优化特定游戏服务器的 UDP 路由与丢包率 | 仅针对游戏进程 | 专属客户端按游戏加速 | 不负责通用网页代理或跨平台订阅导入 |
| <strong>内网组网/远程办公 VPN</strong> | 让异地员工安全访问公司局域网内网系统 | 仅企业网段或全局 | WireGuard / OpenVPN / 企业客户端 | <strong>不要与 Clash TUN 模式同时暴力抢默认路由</strong> |

## 三、分流规则入门：看得懂规则，才能真正掌控连接

即使你不打算手写上千行规则，看懂最核心的 <strong>5 条规则动作与匹配顺序</strong>也能让你排查效率翻倍：

1. <strong>规则按“自上而下、命中即停”执行</strong>：客户端拿到一条域名或 IP 请求后，从第 1 行往下逐条核对；一旦命中某一条，立刻按它的动作执行，不会再看后面的规则。因此<strong>精准域名规则一定要写在宽泛的 GEOIP 或 MATCH 规则之前</strong>。
2. <strong>三大常见动作</strong>：`DIRECT`（不走代理，直接用本地宽带连接）、`PROXY` 或策略组名（走指定代理节点或自动组）、`REJECT`（直接拒绝请求，常用于拦截特定广告或追踪域名）。
3. <strong>最常用的四种匹配类型</strong>：
   - `DOMAIN`：精确匹配完整域名；
   - `DOMAIN-SUFFIX`：匹配主域名及其全部子域名（最实用，维护成本低）；
   - `IP-CIDR`：按 IP 网段匹配（常用于把 `192.168.0.0/16` 等局域网流量强制直连）；
   - `MATCH`：兜底规则，必须放在列表最底部，承接前面所有未命中的流量。
4. <strong>规则集不是越大越好</strong>：很多新手喜欢订阅动辄十万行的巨型远程规则集。这在桌面电脑上或许感知不强，但在 <strong>iOS（NEPacketTunnelProvider 严格内存上限，容易触发 Jetsam 闪退）</strong>和 <strong>小闪存/小内存 OpenWrt 路由器（容易 OOM 重启）</strong>上，精简、维护清晰的小规则集反而更稳更快。
5. <strong>用“本地覆写（Override / Merge）”而非直接改订阅原文</strong>：因为每次刷新订阅都会覆盖原文件，把个人自定义规则（如公司内网直连、AI 工具固定某地区策略组）独立保存在覆写层，才是长期可维护的正确习惯。

## 四、DNS 与代理模式速通：搞懂 90% 的“怪问题”

在日常使用中，用户遇到“微信图片加载慢”“本地路由器管理页打不开”“浏览器正常但命令行 git clone 超时”，几乎都落在 DNS 与代理模式这两层：

- <strong>系统代理（System Proxy）</strong>：只修改操作系统提供的 HTTP/SOCKS 代理地址，<strong>侵入性最低、最不容易搞坏系统网络</strong>，适合绝大多数日常网页办公用户。缺点是部分命令行工具、桌面 App 或游戏不读取这个设置。
- <strong>TUN 虚拟网卡模式</strong>：创建一张虚拟网卡把几乎全部 TCP/UDP 流量纳入客户端接管，能覆盖不读系统代理的应用。缺点是需要管理员权限/系统扩展，且可能与企业 VPN、虚拟机桥接或游戏加速器冲突。
- <strong>Fake-IP vs Redir-Host</strong>：Fake-IP 通过给域名迅速返回保留段虚拟 IP 来减少 DNS 阻塞并提升分流效率，但关闭软件异常残留或访问某些局域网内网服务时可能引起误判；Redir-Host 更贴近传统真实 DNS 解析，排错直观但配置更讲究上游防污染。

## 五、四类人群的专属学习与配置路径

| 用户画像 | 推荐优先级顺序 | 应避开的弯路 |
|---|---|---|
| <strong>纯新手（第一次接触 Clash）</strong> | [设备适配](/devices/) → [兼容性检查](/tools/compatibility-check/) → 系统代理模式跑通 → [风险防护](/risk/) | 不要第一天就折腾软路由、TUN 脚本或巨型远程规则集 |
| <strong>职场办公与 AI 协作者</strong> | 核对双端组合 → 为 AI 域名绑定固定地区节点 → 开启稳定本地覆写 → 掌握日志脱敏 | 不要把 AI 账号放进频繁漂移国家/地区的“自动测速组” |
| <strong>开发者与 Linux / macOS 进阶</strong> | 掌握 `http_proxy`/`all_proxy`/`no_proxy` → 熟悉 Clash Verge Rev / v2rayN / sing-box → 核对 Docker/WSL2 冲突 | 不要盲目在终端跑来源不明的 `curl \| sh` 一键安装脚本 |
| <strong>家庭软路由管理员</strong> | 评估固件 fw3/fw4 与闪存内存 → 备份全量配置 → 电脑验证格式后再上 OpenClash/PassWall2/Nikki/HomeProxy | 不要直接把家用主路由拿来盲试未验证的插件升级 |

## 六、客户端版本升级与无损迁移标准动作（SOP）

每次客户端提示有新版本时，切忌在重要会议或赶稿前随手点升级。建议坚持 4 步 SOP：
1. <strong>先看官方 Release 变更日志</strong>：重点留意是否涉及内核大版本切换（如旧内核升级至新 Mihomo/sing-box）、配置字段弃用或系统最低版本调整。
2. <strong>本地完整备份旧配置与安装包</strong>：导出当前可用的 YAML/JSON 与覆写脚本，记住旧版本可用号段以便回滚。
3. <strong>先在一台非主力设备上验证</strong>：确认新版本导入正常、分流生效、无异常闪退或高 CPU 占用后，再推广到其他设备。
4. <strong>验证完再清理旧残余</strong>：避免卸载重装后旧的服务模式（Service Mode）或虚拟网卡驱动残留导致新版本端口冲突。


## 七、常用策略组设计模板（办公 / AI / 流媒体 / 通用四分组思路）

当你跨过了新手阶段，最能让日常体验发生质变的操作，是把原本混成一团的几十个节点整理成<strong>四个语义清晰的策略组</strong>（放在本地覆写 Merge 文件中，不随订阅更新丢失）：

| 策略组名称 | 建议模式 | 包含节点思路 | 适合绑定哪些规则 |
|---|---|---|---|
| <strong>日常节点（主力）</strong> | `select`（手动） | 亚太低延迟常用节点（香港 / 新加坡 / 日本 / 台湾） | 通用海外网页、资料检索、软件下载 |
| <strong>AI 固定组</strong> | `select`（手动锁定） | 仅放稳定且地区合规的非受限地区节点（如新加坡 / 日本 / 美国） | OpenAI / Claude / Gemini 相关域名 |
| <strong>影音下载组</strong> | `select` 或 `fallback` | 吞吐稳健且明确 `×1` 倍率节点 | YouTube / Netflix / Disney+ / 大文件镜像 |
| <strong>国内与内网</strong> | 固定 `DIRECT` | 直连（不经过任何代理节点） | 国内站点、网银、局域网 `192.168.0.0/16`、公司内网 |

<strong>为什么要特别把“AI 固定组”独立出来？</strong>因为网页浏览偶尔从香港跳到日本毫无感觉，但 AI 账号在 10 分钟内从香港跳到美国再跳回新加坡，极易被平台安全机制判定为“异常会话劫持”而弹出反复验证甚至限制访问。

## 八、新手最常踩的 10 个使用误区（早避开早省心）

1. <strong>以为装了客户端就自带节点</strong>：客户端是空壳播放器，必须导入合法订阅才有连接能力。
2. <strong>买完才看设备限制</strong>：例如 iPhone 端没提前了解商店收费授权，或软路由用户误选了 F 级无订阅品牌。
3. <strong>默认全开全局模式（Global）</strong>：导致国内视频、微信、网银全绕海外一圈，既慢又浪费流量。
4. <strong>同时运行两款代理软件或游戏加速器</strong>：互相抢系统代理/虚拟网卡导致本地断网。
5. <strong>在微信/浏览器里直接打开陌生转换链接</strong>：泄漏明文订阅令牌。
6. <strong>为了几毛钱去搜“免费共享节点”</strong>：隐私裸奔、极不稳定且充斥钓鱼风险。
7. <strong>从不备份 `profiles`</strong>：客户端一升级报错就手足无措。
8. <strong>把 `×2` 专线节点拿去挂机下载大文件</strong>：半天耗空一个月额度。
9. <strong>一遇断连就立刻删掉重装</strong>：破坏现场日志，丢失原本正常的配置。
10. <strong>忽略规则大小上限</strong>：在 iPhone 和小闪存软路由上硬塞十万行未维护规则集。

## 九、跨设备日常维护月度 Checklist（5 分钟保稳）

- <strong>每月第 1 天</strong>：登录后台看一眼剩余流量、重置周期和最近有无异常高峰消耗；
- <strong>客户端提示小版本更新时</strong>：花 30 秒扫一眼 Release 说明，无安全修复或新协议需求可不必追新；
- <strong>每季度</strong>：检查一次本地覆写规则是否有过期域名，清理早已停用的旧订阅 Profile，并在怀疑任何泄露风险时重置订阅令牌。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>购买机场服务后，为什么通常还需要自己安装客户端？</summary>
<div class="ct-faq-body">机场提供的是网络节点与订阅服务权益，而客户端（如 Clash Verge Rev、FlClash、Shadowrocket 等）负责在你本地设备上读取配置、执行分流规则并建立连接。两者属于不同实体。</div>
</details>

<details class="ct-faq-item">
<summary>新手第一次使用 Clash，应该先开系统代理还是先开 TUN 模式？</summary>
<div class="ct-faq-body">优先使用“系统代理”模式。它对操作系统改动最小、排错最简单，也能覆盖绝大多数浏览器办公场景。只有当特定应用或终端确实无法走系统代理时，再审慎尝试 TUN 模式。</div>
</details>

<details class="ct-faq-item">
<summary>Clash 里的规则列表是越长、行数越多越好吗？</summary>
<div class="ct-faq-body">不是。过于庞大的规则集不仅会拖慢加载速度、增加误分流排查难度，在内存受限的 iPhone（Jetsam 机制）和小闪存 OpenWrt 路由器上甚至会引发闪退或 OOM 重启。</div>
</details>

<details class="ct-faq-item">
<summary>为什么我手动改完订阅文件里的规则，过两天又被还原了？</summary>
<div class="ct-faq-body">因为订阅在刷新更新时会用服务端最新内容覆盖本地原文件。正确做法是使用客户端内置的 Merge / Override（合并/覆写）机制，把个人规则独立保存在覆写层。</div>
</details>

<details class="ct-faq-item">
<summary>机场代理规则里的 DIRECT、PROXY 和 REJECT 分别代表什么？</summary>
<div class="ct-faq-body">DIRECT 表示直连不走代理（用本地宽带）；PROXY（或自定义策略组）表示经由代理节点转发；REJECT 表示直接拦截拒绝该连接请求。</div>
</details>

<details class="ct-faq-item">
<summary>为什么规则里的 MATCH 兜底规则必须放在最下面？</summary>
<div class="ct-faq-body">因为规则按“自上而下、命中即停”执行。如果把宽泛的 MATCH 放前面，后面所有精准的域名直连或地区分流规则都永远不会被执行到。</div>
</details>

<details class="ct-faq-item">
<summary>机场代理、传统 VPN 和游戏加速器有什么本质区别？</summary>
<div class="ct-faq-body">机场+第三方客户端擅长精细的域名分流与多协议切换；传统 VPN 偏向厂商专属客户端的全局加密隧道；游戏加速器专门优化特定游戏服务器的 UDP 路由与丢包。它们不应混为一谈。</div>
</details>

<details class="ct-faq-item">
<summary>使用 ChatGPT/Claude 等 AI 工具时，为什么不推荐用“自动测速最低延迟”分组？</summary>
<div class="ct-faq-body">自动测速组会因为几十毫秒的波动频繁切换节点甚至跨国家/地区跳 IP，容易触发 AI 平台的异常登录与风控验证。更稳妥的做法是手动固定一个表现平稳、支持该地区的策略组。</div>
</details>

<details class="ct-faq-item">
<summary>公司内网 VPN 和 Clash 可以同时开启吗？</summary>
<div class="ct-faq-body">同时开启高概率发生路由表与 DNS 抢占冲突。如果确需访问公司内网，建议优先关闭代理软件的 TUN 模式，并在规则最上方把公司内网域名/IP 段明确设置为 DIRECT 直连。</div>
</details>

<details class="ct-faq-item">
<summary>新手应该怎么判断一个开源客户端是不是官方正版？</summary>
<div class="ct-faq-body">核对项目官方 GitHub 仓库组织名、Release 发布记录与开发者署名，下载后按需验证 SHA-256 哈希；切勿从不明网盘、微信群转发或非官方“高速下载站”获取二次打包文件。</div>
</details>

<details class="ct-faq-item">
<summary>更新客户端之前忘记备份旧配置文件了，遇到新版本报错怎么办？</summary>
<div class="ct-faq-body">不要立刻清空数据目录。先尝试只读查看报错日志里指出的行号或弃用字段名，把现存 profiles 目录拷贝出来备份，再根据官方版本变更说明做最小改动或回退至上一稳定版本。</div>
</details>

<details class="ct-faq-item">
<summary>什么是“本地覆写”，它会把我的自定义规则上传给机场吗？</summary>
<div class="ct-faq-body">不会。本地覆写（Merge / Override）只存在于你自己的客户端设备上，在拉取服务端配置后于本地内存中合并生效，既保护隐私又不受订阅更新影响。</div>
</details>
