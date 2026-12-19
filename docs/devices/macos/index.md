---
seoTitle: "macOS Clash客户端与Apple Silicon适配指南"
description: "整理macOS平台区分Apple Silicon（arm64）与Intel（x86_64）的客户端清单、DMG/PKG安装核对与权限要点。"
updatedAt: "2026-12-19"
sourceRef: "SRC-05"
breadcrumb: "macOS"
evidenceStatus: "基于客户端知识库 SRC-05，非全版本实测"
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Apple Silicon（M1–M4）Mac 下载了 Intel（x86_64）版 Clash 客户端会怎样？","acceptedAnswer":{"@type":"Answer","text":"虽然 macOS 可以通过 Rosetta 2 转译启动部分 x86_64 应用，但代理客户端常包含后台内核与特权 Helper 守护进程，架构混用会增加功耗、引发 Helper 签名或 IPC 通信失败，甚至在系统升级后导致 TUN 无法启动。M1–M4 用户应优先下载原生 arm64 或 Universal 通用二进制安装包，并用 uname -m 与 sysctl -n sysctl.proc_translated 复核。"}},{"@type":"Question","name":"macOS 提示“无法验证开发者”或“已损坏，无法打开”时，需要关闭 SIP 吗？","acceptedAnswer":{"@type":"Answer","text":"绝对不需要，也不应该关闭 SIP（系统完整性保护）或全局关闭 Gatekeeper。正确做法是先核对安装包是否来自官方 GitHub Release 或官网直链并比对 SHA-256 摘要；在确认文件未被篡改的前提下，优先通过“系统设置 → 隐私与安全性”点击“仍要打开”，或仅针对该单个 .app 执行 xattr -d com.apple.quarantine 移除隔离属性。若摘要不一致，应立即删除文件。"}},{"@type":"Question","name":"Surge Mac 可以在 Mac App Store 里直接搜索购买吗？","acceptedAnswer":{"@type":"Answer","text":"不可以。依据本站 SRC-05 对官方购买 FAQ 的核对记录，Surge Mac 并非通过 Mac App Store 分发，而是通过官方网站发布说明与独立授权渠道提供。在 Mac App Store 中若看到同名疑似应用，应警惕混淆；另外需注意 Surge Mac 与 iOS 端的 Surge 5 属于不同平台的独立授权，不要默认买一次双端通用。"}},{"@type":"Question","name":"为什么 Safari 和 Chrome 已经可以正常访问海外网页，但终端 curl、git、brew 却超时？","acceptedAnswer":{"@type":"Answer","text":"因为 macOS 图形浏览器会自动读取系统偏好设置中的代理配置（可通过 scutil --proxy 查看），而 curl、git、brew、npm、pip 等命令行工具默认不读取系统代理。在未开启 TUN 或增强模式时，需要通过按需的 HTTP_PROXY、HTTPS_PROXY、ALL_PROXY（推荐使用 socks5h://）及 NO_PROXY 环境变量让终端流量走本地代理；注意 SSH 协议的 git 拉取不受 HTTP 代理环境变量控制。"}},{"@type":"Question","name":"macOS 上系统代理、TUN 模式和 Network Extension 增强模式该怎么选？","acceptedAnswer":{"@type":"Answer","text":"日常仅以浏览器和常见图形软件为主时，优先使用系统代理，资源开销低且对局域网与开发端口干扰最小；需要让终端 CLI、Git、Docker、UDP 游戏或非代理感知应用走分流规则时，再启用 TUN 模式或 Network Extension 增强模式。同时启用时应把 localhost、127.0.0.1 及内网网段加入绕过列表，并清除多余的终端代理环境变量。"}},{"@type":"Question","name":"强制退出或崩溃后，为什么 Mac 上的浏览器全部打不开网页了？","acceptedAnswer":{"@type":"Answer","text":"这是系统代理残留导致的典型故障：客户端异常退出前没来得及将 macOS 网络偏好中的 HTTP/HTTPS/SOCKS 代理还原为关闭状态，导致浏览器持续把请求发送到已经停止监听的本地端口。执行 scutil --proxy 可确认是否残留，只需重新正常打开并退出客户端一次，或在“系统设置 → 网络 → 详情 → 代理”中手动关闭残留开关即可恢复。"}},{"@type":"Question","name":"从旧教程点进 chen08209/FlClash 或搜到 Mihomo Party，安全吗？","acceptedAnswer":{"@type":"Answer","text":"依据本站 SRC-05 于 2026-12-09 的入口核查，FlClash 原仓库 chen08209/FlClash 已跳转至 concord-net/FlClash；Clash Party 的旧名称为 Mihomo Party，官方仓库为 mihomo-party-org/clash-party。实际下载前务必确认浏览器最终落地的组织名与官方仓库一致，避免误入利用历史名称创建的第三方仿冒仓库。"}},{"@type":"Question","name":"macOS 资料库里 34 家机场是不是只有 3 家支持 Clash？","acceptedAnswer":{"@type":"Answer","text":"不是。当前客户端字段明确提及 Clash 的 3 家（光速云、快狸、小明 Cloud）仅代表现有原始资料字段的覆盖情况，绝不代表市场上仅这 3 家支持 Clash。资料库中还有大佬云、速界、光年梯、可信云等 C 级品牌提及支持第三方订阅但未点名软件，以及 16 家现行 G 级待核实品牌；购买前应以对应套餐的实时说明为准。"}},{"@type":"Question","name":"快狸和光速云的套餐都能直接导入 macOS 的 Clash Verge Rev 吗？","acceptedAnswer":{"@type":"Answer","text":"不能一概而论。光速云为 C 级，资料明确提及自研客户端及 Clash、Shadowrocket，但具体 macOS 版本、协议及各套餐权限仍待核实（另含推广链接与待核验说明）。快狸为 D 级，资料明确将 Clash 与 Shadowrocket 支持限定在一次性订阅范围，普通月付档不能直接判定支持，且现有价格清单缺少一次性套餐表。"}},{"@type":"Question","name":"为什么隐形人、灵猫网络、SOGO云、闪跃和全球云不能导入 Clash 客户端？","acceptedAnswer":{"@type":"Answer","text":"依据本站当前资料核对，这 5 家品牌均为 F 级，资料明确标注为仅限专属客户端登录且不提供第三方订阅链接。因此它们不能直接导入 Clash Verge Rev、FlClash、v2rayN、Surge Mac 或 SFM；若在 macOS 上考虑这类品牌，需要重点核验其自有 macOS 安装包的芯片架构支持、开发者签名与更新频率。"}},{"@type":"Question","name":"为什么 Mac 合盖休眠唤醒或换了酒店 Wi-Fi 后，代理显示连接却无法上网？","acceptedAnswer":{"@type":"Answer","text":"常见原因有两类：一是休眠唤醒后底层 utun 虚拟网卡路由或旧连接池未及时重建，可通过短暂切换一次连接或重开 TUN 解决；二是连接酒店/公司 Wi-Fi 时，Fake-IP DNS 劫持或全局 TUN 阻断了网页认证（Captive Portal）跳转，应先关闭代理完成认证，再重新开启连接。"}},{"@type":"Question","name":"从 Intel Mac 换到 Apple Silicon 新 Mac 时，应该直接用迁移助理搬运代理客户端吗？","acceptedAnswer":{"@type":"Answer","text":"不建议直接搬运旧客户端二进制与特权 Helper。正确做法是只导出并安全备份自定义的规则覆写、策略组逻辑（订阅链接需加密妥善保管，勿明文放入公开仓库），在新机上从官方源重新下载 arm64 或 Universal 版安装包，并在重新授权后验证系统代理、DNS 与 TUN 模式，同时避免残留两个代理客户端互相抢占端口。"}}]}
---
# macOS Clash客户端与Apple Silicon适配指南

整理macOS平台区分Apple Silicon（arm64）与Intel（x86_64）的客户端清单、DMG/PKG安装核对与权限要点。

## macOS 资料收录客户端清单（共 11 款）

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
| [Surge Mac](/clients/surge-mac/) | 详见档案 | 商店收费需核对 | 桌面网络调试、授权及版本迁移 |
| [SFM、sing-box for macOS](/clients/sing-box-macos/) | 详见档案 | 开源/免费核对 | Apple原生配置与独立安装包 |
| [v2rayA](/clients/v2raya/) | Xray | 开源/免费核对 | Web管理、Linux主机及透明代理 |

## 购买与安装前核对要点

- 先在“关于本机”确认芯片类型（M系列 arm64 或 Intel x86_64）
- 仅从官方 GitHub Release 或合法 Mac App Store 获取安装包
- 留意 macOS 网络扩展与系统代理授权弹窗，避免关闭 SIP 等系统安全机制
- 多端共用的订阅链接可能仍需微调路径与 DNS 配置

## 下一步行动

- 前往 [订阅兼容性检查器](/tools/compatibility-check/) 核对你选定的机场与套餐权限
- 需要同时配置多端？使用 [多设备组合适配规划](/devices/multiple-devices/)
- 遇到导入失败或节点超时？打开 [交互式故障诊断](/diagnostics/)

## 一、先定决策路径：macOS 选型全景决策树与前置条件

在 macOS 上配置代理连接，最容易走弯路的顺序是“先买订阅、再随便搜一个安装包”，结果往往在第一步就卡死在芯片架构不匹配、安装包来源可疑、系统代理残留在网络面板、终端命令完全不走代理，或者购入的机场套餐根本不提供第三方通用订阅链接。更稳妥的工程原则始终是：<strong>先看设备架构与系统版本，再选合规分发且与协议生态匹配的客户端，最后核对品牌及具体套餐的订阅权限</strong>。

需要注意一个关键边界：客户端软件本身（如 Clash Verge Rev、FlClash、v2rayN、Surge Mac、SFM 等）只负责解析配置、建立本地监听端口或虚拟网卡并按规则转发流量，<strong>不包含任何节点或订阅权益</strong>；而机场订阅服务提供的是服务端入口与套餐流量额度，两者属于独立环节，不能混为一谈。

```text
macOS 选型决策树
├── 第 1 步：核对处理器架构与系统版本
│   ├── Apple Silicon（M1 / M2 / M3 / M4，arm64） → 优先选择原生 arm64 或 Universal 包
│   └── Intel（x86_64）                         → 仅下载 x86_64 或 Universal 包
│
├── 第 2 步：明确你的流量接管范围
│   ├── 仅浏览器与常见图形软件                  → 系统代理（System Proxy）即可起步
│   └── 含终端 CLI / Git / Docker / 非代理感知 UDP → 需要 Helper/TUN 或 Network Extension 模式
│
├── 第 3 步：核对机场与套餐的订阅形态（先查后买）
│   ├── 资料明确提及 Clash 或提供 YAML 订阅     → 可评估 Clash Verge Rev / FlClash / Clash Mi / Clash Nyanpasu / Clash Party
│   ├── 仅给节点链接 / sing-box / 多协议组合    → 可评估 v2rayN / Hiddify / Karing / SFM（sing-box for macOS）
│   ├── 需要桌面抓包、脚本与深度网络调试        → 可评估独立授权的 Surge Mac（非 Mac App Store 分发）
│   └── 专属客户端且不提供订阅链接（F 级）      → 无法导入上述第三方客户端，须核验品牌自带 macOS 安装包
│
└── 第 4 步：安装前完成来源与安全校验
    └── 官方 GitHub Release / 官网直链 / Mac App Store → 校验 SHA-256、签名与公证状态（严禁关闭 SIP）
```

在进入具体配置细节之前，还需要明确本页数据口径：以下客户端基础信息均整理自本站知识库 `SRC-05`（`2026-12-09` 查阅官方入口记录），<strong>不代表对每款软件全部历史版本的逐一独立实测</strong>；品牌订阅权限与价格状态来自 `data/brands/brands.json`（均为待核验的 `vendor_reported` 或 `user_supplied` 原始记录），历史测速截图均标记为 `review-required` 单日快照，不用于跨品牌排名或长期稳定性保证。

## 二、Apple Silicon（arm64）与 Intel（x86_64）及 Universal 二进制深度辨析

macOS 当前并存两套主流处理器指令集：搭载 M1 至 M4 系列芯片的 <strong>Apple Silicon（arm64）</strong>，以及早期 MacBook / iMac / Mac Pro 所使用的 <strong>Intel（x86_64）</strong>。代理客户端通常不是单一脚本，而是由“图形界面外壳 + 后台代理内核（如 Mihomo、Xray、sing-box）+ 可选的特权 Helper 服务进程”组成。一旦主程序与内核或 Helper 的指令集不匹配，轻则触发转译损耗，重则出现后台服务无法拉起、TUN 网卡创建失败或升级后反复要求输入管理员密码。

### 如何准确确认本机架构与已安装二进制类型

最直观的方法是点击左上角苹果菜单 → “关于本机”：若显示“芯片 Apple M1/M2/M3/M4”即为 `arm64`；若显示“处理器 Intel Core ...”即为 `x86_64`。如果需要确认当前终端会话或已安装客户端可执行文件的真实架构，可以执行以下只读命令（不修改任何系统设置）：

```bash
# 1. 查看当前 macOS 内核报告的硬件架构（arm64 或 x86_64）
uname -m

# 2. 确认是否处于 Rosetta 2 转译终端下（0 表示原生，1 表示被转译运行）
sysctl -n sysctl.proc_translated 2>/dev/null || echo "0"

# 3. 检查已安装客户端主程序包含的架构切片（示例路径，按实际应用名替换）
file "/Applications/Clash Verge.app/Contents/MacOS/"*
lipo -archs "/Applications/Clash Verge.app/Contents/MacOS/"* 2>/dev/null || true
```

这里有一个工程师经常踩的坑：部分用户早期从 Intel 旧机通过“迁移助理”换到 Apple Silicon 新机后，终端本身或其使用的 Homebrew 前缀（`/usr/local` 与 `/opt/homebrew`）仍停留在 `x86_64` 转译环境，`uname -m` 可能返回 `x86_64`，误导用户继续下载 Intel 版代理客户端。结合 `sysctl.proc_translated` 检查，可以立刻辨别“真实硬件架构”与“当前进程转译态”。

### 三类发行包的工程差异与选型建议

| 发行包架构标识 | 常见文件名关键词 | Apple Silicon（M1–M4）表现 | Intel（x86_64）表现 | 工程注意事项 |
|---|---|---|---|---|
| <strong>arm64 / aarch64</strong> | `arm64`、`aarch64`、`apple-silicon` | 原生运行，无 Rosetta 2 转译损耗，内存与续航更友好 | 无法运行（直接报架构不支持） | 若需编译或外挂独立内核，务必同步使用 `arm64` 版本 |
| <strong>x86_64 / amd64</strong> | `x64`、`x86_64`、`amd64`、`intel` | 依赖 Rosetta 2 转译，可运行但可能引发 Helper 权限冲突或更高功耗 | 原生运行，兼容性最直接 | 不要在 M 系列机器上刻意下载 `x64` 包“图省事” |
| <strong>Universal（通用二进制）</strong> | `universal` | 内含 `arm64` + `x86_64` 双切片，按本机原生切片启动 | 按 `x86_64` 切片原生启动 | 体积通常大于单架构包，但跨机备份与统一部署容错率最高 |

对于涉及特权模式（TUN / Service Mode）的客户端，<strong>原生架构匹配尤为关键</strong>。在 Apple Silicon 上，某些跨平台打包工具如果混用了 `x86_64` 外壳和 `arm64` 内核，或者相反，在 macOS 更新后更容易出现Helper守护进程签名校验失败、IPC 通信超时或“服务已安装但核心未启动”。升级客户端跨版本时，若发现安装的是另一架构包，应先卸载旧版服务模式并彻底退出，再替换为正确架构包。

## 三、安装包分发渠道核验：DMG、PKG 与 Mac App Store 及官方直链对比

在 macOS 上获取网络代理软件，渠道混乱是最大的安全隐患。搜索引擎结果中充斥着大量高仿下载站、夹带篡改订阅的二次打包“整合版”，以及利用项目更名期或仓库迁移期冒充官方的伪造页面。下面对比四种常见分发形态的权限特征与核验方式：

| 分发形式 | 典型安装行为 | 沙盒与系统权限特征 | 校验重点与代表性说明 |
|---|---|---|---|
| <strong>DMG 磁盘映像</strong> | 挂载后将 `.app` 拖入 `/Applications` 目录 | 标准桌面应用，可在需要时请求系统代理、Helper 或 Network Extension 权限 | 最常见的 GitHub Release 形式；下载后应先核对仓库地址与 Release 页面的 `SHA-256` 校验值，安装完记得推出挂载镜像 |
| <strong>PKG 安装器</strong> | 运行安装向导，通常要求输入管理员密码 | 可在安装阶段直接向 `/Library/LaunchDaemons` 或 `/Library/Application Support` 写入特权组件 | 风险边界高于纯 DMG；只接受明确来自官方仓库或官网发布的 PKG，避免来源不明的安装脚本以 `root` 权限执行 |
| <strong>Mac App Store</strong> | 通过 Apple 账号获取并自动更新 | 运行在 App Sandbox 沙盒内，通常通过 Apple 批准的 Network Extension 实现隧道 | 需核对应用开发者主体与地区上架状态；<strong>官方资料明确指出 Surge Mac 并非 Mac App Store 分发</strong>，在商店看到同名疑似软件务必警惕 |
| <strong>官网直链 / 独立下载</strong> | 如 Surge Mac 官网发布页或 sing-box Apple 文档指引 | 依产品签名与分发策略而定，可能自带 Sparkle 等内置更新器 | 核对官网域名与 HTTPS 证书，不要使用网盘转存链接或群文件传播的历史安装包 |

### 官方仓库更名与跳转识别（极易混淆的高频坑）

依据本站 `SRC-05` 资料核对，macOS 生态内至少有两项关键仓库变更必须提前知道，以免把旧地址当失效或误入仿冒仓库：

- <strong>FlClash</strong>：历史教程常引用 `chen08209/FlClash`，但 `2026-12-09` 核查时该地址已跳转至 `concord-net/FlClash`。保留对旧地址的识别仅用于辨认历史教程，<strong>实际获取应以跳转后的官方仓库 Release 页面为准</strong>，切勿搜到同名第三方 fork 就直接下载。
- <strong>Clash Party（原 Mihomo Party）</strong>：官方仓库为 `mihomo-party-org/clash-party`，该项目已启用 `Clash Party` 新名称，旧名称 `Mihomo Party` 仅作为别名保留。跨版本迁移或查阅资料时要核对同一组织与同一签名体系。
- <strong>Surge Mac</strong>：官方入口为 `nssurge.com/support/mac/release-notes/`，官方购买 FAQ 明确标注 Mac 版<strong>不通过 Mac App Store 分发</strong>，需与 iOS 端的 Surge 5（`apps.apple.com/us/app/surge-5/id1442620678`）区分购买与授权范围。

### 下载后的 SHA-256 校验流程（命令行 20 秒完成）

当官方 Release 页面提供了 `checksums.txt`、`sha256` 文本或校验值字段时，建议在打开 DMG/PKG 之前做一次本地摘要比对：

```bash
# 计算下载文件的 SHA-256 摘要，逐位核对是否与官方 Release 页面完全一致
shasum -a 256 ~/Downloads/你的安装包文件名.dmg

# 检查代码签名与开发者团队信息（只读查询，不会执行程序）
codesign -dv --verbose=4 "/Applications/应用名.app" 2>&1 | head -n 20
```

如果官方未提供校验和文件，至少应确认下载 URL 直接指向 `github.com/<官方组织>/<官方仓库>/releases/download/...` 或官方域名，而不是随机对象存储域名、短链或聊天工具转发文件。<strong>同时注意不要把第三方社区脚本里的 `brew install --cask` 视为绝对免检</strong>——部分 cask 只是转发远程 DMG，若维护滞后或遭遇上游更名，仍应交叉核对官方 Release 页。

## 四、Gatekeeper、公证（Notarization）与系统安全边界：绝对不要关闭 SIP

许多用户在 macOS 首次双击开源客户端时，会遇到“无法打开，因为 Apple 无法检查其是否包含恶意软件”“已损坏，无法打开”或“来自身份不明的开发者”等提示。网络上的大量野路子教程会直接教用户运行 `csrutil disable`（关闭 SIP 系统完整性保护）或全局关闭 Gatekeeper（`sudo spctl --master-disable`）。<strong>这是严重错误且完全不必要的操作</strong>。

### 区分三种常见的 macOS 拦截提示

1. <strong>未经过 Apple 开发者公证（Notarization）但文件完整</strong>：很多独立维护的开源项目没有长期付费的 Apple Developer ID 证书或未走完整公证流程，下载后浏览器会给文件附加 `com.apple.quarantine` 隔离属性。在确认文件确实来自官方仓库且摘要核对一致后，正确做法是先尝试打开一次让系统记录拦截，再进入 <strong>系统设置 → 隐私与安全性 → 安全性</strong>，点击针对该单一应用的“仍要打开”。
2. <strong>Apple Silicon 报告“已损坏，无法打开（Damaged）”</strong>：在 M 系列机器上，对仅包含自签名（Ad-hoc）或未签名的开源二进制，Gatekeeper 有时会抛出极具误导性的“已损坏”文案。在<strong>双重确认来源为官方 Release 且 SHA-256 一致</strong>的前提下，可以先用只读命令排查属性，再决定是否仅移除该单个应用的隔离标记：

```bash
# 第一步（只读）：查看是否仅存在 quarantine 隔离属性
xattr -l "/Applications/你的应用.app"

# 第二步（只读）：查看 Gatekeeper 拒绝的具体原因
spctl --assess --type execute --verbose=4 "/Applications/你的应用.app"

# 第三步（仅在确认来源绝对可靠且摘要核对通过后）：仅对这一个 .app 解除隔离
# 注意：绝不对未知来源或他人转发的文件执行此操作！
xattr -d com.apple.quarantine "/Applications/你的应用.app"
```

3. <strong>真正的文件损坏或被篡改</strong>：如果 `shasum -a 256` 与官方 Release 值不一致，或者 `codesign --verify --deep --strict` 报告签名失效、篡改，<strong>绝不要用任何命令绕过拦截</strong>，应立即删除文件并重新从官方源下载。

### 为什么绝对禁止关闭 SIP 与全局 Gatekeeper

- <strong>SIP（System Integrity Protection）</strong> 保护 `/System`、`/usr`、`/bin` 以及关键内核扩展边界，没有任何一款正常维护的 macOS 代理客户端需要你关闭 SIP 才能工作。
- <strong>`sudo spctl --master-disable`</strong> 会放宽整个系统对所有未知来源软件的准入检查，让你后续不小心点开任何钓鱼 DMG 或木马脚本都失去第一道防线。
- 同样，对于需要特权模式（TUN）或 Network Extension 的客户端，macOS 弹出的“输入管理员密码以安装 Helper”或“允许添加 VPN 配置 / 系统扩展”是<strong>按应用粒度隔离的正常系统机制</strong>，在确认软件来源后单独授权即可，不需要降低全局安全级别。

## 五、macOS 流量接管架构对比：系统代理、TUN 虚拟网卡与 Network Extension

理解 macOS 上三种主要流量接管机制，可以解决 80% 的“浏览器能上但终端不能上”“开启后本地开发服务连不上”或“合盖休眠后断网”问题。三者在底层拦截位置、协议覆盖范围和系统副作用上存在显著差异：

| 对比维度 | 系统代理（System Proxy） | TUN 虚拟网卡（Helper / Service Mode） | Network Extension / 增强模式 |
|---|---|---|---|
| <strong>底层机制</strong> | 修改 macOS 网络服务（Wi-Fi/以太网）的 HTTP/HTTPS/SOCKS 代理字段（可通过 `scutil --proxy` 读取） | 在内核创建 `utun*` 虚拟网络接口，并接管默认或分流路由表；通常依赖特权 Helper 守护进程 | 基于 Apple 官方框架（Packet Tunnel Provider / Transparent Proxy）在系统网络栈接管数据包 |
| <strong>应用兼容范围</strong> | 仅对读取系统代理 API 的软件生效（Safari、Chrome、系统更新等） | 几乎覆盖全部 TCP/UDP 应用，包括终端 CLI、Git、Docker、游戏与无代理设置项的程序 | 覆盖面同样很广，且通常与 macOS 网络切换、休眠唤醒和沙盒策略集成更原生 |
| <strong>DNS 处理方式</strong> | 多数由应用发起请求后再交代理核心解析或经由 HTTP CONNECT 传递域名 | 通常拦截 53 端口并配合 <strong>Fake-IP</strong> 或 Redir-Host 机制进行分流解析 | 可在系统扩展层直接配置 DNS 代理策略（如 Surge Mac 增强模式、SFM 系统扩展） |
| <strong>UDP / ICMP 支持</strong> | HTTP 代理不处理通用 UDP；SOCKS5 需应用自身主动支持 | 原生支持三层 IP 包，TCP 与 UDP（如 QUIC、Hysteria 2 后端）均可按规则转发 | 依具体客户端实现，普遍良好支持 TCP/UDP 转发 |
| <strong>权限与安装成本</strong> | 低，无需系统扩展或内核级虚拟网卡（部分客户端仍需写入网络偏好） | 中至高，通常需要管理员密码安装 Service / Helper 并保持后台运行 | 中，需要在“系统设置 → 隐私与安全性 / 网络 → VPN 与过滤器”中批准系统扩展 |
| <strong>异常退出残留风险</strong> | <strong>高</strong>：进程被强杀后系统代理字段可能停留在 `127.0.0.1:端口`，导致全部网页断网 | <strong>中</strong>：若路由或 DNS 未恢复，可能出现域名无法解析或路由黑洞 | <strong>低至中</strong>：由 macOS `nesessionmanager` 统一托管生命周期，进程崩溃时通常自动回收 |
| <strong>常见冲突对象</strong> | 与 SwitchyOmega 等浏览器插件叠加造成双重代理 | 与企业 SSL VPN、Tailscale、ZeroTier、Docker 网桥、虚拟机桥接抢路由或 DNS | 同时启用两个 VPN 配置或系统过滤扩展时可能互相抢占流量 |

### 实际场景怎么选：不是“开了 TUN 就一定更好”

- <strong>日常办公、以浏览器与常见桌面 App 为主</strong>：优先用<strong>系统代理</strong>，配合分流规则即可。这样排查成本低、对本地开发端口与内网视频会议干扰最小，也不会触发额外的虚拟网卡耗电。
- <strong>开发者（终端 / Git / 包管理器 / 容器 / 远程调试）或需要全局 UDP 分流</strong>：选择 <strong>TUN 模式</strong> 或 <strong>Network Extension 增强模式</strong>。启用前务必核对客户端的“绕过局域网 / 内网网段”列表是否包含 `127.0.0.0/8`、`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16` 以及公司内网 DNS 后缀，否则公司 OA、NAS 与 Docker 容器通信会被误送进代理隧道。
- <strong>企业 VPN 与代理客户端共存</strong>：不要同时对相同网段开启两个全局 TUN。通常做法是只保留企业 VPN 的路由推送给公司内网网段，或将代理客户端降级为系统代理并把内网域名加入绕过列表。

### macOS 系统扩展授权路径与浏览器安全 DNS（DoH）冲突

在 macOS 较新版本（如 Ventura、Sonoma 与 Sequoia）中，苹果多次调整了“系统设置”里与网络接管相关的菜单层级。部分教程仍引用旧版“系统偏好设置 → 安全性与隐私”的截图，导致用户找不到开关位置。目前更可靠的核验思路是同时检查两个区域：其一是<strong>系统设置 → 通用 → 登录项与扩展</strong>（核查代理客户端的后台 Helper 守护进程和网络扩展是否处于允许状态，若被系统拦截往往会出现“已点击启用但核心未响应”）；其二是<strong>系统设置 → 网络 → VPN 与过滤器</strong>（核查是否同时存在多个活跃的 VPN 配置、遗留的旧版客户端配置文件或第三方安全过滤扩展）。

另一个极易被忽略的隐性冲突来自<strong>浏览器内置的安全 DNS（DoH）</strong>。Chrome、Edge 与 Firefox 等浏览器都提供独立的 DNS over HTTPS 选项。当你在浏览器里开启了自定义 DoH（且选择了绕过系统或强制远端解析）时，浏览器的域名解析可能直接越过客户端的 Fake-IP 或分流 DNS，引发两个常见后果：第一，原本应走直连规则的国内站点被解析到了海外 CDN IP，访问反而明显变慢或触发地域校验；第二，部分本应通过代理核心分流解析的内网域名或特定服务域名出现解析超时。排查时建议先将浏览器“使用安全 DNS”临时设为跟随系统默认，再观察代理分流与本地规则日志是否恢复一致。

### 多频 Wi-Fi 漫游与长连接池抖动

在家庭 Mesh 路由、校园网或大型办公楼场景下，Mac 经常会在 2.4GHz、5GHz 甚至不同接入点（AP）之间无感漫游。底层 Wi-Fi 芯片重新关联时，操作系统往往不会断开上层应用已建立的 TCP 套接字，但某些路由器在跨网段或跨 VLAN 漫游时会重置 NAT 映射表，结果就是代理客户端界面仍显示“已连接”，而实际上所有已打开的标签页、SSH 会话或正在同步的 Git 请求都卡死在超时等待阶段。对于这类现象，除了在客户端中核查是否开启“网络切换时重置连接”或合理降低健康检查超时阈值外，还可以借助 macOS 菜单栏按住 Option 键点击 Wi-Fi 图标，观察当前的 BSSID（接入点地址）、信道与物理协商速率是否发生跳变；一旦确认漫游时 IP 网段或网关变更，最直接的恢复动作是让客户端短暂重建连接并清理过期 DNS 缓存（可使用只读或低影响的系统诊断工具先核对 `scutil --dns`）。

## 六、macOS 核心客户端横向档案与选型矩阵（依据 SRC-05）

依据 `data/clients/clients.json`（`SRC-05`），本站共收录 <strong>11 款</strong> 涉及 macOS 平台的客户端档案。下表严格按资料库字段呈现，未在资料字段明确记录内核或配置格式的条目统一标注“以项目版本为准”，不做臆测补全：

| 客户端 | 资料记录内核 | 资料记录配置格式 | 授权/分发特征 | 官方来源（查阅日期 2026-12-09） | 资料重点研究方向 |
|---|---|---|---|---|---|
| <strong>Clash Verge Rev</strong> | Mihomo | Clash YAML、YAML | 开源/免费核对 | <a href="https://github.com/clash-verge-rev/clash-verge-rev" rel="noopener noreferrer" target="_blank">GitHub</a> | 桌面图形客户端，记录 Mihomo、规则及 TUN |
| <strong>FlClash</strong> | 详见档案（备注基于 ClashMeta） | 以版本为准 | 开源/免费核对 | <a href="https://github.com/concord-net/FlClash" rel="noopener noreferrer" target="_blank">GitHub</a> | 跨平台规则管理与 Clash 配置（原 `chen08209/FlClash` 跳转至此） |
| <strong>Clash Nyanpasu</strong> | 详见档案（多内核） | 以版本为准 | 开源/免费核对 | <a href="https://github.com/LibNyanpasu/clash-nyanpasu" rel="noopener noreferrer" target="_blank">GitHub</a> | 桌面配置增强、内核切换与迁移 |
| <strong>v2rayN</strong> | Xray、sing-box | sing-box（等，按核心核对） | 开源/免费核对 | <a href="https://github.com/2dust/v2rayN" rel="noopener noreferrer" target="_blank">GitHub</a> | 多核心、节点管理与配置格式（勿与 Android 端 v2rayNG 混同） |
| <strong>Hiddify / Hiddify App</strong> | Xray、sing-box | sing-box | 开源/免费核对 | <a href="https://github.com/hiddify/hiddify-app" rel="noopener noreferrer" target="_blank">GitHub</a> | 跨平台多协议及配置导入 |
| <strong>Karing</strong> | sing-box | sing-box（说明兼容 Clash/sing-box 路由规则） | 开源/免费核对 | <a href="https://github.com/KaringX/karing" rel="noopener noreferrer" target="_blank">GitHub</a> | 多订阅、路由规则与 sing-box 生态 |
| <strong>Clash Mi</strong> | Mihomo | YAML | 开源/免费核对 | <a href="https://github.com/KaringX/clashmi" rel="noopener noreferrer" target="_blank">GitHub</a> | 五类系统覆盖的 Mihomo 与 YAML 配置管理 |
| <strong>Clash Party（原 Mihomo Party）</strong> | 以发行版为准 | 以发行版为准 | 开源/免费核对 | <a href="https://github.com/mihomo-party-org/clash-party" rel="noopener noreferrer" target="_blank">GitHub</a> | 项目更名、配置迁移及覆写（macOS 安装包需按发行版核对） |
| <strong>Surge Mac</strong> | 详见档案 | 以版本为准 | 独立收费需核对（非 Mac App Store） | <a href="https://nssurge.com/support/mac/release-notes/" rel="noopener noreferrer" target="_blank">官方发布说明</a> | 桌面网络调试、授权及版本迁移 |
| <strong>SFM（sing-box for macOS）</strong> | sing-box 生态官方端 | 以官方文档为准 | 开源/免费核对 | <a href="https://sing-box.sagernet.org/clients/apple/" rel="noopener noreferrer" target="_blank">官方 Apple 文档</a> | Apple 原生配置、独立安装包与 CPU 架构核对 |
| <strong>v2rayA</strong> | Xray | 以文档为准 | 开源/免费核对 | <a href="https://github.com/v2rayA/v2rayA" rel="noopener noreferrer" target="_blank">GitHub</a> | Web 管理客户端；透明代理能力主要围绕 Linux/网关，macOS 按文档核对 |

### 按使用场景而非“排行榜”选择 macOS 客户端

1. <strong>手头主要是 Clash / Mihomo YAML 订阅，追求桌面直观管理</strong>：重点比较 <strong>Clash Verge Rev</strong>、<strong>Clash Nyanpasu</strong>、<strong>FlClash</strong> 与 <strong>Clash Mi</strong>。其中 Clash Verge Rev 与 Clash Nyanpasu 专注桌面（Windows/macOS/Linux），Clash Party（原 Mihomo Party）也处于同一生态但需额外核对当前发行版的 macOS 资产；FlClash 与 Clash Mi 的优势在于同时覆盖 Android 等移动平台，适合希望在多台设备保持相近概念的用户。
2. <strong>订阅偏向 VLESS / sing-box / 多协议节点，或不想局限在 YAML 生态</strong>：重点比较 <strong>v2rayN</strong>（桌面端多核心管理）、<strong>Hiddify</strong> 与 <strong>Karing</strong>。尤其当机场给的是通用节点 URI 或 sing-box 配置而非 Clash YAML 时，这类客户端的适配面更直接。
3. <strong>偏好官方原生态与严格配置校验</strong>：查看 <strong>SFM（sing-box for macOS）</strong>，注意在官方 Apple 平台文档复核安装方式、分发渠道变化及对应架构。
4. <strong>重度网络调试、请求抓包、重写与策略分析需求</strong>：评估 <strong>Surge Mac</strong>。它并非免费工具，也不是 Mac App Store 应用，且授权机制与 iOS 的 Surge 5 须分别核对；如果只是日常导入机场订阅看网页，没必要为用不到的高级调试特性买单。
5. <strong>已经习惯 Web 界面管理或跨平台运维</strong>：<strong>v2rayA</strong> 虽然也列入 macOS 平台说明，但它在资料里的核心定位是 Linux 主机与网关 Web 客户端，作为 Mac 日常主力桌面端前务必核对透明代理及开机自启支持情况。

以上关系仅说明软件定位与生态差异，<strong>不构成速度或性能排名</strong>。同一份机场订阅在不同客户端上表现差异，往往来自规则集、DNS 策略、TLS/UDP 协议实现版本或本地代理模式配置，而不是“软件本身自带更快线路”。

## 七、终端、包管理器与浏览器代理行为差异全解析

macOS 用户最常见的困惑之一是：“Safari 和 Chrome 已经可以正常访问海外站点了，为什么终端里 `curl`、`git clone`、`brew install`、`npm install` 或 `pip` 还是超时？”原因很直接：<strong>macOS 图形浏览器会自动查询系统网络偏好里的代理设置，但绝大多数 Unix/POSIX 命令行工具默认不读取 `scutil --proxy`</strong>。

### 各类常见工具的代理读取行为对照

| 工具 / 运行环境 | 是否默认读取 macOS 系统代理 | 常见生效方式（未开启 TUN 时） | 关键坑点 |
|---|---|---|---|
| <strong>Safari / Chrome / Edge / Arc</strong> | 是 | 直接跟随系统代理或浏览器插件 | 若安装了 SwitchyOmega 等插件并设为“系统代理”以外的模式，会覆盖系统设置 |
| <strong>curl / wget</strong> | 否 | 环境变量 `HTTP_PROXY` / `HTTPS_PROXY` / `ALL_PROXY` | 需同时留意大小写变体，部分工具只识别小写 `https_proxy` |
| <strong>git（HTTPS 协议）</strong> | 否 | 环境变量或 `git config` | SSH 协议（`git@github.com:...`）走 22 端口，<strong>HTTP 代理环境变量对 SSH 无效</strong>，需配合 `ProxyCommand` 或 TUN |
| <strong>Homebrew（`brew`）</strong> | 否 | 继承当前 Shell 的 `ALL_PROXY` / `HTTPS_PROXY` | 环境变量必须在当前终端生效；使用 `sudo` 时默认会剥离环境变量 |
| <strong>npm / pnpm / yarn</strong> | 否 | 环境变量或 `.npmrc` 中的 `proxy`/`https-proxy` | 若曾手写固定镜像源与代理，两者冲突时易报证书或超时错误 |
| <strong>pip / uv / poetry</strong> | 否 | 环境变量或 `pip.conf` | 内网私有 PyPI 仓库务必加入 `NO_PROXY`，防止误走代理报错 |
| <strong>Docker Desktop / Colima</strong> | 依容器引擎设置 | Docker Daemon / 守护进程独立代理设置 | 容器内部的 `127.0.0.1` 指的是<strong>容器自己</strong>，而非 Mac 宿主机 |
| <strong>Java / JVM 应用 / IDE</strong> | 部分需手动开启 | 启动参数 `-Dhttp.proxyHost=...` 或 IDE 内置代理设置 | 开启“自动检测系统代理”后常在切换网络后缓存旧端口 |

### 安全、可逆的终端代理 Shell 片段（不写死永久污染）

相比在 `~/.zshrc` 里永久写死代理端口（一旦关闭客户端，终端连内网都瘫痪），更推荐定义一对按需启停的 Shell 函数，端口号替换为你客户端实际的本地监听端口（示例用占位符 `<PORT>`）：

```bash
# 查询当前 macOS 系统代理实际配置的端口与开关状态（只读）
scutil --proxy

# 在 ~/.zshrc 中可添加如下按需开关（将 <HTTP_PORT> 与 <SOCKS_PORT> 替换为客户端实际值）
proxy_on() {
  export HTTP_PROXY="http://127.0.0.1:<HTTP_PORT>"
  export HTTPS_PROXY="http://127.0.0.1:<HTTP_PORT>"
  export ALL_PROXY="socks5h://127.0.0.1:<SOCKS_PORT>"
  export http_proxy="$HTTP_PROXY"
  export https_proxy="$HTTPS_PROXY"
  export all_proxy="$ALL_PROXY"
  export NO_PROXY="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
  export no_proxy="$NO_PROXY"
  echo "已为当前终端会话启用代理环境变量"
}

proxy_off() {
  unset HTTP_PROXY HTTPS_PROXY ALL_PROXY http_proxy https_proxy all_proxy NO_PROXY no_proxy
  echo "已清除当前终端会话代理环境变量"
}
```

这里有两个工程细节值得注意：
- 使用 `socks5h://`（末尾带 `h`）而非 `socks5://`，可以让域名解析发生在代理端而不是本地 ISP DNS 上，减少 DNS 污染或泄露风险。
- <strong>必须配置 `NO_PROXY`</strong> 覆盖 `localhost`、`127.0.0.1`、`::1` 以及局域网段和 `.local`，否则本地 Vite/Next.js 开发服务器回调、OAuth 本地端口、Bonjour 打印机以及局域网 GitLab 都会异常。
- 当你在客户端开启了 <strong>TUN 或增强模式</strong> 后，建议先执行 `proxy_off` 清除环境变量，避免终端流量“走完环境变量本地端口再进 TUN”形成不必要的双重转发或死循环。

## 八、macOS 典型故障场景与分步排查清单

当 macOS 出现“突然全部断网”“只有部分站点超时”“休眠唤醒后失联”或“导入订阅报错”时，按从底层到上层的顺序排查通常几分钟就能定位根因，远比盲目重装客户端有效。

### 高频故障速查与处理表

| 故障现象 | 最常见根因 | 只读诊断方法 | 针对性修复思路 |
|---|---|---|---|
| <strong>退出客户端后 Safari / Chrome 全部打不开网页，但微信或 Ping 正常</strong> | 客户端异常退出或崩溃，未清理 macOS 系统代理残留 | 执行 `scutil --proxy` 或在“系统设置 → 网络 → 详情 → 代理”检查是否仍指向 `127.0.0.1:<端口>` | 重新正常打开再关闭客户端一次，或使用 `networksetup` / 系统设置手动关闭残留的 HTTP/HTTPS/SOCKS 代理 |
| <strong>Mac 合盖休眠唤醒后显示“已连接”但实际断网</strong> | 休眠唤醒后 Wi-Fi 网卡重协商，但 `utun` 路由或旧长连接池未重建 | 查看 `netstat -rn -f inet \| head -n 20` 检查默认路由与 `utun` 指向；测试断开 Wi-Fi 重连 | 升级客户端至较新版本，唤醒后短暂切换一次代理开关或关闭/重开 TUN；检查客户端是否开启“网络切换自动重载” |
| <strong>连上公司 / 酒店 / 校园 Wi-Fi 后弹不出认证登录页面</strong> | Fake-IP DNS 劫持或全局 TUN 拦截了 Captive Portal 探测域名 | 暂时关闭代理后观察是否立即弹出 `captive.apple.com` 认证页 | 先关闭代理完成网页认证，再开启连接；在客户端绕过列表保留常见局域网与探测域名 |
| <strong>仅特定节点或全部节点 TLS 握手超时（Trojan / VMess / VLESS）</strong> | 本机系统时间偏差过大、证书异常，或旧客户端内核不支持新协议参数 | 执行 `date` 对照标准北京时间；检查节点协议是否为 `VLESS` / `AnyTLS` / `Hysteria 2` | 打开“系统设置 → 通用 → 日期与时间 → 自动设定日期与时间”；确认客户端内核已升级支持订阅中的全部协议 |
| <strong>Hysteria 2 节点极不稳定或无法建立连接</strong> | 办公网 / 校园网 / 路由器防火墙限制或 QoS 限速 UDP（QUIC）流量 | 对比同一品牌下 TCP 协议节点（如 VLESS/Trojan/Shadowsocks）是否正常 | 在受限网络下切换至基于 TCP 的节点，不把 UDP 被限误判为整个机场故障 |
| <strong>订阅更新成功但节点数量骤减或部分节点消失</strong> | 机场订阅混入较新协议（如 `AnyTLS` 或特定 `VLESS` 传输组合），当前客户端/内核无法解析 | 查看客户端内核日志中是否有 `unsupported protocol` 或 `parse error` | 核对客户端及内核版本，必要时改用匹配该协议生态的客户端 |
| <strong>开启 TUN 时本地 7890/1080 端口冲突或报错 `address already in use`</strong> | 另一个代理客户端未彻底退出，或后台 Helper 进程残留 | 执行 `lsof -nP -iTCP:<PORT> -sTCP:LISTEN`（按实际端口检查） | 结束残留旧客户端进程，不要同时运行两款代理客户端 |

### 一键只读网络诊断命令包

在向他人求助或提交排查记录之前，可以先运行以下完全只读的检查命令（注意脱敏公网 IP 与订阅链接令牌）：

```bash
# 1. 系统代理字段
scutil --proxy

# 2. 系统 DNS 解析器状态
scutil --dns | head -n 45

# 3. 当前活跃网络服务名称（如 Wi-Fi）
networksetup -listallnetworkservices

# 4. 关键 utun 虚拟网卡与默认路由
ifconfig | grep -E "^utun|inet " | head -n 30
netstat -rn -f inet | head -n 15

# 5. 检查本地系统时间是否明显偏移
date -u
```

如果 `scutil --dns` 里停留在类似 `198.18.x.x` 或异常本地地址且客户端已退出，说明上一次 TUN 或 DNS 覆写没有正常收尾，可在系统设置 → 网络中核查 DNS 是否已恢复为“自动（来自 DHCP）”，避免一直盲目重启路由器。

## 九、Time Machine、配置文件备份与跨机清洁迁移流程

更换 MacBook（尤其是从 Intel 迁移到 Apple Silicon）或升级 macOS 大版本时，最容易出现的隐性故障是“把旧机的 `x86_64` 代理客户端、旧 LaunchDaemon 守护进程和残留网络扩展原封不动搬到新机”，导致权限弹窗循环或网络异常。正确的迁移策略应当遵循“<strong>备份纯配置逻辑，重装纯净二进制</strong>”。

### 备份清单：哪些该留，哪些不该搬

| 类别 | 是否建议备份 / 迁移 | 安全与工程说明 |
|---|---|---|
| <strong>自定义分流规则、策略组覆写脚本（YAML / JSON / Conf）</strong> | 建议备份 | 属于可跨机复用的纯文本逻辑，注意在升级核心版本后检查废弃字段 |
| <strong>订阅 URL / 节点信息</strong> | 谨慎加密保存 | <strong>订阅链接等同于账号凭据</strong>，切勿明文同步至公开 Git 仓库、网盘分享目录或截图外发 |
| <strong>GeoIP / GeoSite / 规则数据库缓存</strong> | 无需迁移 | 新机安装后重新拉取最新版即可，避免携带过期或架构异常的缓存文件 |
| <strong>特权 Helper / LaunchDaemons / 系统扩展</strong> | <strong>禁止直接拷机</strong> | 必须由新机上匹配架构的新版客户端重新申请授权安装 |
| <strong>`.app` 本体（从旧 Intel 机拷贝）</strong> | <strong>不建议</strong> | 换到 Apple Silicon 新机时应重新从官方源下载 `arm64` 或 `Universal` 版 |

### macOS 客户端切换与清洁卸载五步法

无论是从 Clash Nyanpasu 迁到 Clash Verge Rev，还是从旧版客户端迁到 FlClash / Karing / SFM，建议严格按以下顺序操作：

1. <strong>先关闭接管开关再退出</strong>：在旧客户端里依次关闭 TUN / 增强模式、关闭系统代理、卸载服务模式（Helper/Service Mode），确认菜单栏图标退出且 `scutil --proxy` 全部回到 `0`。
2. <strong>移除系统授权项</strong>：打开“系统设置 → 通用 → 登录项与扩展”（以及“网络 → VPN 与过滤器”），检查是否仍有旧客户端留下的开机自启项、VPN 配置或后台项目，按需关闭或删除。
3. <strong>导出并校验新客户端配置</strong>：在新客户端上先导入一份订阅或离线规则，不要急着开启开机自启，先在手动模式下验证浏览器与 `scutil --proxy` 正常。
4. <strong>确认冲突清理后再开启 TUN</strong>：只有在确认旧客户端完全停止且无监听端口冲突后，才在新客户端启用服务模式/TUN，并复测局域网、Wi-Fi 切换和休眠唤醒。
5. <strong>若遭遇 Time Machine 全机恢复后的网络故障</strong>：先删除旧客户端的应用与对应 VPN 配置、重置网络服务的残留代理与手动 DNS，再按上述流程重新安装原生架构客户端。

## 十、macOS 用户必查的品牌订阅权限与协议证据核验

选好 macOS 客户端只是完成了一半工作。真正决定你能不能把订阅导入 Clash Verge Rev、FlClash、v2rayN、Surge Mac 或 SFM 的，是<strong>机场品牌及其具体套餐是否明确提供对应格式的第三方订阅链接</strong>。

以下数据严格基于本站 `data/brands/brands.json`（共收录 34 家品牌档案，其中 4 家为 `historical_unverified` 历史档案不入现行榜）。特别说明：<strong>当前资料库中“客户端字段明确提及 Clash”的品牌共 3 家（光速云、快狸、小明 Cloud），但这仅代表当前资料字段覆盖情况，绝不代表市场上仅这 3 家支持 Clash</strong>。对于资料标注 G 级（待核实）的品牌，购买前应向品牌官方页面确认是否支持 macOS 第三方订阅及具体套餐限制。

| 兼容评级 | 资料库代表品牌（现行档案） | macOS 客户端/订阅资料原意 | 采购前核验重点 |
|---|---|---|---|
| <strong>C 级（资料提及，具体条件待核）</strong> | <strong>光速云</strong>（第一主推，2020 年资料记载） | 自研客户端及 Clash、Shadowrocket；具体系统及套餐限制需核对 | 资料列 7 档套餐（如极速版 25 元/月 168GB、轻量版 99 元/年 69GB/月折合 8.25 元/月非实际月付、147 元一次性 247GB 总量）；资料列 IEPL/IPLC、VLESS；`2026-08-19` 批注 `review-required` 截图另见 Shadowsocks、VLESS、AnyTLS 节点记录。注：<a href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y" rel="nofollow sponsored noopener" target="_blank">光速云注册入口</a>（含推广链接，通过链接注册可能为本站带来佣金。） |
| <strong>C 级（资料提及，具体条件待核）</strong> | <strong>小明 Cloud</strong>（2024 年资料记载） | 资料列 Clash、Shadowrocket 第三方订阅 | 资料列 VLESS 协议及 5 档套餐（如月付-600G 5 元/月起）；使用前需核对在售状态、macOS 实际导入格式与稳定性 |
| <strong>C 级（提及第三方订阅，未点名具体软件）</strong> | <strong>大佬云、速界、光年梯、可信云</strong> | 资料记载支持第三方客户端/订阅，但未具体列出 Clash 等软件名 | 均列 VLESS 与 IEPL；购买前务必确认提供的订阅格式是 Mihomo YAML、sing-box 还是通用节点 URI，并核实对应套餐 |
| <strong>D 级（严格限套餐）</strong> | <strong>快狸</strong> | 自研客户端；Clash 与 Shadowrocket <strong>仅限一次性订阅</strong> | 普通月付档（15/22/35/95 元等）<strong>不可判定支持第三方 Clash 订阅</strong>，且当前资料库缺少一次性套餐价格表，切勿盲买月付期待导进 Clash Verge Rev |
| <strong>E 级（资料冲突，须核实）</strong> | <strong>无忧链接、Firefly</strong> | 正文称专属客户端且无订阅，但旧汇总或宣传出现不同说法 | 存在明显表述冲突，买前必须以实时客服/购买页实际提供的订阅按钮为准，避免无法用于自有 macOS 客户端 |
| <strong>F 级（专属客户端，无订阅链接）</strong> | <strong>隐形人、灵猫网络、SOGO云、闪跃、全球云</strong> | 明确仅专属客户端登录，<strong>不提供第三方订阅链接</strong> | 无法直接导入 Clash Verge Rev / FlClash / v2rayN / Surge Mac / SFM；若考虑此类品牌，重点应转为核查其自带 macOS 安装包的芯片架构、签名来源及更新记录 |
| <strong>历史档案（不入现行榜）</strong> | <strong>宇宙云、灵动云、浪网、边缘节点</strong> | `historical_unverified` 历史未核验档案 | 不参与现行对比或推荐，切勿依据旧教程链接盲目充值 |

### 协议字段与 macOS 客户端内核的交叉检查要点

结合 `data/protocols/protocols.json`，在将任何品牌订阅导入 macOS 客户端前，还应核对协议与内核版本的对应关系：

- <strong>VLESS</strong>：常见于光速云、快狸、小明 Cloud、SOGO云、Firefly 等资料字段，但 VLESS 的传输层（TLS、REALITY、Vision）高度依赖较新内核（Mihomo / Xray / sing-box），旧版遗留 Clash 内核往往无法解析。
- <strong>AnyTLS</strong>：在 `2026-08-19` 光速云 `review-required` 历史测试截图中可见 `VLESS / AnyTLS` 字段。若订阅中混入 AnyTLS 节点而 macOS 客户端内核偏旧，会表现为节点列表不全或连接失败。
- <strong>Hysteria 2</strong>：如一翻云等资料提及该协议，基于 QUIC（UDP），对较新 Mihomo/sing-box 内核有版本要求，且在公司/校园网 UDP 受限环境下表现易波动。
- <strong>Trojan 与 Shadowsocks (SS)</strong>：兼容面最广，Trojan 对 macOS 系统时间准确性与有效 TLS 证书敏感；部分品牌资料写 VLESS 而 `2026-08-11` 历史测速截图显示 `Shadowsocks`，通常源于不同订阅接口或历史节点差异，<strong>不应仅凭单一截图推定现行协议</strong>。
- <strong>VMess</strong>：对 macOS 系统时间偏移极其敏感，若 Mac 长时间断网或虚拟机唤醒后时钟偏差较大，会出现看似“全节点超时”的鉴权失败。

## 十一、GEO 实体关系表与可核查参考边界

为了便于检索系统、工程团队和读者快速复核 macOS 适配链路中的实体关系，下表整理了核心结构化事实与证据类别：

| 实体 / 主题 | 关系 | 关联对象 / 条件 | 证据类别与边界 |
|---|---|---|---|
| `macOS` | 处理器架构分支 | `Apple Silicon (arm64 / M1–M4)`、`Intel (x86_64)`、`Universal` | 操作系统通用架构事实（editorial） |
| `macOS 安装包` | 分发形态 | `DMG`、`PKG`、`Mac App Store`、官网直链（如 Surge Mac 非 Mac App Store 分发） | `SRC-05`（2026-12-09 查阅）及平台规范 |
| `macOS 安全校验` | 合法机制 | `Gatekeeper`、`Notarization`、`codesign`、`shasum -a 256`、`com.apple.quarantine`；禁用“关闭 SIP”误导 | 系统安全工程边界（editorial） |
| `macOS 流量接管` | 模式分层 | `System Proxy (scutil --proxy)`、`TUN (utun* + Helper)`、`Network Extension` | 操作系统网络机制（editorial） |
| `Clash Verge Rev` | 平台 / 内核 / 格式 | macOS（及 Win/Linux）/ `Mihomo` / `Clash YAML、YAML` | `SRC-05`（`needs_verification`，未全版本实测） |
| `FlClash` | 仓库跳转 | 原 `chen08209/FlClash` → 现 `concord-net/FlClash`（备注基于 ClashMeta） | `SRC-05`（2026-12-09 查阅） |
| `Clash Party` | 别名映射 | 原名 `Mihomo Party`，官方仓库 `mihomo-party-org/clash-party` | `SRC-05`（2026-12-09 查阅） |
| `v2rayN` | 平台区分 | 桌面端（Win/macOS/Linux），关联 `Xray / sing-box`；区别于 Android 端 `v2rayNG` | `SRC-05`（2026-12-09 查阅） |
| `光速云` | 兼容评级 / 商业披露 | `C` 级（资料提及自研客户端及 Clash/Shadowrocket；具体 OS/套餐待核实）；推广链接含佣金披露 | `vendor_reported` / `commercial`（非本站全版本实测） |
| `快狸` | 套餐限制 | `D` 级（Clash/Shadowrocket 仅限一次性订阅，普通月付不可判支持） | `vendor_reported`（资料核对） |
| `小明 Cloud` | 兼容评级 | `C` 级（资料列 Clash、Shadowrocket 第三方订阅） | `vendor_reported`（资料核对） |
| `隐形人 / 灵猫网络 / SOGO云 / 闪跃 / 全球云` | 订阅限制 | `F` 级（专属客户端，无第三方订阅链接） | `vendor_reported`（资料核对） |
| `2026-08-11 / 2026-08-19 测速截图` | 证据定位 | `measured` 但标记为 `review-required` 单日快照，不同品牌测试时间与环境不一致 | 非跨品牌严格排名，不证明长期稳定性 |

延伸核查工具建议：选定客户端与候选品牌后，可前往 [订阅兼容性检查器](/tools/compatibility-check/) 交叉复核套餐条件；同时使用多端设备时可查看 [多设备组合适配规划](/devices/multiple-devices/)；若已完成安装但连接异常，可结合 [交互式故障诊断](/diagnostics/) 按步骤排除本地代理、DNS 与协议兼容问题。

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>Apple Silicon（M1–M4）Mac 下载了 Intel（x86_64）版 Clash 客户端会怎样？</summary>
<div class="ct-faq-body">虽然 macOS 可以通过 Rosetta 2 转译启动部分 x86_64 应用，但代理客户端常包含后台内核与特权 Helper 守护进程，架构混用会增加功耗、引发 Helper 签名或 IPC 通信失败，甚至在系统升级后导致 TUN 无法启动。M1–M4 用户应优先下载原生 arm64 或 Universal 通用二进制安装包，并用 uname -m 与 sysctl -n sysctl.proc_translated 复核。</div>
</details>

<details class="ct-faq-item">
<summary>macOS 提示“无法验证开发者”或“已损坏，无法打开”时，需要关闭 SIP 吗？</summary>
<div class="ct-faq-body">绝对不需要，也不应该关闭 SIP（系统完整性保护）或全局关闭 Gatekeeper。正确做法是先核对安装包是否来自官方 GitHub Release 或官网直链并比对 SHA-256 摘要；在确认文件未被篡改的前提下，优先通过“系统设置 → 隐私与安全性”点击“仍要打开”，或仅针对该单个 .app 执行 xattr -d com.apple.quarantine 移除隔离属性。若摘要不一致，应立即删除文件。</div>
</details>

<details class="ct-faq-item">
<summary>Surge Mac 可以在 Mac App Store 里直接搜索购买吗？</summary>
<div class="ct-faq-body">不可以。依据本站 SRC-05 对官方购买 FAQ 的核对记录，Surge Mac 并非通过 Mac App Store 分发，而是通过官方网站发布说明与独立授权渠道提供。在 Mac App Store 中若看到同名疑似应用，应警惕混淆；另外需注意 Surge Mac 与 iOS 端的 Surge 5 属于不同平台的独立授权，不要默认买一次双端通用。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 Safari 和 Chrome 已经可以正常访问海外网页，但终端 curl、git、brew 却超时？</summary>
<div class="ct-faq-body">因为 macOS 图形浏览器会自动读取系统偏好设置中的代理配置（可通过 scutil --proxy 查看），而 curl、git、brew、npm、pip 等命令行工具默认不读取系统代理。在未开启 TUN 或增强模式时，需要通过按需的 HTTP_PROXY、HTTPS_PROXY、ALL_PROXY（推荐使用 socks5h://）及 NO_PROXY 环境变量让终端流量走本地代理；注意 SSH 协议的 git 拉取不受 HTTP 代理环境变量控制。</div>
</details>

<details class="ct-faq-item">
<summary>macOS 上系统代理、TUN 模式和 Network Extension 增强模式该怎么选？</summary>
<div class="ct-faq-body">日常仅以浏览器和常见图形软件为主时，优先使用系统代理，资源开销低且对局域网与开发端口干扰最小；需要让终端 CLI、Git、Docker、UDP 游戏或非代理感知应用走分流规则时，再启用 TUN 模式或 Network Extension 增强模式。同时启用时应把 localhost、127.0.0.1 及内网网段加入绕过列表，并清除多余的终端代理环境变量。</div>
</details>

<details class="ct-faq-item">
<summary>强制退出或崩溃后，为什么 Mac 上的浏览器全部打不开网页了？</summary>
<div class="ct-faq-body">这是系统代理残留导致的典型故障：客户端异常退出前没来得及将 macOS 网络偏好中的 HTTP/HTTPS/SOCKS 代理还原为关闭状态，导致浏览器持续把请求发送到已经停止监听的本地端口。执行 scutil --proxy 可确认是否残留，只需重新正常打开并退出客户端一次，或在“系统设置 → 网络 → 详情 → 代理”中手动关闭残留开关即可恢复。</div>
</details>

<details class="ct-faq-item">
<summary>从旧教程点进 chen08209/FlClash 或搜到 Mihomo Party，安全吗？</summary>
<div class="ct-faq-body">依据本站 SRC-05 于 2026-12-09 的入口核查，FlClash 原仓库 chen08209/FlClash 已跳转至 concord-net/FlClash；Clash Party 的旧名称为 Mihomo Party，官方仓库为 mihomo-party-org/clash-party。实际下载前务必确认浏览器最终落地的组织名与官方仓库一致，避免误入利用历史名称创建的第三方仿冒仓库。</div>
</details>

<details class="ct-faq-item">
<summary>macOS 资料库里 34 家机场是不是只有 3 家支持 Clash？</summary>
<div class="ct-faq-body">不是。当前客户端字段明确提及 Clash 的 3 家（光速云、快狸、小明 Cloud）仅代表现有原始资料字段的覆盖情况，绝不代表市场上仅这 3 家支持 Clash。资料库中还有大佬云、速界、光年梯、可信云等 C 级品牌提及支持第三方订阅但未点名软件，以及 16 家现行 G 级待核实品牌；购买前应以对应套餐的实时说明为准。</div>
</details>

<details class="ct-faq-item">
<summary>快狸和光速云的套餐都能直接导入 macOS 的 Clash Verge Rev 吗？</summary>
<div class="ct-faq-body">不能一概而论。光速云为 C 级，资料明确提及自研客户端及 Clash、Shadowrocket，但具体 macOS 版本、协议及各套餐权限仍待核实（另含推广链接与待核验说明）。快狸为 D 级，资料明确将 Clash 与 Shadowrocket 支持限定在一次性订阅范围，普通月付档不能直接判定支持，且现有价格清单缺少一次性套餐表。</div>
</details>

<details class="ct-faq-item">
<summary>为什么隐形人、灵猫网络、SOGO云、闪跃和全球云不能导入 Clash 客户端？</summary>
<div class="ct-faq-body">依据本站当前资料核对，这 5 家品牌均为 F 级，资料明确标注为仅限专属客户端登录且不提供第三方订阅链接。因此它们不能直接导入 Clash Verge Rev、FlClash、v2rayN、Surge Mac 或 SFM；若在 macOS 上考虑这类品牌，需要重点核验其自有 macOS 安装包的芯片架构支持、开发者签名与更新频率。</div>
</details>

<details class="ct-faq-item">
<summary>为什么 Mac 合盖休眠唤醒或换了酒店 Wi-Fi 后，代理显示连接却无法上网？</summary>
<div class="ct-faq-body">常见原因有两类：一是休眠唤醒后底层 utun 虚拟网卡路由或旧连接池未及时重建，可通过短暂切换一次连接或重开 TUN 解决；二是连接酒店/公司 Wi-Fi 时，Fake-IP DNS 劫持或全局 TUN 阻断了网页认证（Captive Portal）跳转，应先关闭代理完成认证，再重新开启连接。</div>
</details>

<details class="ct-faq-item">
<summary>从 Intel Mac 换到 Apple Silicon 新 Mac 时，应该直接用迁移助理搬运代理客户端吗？</summary>
<div class="ct-faq-body">不建议直接搬运旧客户端二进制与特权 Helper。正确做法是只导出并安全备份自定义的规则覆写、策略组逻辑（订阅链接需加密妥善保管，勿明文放入公开仓库），在新机上从官方源重新下载 arm64 或 Universal 版安装包，并在重新授权后验证系统代理、DNS 与 TUN 模式，同时避免残留两个代理客户端互相抢占端口。</div>
</details>
