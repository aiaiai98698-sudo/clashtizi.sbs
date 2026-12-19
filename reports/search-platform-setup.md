# 搜索平台接入与上线人工操作清单（clash梯子 · clashtizi.sbs）

> **安全边界：**本项目未内置任何虚假验证码，也未执行任何外部登录、DNS 修改、部署、Sitemap 提交或 IndexNow 真实推送。以下全部步骤请在网站**正式上线并确认 HTTPS 正常访问后**由你本人操作。

## 一、环境变量零占位符验证钩子（`docs/.vitepress/config.mts`）

已预留 4 组按需生效的 Meta 验证钩子（环境变量为空时**绝不输出任何占位符标签**）：

| 平台 | 环境变量名 | 生成的 HTML `<meta>` |
|---|---|---|
| Google Search Console | `GSC_VERIFICATION` | `<meta name="google-site-verification" content="...">` |
| Bing Webmaster Tools | `BING_VERIFICATION` | `<meta name="msvalidate.01" content="...">` |
| 百度搜索资源平台 | `BAIDU_VERIFICATION` | `<meta name="baidu-site-verification" content="...">` |
| 神马站长平台 | `SHENMA_VERIFICATION` | `<meta name="shenma-site-verification" content="...">` |

示例（填写平台真实给出的 token 后再构建）：

```bash
GSC_VERIFICATION="真实Token" BING_VERIFICATION="真实Token" npm run build
```

## 二、各搜索平台正式接入清单

### 1. Google Search Console
- 入口：`https://search.google.com/search-console`
- 推荐方式：添加网域资源 `clashtizi.sbs`（DNS TXT 验证）或网址前缀资源 `https://clashtizi.sbs/`（`GSC_VERIFICATION` meta 验证）
- 验证成功后提交 Sitemap：`https://clashtizi.sbs/sitemap.xml`
- 上线首周用「网址检查」抽查：`/`、`/devices/windows/`、`/clients/clash-verge-rev/`、`/brands/guangsuyun/`、`/tools/compatibility-check/`
- **注意**：IndexNow 不用于通知 Google，请不要假设 Bing IndexNow 会同步给 Google。

### 2. Bing Webmaster Tools + IndexNow（可选）
- 入口：`https://www.bing.com/webmasters`
- 验证方式：可从 GSC 导入，或使用 `BING_VERIFICATION` meta 验证
- 提交 Sitemap：`https://clashtizi.sbs/sitemap.xml`
- IndexNow（上线后且仅针对真实变更）：
  1. 生成你自己的 key 字符串，并在站点根目录放置 `<key>.txt`（文件内容即 `<key>`）；
  2. 先执行预演核对：`npm run indexnow:dry-run`
  3. 确认无误后再带真实 key 执行：`INDEXNOW_KEY="真实Key" node scripts/indexnow.mjs`

### 3. 百度搜索资源平台
- 入口：`https://ziyuan.baidu.com`
- 验证方式：HTML 文件、DNS TXT 或 `BAIDU_VERIFICATION` meta 验证
- 提示：百度当前配额、Sitemap 提交与普通收录能力以账号后台实时页面显示为准，不承诺必然收录。

### 4. 神马站长平台 / UC / 夸克
- 入口：以平台当下公开的站长控制台为准
- 若平台确实提供了 `shenma-site-verification` meta 验证值，通过 `SHENMA_VERIFICATION` 环境变量注入重建即可；若无可用验证入口则保留待确认。

## 三、双托管平台部署对照

### Cloudflare Pages（零配置就绪）
- 仓库已内置 `.node-version`（`22`）、`package.json` `engines >=20`、`docs/public/_headers`（无 `X-Robots-Tag: noindex`）
- Build command：`npm run build`
- Build output directory：`docs/.vitepress/dist`
- 若需临时搭建私有预览环境：在预览环境变量里设 `INDEXABLE=false`（生产保持默认不设或 `true`）

### Apache 2.4 静态部署（已同步镜像）
- 上传根目录 `dist/` 全部内容（含隐藏文件 `dist/.htaccess`）
- 确认启用 `mod_rewrite`、`mod_headers`、`mod_mime`、`mod_deflate`
- 上线后立即复核：
  - `curl -I https://clashtizi.sbs/robots.txt` → 200、`text/plain`
  - `curl -I https://clashtizi.sbs/sitemap.xml` → 200、`application/xml`（非 HTML）
  - `curl -I https://clashtizi.sbs/non-existent-check/` → **真实 HTTP 404**（非 200 软 404）
