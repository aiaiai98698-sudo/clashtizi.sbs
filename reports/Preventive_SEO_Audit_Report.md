# 高级预防性 SEO / GEO / AEO 全站审计报告 V2.0

- <strong>项目</strong>：clash梯子（CLASH TIZI）｜正式域名：`https://clashtizi.sbs`
- <strong>审计模式</strong>：严格只读（未修改任何源码、原始资料、商业链接、依赖或生产配置）
- <strong>审计时间</strong>：2026-12-19
- <strong>审计环境</strong>：本地静态产物 `docs/.vitepress/dist/`（135 个 HTML）+ 镜像 `dist/`（135 个 HTML）+ 本地预览服务（`http://127.0.0.1:51293`，实测 49 个路径）
- <strong>证据等级</strong>：E1（配置与源码）+ E2（全站 135 页静态产物扫描）+ E3（49 个本地 HTTP 探测与既有浏览器截图）；E4（GSC/Bing 线上报告）为 `NOT_RUN`

## 一、核心健康评分与覆盖率（按 V2.0 第 12 章公式计算）

> 本评分仅反映<strong>本轮已执行检查项</strong>的完成度，不代表 Google/Bing 官方评分、降权概率或排名预测。总覆盖率不足 100% 时总分为暂定值。

- <strong>总覆盖率</strong>：<strong>84.8%</strong>
- <strong>已测加权得分（暂定）</strong>：<strong>93.5 / 100</strong>
- <strong>检查状态汇总</strong>：`PASS` 25 ｜ `WARN` 4 ｜ `FAIL` 0 ｜ `NOT_RUN` 5 ｜ `BLOCKED` 0 ｜ `N/A` 0

| 维度 | 权重 | 适用项 | 已测项 | 覆盖率 | 已测得分 | 未测项说明 |
|---|---:|---:|---:|---:|---:|---|
| D1 抓取、索引与规范化 | 25% | 7 | 6 | 85.7% | 91.7 | CRAWL-PROD-LIVE |
| D2 内容原创性与商业合规 | 20% | 6 | 5 | 83.3% | 100.0 | CONT-CROSS-SITE |
| D3 GEO / AEO 与内容完整性 | 20% | 4 | 3 | 75.0% | 100.0 | GEO-AI-SEARCH-OBS |
| D4 事实证据与可信度 | 15% | 6 | 6 | 100.0% | 75.0 | 无 |
| D5 Head / Schema / SERP 与分享 | 10% | 5 | 5 | 100.0% | 100.0 | 无 |
| D6 移动体验、性能、搜索与部署 | 10% | 6 | 4 | 66.7% | 100.0 | UX-LIGHTHOUSE, UX-PROD-HOST |

## 二、发布门槛结论

- <strong>P0（发布阻塞）</strong>：0 项
- <strong>P1（高影响）</strong>：0 项
- <strong>P2（优化项）</strong>：3 项
- <strong>P3（建议项）</strong>：1 项
- <strong>门槛结论</strong>：本地静态产物与技术 SEO 准备度良好，<strong>0 个 P0/P1 阻塞</strong>；上线前建议完成人工签核与真实域名/HTTPS/GSC 部署复测。

## 三、全站静态与本地 HTTP 关键实测证据（E2 / E3）

| 指标 | 实测结果 |
|---|---|
| 静态 HTML 总数 / `dist/` 镜像 | 135 / 135 |
| `robots.txt` | `Allow: /` + `Sitemap: https://clashtizi.sbs/sitemap.xml`（本地 HTTP 200） |
| `sitemap.xml` | 合法 XML=True、标准命名空间=True、URL=134、重复=False、漏收=0、混入异常=0 |
| `rss.xml` | 合法 XML=True |
| `_headers` / `.htaccess` 禁抓检查 | `X-Robots-Tag: noindex` 误配置 = False |
| 唯一 Title / Description / 单一 H1 / 0 重复 H2 | 重复 Title=0、重复 Desc=0、异常 H1=0、重复 H2=0 |
| Canonical 核验 | 缺失=0、多重=0、不匹配=0、重复目标=0 |
| JSON-LD 与 FAQ 同步 | 共 145 段、语法错误=0、伪造 Rating/Review=0、FAQ 不同步=0 |
| 正文与格式卫生 | JS 空壳=0、未解析 `**`=0、裸 URL 邻中文=0、本机路径泄露=0、ISO `T00:00:00.000Z`=0 |
| 链接与图片 | 死链=0、孤立页=0、缺 `width`/`height`=0、缺 `alt`=0、光速云推广链接正确=27 / 异常=0、外链缺 `noopener noreferrer`=0 |
| 本地 HTTP 探测（49 个路径） | 失败=0（含不存在路径返回真实 HTTP 404） |
| Pagefind 中文索引 | 文件数=189、`pagefind.js`=True |
| 敏感凭据扫描 | 命中=0 |

## 四、问题清单（P0–P3，共 4 项，无编造问题）

| 问题 ID | 优先级 | 检查 ID | 状态 | 影响范围 | 实际发现 | 修复建议 |
|---|---|---|---|---|---|---|
| `ADV-001` | P2 | `EEAT-REVIEW-LEDGER` | WARN | 34/34 brands | 34 条品牌台账 reviewer/reviewedAt 当前均为空（未伪造签核） | 由真实编辑复核光速云及重点商业页后填入真实审核人与日期。 |
| `ADV-002` | P2 | `EVID-MISSING` | WARN | 6 items | 当前记录 6 项缺失证据（含 0 条 A 级实测、MISS-03 快狸一次性价格表、MISS-05 无跨站样本、MISS-06 无 GSC/Bing） | 按优先级逐步补齐真实测试记录与品牌条款核实，严禁提前虚标。 |
| `ADV-003` | P2 | `EVID-CONFLICTS` | WARN | 5 open conflicts | 待核实冲突：CONF-04, CONF-05, CONF-08, CONF-09, CONF-10 | 联系品牌核实无忧链接/Firefly/Roxi，复核可信云底部日期及光速云 2026-08-19 截图归属。 |
| `ADV-004` | P3 | `SITEMAP-LASTMOD` | WARN | 134 URLs | 全部 134 条 URL 的 lastmod 均为 2026-12-19（因单次全站生成重建） | 后续增量维护时从页面 frontmatter.updatedAt 或内容哈希变更记录读取真实 per-URL lastmod。 |

## 五、Top 5 按影响与实施成本排序的修复/完善 SOP

1. <strong>`ADV-001`（P2 · `EEAT-REVIEW-LEDGER`）</strong>：34 条品牌台账 reviewer/reviewedAt 当前均为空（未伪造签核） → <strong>动作</strong>：由真实编辑复核光速云及重点商业页后填入真实审核人与日期。 → <strong>复测</strong>：检查 editorial-ledger.json 状态变更与复审意见。
2. <strong>`ADV-002`（P2 · `EVID-MISSING`）</strong>：当前记录 6 项缺失证据（含 0 条 A 级实测、MISS-03 快狸一次性价格表、MISS-05 无跨站样本、MISS-06 无 GSC/Bing） → <strong>动作</strong>：按优先级逐步补齐真实测试记录与品牌条款核实，严禁提前虚标。 → <strong>复测</strong>：复查 audit/missing-evidence.json 与 audit/compatibility-audit.json。
3. <strong>`ADV-003`（P2 · `EVID-CONFLICTS`）</strong>：待核实冲突：CONF-04, CONF-05, CONF-08, CONF-09, CONF-10 → <strong>动作</strong>：联系品牌核实无忧链接/Firefly/Roxi，复核可信云底部日期及光速云 2026-08-19 截图归属。 → <strong>复测</strong>：更新 data-conflicts.json 状态并重建。
4. <strong>`ADV-004`（P3 · `SITEMAP-LASTMOD`）</strong>：全部 134 条 URL 的 lastmod 均为 2026-12-19（因单次全站生成重建） → <strong>动作</strong>：后续增量维护时从页面 frontmatter.updatedAt 或内容哈希变更记录读取真实 per-URL lastmod。 → <strong>复测</strong>：核对 sitemap.xml 中不同页面具备真实差异化 lastmod。

## 六、待验证事项（`NOT_RUN` 真实边界）

1. 正式域名 `https://clashtizi.sbs` 生产 HTTPS / CDN / Apache 或 Cloudflare Pages 响应头、真实 404 与爬虫可达性（尚未部署）。
2. Google Search Console / Bing Webmaster Tools 收录覆盖率、抓取日志与真实查询词表现（未接入授权账号）。
3. ChatGPT Search / Perplexity / Google AI Overviews / Copilot 真实抓取与引用结果（本地不可验证）。
4. 授权跨站正文查重（`MISS-05`：暂无外部已上线旧站正文样本）。
5. 多轮真实设备 Lighthouse 与现场 CrUX INP 指标（未执行实验室/现场采集）。

## 七、配套审计文件（均已写入非公开目录 `reports/`）

- `reports/Preventive_SEO_Audit_Report.md`（本报告）
- `reports/site-url-inventory.csv`（135 条全站 URL 资产台账）
- `reports/site-content-depth-audit.csv`（135 页正文字符、章节、Schema 与指纹台账）
- `reports/preventive-seo-findings.json`（机器可读问题清单）
- `reports/preventive-seo-progress.json`（评分、覆盖率与审计基线）

---
本报告严格遵循 V2.0 只读规范：未自动修改任何网站源代码或生产配置；如需授权修复上述 P1/P2/P3 项，请明确指令后再执行修复与回归复测。
