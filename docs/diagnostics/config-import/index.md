---
seoTitle: "配置格式解析报错排查"
description: "解决 YAML 字段弃用、Base64 与 JSON 格式混用导致的解析异常。"
updatedAt: "2026-12-19"
breadcrumb: "配置格式解析报错排查"
jsonLd: {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"报错 unexpected token < in JSON 是怎么回事？","acceptedAnswer":{"@type":"Answer","text":"代表客户端预期拿到的是 JSON 配置，结果服务端实际返回了以 < 开头的 HTML 网页（通常是 403/404 错误页、防护拦截页或机场官网登录页）。请检查订阅链接是否有效或过期。"}},{"@type":"Question","name":"YAML 报错提示 line X did not find expected key，最常见手误是什么？","acceptedAnswer":{"@type":"Answer","text":"最常见是用中文全角冒号“：”代替了英文半角冒号“:”、在缩进里混用了 Tab 制表符、或冒号后面少敲了一个空格。定位到第 X 行核对即可。"}},{"@type":"Question","name":"为什么提示 unsupported proxy type: vless 或 anytls？","acceptedAnswer":{"@type":"Answer","text":"说明你的客户端内置内核版本过旧（例如停更的老版 Clash），无法识别 VLESS 或 AnyTLS 等现代协议。升级至较新 Mihomo / sing-box / Xray 内核即可解决。"}},{"@type":"Question","name":"修改了本地配置文件后，更新订阅会不会把我的修改全部冲掉？","acceptedAnswer":{"@type":"Answer","text":"会的。直接手改订阅源文件在下一次刷新时会被覆盖。正确做法是使用客户端内置的 Merge / Override 覆写机制单独保存个人规则。"}},{"@type":"Question","name":"提示 proxy group references nonexistent proxy 怎么办？","acceptedAnswer":{"@type":"Answer","text":"说明某个策略组或本地覆写脚本里写死了一个已经被服务商重命名或下线的节点名。清理失效硬编码或改用动态匹配即可。"}},{"@type":"Question","name":"配置格式不对时，可以把链接扔给网上免费订阅转换器修一下吗？","acceptedAnswer":{"@type":"Answer","text":"强烈不建议。私人订阅 URL 等同于账号密码凭证，提交给陌生第三方转换站存在严重泄露与盗刷风险。应优先使用机场后台提供的原生对应格式入口。"}},{"@type":"Question","name":"OpenClash 与 HomeProxy 的配置格式一样吗？","acceptedAnswer":{"@type":"Answer","text":"不一样。OpenClash 基于 Mihomo 内核使用 Clash YAML 格式；HomeProxy 基于 sing-box 内核使用 sing-box JSON 配置，不能直接混用。"}},{"@type":"Question","name":"把报错日志截图发群里求助安全吗？","acceptedAnswer":{"@type":"Answer","text":"必须先打码！遮挡完整订阅 URL、真实节点域名/IP、UUID、密码与个人公网 IP，只保留报错行号与英文错误关键词（如 unknown field）即可。"}}]}
---
# 配置格式解析报错排查

> <strong>快速判断：</strong>确认订阅链接返回的格式与当前客户端内核版本相匹配。

## 针对性检查要点

1. 核对文件类型与客户端匹配：Clash Verge Rev / FlClash / Stash 读取 YAML；sing-box 读取 JSON；v2rayNG 常读取 Base64 URI。
2. 定位报错行号：YAML 对缩进极其敏感，全角冒号、Tab 制表符或多余空格都会导致解析器直接中断。
3. 处理大版本字段弃用：从旧版 Clash 迁移至 Mihomo 内核时，留意 `proxy-providers`、`dns`、`sniffer` 等字段变更说明。
4. 禁止使用陌生在线转换站：包含 Token 的真实订阅地址一旦提交给未知转换器，存在节点与流量被盗用风险。

## 安全回滚原则

修改前保留原配置副本，每次只调整一个参数；切勿将完整日志或订阅链接粘贴到公开页面。

## 关联工具

- 返回 [交互式故障诊断助手](/diagnostics/) 切换分支
- 使用 [订阅兼容性检查器](/tools/compatibility-check/) 核对品牌支持条件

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

## 深度FAQ：高频实战问答（AEO直接答案）

<details class="ct-faq-item">
<summary>报错 unexpected token &lt; in JSON 是怎么回事？</summary>
<div class="ct-faq-body">代表客户端预期拿到的是 JSON 配置，结果服务端实际返回了以 &lt; 开头的 HTML 网页（通常是 403/404 错误页、防护拦截页或机场官网登录页）。请检查订阅链接是否有效或过期。</div>
</details>

<details class="ct-faq-item">
<summary>YAML 报错提示 line X did not find expected key，最常见手误是什么？</summary>
<div class="ct-faq-body">最常见是用中文全角冒号“：”代替了英文半角冒号“:”、在缩进里混用了 Tab 制表符、或冒号后面少敲了一个空格。定位到第 X 行核对即可。</div>
</details>

<details class="ct-faq-item">
<summary>为什么提示 unsupported proxy type: vless 或 anytls？</summary>
<div class="ct-faq-body">说明你的客户端内置内核版本过旧（例如停更的老版 Clash），无法识别 VLESS 或 AnyTLS 等现代协议。升级至较新 Mihomo / sing-box / Xray 内核即可解决。</div>
</details>

<details class="ct-faq-item">
<summary>修改了本地配置文件后，更新订阅会不会把我的修改全部冲掉？</summary>
<div class="ct-faq-body">会的。直接手改订阅源文件在下一次刷新时会被覆盖。正确做法是使用客户端内置的 Merge / Override 覆写机制单独保存个人规则。</div>
</details>

<details class="ct-faq-item">
<summary>提示 proxy group references nonexistent proxy 怎么办？</summary>
<div class="ct-faq-body">说明某个策略组或本地覆写脚本里写死了一个已经被服务商重命名或下线的节点名。清理失效硬编码或改用动态匹配即可。</div>
</details>

<details class="ct-faq-item">
<summary>配置格式不对时，可以把链接扔给网上免费订阅转换器修一下吗？</summary>
<div class="ct-faq-body">强烈不建议。私人订阅 URL 等同于账号密码凭证，提交给陌生第三方转换站存在严重泄露与盗刷风险。应优先使用机场后台提供的原生对应格式入口。</div>
</details>

<details class="ct-faq-item">
<summary>OpenClash 与 HomeProxy 的配置格式一样吗？</summary>
<div class="ct-faq-body">不一样。OpenClash 基于 Mihomo 内核使用 Clash YAML 格式；HomeProxy 基于 sing-box 内核使用 sing-box JSON 配置，不能直接混用。</div>
</details>

<details class="ct-faq-item">
<summary>把报错日志截图发群里求助安全吗？</summary>
<div class="ct-faq-body">必须先打码！遮挡完整订阅 URL、真实节点域名/IP、UUID、密码与个人公网 IP，只保留报错行号与英文错误关键词（如 unknown field）即可。</div>
</details>
