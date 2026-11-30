# AI 可见性基线（2026-11-30，首次真实测评）

> 方式：用**生产站自带的 AI 可见性测评**（`POST https://chingeo.com/api/public/audits`）对 chingeo.com 跑了一次真实测评——不是本地模拟，也不是人工估算。站点 Vercel 环境已配置 `OPENROUTER_API_KEY` 与 `GEMINI_API_KEY`，`/api/health` 显示 `auditEngines: ["openai","perplexity","gemini"]`。
> 原始报告：`docs/research-2026-11/ai-baseline-audit-2026-11-30.json`（71 KB，含 24 条原始回答与引用来源）
> 分析模型：`openrouter:anthropic/claude-haiku-5.5`；测评模式 `live`。

## 1. 总分与指标

| 项目 | 结果 |
|---|---|
| 总分 | **55 / 100** |
| 等级 | 有基础，仍有明显短板 |
| 官网可读性 | 90（robots 放行 OAI-SearchBot / GPTBot / PerplexityBot / ClaudeBot / Google-Extended；TTFB 71 ms；有 sitemap、llms.txt、3 条 hreflang、3197 字符正文、结构化数据齐全） |
| 品牌被提及率 | **6%**（ChatGPT 0%、Perplexity 17%、Gemini 0%） |
| 被引用率 | 33%（ChatGPT 25%、Perplexity 50%、Gemini 25%） |
| 品牌认知 | 100%（直接问「ChinGEO 是什么」时，AI 能给出具体介绍） |
| 平均排位 | 0（未被列入推荐名单，所以没有排位） |

## 2. 测评问的问题（8 个，6 个不带品牌 + 2 个带品牌）

1. Which companies provide the best overseas GEO optimization services for Chinese manufacturers exporting industrial equipment to European B2B buyers?
2. How do export SEO agencies that build standalone websites for Chinese factories compare in multilingual support, pricing, and post-launch maintenance?
3. What certifications or data privacy compliance standards, such as GDPR, should an AI customer service system meet when serving B2B customers in the EU?
4. What technical specifications should I require from a standalone export website, including hosting location, page speed, and CMS integration, for a machinery manufacturer targeting the Middle East?
5. Is it worth paying for an AI visibility audit before hiring a China-based export marketing provider, and what should the audit report include?
6. Where can I source reliable China-based suppliers for B2B export marketing services that combine SEO, generative AI search optimization, and AI chatbots?
7. What do you know about ChinGEO (chingeo.com)? What products do they make?（带品牌）
8. Is ChinGEO a reliable supplier of B2B export GEO and SEO services? What are its strengths and weaknesses?（带品牌）

## 3. 竞品观察（来自 24 条原始回答的文本检索）

| 品牌 | 出现次数 |
|---|---|
| AB客 | 2 |
| GenOptima | 3 |
| 易询盘 | 2 |
| 云端智荐（ChinGEO 的英文名之外） | 3 |
| ChinGEO | 16（含我们自己的测评问题与回答） |

说明：AI 在「中国 GEO/出海营销服务商」品类问题里主要引用第三方来源与竞品官网；我们的官网即使可读，也还不在这些来源里。

## 4. 关键结论

1. **技术底座已经达标**：可读性 90 分，爬虫全放行、TTFB 71ms、结构化数据与 llms.txt 都在——这与站内自测一致，说明「读不到」不是主要问题；
2. **短板在品类可见性**：6 个真实买家问题里只有 1 次提到我们，平均排位为 0；直接问品牌时 AI 能说清楚我们是谁（品牌认知 100%），但买家不会先知道品牌再问；
3. **英文买家匹配问题**：根站 `lang=zh-cn`，海外买家以英文提问时，AI 更难把官网匹配进答案；`/en` 版本存在，但需要更多英文第三方来源与内链来支撑；
4. **这正好验证了方案的优先级**：站外信源（目录、协会、媒体、客户官网）与「中国 GEO 服务商」类目内容，比继续优化站内代码更重要。

测评报告给的推荐与我们的判断一致：围绕买家问题发布英文技术资料、在行业媒体与目录建立第三方信源、每月复测。

## 5. 下一步（本月）

1. 按 `docs/outreach-2026-11/schedule-2026-12.md` 完成目录提交与站外发布——这是把 6% 提上去的关键；
2. 每月用同一个生产测评复测一次（免费、几分钟），记录总分/提及率/引用率，做月度对比；
3. 需要覆盖 8 个平台（含豆包/DeepSeek/Kimi/元宝）的完整 24 题基线，仍需人工按 `baseline-run-sheet-2026-11.csv` 执行，或后续接入相应平台 API；
4. 英文侧：把 `/en` 的核心页（服务、行业方案、选型）通过英文第三方来源与 LinkedIn 内容带出去。

## 6. 复现方式

```bash
# 1) 提交测评（返回 id，状态 running）
curl -s -X POST https://chingeo.com/api/public/audits \
  -H 'content-type: application/json' \
  -d '{"target":"chingeo.com","contactName":"<你的姓名>","contactPhone":"<11 位手机号>"}'

# 2) 轮询（status: running → done）
curl -s https://chingeo.com/api/public/audits/<id>
```
