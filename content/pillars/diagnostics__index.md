## 一、四层故障隔离模型：把 90% 的报错一次定位到正确层级

遇到代理连接异常时，新手最容易犯两个错误：一是<strong>同时改五个设置</strong>（改完既不知道哪一步修好的，也把原本正常的配置搞乱了）；二是<strong>一上来就怀疑机场跑路并盲目买第二家</strong>。更稳妥的做法是严格沿用四层隔离模型，<strong>自底向上逐层排查，一次只变更一个变量</strong>：

| 层级 | 检查对象 | 典型表现 | 优先验证动作（只读/零破坏） | 对应分项指南 |
|---|---|---|---|---|
| <strong>L1 物理与基础网络</strong> | Wi-Fi / 蜂窝 / 光猫 / ISP / 路由器出口 | 直连网页也打不开、认证页面未登录、切网络后突然好转 | 暂时关闭代理软件，确认裸网能否访问常规国内网站 | [网络与 TUN 排查](/diagnostics/network/) |
| <strong>L2 操作系统环境</strong> | 系统时间、系统代理残留、TUN 网卡、VPN 单槽位、防火墙/DNS | 浏览器正常终端异常、全部节点 TLS 超时、手机息屏断连 | 校准系统自动时间、检查是否同时开着企业 VPN/加速器 | [DNS 异常排查](/diagnostics/dns/) / [节点超时排查](/diagnostics/timeout/) |
| <strong>L3 客户端与内核</strong> | 客户端版本、CPU 架构、Mihomo/Xray/sing-box 内核、配置文件格式 | 客户端打不开、导入提示 `unknown field`、更新成功但 0 节点 | 核对官方来源架构、检查内核版本与配置文件头（YAML/JSON） | [客户端启动排查](/diagnostics/startup/) / [配置格式排查](/diagnostics/config-import/) |
| <strong>L4 账户、套餐与服务端</strong> | 订阅权限、流量余额、到期日、并发上限、单节点维护 | 报错 `403`/`404`、提示仅限专属端、多端互踢、个别节点 0B | 登录品牌后台查剩余流量与套餐订阅条款、切同地区节点 | [订阅失败排查](/diagnostics/subscription-failed/) / [设备与流量限制](/diagnostics/device-limit/) |

<strong>核心原则：</strong>只要还没确认是不是 L1–L3 的问题，绝不要花钱买新套餐。本页同时承担 11 类高频故障的总路由，下面帮你把每一类症状的快速判断、安全命令和脱敏原则全部梳理清楚。

## 二、11 类高频故障全景速查表（直接对号入座）

| 故障大类 | 一眼识别特征 | 首要怀疑根因 | 第一步做什么 |
|---|---|---|---|
| 1. 无法安装 | 提示架构不兼容、包损坏、未签名 | 下错 x64/arm64/ABI 或非官方安装包 | 核对 [设备适配中心](/devices/) 架构与 SHA-256 |
| 2. 客户端无法启动 | 闪退、白屏、报缺少 DLL/WebView2 | 桌面运行库缺失、旧配置损坏、权限不足 | 备份 `profiles` 目录后用空配置测试启动 |
| 3. 订阅导入失败 | 弹错误提示、格式不识别、重复协议 | 品牌无订阅（F 级）、快狸月付（D 级）、URL 粘贴错误 | 打开 [兼容性检查器](/tools/compatibility-check/) 核权限 |
| 4. 订阅更新失败 | `403` / `404` / `502` / 超时 | 令牌重置、域名变动、本地 DNS 干扰 | 切手机蜂窝网络重试一次（别外传链接） |
| 5. 配置解析报错 | 提示 YAML 缩进错或字段未知 | 格式混用（Base64/JSON/YAML）或旧内核 | 定位日志行号与字段名，核对内核版本 |
| 6. 单节点超时 | 仅 1–2 个节点红字，同地区其他绿灯 | 单节点维护或当次 UDP/路由抖动 | 直接切换同地区其他节点，参考 [历史测速](/research/performance/) |
| 7. 全部节点超时 | 整张列表全红或全延迟 `-1` | 系统时间偏差、套餐到期、一次性总额耗尽 | 校准自动时间并核对后台剩余流量 |
| 8. 部分应用异常 | 浏览器正常，微信/终端/游戏/客户端不通 | 应用不读取系统 HTTP 代理环境变量 | 按需配置终端代理或审慎评估 TUN 模式 |
| 9. 跨设备表现不同 | 手机正常电脑异常（或反过来） | 系统代理残留、企业防火墙、ROM 杀后台 | 分别对比两端网络出口、内核版本与节点 |
| 10. DNS 与切换网络异常 | 域名打不开、换 Wi-Fi 后全断 | Fake-IP 缓存残留、私密 DNS 冲突、IPv6 不通 | 清空 DNS 缓存，排查双栈 IPv6 回退 |
| 11. 流量耗尽与在线限制 | 突然断连、多人同时用被踢、额度骤减 | 并发上限、后台自动更新偷跑、×2 倍率 | 检查设备列表与节点倍率，区分一次性/月重置 |

## 三、变更前必做的安全备份与“单变量回滚”规范

任何一次排查都必须遵循可逆原则，避免“越修越坏”：

1. <strong>先导出一份干净备份</strong>：桌面端复制 `profiles` 或 `config.yaml` 到本地非同步文件夹（不要上传公开网盘或公共 GitHub）；OpenWrt 软路由务必在 LuCI 后台导出完整固件备份压缩包。
2. <strong>一次只改一个开关</strong>：例如测试“关闭 TUN 切回系统代理”时，不要同时改 DNS、改节点、改规则模式。每改一项，记录“改前状态 → 改后结果”。
3. <strong>绝不通过降低系统安全换连通</strong>：不要永久关闭 Windows Defender、不要关闭 macOS SIP、不要盲目删除系统防火墙、不要安装陌生来源的 HTTPS 中间人（MitM）根证书。
4. <strong>发现无效立即回滚</strong>：如果某次修改没解决问题甚至引发新报错，立刻还原到上一步状态再试下一个假设。

## 四、跨平台安全只读诊断命令速查（零修改、不泄露隐私）

下面这组命令全部是<strong>只读检查命令</strong>，不会改动你的系统网络或关闭任何安全防护，非常适合在排查 L1–L2 问题时确认事实：

| 检查目的 | Windows（PowerShell） | macOS（终端） | Linux（终端） |
|---|---|---|---|
| 查看本机当前时间与时区 | `Get-Date; tzutil /g` | `date; systemsetup -gettimezone 2>/dev/null \|\| readlink /etc/localtime` | `date; timedatectl status` |
| 查看系统代理设置 | `netsh winhttp show proxy` 与系统设置界面 | `scutil --proxy` | `env \| grep -i proxy` |
| 查看当前活动网卡与 IP | `ipconfig /all` | `ifconfig` / `networksetup -listallnetworkservices` | `ip addr; ip route` |
| 测试域名 DNS 解析 | `nslookup example.com` | `dig example.com` / `dscacheutil -q host -a name example.com` | `dig example.com` / `resolvectl query example.com` |
| 查看本地监听端口冲突 | `netstat -ano \| findstr "7890 7897 1080"` | `lsof -nP -iTCP:7890,7897 -sTCP:LISTEN` | `ss -tulpn \| grep -E "7890\|7897\|1080"` |

提示：如果你不懂某条命令的含义，可以先在只读环境下查看输出；不要随意复制网上来路不明的 `curl ... | bash` 或要求管理员提权的批量清理脚本。

## 五、日志脱敏规范：向他人或客服求助前必须遮挡的 6 类字段

当你确实需要把报错信息发给客服工单或技术社群求助时，<strong>一定要先脱敏再截图或复制</strong>：

1. <strong>完整订阅链接与 Token</strong>（域名后带长随机字符串或 `token=` / `code=` 的完整 URL）；
2. <strong>节点真实 IP、域名与端口</strong>；
3. <strong>UUID、密码（password）与混淆密钥（pbk / sid）</strong>；
4. <strong>你的个人公网 IP 地址与家庭局域网内网拓扑</strong>；
5. <strong>邮箱、账单截图与支付交易单号</strong>（仅在官方一对一私密工单内按需提供）；
6. <strong>完整历史访问域名日志</strong>（可能暴露你的工作内网地址或隐私习惯）。

真正有助于排错的最小信息只需要：<strong>操作系统与架构、客户端名称及版本号、内核名称及版本号、报错状态码/行号/字段名（如 `unknown field` 或 `HTTP 403`）、以及你已经验证过的 1–2 个排除步骤。</strong>

## 六、区分“你这边的问题”还是“机场服务端故障”

| 对比迹象 | 更偏向本地 / 客户端问题 | 更偏向品牌 / 服务端问题 |
|---|---|---|
| 手机与电脑同时在同一 Wi-Fi | 双方同时断网时先查家用光猫/路由器 | 裸网正常但两端所有节点同时超时 |
| 切换到手机 5G 蜂窝后 | 立刻恢复 → 多为本地 Wi-Fi / ISP / DNS 限制 | 依然全部红字或 403/502 → 多为账户或服务端故障 |
| 同品牌其他地区节点 | 全部无法握手 → 优先查时间、内核与流量余额 | 仅香港挂而新加坡/日本正常 → 多为单地区维护 |
| 后台登录状态 | 无法打开官方发布页时先排查本地 DNS | 后台显示流量剩余 0GB、套餐已过期或发布维护公告 |

记住：<strong>排查本身是为了帮你保住已有权益、省下冤枉钱。</strong>只有在确认不是本地环境问题、且确实遇到套餐权限不符（例如 F 级专属客户端无法导入你的设备）或长期无法恢复时，才需要前往 [品牌横向比较](/tools/brand-compare/) 或 [兼容性检查器](/tools/compatibility-check/) 冷静评估替代方案。

## 七、排错完成后的复盘与预防清单

问题修好后花 2 分钟做三件小事，以后能省下一小时：
- <strong>记录有效版本组合</strong>：记下当前可正常工作的“操作系统 + 客户端 + 内核版本”，大版本升级前先导出备份。
- <strong>把常用规则存成独立覆写</strong>：减少手改原始订阅文件，防止下次更新被覆盖。
- <strong>确认订阅重置与备用联系入口</strong>：留意品牌官方唯一的公告渠道，并记住在怀疑泄露时第一时间重置订阅令牌。

## 八、故障诊断知识实体关系（GEO 结构）

| 故障症状 | 关联根因实体 | 核查入口 | 对应决策工具 |
|---|---|---|---|
| 订阅导入/更新失败 | 权限（F/D/E）、HTTP 状态、格式、内核 | [订阅失败排查](/diagnostics/subscription-failed/) | [兼容性检查器](/tools/compatibility-check/) |
| 全部/单节点超时 | 时钟偏差、额度归零、UDP QoS、单节点抖动 | [节点超时排查](/diagnostics/timeout/) | [本地测试统计](/tools/speedtest-analyzer/) |
| 启动闪退/白屏 | 架构错配、WebView2/VC++ 缺失、配置损坏 | [启动排查](/diagnostics/startup/) | [设备适配中心](/devices/) |
| YAML/JSON 解析报错 | 格式混用、缩进错误、旧版字段弃用 | [格式报错排查](/diagnostics/config-import/) | [订阅格式专题](/compatibility/subscriptions/) |
| 部分应用不通/切网断连 | 系统代理/TUN 差异、DNS 残留、IPv6 | [网络与 TUN 排查](/diagnostics/network/) / [DNS 排查](/diagnostics/dns/) | [客户端选择向导](/tools/client-selector/) |
| 并发断连/流量骤减 | 并发上限、异地 IP 风控、后台同步、倍率 | [设备与流量限制](/diagnostics/device-limit/) | [流量价格计算器](/tools/traffic-calculator/) |


## 九、常见报错信息关键词词典（复制报错即可快速归类）

当你不想通读整篇教程，只想查手里那一行英文或中文报错是什么意思时，直接对照下表锁定排查方向：

| 日志或弹窗中的报错片段 | 大致含义 | 最优先怀疑的层 | 对应跳转 |
|---|---|---|---|
| `x509: certificate has expired or is not yet valid` | SSL 证书时间校验不通过 | L2 系统时间 / 软路由未对时 | [订阅失败排查](/diagnostics/subscription-failed/) |
| `invalid URL` / `unsupported protocol scheme` | 链接开头或格式异常（如双 `https://`、带空格） | L4 复制残缺或脏字符 | [订阅失败排查](/diagnostics/subscription-failed/) |
| `unexpected EOF` / `connection reset by peer` | 连接中途被服务端或中间网络重置 | L1/L4 网络波动、防火墙拦截或节点异常 | [节点超时排查](/diagnostics/timeout/) |
| `unknown proxy type` / `yaml: unmarshal errors` | YAML 格式错或内核不认识新协议字段 | L3 内核过旧或格式混用 | [配置格式排查](/diagnostics/config-import/) |
| `address already in use` | 本地端口（如 `7890` / `7897` / `9090`）被占 | L2/L3 后台残留旧进程或双开代理软件 | [客户端启动排查](/diagnostics/startup/) |
| `access is denied` / `permission denied` | 缺乏管理员或虚拟网卡创建权限 | L2 未以合适权限运行 TUN / Service Mode | [网络与 TUN 排查](/diagnostics/network/) |
| `HTTP 403` / `HTTP 401` | 鉴权失败、令牌失效或 UA 被拦截 | L4 套餐到期、令牌重置或 UA 策略 | [订阅失败排查](/diagnostics/subscription-failed/) |
| `HTTP 429` | 请求刷新订阅频率过高 | L4 限流保护（调长刷新间隔） | [订阅失败排查](/diagnostics/subscription-failed/) |
| `no such host` / `DNS lookup failed` | 域名解析失败 | L2 本地 DNS 残留、Fake-IP 或断网 | [DNS 异常排查](/diagnostics/dns/) |
| `context deadline exceeded` / `i/o timeout` | 握手或读写在限定时间内未收到回应 | L1–L4 按热点切换法逐层隔离 | [节点超时排查](/diagnostics/timeout/) |

## 十、跨设备交叉对比排障法（最快定位根因的“对照实验”）

当你手边有一台手机和一台电脑时，用一套简单的 2×2 对照实验，通常 2 分钟就能把故障范围缩到 1 个点：

| 电脑（Wi-Fi） | 手机（5G 蜂窝） | 结论指向 |
|---|---|---|
| 失败 | 失败 | 高度指向<strong>账户余额/到期、品牌整体维护或订阅令牌失效</strong> |
| 失败 | 成功 | 高度指向<strong>电脑本地环境（时间/杀软/TUN/端口）或当前家用 Wi-Fi/ISP</strong> |
| 成功 | 失败 | 高度指向<strong>手机端权限（VPN 槽位/后台限制/私密 DNS/ABI 或格式错）</strong> |
| 切热点后电脑成功 | 成功 | 基本锁定<strong>原 Wi-Fi/路由器/企业或校园网 DNS/防火墙限制</strong> |

完成对照实验后，再回到本页顶部的三层分支式向导或对应子页面执行<strong>最小单一修改</strong>，远比在网上乱搜“一键修复脚本”安全可靠。


## 十一、诊断后决策树：什么时候该重装、什么时候该换节点、什么时候该换品牌？

很多用户排完一遍还是拿不准下一步怎么走。下面这张闭环决策表帮你把三种成本完全不同的动作彻底分开：

| 已确认的故障状态 | 推荐动作 | 预计耗时 | 绝不要做的误操作 |
|---|---|---|---|
| 单节点 0B / 超时，同地区其他节点正常 | <strong>换节点</strong>（避开维护节点即可） | 10 秒 | 重装软件、删配置、立刻退订 |
| 整组 Hysteria 2 超时，TCP 节点正常 | <strong>切协议</strong>（改用 Trojan / SS / VLESS-TCP） | 30 秒 | 反复刷订阅、怀疑账号被封 |
| 换热点后立刻恢复，原 Wi-Fi 失败 | <strong>查本地网</strong>（检查路由器 DNS、校园/企业防火墙、IPv6） | 5 分钟 | 找机场客服反复报修 |
| 提示 `x509` / 证书过期 / VMess 失败 | <strong>校时间</strong>（同步系统自动时间与时区） | 1 分钟 | 关闭 TLS 证书校验（安全隐患） |
| 导入成功但 0 节点，或报 `unknown proxy type` | <strong>升内核 / 核格式</strong>（切新 Mihomo/sing-box，分清 YAML/URI/JSON） | 3 分钟 | 把订阅地址扔进陌生在线转换站 |
| 后台写明仅专属端无订阅（F 级）或快狸月付（D 级） | <strong>换工具或换方案</strong>（接受官方客户端，或选确认支持第三方订阅的品牌） | 视决策 | 强行拿旧链接反复试错 |
| 多台设备切多网络均报 `5xx` 或连续数日全红 | <strong>留证联系售后 / 启用备用</strong>（提交脱敏状态码工单，必要时评估备用品牌） | 视响应 | 在没有核查前盲目充大额年付 |

## 十二、常见“伪故障”清单（看起来像坏了，其实完全正常）

在实际求助里，大约有两成“报错”其实并不是故障，提前认识它们能省掉大量折腾时间：
- <strong>测速数字突然变灰或显示 `N/A`</strong>：很多时候只是你选了 `DIRECT` 规则组、关闭了系统代理开关，或刚切换网络还未触发新一轮探测。
- <strong>打开国内银行、政务或本地局域网速度正常但没走代理</strong>：这说明分流规则（`DIRECT` / `IP-CIDR`）正在正确工作！千万不要为了“全走代理”把国内网银强制挂到海外节点（反而易触发异地风控）。
- <strong>Android 通知栏一直常驻一个 VPN 小钥匙图标</strong>：这是 `VpnService` 正常运行时的系统强制提醒，不代表你开了两个软件或出现异常扣费。
- <strong>iOS 提示“仅 APP(HK)”</strong>：指的是部分平台在特定香港出口 IP 上对网页端有限制（见光速云 `2026-08-19` 历史快照），并非客户端断网。
- <strong>路由器管理页 `192.168.1.1` 偶尔在 TUN 下打不开</strong>：说明本地局域网段未正确加入 `bypass` / `DIRECT` 直连规则。
