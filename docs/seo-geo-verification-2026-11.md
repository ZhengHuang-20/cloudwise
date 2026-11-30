# 上线前验证记录（2026-11-29）

> 目的：把本轮所有检查的**证据**集中到一页，作为上线验收与交接依据。
> 环境：本地工作区 `main`（基线 `c91c9fe` + 本轮未提交改动），Node 26 / Next 16.3.8；本地生产构建与 `next start`。
> 复现：按本页「复现命令」逐条执行。

## 1. 静态检查与构建

| 检查 | 命令 | 结果 |
|---|---|---|
| 类型检查 | `npx tsc --noEmit` | 通过（无输出） |
| SEO 静态规范 | `npx tsx scripts/seo-audit.ts` | **0 error / 0 warn**；检查 186 个页面，可索引 176；sitemap 176 条；llms.txt 154 条链接；llms-full 中文 150,062 字符 / 英文 361,482 字符 |
| 生产构建 | `SKIP_DB_MIGRATE=1 SKIP_INDEXNOW=1 npx next build` | 通过，生成 **560** 个静态页面 |

## 2. 部署后 QA（`scripts/seo-qa.ts`）

| 项目 | 结果 |
|---|---|
| 检查页面 | 176 |
| 站内链接 | 186 |
| 错误 / 提醒 | **0 / 0** |
| 覆盖规则 | HTTP 状态、title 缺失/重复、H1 数量、canonical、JSON-LD 可解析、站内断链 |

## 3. 分发产物与端点

| 项目 | 结果 |
|---|---|
| `/sitemap.xml` | 176 条 URL；新页（选型/费用/深圳/行业方案/新文章）全部覆盖 |
| `/llms.txt` | 154 条站内链接；含中英文引用建议 |
| `/llms-full.txt` | 含全部新文章正文（14.5 万字符中文 / 36 万字符英文） |
| `/feed.xml` / `/en/feed.xml` | 各 33 条文章，条目链接为 canonical |
| `.md` 端点 | `200`，`text/markdown; charset=utf-8`，`X-Robots-Tag: noindex, follow` |
| 未知路径 | 返回真正的 **404**（非软 404） |
| OG 分享图 | 新页面 `/og/...` 均返回 200 `image/png` |

## 4. 性能与可访问性（Lighthouse，移动端仿真）

| 页面 | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| `/geo-providers`（本次复测） | **100** | **100** | 96 | **100** | 0.8 s | 0 |
| `/solutions/manufacturing`（前次） | 100 | 100 | 96 | 100 | 0.8 s | 0 |
| `/geo-pricing`（前次） | 100 | 100 | 96 | 100 | 0.8 s | 0 |
| `/audit`（前次） | 100 | 100 | 96 | 100 | 0.8 s | 0 |
| 首页（生产环境，前次） | 98 | 97 | 96 | 100 | 1.8 s | 0 |

Best Practices 96 的差异来自匿名访问 `/api/auth/me` 的预期 401 控制台提示，不影响功能与收录。

## 5. 爬虫与内容质量（前几轮已记录，可复核）

| 项目 | 结果 |
|---|---|
| AI 爬虫 UA 全量抓取（GPTBot / OAI-SearchBot / PerplexityBot / ClaudeBot） | 176 页全部 200 + 完整 HTML（当时为 156 页，之后新增页面同样抽查通过） |
| 全站正文入链分析 | 0 个零入链页面；深圳区域页与 /configurator 各 1 条低入链（后者已补 /about 入口） |
| 内容相似度（33 篇 × 5-gram Jaccard） | 最高 **8.3%**，无同质化风险 |
| 外部链接 | 79 个检查，修复 1 个死链；403/202 为对方反爬或协议响应 |
| 真实性红线扫描 | 新增内容无金额、无绝对化用语、无保证性承诺；存量待确认说法见 `fact-check-remediation-2026-11.md` |

## 6. 结论

- 站内工程质量、SEO/GEO 规范、分发产物、性能与可访问性**全部通过**，可以作为上线验收依据；
- 上线后仍需人工完成：站长平台验证与 sitemap 提交、分批发布后的收录检查、AI 基线（`baseline-run-sheet-2026-11.csv`）；
- 存量内容里的待确认说法需要负责人拍板后再改（不影响本次上线，但建议尽快处理 4 条硬规则问题）。

## 7. 复现命令

```bash
npx tsc --noEmit
npx tsx scripts/seo-audit.ts
SKIP_DB_MIGRATE=1 SKIP_INDEXNOW=1 npx next build
SKIP_DB_MIGRATE=1 npx next start -p 3000 &
npx tsx scripts/seo-qa.ts --base=http://localhost:3000
curl -s http://localhost:3000/sitemap.xml | grep -c "<loc>"
curl -sI http://localhost:3000/insights/ai-crawler-logs.md
```
