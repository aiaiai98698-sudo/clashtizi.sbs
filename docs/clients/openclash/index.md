---
seoTitle: "OpenClash 客户端指南：支持平台、内核条件与订阅核对"
description: "了解OpenClash的官方入口、路由器规则代理与依赖核查、支持平台、配置兼容性、安装前检查及故障排查，区分软件功能与机场订阅服务，依据官方资料核对版本。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "OpenClash"
evidenceStatus: "资料级档案（未执行本站全平台安装测试）"
jsonLd: [{"@context":"https://schema.org","@type":"SoftwareApplication","name":"OpenClash","applicationCategory":"UtilitiesApplication","operatingSystem":"OpenWrt","url":"https://clashtizi.sbs/clients/openclash/","description":"OpenClash是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究路由器规则代理与依赖核查，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为OpenWrt的Clash客户端；原资料记录Mihomo/Clash规则代理及透明代理。"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"OpenClash 和 PassWall2、Nikki、HomeProxy 应该怎么选？","acceptedAnswer":{"@type":"Answer","text":"四者都是 OpenWrt 生态的透明代理应用，但底层内核、配置格式和固件前置条件不同，并非速度排名。OpenClash 调用 Mihomo（Clash Meta）内核，适合熟悉 Clash YAML 配置与覆写的用户；PassWall2 调用 Xray/sing-box，擅长 LuCI 节点列表与访问控制；Nikki 同样基于 Mihomo，但官方 README 要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且为 firewall4；HomeProxy 定位 ImmortalWrt 且明确 ARM64/AMD64（sing-box 内核），不能泛化到全部 OpenWrt。同一台路由器切勿同时启用多套透明代理插件。"}},{"@type":"Question","name":"家里只有 16MB 闪存、128MB 内存的老式硬路由，能稳跑 OpenClash 吗？","acceptedAnswer":{"@type":"Answer","text":"不建议安装。OpenClash 插件本体、dnsmasq-full、防火墙依赖、Mihomo 内核与 GeoIP/GeoSite 地理库往往占用数十 MB 存储，运行时解析 YAML 与构建域名树又消耗大量 RAM。16MB Flash 小路由极易写爆 /overlay 或在启动后反复触发 Linux OOM Killer 崩溃重启。常规稳妥建议至少预留 128MB 以上可用存储及 512MB–1GB RAM（或使用 x86_64 软路由小主机）。"}},{"@type":"Question","name":"firewall3（iptables）和 firewall4（nftables）对安装 OpenClash 有什么影响？","acceptedAnswer":{"@type":"Answer","text":"两者决定了完全不同的内核依赖包。OpenWrt 21.02 及更早固件多为 firewall3，需要 iptables-mod-tproxy、ipset、kmod-ipt-nat 等包；OpenWrt 22.03/23.05/24.10 与较新 ImmortalWrt 默认转向 firewall4，需要 nftables、kmod-nft-tproxy、kmod-nft-socket、kmod-nft-nat（TUN 模式还需 kmod-tun）以及完整版 dnsmasq-full。此外 OpenWrt 24.10 部分平台开始转向 apk 包管理器，照搬旧教程里的 opkg 命令可能直接报错。"}},{"@type":"Question","name":"能用网上分享的一键 SSH 远程脚本自动安装 OpenClash 和内核吗？","acceptedAnswer":{"@type":"Answer","text":"强烈不建议。软路由处于全屋所有设备的流量总闸门位置，直接执行 curl 某陌生域名 | sh 的未审计 root 脚本存在植入后门、劫持 DNS 与偷换订阅等严重安全风险。稳妥做法是通过官方 GitHub Release（vernesong/OpenClash 与 MetaCubeX/mihomo）或信任的官方固件软件源获取安装包，并在覆盖前核对路由器 CPU 架构。"}},{"@type":"Question","name":"OpenClash 里的 Fake-IP 和 Redir-Host、TProxy 和 TUN/Mixed 模式怎么选？","acceptedAnswer":{"@type":"Answer","text":"Fake-IP 向客户端快速返回虚拟保留地址（198.18.0.0/16），DNS 响应快、泄漏面小，适合绝大多数家庭起步，只需把 NTP、*.lan、*.local 及特殊内网/游戏域名加入 fake-ip-filter 豁免；Redir-Host 返回真实公网 IP，兼容性直观但对 DNS 分流要求高。接管方式上，Redir+TProxy 性能损耗较低但依赖 fw3/fw4 TProxy 内核模块；TUN 与 Mixed（TCP 走 Redir、UDP 走 TUN）需要 kmod-tun，在低性能硬路由上 CPU 开销略高。"}},{"@type":"Question","name":"家用部署 OpenClash 选主路由还是旁路由（单臂网关）更好？","acceptedAnswer":{"@type":"Answer","text":"取决于你对“故障爆炸半径”的承受能力。主路由拓扑干净、无非对称路由，但一旦升级出错或 OOM 崩溃，全屋手机、电视与智能家居都会同时断网；旁路由让硬路由保持原生拨号稳定，仅把需要代理的设备指向旁路由网关，升级或重启不影响其他家人，但配置不当容易因双开 DHCP 或缺少合理伪装（Masquerade）引发非对称路由慢网问题。"}},{"@type":"Question","name":"为什么每次自动更新机场订阅后，我手动改的直连规则就被覆盖清空了？","acceptedAnswer":{"@type":"Answer","text":"因为直接编辑了会被远程拉取覆盖的订阅配置文件。正确做法是将“机场节点数据”与“本地策略规则”解耦：要么使用 OpenClash 自带的覆写设置/自定义规则/自定义 Fake-IP 过滤模块，要么维护一份永不被覆盖的本地主控 YAML 模板，仅以 proxy-providers 方式引用机场节点池。"}},{"@type":"Question","name":"OpenClash 显示“运行中”，但全屋设备都打不开网页，最常见原因是什么？","acceptedAnswer":{"@type":"Answer","text":"高频原因有四类：第一，dnsmasq 53 端口与 AdGuard Home/SmartDNS/MosDNS 抢占或互指形成 DNS 死循环；第二，缺少 kmod-nft-tproxy、kmod-tun 或 dnsmasq-full 关键依赖模块；第三，default-nameserver 填了必须走代理才能连上的海外 DoH 造成启动死锁；第四，无 RTC 电池的路由器断电重启后系统时间错乱，导致 TLS 证书与 VMess/Trojan 鉴权全部失效。排查时先在 SSH 核对 date、ping 公网 IP、nslookup 及运行日志。"}},{"@type":"Question","name":"为什么软路由开启 IPv6 后，很多海外网站仿佛没走 OpenClash 规则？","acceptedAnswer":{"@type":"Answer","text":"这是典型的 IPv6 旁路泄漏。如果主路由继续通过 RA/DHCPv6 下发运营商 IPv6 网关与 DNS，而 OpenClash 仅接管了 IPv4 转发，支持双栈的终端就会优先走 IPv6 直连绕过代理规则。另一类常见现象是节点仅支持 IPv4 出站却返回了 AAAA 记录导致白屏超时。建议要么统一关闭代理链路下的无谓 IPv6 旁路，要么完整配齐 fw4 IPv6 TProxy 与 DNS 策略，切忌一半开一半不管。"}},{"@type":"Question","name":"为什么把代理搬上软路由后，家里月度流量突然几天就耗光？","acceptedAnswer":{"@type":"Answer","text":"常见元凶是 4K 智能电视、游戏主机/Steam 大型补丁更新（动辄 50GB–150GB）以及 NAS 的 Docker 镜像/云盘同步/PT 下载流量误走代理节点，同时 BT/P2P 高并发还可能触发机场风控。部署完成后务必配置局域网访问控制黑白名单，强烈建议将 NAS 和下载机直接绕过透明代理，并确认国内视频与游戏下载域名命中 DIRECT。"}},{"@type":"Question","name":"SOGO云资料里写了支持“主流软路由”，是不是直接把订阅填进 OpenClash 就能用？","acceptedAnswer":{"@type":"Answer","text":"不能这样推断。按本站 brands.json 档案核查，SOGO云虽在客户端资料中列有“四大系统及主流软路由”，但正文明确注明“不提供订阅”，兼容等级评定为 F 级（隐形人、灵猫网络、闪跃、全球云同样为 F 级专属客户端无订阅）。只要服务商不提供标准第三方订阅链接，原生 OpenClash 插件就无法导入使用。"}},{"@type":"Question","name":"资料库里哪些机场品牌明确提及支持 Clash（可用于评估 OpenClash）？","acceptedAnswer":{"@type":"Answer","text":"在当前 34 家品牌资料中，客户端字段明确提及 Clash 的有 3 家：光速云（C 级，资料列自研客户端及 Clash/Shadowrocket，含 2026-08-19 复核截图中的 Shadowsocks/VLESS/AnyTLS 记录，具体套餐订阅格式需核对）、快狸（D 级，Clash 仅限一次性订阅且当前无对应价格表，普通月付不可判支持）、小明 Cloud（C 级，资料列 Clash/Shadowrocket 第三方订阅，365 天 600GB/2000GB 为年总额）。须强调这仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash；无忧链接与 Firefly 为 E 级冲突待核。"}}]}]
---
# OpenClash 客户端档案与适配指南

> <strong>直接结论（Answer-First）：</strong>OpenClash是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究路由器规则代理与依赖核查，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为OpenWrt的Clash客户端；原资料记录Mihomo/Clash规则代理及透明代理。

## 基础实体信息

| 属性 | 资料记载 |
|---|---|
| 客户端实体 ID | `openclash` |
| 平台范围 | OpenWrt |
| 关联内核 | Mihomo |
| 涉及协议 | 依选用内核与版本而定 |
| 配置格式 | 需核对官方文档 |
| 授权方式提示 | 开源项目或免费工具，请以官方许可证为准 |
| 资料来源入口 | <a href="https://github.com/vernesong/OpenClash" rel="noopener noreferrer" target="_blank">查看官方项目或商店入口</a> |
| 检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

## 核心功能与研究方向

- <strong>功能事实记录：</strong>项目说明为OpenWrt的Clash客户端；原资料记录Mihomo/Clash规则代理及透明代理。
- <strong>独立研究重点：</strong>路由器规则代理与依赖核查
- <strong>边界提醒：</strong>机场宣传支持“某协议”或“第三方订阅”不等于一定兼容该客户端的全部历史版本，导入前请先核对内核版本与配置格式。

## 安装与使用前核对

1. 核对你的设备系统版本、CPU 架构（x64 / arm64 / Universal / ABI）与目标发行包是否匹配。
2. 仅通过上方官方仓库或合法商店页面获取软件，切勿下载第三方二次打包文件或使用共享账号。
3. 升级大版本或更换内核前先备份现有本地配置文件，遇到报错可前往 [交互式故障诊断](/diagnostics/)。



## 相关工具与延伸

- [用兼容性检查器验证 OpenClash 与具体机场套餐](/tools/compatibility-check/)
- [返回客户端知识中心（28款）](/clients/)
- [查看订阅兼容性矩阵](/compatibility/)

## OpenClash 的技术定位与生态边界：它与 PassWall2、Nikki、HomeProxy 的本质分工

在家庭或小型工作室的软路由折腾圈里，<strong>OpenClash</strong> 几乎是最常被提及的名字，但也是新手最容易装错、改崩并导致全屋断网的插件之一。首先必须厘清它的真实软件边界：依据本站 `data/clients/clients.json` 档案（核查备注 `2026-12-09`，入口已查阅），OpenClash 的官方项目仓库为 <a href="https://github.com/vernesong/OpenClash" rel="noopener noreferrer" target="_blank">OpenClash GitHub 官方仓库</a>，运行平台为 <strong>OpenWrt</strong>，核心记录为 <strong>Mihomo</strong>（原 Clash Meta 系延续）。本质上，它是一套运行在 OpenWrt <strong>LuCI 网页管理界面</strong>之上的规则代理与透明代理编排插件，<strong>软件本身免费且开源核验，不包含任何机场节点、流量或专线服务</strong>。

理解 OpenClash 最好的方法，是把它和 OpenWrt 生态里另外三款主流透明代理应用——<strong>PassWall2</strong>、<strong>Nikki</strong> 与 <strong>HomeProxy</strong>——放在一张清晰的架构边界表里对比。四者都不是“谁速度更快”，而是底层内核、配置格式与固件前置条件完全不同：

| 软路由插件 | 官方来源 | 核心引擎 | 适用固件与硬性前置条件 | 配置心智模型 | 典型工程边界与选型提示 |
|---|---|---|---|---|---|
| <strong>OpenClash</strong> | `vernesong/OpenClash` | <strong>Mihomo（Clash Meta）</strong> | OpenWrt / 常见衍生固件；需按防火墙版本匹配 `iptables`（fw3）或 `nftables`（fw4）依赖 | Clash YAML 配置、`proxy-providers`、覆写规则、LuCI 多层选项 | 功能最全、生态教程最多，但界面参数繁杂、对小闪存与小内存路由器极不友好 |
| <strong>PassWall2</strong> | `Openwrt-Passwall/openwrt-passwall2` | Xray、sing-box | OpenWrt LuCI 应用；需核对防火墙与核心依赖包 | 面向节点的 LuCI 列表、分流与精细访问控制（ACL） | 适合更习惯 Xray/sing-box 节点列表与单设备访问控制的用户，不直接原生跑整套 Clash YAML |
| <strong>Nikki</strong> | `nikkinikki-org/OpenWrt-nikki` | <strong>Mihomo</strong> | 官方 README 明确要求：<strong>OpenWrt 不低于 24.10、Linux 内核不低于 5.13、firewall4</strong> | 极简现代化 Mihomo 透明代理与 YAML 配置管理 | 对老旧 fw3 固件和低内核定制固件直接不兼容；在新版官方 OpenWrt 上比 OpenClash 更清爽轻量 |
| <strong>HomeProxy</strong> | `immortalwrt/homeproxy` | sing-box | 项目明确<strong>定位 ImmortalWrt，且明确标注 ARM64 / AMD64</strong> | sing-box 规则集与路由编排，贴近官方现代架构 | <strong>不能泛化描述为适配全部 OpenWrt 设备</strong>；官方原版 OpenWrt 或 MIPS 小路由不建议硬套 |

选型时记住一条铁律：<strong>路由器上同时只启用一套透明代理插件</strong>。有人为了“哪个好用用哪个”，在同一台 OpenWrt 里同时装上 OpenClash、PassWall2 与 HomeProxy 甚至同时打开自启，结果三套插件同时抢占 `dnsmasq` 上游端口、`nftables`/`iptables` 转发链与 `tproxy`/`tun` 策略路由，直接把全屋网络锁进死循环。若你决定切换插件，务必先完全停用并彻底清理旧插件的防火墙接管状态，最好执行一次重启验证原生上网正常后再启用新插件。

## 安装前硬件与固件审计：OpenWrt、ImmortalWrt、firewall3/4 与存储内存门槛

在敲下任何安装命令或上传 `.ipk` / `.apk` 包之前，必须先对你的路由器执行一次彻底的硬件与固件体检。至少一半的“OpenClash 装完打不开界面”“一启动就重启”或“测速只有 30Mbps”，在购买硬件那一步就已经埋下了祸根。

### 第一项审计：固件分支与防火墙代际（fw3 vs fw4）

OpenWrt 生态目前同时存在多种分支与大版本差异，最致命的分水岭是<strong>防火墙代际</strong>与<strong>包管理器变化</strong>：

- <strong>OpenWrt 21.02 及更早版本（或部分魔改老固件）</strong>：通常基于 <strong>firewall3（iptables + ipset）</strong>，依赖链涉及 `iptables-mod-tproxy`、`iptables-mod-extra`、`ipset`、`kmod-ipt-nat`、`dnsmasq-full` 等老式包名。
- <strong>OpenWrt 22.03 / 23.05 / 24.10 及较新 ImmortalWrt</strong>：默认转向 <strong>firewall4（nftables）</strong>，依赖链转向 `nftables`、`kmod-nft-tproxy`、`kmod-nft-socket`、`kmod-nft-nat`（若走 TUN 模式还需 `kmod-tun`）以及完整版 `dnsmasq-full`（默认精简版 `dnsmasq` 缺少 `ipset`/`nftset` 编译支持，会导致分流失效）。
- <strong>包格式演进提醒</strong>：OpenWrt 24.10 起部分目标平台开始向 `apk` 包管理器过渡，老教程里的 `opkg install xxx.ipk` 命令在新版本固件上可能直接报错。安装前务必先在 SSH 终端核对固件发行信息与内核版本。

下面把两代防火墙最容易漏装的核心依赖包做一次直观对照（实际包名以你所用固件仓库当期输出为准）：

| 依赖功能类别 | firewall3（iptables 体系，多见 21.02 及更早） | firewall4（nftables 体系，常见 22.03/23.05/24.10） | 漏装后的典型报错症状 |
|---|---|---|---|
| 完整版 DNS 与集合匹配 | `dnsmasq-full`、`ipset` | `dnsmasq-full`、`nftables` | 分流集合无法创建，国内直连规则大面积失效 |
| TProxy 透明代理内核态支持 | `iptables-mod-tproxy`、`iptables-mod-extra` | `kmod-nft-tproxy`、`kmod-nft-socket` | 启动报错找不到 TProxy 模块，UDP/透明代理无法接管 |
| NAT 转发与兼容层 | `kmod-ipt-nat`、`iptables-mod-nat-extra` | `kmod-nft-nat` | TCP 流量无法重定向进入本地监听端口 |
| TUN 虚拟网卡支持 | `kmod-tun` | `kmod-tun` | 选择 TUN 或 Mixed 混合模式时内核直接启动失败 |
| 脚本与基础下载工具 | `curl`、`ca-bundle`、`ruby`、`ruby-yaml` | `curl`、`ca-bundle`、`ruby`、`ruby-yaml` | LuCI 界面无法解析 YAML、订阅拉取报 HTTPS 证书错误 |

注意一个极易被忽略的细节：OpenWrt 默认预装的是精简版 `dnsmasq`，在替换安装 `dnsmasq-full` 时如果空间不足或未先卸载冲突包，会导致 `53` 端口服务临时中断。在通过 SSH 执行更换前，<strong>务必确保当前已备份配置且不要在远离物理路由器的远程会话中盲目操作</strong>，防止一旦更换中断把自己锁在局域网外面。

你可以在 SSH 终端用三条只读命令快速完成固件画像审计：

```sh
cat /etc/openwrt_release
uname -a
opkg print-architecture 2>/dev/null || apk --print-arch 2>/dev/null
```

### 第二项审计：CPU 架构、闪存（Flash/Overlay）与内存（RAM）硬门槛

很多用户想用家里闲置的百元硬路由刷 OpenClash，结果一上传 Mihomo 内核直接把 `/overlay` 分区写爆。这背后是冷酷的容量算术：OpenClash 插件本体加上 `dnsmasq-full`、依赖库、<strong>Mihomo 核心二进制</strong>以及 `Country.mmdb` / `GeoIP.dat` / `GeoSite.dat` 地理库，动辄占用数十 MB 的持久存储；启动运行时，解析大型 YAML、构建 Trie 域名树、维护连接跟踪表（conntrack）与并发 TLS/QUIC 会话缓冲，又需要充足的常驻内存。

| 硬件规格档位 | 常见设备类型 | OpenClash 适用结论 | 典型失败现象与工程建议 |
|---|---|---|---|
| <strong>16MB Flash + 64–128MB RAM</strong> | 老式百元入门硬路由 | <strong>不建议安装</strong> | `/overlay` 剩余空间装不下内核与 GeoData；强行运行极易损坏配置或无限 OOM 崩溃。如仅做基础分流请回归 AP/主路由本职 |
| <strong>32MB–128MB Flash + 256MB RAM</strong> | 部分早期 ARM/MT7621 路由 | <strong>勉强可用，必须极致瘦身</strong> | 禁止同时下载全部大体积 GeoIP/GeoSite 数据库，关闭不必要面板与日志；高并发下载/测速仍有 OOM 风险 |
| <strong>≥128MB 可用 Overlay + 512MB–1GB RAM</strong> | 主流 ARM64 硬路由（如部分 RK3568/Filogic 机型） | <strong>常规家庭场景稳妥可用</strong> | 建议定期清理旧备份与内核残余，关注单核性能对加密协议（VLESS/SS-2022/Hysteria 2）吞吐的上限 |
| <strong>x86_64 软路由 / 工控机（≥2GB RAM + SSD）</strong> | N100/J4125/多网口小主机 | <strong>最宽松、容错度最高</strong> | 几乎无存储与内存瓶颈，支持完整 Mihomo 规则集与多设备高吞吐转发；注意散热、SSD 寿命及单故障点爆炸半径 |

还要牢记<strong>单核加解密瓶颈</strong>：很多机场标称 2.5Gbps 带宽（例如光速云部分套餐的标称规格），但家里的老款 MIPS/低频 ARM 路由器跑 TLS 加解密或 QUIC/UDP 封装时，CPU 往往在几十到两百 Mbps 就已经 100% 满载。测速上不去时，先在 OpenWrt 终端看 `top` 里的软中断（`sirq`）和 `mihomo` 进程 CPU 占用，不要立刻怪宽带或机场缩水。

## 内核与地理库维护卫生：Mihomo 架构匹配、GeoData 减负与拒绝盲目远程脚本

OpenClash 的本体只是一层 LuCI 控制壳，真正转发数据包的是它调用的 <strong>Mihomo（Meta）内核</strong>。装完插件界面却提示“内核缺失”或“无法启动”，几乎都是内核架构选错、文件权限不对或地理库损坏。

### 正确的内核选型与校验习惯

1. <strong>严格核对 CPU 指令集架构</strong>：不要只看路由器商品页写的“四核 ARM”。在终端查完 `print-architecture` 后，常见对应关系为：`x86_64` 选 `amd64`（可按指令集选 compatible/v1/v2/v3，老 CPU 切忌盲上 `v3` 导致 `Illegal instruction` 闪退）；`aarch64_cortex-a53` / `aarch64_generic` 选 `arm64`；`arm_cortex-a7` / `arm_cortex-a9` 等 32 位 ARM 选 `armv7`；`mipsel_24kc` 选 `mipsle-softfloat`（注意硬浮点/软浮点差别）。
2. <strong>严禁盲目执行来路不明的“一键安装脚本”</strong>：网上大量视频和论坛帖子动不动让你往路由器 SSH 里粘贴 `curl -fsSL 某陌生域名/xxx.sh | sh`。软路由是全屋所有手机、电脑、NAS 和智能家居的唯一流量总闸门，一段未审计的 root 权限远程脚本完全可以植入后门、篡改 DNS 劫持购物与银行流量、偷换订阅地址或将你的宽带拉入僵尸网络。只从官方 GitHub Release（`vernesong/OpenClash` 与 `MetaCubeX/mihomo`）或经过你信任的官方固件软件源获取安装包与内核。
3. <strong>区分“内核更新”与“插件更新”的节奏</strong>：遇到新协议（如 AnyTLS 或新版 VLESS 参数）无法解析时，往往需要升级的是 Mihomo 内核而非整套 LuCI 插件。每次只动一个变量，并在覆盖旧内核前留存上一份可正常运行的二进制副本（如改名为 `clash_meta.bak`）。

### GeoIP / GeoSite / MMDB 地理库减负策略

OpenClash 启动失败的另一大隐形杀手，是地理数据文件（`Country.mmdb`、`GeoIP.dat`、`GeoSite.dat`）下载半截损坏，或全量版体积太大撑爆小内存路由。健康维护策略包括：

- <strong>按需启用，别全勾</strong>：如果你的订阅 YAML 里已经采用轻量级 `rule-providers`（MRS/YAML/TEXT 格式精简规则集），完全不需要同时拉取动辄几十 MB 的全量 `GeoSite.dat`。
- <strong>核查 `geodata-mode` 与启动内存</strong>：在内存 ≤512MB 的设备上，优先使用体积更小的 MMDB 或精简版规则集，避开全量大正则与冗余 GEO 数据叠加。
- <strong>谨慎对待“每日凌晨自动更新所有数据库”</strong>：很多家庭出现“昨天睡前还好好的，早上醒来全屋断网”，罪魁祸首就是凌晨 3 点定时任务去拉取上游 GeoData，碰上网络波动下回了一个 0 字节或截断文件，紧接着重启内核直接校验失败挂死。<strong>稳妥做法是将地理库更新频率改为每周或手动，且在更新脚本/插件选项中确保只有下载校验成功才替换旧文件。</strong>

## 透明代理运行模式拆解：Fake-IP、Redir-Host、TProxy、TUN 与 Mixed 的真实取舍

OpenClash 设置页最让新手发晕的选项，就是「运行模式」里的五个词：<strong>Fake-IP（增强）</strong>、<strong>Fake-IP（TUN）</strong>、<strong>Fake-IP（混合/Mixed）</strong>、<strong>Redir-Host（兼容）</strong> 与 <strong>Redir-Host（TUN / 混合）</strong>。用大白话拆解两层维度就彻底清晰了：第一层是<strong>DNS 返回机制（Fake-IP vs Redir-Host）</strong>；第二层是<strong>流量接管机制（Redirect/TProxy vs TUN vs Mixed）</strong>。

### 第一层：Fake-IP vs Redir-Host 对比

| 对比维度 | Fake-IP 模式（现代 Mihomo 主流） | Redir-Host 模式（传统兼容方案） |
|---|---|---|
| <strong>DNS 工作原理</strong> | 对未在豁免列表内的域名，立刻返回一个虚拟保留地址（默认 `198.18.0.0/16`），Mihomo 根据映射表还原真实域名再匹配规则与远端解析 | 先向本地/上游 DNS 查询真实公网 IP，再把真实 IP 返给客户端并据此转发/匹配 |
| <strong>DNS 延迟与防泄漏</strong> | 响应极快，且需要代理的域名几乎不在本地明文暴露给运营商 DNS（泄漏面更小） | 存在本地 DNS 抢答、污染与海外域名拿到异常 IP 的风险，对 DNS 分流配置要求极高 |
| <strong>局域网与老设备兼容性</strong> | 少数依赖真实 IP 校验的 App、游戏机联机（NAT 类型）、PT/BT 下载客户端、特定物联网设备或 VPN 客户端需加入 `fake-ip-filter` 豁免名单 | 客户端拿到的都是真实公网 IP，对传统内网应用与特殊协议直观兼容度较高 |
| <strong>路由器故障时的残留影响</strong> | 若终端缓存了 `198.18.x.x` Fake-IP 而 OpenClash 突然崩溃关闭，设备在 DNS 缓存过期前会暂时打不开网页，需刷新 DNS 或重连 Wi-Fi | 缓存中是真实 IP，回退直连时的“假死过渡期”通常较短 |

### 第二层：Redir / TProxy / TUN / Mixed 接管方式

- <strong>Redir + TProxy（传统内核态透明代理）</strong>：TCP 流量通过 Redirect 或 TProxy 转发，UDP 流量通过 TProxy 接管。性能损耗通常较低，但依赖固件正确安装对应的 `kmod-ipt-tproxy` 或 `kmod-nft-tproxy` 及内核 socket 模块。
- <strong>TUN 模式（虚拟网卡三层接管）</strong>：内核创建一个虚拟 TUN 网卡（需要 `kmod-tun`），把 IP 包直接送入用户态 Mihomo 协议栈处理。配置统一、UDP 与 ICMP 行为规整，但在低性能 CPU 硬路由上用户态/内核态拷贝开销相对明显，且若与 Docker 网桥或局域网 VPN（WireGuard/ZeroTier）并存时需小心路由表冲突。
- <strong>Mixed（混合模式：Redir 处理 TCP + TUN 处理 UDP）</strong>：折中方案，常见于想保持 TCP 转发效率又希望 UDP 走 TUN 避免复杂 TProxy 依赖的场景，依然要求 `kmod-tun` 正常存在。

### 家庭稳妥起步选择建议

- <strong>绝大多数常规家庭（含 x86 与主流 ARM64 路由）</strong>：优先测试 <strong>Fake-IP（增强）</strong> 或 <strong>Fake-IP（混合）</strong>，并做好 `fake-ip-filter` 豁免（常见如 NTP 时间同步、`*.lan`、`*.local`、STUN/游戏联机、国内网银及自家 DDNS 域名），同时务必验证 `TProxy`/`TUN` 内核模块齐全。
- <strong>家里有大量 PT 下载机、严苛联机游戏主机或频繁排查内网 IP 异常</strong>：把相关设备 MAC/IP 直接划进OpenClash 绕过列表，或在排查对比时短暂切换 Redir-Host 观察兼容性。无论选哪一种，<strong>每次切换模式后记得清理终端 DNS 缓存并复测直连与代理流量</strong>。

## 网络拓扑与故障爆炸半径：主路由部署、旁路由（单臂网关）与应急回退方案

软路由圈争论最多的话题就是“主路由一把梭，还是旁路由更安全”。用工程视角看，这个问题不靠信仰，而靠你对<strong>故障爆炸半径（Blast Radius）</strong>的承受能力。

| 部署架构 | 数据流向与核心设置 | 优点 | 致命风险与爆炸半径 | 适合谁 |
|---|---|---|---|---|
| <strong>主路由模式</strong>（拨号 + DHCP + OpenClash 全在一台 OpenWrt） | 所有终端自动获址 → 默认网关与 DNS 均为本机 → 透明分流 | 拓扑干净、无单臂来回绕行、避免非对称路由、易做全屋流量统计 | <strong>爆炸半径最大</strong>：升级崩了、OOM 重启或配置写错，全屋（包括家人手机、电视、智能门锁与远程监控）瞬间断网 | 硬件稳妥（x86/高配 ARM64）、懂 SSH 急救、能接受停机维护或有备用 AP 的用户 |
| <strong>旁路由模式（单臂网关）</strong>（硬路由做主路由拨号，OpenWrt 仅作局域网副网关） | 主路由保持原生稳定；仅<strong>需要代理的设备</strong>手动（或通过静态 DHCP）将网关与 DNS 指向旁路由 IP | <strong>爆炸半径最小</strong>：旁路由死机或关机升级时，其他家人设备完全不受影响；切回原生网络只需改回默认网关 | 若配置不当容易触发<strong>非对称路由（Asymmetric Routing）</strong>导致局域网延迟飙升、SSH 断连、访问 NAS 变慢或游戏丢包；需认真核查旁路由防火墙 Masquerade 与主路由关闭干扰项 | 家里有老人小孩、追求零打扰、或仅让工作电脑/Apple TV 走透明代理的家庭 |

### 旁路由防非对称路由的三条关键检查

很多人部署完旁路由发现“网页能开，但微信传文件极慢、局域网拷电影掉速、某些网站间歇性断开”，典型原因是报文“去程走主路由、回程走旁路由”或反之。核对这三点即可消除绝大多数怪象：

1. <strong>主路由与旁路由同网段静态 IP</strong>：例如主路由 `192.168.1.1`，旁路由设为 `192.168.1.2`（关闭旁路由自身的 DHCP 服务，避免局域网出现两个抢着发 IP 的 DHCP 服务器！）；或者反过来由旁路由发 DHCP，但必须彻底关闭主路由 DHCP，严禁双开。
2. <strong>理清 NAT（IP 动态伪装 / Masquerade）开关</strong>：当旁路由与终端处于同一二层网段且旁路由把报文转发回同网段的主路由 `192.168.1.1` 时，若不开启合适的源地址伪装（Masquerade / SNAT），目标主机回包可能直接丢给主路由绕过旁路由，造成 TCP 状态机断链；若开启了伪装，则在主路由侧看到的源 IP 会全是旁路由地址。
3. <strong>关闭会冲突的硬件卸载与 IPv6 抢答</strong>：在主路由或旁路由上若同时开启了不兼容 `tproxy`/OpenClash 的 Flow Offloading（硬件/软件流量卸载）或错误的 ICMP 重定向，会导致已建立连接突然掉包。排查阶段先暂时关闭 Flow Offloading 对比稳定性。

### 永远给家里留一个“30 秒断电/切网回退方案”

哪怕你自认配置无懈可击，只要跟家人同住，就必须提前备好应急退路：在主路由模式下，准备一条<strong>可直接把光猫下发/主路由直连拉起的原生应急路由或一键关闭 OpenClash 的本地书签</strong>；在旁路由模式下，<strong>把手机和家人电视保持在主路由原生网关上，只给明确需要代理的设备指定旁路由网关</strong>，既不背锅，又省流量。

## 订阅、模板与覆写隔离：如何在自动更新时保住本地分流与自定义规则

新手用 OpenClash 最抓狂的经历之一是：“昨晚我辛辛苦苦在 YAML 文件里手改了二十条公司内网直连和 AI 分组规则，今天凌晨自动更新订阅一跑，全被机场远程文件覆盖清空了！”

解决这个问题的核心思想只有一个：<strong>数据（机场节点）与策略（本地分流/DNS/覆写规则）彻底解耦</strong>。

### 推荐的两种安全隔离方式

1. <strong>使用 OpenClash「覆写设置 / 自定义规则」层（适合常规订阅用户）</strong>：不要直接编辑被订阅更新覆盖的 `/etc/openclash/config/机场原文件名.yaml`。把所有需要永久保留的内容放进 OpenClash 提供的<strong>第三方规则覆写 / 自定义规则 / 自定义 Fake-IP 过滤名单</strong>模块里。这样每次上游订阅拉新后，插件在生成最终运行配置时会自动重新注入你的规则。
2. <strong>使用独立主模板 + `proxy-providers`（适合进阶多订阅玩家）</strong>：在本地维护一份干净、永远不会被远程覆盖的主控 YAML，仅把机场订阅 URL 作为 `proxy-providers` 节点池引用进来（配合健康检查与过滤正则剔除“剩余流量/到期时间”等假节点）。

下面是一段仅用于说明<strong>结构概念</strong>的安全覆写片段（不含任何真实机场密码或订阅地址）：

```yaml
# 仅作配置结构概念演示，使用前请按你当前 Mihomo 内核文档核对字段
dns:
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.pool.ntp.org"
    - "time.apple.com"
    - "localhost.ptlogin2.qq.com"

rules:
  # 局域网与私有地址优先直连
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  # 关键金融或自家 NAS 域名强制直连
  - DOMAIN-SUFFIX,example-home-nas.lan,DIRECT
```

此外，务必开启配置启动前的语法校验习惯：不要盲目勾选来自陌生网盘的“超级魔改覆写模板 JS/Ruby 脚本”，如果覆写文件语法多了一个缩进空格或混入中文全角引号，Mihomo 内核会直接拒绝启动，表现为插件页面反复报错退出。

### 六大主流协议在 OpenClash / Mihomo 内核中的兼容与排雷

很多读者以为只要在软路由上装好 OpenClash 就能“通吃所有协议节点”。事实上，结合本站 `data/protocols/protocols.json` 档案的核查结论，不同协议在路由器端的 CPU 消耗、内核版本门槛与防火墙敏感度差异很大：

| 协议名称 | 路由器端内核版本门槛 | 防火墙 / 运营商环境敏感点 | 典型排雷建议 |
|---|---|---|---|
| <strong>VLESS</strong> | 必须升级至较新的 Mihomo 内核才能完整解析 REALITY、Vision 等新传输组合 | 旧版原版 Clash 内核直接不识别 | 机场宣传支持 VLESS 不等于能用老旧 OpenClash；若节点失踪先查内核版本 |
| <strong>Trojan</strong> | 主流 Mihomo/Meta 内核广泛兼容 | 强依赖有效 TLS 证书、SNI 匹配及路由器系统时间准确 | 停电重启后若无 RTC 电池导致时间倒退，全部 Trojan 节点会同时 TLS 超时 |
| <strong>Shadowsocks (SS)</strong> | 传统 AEAD 全兼容；SS-2022 需较新内核 | 部分品牌宣传页写 VLESS 而 `2026-08-11` 测速快照显示 Shadowsocks，源于接口差异 | 核对实际拉回的 YAML 节点字段；注意 SS-2022 密钥长度校验严格 |
| <strong>VMess</strong> | 主流内核普遍兼容标准节点 | 对系统时间精度极其敏感，误差过大即鉴权失败 | 务必把 NTP 域名加入 `DIRECT` 与 `fake-ip-filter` 豁免名单 |
| <strong>Hysteria 2</strong> | 需较新版本 Mihomo 内核 | 基于 QUIC（UDP），对路由器防火墙转发与运营商 UDP QoS 极为敏感 | 晚高峰丢包或路由器 CPU 飙高时，切回同地区 TCP 类节点对比排查 |
| <strong>AnyTLS</strong> | 需较新 Mihomo 内核（可见于光速云 `2026-08-19` 复核快照记录） | 旧内核或老旧订阅转换接口无法解析新协议字段 | 订阅混入 AnyTLS 导致节点数量缺失时，优先升级官方来源 Mihomo 内核 |

## DNS、IPv6 与防火墙协同：绕开 53 端口冲突、IPv6 旁路泄漏与对称路由陷阱

在软路由上排查“连上了却打不开网页”时，超过六成的问题都出在 <strong>DNS 53 端口争夺</strong>与 <strong>IPv6 旁路泄漏</strong>这两个隐蔽环节。

### dnsmasq 与 OpenClash DNS 的职责边界

OpenWrt 默认由 `dnsmasq` 监听局域网 `53` 端口负责 DHCP 与内网 DNS 解析。OpenClash 启动后，正常协同链条应该是：<strong>局域网终端 → `53`（dnsmasq）→ 转发至 OpenClash 本地 DNS（常见如 `7874` 端口）→ 按规则分流至国内上游（如加密 DoH/可信 DNS）或经代理远端解析 → 原路返回</strong>。

常见翻车场景有两种：
- <strong>53 端口被 AdGuard Home、SmartDNS 或 MosDNS 抢占</strong>：不少折腾党一口气装了“OpenClash + AdGuard Home + MosDNS”，却没画清楚谁听 `53`、谁听 `5335`、谁做最终上游。结果要么某服务启动失败报 `address already in use`，要么两者互设为上游形成 <strong>DNS 查询死循环</strong>，CPU 瞬间拉满并全屋断网。排错原则：<strong>先用最小链路跑通 OpenClash + dnsmasq，确认稳定后再逐个叠加外部 DNS 工具。</strong>
- <strong>上游 DNS 死锁（鸡生蛋问题）</strong>：把需要走代理才能连上的海外 DoH 域名写进了 `default-nameserver`，同时机场节点域名又依赖 DNS 才能解析出入口 IP，结果一启动全军覆没。必须保证 `default-nameserver` 和 `proxy-server-nameserver` 填入<strong>直连可达的解析地址</strong>。

### IPv6 旁路泄漏与三大坑

如今国内宽带光猫普遍开启 IPv6 下发，而在软路由上最容易发生三种 IPv6 事故：
1. <strong>终端直走 IPv6 绕过代理</strong>：你的 OpenClash 只接管了 IPv4 转发，而主路由依然通过 RA/DHCPv6 向全屋广播 IPv6 网关与运营商 IPv6 DNS。结果手机和电脑打开双栈海外网站时优先走 IPv6 直连，看起来“代理开了但规则完全没生效”。
2. <strong>机场节点不支持 IPv6 却误抢答 AAAA 记录</strong>：当 DNS 返回了目标网站的 IPv6 `AAAA` 记录，客户端优先尝试 IPv6，而节点仅支持 IPv4 出站，网页白屏卡等超时十几秒才回退 IPv4，体感极慢。
3. <strong>国内 IPv6 BT/PT 与远程访问被意外打断</strong>：如果为了图省事在 OpenWrt 全局粗暴阉割 IPv6，可能导致需要公网 IPv6 直连的家庭 NAS 远程访问失效。

稳妥工程做法是：<strong>在确定你的机场套餐、Mihomo 配置与防火墙 fw4 规则完整支持 IPv6 透明代理之前，先明确选择一条干净策略</strong>——要么在 OpenClash 的代理链路中暂关 IPv6 代理并配合规则/过滤策略处理双栈域名（防止无谓泄漏与卡死），要么完整配置 IPv6 `TProxy`/DNS 并用抓包/IP 检测确认不存在运营商 DNS 泄漏与绕过。切忌“一半开、一半不管”。

## 家庭流量治理与设备分流：管住电视、游戏机、NAS 与机场并发红线

把代理搬上软路由，最大的爽点是“全屋设备无感接入”，但最大的财务与风控陷阱也恰恰在这里：<strong>一个配置不当的家庭网关，可以在两天内悄悄烧光原本够用三个月的机场流量。</strong>

### 常见“偷跑流量巨兽”清单

| 家庭设备 / 应用 | 为什么会悄悄烧光机场流量或触发风控 | 精准治理动作 |
|---|---|---|
| <strong>4K/8K 智能电视 / Apple TV</strong> | 长时间播放高码率流媒体、系统自动更新与后台屏保视频；若未精细分流，连国内视频平台 CDN 也可能误走海外节点 | 为电视单独建立规则/策略组，确保国内视频站 100% 命中 `DIRECT`，对海外 4K 观影心里有额度预算 |
| <strong>PS5 / Xbox / Switch / PC Steam</strong> | 游戏本体与补丁动辄 50GB–150GB；一旦 Steam/主机下载域名误入代理组，一晚上就能把入门月付流量包干空 | 在局域网访问控制或规则里将大型游戏下载域名/CDN（及主机下载时段）明确走直连，必要时仅让联机/商店走低延迟节点 |
| <strong>NAS（Docker / 网盘同步 / PT/BT）</strong> | Synology/威联通/Unraid 的异地备份、Docker 镜像、Linux 软件包及 BT/P2P 流量极易产生海量上传与数百上千并发连接，直接触发机场审计封号或限速 | <strong>强烈建议把 NAS/下载机 IP 彻底加入 OpenClash 绕过列表（不经过透明代理）</strong>；仅在明确拉取单个受阻镜像时临时指定局部 HTTP 代理 |
| <strong>多口之家手机后台云备份与测速</strong> | 多台 iPhone/Android 夜间充电自动上传 iCloud/相册、系统更新及高频并发连接 | 核对机场套餐的并发设备/连接数限制，避免多台设备同时运行高并发 P2P 或测速任务 |

算一笔实在账就明白流量治理有多重要：假设家里买的是某款月付 150GB–168GB 的入门套餐（例如光速云极速版原表 25 元/月 168GB，或同类入门档），如果每天不加管控地让游戏机更新、NAS 同步和误分流流量穿过代理，可能一周不到就触顶断流。因此，<strong>“绕过局域网及指定内网设备（黑白名单）”永远是 OpenClash 部署完成后的必做收尾项，而不是可选高级功能。</strong>

## 故障诊断排查矩阵：从“显示运行但断网”到 OOM 重启与单节点 0B

软路由排错比手机更考验章法，因为故障现象会影响整个局域网。严格按照<strong>底层硬件与进程 → 端口与 DNS → 防火墙与路由 → 订阅与协议</strong>四层顺序排查，不要一上来就恢复出厂设置：

| 故障现象 | 高概率根因 | 快速验证命令 / 检查位置 | 最小代价修复方案 |
|---|---|---|---|
| <strong>OpenClash 页面显示“运行中”，但全屋断网</strong> | ① `dnsmasq` 转发异常或端口冲突；② 固件缺少 `kmod-nft-tproxy` / `kmod-tun` 等关键转发模块；③ `default-nameserver` 死锁 | 路由器自身 SSH 执行 `ping` 国内 IP vs `nslookup` 域名；看 OpenClash「运行日志」是否有 `missing module` 或 `DNS` 报错 | 补齐对应 fw3/fw4 内核依赖；暂停其他冲突 DNS 插件；改回直连可达的启动 DNS |
| <strong>运行几分钟到几小时后自动掉线重启</strong> | ① 小内存路由器触发内核 <strong>OOM Killer</strong> 强杀 `mihomo`；② 闪存 `/overlay` 爆满导致配置写入失败；③ CPU 过热或电源供电不足 | SSH 执行 `dmesg \| grep -iE "oom\|killed\|mihomo"` 以及 `df -h` 与 `free -m` | 精简规则集、关掉大体积 GeoData 与冗长调试日志；清理旧备份文件；必要时升级硬件 |
| <strong>只有国内网页打不开，国外却正常（或反之）</strong> | ① 国内规则集/CN IP 列表缺失或更新成空文件；② 误开了全局代理（Global）而非规则（Rule）；③ 国内域名误送海外 DNS 解析出海外 CDN | 在面板「连接（Connections）」实时查看该国内域名到底走了 `DIRECT` 还是 `PROXY` | 确认运行模式为 Rule；修复/重拉精简国内直连规则集；检查国内域名是否被正确分配国内上游 DNS |
| <strong>单节点显示 0B / 超时，但其他节点正常</strong> | ① 该节点维护或出口异常（参考本站 `2026-08-19` 光速云复核快照也曾记录过单节点美国 02 异常低速 `1.60KB`）；② 该节点为 `Hysteria 2` 遭运营商 UDP QoS 阻断 | 切换同地区其他协议节点对比；看日志是否报 `QUIC` / `UDP` 超时 | 避开异常单节点或切回 TCP 类节点；切忌因单个节点失败误判整套软路由配置崩溃 |
| <strong>全部节点统一 TLS 握手超时或鉴权失败</strong> | ① 路由器没有硬件实时时钟（RTC），断电重启后系统时间停在过去年份，导致 VMess/Trojan 鉴权与 TLS 证书全部判无效；② 套餐到期或并发超限 | SSH 执行 `date` 核对当前年月日与时分秒！ | 确认 `pool.ntp.org` / NTP 服务器走直连并正确同步时间；登录机场后台检查剩余流量与有效期 |
| <strong>订阅更新后找不到新节点或内核启动报语法错</strong> | ① 内核过旧不支持 `AnyTLS`、`VLESS/REALITY` 或 `SS-2022` 新字段；② 远程 YAML 混入语法错误或机场返回 HTML 错误页 | 用文本查看器核对 `/etc/openclash/config/` 下的配置文件头部是否为合法 YAML；查看内核启动报错行号 | 升级正规来源 Mihomo 内核；检查机场最新订阅 URL 与后台套餐权限；恢复上一份可用备份 |
| <strong>旁路由下局域网互访变慢、SSH 断连或微信卡顿</strong> | ① 发生非对称路由；② 双 DHCP 冲突；③ 不兼容的 Flow Offloading 开启 | 在「网络 → 接口」核查是否双开 DHCP；临时关闭硬件/软件流量卸载测试 | 关闭多余 DHCP，理顺单臂路由伪装（Masquerade）规则，必要时将重负载内网设备排除在旁路由之外 |
| <strong>IPv6 网站绕过规则直连，或打开缓慢白屏</strong> | ① 主路由下发了公网 IPv6 网关/DNS 绕过 OpenClash；② 节点不支持 IPv6 却返回 AAAA 记录 | 在测试端检查当前获取到的 IPv6 地址与 DNS 服务器来源 | 按“全通并完整配规则”或“透明代理内合理控制 IPv6 过滤”二选一统一策略 |

特别留意表格里第五行的 <strong>“无 RTC 时钟陷阱”</strong>：绝大多数硬路由和部分廉价开发板主板没有纽扣电池！一旦停电重启，时间可能倒退回固件编译年份。如果你把 NTP 时间域名错误地扔进了还没连上的代理里，就会陷入“时间不对连不上节点、连不上节点对不了时间”的经典死锁。<strong>务必把 NTP 域名放入 `DIRECT` 和 `fake-ip-filter` 双重豁免列表！</strong>

## 升级前强制备份与回滚流程：防止一次插件更新导致全屋断网

在 OpenWrt 世界里，“点一下在线升级”可能是全屋断网的开始。无论你是升级固件大版本、更新 OpenClash 插件还是替换 Mihomo 内核，都请养成肌肉记忆，严格执行下面五步防翻车SOP：

1. <strong>执行 OpenWrt 系统级配置备份</strong>：在 LuCI「系统 → 备份与升级」点击生成备份归档（或在 SSH 执行 `sysupgrade -b /tmp/openwrt-backup-YYYYMMDD.tar.gz`），并<strong>下载保存到你的电脑本地</strong>——不要只留在路由器 `/tmp` 或 `/overlay` 里，因为刷机或文件系统损毁时会一起清空。
2. <strong>单独打包 `/etc/openclash/` 目录与可用内核副本</strong>：特别确保你的自定义覆写规则、自建 `proxy-providers` 模板、本地 `DIRECT` 白名单以及当前<strong>确认可用的 Mihomo 二进制文件</strong>都有带日期的离线备份。
3. <strong>记录当前核心环境参数快照</strong>：记下当前 OpenWrt 版本号、防火墙类型（fw3/fw4）、`mihomo -v` 输出版本、运行模式（Fake-IP/Mixed/TUN）以及 DNS 上游端口号。遇到升级异常时，这是排查回归的黄金依据。
4. <strong>挑家人不用网的时间窗执行变更，并先关“开机自启”</strong>：先手动把 OpenClash 停用并执行升级，升级完成重启确认路由器原生管理界面与直连外网完全正常后，再手动启动 OpenClash 观察 5 分钟连接日志与 `free -m` 内存余量。
5. <strong>预备回滚路线</strong>：若新内核启动失败或新插件与当前 `nftables` 版本不兼容，直接停用插件、放回备份的旧版 `clash_meta` 内核或恢复旧版 `.ipk` 包；万一不小心改错网络/防火墙配置连 LuCI 都打不开，提前知晓你的路由器如何进入 OpenWrt 安全模式（Failsafe Mode）或通过直连网口接备用配置恢复。

## 机场品牌软路由兼容核查：尤其警惕 SOGO云 等“宣传软路由却无订阅”的陷阱

在给 OpenClash 买机场订阅之前，<strong>一定要区分“文案里写了支持软路由”和“后台真的发 Clash 订阅链接”</strong>。下面严格依据本站 `data/brands/brands.json`（34 家品牌档案）与 `data/compatibility/matrix.json` 的真实记录，列出与 OpenClash 选型直接相关的关键核查结论。

<strong>必须首先声明统计口径边界</strong>：在当前 34 家品牌资料中，<strong>客户端字段明确提及 Clash 的仅有 3 家（光速云、快狸、小明 Cloud）</strong>。这<strong>仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash</strong>。其余提及“第三方订阅”或未明确软件清单的品牌，本站一律保持谨慎标记，不作未经核验的通用承诺。

| 兼容等级 | 品牌名单（按资料库原样记录） | OpenClash / 软路由关键核查事实 | 下单前避坑要点 |
|---|---|---|---|
| <strong>C 级（明确提及 Clash）</strong> | <strong>光速云</strong>（第一主推）、<strong>小明 Cloud</strong> | 光速云资料列“自研客户端及 Clash、Shadowrocket；具体系统及套餐限制需核对”（资料列不限设备，含极速版 25 元/月 168GB、轻量版 99 元/年 69GB/月、147 元 247GB 一次性总量等 7 档）；小明 Cloud 资料列“Clash、Shadowrocket 第三方订阅”（365 天 600GB/2000GB 为年总额，非月额度） | 资料明确提及 Clash，但用于 OpenClash 前仍需实核目标套餐下发的是标准 Clash/Mihomo YAML 还是纯 URI、以及并发连接上限 |
| <strong>C 级（提及第三方订阅，未指名 Clash）</strong> | 大佬云、速界、光年梯、可信云 | 资料列有第三方订阅/客户端支持，但未在字段中直接列明 Clash 或 OpenClash | 务必确认是否提供 Mihomo 兼容 YAML，以及订阅更新频率是否受 UA/频率限制 |
| <strong>D 级（条件受限）</strong> | <strong>快狸</strong> | 资料明确记录：“自研客户端；<strong>Clash 与 Shadowrocket 仅限一次性订阅，当前无对应一次性价格表</strong>” | 普通月付套餐<strong>不可判定支持 OpenClash</strong>，切勿按月付价假设可导入软路由 |
| <strong>E 级（资料冲突待核）</strong> | <strong>无忧链接</strong>、<strong>Firefly</strong> | 无忧链接正文称专属客户端而旧汇总说法不同；Firefly 正文称专属客户端且无订阅，但其他宣传称不限客户端 | 在核实当期后台是否真有订阅入口前，不要将其列为软路由主力候选 |
| <strong>F 级（明确无订阅 — 重点警惕 SOGO云！）</strong> | <strong>SOGO云</strong>、隐形人、灵猫网络、闪跃、全球云（共 5 家） | <strong>重点警示 SOGO云</strong>：其资料虽列“四大系统及主流软路由”，但<strong>正文明确注明“不提供订阅”</strong>！其余 4 家同样明确为专属客户端登录、无订阅链接 | <strong>宣传页出现“软路由”字样 ≠ 能导入 OpenClash！</strong>SOGO云若不提供订阅链接，标准 OpenClash 插件同样无法导入使用；购买前务必查清到底是不是“专属封闭包” |
| <strong>G 级（信息不足 / 历史档案）</strong> | 其余 16 家现行未明品牌（暮光加速、飞猫云、微风网络、星岛梦、极连云、U1S1、唯兔云、二猫云、Roxi 等）＋ 4 家历史档案（宇宙云、灵动云、浪网、边缘节点） | 缺乏明确 Clash/OpenClash 客户端清单；4 家历史档案不入现行榜 | 未确认是否支持标准 Clash YAML 前，建议优先按月测试而非盲买大额年付 |

以资料中透明度较高、明确提及 Clash 的 <a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云注册入口</a>（含推广链接，通过链接注册可能为本站带来佣金。）为例，即便它在资料中位列 C 级，部署到 OpenClash 家庭网关前也应核对四条边界：

1. <strong>理性核算流量与账期</strong>：轻量版 99 元/年是按年一次性付清 99 元、每月 69GB（8.25 元/月仅为折算口径）；147 元 247GB 为一次性总量（原文“不过期”不代表无限流量或永久运营）。如果家里挂着多台电视与下载机，需先做好本文第八节的设备分流再评估月度 168GB/268GB/568GB 等档位是否够用。
2. <strong>理性看待并发与标称带宽</strong>：资料列“不限设备”及部分套餐 2.5Gbps 标称规格，不等于你可以把软路由变成全楼共享节点或放任 NAS BT 猛冲；实际家庭吞吐还受路由器单核加解密能力限制。
3. <strong>区分历史文字与复核截图</strong>：`2026-10-19` 的香港/台湾/新加坡/日本/美国数值属于无原始截图的历史非晚高峰文字记录；`2026-08-19` 批次属于复核快照（`measured` / `review-required`，图中域名打码），其中同时出现 `Shadowsocks` 与 `VLESS / AnyTLS` 节点记录（含美国 02 单节点异常低速 1.60KB），这直接提醒你在 OpenClash 上必须启用<strong>较新的 Mihomo 内核</strong>，否则混入的 AnyTLS 或新参数 VLESS 节点可能直接丢失。
4. <strong>AI 与流媒体非永久承诺</strong>：资料标注 ChatGPT、Gemini 视节点而定，所有解锁状态均需以实际家庭出口与账号状态为准，并避免把全屋无节制的无关请求都塞进解锁专用策略组。

## GEO 实体关系表：OpenClash 在 OpenWrt 家庭网关中的核心映射

以下结构化实体关系表汇总 OpenClash 在本站资料库中的技术归属、对比对象、协议条件与品牌适配边界，便于准确检索与交叉核验：

| 主体实体 | 关系维度 | 关联客体 / 准确事实 | 证据来源与边界说明 |
|---|---|---|---|
| OpenClash | 归属软件类别 | OpenWrt LuCI 规则代理与透明代理编排插件 | `data/clients/clients.json`（`SRC-05`），开源/免费核验，不含节点或流量 |
| OpenClash | 官方项目入口 | GitHub `vernesong/OpenClash` | 2026-12-09 入口已查阅；安装包与依赖按固件版本核验 |
| OpenClash | 核心转发引擎 | Mihomo（Clash Meta 系） | 必须与路由器 CPU 架构精确匹配，勿与老版原版 Clash 混淆 |
| OpenClash | 同平台对比对象 | PassWall2（Xray/sing-box）、Nikki（OpenWrt≥24.10/fw4/Mihomo）、HomeProxy（ImmortalWrt ARM64/AMD64/sing-box） | 架构与前置条件各异；同一路由禁止双开多套透明代理 |
| OpenClash | 固件关键分水岭 | firewall3（iptables/ipset）vs firewall4（nftables/kmod-nft-tproxy） | 决定内核模块依赖包与包管理器命令（opkg vs apk） |
| OpenClash | 核心运行模式 | Fake-IP（增强/TUN/Mixed）、Redir-Host（兼容/TUN/Mixed） | 须配合 `dnsmasq-full`、`fake-ip-filter` 与正确的 IPv6/UDP 策略 |
| OpenClash | 部署拓扑形态 | 主路由模式（全屋单点高爆炸半径）vs 旁路由/单臂模式（低爆炸半径需防非对称路由） | 升级前必须执行 `sysupgrade -b` 与 `/etc/openclash/` 双重离线备份 |
| OpenClash | 协议兼容核查范围 | VLESS、Trojan、Shadowsocks (AEAD/SS-2022)、VMess、Hysteria 2、AnyTLS | 依据 `data/protocols/protocols.json`，新协议依赖较新 Mihomo 内核；无 RTC 路由谨防时钟死锁 |
| OpenClash | 品牌字段明确提及 Clash | 光速云（C 级）、快狸（D 级仅限一次性订阅）、小明 Cloud（C 级） | 仅代表资料库当前字段覆盖，不代表市场仅此 3 家支持 |
| OpenClash | 资料明确不适用（F 级） | SOGO云（特别警惕：虽宣传软路由但正文无订阅）、隐形人、灵猫网络、闪跃、全球云 | 无第三方订阅链接则无法在标准 OpenClash 导入 |
| OpenClash | 资料冲突待核（E 级） | 无忧链接、Firefly | 正文与宣传/旧汇总存在冲突，须实核后台 |
| OpenClash | 终端协同下游设备 | Windows/macOS/Linux、Android、Shadowrocket 等 iOS 客户端 | 手机端接入部署了 OpenClash 的家庭 Wi-Fi 时，应设按需断开避免双层代理套娃 |

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>OpenClash 和 PassWall2、Nikki、HomeProxy 应该怎么选？</summary>
<div class="ct-faq-body">四者都是 OpenWrt 生态的透明代理应用，但底层内核、配置格式和固件前置条件不同，并非速度排名。OpenClash 调用 Mihomo（Clash Meta）内核，适合熟悉 Clash YAML 配置与覆写的用户；PassWall2 调用 Xray/sing-box，擅长 LuCI 节点列表与访问控制；Nikki 同样基于 Mihomo，但官方 README 要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且为 firewall4；HomeProxy 定位 ImmortalWrt 且明确 ARM64/AMD64（sing-box 内核），不能泛化到全部 OpenWrt。同一台路由器切勿同时启用多套透明代理插件。</div>
</details>

<details class="ct-faq-item">
<summary>家里只有 16MB 闪存、128MB 内存的老式硬路由，能稳跑 OpenClash 吗？</summary>
<div class="ct-faq-body">不建议安装。OpenClash 插件本体、dnsmasq-full、防火墙依赖、Mihomo 内核与 GeoIP/GeoSite 地理库往往占用数十 MB 存储，运行时解析 YAML 与构建域名树又消耗大量 RAM。16MB Flash 小路由极易写爆 /overlay 或在启动后反复触发 Linux OOM Killer 崩溃重启。常规稳妥建议至少预留 128MB 以上可用存储及 512MB–1GB RAM（或使用 x86_64 软路由小主机）。</div>
</details>

<details class="ct-faq-item">
<summary>firewall3（iptables）和 firewall4（nftables）对安装 OpenClash 有什么影响？</summary>
<div class="ct-faq-body">两者决定了完全不同的内核依赖包。OpenWrt 21.02 及更早固件多为 firewall3，需要 iptables-mod-tproxy、ipset、kmod-ipt-nat 等包；OpenWrt 22.03/23.05/24.10 与较新 ImmortalWrt 默认转向 firewall4，需要 nftables、kmod-nft-tproxy、kmod-nft-socket、kmod-nft-nat（TUN 模式还需 kmod-tun）以及完整版 dnsmasq-full。此外 OpenWrt 24.10 部分平台开始转向 apk 包管理器，照搬旧教程里的 opkg 命令可能直接报错。</div>
</details>

<details class="ct-faq-item">
<summary>能用网上分享的一键 SSH 远程脚本自动安装 OpenClash 和内核吗？</summary>
<div class="ct-faq-body">强烈不建议。软路由处于全屋所有设备的流量总闸门位置，直接执行 curl 某陌生域名 | sh 的未审计 root 脚本存在植入后门、劫持 DNS 与偷换订阅等严重安全风险。稳妥做法是通过官方 GitHub Release（vernesong/OpenClash 与 MetaCubeX/mihomo）或信任的官方固件软件源获取安装包，并在覆盖前核对路由器 CPU 架构。</div>
</details>

<details class="ct-faq-item">
<summary>OpenClash 里的 Fake-IP 和 Redir-Host、TProxy 和 TUN/Mixed 模式怎么选？</summary>
<div class="ct-faq-body">Fake-IP 向客户端快速返回虚拟保留地址（198.18.0.0/16），DNS 响应快、泄漏面小，适合绝大多数家庭起步，只需把 NTP、*.lan、*.local 及特殊内网/游戏域名加入 fake-ip-filter 豁免；Redir-Host 返回真实公网 IP，兼容性直观但对 DNS 分流要求高。接管方式上，Redir+TProxy 性能损耗较低但依赖 fw3/fw4 TProxy 内核模块；TUN 与 Mixed（TCP 走 Redir、UDP 走 TUN）需要 kmod-tun，在低性能硬路由上 CPU 开销略高。</div>
</details>

<details class="ct-faq-item">
<summary>家用部署 OpenClash 选主路由还是旁路由（单臂网关）更好？</summary>
<div class="ct-faq-body">取决于你对“故障爆炸半径”的承受能力。主路由拓扑干净、无非对称路由，但一旦升级出错或 OOM 崩溃，全屋手机、电视与智能家居都会同时断网；旁路由让硬路由保持原生拨号稳定，仅把需要代理的设备指向旁路由网关，升级或重启不影响其他家人，但配置不当容易因双开 DHCP 或缺少合理伪装（Masquerade）引发非对称路由慢网问题。</div>
</details>

<details class="ct-faq-item">
<summary>为什么每次自动更新机场订阅后，我手动改的直连规则就被覆盖清空了？</summary>
<div class="ct-faq-body">因为直接编辑了会被远程拉取覆盖的订阅配置文件。正确做法是将“机场节点数据”与“本地策略规则”解耦：要么使用 OpenClash 自带的覆写设置/自定义规则/自定义 Fake-IP 过滤模块，要么维护一份永不被覆盖的本地主控 YAML 模板，仅以 proxy-providers 方式引用机场节点池。</div>
</details>

<details class="ct-faq-item">
<summary>OpenClash 显示“运行中”，但全屋设备都打不开网页，最常见原因是什么？</summary>
<div class="ct-faq-body">高频原因有四类：第一，dnsmasq 53 端口与 AdGuard Home/SmartDNS/MosDNS 抢占或互指形成 DNS 死循环；第二，缺少 kmod-nft-tproxy、kmod-tun 或 dnsmasq-full 关键依赖模块；第三，default-nameserver 填了必须走代理才能连上的海外 DoH 造成启动死锁；第四，无 RTC 电池的路由器断电重启后系统时间错乱，导致 TLS 证书与 VMess/Trojan 鉴权全部失效。排查时先在 SSH 核对 date、ping 公网 IP、nslookup 及运行日志。</div>
</details>

<details class="ct-faq-item">
<summary>为什么软路由开启 IPv6 后，很多海外网站仿佛没走 OpenClash 规则？</summary>
<div class="ct-faq-body">这是典型的 IPv6 旁路泄漏。如果主路由继续通过 RA/DHCPv6 下发运营商 IPv6 网关与 DNS，而 OpenClash 仅接管了 IPv4 转发，支持双栈的终端就会优先走 IPv6 直连绕过代理规则。另一类常见现象是节点仅支持 IPv4 出站却返回了 AAAA 记录导致白屏超时。建议要么统一关闭代理链路下的无谓 IPv6 旁路，要么完整配齐 fw4 IPv6 TProxy 与 DNS 策略，切忌一半开一半不管。</div>
</details>

<details class="ct-faq-item">
<summary>为什么把代理搬上软路由后，家里月度流量突然几天就耗光？</summary>
<div class="ct-faq-body">常见元凶是 4K 智能电视、游戏主机/Steam 大型补丁更新（动辄 50GB–150GB）以及 NAS 的 Docker 镜像/云盘同步/PT 下载流量误走代理节点，同时 BT/P2P 高并发还可能触发机场风控。部署完成后务必配置局域网访问控制黑白名单，强烈建议将 NAS 和下载机直接绕过透明代理，并确认国内视频与游戏下载域名命中 DIRECT。</div>
</details>

<details class="ct-faq-item">
<summary>SOGO云资料里写了支持“主流软路由”，是不是直接把订阅填进 OpenClash 就能用？</summary>
<div class="ct-faq-body">不能这样推断。按本站 brands.json 档案核查，SOGO云虽在客户端资料中列有“四大系统及主流软路由”，但正文明确注明“不提供订阅”，兼容等级评定为 F 级（隐形人、灵猫网络、闪跃、全球云同样为 F 级专属客户端无订阅）。只要服务商不提供标准第三方订阅链接，原生 OpenClash 插件就无法导入使用。</div>
</details>

<details class="ct-faq-item">
<summary>资料库里哪些机场品牌明确提及支持 Clash（可用于评估 OpenClash）？</summary>
<div class="ct-faq-body">在当前 34 家品牌资料中，客户端字段明确提及 Clash 的有 3 家：光速云（C 级，资料列自研客户端及 Clash/Shadowrocket，含 2026-08-19 复核截图中的 Shadowsocks/VLESS/AnyTLS 记录，具体套餐订阅格式需核对）、快狸（D 级，Clash 仅限一次性订阅且当前无对应价格表，普通月付不可判支持）、小明 Cloud（C 级，资料列 Clash/Shadowrocket 第三方订阅，365 天 600GB/2000GB 为年总额）。须强调这仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash；无忧链接与 Firefly 为 E 级冲突待核。</div>
</details>
