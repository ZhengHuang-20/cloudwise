# chingeo.com SEO / GEO 改造总结报告（2026-11-29）

> 一句话：过去这段时间把官网从「英文技术科普站」改成了「中文商业意图 + 行业垂直 + 可核验证据」的 GEO 获客站，站内工作已收口并通过验证；接下来最关键的只剩站外执行与监测（需要账号与 API 权限）。
> 本报告用于向负责人汇报与交接；细节文档索引见最后一节。

---

## 0. 交付状态与当前阻塞（2026-11-29）

**站内交付已完成**：关键词体系重建、10 个商业落地页、13 篇新文章、14 条术语、AI 售前顾问、下载资源、真实性治理、QA/CI 与上线验证记录全部完成并通过检查（最新：`seo:audit` 0 error、176 个可索引 URL、560 个静态页面构建通过）。

**剩余目标依赖外部条件，已连续多轮无法推进**：

1. **站长平台与收录**：百度 / Bing / 360 验证与 sitemap 提交需要账号；
2. **站外 GEO 信源执行**：Clutch、GoodFirms、Sortlist、DesignRush、Wikidata 等需要账号与身份资料，草稿与素材已备好；
3. **AI 基线监测**：需要 `GEMINI_API_KEY` / `OPENROUTER_API_KEY`（或人工按 SOP 跑），题库与记录表已备好；
4. **原创数据报告**：需要数据库只读权限；
5. **真实性待办拍板**：4 条硬规则问题（金额、绝对化用语）与 10 条待补证据需要负责人决定；
6. **业务决策**：国内 AI 服务边界、NAP 口径、是否扩城市页。

**上线本身也待负责人确认**：本轮 90 个文件改动仍在工作区未提交，建议按 `docs/release-notes-2026-11.md` 的 3 批节奏上线。

## 1. 起点：GSC 数据为什么看着「不对」

2026-11 的 Search Console：近 3 个月 **0 点击、约 38 曝光**，仅 10 条查询，全部是 `export core web vitals`、`ai crawlers`、`json-ld structured data`、`entity meaning in kannada` 这类英文开发者/歧义词。

调研后确认是**三个错配**叠加，不是内容质量差：

| 错配 | 事实 |
|---|---|
| 渠道 | 客户在中国，用**百度（约 50%）、必应中国（约 22%）、360、中文 AI（豆包/DeepSeek 等）**搜中文词；Google 大陆不可用。站点此前按 Google + 英文技术词做内容 |
| 页面形态 | 126 个 URL 里教育类内容约 47 个，商业调查类只有 2 篇 `/insights/` 文章，没有服务商选型页、行业方案页、计费页；行业长文没有对应方案页 |
| 站外权威 | 站点 2026-10 才上线（证书最早 10-06），Common Crawl 无抓取记录，Clutch/GoodFirms/Wikidata/Crunchbase 均无档案，品牌词被同名实体稀释 |

## 2. 做了什么（站内）

### 2.1 新增商业落地页（10 个新页面、20 个新 URL）

| URL | 作用 |
|---|---|
| `/geo-providers` | 「GEO 服务商怎么选」选型落地页（6 条可核验标准，不做榜单） |
| `/geo-pricing` | 「GEO 优化多少钱」费用与合作方式（不写金额） |
| `/geo/shenzhen` | 深圳区域页（可核实的深圳总部信息 + 珠三角语境） |
| `/solutions` | 行业方案索引 |
| `/solutions/manufacturing`、`solar-pv`、`energy-storage`、`machinery`、`auto-parts`、`pcb-electronics` | 6 个行业方案页（中英双语，含 FAQ 与 FAQPage） |
| `/audit`（改造） | 从「AI 可见性测评」改为「AI 可见性检测」，覆盖检测/监测类搜索词，新增报告内容说明 |

### 2.2 内容矩阵（13 篇新文章 + 2 条新术语）

- 问题解决/方法论：AI 搜索优化怎么做、外贸 GEO 优化、外贸独立站没询盘、多语言站 GEO、GEO 月报怎么写、AI 把品牌信息说错了的纠错流程、服务器日志看 AI 爬虫、海外买家会问 AI 的 30 个问题、外贸独立站推广费用、包装机械与五金工具小品类、GEO 服务合同
- 术语：AI 可见性、引用来源（Citation）
- 内容日历（12 篇，2026-12 ~ 2027-02）已排好，8 篇已发布（第 3/4 篇确认已被现有储能/机械文章覆盖）

### 2.3 关键词与信息架构

- 中文主战场、英文降级为「信任与引用载体」（P3）
- 行业方案页从「案例」迁到「服务 › 行业方案」；导航「更多」增加 行业/选型/费用；页脚全站入口
- 服务页、课程页的标题/H1 改为商业词（GEO 服务、外贸 SEO 与独立站、外贸 AI 客服、GEO 优化培训）
- 百度兼容 meta（`applicable-device`）与 360 `renderer`

## 3. 验证证据

| 检查 | 结果 |
|---|---|
| `npx tsx scripts/seo-audit.ts` | **0 error / 0 warn**（182 个页面检查，176 个可索引 URL） |
| `tsc --noEmit` / `next build` | 通过 |
| 全站 QA 爬取 | 176 页：0 重复 title、每页 1 个 H1、186 个内部链接 0 断链、0 JSON-LD 解析错误 |
| AI 爬虫访问 | GPTBot / OAI-SearchBot / PerplexityBot / ClaudeBot UA 全量抓取：0 失败（200 + 完整 HTML） |
| Lighthouse（移动端） | 首页 98/97/100、`/services/geo` 98/100/100、本地行业页 100/100/100；修复 success 对比度后本地首页 a11y 100 |
| 外部链接 | 79 个检查，修复 1 个失效链接（Éducaloi → 魁北克《法语宪章》官方文本） |
| 自动化 | `scripts/seo-qa.ts` 部署后 QA（实测 176 页 0 错误）+ `.github/workflows/seo-check.yml`（PR 时跑 lint、静态检查与构建） |
| 真实性红线 | 新增内容未写价格与金额、未承诺排名/AI 推荐、未点名贬低同行；「领先/保证」等绝对化用词只出现在「不要这样写」的示例或否定句中 |

## 4. 站外与监测：已准备、待执行

**已准备**：
- `docs/outreach-2026-11/submission-kit.md`：Clutch / GoodFirms / Sortlist / DesignRush / geoagencies / Wikidata / Crunchbase / 天眼查 / 百科的提交入口、资料要求与文案模板
- `docs/outreach-2026-11/tracker.csv`：提交记录表
- 4 篇分发/投稿草稿：知乎「GEO 服务商怎么选」、公众号「AI 找供应商」、中英文媒体投稿与采访模板
- 监测：24 题固定题库、`ai-monitoring-sop.md`、`monitor-log-template.csv`、`rank-tracker.csv`（28 个目标词）

**待执行（需要账号/密钥）**：
1. 百度搜索资源平台、Bing Webmaster Tools、360 站长平台验证 + 提交 sitemap
2. 发布 4 篇站外草稿，并提交英文目录（Clutch 等）
3. 配 `GEMINI_API_KEY` 或 `OPENROUTER_API_KEY` → 跑 24 题 AI 基线
4. 数据库只读权限 → 用 `audit-stats` 出原创数据报告
5. 确认是否提供国内 AI（豆包/DeepSeek）可见性服务 → 决定 `/platforms/chinese-ai`
6. 统一 NAP（官网地址 vs 工商年报表述）

## 5. 建议的下一步节奏

- **本周**：站长平台验证 + 提交 sitemap；提交 Clutch/GoodFirms/Sortlist；发布 2 篇站外稿件
- **本月**：跑 24 题 AI 基线；按内容日历再发 2 篇；提交 Wikidata/Crunchbase；复盘收录与首批询盘来源
- **本季度**：GEO 月报按统一结构输出；评估东莞/宁波城市页；根据前 3 个月数据调整词表与页面优先级

## 5.5 真实性待办（需要负责人拍板）

`docs/fact-check.md` 里状态为「待确认」的说法，已逐条定位到源码并给出处理建议，见 [`docs/fact-check-remediation-2026-11.md`](./fact-check-remediation-2026-11.md)。其中 4 条属于站点硬规则问题，建议优先处理：

1. 案例里出现了「80 万美元」金额（站点规则：不写任何金额）；
2. 客户引语含「最划算」等绝对化用语；
3. 「水立方、北京大兴机场等顶级标杆案例」含绝对化用语且项目待确认；
4. 「中国骨科关节龙头」「骨科 3D 打印龙头企业」含绝对化用语且无出处。

其余为资质（小巨人、参编标准）、结果数据（320%、47/95 分、前三位、4 分 35 秒、60 组词）与客户评价，需要提供证书、截图或授权，否则建议删除或改为定性描述。**新增的 13 篇文章与 10 个落地页没有引用任何待确认说法。**

## 6. 风险与注意

- **真实性**：`docs/fact-check.md` 里「待确认」的客户数据与截图，确认前不要再扩散到新页面；
- **NAP 一致性**：站点地址与工商年报写法不同，会影响百科/目录提交，沟通后统一；
- **不买榜单/不买链接**：中文 GEO 榜单多为投稿软文，与本方案的可核验路线冲突；
- **观察期**：新页面与文章发布后 90 天内不反复改标题，效果按月对比；
- **上线**：本轮所有改动仍在工作区未提交，push 到 main 会自动部署。新增了 11 篇文章与 10 个商业页面，建议按 `docs/release-notes-2026-11.md` 的「上线节奏建议」分 3 批上线；分批时把当批文章的 `publishedAt` 改成实际上线日，不要一次全量发布。

## 7. 文档索引

| 文件 | 内容 |
|---|---|
| `docs/seo-geo-master-plan-2026-11.md` | 主方案与滚动进度 |
| `docs/seo-geo-operations-handbook.md` | 周/月/季运营动作与汇报口径 |
| `docs/research-2026-11/keyword-map-2026-11.md` | 关键词地图与页面规划 |
| `docs/research-2026-11/ai-citation-landscape-2026-11.md` | AI 引用格局与 GEO 实践 |
| `docs/research-2026-11/rank-tracker.csv` | 排名跟踪表 |
| `docs/research-2026-11/monitor-questions-24.csv` | AI 固定题库 |
| `docs/outreach-2026-11/` | 站外执行包：提交清单、平台字段答案、press kit、素材、草稿、12 月排期、tracker |
| `docs/content-calendar-2026-12.md` | 内容日历 |
| `docs/release-notes-2026-11.md` | 逐项改动说明（可作为 PR 描述） |
| `docs/seo-performance-2026-11.md` | 性能基线 |
| `docs/seo-geo-verification-2026-11.md` | 上线前验证记录（命令 + 结果 + 复现方式） |
| `docs/seo-baseline-2026-11.md` | GSC 基线与诊断修正 |
