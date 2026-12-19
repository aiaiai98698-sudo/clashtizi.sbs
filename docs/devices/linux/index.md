---
seoTitle: "Linux 代理客户端与桌面/主机适配指南"
description: "整理Clash Verge Rev、v2rayN、FlClash、v2rayA与sing-box在Linux桌面及无头环境下的发行版与权限要点。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "Linux"
evidenceStatus: "基于客户端知识库 SRC-05，非全版本实测"
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Linux 桌面版应该选 Clash Verge Rev、FlClash、v2rayN 还是 Hiddify？","acceptedAnswer":{"@type":"Answer","text":"按你现有的配置格式与跨端需求决定：已有 Clash/Mihomo YAML 订阅并偏好经典桌面界面，可优先考察 Clash Verge Rev、FlClash 或 Clash Mi；需要同时管理 Xray 与 sing-box 多核心节点，适合看 v2rayN（Linux 版）；如果同时使用 Windows、macOS、Android、iOS 和 Linux 想尽量统一配置习惯，可考察 Hiddify、Karing、FlClash 或 Clash Mi。以上均为开源/免费核对项目，具体包与版本以官方仓库为准。"}},{"@type":"Question","name":"没有图形界面（SSH-only）的 Linux 服务器能装 Clash Verge Rev 吗？","acceptedAnswer":{"@type":"Answer","text":"不合适。Clash Verge Rev、FlClash、Clash Nyanpasu 等属于桌面图形客户端，依赖 GUI 图形库与桌面环境。无头服务器、NAS 或纯终端开发机应优先选择 Web 管理客户端（如 v2rayA，结合 SSH 端口转发访问）或使用独立的命令行核心二进制程序（如 Mihomo / sing-box）搭配 systemd 服务运行。"}},{"@type":"Question","name":"下载 Linux 客户端前怎么区分 amd64、x86_64 和 arm64 安装包？","acceptedAnswer":{"@type":"Answer","text":"在终端执行 uname -m 即可确认：显示 x86_64 时对应下载 x86_64 或 amd64 包（两者同一架构不同命名）；显示 aarch64 时对应下载 arm64 或 aarch64 包（常见于树莓派 64 位系统、ARM 云服务器）；两者不可混装，否则会报 Exec format error。发行版包格式同样要对应：Debian/Ubuntu 选 .deb，Fedora/RHEL 选 .rpm，跨发行版试跑可选 AppImage。"}},{"@type":"Question","name":"为什么我在 Linux 客户端开启了代理，但终端里 git clone、curl 或 docker pull 还是连不上？","acceptedAnswer":{"@type":"Answer","text":"因为桌面系统代理（GNOME/KDE 设置）只被浏览器和部分图形应用读取，终端命令行工具和后台守护进程默认不读取它。对于 curl/git 等 CLI 工具，需在终端按需设置 http_proxy、https_proxy、all_proxy（建议 socks5h://）以及内网排除 no_proxy；对于 dockerd 拉取镜像，则需按 Docker 官方文档通过 systemd drop-in 单独配置，或审慎使用已排除容器网段的 TUN 模式。"}},{"@type":"Question","name":"Linux 上配置代理，可以直接复制网上的 curl | sudo sh 一键脚本吗？","acceptedAnswer":{"@type":"Answer","text":"强烈不建议。不明来源的一键脚本通常以完整 root 权限执行，存在供应链投毒、篡改系统认证/sudoers、植入后门以及无法彻底卸载回滚的风险。正确做法是从官方 GitHub Release 或可信发行版源下载，核对校验和，并通过最小权限原则（专用非登录用户 + AmbientCapabilities=CAP_NET_ADMIN）或正规包管理器部署。"}},{"@type":"Question","name":"为什么在跑着 Docker 的 Linux 机器上开启 TUN 或透明代理容易导致容器断网？","acceptedAnswer":{"@type":"Answer","text":"因为 Docker 会维护自己的 docker0 / br-* 网桥及 iptables/nftables 转发与 NAT 规则。若代理开启了全局 TUN 或透明代理却未排除容器网段（如 172.16.0.0/12）及本机回环，容器间互访与容器 DNS 查询会被劫持进代理隧道，同时如果防火墙默认策略拒绝 FORWARD 或发生 nftables/iptables-legacy 混用，就会出现大面积超时。建议开发机优先使用按需系统代理/环境变量而非全局透明代理。"}},{"@type":"Question","name":"无头服务器上管理 v2rayA 或 Mihomo 的 external-controller 安全吗？","acceptedAnswer":{"@type":"Answer","text":"只有在严格加固后才安全。绝对不要把 Mihomo 的 external-controller 裸绑到 0.0.0.0:9090 或不设强随机 secret，也不要将 v2rayA 管理端口（默认 2017）无认证暴露到公网，否则攻击者可能窃取订阅链接、篡改分流规则或盗用流量。推荐做法是让控制端严格绑定 127.0.0.1，由管理员通过 ssh -N -L 本地端口转发到自己电脑的浏览器安全访问。"}},{"@type":"Question","name":"SOGO云、隐形人等品牌写着支持多系统，能在我的 Linux 服务器上直接用订阅吗？","acceptedAnswer":{"@type":"Answer","text":"按本站 data/brands/brands.json 档案，隐形人、灵猫网络、SOGO云、闪跃、全球云均属于 F 级（专属客户端，不提供第三方订阅链接）。尤其 SOGO云虽然资料列四大系统及主流软路由，但正文已注明不提供订阅。此外快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅且当前无对应一次性价格表；无忧链接与 Firefly 为 E 级描述冲突待核。Linux 用户下单前务必先确认能否导出通用订阅链接，以及是否存在匹配架构的原生包。"}},{"@type":"Question","name":"本站档案里有哪些机场明确在客户端字段写了支持 Clash？","acceptedAnswer":{"@type":"Answer","text":"在当前 34 家品牌档案中，客户端字段明确提及 Clash 的有 3 家：光速云（C 级，含推广链接，通过链接注册可能为本站带来佣金）、快狸（D 级，仅限一次性订阅且当前无一次性价格表）、小明 Cloud（C 级，需注意区分月付档与 365 天总量档）。必须强调：该数字仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash；同时所有在售状态均为 unverified_live，实际以面板说明为准。"}},{"@type":"Question","name":"为什么 FlClash 和 Clash Party（Mihomo Party）在旧教程里的 GitHub 地址和现在不一样？","acceptedAnswer":{"@type":"Answer","text":"因为上游开源项目出现过仓库迁移或更名。根据本站 SRC-05（2026-12-09）核对记录：FlClash 原仓库 chen08209/FlClash 访问会跳转至 concord-net/FlClash；原 Mihomo Party 项目已采用 Clash Party 名称（仓库 mihomo-party-org/clash-party），旧名仅保留作别名识别。下载前请认准最新官方仓库入口，谨防同名山寨镜像。"}},{"@type":"Question","name":"在 Linux 上导入 VMess 或 Trojan 节点全部超时，除了网络被封还有什么常见原因？","acceptedAnswer":{"@type":"Answer","text":"重点检查系统时钟与协议版本。根据本站 protocols.json 档案，VMess 对系统时间精度非常敏感，Trojan 依赖有效 TLS 证书与准确时间，若虚拟机休眠恢复或无头主机未开启 NTP 时间同步（可通过 timedatectl status 检查），会导致全量鉴权或 TLS 握手失败。此外若订阅混入 AnyTLS（如 2026-08-19 需复核快照记录）或 SS-2022，较旧核心也可能无法识别节点。"}},{"@type":"Question","name":"在 Linux 修改路由表、防火墙或透明代理出错导致断网，应该按什么顺序回滚？","acceptedAnswer":{"@type":"Answer","text":"建议遵循六步干净回滚：先停止代理守护服务或退出 GUI 进程；撤除当前 Shell 代理环境变量（proxy_off）；将 GNOME/KDE 系统代理切回直连模式；用 ip -br addr 和 ip rule 检查并清除残余 TUN 接口与策略路由表，必要时对照变更前快照复原 nftables/iptables；确认 resolvectl 指向正常上游 DNS 而非已退出的本地监听端口；最后测试直连访问确认恢复。"}}]}
---
# Linux 代理客户端与桌面/主机适配指南

整理Clash Verge Rev、v2rayN、FlClash、v2rayA与sing-box在Linux桌面及无头环境下的发行版与权限要点。

## Linux 资料收录客户端清单（共 10 款）

| 客户端 | 关联内核 | 授权提示 | 重点研究方向 |
|---|---|---|---|
| [Clash Verge Rev](/clients/clash-verge-rev/) | Mihomo | 开源/免费核对 | Mihomo、Clash YAML、系统代理与TUN |
| [v2rayN](/clients/v2rayn/) | Xray / sing-box | 开源/免费核对 | 多核心、节点管理与配置格式 |
| [FlClash](/clients/flclash/) | 详见档案 | 开源/免费核对 | 跨平台规则管理与Clash配置 |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | 详见档案 | 开源/免费核对 | 桌面配置增强、内核与迁移 |
| [Hiddify、Hiddify App](/clients/hiddify/) | Xray / sing-box | 开源/免费核对 | 跨平台多协议及配置导入 |
| [Karing](/clients/karing/) | sing-box | 开源/免费核对 | 多订阅、路由规则与sing-box生态 |
| [Clash Mi](/clients/clash-mi/) | Mihomo | 开源/免费核对 | 跨平台Mihomo与YAML配置 |
| [Mihomo Party、Clash Party](/clients/clash-party/) | 详见档案 | 开源/免费核对 | 项目更名、配置迁移及覆写 |
| [v2rayA](/clients/v2raya/) | Xray | 开源/免费核对 | Web管理、Linux主机及透明代理 |
| [sing-box for Desktop、SFW、SFL（名称按发行版核实）](/clients/sing-box-desktop/) | 详见档案 | 开源/免费核对 | 官方桌面客户端与核心程序区分 |

## 购买与安装前核对要点

- 确认发行版系（Debian/Ubuntu、Fedora/RHEL、Arch）与 CPU 架构
- 区分 AppImage、DEB、RPM 与二进制核心，不可混用安装包
- 无图形界面环境优先使用服务模式或 Web UI 管理（如 v2rayA）
- 修改系统代理或 iptables/nftables 路由规则前保留回滚脚本

## 下一步行动

- 前往 [订阅兼容性检查器](/tools/compatibility-check/) 核对你选定的机场与套餐权限
- 需要同时配置多端？使用 [多设备组合适配规划](/devices/multiple-devices/)
- 遇到导入失败或节点超时？打开 [交互式故障诊断](/diagnostics/)

## Linux 场景分层：桌面发行版、无头服务器、WSL2 与软路由的根本差异

在 Linux 上选代理客户端，最容易踩的坑是「把桌面教程照搬到服务器上，或者把 OpenWrt 固件插件和通用 Linux 发行版混为一谈」。和移动端封闭生态不同，Linux 既是工程师日常办公的桌面工作站，也是运行 Docker、数据库和自动化构建的无头服务器，还经常以 WSL2 虚拟化形态嵌套在 Windows 里。不同运行环境的权限边界、网络栈结构与故障恢复成本完全不同。

| 运行场景 | 典型发行版 / 环境 | 图形界面（GUI） | 推荐流量接管方式 | 最易踩的工程坑 |
|---|---|---|---|---|
| <strong>Linux 桌面工作站</strong> | Ubuntu / Debian / Fedora / Arch / Linux Mint | 有（GNOME / KDE / Sway 等） | 系统代理 + 按需 TUN；终端单独按需配置 `http_proxy` | 桌面环境只管浏览器，忽略 `git`/`curl`/Docker；Wayland/WebKit 依赖缺失 |
| <strong>无头服务器 / 开发机 / NAS</strong> | Debian Server / Ubuntu Server / Rocky Linux / AlmaLinux | 无（仅 SSH 终端） | `systemd` 守护核心 + SSH 隧道访问 Web UI，慎用全局透明代理 | 裸露控制端口到 `0.0.0.0`；一键脚本篡改系统；误改路由表导致 SSH 断连失联 |
| <strong>Windows WSL2 子系统</strong> | WSL2 内的 Ubuntu / Debian 等 | 默认无（可选 WSLg） | 优先复用宿主机本地代理端口（按 NAT 或 Mirrored 模式核对） | 在 WSL2 里误填 `127.0.0.1` 指向子系统自身而非宿主机，或宿主机防火墙拦截 |
| <strong>软路由专属固件</strong> | OpenWrt / ImmortalWrt（router 分类） | Web LuCI 界面 | OpenClash、PassWall2、Nikki、HomeProxy | 与通用 Linux 桌面包不通用；须核对内核版本、`firewall4` 及设备架构 |

先明确自己属于上面哪一行，再谈软件和机场选择，能直接避开九成以上的「装完启动不了」与「配完 SSH 掉线」事故。

## CPU 架构、发行版系与安装包形态核对（避免混装崩溃）

很多 Linux 新手在 GitHub Releases 页面看到十几二十个下载资产就随意挑了第一个，结果安装后提示 `Exec format error` 或 `cannot execute binary file`。下载任何安装包前，只需在终端执行三条只读确认命令即可锁定机器画像：

```bash
uname -m
dpkg --print-architecture 2>/dev/null || rpm --eval '%{_arch}' 2>/dev/null
cat /etc/os-release | head -n 5
```

- <strong>`x86_64` / `amd64`</strong>：绝大多数 Intel/AMD 台式机、笔记本和主流云主机架构，二者是同一指令集的不同命名习惯（Debian/Ubuntu 习惯叫 `amd64`，Fedora/Arch/内核习惯叫 `x86_64`）。
- <strong>`aarch64` / `arm64`</strong>：树莓派（64 位系统）、ARM 开发板、部分 ARM 云服务器以及 Apple Silicon 上的 Linux 虚拟机。切记不能把 `amd64` 安装包塞进 `arm64` 主机。
- <strong>`armv7l` / `armhf`</strong>：老旧 32 位 ARM 设备，现代图形客户端大多不再提供此架构构建包，通常只能尝试对应轻量二进制核心。

确认架构之后，还要区分 Linux 的五种常见分发形态：

| 安装包形态 | 典型适用发行版 | 优点 | 常见坑点与核对重点 |
|---|---|---|---|
| <strong>`.deb` 原生包</strong> | Debian、Ubuntu 及其衍生版 | 与 `apt` 依赖解析结合较好，卸载干净，自动生成桌面入口 | 需留意 Debian 稳定版较旧的 `libwebkit2gtk` 或 `glibc` 版本是否满足要求 |
| <strong>`.rpm` 原生包</strong> | Fedora、RHEL、openSUSE 等 | 原生 `dnf`/`rpm` 管理，系统路径与权限清晰 | 不同大版本 Fedora/RHEL 间动态库 ABI 可能有差异，避免强行忽略依赖安装 |
| <strong>`AppImage` 单文件</strong> | 跨发行版通用桌面 | 无需安装即可试跑，方便同时保留新旧版本对比回滚 | 常缺少 `libfuse2`/FUSE 依赖报错，或需要 `chmod +x`；自带沙盒偶尔在无特权容器失败 |
| <strong>`.tar.gz` 二进制核心</strong> | 所有架构、无头服务器、容器 | 体积小、无 GUI 依赖、最适合搭配 `systemd` 长期守护 | 不含图形界面，需自行管理配置文件路径、权限边界、日志轮转与重启策略 |
| <strong>发行版仓库 / AUR</strong> | Arch Linux / Manjaro 等 | 与滚动更新系统耦合紧密，升级方便 | 第三方维护的构建脚本必须人工审阅来源和 `PKGBUILD`，防供应链篡改 |

特别提醒一个容易混淆的概念：<strong>`sing-box` 二进制核心</strong>与 <strong>`sing-box for Desktop` 图形客户端</strong>并不是同一个文件；同样，<strong>Mihomo 内核</strong>与 <strong>Clash Verge Rev / Clash Mi</strong> 也不是一回事。在无头服务器上强行解压带图形界面依赖的桌面包，只会收获一串缺失 `libgtk`/`DISPLAY` 的报错。

## 10 款 Linux 收录客户端全景横向对比（基于 SRC-05 档案）

依据本站客户端知识库（`SRC-05`，核对说明日期 `2026-12-09`，标注待发布前逐项复核），Linux 平台共收录 <strong>10 款</strong>客户端档案（与本站 Linux 设备导航页清单完全一致）。下表严格提取自 `data/clients/clients.json`，不编造未核实的协议表或性能跑分。

| 客户端（含常见别名） | 官方来源入口（SRC-05 核对） | 关联内核 / 格式记载 | 授权提示 | 资料定位与架构提醒 |
|---|---|---|---|---|
| Clash Verge Rev | <a href="https://github.com/clash-verge-rev/clash-verge-rev" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | Mihomo；Clash YAML / YAML | 开源/免费核对 | 桌面图形客户端；原资料记录支持系统代理、规则与 TUN |
| v2rayN | <a href="https://github.com/2dust/v2rayN" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | Xray / sing-box；sing-box 格式 | 开源/免费核对 | 跨 Windows/macOS/Linux 多核心节点管理；具体协议按选用核心核对 |
| FlClash | <a href="https://github.com/concord-net/FlClash" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | 基于 ClashMeta（档案 `cores` 字段留空，说明已载明） | 开源/免费核对 | 跨四平台规则管理；原仓库 `chen08209/FlClash` 访问跳转至现址，留意旧教程识别 |
| Clash Nyanpasu | <a href="https://github.com/LibNyanpasu/clash-nyanpasu" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | 原资料记录桌面配置管理及多内核 | 开源/免费核对 | 桌面配置增强、内核管理与迁移；各平台发行资产以版本为准 |
| Hiddify（Hiddify App） | <a href="https://github.com/hiddify/hiddify-app" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | Xray / sing-box；sing-box 格式 | 开源/免费核对 | 五平台全覆盖、多协议及配置导入；Linux 发行包以对应版本为准 |
| Karing | <a href="https://github.com/KaringX/karing" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | sing-box；说明支持 Clash/sing-box 路由规则 | 开源/免费核对 | 五平台多订阅整合、路由规则与 sing-box 生态 |
| Clash Mi | <a href="https://github.com/KaringX/clashmi" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | Mihomo；YAML | 开源/免费核对 | 五平台 Mihomo 与 YAML 统一配置 |
| Mihomo Party（Clash Party） | <a href="https://github.com/mihomo-party-org/clash-party" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | 详见档案（注意项目更名记录） | 开源/免费核对 | 核验时项目已采用 Clash Party 名称，旧名保留作别名；Linux 包按发行版核对 |
| v2rayA | <a href="https://github.com/v2rayA/v2rayA" rel="noopener noreferrer" target="_blank">GitHub 仓库</a> | Xray 系核心 | 开源/免费核对 | <strong>Web 管理客户端</strong>；面向 Linux 主机、部分路由与网关，支持透明代理（按文档核对） |
| sing-box for Desktop（SFW/SFL） | <a href="https://sing-box.sagernet.org/clients/" rel="noopener noreferrer" target="_blank">官方客户端目录</a> | 官方 Desktop 入口（名称按发行版核实） | 开源/免费核对 | 官方桌面客户端；注意与命令行核心程序 `sing-box` 明确区分 |

### Linux 场景化选型决策矩阵

| 你的真实工作流 | 优先考察方案 | 选型理由与关键注意 |
|---|---|---|
| Ubuntu/Fedora 桌面日用 + 已有 Clash/Mihomo 订阅 | Clash Verge Rev、FlClash、Clash Mi | 图形界面成熟，对 YAML 规则组友好；留意项目更名（如 Clash Party）及仓库跳转（如 FlClash） |
| 同时有 Windows/macOS/Android/iOS 想统一配置习惯 | Hiddify、Karing、FlClash、Clash Mi | 跨平台布局一致，减少在不同软件间重学规则语法的摩擦 |
| 需要同时管理 Xray 与 sing-box 多核心节点 | v2rayN（Linux 桌面）、Hiddify | 适合多订阅混用与节点级调试；按实际选用核心核对协议支持 |
| 无图形界面 Linux 服务器 / 家庭迷你主机 / NAS | v2rayA（Web UI）或 `sing-box` / `Mihomo` 纯核心 + `systemd` | 无需桌面环境，可配合 SSH 本地端口转发安全管理，内存占用更可控 |
| 重度依赖容器、Kubernetes 或开发测试机 | 系统代理/环境变量按需启用（非全局 TUN） | 最大限度避免透明代理规则劫持容器网桥或污染宿主机路由表 |

## 流量接管三大机制对比：系统代理、Shell 环境变量与 TUN/透明代理

在 Linux 上，「明明客户端显示已连接，但终端 `curl` 或 `git clone` 依然超时」是排名第一的高频困惑。根源在于 Linux 的网络流量接管分为三个完全不同的层次，互不等价。

| 对比维度 | 桌面系统代理（GNOME/KDE） | Shell 环境变量（`http_proxy` 等） | TUN 虚拟网卡 / 透明代理（TPROXY） |
|---|---|---|---|
| <strong>工作原理</strong> | 写入桌面环境配置（如 GNOME `gsettings`），告知支持的应用走本地端口 | 进程启动时读取环境变量决定是否把请求发往本地代理端口 | 内核态建立虚拟网卡或防火墙规则，劫持全部/指定网段三层/四层流量 |
| <strong>浏览器 / Electron 覆盖</strong> | 较好（Firefox/Chrome/部分桌面软件读取） | 部分支持 | 全部覆盖 |
| <strong>`curl` / `git` / `wget` / `pip`</strong> | <strong>默认不读取</strong> | 较好（绝大多数 CLI 工具支持） | 全部覆盖 |
| <strong>Docker daemon / `apt` / `dnf`</strong> | <strong>不读取</strong> | 通常<strong>不读取</strong>普通用户变量（需系统级服务配置） | 覆盖（但极易与网桥/路由规则冲突） |
| <strong>UDP / ICMP / 非 HTTP 协议</strong> | 不支持（多为 HTTP/SOCKS 应用层） | 取决于应用是否识别 `all_proxy=socks5h://` | 支持（依赖核心配置与内核支持） |
| <strong>所需系统权限</strong> | 普通用户即可 | 普通用户即可 | 需 `CAP_NET_ADMIN` / `root` 或服务模式提权 |
| <strong>故障影响面与恢复难度</strong> | 极低，关掉开关即恢复 | 极低，关闭当前终端即失效 | <strong>高</strong>，规则残留可能导致全机断网或 SSH 失联 |

### GNOME / KDE 系统代理与 Shell 环境变量的正确姿势

对于日常桌面开发者，最稳妥且副作用最小的组合是：<strong>桌面系统代理只管浏览器，终端用可开关的 Shell 函数按需注入环境变量，绝对不要把全局代理写死在 `/etc/environment` 里</strong>。

需要特别注意环境变量的<strong>大小写兼容</strong>与 <strong>`no_proxy` 内网回环排除</strong>：某些老牌 CLI 工具只认小写 `http_proxy`，某些 Go/Java/Python 库只认大写 `HTTP_PROXY`；而如果漏掉 `no_proxy`，你在终端访问本地开发服务 `localhost:3000`、`127.0.0.1`、公司内网 `10.x.x.x` 甚至 Docker 注册中心时，流量都会被错误地绕进代理核心再被拒绝。

```bash
# 概念示例：写入个人 ~/.bashrc 或 ~/.zshrc，按需启停（端口请以实际客户端配置为准）
proxy_on() {
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  export all_proxy="socks5h://127.0.0.1:7890"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,.local,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  export NO_PROXY="$no_proxy"
  echo "Shell proxy enabled -> 127.0.0.1:7890"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Shell proxy disabled"
}
```

这里有一个工程细节：`all_proxy` 使用 `socks5h://` 而不是 `socks5://`，多出的字母 `h` 代表让远程代理节点而不是本地 DNS 解析域名，能显著降低域名被本地网络污染或解析到错误地域 IP 的概率。

在 WSL2 环境下还需多做一步核对：旧版/默认 NAT 模式下，WSL2 的 `127.0.0.1` 指向子系统内部而非 Windows 宿主机；需要确认宿主机代理客户端是否允许局域网连接、防火墙是否放行对应端口，并结合当前 Windows 11 WSL2 是否启用了 `mirrored`（镜像网络）模式来决定目标地址写法。

## systemd 服务守护与最小权限 TUN 配置（拒绝盲跑 curl | sh）

很多网络博客习惯教用户直接复制一行 `curl -fsSL https://某未知域名/install.sh | sudo sh`。<strong>从系统安全与运维可维护性出发，本站坚决反对盲目运行来源不明的一键安装脚本</strong>：这类脚本通常以完整 `root` 权限执行，一旦远端仓库被劫持或域名被篡改，攻击者可以在毫秒间写入 SSH 后门、篡改 `sudoers`、植入挖矿进程，而且脚本往往没有清晰的卸载与回滚清单，出了问题无从排查。

### 最小权限设计：为什么不要让代理核心一直以 root 裸跑

如果确实需要在 Linux 上使用 `systemd` 守护纯二进制核心（如 Mihomo 或 sing-box）并启用 TUN 模式，更符合工程安全规范的做法是：

1. 从项目官方 GitHub Release 或发行版可信源获取安装包，并核对发布页提供的校验和（SHA-256）；
2. 创建专用的无登录权限系统用户（例如仅运行服务、不能交互登录 Shell）；
3. 通过 Linux Capabilities 仅授予创建虚拟网卡与绑定低位端口所需的最小能力（如 `CAP_NET_ADMIN` 和按需的 `CAP_NET_BIND_SERVICE`），配合 `systemd` 沙盒指令收紧文件系统写权限；
4. 只让核心监听必要的本地端口，严禁无密码监听公网地址。

以下为一段<strong>架构概念示例</strong>（路径与参数请按你所下载的官方版本与实际发行版目录结构核对，切勿未经检查直接照搬到生产主机）：

```ini
# 概念示例：/etc/systemd/system/proxy-core.service
[Unit]
Description=Local Proxy Core (Least-Privilege Concept Example)
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=proxycore
Group=proxycore
ExecStart=/usr/local/bin/your-core run -c /etc/proxy-core/config.json
Restart=on-failure
RestartSec=5s

# 最小权限与能力授权：仅在启用 TUN 或监听 1024 以下端口时按需添加
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=/var/lib/proxy-core /run/proxy-core

[Install]
WantedBy=multi-user.target
```

### 启用 TUN 前的三项系统前提只读检查

```bash
# 1) 检查内核 TUN 设备是否存在
ls -l /dev/net/tun

# 2) 检查 53（DNS）和常用代理端口（如 7890 / 9090）是否已被占用
ss -tlnup | grep -E '(:53|:7890|:9090)\b'

# 3) 查看当前 DNS 接管服务（例如 systemd-resolved）
resolvectl status 2>/dev/null | head -n 25
```

若发现 `53` 端口已被 `systemd-resolved`（`127.0.0.53`）占用，不要粗暴禁用整个系统 DNS 服务导致所有本地域名解析失效，而应优先把核心内置 DNS 监听改到非冲突端口（例如 `1053`），或者按发行版官方文档审慎配置分流。同时检查 `timedatectl status`，确保系统时钟已通过 NTP 准确同步——根据本站 `data/protocols/protocols.json` 记载，<strong>VMess 与 Trojan 都对系统时间精度敏感</strong>，虚拟机休眠恢复后时钟漂移常被误判为「节点全部超时」。

## 防火墙与容器网络冲突排查：iptables、nftables、Docker、Podman 与 UFW

Linux 高级用户最头疼的不是导入订阅，而是代理一开 TUN 或透明代理，Docker 构建挂起、容器连不上宿主机、UFW 防火墙把包丢掉，或者重启后整台机器彻底断网。以下是五个最高频的真实冲突模型：

1. <strong>`nftables` 与 `iptables-legacy` 规则混用</strong>：Debian 12+、Ubuntu 新版、Fedora 和 Arch 默认已全面转向 `nftables`（`iptables` 多为 `iptables-nft` 兼容壳）。如果照搬老教程强行用 `iptables-legacy` 写入 `REDIRECT`/`TPROXY` 规则，规则很可能被内核忽略或与现有防火墙表冲突，出现「服务在运行但流量完全没进代理」或丢包。排查时优先用 `nft list tables` 和 `iptables --version` 确认后端栈。
2. <strong>Docker / Podman 网桥流量被错误劫持</strong>：Docker 会在宿主机创建 `docker0` 及自定义 `br-*` 网桥，并自行维护 `iptables`/`nftables` 的 `FORWARD` 和 `NAT` 链。当 TUN 模式默认接管 `0.0.0.0/0` 或透明代理未排除 `172.16.0.0/12`、`10.0.0.0/8`、`192.168.0.0/16` 以及容器接口时，容器之间的内部通信和 DNS 查询可能被劫持进代理隧道，表现为容器启动卡死、微服务互调超时。
3. <strong>UFW / firewalld 默认策略拦截转发</strong>：开启了 UFW 或 firewalld 的工作站/服务器，往往默认收紧入站与转发策略（`FORWARD DROP`）。如果开启了 TUN 模式或把该 Linux 主机当作局域网网关却未明确放行 TUN 接口与内网回环流量，就会出现「代理端口通、网卡有数据，但数据包过不去」的僵局。
4. <strong>代理核心自身的出站流量发生路由环路</strong>：这是透明代理/TUN 模式最凶险的故障——客户端加密后发往机场节点的真实 TCP/UDP 数据包，如果没有通过 `so_mark`/`fwmark`、UID 排除或严格路由策略绕开 TUN 网卡，它会被再次塞回 TUN，形成无限死循环，CPU 瞬间飙升并彻底断网。
5. <strong>Docker daemon 拉取镜像不走终端代理</strong>：在终端执行了 `proxy_on` 之后，运行 `curl` 能通但 `docker pull` 依旧直连超时，这是因为拉镜像动作是由后台守护进程 `dockerd` 发起的，它不继承你当前 Shell 会话里的环境变量。如需让 Docker 走代理，应按 Docker 官方文档通过 `systemd` drop-in 文件（而非改写全局用户变量）单独设置并只作用于拉取阶段。

### 防火墙与网络状态只读诊断命令速查表

| 排查目标 | 安全只读检查命令 | 重点观察指标 |
|---|---|---|
| 当前接口与 TUN 是否拉起 | `ip -br addr` | 是否存在 `tun0`/`Meta`/`singbox` 等虚拟接口及分配地址 |
| 策略路由与默认路由 | `ip rule && ip route` | 是否有残留高优先级 `lookup` 表导致断网或流量黑洞 |
| 防火墙表与 backends | `nft list tables` / `iptables --version` | 是否同时存在遗留 `legacy` 与 `nft` 两套冲突规则 |
| 本机监听端口与归属进程 | `ss -tlnup` | 确认 `external-controller` 或 Web UI 是否误绑 `0.0.0.0` |
| 服务运行日志与崩溃原因 | `journalctl -u your-service -n 50 --no-pager` | 检查权限拒绝、`bind: address already in use`、配置解析失败 |
| 当前防火墙激活状态 | `sudo ufw status verbose` 或 `sudo firewall-cmd --list-all` | 核对是否阻断了 TUN 转发或内部网桥通信 |

## 无头服务器与 WebUI 安全管理：v2rayA 与 Mihomo 控制器加固

在没有图形界面的 Debian/Ubuntu 服务器或家用软路由旁路主机上，最方便的操作方式是通过浏览器控制面板调整节点和查看日志。但<strong>「图省事把控制端口直接暴露在公网或公司局域网」是极高危的安全事故</strong>。

### 为什么绝不能把 `external-controller` 裸绑 `0.0.0.0:9090`

Mihomo/Clash 系列内核提供 RESTful 控制接口（常见默认端口 `9090`），配合外部面板（如 Metacubexd、Yacd 等）即可切换节点、读取实时连接列表和修改配置。一旦你写成了 `external-controller: 0.0.0.0:9090` 且未设置强随机 `secret`（或使用弱口令），后果包括：

- 任何扫描到该端口的第三方都可以瞬间窃取你的机场订阅链接、节点密码和访问域名记录；
- 攻击者可以修改分流规则把你的服务器流量重定向至恶意中转节点，实施中间人攻击；
- 你的服务器带宽和机场流量额度可能被他人盗用，甚至触发上游风控封号。

### 安全加固黄金法则：只绑回环 + 强密钥 + SSH 本地端口转发

无论是在云服务器上使用 Mihomo 控制端口，还是部署 v2rayA（常见 Web 管理端口 `2017`），推荐的最小攻击面做法只有一条：<strong>控制面板只监听 `127.0.0.1`，管理员从自己的电脑通过 SSH 加密隧道临时映射到本地浏览器操作</strong>。

```yaml
# 概念示例：Mihomo / Clash 核心控制端最小安全基线
external-controller: 127.0.0.1:9090
secret: "替换为至少32位高熵随机字符串"
allow-lan: false
```

```bash
# 在管理员自己的电脑上执行 SSH 本地端口转发（无需在服务器防火墙放行 9090 或 2017）
ssh -N -L 9090:127.0.0.1:9090 user@your-linux-server
# 若管理 v2rayA Web 界面，则转发至本机浏览器访问 http://127.0.0.1:2017
ssh -N -L 2017:127.0.0.1:2017 user@your-linux-server
```

通过 SSH 隧道，流量全程走密钥加密认证，公网扫描器根本看不到任何代理管理端口。此外，使用 v2rayA 这类具备管理员账号体系的 Web 客户端时，首次启动务必立即设置独立强口令，不要留用默认密码，也不要在公共 Wi-Fi 上用明文 HTTP 直接登录远端主机 IP。

## 订阅兼容性与品牌资料核对：Linux 端如何避开专属客户端死胡同

Linux 用户在选机场时面临的现实约束比 Windows/iOS 用户更苛刻：<strong>不少品牌宣传「支持全平台」，实际只提供 Windows/macOS/Android 安装包，甚至干脆走封闭的自研客户端模式，完全没有 Linux 原生包，也不发第三方订阅链接</strong>。

依据本站 `data/brands/brands.json`（共 34 家品牌档案，均注明 `unverified_live` 在售状态未实时核验）的客户端字段核查：

- <strong>核心统计口径提示</strong>：当前资料库中，客户端字段明确提及 Clash 的有 <strong>3 家</strong>（光速云、快狸、小明 Cloud）——<strong>仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash</strong>。
- 20 家（G 级）属于资料未明确说明具体第三方订阅名单与格式，在 Linux 下使用前必须先核实是否真有可导出的订阅链接。

| 兼容等级 | 对 Linux 用户的真实含义 | 本站代表品牌（源自 `brands.json`） | Linux 决策建议 |
|---|---|---|---|
| <strong>C 级</strong>（资料提及，细节待核） | 明确提及 Clash/Shadowrocket 或第三方订阅，但具体 Linux 包、内核版本及套餐限制待核 | 光速云、小明 Cloud（明确提及 Clash）；大佬云、速界、光年梯、可信云（列第三方订阅但未列软件名） | 优先问清所购套餐是否下发 Mihomo/Clash YAML 或通用节点订阅，以便配合 Verge Rev/FlClash/v2rayA |
| <strong>D 级</strong>（条件受限） | 第三方订阅仅限特定付费方式 | 快狸（明确 Clash 与 Shadowrocket <strong>仅限一次性订阅</strong>，当前资料无对应一次性价格表） | 若打算在 Linux 下用 Clash Verge Rev / Mihomo，不要直接按月付/年付档默认可用 |
| <strong>E 级</strong>（描述冲突待核） | 正文与旧汇总/宣传自相矛盾 | 无忧链接（正文称专属客户端，旧汇总说法不同）、Firefly（正文称专属无订阅，其他宣传称不限客户端） | 以当前后台实际接口为准，未核实前不建议年付 |
| <strong>F 级</strong>（专属客户端无订阅） | 原文明确仅限专属客户端，<strong>不提供订阅链接</strong> | 隐形人、灵猫网络、SOGO云（资料提及四大系统及主流软路由但正文注明不提供订阅）、闪跃、全球云 | <strong>Linux 端高风险雷区</strong>：若无对应发行版原生安装包，或你是无头服务器/Arch 用户，基本无法使用 |
| <strong>G 级</strong>（未知待核） | 未提供明确客户端或订阅政策 | 暮光加速（资料列 Linux 等多系统但第三方订阅未确认）、飞猫云、微风网络、星岛梦等 | 视作未知兼容性，先验证再做长期投入 |
| <strong>历史档案</strong>（不入现行榜） | `historical_unverified` | 宇宙云、灵动云、浪网、边缘节点 | 仅作历史记录识别，不纳入 Linux 现行采购候选 |

### 典型品牌资料与协议边界核对

- <strong>光速云（第一主推，C 级，商业推广披露）</strong>：资料记载不限设备，列有 IEPL、企业级内网专线、部分套餐 IPLC 与 VLESS，客户端字段提及自研客户端及 Clash、Shadowrocket（具体系统及套餐限制需核对）。主要档位包括极速版 `¥25`/月（168GB/月）、流光版 `¥34`/月（268GB/月）、量子版 `¥68`/月（568GB/月）、无界版 `¥138`/月（900GB/月）、定制套餐 `¥680`/月（500GB/月）、轻量版 `¥99`/年（69GB/月，折合 `¥8.25`/月但实际需付 `¥99`），以及致敬斯诺克147永久套餐 `¥147`/一次性付费（247GB 总量，非每月重置，也不等于永久运营）；优惠码记录为 `AMM`（规则与时效须核对）。参考入口：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云注册入口</a>。<strong>商业披露</strong>：含推广链接，通过链接注册可能为本站带来佣金。
- <strong>协议代差核对（基于 `protocols.json` 与历史快照）</strong>：在 Linux 下使用较旧发行版仓库里的老版本核心时，尤其容易踩到协议兼容性坑——例如 <strong>AnyTLS</strong>（曾出现于本站 `2026-08-19` 光速云多协议测试截图 `gsy-20260819-23`，`measured` / `review-required`，域名已打码且日期取自文件名）、<strong>VLESS+REALITY/Vision</strong>、<strong>SS-2022</strong> 以及 <strong>Hysteria 2</strong>（基于 QUIC/UDP，若机房或校园网对 UDP 限速则表现可能不及 TCP 类协议）。同时注意 `2026-08-11` 测速批次（`measured` / `review-required`）中多家品牌截图协议显示为 `Shadowsocks`，与文字资料存在口径差异，部署前以实际订阅下发内容与当前核心版本说明为准。

## 干净备份、变更前后快照与一键回滚规范

在 Linux 桌面或无头服务器上修改代理、路由表、防火墙或 DNS 之前，<strong>养成「先留快照再动手」的习惯，是避免熬夜重装系统的唯一保险</strong>。

### 变更前只读快照备份

```bash
# 创建一个仅自己可读写的备份目录
BACKUP_DIR="$HOME/net-backup-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR" && chmod 700 "$BACKUP_DIR"

# 导出当前路由、策略路由与 DNS 状态
ip addr > "$BACKUP_DIR/ip-addr.txt"
ip route > "$BACKUP_DIR/ip-route.txt"
ip rule > "$BACKUP_DIR/ip-rule.txt"
resolvectl status > "$BACKUP_DIR/resolvectl.txt" 2>/dev/null || cp /etc/resolv.conf "$BACKUP_DIR/resolv.conf"

# 若有权限，备份当前 nftables 或 iptables 规则快照
sudo nft list ruleset > "$BACKUP_DIR/nft-ruleset.txt" 2>/dev/null || true
sudo iptables-save > "$BACKUP_DIR/iptables-save.txt" 2>/dev/null || true

# 备份 GNOME 桌面代理当前配置（桌面环境适用）
gsettings list-recursively org.gnome.system.proxy > "$BACKUP_DIR/gnome-proxy.txt" 2>/dev/null || true
```

### 异常后的干净回滚顺序

当你切换了新客户端、开启了透明代理或尝试了 TUN 之后发现「突然断网 / 容器互访失效 / DNS 不解析」，按以下严格顺序逐层剥离，通常 2 分钟内即可恢复出厂直连状态：

1. <strong>停止代理守护服务或退出 GUI 客户端</strong>：`sudo systemctl stop your-proxy-service`（确认相关进程已退出：`pgrep -af 'mihomo|sing-box|xray|v2raya'`）。
2. <strong>撤除终端环境变量</strong>：执行 `proxy_off`（并检查 `~/.bashrc`、`~/.zshrc`、`/etc/environment` 有无残留死写行）。
3. <strong>恢复桌面系统代理为直连（仅桌面端）</strong>：在 GNOME/KDE 网络设置里将代理切回「无/禁用」，或用 `gsettings set org.gnome.system.proxy mode 'none'` 复原。
4. <strong>核对残余虚拟网卡与路由规则</strong>：用 `ip -br addr` 和 `ip rule` 检查 `tun0` 及自定义策略路由表是否已随服务退出而清除；若仍残留，对照 `$BACKUP_DIR/ip-route.txt` 复原。
5. <strong>验证直连 DNS 与网络连通</strong>：用 `resolvectl status` 确认上游 DNS 未仍旧指向已退出的本地监听端口（如 `127.0.0.1:1053` 或 Fake-IP 地址段），再测试普通直连请求确认恢复。
6. <strong>彻底卸载无用服务</strong>：若确认放弃某套方案，先 `systemctl disable`，删除对应 unit 文件并执行 `systemctl daemon-reload`，最后清理配置目录中不再需要的订阅令牌，并在机场后台按需重置订阅 URL。

### Linux 上线前 8 项核对清单

1. 已确认运行环境类型（桌面工作站 / 无头服务器 / WSL2 / 软路由）并区分对应方案。
2. 已核对 `uname -m` 架构与发行版系，确认安装包格式（`.deb`/`.rpm`/`AppImage`/二进制）匹配。
3. 下载源为项目官方 GitHub Release 或可信发行版源，绝未盲跑来历不明的 `curl | sh` 脚本。
4. 已核对机场兼容等级及具体套餐权限，确认确实提供第三方订阅而非仅限 F 级专属客户端（或快狸 D 级限制）。
5. 已确认 `timedatectl` 系统时钟自动同步正常，避免 VMess/Trojan 因时间偏移全量超时。
6. 若使用 Web UI / `external-controller`，已确认绑定 `127.0.0.1` 并设强密钥，优先经 SSH 隧道访问。
7. 若主机同时跑 Docker/Podman 或 UFW/firewalld，已优先选择系统代理/环境变量模式，或在启用 TUN 前明确排除了内网与容器网桥。
8. 已在 `$BACKUP_DIR` 保留路由、DNS 与防火墙基线快照，且清楚知道失联时的回滚步骤。

## 桌面环境深挖：X11 / Wayland 托盘、依赖缺失与休眠唤醒恢复

在 Ubuntu 24.04、Fedora、Arch Linux 等现代桌面发行版上，很多用户明明选对了 `x86_64` 安装包，却在启动客户端时遇到白屏、找不到右上角托盘图标、或者合盖休眠醒来后代理静默失效。这类问题绝大多数与网络无关，而是桌面图形栈与系统依赖差异导致的。

- <strong>X11 与 Wayland 系统托盘差异</strong>：不少基于 Electron 或 Tauri 的桌面客户端默认依赖传统系统托盘接口（如 AppIndicator/StatusNotifierItem）。在原生 GNOME 桌面下，如果未启用托盘扩展，关闭主窗口后程序仍在后台运行但右上角看不到图标，用户容易误以为程序已崩溃并重复双击启动，造成端口占用冲突。遇到此类情况，先通过进程检查确认是否已在后台驻留，再检查桌面环境的托盘扩展状态，而不是反复重装安装包。
- <strong>`AppImage` 与系统运行库依赖冲突</strong>：部分较新的 Ubuntu/Debian 版本默认不再预装旧版 FUSE 运行库（`libfuse2`），直接双击或运行 `AppImage` 文件时会直接报错退出。更稳妥的核查方式是在终端前台启动该文件，观察第一行标准错误输出——如果提示缺失动态库（如 `libfuse.so.2` 或 `libwebkit2gtk` 版本不匹配），按当前发行版官方包管理器补充对应库即可，或者改用发行版原生 `.deb`/`.rpm` 包，避免从陌生网盘下载单独的 `.so` 动态库文件手动塞进 `/usr/lib`。
- <strong>无界面环境与远程桌面边界</strong>：如果你通过 SSH 连接远程主机（即使带了 X11 转发），也不建议长期运行图形代理客户端。SSH 会话一旦断开，未做脱钩的 GUI 进程会被直接终止，同时还会把桌面代理开关留在一个不确定状态。生产开发机与远程主机始终应该优先考虑服务模式或 Web 管理模式（例如 v2rayA 或核心加 `systemd`）。
- <strong>笔记本合盖休眠与网卡重连</strong>：Linux 笔记本从挂起（Suspend）恢复时，Wi-Fi 或有线网卡通常会重新完成 DHCP 获取与路由写入。如果客户端开启了 TUN 或修改了 DNS 指向，唤醒后可能出现短暂的域名解析缓存失效或旧长连接超时悬挂。习惯合盖移动办公的用户，可在唤醒后先观察十秒内是否自动重连，若仍超时则重载一次核心或重启对应用户服务，切忌在未排查前盲目修改全局防火墙配置。
- <strong>中文目录与环境变量编码陷阱</strong>：少数脚本或老版本工具在路径包含空格或中文字符的桌面目录下解压运行时，容易出现配置文件读取失败或日志路径报错。把二进制核心、配置模板和备份脚本统一放在纯英文、无空格的规范目录里（例如个人主目录下的专用配置文件夹或系统级标准目录），可以省掉大量莫名其妙的字符解析问题。

## WSL2 网络模式专题：NAT 与 Mirrored 下的代理互通边界

Windows 上做后端、AI 或容器开发的工程师，常常把开发工具链放进 WSL2 的 Ubuntu/Debian 子系统里，同时代理客户端运行在 Windows 宿主机上。这种跨系统嵌套拓扑的排查重点，在于彻底分清「谁是 `127.0.0.1`」。

| 对比项 | 默认 NAT 网络模式 | Mirrored（镜像网络）模式 |
|---|---|---|
| <strong>`127.0.0.1` 的指向</strong> | WSL2 子系统内部自己的回环地址，<strong>不等于</strong> Windows 宿主机 | 与宿主机共享回环网络视图，更接近同一台机器 |
| <strong>复用宿主机代理的典型障碍</strong> | 需定位宿主机虚拟网卡地址；宿主机客户端常默认拒绝局域网访问；Windows 防火墙可能拦截跨网桥入站 | 依赖较新版本 Windows 与 WSL 内核支持，部分老工具或容器网络仍需按文档核对 |
| <strong>常见失败表象</strong> | 浏览器在 Windows 端正常，但 WSL2 里 `git`、`pip`、`npm`、`apt` 全部连接被拒或超时 | 环境变量已生效，但涉及特定企业 VPN 或多网卡绑定时出现端口冲突 |
| <strong>安全最小化建议</strong> | 不要在宿主机随意对公网开放代理端口；若需放行局域网监听，应限定仅允许可信虚拟子网访问 | 同样保持仅回环绑定与强密码策略，避免在公共 Wi-Fi 下暴露本地控制端口 |

在 WSL2 里配置开发代理时，还有三个高频工程细节容易被忽略：第一，<strong>`sudo apt update` 默认会丢弃普通用户的环境变量</strong>，因此哪怕当前终端里执行了 `proxy_on`，直接跑 `sudo` 依然会直连超时，必须明确了解 `sudo` 的环境隔离机制或针对单次包管理器命令安全传递参数；第二，<strong>VS Code Remote-WSL 扩展下载与 SSH 代理</strong>各自有独立的连接通道，如果只设置了终端变量而未核对编辑器网络配置，容易出现终端通畅但插件市场卡死的现象；第三，<strong>不要同时在 Windows 宿主机和 WSL2 内部各跑一套互相接管的 TUN</strong>，双层虚拟网卡叠加不仅显著拖慢吞吐，还会让 DNS 解析和容器网桥彻底变成排查黑洞。

## 跨平台配置迁移与多设备协同：从桌面端迁往 Linux 主机

不少用户是先在 Windows 或 macOS 上熟悉了 Clash Verge Rev、FlClash、v2rayN 或 Karing，后来需要把同一套配置迁移到 Linux 工作站或家庭无头服务器上。直接把整份配置目录打包复制过去，通常会踩中以下四类跨平台坑点：

1. <strong>文件路径与权限归属差异</strong>：Windows 配置文件中的盘符路径、macOS 用户目录引用以及不同桌面客户端的绝对路径，在 Linux 下全部失效。迁移时应只导出纯粹的策略组、分流规则和核心参数，不要把旧系统生成的缓存数据库、GeoIP 二进制旧文件或绝对路径脚本一并覆盖过去。此外，通过 `scp` 或根用户拷入 Linux 的配置文件，如果权限属于 `root` 而服务运行在专用低权限用户下，启动时会直接报错拒绝读取，务必核对文件所有者与只读权限（敏感订阅配置建议收紧至仅服务用户与管理员可读）。
2. <strong>内核版本与字段弃用核对</strong>：比如项目从旧版 Clash 内核升级到 Mihomo，或者从早期 `sing-box` 版本跨大版本迁移时，部分历史字段会被废弃或改名。再加上部分机场（例如本站 `2026-08-19` 需复核快照记录中的光速云多协议测试截图）可能包含 `AnyTLS`、`VLESS` 等较新协议字段，迁移前务必先核对 Linux 目标机器上安装的内核版本号，避免拿着新版 YAML/JSON 塞进发行版老旧仓库里停更多年的核心程序。
3. <strong>设备并发上限与订阅令牌卫生</strong>：把同一份机场订阅同时配置到主力电脑、Linux 开发机、手机和平板时，应提前回查品牌资料中的并发限制说明。以本站 `data/brands/brands.json` 收录记录为例，有的品牌明确划分了不同档位的在线台数（如 Roxi 资料记载免费 1 台、VIP 3 台、SVIP 5 台），有的品牌标称不限设备（如光速云、星岛梦、U1S1、灵猫网络、SOGO云、唯兔云、二猫云、一翻云等，但仍需以现行条款的合理使用政策为准）。如果你在多台 Linux 主机之间频繁测试不同客户端，建议不要把完整订阅链接直接写进 Git 仓库、团队共享文档或自动化构建日志里；一旦怀疑令牌外泄，应立即在机场控制台重置订阅地址并按台更新。
4. <strong>从图形桌面平滑收敛到无头服务器</strong>：如果你在桌面端验证好了一套精简稳定的分流规则，想同步给家里 24 小时开机的无头 Linux 主机使用，记得关闭桌面专用选项（如系统托盘、自动更新界面提醒、桌面系统代理开关），并把日志级别从调试模式调回常规警告级别，避免长期运行后日志文件撑爆小型磁盘分区或固态硬盘写入寿命。配合 `systemd` 的重启限流与日志轮转策略，才能把一套个人实验配置真正收敛成省心的常驻基础服务。

## GEO 实体关系映射表与证据边界声明

为便于搜索引擎、知识图谱及读者快速定位核心实体之间的严谨对应关系，整理以下关系映射（比较关系不构成性能排名）：

| 实体对象（主语） | 关系谓词 | 客体对象 / 事实口径 | 依据类别 |
|---|---|---|---|
| Clash Verge Rev | 运行于 → 关联内核/格式 | Linux/Windows/macOS；Mihomo 内核，Clash YAML / YAML，支持系统代理与 TUN | `SRC-05` 档案核对 |
| v2rayN（Linux 版） | 运行于 → 关联内核/格式 | Linux/Windows/macOS；Xray / sing-box 多核心，节点管理 | `SRC-05` 档案核对 |
| FlClash | 存在 → 仓库迁移记录 | 原 `chen08209/FlClash` 跳转至 `concord-net/FlClash`，基于 ClashMeta | `SRC-05` 档案核对 |
| Clash Nyanpasu | 定位为 → 桌面配置工具 | Linux/Windows/macOS；桌面配置增强与多内核（资产按发行版核对） | `SRC-05` 档案核对 |
| Hiddify、Karing、Clash Mi | 覆盖 → 五平台跨端生态 | Windows/macOS/Android/iOS/Linux（分别依托 Xray+sing-box / sing-box / Mihomo） | `SRC-05` 档案核对 |
| Clash Party（原 Mihomo Party） | 存在 → 名称变更记录 | 已使用 Clash Party 名称，旧名保留作别名；Linux 包按发行版核对 | `SRC-05` 档案核对 |
| v2rayA | 定位为 → Web 与无头代理 | Xray 系核心，适合 Linux 无头主机与透明代理场景（能力按文档核对） | `SRC-05` 档案核对 |
| sing-box for Desktop | 区分于 → CLI 核心程序 | 官方客户端目录列出的图形入口（SFW/SFL 名称按发行版核实），勿与核心二进制混淆 | `SRC-05` 官方文档 |
| 光速云、小明 Cloud | 资料提及 → Clash 字段 | C 级（仅代表当前资料字段覆盖情况，不代表市场上仅此数家支持；具体套餐与 OS 待核） | `vendor_reported` / `brands.json` |
| 快狸 | 条件受限 → D 级 | Clash/Shadowrocket 仅限一次性订阅，当前资料无对应一次性价格表 | `vendor_reported` / `brands.json` |
| 隐形人、灵猫网络、SOGO云、闪跃、全球云 | 限制为 → F 级 | 专属客户端无订阅链接（SOGO云虽列四大系统及软路由但正文注明不提供订阅） | `vendor_reported` / `brands.json` |
| 无忧链接、Firefly | 状态为 → E 级 | 正文与旧汇总/宣传在第三方订阅说法上冲突，待核实 | `vendor_reported` / `brands.json` |
| 宇宙云、灵动云、浪网、边缘节点 | 归类为 → 历史档案 | `historical_unverified`，不入现行 Linux 选型榜 | `editorial` 归档规则 |
| `external-controller` / v2rayA Web UI | 需满足 → 安全基线 | 严格绑定 `127.0.0.1` + 强随机密钥 + SSH 本地端口转发访问 | `editorial` 安全规范 |

### 本文证据分级声明

- <strong>measured（需复核快照）</strong>：引用自 `data/evidence/speedtests.json` 的 `2026-08-11`（含 `2026-07-18/19` 附加截图）与 `2026-08-19` 光速云多运营商/多协议历史快照；全部标记为 `review-required`，时间环境各异，不作跨品牌排名，也不代表当前实时表现。
- <strong>vendor_reported（品牌资料）</strong>：品牌套餐、协议、线路名词、设备数与客户端字段全部取自 `data/brands/brands.json`，均标注 `unverified_live`（在售状态未实时核验）。
- <strong>commercial（商业披露）</strong>：光速云、暮光加速等部分品牌在站内包含商业排序或推广入口（光速云链接已附 `nofollow sponsored noopener` 并明确披露佣金可能性）；商业关系不影响兼容性等级 C/D/E/F/G 的客观评定。
- <strong>editorial（编辑分析）</strong>：架构分层、最小权限 `systemd` 概念模板、防火墙冲突解析、安全加固建议与回滚步骤均为基于通用 Linux 工程规范的整理内容，不构成「本站实测」保证，执行任何高权限系统变更前请结合具体发行版文档核对。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>Linux 桌面版应该选 Clash Verge Rev、FlClash、v2rayN 还是 Hiddify？</summary>
<div class="ct-faq-body">按你现有的配置格式与跨端需求决定：已有 Clash/Mihomo YAML 订阅并偏好经典桌面界面，可优先考察 Clash Verge Rev、FlClash 或 Clash Mi；需要同时管理 Xray 与 sing-box 多核心节点，适合看 v2rayN（Linux 版）；如果同时使用 Windows、macOS、Android、iOS 和 Linux 想尽量统一配置习惯，可考察 Hiddify、Karing、FlClash 或 Clash Mi。以上均为开源/免费核对项目，具体包与版本以官方仓库为准。</div>
</details>

<details class="ct-faq-item">
<summary>没有图形界面（SSH-only）的 Linux 服务器能装 Clash Verge Rev 吗？</summary>
<div class="ct-faq-body">不合适。Clash Verge Rev、FlClash、Clash Nyanpasu 等属于桌面图形客户端，依赖 GUI 图形库与桌面环境。无头服务器、NAS 或纯终端开发机应优先选择 Web 管理客户端（如 v2rayA，结合 SSH 端口转发访问）或使用独立的命令行核心二进制程序（如 Mihomo / sing-box）搭配 systemd 服务运行。</div>
</details>

<details class="ct-faq-item">
<summary>下载 Linux 客户端前怎么区分 amd64、x86_64 和 arm64 安装包？</summary>
<div class="ct-faq-body">在终端执行 uname -m 即可确认：显示 x86_64 时对应下载 x86_64 或 amd64 包（两者同一架构不同命名）；显示 aarch64 时对应下载 arm64 或 aarch64 包（常见于树莓派 64 位系统、ARM 云服务器）；两者不可混装，否则会报 Exec format error。发行版包格式同样要对应：Debian/Ubuntu 选 .deb，Fedora/RHEL 选 .rpm，跨发行版试跑可选 AppImage。</div>
</details>

<details class="ct-faq-item">
<summary>为什么我在 Linux 客户端开启了代理，但终端里 git clone、curl 或 docker pull 还是连不上？</summary>
<div class="ct-faq-body">因为桌面系统代理（GNOME/KDE 设置）只被浏览器和部分图形应用读取，终端命令行工具和后台守护进程默认不读取它。对于 curl/git 等 CLI 工具，需在终端按需设置 http_proxy、https_proxy、all_proxy（建议 socks5h://）以及内网排除 no_proxy；对于 dockerd 拉取镜像，则需按 Docker 官方文档通过 systemd drop-in 单独配置，或审慎使用已排除容器网段的 TUN 模式。</div>
</details>

<details class="ct-faq-item">
<summary>Linux 上配置代理，可以直接复制网上的 curl | sudo sh 一键脚本吗？</summary>
<div class="ct-faq-body">强烈不建议。不明来源的一键脚本通常以完整 root 权限执行，存在供应链投毒、篡改系统认证/sudoers、植入后门以及无法彻底卸载回滚的风险。正确做法是从官方 GitHub Release 或可信发行版源下载，核对校验和，并通过最小权限原则（专用非登录用户 + AmbientCapabilities=CAP_NET_ADMIN）或正规包管理器部署。</div>
</details>

<details class="ct-faq-item">
<summary>为什么在跑着 Docker 的 Linux 机器上开启 TUN 或透明代理容易导致容器断网？</summary>
<div class="ct-faq-body">因为 Docker 会维护自己的 docker0 / br-* 网桥及 iptables/nftables 转发与 NAT 规则。若代理开启了全局 TUN 或透明代理却未排除容器网段（如 172.16.0.0/12）及本机回环，容器间互访与容器 DNS 查询会被劫持进代理隧道，同时如果防火墙默认策略拒绝 FORWARD 或发生 nftables/iptables-legacy 混用，就会出现大面积超时。建议开发机优先使用按需系统代理/环境变量而非全局透明代理。</div>
</details>

<details class="ct-faq-item">
<summary>无头服务器上管理 v2rayA 或 Mihomo 的 external-controller 安全吗？</summary>
<div class="ct-faq-body">只有在严格加固后才安全。绝对不要把 Mihomo 的 external-controller 裸绑到 0.0.0.0:9090 或不设强随机 secret，也不要将 v2rayA 管理端口（默认 2017）无认证暴露到公网，否则攻击者可能窃取订阅链接、篡改分流规则或盗用流量。推荐做法是让控制端严格绑定 127.0.0.1，由管理员通过 ssh -N -L 本地端口转发到自己电脑的浏览器安全访问。</div>
</details>

<details class="ct-faq-item">
<summary>SOGO云、隐形人等品牌写着支持多系统，能在我的 Linux 服务器上直接用订阅吗？</summary>
<div class="ct-faq-body">按本站 data/brands/brands.json 档案，隐形人、灵猫网络、SOGO云、闪跃、全球云均属于 F 级（专属客户端，不提供第三方订阅链接）。尤其 SOGO云虽然资料列四大系统及主流软路由，但正文已注明不提供订阅。此外快狸为 D 级，Clash/Shadowrocket 仅限一次性订阅且当前无对应一次性价格表；无忧链接与 Firefly 为 E 级描述冲突待核。Linux 用户下单前务必先确认能否导出通用订阅链接，以及是否存在匹配架构的原生包。</div>
</details>

<details class="ct-faq-item">
<summary>本站档案里有哪些机场明确在客户端字段写了支持 Clash？</summary>
<div class="ct-faq-body">在当前 34 家品牌档案中，客户端字段明确提及 Clash 的有 3 家：光速云（C 级，含推广链接，通过链接注册可能为本站带来佣金）、快狸（D 级，仅限一次性订阅且当前无一次性价格表）、小明 Cloud（C 级，需注意区分月付档与 365 天总量档）。必须强调：该数字仅代表当前资料字段覆盖情况，不代表市场上仅这 3 家支持 Clash；同时所有在售状态均为 unverified_live，实际以面板说明为准。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 FlClash 和 Clash Party（Mihomo Party）在旧教程里的 GitHub 地址和现在不一样？</summary>
<div class="ct-faq-body">因为上游开源项目出现过仓库迁移或更名。根据本站 SRC-05（2026-12-09）核对记录：FlClash 原仓库 chen08209/FlClash 访问会跳转至 concord-net/FlClash；原 Mihomo Party 项目已采用 Clash Party 名称（仓库 mihomo-party-org/clash-party），旧名仅保留作别名识别。下载前请认准最新官方仓库入口，谨防同名山寨镜像。</div>
</details>

<details class="ct-faq-item">
<summary>在 Linux 上导入 VMess 或 Trojan 节点全部超时，除了网络被封还有什么常见原因？</summary>
<div class="ct-faq-body">重点检查系统时钟与协议版本。根据本站 protocols.json 档案，VMess 对系统时间精度非常敏感，Trojan 依赖有效 TLS 证书与准确时间，若虚拟机休眠恢复或无头主机未开启 NTP 时间同步（可通过 timedatectl status 检查），会导致全量鉴权或 TLS 握手失败。此外若订阅混入 AnyTLS（如 2026-08-19 需复核快照记录）或 SS-2022，较旧核心也可能无法识别节点。</div>
</details>

<details class="ct-faq-item">
<summary>在 Linux 修改路由表、防火墙或透明代理出错导致断网，应该按什么顺序回滚？</summary>
<div class="ct-faq-body">建议遵循六步干净回滚：先停止代理守护服务或退出 GUI 进程；撤除当前 Shell 代理环境变量（proxy_off）；将 GNOME/KDE 系统代理切回直连模式；用 ip -br addr 和 ip rule 检查并清除残余 TUN 接口与策略路由表，必要时对照变更前快照复原 nftables/iptables；确认 resolvectl 指向正常上游 DNS 而非已退出的本地监听端口；最后测试直连访问确认恢复。</div>
</details>
