## 一、Stash 在苹果生态里的精准定位（Clash YAML 规则体验）

Stash（`stash`）是面向 iOS / iPadOS（其他 Apple 设备如 Apple TV 等以商店实时说明为准）的<strong>Clash 风格规则代理客户端</strong>，产品页核对入口位于合法 App Store（`id1596063349`）。与 Shadowrocket、Quantumult X 或 Surge 5 相比，它最大的差异点在于<strong>原生拥抱 Clash YAML 语法、策略组（proxy-groups）与覆写（Override）体系</strong>。

对于桌面端已经在用 Clash Verge Rev、FlClash 或 Clash Mi 的用户来说，Stash 的学习曲线是所有苹果商店客户端里最平滑的之一：你几乎可以用同一套规则思维管理手机和电脑。同时必须重申两条费用边界：
- Stash 属于<strong>独立商店付费软件</strong>（`paid_store_check`），不同地区 App Store 上架状态、价格与内购规则各异，<strong>本站绝不编造固定商店售价</strong>；
- 软件授权费用与机场订阅费用<strong>完全分开计算</strong>，<strong>严禁购买或登录陌生共享 Apple ID</strong>。

## 二、Stash vs Shadowrocket vs Quantumult X vs Surge 5 横向选型

| 比较维度 | Stash | Shadowrocket（小火箭） | Quantumult X（圈 X） | Surge 5 |
|---|---|---|---|---|
| <strong>核心配置生态</strong> | Clash YAML + 覆写 | Base64 URI + 自有 `.conf` 模块 | 自有配置 + 重写/脚本 | 自有 `.conf` + 网络调试 |
| <strong>从桌面 Clash 迁移难度</strong> | <strong>最低</strong>（概念最接近） | 低（仅导入节点最快） | 中（重写语法需适应） | 中高（偏进阶网络工程） |
| <strong>规则/脚本深度</strong> | 策略组与覆写清晰 | 轻量模块丰富 | 强重写与脚本生态 | 极强调试与模块化规则 |
| <strong>购买前提</strong> | 自有合法商店账号独立付费 | 自有合法商店账号独立付费 | 自有合法商店账号独立付费 | 商店免费下载 + Pro 内购/授权（以商店为准） |

## 三、Stash 覆写与 iOS 内存（Jetsam）安全卫生

虽然 Clash 风格规则很强大，但 iOS 的 `NEPacketTunnelProvider` 网络扩展有严格的系统内存上限：
1. <strong>精简巨型规则集</strong>：不要盲目叠加动辄十万行的未维护远程 rule-provider，否则容易在后台刷视频或切 App 时被 iOS Jetsam 强制杀掉扩展断流。
2. <strong>用 Override 解耦个人规则</strong>：把本地直连、AI 固定地区组保存在 Stash 的覆写文件里，避免每次机场订阅刷新把你的个性化配置冲掉。
3. <strong>警惕第三方远程脚本与 MitM 根证书</strong>：仅在完全理解用途且来源可信的前提下开启 HTTPS 解密；普通用户只用来代理上网时<strong>完全不需要</strong>安装自定义根证书。

## 四、机场品牌兼容性核查（切勿默认“支持 Clash 就 100% 测过 Stash”）

根据项目 `data/compatibility/matrix.json`（34 家 × 11 款矩阵）：
- <strong>光速云</strong>在原始客户端字段明确点名的是“自研客户端、Clash、Shadowrocket”，并未逐一点名 Stash，因此 `光速云 × Stash` 目前严格标注为 <strong>G 级（待核实）</strong>（尽管 YAML 格式思路相近，仍建议先按实际订阅核对版本协议）。
- <strong>快狸</strong>（D 级）明确仅限一次性订阅支持 Clash/SR，普通月付不可默认支持。
- <strong>隐形人 / 灵猫网络 / SOGO云 / 闪跃 / 全球云</strong>（F 级）明确无订阅链接，无法导入 Stash。
- <strong>无忧链接 / Firefly</strong>（E 级）存在资料冲突，核清前暂停导入假设。

## 五、Stash 常见报错速查表

| 现象 | 最可能原因 | 优先处理动作 |
|---|---|---|
| 导入订阅提示 YAML 解析错误 | 把 Base64 URI 或 sing-box JSON 塞进了 YAML 导入位 | 核对机场后台“Clash / Stash 专用订阅入口” |
| 节点列表缺少 VLESS/AnyTLS | Stash 版本过旧或机场下发格式需更新 | 前往 App Store 检查版本更新与订阅协议 |
| 切换 Wi-Fi / 5G 后偶尔断流 | 移动网络旧连接未及时重建 | 断开再重开一次开关，排查低电量模式 |
| 扩展进程频繁自动断开 | 远程规则集/GeoIP 过大触发 Jetsam 内存上限 | 移除冗余大规则集，保留精简核心分流 |
