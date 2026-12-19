---
seoTitle: "OpenWrt 软路由客户端适配（OpenClash/PassWall2/Nikki/HomeProxy）"
description: "梳理软路由插件与固件版本、firewall4、LuCI、闪存空间和配置回滚的关键检查项目。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "路由器 (OpenWrt)"
evidenceStatus: "基于客户端知识库 SRC-05，非全版本实测"
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"OpenWrt 路由器上装了代理插件，为什么不推荐老旧 16MB 闪存、128MB 内存的硬路由？","acceptedAnswer":{"@type":"Answer","text":"核心二进制（如 Mihomo、sing-box 或 Xray）、依赖库（如 dnsmasq-full、kmod 模块）以及定期更新的 GeoIP/GeoSite 规则集往往需要数十 MB 的静态存储空间（更新时还需保留新旧两份），并在运行时占用较多内存维护映射表与并发连接。16MB/128MB 级别的硬路由极易在安装阶段出现空间不足，或在多设备并发时触发 Linux OOM Killer 反复杀掉核心进程导致断网重启。"}},{"@type":"Question","name":"Nikki 对固件和内核有什么硬性要求，旧版 OpenWrt 能直接安装吗？","acceptedAnswer":{"@type":"Answer","text":"不能直接默认兼容。根据客户端知识库（SRC-05）摘录的 Nikki 官方 README 信息，Nikki 明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且防火墙为 firewall4（nftables）。如果你仍在使用 21.02 等旧版 firewall3（iptables）固件，应优先考虑适配对应固件版本的其他方案或先评估硬件是否适合升级。"}},{"@type":"Question","name":"HomeProxy 是所有 OpenWrt 路由器都能通用的吗？","acceptedAnswer":{"@type":"Answer","text":"不是。根据项目官方说明（SRC-05），HomeProxy 明确面向 ImmortalWrt 分支并聚焦 ARM64/AMD64 架构，关联 sing-box 核心。官方 OpenWrt 分支用户或老旧 MIPS 架构硬路由不能将其视为通用插件；此外若服务商只提供 Clash YAML 订阅，还需额外核对 sing-box 配置格式兼容性。"}},{"@type":"Question","name":"OpenClash、PassWall2、Nikki 和 HomeProxy 之间该怎么初选？","acceptedAnswer":{"@type":"Answer","text":"先看固件分支与订阅格式，再看软件偏好。手上有标准 Clash YAML 订阅且需丰富面板可评估 OpenClash（旧/现行固件均需核对依赖与 Mihomo 内核）；已运行 OpenWrt 24.10+ 且希望精简透明代理可对比 Nikki；运行 ImmortalWrt 的 ARM64/AMD64 软路由优先了解原生 sing-box 的 HomeProxy；需要多核心（Xray/sing-box）切换或按局域网设备做访问控制可关注 PassWall2。四者比较不代表性能排名。"}},{"@type":"Question","name":"家庭使用应该选“主路由透明代理”还是“旁路由（旁路网关）”？","acceptedAnswer":{"@type":"Answer","text":"多数家庭建议从旁路由模式起步。旁路由的故障爆炸半径极小，一旦代理异常只需把设备网关切回主路由即可恢复全屋上网，且更容易隔离不需要代理的设备。主路由虽然拓扑直观、少一次转发，但拨号、防火墙和代理耦合在同一台设备，配置失误或升级失败会让全家断网，同时在操作前必须做好离线配置备份。"}},{"@type":"Question","name":"旁路由配置后“能 ping 通但打不开网页”，最常见的原因是什么？","acceptedAnswer":{"@type":"Answer","text":"最常见的原因是局域网非对称路由（去程经旁路由、回程由主路由直返终端，导致连接状态不匹配被丢弃）、双 DHCP 服务抢答下发了错误网关、或者 IPv6 RA 广播让设备绕过了 IPv4 旁路由。排查时应核对旁路由出站转发是否按插件需要开启了动态伪装（MASQUERADE）、关闭重复 DHCP 并检查终端 DNS 与 IPv6 状态。"}},{"@type":"Question","name":"路由器里的 Fake-IP 模式和 Redir-Host 模式有什么核心区别？","acceptedAnswer":{"@type":"Answer","text":"Fake-IP 在收到域名查询时立即返回一个虚拟网段 IP（如 198.18.0.0/16）并在内存维护映射，解析快且域名分流准确，但可能影响内网域名、NAS、打印发现或部分校验真实 IP 的 App/游戏，需要配合 Fake-IP 过滤列表；Redir-Host 则向 DNS 查询真实 IP 后再做路由重定向，对真实 IP 敏感的应用兼容性更直观，但对 DNS 配置防污染和延迟控制要求更高。"}},{"@type":"Question","name":"为什么机场写着“支持软路由”或“不限设备”，还是可能无法导入 OpenClash？","acceptedAnswer":{"@type":"Answer","text":"“支持软路由”和“提供第三方通用订阅链接”不是同一件事。以资料库中的 SOGO云为例，其资料等级为 F 级：虽提及四大系统及主流软路由，但正文明确注明不提供订阅链接；另有快狸为 D 级（Clash 仅限一次性订阅，当前无对应价格表），隐形人、灵猫网络、闪跃、全球云均为 F 级无订阅链接。购买前必须核对实际套餐是否开放对应客户端格式的订阅。"}},{"@type":"Question","name":"本站资料里明确提及 Clash 的机场只有 3 家，是不是说明只有 3 家能用于路由器？","acceptedAnswer":{"@type":"Answer","text":"不是。资料库 34 家品牌中客户端字段明确提及 Clash 的有 3 家（光速云、快狸、小明 Cloud），但这仅代表当前资料字段的覆盖情况，不代表市场上仅这 3 家支持 Clash。其他多数品牌因缺少统一客户端清单而被标为待核实（G 级）或冲突待核实（E 级，如无忧链接、Firefly），购买前均需以服务商当前页面与条款核实为准。"}},{"@type":"Question","name":"路由器透明代理接入全家设备后，为什么流量比单用手机快很多？","acceptedAnswer":{"@type":"Answer","text":"主要源于四大“流量黑洞”：客厅电视 4K 流媒体、游戏主机与 PC 大型补丁自动更新（如未分流国内 CDN）、NAS 与网盘相册的后台跨洋同步，以及多台手机/电脑同时在夜间拉取系统大版本更新。若路由器未精细配置直连规则并排除大流量无须代理的设备，小额度套餐（如 60GB~168GB/月）很容易在几天内提前耗尽。"}},{"@type":"Question","name":"为什么路由器断电重启后，所有节点突然全部握手超时？","acceptedAnswer":{"@type":"Answer","text":"绝大多数路由器没有独立的 CMOS 电池，断电重启后系统时间会偏差数小时甚至回到出厂年份。对于依赖时间校验的协议（如 VMess）或需要验证 TLS 证书有效期的协议（如 Trojan、VLESS+TLS），时间不准确会导致全部节点握手失败。请确保 NTP 校时服务器走直连白名单，避免陷入“没联网同步时间就无法连节点”的死循环。"}},{"@type":"Question","name":"修改路由器防火墙或升级 OpenWrt 插件前，最基本的安全防失联动作是什么？","acceptedAnswer":{"@type":"Answer","text":"至少完成四步：第一，在 LuCI 导出完整系统配置备份 `.tar.gz` 并下载到本地电脑（不要只存路由器里）；第二，记录拨号参数、VLAN、主/旁路由 IP 与当前软件/内核版本；第三，确认剩余 `/overlay` 空间至少为待装包体积的两倍以上，且停用旧插件避免规则冲突；第四，备好直连网线与应急回退方案，且不要在跨分支/大版本升级时盲目强留旧配置或批量执行 `kmod-*` 全量升级。"}}]}
---
# OpenWrt 软路由客户端适配（OpenClash/PassWall2/Nikki/HomeProxy）

梳理软路由插件与固件版本、firewall4、LuCI、闪存空间和配置回滚的关键检查项目。

## 路由器 (OpenWrt) 资料收录客户端清单（共 4 款）

| 客户端 | 关联内核 | 授权提示 | 重点研究方向 |
|---|---|---|---|
| [OpenClash](/clients/openclash/) | Mihomo | 开源/免费核对 | 路由器规则代理与依赖核查 |
| [PassWall2、luci-app-passwall2](/clients/passwall2/) | Xray / sing-box | 开源/免费核对 | LuCI、多核心及访问控制 |
| [Nikki、luci-app-nikki](/clients/nikki/) | Mihomo | 开源/免费核对 | Mihomo透明代理与固件前置条件 |
| [HomeProxy](/clients/homeproxy/) | sing-box | 开源/免费核对 | sing-box路由代理、固件与架构 |

## 购买与安装前核对要点

- 确认固件发行分支（OpenWrt / ImmortalWrt）及防火墙（fw3 / fw4）
- 检查路由器 CPU 架构、可用闪存空间与内核模块依赖
- 操作前务必导出完整固件配置备份，避免断网无法恢复管理后台
- 家庭多设备共享出口时须关注套餐并发限制与后台流量消耗

## 下一步行动

- 前往 [订阅兼容性检查器](/tools/compatibility-check/) 核对你选定的机场与套餐权限
- 需要同时配置多端？使用 [多设备组合适配规划](/devices/multiple-devices/)
- 遇到导入失败或节点超时？打开 [交互式故障诊断](/diagnostics/)

## 一、先定边界：为什么路由器端不是“装上就能省心”的起点

在多设备代理架构中，把连接能力下沉到 OpenWrt 或 ImmortalWrt 路由器，往往被视作“一次配置、全家省心”的终极方案。但遵循“先看设备，再选订阅”的工程原则，路由器恰恰是最容易放大配置失误与套餐限制的节点。单台手机或笔记本断网，影响的只是当前屏幕；一台担任网关的路由器规则写错、闪存爆满或进程崩溃，可能让整套住宅或工作室的智能家居、电视、办公主机与 NAS 同时失去连通性。

在决定是否部署软路由之前，建议先对照下方决策路径确认自己是否真的需要网关级代理：

```text
家庭或办公需求盘点
├─ 仅 1~3 台个人设备（手机 + 电脑）使用？
│   └─ 优先在终端各自安装客户端（维护成本最低，排障半径最小）
├─ 存在无法安装代理软件的终端（智能电视、Apple TV、游戏主机、VR、IoT）？
│   ├─ 仅特定设备需要：先评估是否只需旁路由单机指定网关，或使用设备自身代理设置
│   └─ 多设备长期高频共享：进入 OpenWrt 固件与硬件容量评估
└─ 已有 x86/ARM64 软路由，且具备网线直连排障与导出备份能力？
    ├─ 准备的订阅是否明确提供第三方通用配置（非专属客户端锁死）？
    │   ├─ 否（如 F 级仅专属客户端无订阅链接）→ 不可假设能导入 OpenClash/PassWall2
    │   └─ 是或待核实 → 先在单台电脑验证协议与格式，再迁移至路由器端
    └─ 否 → 先补齐备用路由器或应急直连网线，再改动网关与防火墙
```

下表总结了不同家庭与小型办公场景下，使用路由器透明代理的收益与代价对比，属于编辑分析参考，不构成硬件或服务推荐排名：

| 使用场景 | 是否推荐上路由器 | 优先架构方向 | 核心收益 | 主要风险 |
| --- | --- | --- | --- | --- |
| 个人独居（手机 + 电脑） | 不优先推荐 | 各端独立客户端 | 零网关风险、按需开关、排障简单 | 多端需各自维护订阅与软件 |
| 客厅影音（智能电视/盒子/游戏主机） | 推荐评估 | 旁路由按需指定网关 | 无需在封闭系统折腾安装包 | 4K 流媒体与游戏更新极易耗光月度流量 |
| 多成员混合家庭（手机/平板/电脑/NAS） | 慎重评估 | 旁路由或分 VLAN 网关 | 局域网体验统一、可控访问控制 | 家人手机外出并发、国内 App 误分流报障 |
| 租房或无弱电箱维护条件 | 不推荐主路由 | 仅终端或便携旁路由 | 房东宽带与光猫零改动 | 单点故障会导致整屋断网且难以远程恢复 |
| 开发者/测试室多终端调试 | 推荐 | 独立测试网段软路由 | 统一出口、便于抓包与策略测试 | 必须做好规则隔离，防止影响生产内网 |

核心结论很明确：路由器适合解决“无客户端设备接入”和“局域网统一分流”，而不是用来逃避“先看清楚订阅条款与终端兼容性”。

## 二、固件分支与底层机制：OpenWrt、ImmortalWrt、包管理器与 firewall3/firewall4

很多新手在下载 `.ipk` 或 `.apk` 插件包时直接报错 `incompatible architecture` 或 `satisfy_dependencies_for`，根源往往不是插件坏了，而是忽略了 OpenWrt 生态内的三个底层差异：<strong>发行分支</strong>、<strong>包管理器世代</strong>与<strong>防火墙后端</strong>。

### 1. 官方 OpenWrt 与 ImmortalWrt 分支差异

根据客户端知识库（SRC-05）的记录，路由器端插件并非“所有叫 OpenWrt 的系统都能通吃”。最典型的例子是 <strong>HomeProxy</strong> 的官方项目说明明确将其定位为 <strong>ImmortalWrt</strong> 环境，且明确指向 ARM64/AMD64 架构，不能笼统地写成适配全部 OpenWrt 设备。两个主流分支在工程上的核心差异如下：

| 对比维度 | 官方 OpenWrt | ImmortalWrt（社区衍生分支） | 选型核对重点 |
| --- | --- | --- | --- |
| 软件源生态 | 遵循上游开源审核与标准包目录 | 针对中文网络环境与常见代理/硬件驱动内置或预配置更多软件源与补丁 | 确认当前刷入固件的精确分支与发行版本号 |
| 内置代理集成度 | 默认不包含代理插件，需自行解决内核模块与依赖 | 部分发行镜像或源中直接提供 HomeProxy、PassWall 系或中文 LuCI 组件 | 不要混用不同分支的第三方预编译包，防止 libc/内核签名不匹配 |
| 内核版本与模块 | 与具体小版本（如 22.03 / 23.05 / 24.10）强绑定 | 通常跟随特定 OpenWrt 基线维护，但补丁集与 kmod hash 可能不同 | `kmod-*` 内核模块必须与当前固件内核版本及构建签名完全一致 |
| 文档与故障参考 | 官方文档完备、生命周期清晰 | 社区中文资料丰富，但需警惕过期教程把旧分支命令套用到新版本 | 下载前先在 SSH 执行 `cat /etc/openwrt_release` 核对身份 |

在实际运维中，切忌把“为 ImmortalWrt 某个定制固件编译的插件包”强行用 `--force-depends` 装进官方 OpenWrt 发行版，反之亦然。哪怕短时间界面能打开，涉及内核态网络钩子（如 `tproxy`、`tun`、`nft`）时仍可能直接报错或引发内核异常。

### 2. opkg 与 apk 包管理器的演进影响

长期以来，OpenWrt 用户习惯使用 `opkg update && opkg install ...` 来安装 `.ipk` 软件包。但随着上游 OpenWrt 进入较新世代（24.10 分支已逐步引入并向后续主线过渡到基于 Alpine 的 `apk` 包管理器架构，具体取决于你刷入的正式版或快照版镜像），软件包扩展名、索引更新命令与依赖声明方式正在发生分化。

当你准备参考某篇网络教程复制命令前，先核对以下三点：

- <strong>识别当前系统的包管理器</strong>：登录终端后通过 `which apk opkg` 判断系统实际使用哪一套工具。混抄教程命令是“命令找不到”或“索引解析失败”的首要原因。
- <strong>对应扩展名不可混装</strong>：使用 `opkg` 的固件只认 `.ipk`；切换为 `apk` 的固件需要对应源提供的 `.apk` 包，且两者在插件预安装脚本、依赖卸载行为上存在差异。
- <strong>不要盲目执行全量升级</strong>：无论 `opkg` 还是 `apk`，在路由器上批量执行全系统包升级（尤其是升级基础库与 `dnsmasq`、`firewall4`、`netifd` 或 `kmod-*`）都有极高概率破坏与固件内核的耦合关系，官方 OpenWrt 社区通常建议通过刷入新版本固件而非批量原地升级包来完成大版本更新。

### 3. firewall3（iptables）与 firewall4（nftables）分水岭

从 OpenWrt 22.03 起，默认防火墙后端由基于 `iptables` 的 <strong>firewall3（fw3）</strong> 切换为基于 `nftables` 的 <strong>firewall4（fw4）</strong>。这不是简单的命令行换皮，而是透明代理规则写法、流量标记（fwmark）、DNS 劫持链路和依赖包的彻底重构。

| 维度 | firewall3（iptables 体系） | firewall4（nftables 体系） | 透明代理影响 |
| --- | --- | --- | --- |
| 底层内核接口 | Netfilter iptables / ip6tables / ipset | Netfilter nftables 原生集合（set）与链（chain） | 规则语法与分流集合维护机制完全不同 |
| 常见 OpenWrt 基线 | 21.02 及更早版本 | 22.03、23.05、24.10 及后续版本 | <strong>Nikki</strong> 官方 README 明确要求 OpenWrt ≥24.10、Linux 内核 ≥5.13 与 firewall4 |
| 关键内核模块差异 | `iptables-mod-tproxy`、`ipset`、`kmod-ipt-nat` 等 | `kmod-nft-tproxy`、`kmod-nft-socket`、`nftables` 等 | 装错模块会导致透明代理开关点亮但流量根本没有被接管 |
| 与 `dnsmasq-full` 配合 | 常依赖 `ipset` 动态写入域名 IP | 常依赖 `nftset`（需要支持 nftset 的 `dnsmasq-full`） | 预装精简版 `dnsmasq` 往往缺少完整特性，需先卸载再换装且谨防断网 |

在同一个路由器上同时安装并启用两款透明代理插件（例如一边开着 OpenClash 一边又测试 PassWall2），两套插件向 `fw4` 或 `fw3` 注入的链优先级、端口重定向和 DNS 转发会相互抢夺，结果往往是回环死锁、CPU 满载或 DNS 彻底失效。测试新插件前，务必先停用旧插件并清理其残余防火墙规则。

## 三、硬件选型与容量红线：CPU 架构、Flash 闪存与 RAM 为什么决定成败

许多家庭试图把几年前留下的家用百元硬路由刷上 OpenWrt，再强行塞入代理客户端，结果出现“刚点启动就失联”“上传配置时提示空间不足”或“跑十分钟自动重启”。这并非软件本身劣质，而是代理核心与规则数据库对资源消耗的客观规律使然。

### 1. 为什么小型消费级硬路由极易发生 OOM 与爆盘

一台能长期稳定运行透明代理的路由器，需要同时承担以下几类静态存储（Flash / `/overlay`）和动态内存（RAM）开销。下表给出的数值区间属于常见开源客户端与公开规则集的<strong>编辑估算量级（非特定机器实测基准）</strong>，实际体积会随版本与订阅规则规模显著变化：

| 资源项 | 典型占用维度 | 常见小硬路由的翻车方式 |
| --- | --- | --- |
| 基础系统与 LuCI | OpenWrt 基线固件 + 语言包 + 网络工具 | 8MB/16MB Flash 设备刷完系统后可用 `/overlay` 往往仅剩数 MB，根本装不下任何大型核心 |
| 代理核心二进制 | Mihomo、sing-box 或 Xray 可执行文件 | 单核心体积往往可达十数 MB 至数十 MB；若客户端同时依赖多核心（如同时装 Xray + sing-box）翻倍膨胀 |
| 依赖运行库 | `dnsmasq-full`、curl、ca-bundle、kmod 模块、Ruby/Lua/ucode 运行时 | 依赖链条拉满后易出现下载到一半提示 `No space left on device`，导致软件包状态损坏 |
| GeoIP / GeoSite / 规则集 | `geoip.dat`、`geosite.dat`、`GeoIP.mmdb`、SRS/MRS 规则集合 | 定期更新时需同时保留“旧文件 + 临时下载文件”，瞬时空间要求接近两倍；内存加载解析同样吃紧 |
| 运行时 RAM 与连接跟踪 | 内核并发 TCP/UDP 会话、Fake-IP 映射表、DNS 缓存、测速/日志缓冲 | 128MB/256MB RAM 设备在家庭多设备并发（尤其 P2P、视频预加载、批量下载）时极易触发 Linux OOM Killer，直接杀掉代理核心或导致整机重启 |

需要特别留意的是：<strong>CPU 架构不仅决定“能不能装”，还决定“能不能解开高强度加密吞吐”</strong>。代理协议（如 VLESS+TLS/REALITY、Trojan、Shadowsocks AEAD、Hysteria 2 等）涉及大量加解密计算与用户态/内核态数据包拷贝。没有硬件加解密扩展或单核主频极低的老旧 MIPS 路由器，即使勉强启动核心，吞吐也可能远低于宽带上限，并在跑流量时因 CPU 100% 导致正常网页和游戏延迟飙升。

### 2. 常见硬件架构与保守规划参考表

以下容量与适用范围是基于常见部署失败案例整理的<strong>规划参考口径</strong>（不构成硬件购买推荐，也不等同于任何单一品牌实测性能）：

| 设备级别与典型架构 | 典型 Flash / RAM 特征 | 适合的路由器角色 | 透明代理风险评估 |
| --- | --- | --- | --- |
| 老旧入门硬路由（如 `mipsel_24kc`、`mips_24kc`） | 8MB~16MB Flash / 64MB~128MB RAM | 仅作无线 AP、有线交换或纯基础路由 | <strong>高风险</strong>：极易爆盘与 OOM，不建议运行大型规则集与多核心插件 |
| 中阶家用 ARM 硬路由（如 `arm_cortex-a7` / `aarch64_cortex-a53`） | 128MB+ Flash / 256MB~512MB RAM | 轻量单核心代理（精简规则、少量设备）或 AP | <strong>中风险</strong>：若开启大量远程规则集、Fake-IP 高并发与日志调试仍需严格控制内存上限；需核对是否为特定核心预留足够空间 |
| 主流高配 ARM64 路由器/开发板（`aarch64_generic` 等） | eMMC/大闪存（GB 级） / 1GB+ RAM | 主路由或旁路由，兼容 OpenClash、PassWall2、Nikki、HomeProxy | <strong>低风险</strong>：注意确认具体插件官方构建是否覆盖对应子架构（例如 HomeProxy 明确聚焦 ARM64/AMD64） |
| x86_64 软路由/小主机（`x86_64` / `amd64`） | SSD/eMMC（数十 GB 级） / 4GB+ RAM | 家庭多端网关、多网段隔离、Docker 与重度规则集 | <strong>极低容量风险</strong>：瓶颈转为网络拓扑设计、散热、功耗、驱动兼容性及机场套餐流量/并发条款 |

在正式安装前，建议先在 SSH 执行以下几条只读检查命令，把硬件底细记录下来：

```bash
cat /etc/openwrt_release     # 确认发行分支、版本号与 TARGET 架构
uname -r                     # 确认 Linux 内核版本（如 Nikki 要求 ≥5.13）
df -h /overlay /tmp          # 确认持久闪存剩余空间与内存临时盘大小
free -m                      # 确认总内存与当前可用内存
which nft iptables fw4 fw3   # 确认当前防火墙体系
```

若 `/overlay` 剩余空间连几十 MB 都不到，或者可用 RAM 已经低于百兆级别，更理性的决定是让这台路由器专注做好拨号和 Wi-Fi，把代理任务交给客户端或另配专门的旁路设备。

## 四、四大路由器客户端深度横评：OpenClash、PassWall2、Nikki 与 HomeProxy

本站 `data/clients/clients.json`（SRC-05）共收录了 4 款面向 OpenWrt / ImmortalWrt 生态的路由器客户端档案。需要首先声明：以下所有核心类型、前置要求与平台范围均严格依据各项目官方仓库文档与档案记录整理，<strong>不代表对各插件吞吐或稳定性的跨产品性能排名</strong>。

| 客户端 | 关联核心 | 官方仓库入口 | 资料记录的系统/固件前提 | 重点定位 | 主要踩坑点 |
| --- | --- | --- | --- | --- | --- |
| [OpenClash](/clients/openclash/) | Mihomo（原 Clash 演进系） | <a href="https://github.com/vernesong/OpenClash" rel="noopener noreferrer" target="_blank">vernesong/OpenClash</a> | OpenWrt | 规则代理、Clash YAML 配置兼容与透明代理 | 依赖项较多（内核、规则库、运行环境）；需核对新协议是否要求新版 Mihomo 内核 |
| [PassWall2](/clients/passwall2/) | Xray、sing-box | <a href="https://github.com/Openwrt-Passwall/openwrt-passwall2" rel="noopener noreferrer" target="_blank">Openwrt-Passwall/openwrt-passwall2</a> | OpenWrt | LuCI 图形管理、多核心切换与访问控制 | 多核心并存会增大闪存需求；需区分节点协议与对应核心版本，勿与 PassWall 1 代概念混用 |
| [Nikki](/clients/nikki/) | Mihomo | <a href="https://github.com/nikkinikki-org/OpenWrt-nikki" rel="noopener noreferrer" target="_blank">nikkinikki-org/OpenWrt-nikki</a> | <strong>OpenWrt ≥24.10、Linux 内核 ≥5.13、firewall4</strong> | 现代 fw4 架构下的轻量 Mihomo 透明代理 | 低版本 OpenWrt 或 fw3 固件无法直接满足前置条件，强装易失败 |
| [HomeProxy](/clients/homeproxy/) | sing-box | <a href="https://github.com/immortalwrt/homeproxy" rel="noopener noreferrer" target="_blank">immortalwrt/homeproxy</a> | <strong>定位 ImmortalWrt，明确 ARM64/AMD64</strong> | 原生 sing-box 路由代理与简洁 LuCI 集成 | 不能视为适配全部官方 OpenWrt 或老旧 MIPS 路由器；需注意 sing-box 配置格式差异 |

### 1. OpenClash：生态最成熟、依赖核查最细致的 Clash 系方案

OpenClash 是资料中面向 OpenWrt 的 Clash/Mihomo 规则代理客户端，适合已经熟悉 Clash YAML 配置逻辑、策略组和规则集生态的用户。它的优势在于对机场常见的 Clash 订阅模板兼容性覆盖面广，面板可视化项极其丰富；但它的代价也恰恰在于<strong>配置维度多、依赖链长</strong>。

选型前要重点核对三件事：第一，确认安装的是最新版支持 <strong>Mihomo</strong> 内核的分支（根据 `data/protocols/protocols.json`，诸如 VLESS+REALITY/Vision、Hysteria 2、AnyTLS 等协议高度依赖新版内核，旧版 Clash 内核无法解析或节点直接缺失）；第二，核查路由器的闪存是否同时容得下核心二进制、控制面板静态文件与 Geo 数据文件；第三，警惕面板里过多“实验性开关”叠加开启导致的 DNS 环路或规则冲突。

### 2. PassWall2：多核心与精细访问控制取向

PassWall2（`luci-app-passwall2`）在 `data/clients/clients.json` 中记录支持 <strong>Xray</strong> 与 <strong>sing-box</strong> 等核心及 `sing-box` 相关配置格式，强调 LuCI 界面下的节点管理与<strong>访问控制（ACL）</strong>。相比纯粹围绕 Clash YAML 运转的插件，它的典型场景是“用户手上既有单条节点链接，也有多类协议来源，或希望按局域网设备 IP/MAC 精细控制谁走代理、谁直连、走哪组节点”。

使用 PassWall2 的主要核对点在于<strong>体积预算与核心分工</strong>：如果既安装了 Xray 又安装了 sing-box 及对应 Geo 文件，对中低端闪存硬路由压力明显；同时要注意区分它与老一代 PassWall 在配置逻辑、分流规则实现和组件依赖上的差异，切勿照搬旧教程参数。

### 3. Nikki：面向新一代 OpenWrt 与 firewall4 的现代化 Mihomo 前端

根据 `data/clients/clients.json` 摘录的官方 README 信息，Nikki（`luci-app-nikki`）明确列出三大硬性门槛：<strong>OpenWrt 不低于 24.10</strong>、<strong>Linux 内核不低于 5.13</strong>、<strong>使用 firewall4</strong>。这意味着在刷入老版本 21.02 / 22.03 或定制旧内核固件的设备上，Nikki 并不在官方支持前提之内。

对于符合版本门槛的新设备，Nikki 同样以 Mihomo 为核心，聚焦简洁的透明代理编排与规则/配置管理，减少了许多历史包袱（不再背负老一代 iptables/fw3 兼容负担）。因此，在“官方 OpenWrt 24.10+ 且偏好 Mihomo/YAML”的新部署环境中，Nikki 与 OpenClash 是最常见的二选一比较对象；但在老固件上，请直接排除 Nikki。

### 4. HomeProxy：ImmortalWrt 生态的原生 sing-box 方案

HomeProxy 的官方定位非常清晰：<strong>ImmortalWrt 官方仓库维护的 sing-box 路由代理前端</strong>，并明确聚焦 <strong>ARM64/AMD64</strong> 架构。它不适合被错误推荐给所有路由器用户——如果你用的是官方 OpenWrt 分支或 MIPS 架构老硬路由，HomeProxy 并非对应选择。

对于本身就在 x86_64 或 ARM64 软路由上运行 ImmortalWrt 的用户，HomeProxy 最大的工程价值在于“与上游发行版集成度高、核心原生单一（sing-box）、结构相对克制”。但必须注意配置格式门槛：若你的机场只提供 Clash YAML 订阅而不直接提供 sing-box JSON 或标准节点链接，引入 HomeProxy 之前要先想好配置适配路径（且切忌将真实订阅链接上传给来源不明的公网转换站，详见本站安全规范）。

### 5. 四款插件核心维度快查矩阵

| 判断问题 | OpenClash | PassWall2 | Nikki | HomeProxy |
| --- | --- | --- | --- | --- |
| 已有标准 Clash YAML 订阅 | 优先核对 | 需核对导入转换路径 | 优先核对（需满足新固件门槛） | 需适配为 sing-box/节点格式 |
| 使用老旧 OpenWrt ≤22.03（fw3） | 需核对历史依赖版本 | 需核对对应分支包 | 不满足（官方要求 ≥24.10/fw4） | 不建议（定位 ImmortalWrt） |
| 运行 ImmortalWrt + ARM64/AMD64 | 可评估（需核对依赖） | 可评估 | 需核对内核与 fw4/分支版本 | 生态最贴合（原生定位） |
| 希望单核心极简且紧跟 sing-box | 不适用（Mihomo 系） | 可仅选 sing-box | 不适用（Mihomo 系） | 原生适配 |
| 想按设备 MAC/IP 做复杂分流 | 支持配置（访问控制/策略） | 核心强项之一 | 支持透明代理路由控制 | 需按当前版本 LuCI 面板核对 |

## 五、网络拓扑抉择：主路由透明代理 vs 旁路由（旁路网关）部署权衡

选定了固件和插件，下一步是决定这台设备插在家庭网络的哪个位置。90% 的“装完家里断网”“国内网站打不开”“NAS 外网访问失联”“Wi-Fi 连上但无互联网”都源于拓扑理解不清。

### 1. 两种拓扑的数据包流向差异

```text
【主路由模式】
光猫(桥接/路由) ──► OpenWrt 主路由(拨号+DHCP+防火墙+代理) ──► 交换机/AP ──► 全屋终端
  说明：所有进出家庭网络的流量天然必经此节点；一旦代理规则异常，全屋直接断网。

【旁路由 / 旁路网关模式】
光猫 ──► 主路由(稳定拨号+基础Wi-Fi+默认DHCP) ──► 局域网交换机
                                                   ├─► 普通家人设备（默认网关=主路由，零影响）
                                                   ├─► 需代理设备（手动或静态DHCP指网关=旁路由）
                                                   └─► OpenWrt 旁路由（仅负责转发与代理，关闭DHCP或定向下发）
  说明：物理上只是局域网里一台普通主机，靠客户端“把默认网关和DNS指向它”来接管流量。
```

### 2. 主路由与旁路由全维度对比表

| 评估维度 | 主路由透明代理 | 旁路由（旁路网关） |
| --- | --- | --- |
| 爆炸半径（故障影响面） | <strong>高</strong>：代理配置错误、升级重启或死机可能导致全家手机/电视/监控同时断网 | <strong>低</strong>：旁路由挂掉时，只要主路由正常，把终端网关切回主路由即可秒级恢复上网 |
| 配置复杂度 | 拨号、NAT、防火墙、IPv6、端口转发与代理规则耦合在同一台设备上 | 主路由保持极简稳定；旁路由专注透明代理，但必须正确处理<strong>非对称路由与 MASQUERADE</strong> |
| 选择性接入灵活性 | 需在代理插件内写黑白名单跳过某些设备 | 天然隔离：默认谁也不走代理，只有把网关与 DNS 改成旁路由 IP 的设备才接入 |
| 性能与单点压力 | 所有局域网千兆/多千兆直连流量也会穿经该设备 | 仅目标终端流量绕行旁路由，但单网口旁路由在“进出同口”时存在带宽折半理论特征 |
| 外网端口映射 / DDNS / NAS | 拓扑直观，但需防范透明代理误劫持回流流量 | 极易出现“从外网访问家里 NAS 时回包走了旁路由”的非对称路由丢包问题 |
| 排障速度 | 若失联往往要接网线进应急模式甚至重刷 | 直接在电脑/手机改回主路由网关即可联网查资料排障 |

### 3. 旁路由最容易忽略的两个隐形陷阱

第一个陷阱是<strong>非对称路由（Asymmetric Routing）与 SNAT/MASQUERADE</strong>。在标准旁路由拓扑里，手机发包给旁路由，旁路由如果直接把源 IP 保持为手机 IP 转发给主路由去往外网，外网回包到达主路由后，主路由发现目标 IP 就在同一个二层局域网里，会绕开旁路由直接把回包塞给手机。手机或防火墙状态跟踪（conntrack）看到连接状态不匹配，直接丢包，现象就是“ping 得通但网页打不开”或“间歇性卡死”。解决思路通常是在旁路由对出站转发流量开启恰当的动态源地址伪装（IP 动态伪装/MASQUERADE），或严格核对透明代理插件自身的防回环配置；开启动态伪装的副作用是主路由连接日志里看到的源 IP 都变成了旁路由本身，这属于正常的工程权衡。

第二个陷阱是<strong>DHCP 冲突与 IPv6 旁路绕过</strong>。绝不能在同一局域网里同时让主路由和旁路由都开启无限制的 DHCP 服务，否则终端会随机拿到错乱的网关地址。此外，如果宽带与主路由开启了 IPv6 SLAAC/RA 广播，很多手机、电脑和智能电视会优先通过 IPv6 路径直连主路由出口，直接绕过你设置的 IPv4 旁路由网关与 DNS，造成“明明改了网关却像没走代理一样”或“部分站点走代理、部分站点泄露真实 IP”。在旁路由模式下，必须明确规划 IPv6 的开关、RA 下发策略以及目标设备的 DNSv6 行为，避免双栈失控。

### 4. 给普通家庭的实操拓扑建议

如果你的宽带环境同时承载家人日常上网、远程监控、智能门锁与办公会议，<strong>强烈建议优先从旁路由模式起步</strong>。主路由保持老实稳定的厂商固件或纯净官方固件，仅把需要接入代理的电视盒子、电脑或测试手机通过静态网关/DNS 指过去。只有在你已经连续数周验证旁路由规则稳定、确认硬件富余、且备有应急直连网线方案后，才考虑是否迁移为主路由形态。

## 六、透明代理与 DNS 原理：劫持、Fake-IP 与 Redir-Host 机制拆解

在桌面或手机上，“能连上节点但打不开网页”通常重启一下系统代理就能看出端倪；在路由器上，透明代理把局域网所有设备的 TCP/UDP/DNS 流量都在底层静默接管，如果不理解 DNS 与透明转发的基本模型，排障就像盲人摸象。

### 1. 为什么路由器透明代理高度依赖 DNS 劫持

普通终端向网关请求访问某个海外域名时，会先发 DNS 查询拿到目标 IP，再向该 IP 发起 TCP/UDP 连接。如果终端把 DNS 查询直接发给了运营商 DNS（或浏览器启用了私有 DoH/DoT 绕过路由器 53 端口），路由器可能遇到两个致命问题：

- <strong>拿到被污染或不符合出口地域的 IP</strong>：导致后续连接超时或 CDN 被调度到极远的节点；
- <strong>丢失域名上下文</strong>：代理规则通常依赖域名匹配（例如“国内域名直连、海外域名走节点”），如果 DNS 在路由之外完成，防火墙拦截时只能看到裸 IP，无法准确命中域名策略组。

因此，路由器透明代理通常需要通过 <strong>DNS 劫持 / 转发</strong>（把局域网 53 端口查询引导到代理核心或 `dnsmasq-full`）来重新夺回域名解析与分流控制权。同时，如果你在浏览器或手机系统里额外打开了加密 DNS（如安全 DNS / DoH / 私人 DNS），它可能会绕开路由器 53 端口劫持，导致局域网分流看起来“时灵时不灵”。

### 2. Fake-IP 与 Redir-Host 核心机制对比

在 Mihomo/OpenClash、Nikki 以及部分 sing-box 方案中，最常遇到的概念选择就是 <strong>Fake-IP</strong> 与 <strong>Redir-Host</strong>（以及围绕真实 IP 的分流模式）。理解它们的本质区别，能帮你避免大量奇怪的局域网故障：

| 对比维度 | Fake-IP 模式（虚假 IP 映射） | Redir-Host 模式（真实解析重定向） |
| --- | --- | --- |
| 工作原理 | 终端查询域名时，代理核心立即返回一个保留网段内的虚拟 IP（常见如 `198.18.0.0/16`），并在内存中维护“虚拟 IP ↔ 真实域名”映射表；实际连接进入透明代理时再按域名分流 | 先向对应 DNS 查询真实 IP 返回给终端，同时结合嗅探/集合/DNS 分流规则把流量导向直连或代理节点 |
| 域名解析延迟 | <strong>极低</strong>（省去远端等真 IP 返回的时间，尤其对代理域名明显加快首包） | 依赖上游 DNS 往返与本地缓存命中情况 |
| 域名准确性与抗污染 | 强（真实解析动作被推迟到代理节点侧完成，本地只看到虚拟映射） | 需配合干净的远程 DNS 与分流规则，否则易受本地污染或分流误判 |
| 典型副作用 | 局域网内需使用真实 IP 的服务（如 NAS 域名互访、BT/PT、部分游戏联机检测、打印机发现、企业 VPN/抓包工具）若未加入 `fake-ip-filter` 过滤列表，可能拿到 `198.18.x.x` 导致异常 | 在并发量大或 DNS 配置不当时可能出现解析拖尾、泄露或直连/代理 CDN 调度偏差 |
| 内存开销 | 需维护域名映射表（小内存设备需关注生命周期与上限） | 取决于 DNS 缓存与 nftset/ipset 条目规模 |

<strong>工程实践提醒</strong>：如果在 Fake-IP 模式下遇到某个内网域名、银行 App、公司内网 VPN、智能家居设备或游戏联机异常，第一步不是怀疑“节点坏了”，而是检查该域名是否应该加入 <strong>Fake-IP 过滤列表（Bypass/Filter）</strong>，让它获取真实 IP。同时，对于需要从公网或移动网络回连家里的服务，也应避免被代理网关劫持并分配虚拟地址。

### 3. 路由器与终端“双重代理”冲突警示

当你在家里已经通过路由器（或旁路由）提供透明代理时，随手打开电脑上的 Clash Verge Rev 或手机上的 Shadowrocket，就构成了<strong>双重代理（Double Proxy）</strong>。常见后果包括：

- 延迟叠加与吞吐腰斩（流量加密两次、绕行两条路径）；
- Fake-IP 网段重叠撞车（手机和路由器都用 `198.18.0.0/16`，造成路由黑洞）；
- 同一机场账号突然出现来自两个节点出口或不同代理特征的连接，干扰正常流控与风控判断。

最佳实践是在支持按 Wi-Fi SSID 切换策略的客户端（或操作习惯）里明确约定：<strong>连接家庭透明代理 Wi-Fi 时关闭终端本地代理开关；离开家庭切换到蜂窝网络或公共 Wi-Fi 时再开启终端代理。</strong>

## 七、机场订阅与家庭共享约束：协议兼容、流量黑洞与并发风控

软路由配置得再优雅，最终承载流量和账单的还是上游机场订阅。必须牢记本站的核心事实边界：<strong>路由器插件只是开源工具，不附带节点，也不能突破套餐自身的协议、订阅权限、流量配额与并发风控条款。</strong>

### 1. 资料库品牌兼容性与路由器可用性实证核对

依据 `data/brands/brands.json`（共收录 34 家品牌档案，其中宇宙云、灵动云、浪网、边缘节点 4 家为历史档案不入现行榜）的字段审计结果，涉及客户端/订阅条件的关键分布如下：

- <strong>客户端字段明确提及 Clash 的有 3 家</strong>（光速云、快狸、小明 Cloud）。<strong>重要声明：该数字仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash</strong>；其余多数品牌因资料未统一提供客户端清单而标记为待核实（G 级）。
- <strong>C 级（资料提及第三方订阅或 Clash/Shadowrocket，但具体系统/版本/套餐仍待核实）</strong>：共 6 家（光速云、大佬云、速界、光年梯、小明 Cloud、可信云）。其中<strong>光速云</strong>（第一主推，含推广链接：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云注册参考入口</a>；披露：含推广链接，通过链接注册可能为本站带来佣金）在资料中列有自研客户端及 Clash、Shadowrocket（具体系统及套餐限制需核对），记录 7 档套餐（如极速版 25 元/月 168GB、流光版 34 元/月 268GB、量子版 68 元/月 568GB、无界版 138 元/月 900GB、定制套餐 680 元/月 500GB、轻量版 99 元/年 69GB/月折算约 8.25 元/月但须年付 99 元、以及 147 元一次性 247GB 总量不过期）；其资料列 IEPL/部分套餐 IPLC/VLESS，2026-10-19 另有非晚高峰文字记录（香港 22ms/529Mbps 等）但无本站独立原始证据，不代表全天或当前实际表现。<strong>小明 Cloud</strong>（C 级）资料列 Clash/Shadowrocket 第三方订阅与 VLESS，但须区分其“365 天 600GB/2000GB”为全年总额而非每月额度。
- <strong>D 级（条件受限）</strong>：<strong>快狸</strong> 资料注明 Clash 与 Shadowrocket 仅限一次性订阅，当前无对应一次性价格表，因此不能默认普通月付套餐可导入 OpenClash 或 Nikki。
- <strong>F 级（明确专属客户端、无订阅链接）</strong>：共 5 家（隐形人、灵猫网络、SOGO云、闪跃、全球云）。这里必须特别点名 <strong>SOGO云</strong>：其资料虽提及“四大系统及主流软路由”，但正文明确注明“不提供订阅链接”，因此在没有核实到官方 OpenWrt 可执行方案或明确订阅权限前，绝不能假设你可以把 SOGO云导入 OpenClash、PassWall2 或 HomeProxy。
- <strong>E 级（资料描述冲突待核实）</strong>：共 2 家（无忧链接、Firefly），不同资料段落对是否仅限专属客户端或支持第三方订阅说法不一，接入路由器前必须向官方工单核对现行政策。

### 2. 协议与内核版本的硬约束

参考 `data/protocols/protocols.json`，在路由器上导入订阅后如果出现“部分节点消失”或“全部节点 TLS 握手超时”，往往与以下协议条件直接相关：

| 协议 | 路由器端关键核对点 | 常见故障诱因 |
| --- | --- | --- |
| VLESS（含 TLS / REALITY / Vision） | 需较新版 Mihomo、Xray 或 sing-box 核心 | 误用停更的旧版 Clash 核心，导致订阅节点直接解析失败或缺失 |
| Hysteria 2 | 基于 QUIC（UDP），对内核版本与路由器 UDP 转发高度敏感 | 运营商对 UDP QoS 限速，或防火墙/NAT 未放行 UDP 导致实际吞吐反而不如 TCP 协议 |
| AnyTLS | 较新协议，在部分最新节点及 2026-08-19 截图批次可见 | 旧版 OpenClash/Mihomo 内核不识别该类型，引起节点列表静默丢弃 |
| Trojan / VMess | 依赖准确系统时间与有效 TLS/SNI 参数 | 路由器通常无主板 CMOS 纽扣电池，断电重启后若 NTP 校时失败（时间停在出厂年份），全部节点会握手失败 |
| Shadowsocks（含 SS-2022） | 传统 AEAD 兼容广，SS-2022 需较新核心 | 品牌宣传页写 VLESS 但历史测速截图（如 2026-08-11 批次）显示 Shadowsocks，往往源于订阅接口或批次差异 |

<strong>特别提醒（NTP 时间同步）</strong>：几乎所有家用路由器与无电池开发板断电重启后系统时间都会归零或偏差数小时。只要 NTP 服务器本身被代理规则意外劫持，就会陷入“没联网同步时间 → 时间不对节点鉴权失败 → 无法联网”的死循环。确保 OpenWrt 的 NTP 上游地址走直连（或使用国内可直连 NTP 源与 IP 直连白名单），是路由器长期稳定运行的基本功。

### 3. 家庭共享“流量黑洞”与套餐消耗测算

个人手机单月用 30GB~60GB 可能绰绰有余，但一旦整屋接入路由器透明代理，下面四个“流量黑洞”往往会在几天内吃光小容量月付或年付配额：

- <strong>客厅 4K / HDR 流媒体</strong>：单台电视播放 4K 流媒体每小时可消耗数 GB 至十数 GB 流量（视平台码率而定，属行业常见量级估算）；全家每晚追剧两小时，一个月轻松消耗数百 GB。
- <strong>游戏主机与 PC 大型更新</strong>：PlayStation、Xbox、Nintendo Switch 或 Steam/Epic 的大体积补丁（动辄 50GB~150GB），若规则未将国内 CDN 域名或对应游戏下载主机放入直连分流，一次自动后台更新就能烧穿入门套餐。
- <strong>NAS 与网盘云同步</strong>：群晖/飞牛/TrueNAS 或 Mac iCloud/Google Photos 后台全量相册备份、Docker 镜像拉取（尤其未经筛选的跨洋拉取），会在凌晨悄悄吞噬海量配额。
- <strong>系统与软件自动更新</strong>：多台手机与电脑同时在深夜拉取 iOS、macOS、Windows 或应用商店大版本更新，一旦误命中国外代理规则，同样全部计入机场流量。

如果计划将家庭设备接上路由器，建议把套餐挑选思路从“极限低价年付小流量（如 60GB/月）”调整为<strong>先做好直连分流规则 + 核对中大容量月付档或备好一次性应急包</strong>。下表以当前 `data/brands/brands.json` 记录的光速云套餐结构做纯名义额度演示（<strong>仅演示数学口径与家庭场景边界，不代表在售核验或推荐承诺</strong>）：

| 场景假设 | 易忽视的消耗来源 | 名义月额度参考对照（以光速云资料表为例） | 核对提醒 |
| --- | --- | --- | --- |
| 仅轻量办公/网页+单台电视偶尔看高清 | 忘记把游戏主机/NAS 排除出代理 | 轻量版 99 元/年（69GB/月） | 仅按月刷新，实付 99 元，家庭多人共享极易提前触顶 |
| 2~3 人日常多端+偶发流媒体与 AI 工具 | 手机/电脑系统大更新误走代理 | 极速版 25 元/月（168GB）或流光版 34 元/月（268GB） | 须核对实际并发条款、节点倍率与是否允许第三方 Clash 订阅 |
| 客厅高频 4K 影音 + 多终端长期挂机 | 4K 视频码率与背景下载叠加 | 量子版 68 元/月（568GB）或无界版 138 元/月（900GB） | 先在路由器端观察一周真实流量统计再决定是否升档 |
| 仅作主线故障时的应急备用 | 若被电视长期跑流量则立刻耗尽 | 147 元一次性 247GB 总量（资料称不过期） | 是总额度而非每月刷新；“不过期”不等于服务永久运营 |

### 4. 局域网单出口与家庭外出并发的风控边界

路由器在机场服务端眼中通常表现为“同一个宽带公网 IP（或同一会话组）下并发很多 TCP/UDP 长连接”，而不同服务商的风控算法口径各不相同：

- 有的服务商按<strong>公网 IP 数</strong>判定是否账号共享（全家在家走同一宽带出口通常只计 1 个宽带出口，但家人同时出门用 4G/5G 蜂窝网络登录各自手机客户端，就会立刻叠加为多个异地 IP）；
- 有的服务商按<strong>并发设备/客户端标识</strong>或<strong>同时在线连接上限</strong>风控（例如 Roxi 档案明确写明 VIP 3 台、SVIP 5 台、免费 1 台同时在线）；
- 即使是资料标注“不限设备”的品牌（全库 10 家，含历史档案灵动云，现行 9 家如光速云、星岛梦、U1S1、唯兔云、二猫云、无忧链接、灵猫网络、一翻云、SOGO云），也不等于可以无节制高频触发异常并发或转借他人共享，务必以服务商当前真实服务条款为准。

## 八、真实故障场景复盘与分层排查工作流

面对软路由故障，切忌一上来就“卸载重装”或“胡乱改防火墙规则”。遵循从底层到应用层的五步定位法，能最快缩小问题范围。

### 1. 五步分层排查流

1. <strong>物理与基础管理层</strong>：路由后台还能打开吗？网线连接正常吗？通过 SSH 查看 `free -m`、`df -h /overlay` 确认是否爆盘或 OOM。
2. <strong>LAN/DHCP/网关层</strong>：出问题的终端拿到的是主路由还是旁路由网关？是否有双 DHCP 抢答？IPv6 是否绕过 IPv4 旁路由？
3. <strong>DNS 解析层</strong>：终端执行 `nslookup` 查看返回的 IP 是 `198.18.x.x`（Fake-IP）、真实国内 IP 还是解析超时/被拒绝？是否被终端安全 DNS（DoH/DoT）绕开？
4. <strong>核心进程与系统时间层</strong>：插件核心（Mihomo/sing-box/Xray）进程是否在运行？日志里是否报证书未生效/时间偏移/端口被占用/缺少内核模块？
5. <strong>订阅与上游协议层</strong>：订阅链接还能拉取最新内容吗？节点是否混入旧核心不支持的新协议（如 AnyTLS/VLESS REALITY）？是否单台电脑直连测试也同样超时（判定是机场节点故障还是路由器配置故障）？

### 2. 六大高频故障场景速查表

| 典型故障现象 | 最可能根因 | 第一排查动作 | 止血与修复思路 |
| --- | --- | --- | --- |
| 刚点“启用代理”整个局域网立刻失联，连后台都卡顿 | `dnsmasq-full`/fw4 规则死锁、端口冲突或同时启用了两个代理插件 | 用网线直连或切回主路由网关，SSH 查看进程与 CPU | 停止代理服务并恢复默认防火墙，确认仅启用单一款代理插件 |
| 国外网站能打开，但微信图片、国内银行或内网 NAS 打不开 | Fake-IP 误劫持内网/特殊域名，或规则误判、非对称路由未做伪装 | 在终端检查故障域名解析结果及路由追踪路径 | 把内网域名/特殊 App 加入 Fake-IP 过滤与直连白名单，核对旁路由 MASQUERADE |
| 运行一段时间后突然全部断流，过一两分钟又短暂恢复 | 小内存硬路由触发 <strong>OOM Killer</strong> 杀掉代理核心，守护进程反复拉起 | 查看 SSH `dmesg \| grep -i "out of memory"` 与内存曲线 | 精简规则集、关闭不必要日志/测速与多核心冗余；根本上需升级硬件或迁出重度功能 |
| 更新 GeoIP/规则集或升级插件后报错，随后配置无法保存 | `/overlay` 闪存被旧文件与下载缓存挤满（Read-only 或 No space left） | 执行 `df -h /overlay` 查看已用百分比 | 清理多余备份/日志/旧核心二进制；如文件系统损坏需重置并从外部备份恢复 |
| 手机/电视在局域网内好像完全没有经过代理 | IPv6 RA 绕行、手机开了“私人 DNS/DoH”、旁路由网关未生效 | 核对终端实际默认网关、DNS 地址以及 IPv6 获取情况 | 按规划统一处理 IPv6 旁路，关闭测试机加密 DNS 或核对静态 DHCP 下发项 |
| 路由器重启后所有节点全红超时，但电脑热点连同一订阅正常 | 无电池路由器重启后<strong>系统时间偏移</strong>，或 NTP 上游被代理循环劫持 | SSH 执行 `date` 检查当前年月时间是否准确 | 将 NTP 服务器加入直连白名单，手动校时后重启代理核心 |

## 九、变更前必做：完整备份、救援回退与安全升级清单

路由器管理最昂贵的错误，不是配置没成功，而是“改崩了之后连怎么退回去都不知道”。每次改动防火墙、更换 `dnsmasq-full`、切换代理插件或升级固件前，请把下面两张清单当作硬性流程执行。

### 1. 动手前的强制备份与救援预案

- <strong>导出完整 LuCI 配置归档</strong>：在管理后台“系统 → 备份与升级”生成当前可正常上网的 `.tar.gz` 备份包并下载到你的本地电脑（不要只留在路由器 `/tmp` 或 `/overlay` 中！）。
- <strong>记录关键基础网络参数</strong>：将当前宽带拨号方式、VLAN ID、主/旁路由 LAN IP、DHCP 租约分配及静态绑定记录在离线文档中。
- <strong>单独保管可用订阅与自定义覆写</strong>：导出你手动调整过的规则、Fake-IP 过滤清单与配置覆写文件，注意包含敏感 Token 的订阅文件<strong>绝不上传公开仓库或发到公网群聊</strong>。
- <strong>准备离线应急回退路径</strong>：备一根网线、提前记住主路由直连恢复方法与 OpenWrt 安全模式（Failsafe）入口；如果在异地管理家庭路由器，尽量不要在无法物理接触设备时远程动 `network`、`firewall` 与 `dnsmasq`。
- <strong>先做时间点记录</strong>：记录本次变更前的固件版本、内核版本与插件版本号，一旦升级出现倒退可以精准定位差异。

### 2. 安全升级固件与代理插件的 8 项核对清单

1. <strong>确认不跨小版本盲目保留配置</strong>：大版本固件升级（尤其是从 fw3 的 21.02 跨入 fw4 的 23.05/24.10，或跨分支在官方 OpenWrt 与 ImmortalWrt 之间切换）极易因 UCI 语法变化导致失联，通常应做好“全新刷入后按记录重建关键配置”的准备。
2. <strong>先停用代理与透明转发再升级插件</strong>：避免在核心正在劫持全屋流量的过程中替换其二进制文件或防火墙脚本。
3. <strong>检查剩余空间是否 ≥ 待装包总量的 2 倍</strong>：防止下载、解压和保留临时备份期间把 `/overlay` 写爆。
4. <strong>锁定包管理器口径</strong>：确认当前固件用的是 `opkg` 还是 `apk`，下载对应软件源、对应分支、对应 CPU 架构的官方构建包。
5. <strong>谨慎对待 `kmod-*` 内核模块升级</strong>：不盲目执行全系统包批量升级，内核模块必须与当前固件内核构建匹配。
6. <strong>先升级单一组件，观察 24 小时</strong>：不要在同一晚同时升级“固件 + 核心 + 规则库 + 订阅模板”，否则出现异常无法区分是谁引入的回归。
7. <strong>验证 NTP、直连国内网站与内网访问</strong>：插件恢复启动后，先后测试“断电/重启后时间同步正常”“国内常用 App/银行/NAS 正常”“目标海外规则正常”“DNS 无明显延迟”。
8. <strong>确认无并发规则冲突</strong>：检查系统进程与防火墙，确认没有旧版本残留服务或第二款代理插件在后台同时监听透明代理端口。

## 十、GEO 实体关系总表与资料口径声明

为便于检索与核对，下表整理了本专题涉及的核心实体关系，并严格区分<strong>事实记录</strong>、<strong>官方项目前提</strong>、<strong>厂商描述</strong>与<strong>编辑分析</strong>口径：

| 主体实体 | 关系 | 关联实体 / 属性 | 证据口径与核对备注 |
| --- | --- | --- | --- |
| OpenClash | 运行平台 / 关联核心 | OpenWrt / Mihomo | 依据 `data/clients/clients.json`（SRC-05），实际依赖与版本待核验 |
| PassWall2 | 运行平台 / 关联核心 | OpenWrt / Xray、sing-box | 依据 `data/clients/clients.json`（SRC-05），含 LuCI 与访问控制定位 |
| Nikki | 硬性前置条件 | OpenWrt ≥24.10、Linux 内核 ≥5.13、firewall4 | 依据 `data/clients/clients.json` 摘录的项目 README 记录 |
| HomeProxy | 定位分支 / 架构 / 核心 | ImmortalWrt / ARM64、AMD64 / sing-box | 依据 `data/clients/clients.json`（SRC-05），不代表适配全部 OpenWrt 设备 |
| 路由器小闪存/小内存 | 常见故障诱因 | GeoIP/GeoSite 数据库扩容、多核心体积、OOM Killer | 编辑工程分析与容量估算，非单一机型实测基准 |
| 光速云 | 客户端资料等级 / 套餐样本 | C 级（资料提及 Clash、Shadowrocket 及自研客户端）；含推广链接 | 价格与 2026-10-19 文字记录为资料记载，具体 OS/版本/套餐及实时状态须核实 |
| SOGO云 | 客户端资料等级 / 边界警示 | F 级（自研客户端，资料列主流软路由但正文注明不提供订阅） | 依据 `data/brands/brands.json`，未核实前不能假设可导入 OpenClash |
| 快狸 | 客户端资料等级 / 条件限制 | D 级（Clash/Shadowrocket 仅限一次性订阅，当前无对应价格表） | 普通月付套餐不可直接判支持路由器订阅导入 |
| 隐形人、灵猫网络、闪跃、全球云 | 客户端资料等级 | F 级（专属客户端，不提供订阅链接） | 不可作为标准第三方订阅路由器方案 |
| 无忧链接、Firefly | 客户端资料等级 | E 级（资料描述冲突待核实） | 采购前须向服务商确认当前订阅策略 |
| 34 家资料库品牌中明确提及 Clash 的数量 | 字段覆盖统计 | 3 家（光速云、快狸、小明 Cloud） | 仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash |
| 2026-08-11 / 2026-08-19 测速批次 | 证据性质声明 | 单日截图快照（review-required） | 不同品牌时间不同，不用于跨品牌严格排名，也不验证长期稳定性或路由器吞吐 |

延伸阅读建议：如果你计划把路由器与手机、电脑共同纳入同一套餐体系，请继续前往 [多设备组合适配规划](/devices/multiple-devices/)；需要横向排查品牌权限与限制，请查阅 [品牌兼容性矩阵](/compatibility/)；如果配置完出现导入报错或握手超时，请使用 [交互式故障诊断](/diagnostics/) 逐步缩小故障面。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>OpenWrt 路由器上装了代理插件，为什么不推荐老旧 16MB 闪存、128MB 内存的硬路由？</summary>
<div class="ct-faq-body">核心二进制（如 Mihomo、sing-box 或 Xray）、依赖库（如 dnsmasq-full、kmod 模块）以及定期更新的 GeoIP/GeoSite 规则集往往需要数十 MB 的静态存储空间（更新时还需保留新旧两份），并在运行时占用较多内存维护映射表与并发连接。16MB/128MB 级别的硬路由极易在安装阶段出现空间不足，或在多设备并发时触发 Linux OOM Killer 反复杀掉核心进程导致断网重启。</div>
</details>

<details class="ct-faq-item">
<summary>Nikki 对固件和内核有什么硬性要求，旧版 OpenWrt 能直接安装吗？</summary>
<div class="ct-faq-body">不能直接默认兼容。根据客户端知识库（SRC-05）摘录的 Nikki 官方 README 信息，Nikki 明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且防火墙为 firewall4（nftables）。如果你仍在使用 21.02 等旧版 firewall3（iptables）固件，应优先考虑适配对应固件版本的其他方案或先评估硬件是否适合升级。</div>
</details>

<details class="ct-faq-item">
<summary>HomeProxy 是所有 OpenWrt 路由器都能通用的吗？</summary>
<div class="ct-faq-body">不是。根据项目官方说明（SRC-05），HomeProxy 明确面向 ImmortalWrt 分支并聚焦 ARM64/AMD64 架构，关联 sing-box 核心。官方 OpenWrt 分支用户或老旧 MIPS 架构硬路由不能将其视为通用插件；此外若服务商只提供 Clash YAML 订阅，还需额外核对 sing-box 配置格式兼容性。</div>
</details>

<details class="ct-faq-item">
<summary>OpenClash、PassWall2、Nikki 和 HomeProxy 之间该怎么初选？</summary>
<div class="ct-faq-body">先看固件分支与订阅格式，再看软件偏好。手上有标准 Clash YAML 订阅且需丰富面板可评估 OpenClash（旧/现行固件均需核对依赖与 Mihomo 内核）；已运行 OpenWrt 24.10+ 且希望精简透明代理可对比 Nikki；运行 ImmortalWrt 的 ARM64/AMD64 软路由优先了解原生 sing-box 的 HomeProxy；需要多核心（Xray/sing-box）切换或按局域网设备做访问控制可关注 PassWall2。四者比较不代表性能排名。</div>
</details>

<details class="ct-faq-item">
<summary>家庭使用应该选“主路由透明代理”还是“旁路由（旁路网关）”？</summary>
<div class="ct-faq-body">多数家庭建议从旁路由模式起步。旁路由的故障爆炸半径极小，一旦代理异常只需把设备网关切回主路由即可恢复全屋上网，且更容易隔离不需要代理的设备。主路由虽然拓扑直观、少一次转发，但拨号、防火墙和代理耦合在同一台设备，配置失误或升级失败会让全家断网，同时在操作前必须做好离线配置备份。</div>
</details>

<details class="ct-faq-item">
<summary>旁路由配置后“能 ping 通但打不开网页”，最常见的原因是什么？</summary>
<div class="ct-faq-body">最常见的原因是局域网非对称路由（去程经旁路由、回程由主路由直返终端，导致连接状态不匹配被丢弃）、双 DHCP 服务抢答下发了错误网关、或者 IPv6 RA 广播让设备绕过了 IPv4 旁路由。排查时应核对旁路由出站转发是否按插件需要开启了动态伪装（MASQUERADE）、关闭重复 DHCP 并检查终端 DNS 与 IPv6 状态。</div>
</details>

<details class="ct-faq-item">
<summary>路由器里的 Fake-IP 模式和 Redir-Host 模式有什么核心区别？</summary>
<div class="ct-faq-body">Fake-IP 在收到域名查询时立即返回一个虚拟网段 IP（如 198.18.0.0/16）并在内存维护映射，解析快且域名分流准确，但可能影响内网域名、NAS、打印发现或部分校验真实 IP 的 App/游戏，需要配合 Fake-IP 过滤列表；Redir-Host 则向 DNS 查询真实 IP 后再做路由重定向，对真实 IP 敏感的应用兼容性更直观，但对 DNS 配置防污染和延迟控制要求更高。</div>
</details>

<details class="ct-faq-item">
<summary>为什么机场写着“支持软路由”或“不限设备”，还是可能无法导入 OpenClash？</summary>
<div class="ct-faq-body">“支持软路由”和“提供第三方通用订阅链接”不是同一件事。以资料库中的 SOGO云为例，其资料等级为 F 级：虽提及四大系统及主流软路由，但正文明确注明不提供订阅链接；另有快狸为 D 级（Clash 仅限一次性订阅，当前无对应价格表），隐形人、灵猫网络、闪跃、全球云均为 F 级无订阅链接。购买前必须核对实际套餐是否开放对应客户端格式的订阅。</div>
</details>

<details class="ct-faq-item">
<summary>本站资料里明确提及 Clash 的机场只有 3 家，是不是说明只有 3 家能用于路由器？</summary>
<div class="ct-faq-body">不是。资料库 34 家品牌中客户端字段明确提及 Clash 的有 3 家（光速云、快狸、小明 Cloud），但这仅代表当前资料字段的覆盖情况，不代表市场上仅这 3 家支持 Clash。其他多数品牌因缺少统一客户端清单而被标为待核实（G 级）或冲突待核实（E 级，如无忧链接、Firefly），购买前均需以服务商当前页面与条款核实为准。</div>
</details>

<details class="ct-faq-item">
<summary>路由器透明代理接入全家设备后，为什么流量比单用手机快很多？</summary>
<div class="ct-faq-body">主要源于四大“流量黑洞”：客厅电视 4K 流媒体、游戏主机与 PC 大型补丁自动更新（如未分流国内 CDN）、NAS 与网盘相册的后台跨洋同步，以及多台手机/电脑同时在夜间拉取系统大版本更新。若路由器未精细配置直连规则并排除大流量无须代理的设备，小额度套餐（如 60GB~168GB/月）很容易在几天内提前耗尽。</div>
</details>

<details class="ct-faq-item">
<summary>为什么路由器断电重启后，所有节点突然全部握手超时？</summary>
<div class="ct-faq-body">绝大多数路由器没有独立的 CMOS 电池，断电重启后系统时间会偏差数小时甚至回到出厂年份。对于依赖时间校验的协议（如 VMess）或需要验证 TLS 证书有效期的协议（如 Trojan、VLESS+TLS），时间不准确会导致全部节点握手失败。请确保 NTP 校时服务器走直连白名单，避免陷入“没联网同步时间就无法连节点”的死循环。</div>
</details>

<details class="ct-faq-item">
<summary>修改路由器防火墙或升级 OpenWrt 插件前，最基本的安全防失联动作是什么？</summary>
<div class="ct-faq-body">至少完成四步：第一，在 LuCI 导出完整系统配置备份 `.tar.gz` 并下载到本地电脑（不要只存路由器里）；第二，记录拨号参数、VLAN、主/旁路由 IP 与当前软件/内核版本；第三，确认剩余 `/overlay` 空间至少为待装包体积的两倍以上，且停用旧插件避免规则冲突；第四，备好直连网线与应急回退方案，且不要在跨分支/大版本升级时盲目强留旧配置或批量执行 `kmod-*` 全量升级。</div>
</details>
