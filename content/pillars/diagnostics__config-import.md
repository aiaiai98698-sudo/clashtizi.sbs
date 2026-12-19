## 一、五类最常见配置解析报错与秒懂译文

把配置文件或订阅导入客户端时，最容易让人发怵的是满屏英文 YAML / JSON 报错。下面把 5 类最高频报错直接翻译成可执行动作：

| 报错关键词 | 真实含义 | 最常见诱因 | 安全修复方法 |
|---|---|---|---|
| `yaml: line X: did not find expected key` / `found character that cannot start any token` | YAML 缩进或非法字符错 | 手改配置时混入了 `Tab` 制表符、全角冒号 `：` 或错位空格 | 定位第 X 行，统一用 2 个半角空格缩进，或直接回退备份 |
| `unknown field ...` / `field ... not found` | 配置文件用了当前内核不认识的字段 | 把新版本配置导进了老内核，或使用了旧版已弃用字段 | 检查客户端内核版本（升级至较新 Mihomo / sing-box），核对官方变更说明 |
| `unsupported proxy type: vless / anytls / hysteria2` | 内核不支持该节点协议 | 仍在使用停更的老版 Clash 内核 | 迁移至 Clash Verge Rev / FlClash / Clash Mi 等新内核端 |
| `invalid JSON` / `unexpected token <` | 预期 JSON 却收到了 HTML 错误页 | 拉取订阅时返回了防火墙拦截页、`404` 页面或浏览器登录页 | 确认订阅链接有效、未被重定向到错误页面，切勿将链接发给他人 |
| `proxy group references nonexistent proxy` | 策略组引用了不存在的节点名 | 本地覆写脚本硬编码了已被服务商改名/删除的节点名 | 删除失效硬编码，改用动态 `include-all` 或核对最新策略组名 |

## 二、三种格式混用排查清单（10 秒确认不拿错文件）

1. <strong>Clash Verge Rev / FlClash / Clash Mi / Stash / OpenClash / Nikki</strong> → 期待 <strong>Clash YAML</strong>（开头常见 `mixed-port:`、`proxies:`、`proxy-groups:`）；
2. <strong>sing-box 全系列 / HomeProxy</strong> → 期待 <strong>sing-box JSON</strong>（外层为 `{}`，常见 `"outbounds"`、`"route"`）；
3. <strong>v2rayN / v2rayNG / Shadowrocket</strong> → 常见导入 <strong>Base64 URI 列表</strong>或单节点分享链接（解码后为 `vless://`、`trojan://`、`ss://` 行）。

<strong>严禁动作：</strong>遇到格式不匹配时，<strong>绝不要为了图省事把真实订阅 URL 粘贴到陌生在线订阅转换网站</strong>！优先去机场后台找对应格式的官方入口，或在可信本地客户端里使用 Merge / Override 安全覆写。

## 三、修复解析报错的标准 4 步回滚流程

1. <strong>先备份出错前的原始文件</strong>（方便对照报错行号）；
2. <strong>只读定位报错给出的行号与字段名</strong>，绝不要盲目整段删除 `rules` 或 `dns`；
3. <strong>一次只改一处</strong>，改完点击“验证配置/重新加载”观察是否进入下一行报错或彻底通过；
4. 若你不确定哪处改坏了，直接切回上一个备份 Profile，并前往 [交互式故障诊断](/diagnostics/) 或 [订阅格式兼容专题](/compatibility/subscriptions/) 核对底层原因。
