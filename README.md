<div align="center">

<img src="docs/public/logo.svg" alt="clash梯子" width="220" height="48" />

# clash梯子 · CLASH TIZI

**先看设备，再选订阅。让每一次连接，都有清楚的依据。**

[![Site](https://img.shields.io/badge/Site-clashtizi.sbs-006B50?style=flat-square)](https://clashtizi.sbs)
[![Node](https://img.shields.io/badge/Node-%3E%3D20%20(CF%20Pages%2022)-004D3B?style=flat-square)](#部署指南)
[![VitePress](https://img.shields.io/badge/VitePress-1.6-009A72?style=flat-square)](https://vitepress.dev)
[![Vue](https://img.shields.io/badge/Vue-3.5-009A72?style=flat-square)](https://vuejs.org)
[![Pagefind](https://img.shields.io/badge/Pagefind-54%2C890%20%E4%B8%AD%E6%96%87%E8%AF%8D-006B50?style=flat-square)](#核心能力)
[![SEO Audit](https://img.shields.io/badge/V2.0%20Audit-93.5%2F100%20%7C%200%20P0%2FP1-006B50?style=flat-square)](#质量验收与审计)
[![Indexing](https://img.shields.io/badge/Indexing-Enabled%20(Default)-009A72?style=flat-square)](#索引策略)

</div>

---

## 项目简介

**clash梯子（`https://clashtizi.sbs`）** 是一个采用原创 **Emerald Technology Editorial（翡翠绿简白科技编辑风）** 设计的中文网络工具与消费决策平台，聚焦 **Clash 客户端、跨平台设备适配、订阅兼容性数据库、网络故障排查与可追溯的机场品牌研究**。

> **独立声明**：本站为独立设备适配与网络知识平台，**不是** Clash、Mihomo 或任何机场品牌的官方机构，也与资料库第 31 号品牌「梯子云」无任何隶属关系。部分页面包含推广链接，均已统一标注 `rel="nofollow sponsored noopener"` 并显著披露佣金关系；客观兼容性判定、价格计算与匹配过滤不受佣金影响。

---

## 数据与内容规模

| 指标 | 当前规模 | 说明 |
|---|---:|---|
| 静态生成页面 | **135 页** | 134 条可索引规范 URL + 真实 `404.html` |
| 深度专题 / 评测 / 工具扩写 | **52 页** | 含 18 页纯汉字 10,313–13,177 的旗舰/核心专题 |
| 机场品牌档案 | **34 家** | 15 家商业展示序 + 19 家其他收录（含 4 家历史档案） |
| 原始含 `¥` 价格记录 | **231 条** | 155 条非历史可比记录 / 76 条历史档案记录 |
| 客户端实体档案 | **28 款** | 覆盖 Windows / macOS / Android / iPhone / Linux / OpenWrt |
| 条件兼容性关系 | **374 条** | A–G 证据等级（C=10 / D=5 / E=22 / F=55 / G=282，**虚假实测 A=0**） |
| 品牌关键词 / 问答 | **816 组 / 204 条** | 均按主搜索意图归属至对应规范 URL，无伪造搜索量 |
| 扩展知识库 | **45 + 48 + 40** | 45 份 AI 工具 / 48 份免费资源 / 40 份 AI 短剧工具（含 20 条专题 FAQ） |
| 历史测速与解锁截图证据 | **24 张 WebP** | 全部标注 `review-required`，保留原始异常节点，不用于跨品牌排名 |
| Pagefind 中文索引 | **54,890 词** | 133 页静态索引，支持 `⌘K` / `Ctrl+K` 快捷键与栏目筛选 |
| 结构化数据 JSON-LD | **97 段** | 全部合法可解析，**`FAQPage` 与可见 DOM 逐字同步** |

---

## 核心能力

- **原创品牌视觉**：立体翡翠绿阶梯 C 标识、3D 多设备主视觉（`hero-devices.webp`）、四层模块化分层图（`editorial-layers.webp`）与两张原创专题插画（`hub-diagnostics.webp`、`hub-research.webp`）。
- **12 项浏览器本地交互工具（零上传、不索取订阅 URL）**：
  - 设备选择器（6 平台即时切换）
  - 订阅兼容性检查器（严格区分快狸月付 F 级 / 一次性 D 级）
  - 客户端选择向导（无虚构综合评分）
  - 多设备组合适配规划
  - 品牌横向客观比较（2–4 家并排对照）
  - 兼容性优先套餐匹配器
  - 月流量需求与真实价格 / 一次性覆盖期计算器
  - 购买前 10 项核对清单（支持导出不含隐私 TXT / 打印）
  - 本地网络测试统计分析器（中位数 / 波动范围）
  - AI 短剧制作预算与云端传输估算
  - 三层分支式交互故障诊断助手
  - 历史测速与解锁截图证据图库
- **响应式与阅读体验**：桌面 `1440px` 右侧可滚动目录 + 移动端 `<=1024px` 可折叠「本页目录」条、单层满宽滚动表格、统一 FAQ `+ / −` 折叠动效、Vite JS 自动分包（0 Rollup 警告）。

---

## 工程架构

```text
.
├── .node-version                  # Cloudflare Pages 自动选择 Node 22
├── package.json                   # engines >=20 与全套构建/审计命令
├── content/pillars/               # 52 篇深度专题 Markdown 与伴生 .faq.json
├── data/                          # 结构化 JSON 数据库（品牌/套餐/客户端/兼容矩阵/证据/AI/资源）
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts             # 站点配置、索引开关、验证钩子、表格包裹、推广链接属性兜底
│   │   └── theme/                 # 原创 Emerald Technology Editorial 主题与 12 个 Vue 组件
│   └── public/                    # Logo、WebP 主视觉与证据图、_headers、.htaccess、robots.txt
├── scripts/
│   ├── ingest_sources.py          # 原始 TXT 资料解析与审计建库
│   ├── build-images.mjs           # Sharp WebP 转换与宽高元数据回写
│   ├── generate-site.mjs          # 页面生成、支柱注入、防重复 H2、FAQPage 逐字同步
│   ├── postbuild.mjs              # robots.txt / 真实 lastmod sitemap.xml / rss.xml / Pagefind / dist 镜像
│   ├── validate-data.mjs          # 数据库基准与推广 URL 完整性校验
│   ├── run-tests.mjs              # 7 项兼容断言 + 4 项价格算术断言
│   ├── audit-seo.mjs              # 唯一 Title/Desc/H1、JSON-LD、0 未解析 **、0 重复 H2
│   ├── audit-content.mjs          # 站内 5-gram Jaccard 查重
│   ├── audit-links.mjs            # 全站内链与本机路径泄露扫描
│   ├── audit-compatibility.mjs    # 兼容性矩阵诚实度校验（fakeTestedCount === 0）
│   ├── audit-prelaunch-seo.mjs    # 上线前硬门槛（P0/S 失败返回非零退出码）
│   └── indexnow.mjs               # 支持 --dry-run 的 IndexNow 推送脚本
├── audit/                         # 数据冲突、缺失证据与各维审计 JSON
└── reports/                       # V2.0 只读审计与 V6.0 上线前基础设施全套报告
```

---

## 本地开发与常用命令

```bash
npm install               # 安装依赖（建议 Node 22，要求 >=20）
npm run dev               # 启动本地开发预览
npm run build             # 生成页面 + VitePress 构建 + Sitemap/RSS + Pagefind + Apache dist/ 镜像
npm run build:staging     # 暂存隔离构建（INDEXABLE=false，Disallow: / + noindex）
npm run validate          # 校验数据库规模基准与 WebP 证据文件
npm run test              # 运行 7 项兼容性与 4 项价格算术验收测试
npm run audit             # 运行 SEO / 内容查重 / 内链 / 兼容性审计
npm run audit:prelaunch   # 运行上线前硬门槛校验
npm run gate              # 一键执行 validate + build + test + audit + audit:prelaunch
npm run indexnow:dry-run  # IndexNow 变更提交预演
```

---

## 索引策略

默认开启生产公网索引（`INDEXABLE !== 'false'`）：

- **`robots.txt`**：输出 `User-agent: *`、`Allow: /`、`Sitemap: https://clashtizi.sbs/sitemap.xml`。
- **页面 `<meta name="robots">`**: 134 个正式页面输出 `index, follow`，`404.html` 输出 `noindex, nofollow` 且排除出 `sitemap.xml`。
- **零占位符验证钩子**：支持通过构建环境变量 `GSC_VERIFICATION`、`BING_VERIFICATION`、`BAIDU_VERIFICATION`、`SHENMA_VERIFICATION` 按需注入真实平台验证 `<meta>` 标签，未配置时不输出任何占位符。
- **暂存隔离**：如需私有审阅构建，设置 `INDEXABLE=false`（或运行 `npm run build:staging`）即可自动切换为 `Disallow: /` + 全站 `noindex`，且不影响本地 Pagefind 搜索。

---

## 部署指南

### 方式一：Cloudflare Pages（推荐 · 零配置）

仓库已内置 `.node-version`（`22`）、`package.json` `engines >=20` 与 `docs/public/_headers`（含安全头与分级缓存，**不含** `X-Robots-Tag: noindex`）：

1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → 连接 GitHub 仓库 `aiaiai98698-sudo/clashtizi.sbs`
2. 构建参数填写：
   - **Framework preset**：`VitePress`（或 `None`）
   - **Build command**：`npm run build`
   - **Build output directory**：`docs/.vitepress/dist`
3. 绑定自定义域名 `clashtizi.sbs` 后即可生效（预览分支可按需设置环境变量 `INDEXABLE=false`）。

### 方式二：Apache 2.4 静态部署

执行 `npm run build` 后，将根目录 `dist/` 下全部文件（含隐藏文件 `dist/.htaccess`）上传至服务器 `DocumentRoot`，确保启用 `mod_rewrite`、`mod_headers`、`mod_mime`、`mod_deflate`。

---

## 质量验收与审计

最新一次 `npm run gate` 与 **V2.0 预防性全站审计**实测结果：

- **V2.0 内部健康得分（暂定，覆盖率 84.8%）**：**`93.5 / 100`**（**0 P0 / 0 P1 / 0 FAIL**）
- **链接与资源**：10,043 条内链 **0 死链 / 0 孤立页 / 0 缺尺寸 / 0 缺 `alt` / 0 本机路径泄露**
- **商业合规**：27 / 27 处推广链接严格保留 `rel="nofollow sponsored noopener"`
- **结构化数据**：97 段 JSON-LD 全部合法可解析，**`FAQPage` 与可见 DOM 0 处不匹配**
- 完整审计详情见 [`reports/Preventive_SEO_Audit_Report.md`](reports/Preventive_SEO_Audit_Report.md) 与 [`reports/prelaunch-final-report.md`](reports/prelaunch-final-report.md)。

---

## 联系与反馈

- 站长 Telegram：[@XXFF555333](https://t.me/XXFF555333)
- 若发现资料勘误、失效入口或品牌条款变更，欢迎联系反馈（**请勿发送个人订阅链接、密码或完整客户端日志**）。
