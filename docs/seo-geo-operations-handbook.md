# SEO / GEO 运营手册（2026-11 版）

> 给负责官网运营的同事：每周、每月、每季度要做什么，用哪个口径汇报，出问题时先查哪里。
> 方案与页面规划见 `docs/seo-geo-master-plan-2026-11.md`；写作规范见 `docs/geo-content-guide.md`；调研数据见 `docs/research-2026-11/`。

## 1. 系统与权限清单

| 系统 | 用途 | 状态 |
|---|---|---|
| 百度搜索资源平台 | 中文收录、sitemap 提交、索引量 | 待验证并提交 sitemap |
| Bing Webmaster Tools | 必应 / Copilot 收录；AI Performance 报告 | 待验证 |
| 360 站长平台 | 360 收录 | 待验证 |
| Google Search Console | 英文与品牌词、生成式 AI 报告 | 已接入（基线见 `docs/seo-baseline-2026-11.md`，2026-12-17 复查见 `docs/gsc-check-2026-12-17.md`） |
| GA4 / Vercel Analytics | 流量与 AI 引荐（GA4 渠道组「AI Assistant」） | 已接入 |
| 站内 AI 可见性测评 | 自动测评 ChatGPT / Perplexity / Gemini | 已上线（`/audit`） |
| 客服 / CRM | 询盘来源与成交 | 按实际系统 |

> 站长平台验证码写在 Vercel 环境变量（`BAIDU_SITE_VERIFICATION` 等），配好后重新部署再到平台点验证。

## 2. 每周（约 30 分钟）

- [ ] GSC / 必应 / 百度看：新收录页数、抓取异常、手动操作（有就立即处理）；
- [ ] 看 Vercel Analytics / GA4：AI 引荐（chatgpt.com、perplexity.ai 等）与自然搜索流量是否有异常波动；
- [ ] 检查新发布的页面是否被收录（`site:` 或站长平台 URL 检查），未收录的提交一次；
- [ ] 记录品牌词搜索：百度 / 必应搜「云端智荐」「ChinGEO」，看官网是否在首位、有没有新的第三方提及。

## 2.5 上线后 48 小时检查清单

每次部署（尤其是新增页面）后 48 小时内确认：

- [ ] `npx tsx scripts/seo-qa.ts --base=https://chingeo.com`：0 错误（标题、H1、canonical、JSON-LD、站内断链）；
- [ ] `/sitemap.xml` 包含新页面，`lastmod` 是本次日期；
- [ ] `/llms.txt` 与 `/llms-full.txt` 已包含新页面；
- [ ] `/feed.xml`（中文）与 `/en/feed.xml`（英文）包含新文章；
- [ ] 新页面的 `.md` 版本可访问：`curl -I https://chingeo.com/<路径>.md`，应返回 `text/markdown` 且带 `X-Robots-Tag: noindex`；
- [ ] 未知路径返回真正的 404（不是软 404）；
- [ ] 在 GSC / Bing Webmaster / 百度 提交 sitemap 或做 URL 检查，确认没有「已发现未编入索引」长时间堆积。

## 3. 每月（约 1–2 小时）

- [ ] **AI 可见性监测**：按 `docs/research-2026-11/ai-monitoring-sop.md`，用 `monitor-questions-24.csv` 跑一遍，结果填进 `baseline-run-sheet-2026-11.csv`，再跑 `bun run monitor:stats` 汇总各平台提及率/推荐率（可 `--json` 贴进月报）；
- [ ] **排名跟踪**：更新 `docs/research-2026-11/rank-tracker.csv` 的「当前排名」列（百度 / 必应 / 360，人工或工具）；
- [ ] **内容发布**：按 `geo-content-guide.md` 至少发 1 篇有信息增量的文章，同时发 1 个站外平台（知乎或公众号）；所有站外发布记入 `docs/outreach-2026-11/tracker.csv`；
- [ ] **目录与档案**：按 `docs/outreach-2026-11/submission-kit.md` 推进一步（每周一个平台即可）；
- [ ] **询盘复盘**：这个月的询盘里，有多少来自搜索 / AI / 直接访问？表单里「从哪里知道我们」有没有新变化；
- [ ] **写月报**：按 `/insights/geo-monthly-report` 的 6 个部分出一页月报（结论 3 条、指标表、变化原因、竞品、原始证据、下月动作 3 条）。

## 4. 每季度

- [ ] Lighthouse 复测（`docs/seo-performance-2026-11.md` 的方法），对比 LCP / CLS；
- [ ] 24 题题库 × 8 平台全量复测（每题 3 次），对比季度变化；
- [ ] 用 `bun run audit-stats` 导出聚合数据，评估是否发布《中国制造业出海 AI 可见性》季度数据；
- [ ] 检查旧文章：有没有过时数据、失效外链、被新文章重复覆盖的词；需要时更新 `updatedAt`（不要改发布日期）；
- [ ] 检查目录档案（Clutch / GoodFirms 等）信息是否与官网一致。

## 5. 汇报口径（不要自欺）

| 指标 | 口径 | 数据源 |
|---|---|---|
| 收录 | 百度 / 必应 / Google 各收录页数 | 站长平台 |
| 排名 | 目标词进入百度 / 必应 / 360 前 3 页的个数 | `rank-tracker.csv` |
| AI 可见性 | 24 题中「提及 / 推荐 / 引用官网」的比例 | 监测记录 |
| 流量 | 自然搜索、AI 引荐、直接访问 | GA4 / Vercel |
| 转化 | 测评提交、预约、询盘；能追溯来源的才算 | 后台 + CRM |

- 不把 Google 曝光当作中文业务的核心 KPI（Google 大陆不可用）；
- 单次 AI 测试结果不写成「持续」「稳定」；
- 不承诺 AI 一定推荐、不承诺排名。

## 6. 出问题先查哪

| 现象 | 先查 |
|---|---|
| 收录量下降 | 站长平台抓取异常 → robots / sitemap 是否变化 → 页面是否 404 / 5xx |
| 自然流量下降 | GSC 查询词与页面变化 → 是否改过标题/H1 → 观察 2 周再动 |
| AI 回答描述错误 | 找到被引用的来源页 → 修正官网对应事实页 → 站外平台纠正 → 复测 |
| 询盘变少 | 表单 / 微信 / 电话是否可用 → 回复时效 → 流量来源是否变化 |
| 性能下降 | Lighthouse 对比 → 新增脚本 / 图片 / 字体 → 回滚最近一次改动 |

## 7. 内容生产流程（简版）

1. 选题：从关键词地图或客户真实问题里选；一个词只做一个页面；
2. 写作：按 `geo-content-guide.md`，先给答案、带出处、中英文同时写、不写价格；
3. 审核：负责人核对事实（`docs/fact-check.md` 状态为「已核实」才可对外）；
4. 上线：每天最多 3 篇，`publishedAt` 写实际上线日；
5. 分发：官网先发，1–3 天后发知乎 / 公众号 / 头条，保留原文链接；
6. 观察：发布后 90 天内不改标题与正文（5–20 名且有展示的词例外，见规范）。

## 8. 文件索引

| 文件 | 用途 |
|---|---|
| `docs/seo-geo-master-plan-2026-11.md` | 方案与进度 |
| `docs/research-2026-11/keyword-map-2026-11.md` | 关键词与页面规划 |
| `docs/research-2026-11/monitor-questions-24.csv` | AI 固定题库 |
| `docs/research-2026-11/rank-tracker.csv` | 排名跟踪 |
| `docs/research-2026-11/ai-monitoring-sop.md` | 监测 SOP |
| `docs/outreach-2026-11/submission-kit.md` | 站外提交 |
| `docs/outreach-2026-11/tracker.csv` | 站外提交记录 |
| `docs/outreach-2026-11/drafts/` | 分发草稿与投稿模板 |
| `docs/outreach-2026-11/industry-targets-2026-12-17.md` | 新行业方案与案例的外链目标（未发送） |
| `docs/gsc-check-2026-12-17.md` | 2026-12-17 GSC 收录、sitemap 与 `/zh` 规范复查 |
| `docs/content-calendar-2026-12.md` | 未来 3 个月的内容选题与分发计划 |
| `docs/release-notes-2026-11.md` | 本轮改动与上线检查 |
| `docs/seo-performance-2026-11.md` | 性能基线 |
