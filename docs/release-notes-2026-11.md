# 本轮 SEO / GEO 改动说明（2026-11-29，待 review）

> 基线：`main` = `c91c9fe`（线上版本）。以下改动全部在工作区，**尚未提交、未推送**（push 到 main 会自动部署）。
> 目的：按 `docs/seo-geo-master-plan-2026-11.md` 把关键词从「英文技术科普」转向「中文商业意图 + 行业垂直词」，补齐商业落地页与站外执行资料。

## 一、新增页面（可索引 URL 从 126 → 146）

| URL | 类型 | 目标词 |
|---|---|---|
| `/geo-providers` | 选型落地页 | GEO 服务商怎么选 / 哪家好 |
| `/geo-pricing` | 费用落地页 | GEO 优化多少钱 / 收费 |
| `/geo/shenzhen` | 区域页 | 深圳 GEO 优化公司 / 深圳 AI 搜索优化 |
| `/solutions` | 行业方案索引 | 行业方案 / 制造业出海 GEO |
| `/glossary/ai-visibility` | 术语 | AI 可见性 / 怎么衡量品牌在 AI 回答里的位置 |
| `/glossary/citation` | 术语 | AI 引用 / Citation |
| `/solutions/manufacturing` | 行业方案 | 制造业出海 GEO / 工厂 AI 搜索获客 |
| `/solutions/solar-pv` | 行业方案 | 光伏出海 GEO |
| `/solutions/energy-storage` | 行业方案 | 储能出海 GEO |
| `/solutions/machinery` | 行业方案 | 机械设备出海 GEO |
| `/solutions/auto-parts` | 行业方案 | 汽配出海 GEO |
| `/solutions/pcb-electronics` | 行业方案 | PCB 出海 GEO |
| `/insights/export-geo-guide` | 洞察文章 | 外贸 GEO 优化 / 外贸 GEO 是什么 |
| `/insights/ai-search-optimization-guide` | 洞察文章 | AI 搜索优化怎么做 / 怎么让 AI 推荐我的品牌 |
| `/insights/export-website-no-inquiry` | 洞察文章 | 外贸独立站没有询盘 / 独立站要不要重做 |
| `/insights/ai-buyer-questions` | 洞察文章 | 海外买家会问 AI 的 30 个问题（清单型） |
| `/insights/ai-answer-accuracy` | 洞察文章 | AI 品牌信息错误的 4 步纠错流程 |
| `/insights/ai-crawler-logs` | 洞察文章 | 服务器日志里识别 AI 爬虫（技术实操） |
| `/insights/multilingual-geo` | 洞察文章 | 多语言站 GEO（西语 / 阿语市场） |
| `/insights/geo-monthly-report` | 洞察文章 | GEO 月报怎么写（方法论） |
| `/insights/geo-service-contract` | 洞察文章 | GEO 服务合同必写条款与验收清单 |
| `/insights/export-site-promotion-budget` | 洞察文章 | 外贸独立站推广费用的渠道与投入顺序 |
| `/insights/packaging-hardware-geo` | 洞察文章 | 包装机械与五金工具小品类 GEO 证据链 |
| `/insights/appliances-furniture-geo` | 洞察文章 | 家电与家具出海 GEO（认证与安装说明） |
| `/insights/geo-annual-checklist` | 洞察文章 | 2027 GEO 年度检查清单（季度节奏） |

每个新页面都有：中英双语、独立 title/description/canonical/hreflang、JSON-LD（Article/Service/FAQPage 视页面而定）、`.md` 版本、llms.txt / llms-full 收录、sitemap 收录、站内入口。

## 二、改造的现有页面

- **`/audit`**：定位改为「AI 可见性检测」，标题/H1/描述覆盖「AI 可见性检测 / AI 搜索可见性监测 / GEO 检测工具」；检测范围仍如实写 ChatGPT / Perplexity / Gemini，不承诺排名。
- **`/services/geo`**：H1/标题/描述补「GEO 服务」；新增「服务区域」「GEO 服务的周期与验收」「GEO 服务怎么收费」「怎么判断 GEO 服务商是否靠谱」；FAQ 加「收费」「怎么选服务商」两问；行业区块链向 8 个行业方案页。
- **`/services/seo-website`**：标题/H1 改为「外贸 SEO 与独立站建设」。
- **`/services/ai-customer-service`**：标题/H1 改为「外贸 AI 客服」。
- **`/services`**：新增「按行业看方案」区块（8 个行业方案入口）。
- **`/academy/geo`**：课程名改为「GEO 优化培训——…」，H1 组合课程名，`<title>`/描述覆盖「GEO 优化培训」。
- **导航**：「更多」新增「行业」「选型」「费用」入口；页脚新增对应全站入口。
- **首页**：核心服务卡片标题由「出海 GEO 优化」改为「出海 GEO 服务」，与 H1/标题的关键词一致（英文 Export GEO services）。
- **技术**：`RootLayout` 的 `<head>` 增加百度推荐用的 `<meta name="applicable-device" content="pc,mobile">` 与 360 极速模式用的 `<meta name="renderer" content="webkit">`。
- **资源下载**：新增 `public/resources/ai-buyer-questions-30.md`（30 问清单）与 `public/resources/geo-monthly-report-template.csv`（月报记录表），在文章与 llms.txt 中提供下载链接。
- **AI 售前顾问**：知识库补充 7 个可引导的站内页面（检测/选型/费用/行业方案/深圳/30 问/学院）与引用规则；`chatFallback` 与首页 FAQ 按已核实事实收紧，去掉未核实的客户结果数字；fallback 新增「选型 / 行业方案 / 检测工具」三类意图分支（此前只会落到通用或 GEO 回答），并修正卡点数量表述。
- **内链**：行业洞察文章新增 `relatedSolutions` → 对应行业方案页（累计 18 篇）；/about 注册地址处增加深圳区域页链接；GEO 服务页/选型页/费用页互链；`InsightView` 增加「行业方案」链接；页脚增加选型/费用/深圳入口（内链审计：三者各被 74 个页面链接，无 orphan）。
- **信息架构**：行业方案详情页面包屑改为「服务 › 行业方案 › 名称」，与 `/solutions` 索引页一致；`/geo-providers`、`/geo-pricing`、`/geo/shenzhen` 的 JSON-LD 面包屑同步为「首页 › 服务 › 页面」；行业方案页的导航高亮从「案例」改到「更多 → 行业」。
- **转化**：`/audit` 增加「检测报告里会看到什么」区块，并注明样本有限、不承诺排名。
- **诚实定位**：GEO 服务页新增「什么情况下不建议做 GEO」（无可核对资料 / 期待保证排名 / 只想买外链刷量 / 官网无法修改 / 预算只够一次性投放），`/geo-pricing` 增加合同文章内链。
- **工程**：`markdown.ts` / `llms.ts` / `schema.ts` / `meta.ts` / `routes.ts` 支持新路由与方案页正文、FAQ；FAQ 内链在 `.md` 与 llms-full 里绝对化（修复相对链接告警）。

## 三、文档与资料（不在站点构建内）

- `docs/seo-geo-master-plan-2026-11.md`：下一阶段主方案与滚动进度
- `docs/research-2026-11/`：关键词地图、AI 引用格局、73 个引用位、24 题题库、监测 SOP
- `docs/outreach-2026-11/`：目录提交执行包、统一文案、tracker、4 篇分发草稿（知乎/公众号/中英媒体投稿模板）
- `docs/seo-baseline-2026-11.md`：补充 0 点击的诊断修正
- `docs/seo-lessons.md`：新增「渠道与意图错配」教训
- `CLAUDE.md`：SEO/GEO 一节增加新方案与调研目录指针

## 四、验证记录

- `npx tsx scripts/seo-audit.ts`：**0 error / 0 warn**（156 个页面，可索引 146）
- `npx tsc --noEmit`：通过
- `SKIP_DB_MIGRATE=1 SKIP_INDEXNOW=1 npx next build`：通过（464 个静态页面）
- 本地渲染检查：新页面标题/H1/FAQPage/Service/areaServed/内链正常
- AI 爬虫 UA（GPTBot / OAI-SearchBot / PerplexityBot / ClaudeBot）抓取新页面：全部 200 + 完整 HTML
- 设计自查：`/academy/geo`、`/geo-pricing`、`/geo/shenzhen` 的 390px / 1440px 截图检查通过
- 可访问性：`success` 文字色调整后 Lighthouse 本地首页 accessibility **100**（对比度 4.39 → 5.37，AA 达标），`DESIGN.md` token 已同步
- 全站 QA 爬取（172 个可索引页面）：0 重复 title、每页 1 个 H1、0 JSON-LD 解析错误、182 个内部链接 0 断链
- 新增可复用 QA 脚本 `scripts/seo-qa.ts`（`bun run seo:qa` / `npx tsx scripts/seo-qa.ts --base=<地址>`）：部署后抓真实 HTML 复核标题、H1、canonical、JSON-LD 与站内断链，有错误时退出码为 1，可直接用于 CI
- 新增监测工具：`docs/research-2026-11/baseline-run-sheet-2026-11.csv`（24 题 × 8 平台的基线记录表，192 行）与 `scripts/monitor-stats.ts`（`bun run monitor:stats`：按平台统计提及率/推荐率、列出零提及问题，支持 `--json`）
- 新增 GitHub Actions 工作流 `.github/workflows/seo-check.yml`：PR 与非 main 分支推送时运行类型检查、`scripts/seo-audit.ts` 静态检查与生产构建（`SKIP_DB_MIGRATE=1 SKIP_INDEXNOW=1`）
- 外部链接检查（79 个）：修复 1 个失效链接（Éducaloi → 魁北克《法语宪章》C-11 官方文本）；其余 403/202/000 为对方反爬或本机网络限制

## 四之二、文档（不在站点构建内）

- `docs/seo-geo-operations-handbook.md`：周 / 月 / 季运营动作、汇报口径、排障与文件索引
- `docs/seo-performance-2026-11.md`：Lighthouse 性能基线（首页 98/97/100，LCP 1.8s，CLS 0）
- `docs/research-2026-11/rank-tracker.csv`：28 个目标词的排名跟踪表
- `docs/content-calendar-2026-12.md`：未来 3 个月的内容日历（12 篇选题）

## 四之三、上线节奏建议（重要）

本轮一次新增 11 篇文章、10 个商业页面。按 `docs/geo-content-guide.md` 的发布纪律（批量稿件每天最多 3 篇），建议**分批上线**，而不是一次合并：

| 批次 | 内容 | 建议 |
|---|---|---|
| 第 1 批 | 10 个商业页面（行业方案、选型、费用、区域、索引）+ 3 篇文章（AI 搜索优化、外贸 GEO、30 问清单） | 先上线，观察 3–5 天收录 |
| 第 2 批 | 4 篇文章（AI 纠错、爬虫日志、多语言 GEO、月报） | |
| 第 3 批 | 4 篇文章（合同、推广费用、独立站没询盘、包装机械/五金） | |

- 若分批上线，**上线前把该批文章的 `publishedAt` 改为实际上线日期**（`src/data/insights/<slug>.ts`），不要倒填；
- 当前 11 篇的 `publishedAt` 都是 2026-11-29（写作/提交日）；一次上线会让 Article 的 datePublished 全部相同，既不符合发布纪律，也容易被当成批量内容；
- 每批上线后：在 GSC / 必应 / 百度提交 sitemap 或 URL 检查，观察收录再上下一批。

## 四之三、2026-11-30 测评报告下载与防滥用

- **修复管理员下载 PDF**：`next.config.mjs` 的 `outputFileTracingIncludes` 路由 key 由 `'/api/admin/audits/[id]/download'` 改为 `'/api/admin/audits/*/download'`（picomatch 把 `[id]` 当字符类，字体没被打进函数），并在 PDF 生成失败时返回明确错误、提示改用 Markdown/JSON，不再整页 500。本地构建的 trace 已确认两个字体文件随函数部署。
- **修复旧页面 `.md` 的 404**：SEO/建站合并页与已下线的 FDE 页，HTML 会 308 跳转，但 `*.md` 之前会 404；`next.config.mjs` 补了对应的 `.md` 永久跳转（如 `/services/website.md` → `/services/seo-website.md`），避免 AI 爬虫/外部缓存链接看到死链。
- **修复后台「测评报告」直达地址**：`CONSOLE_SECTIONS` 补上 `audits`，刷新 `/console/audits` 不再 404（此前只能从后台内点进去）。
- **防滥用限制**：同一手机号 24 小时最多 2 次、同一 IP 24 小时最多 5 次、同一 IP 每小时最多 4 次（登录客户不限）；管理员在「测评报告」页新增「限制名单」，可封禁手机号 / IP / 域名并查看最近 7 天提交最多的来源（`audit_submissions`、`audit_blocks` 两张表，迁移 `011_audit_guards.sql`）。

## 四之三点五、2026-11-30 线索去重与销售代表分配

- **线索去重**：AI 测评线索同一手机号 24 小时内测同一目标（www 与裸域视为同一目标）复用已有线索，不重复入库、不重复发提醒短信；迁移 `012_lead_assignee_dedupe.sql` 清理历史重复（同一天同一手机号同一目标保留最新一条）。
- **销售代表分配**：后台「线索管理」每行新增「销售代表」下拉（周荣岳 / 吴科一 / 崔跃），选中后写入 `leads.assignee_name/assignee_phone/assigned_at` 并给该代表发一条线索提醒短信（复用阿里云新线索模板，`${sitename}` 站点名、`${customer}` 线索称呼）；短信失败会提示原因，发送记录写入 `sms_logs`。线索详情抽屉也显示当前负责人。

## 四之四、2026-11-30 运营信息更新

- Bing 站点验证文件 `public/BingSiteAuth.xml` 已加入，部署后可通过 `https://chingeo.com/BingSiteAuth.xml` 访问；
- 公司邮箱更新为 `chingeo@chingeo.com`（页脚、结构化数据、llms.txt 同步）；
- 联系人：周荣岳改为「江浙沪销售负责人」；新增吴科一（江苏办事处负责人，13912085558）；崔跃（华北大区负责人）；
- 首次真实 AI 可见性基线：总分 55/100、提及率 6%、引用率 33%、品牌认知 100%，详见 `docs/research-2026-11/ai-baseline-2026-11-30.md`。

## 五、上线前需要确认

1. **真实性**：新增页面的说法均来自站内已核实事实或公开标准；`docs/fact-check.md` 里「待确认」的客户数据没有写进任何新页面。
2. **NAP 一致性**：区域页写的地址取自 `COMPANY`，与官网一致；与工商年报的差异仍未统一（见 fact-check），确认后一起改。
3. **业务边界**：`/geo/shenzhen` 只写「总部在深圳、线上协作为主」，没有写「本地团队/上门服务」等未经确认的内容；`/platforms/chinese-ai` 因业务边界未确认**未做**。
4. **站长平台**：上线后需要在百度 / Bing / 360 站长平台验证并提交 sitemap（代码已支持环境变量验证码）。
5. **环境变量**：本次改动不需要新增环境变量。

## 六、上线后建议的人工动作

- 百度搜索资源平台、Bing Webmaster Tools、360 站长平台验证 + 提交 sitemap；
- 在 GSC 用「网址检查」提交 `/geo-providers`、`/geo-pricing`、`/geo/shenzhen` 与 6 个行业方案页；
- 按 `docs/outreach-2026-11/submission-kit.md` 提交 Clutch / GoodFirms / Sortlist / DesignRush / Wikidata / Crunchbase；
- 发布两篇分发草稿，把 URL 记入 tracker；
- 配好 API key 后跑 24 题 AI 基线（`docs/research-2026-11/monitor-questions-24.csv`）。
