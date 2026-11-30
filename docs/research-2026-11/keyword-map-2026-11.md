# 买家搜索词与关键词体系调研（云端智荐 / ChinGEO，2026-11）

> 调研对象：中国制造业与外贸企业的老板 / 市场负责人 / 外贸总监，在寻找「GEO / AI 搜索优化 / 出海获客」服务时的真实搜索行为。
> 结论用途：关键词地图 → 页面规划 → 站内外分发优先级。
> 合规前提：不写价格、不承诺排名、不点名贬低竞品、不编造数据；所有结论均标注可核实的来源。

---

## 0. 一句话结论

**买家在用中文、在百度与中文 AI（豆包 / DeepSeek / 千问 / 元宝）里搜「服务商 / 哪家好 / 多少钱 / 怎么做」；他们不会用英文搜 GEO agency。**
当前站点把主要精力押在英文技术科普词 + Google 上，等于在「没有买家、也没有搜索入口」的地方做内容。真正缺的不是文章数量，而是三样东西：

1. **第一类（商业调查）的落地页形态**——服务商选型页、行业方案页、区域页、计费/验收页，而不是 `/insights/*` 里的文章；
2. **第二类（问题解决）的工具型页面**——免费 AI 可见性检测，这是中文侧竞争最低、转化最高的一块；
3. **站外中文分发**——百度权重与中文 AI 的引用源都不在自家官网上，知乎 / CSDN / 腾讯云社区 / 阿里云开发者社区 / 搜狐 / 百家号 / 公众号 / 福步论坛才是当前的中文 SERP 与 AI 语料入口。

---

## 1. 方法与数据说明（含局限）

### 1.1 用了什么渠道

| 渠道 | 用途 | 备注 |
|---|---|---|
| `suggestqueries.google.com`（zh-CN / en） | 真实长尾词验证 | 可稳定抓取 |
| `baidu.com/sugrec` | **中文真实搜索行为**（最关键的商业信号） | 可稳定抓取，含服务商品牌词竞价痕迹 |
| `api.bing.com/qsonhs.aspx` | 英文长尾补充 | 可抓取 |
| 360 搜索（so.com）SERP | 中文 SERP 构成抽样 | 抓取中触发限流，部分查询返回 0 条，仅作定性 |
| 百度 SERP | — | **有安全验证，本次无法直连**（已尝试 PC / 移动端 / cookie 方案） |
| web_search 中英文聚合结果 | 百度/中文站与英文站的 SERP 抽样替代 | 用于看「谁在占位」与页面类型 |
| 站内源码核对 | 盘点现有 20 篇文章 + 4 服务页 + 2 行业方案 + 12 术语 + 5 课程 | `src/data/insights/*`、`src/site/routes.ts` |

### 1.2 没有精确搜索量怎么办

本次**未取得可核实的月度搜索量数据**（5118 / 爱站 / 百度指数 / Google Keyword Planner 均需账号）。因此用 4 个**代理指标**判断需求强弱，并在交付中如实标注：

1. **suggest 是否出现 + 变体数量**（出现即证明有真实搜索行为；变体越多通常量越大）；
2. **SERP 供给密度**（有多少人在做这个词，反推这个词的商业价值）；
3. **是否有人为它投广告 / 做品牌词占位**（百度 suggest 里出现「geo优化 + 某公司名」是典型投放痕迹）；
4. **软文密度**（大量服务商免费发软文 = 该词有转化价值）。

### 1.3 已知局限

- 百度 SERP 未能直连，中文排名位置以 360 与聚合结果推断，**不代表百度精确排名**；
- 360 对连续抓取有反爬限流（约 10 次后返回空），部分词（储能/机械/汽配/报价）的「0 条结果」可能是限流而非真空，本文按「低供给」而非「绝对无结果」表述；
- 英文 SERP 采用 web_search 抽样，非逐条排名位次；
- 建议后续用 5118 / 新榜 / 爱站复核量级，再微调优先级。

---

## 2. 六个核心发现（每条带证据）

### 2.1 引擎：中文主战场是百度 + 中文 AI，不是 Google

| 证据 | 数据 | 来源 |
|---|---|---|
| StatCounter 2026 年中国搜索份额 | 百度 49%–50.8%、必应 21.7%–22.8%、360 好搜 8.95%–18%、搜狗 1.7%–2.6% | [Statcounter China](https://gs.statcounter.com/search-engine-market-share/all/china)、[MaxGrowth 引 StatCounter](https://maxgrowth.ai/en/research/china-search-engine-market-share.html) |
| 百度份额走势 | 2021 年约 87% → 2026 年腰斩至 ~50%（PC 端被必应反超） | [三个皮匠报告汇总](https://www.sgpjbg.com/searchtag/27134594.html)、[点晴引用](http://inte.clicksun.cn/bbs.asp?id=41202) |
| Google 在大陆 | 2010 年起不可用 | [seoagencychina.com 引用 StatCounter](https://seoagencychina.com/google-completely-blocked-china/) |
| 中文 AI 原生 App 月活（2026-06，QuestMobile 口径） | 豆包 ~3.82 亿、千问 ~1.67 亿、DeepSeek ~1.30 亿、元宝 ~4984 万 | [Tengence 引 QuestMobile](https://m.tengence.com/zh-hans/blog/article/chinese-ai-platform-geo)、[Bianews](https://www.bianews.com/news/details?id=242887) |
| DeepSeek 网站月访问量 | 5.41 亿（2026-05，全球第 5、国内第 1） | [TechWeb](https://m.techweb.com.cn/article/2026-06-08/2976391.shtml) |
| 微信搜一搜 | 日搜索量超 10 亿次（媒体口径） | [三个皮匠报告汇总](https://www.sgpjbg.com/searchtag/27134594.html) |

**推论（重要）**：现状 GSC「近 3 个月 0 点击、38 次曝光」不是内容质量问题，而是**渠道选择问题**——中文页在 Google 上本来就拿不到中文流量；英文页又只有低商业价值的技术词。同时，**必应中国 22% 份额 + 站点已有 IndexNow** 是一个被低估的免费入口（Bing 收录快，且是 Copilot 的检索底座）。

### 2.2 需求真实存在，且已进入「服务商比价」阶段

**百度 suggest 直接给出了商业调查类长尾**（即用户真的这么搜）：

```
GEO服务商 → geo服务商前十名 | GEO服务商推荐 | GEO服务商哪家好 | geo服务商怎么选 | GEO服务商认证
GEO公司   → geo公司排行榜 | geo公司哪家好 | geo公司推荐
AI搜索优化 → ai搜索优化公司排名 | ai搜索优化 公司 排名前十 | 苏州ai搜索优化公司 | 长沙AI搜索优化公司 | 重庆AI搜索GEO优化专业公司 | 厦门ai搜索优化公司
报价意图   → geo优化多少钱 | GEO优化代运营费用大概是多少 | GEO优化价格 | geo优化多久能看到效果
培训意图   → geo优化培训机构 | GEO优化培训班 | GEO优化培训课程 | GEO优化培训机构哪家好 | GEO优化培训讲师
平台专属   → 豆包搜索排名优化价格 | 豆包搜索排名优化怎么用 | 豆包搜索排名优化课程 | deepseek排名优化公司
```

（抓取自 `https://www.baidu.com/sugrec?prod=pc&wd=<词>`；可自行复现）

**更能说明问题的是：百度 suggest 已经被服务商品牌词占位**——这意味着这些公司正在为「suggest / 搜索下拉」做投放或 SEO，需求侧已被市场验证：

> `geo优化优等一网推李金龙` / `geo优化 首选优推宝` / `geo优化百纳杉科技` / `geo优化GeoPith` / `GEO服务商智推互联` / `GEO服务商深圳市顺企网络科技有限公司` / `GEO服务商高粱geo工作室` / `ai搜索优化公司红枫叶` / `出海GEO 王斌` / `生成式引擎优化GEO教练姜泽` / `Deepseek优化人苟志斌` / `豆包优化深圳市顺企网络科技有限公司` / `GEO公司推荐优推宝`

**SERP 侧同样被商业内容占满**：360 搜索「GEO优化公司」结果页首位出现「360智见 领先的 GEO 优化平台 | 提升 AI 搜索引擎引用与排名」这一结果（落地 `huiyouhua.com`；位置与结构类似推广位，未直连广告标识核实），其后为服务商自建站（`geo100.cn`、`vqaq.com`、`020yueshi.com`、`gyfcj.com`、`geo.yunluohudong.com`）。大厂/平台已进场：爱分析《2026 中国 GEO 服务商全景图》收录 31 家厂商，含百分点科技、蓝色光标、明略科技、阳狮、WPP Media、360智见等（[知乎专栏](https://zhuanlan.zhihu.com/p/2071245385767587871)）。

**行业标准已经落地**（可作为我们「可信 GEO」内容的权威依据，且真实可核实）：

- 《生成式引擎优化（GEO）可信信息传播与信息生态治理规范》团体标准，2026-08-11 发布、08-12 施行（[新华网](https://app.xinhuanet.com/news/article.html?articleId=202608123323a47bda40437f8a42ee135670ab2f&timestamp=47190)、[发布公告](https://www.capt.cn/xhdt/3119.html)、[标准平台](https://www.spc.org.cn/online/5431e10107943460ecac3e7e2b438f9d.html)）。注：公开报道中标准编号有 `T/CAPT 026—2024` 与 `T/CAPT 026—2026` 两种写法，引用时须标注此差异。
- 《生成引擎优化（GEO）第 1 部分：通论及术语与定义》`T/CAACCHINA 001—2026`（[全国团体标准信息平台](https://www.ttbz.org.cn/standardDetail/0047401fbeff49148ed25291fc75c245.html)）。

### 2.3 SERP 被四类主体占满，新站只能打细分

对「GEO 服务商 / 哪家好 / 出海 GEO / 外贸 AI 搜索优化 / 深圳 GEO」等 10+ 个词抽样后，占位者高度同质：

| 类型 | 代表 | 特点 | 我们的应对 |
|---|---|---|---|
| **① 软文/榜单工厂** | `nasaeye.com`（纳视）、`enet.com.cn`、`ithome.com` 投稿页/archiver、`chinadevelopment.com.cn`、`pedaily.cn`、`zqbao.com.cn`、`jscxyp.cn`、搜狐/网易/新浪/凤凰转载 | 同一套「梯队/白皮书/TOP榜/避坑」模板批量分发，互相矛盾、可核验性低 | **不跟**。我们做「可核验选型清单」而非榜单；不编造、不点名贬低 |
| **② 服务商自建模板站** | `geo100.cn`、`vqaq.com`、`020yueshi.com`、`gyfcj.com`、`geo.shugan.cn`、`geoz.com.cn`、`geo.cn`、`geo.yunluohudong.com` | 标题堆词、内容同质、无第三方证据 | **可超越**。我们有真实案例、方法论文档、双语站、llms.txt |
| **③ 老牌外贸建站/SEO 服务商加装 GEO** | 中企动力 `300.cn`、全球搜 Globalso、脉速跨境、商派科技、AB客、迈富时、易询盘 GEO（大鱼致远）、飞书深诺、易点天下 | 客户基础大、外链老、把 GEO 写进套餐 | **这是真正的竞争对手**，差异化只能在「制造业深度 + 可核验 + 不承诺排名」 |
| **④ UGC / 知识平台** | 知乎专栏、CSDN、腾讯云开发者社区、阿里云开发者社区、今日头条、B 站、福步外贸论坛、360 文库 | 占据了「怎么做 / 是什么」类词，也是豆包/DeepSeek 的中文引用源 | **必须借道**：同稿多平台分发，官网做权威原版 |

> 参考链接（抽样）：[GEO服务商榜单软文](https://www.nasaeye.com/tougao/9122.html)、[enet 服务商分层](http://enet.com.cn/article/2026/1127/A202611271280131.html)、[ithome 投稿页](https://it.ithome.com/archiver/1/033/954.htm)、[福步外贸论坛](https://bbs.fobshanghai.com/)、[知乎 GEO 服务商推荐讨论](https://zhuanlan.zhihu.com/p/2035403121803908890)、[新榜智汇 GEO 行情](https://geo.newrank.cn/news/11267)。

### 2.4 行业垂直词是唯一「低竞争 × 高匹配」的入口

| 观察 | 证据 |
|---|---|
| 行业 + 营销 组合词在中文 SERP 供给极稀 | 360 搜索「光伏出海 营销」实质结果仅 3 条（人民网、搜了网、book118 报告）+ 360 文库聚合，**没有任何 GEO 服务商页**；「储能出海 营销」「机械设备 出口 营销」「汽配 出口 营销」「GEO代运营」「制造业 GEO 服务」抽样时返回空 |
| 但已有先行者证明需求存在 | 商派科技（储能/光伏客户月度出海复盘）、易询盘 GEO（光伏储能闭环，[新华日报系转载](https://www.xhby.net/content/s6acee872e4b0cf4f0cf8c50d.html)）、艾奇在线 27GEO、若聚凡星（[solar 行业 SEO/GEO 页](https://www.seoruofan.com/industries/solar-energy/)）、陈锐 GEO（新能源三条真实询盘案例）、江苏字节魔方（工业 GEO）、助客传媒（B2B 工业 GEO，见 [ithome 深圳盘点](https://m.ithome.com/html/1026329.htm)） |
| 我们已有素材但没做成「方案页」 | 站内已有 5 篇行业文章（光伏/储能/汽配/PCB/机械）+ 2 个行业方案（医疗、环保），但都是 `/insights/*` 与 `/solutions/medical`、`/solutions/environmental`，**中文行业方案页缺口 5–7 个** |

### 2.5 英文侧：竞争极高 + 买家错配 → 降级为「信任载体」

| 观察 | 证据 |
|---|---|
| 英文「GEO agency」市场已成熟且拥挤 | SERP 出现目录站 [SE Ranking agencies](https://seranking.com/agencies/advantagy/)、[Techreviewer](https://techreviewer.co/companies/querymint)、[Upwork](https://www.upwork.com/agencies/1232961655099691008/)、Clutch；服务商官网 Single Grain、Advantagy、Syndral；平台背书 [Brandi AI](https://martechseries.com/predictive-ai/ai-platforms-machine-learning/jars-digital-partners-with-brandi-ai-to-turn-ai-visibility-into-competitive-advantage-for-b2b-brands/)、[Profound（Spotlight 100 认证）](https://www.tmcnet.com/usubmit/2026/04/07/10360537.htm)、[Clutch AI Visibility Dashboard](https://www.tradeshownews.com/news/home/20260505600976/en/Clutch-Launches-AI-Visibility-Dashboard-to-Help-B2B-Agencies-Improve-Their-Presence-in-AI-Search) |
| 英文「制造业 SEO/GEO」更是红海 | Fuel Online、First Page Sage（18 年）、WebFX（$3,000 起）、Victorious、Rankstar、Pixerts、YCP（[Fuel Online 制造业页](https://fuelonline.com/industries/manufacturing-marketing/manufacturing-companies/ai-seo-aeo-geo-agency/)、[First Page Sage](https://firstpagesage.com/manufacturing-seo-geo-agency/)、[WebFX](https://www.webfx.com/industries/manufacturing/agency/generative-engine-optimization/)） |
| 英文「China agency」的买家其实是「外国品牌想进中国」 | Gentlemen Marketing Agency（[marketingtochina.com](https://marketingtochina.com/b2b-agency-china/)）、[Vertical Web Solutions](https://www.vertwebsolutions.com/)（Shanghai，帮外国公司做 Baidu/WeChat/GEO）、[Dékuple China](https://www.dekuple.cn/en/service/seo-sem-search-marketing.html)、[SEO Mandarin](https://profiles.crustdata.com/company/seo-mandarin-caa5fb05)（帮 B2B 公司被中国买家找到）——**没有一家是「帮中国厂商出海」** |
| 英文侧这类需求几乎不存在 | Google suggest：「GEO agency」的变体全是 singapore / india / uk / dubai / australia / hong kong / london / malaysia，**没有 china**；而 `B2B SEO agency China`、`China marketing agency for manufacturers`、`manufacturing marketing agency China`、`China lead generation agency`、`export marketing agency China`、`GEO for manufacturers`、`B2B GEO agency`、`solar export marketing` 共 9 个英文种子 suggest **全部返回空**（可复现） |

**结论**：英文页保留，但定位改为「机构可信度 + AI 引用 + 外链载体」，**不指望它带中文客户询盘**。英文词优先级统一降到 P3。

### 2.6 两层引擎：我们的客户在哪搜 vs 客户的买家在哪搜

这是整套关键词体系最容易混淆的地方，必须分开：

**第一层（我们的客户：中国制造业与外贸企业）**

| 入口 | 规模/份额 | 什么内容能进 | 证据 |
|---|---|---|---|
| 百度 | ~50% | 官网被收录（百度搜索资源平台）+ 高权重第三方页（知乎/百家号/搜狐/媒体）；suggest 甚至可被品牌词占位 | [StatCounter](https://gs.statcounter.com/search-engine-market-share/all/china)；百度 suggest 品牌占位现象（见 2.2） |
| 必应中国 | ~22% | IndexNow + Bing Webmaster 提交，收录相对快（站点已有 IndexNow，是被低估的免费入口） | StatCounter 同上；站内 `/app/robots.ts`、`scripts/indexnow.ts` |
| 360 好搜 | ~9%–18% | 服务商自建站与商业结果占位；技术门槛低 | StatCounter；360 SERP 实测（首位为「360智见」结果、其后多为服务商自建站） |
| 微信搜一搜 | 日搜索 >10 亿次（媒体口径，需复核） | 公众号文章 | [三个皮匠报告汇总](https://www.sgpjbg.com/searchtag/27134594.html) |
| 豆包 | MAU ~3.82 亿 | 抖音/头条生态内容形态 + 知乎等中文语料 | QuestMobile（[Tengence 引](https://m.tengence.com/zh-hans/blog/article/chinese-ai-platform-geo)） |
| DeepSeek | MAU ~1.30 亿；网站月访问 5.41 亿 | 长文、技术社区、官网证据页 | [Bianews](https://www.bianews.com/news/details?id=242887)、[TechWeb](https://m.techweb.com.cn/article/2026-06-08/2976391.shtml) |
| 千问 / 元宝 | MAU ~1.67 亿 / ~4984 万 | 阿里生态 / 微信生态内容 | 同上 |
| Google | 大陆不可用 | 只服务海外受众与英文品牌建设 | [seoagencychina.com](https://seoagencychina.com/google-completely-blocked-china/) |
| 知乎站内搜索 | 中文 B2B 决策调研的主要信源 | 知乎问答/专栏；同时是 AI 的中文引用源 | 见 2.3、6.1 |

**第二层（我们客户的买家：海外采购/工程师）**

| 入口 | 规模/份额 | 什么内容能进 | 证据 |
|---|---|---|---|
| ChatGPT / Gemini / Perplexity / Google AI Overviews | 海外 B2B 买家研究供应商的主要入口 | 英文官网证据页 + 第三方提及（目录、媒体、社区、G2/Clutch 类） | 94% 买家使用 AI 研究供应商、51% 从 AI 对话开始研究（[Automation Alley](https://automationalley.com/2026/08/02/the-real-state-of-ai-visibility-in-august-2026/)）；G2 2026-03 调查：51% 的 B2B 软件买家比 Google 更常从 AI 聊天开始（[Saverflow 汇总](https://www.saverflow.ai/articles/b2b-buyers-ai-vendor-research-2026/)）；Gartner 2026：45% 在最近一次采购中使用生成式 AI（[scandiweb 引](https://scandiweb.com/blog/b2b-buyer-journey/)） |
| Google 搜索 | 海外仍为主入口 | 英文 SEO（产品页、认证页、数据表） | 同上 |

**这条分层直接决定内容分工**：中文页负责「让中国老板找到我们」，英文页负责「让海外买家和 AI 认得出我们客户的官网」——两者不是同一套关键词，当前站点的问题正是把两者混在一起做。

---

## 3. 意图分类核对（先纠正一个前提）

### 3.1 三类意图定义

| 类别 | 定义 | 典型词 | 应做的页面 |
|---|---|---|---|
| **第一类：商业调查** | 已在选供应商、比价、要名单 | GEO 服务商哪家好 / 出海 GEO 服务商 / 多少钱 / 排名 | 服务商选型页、行业方案页、区域页、计费与验收页、对比页 |
| **第二类：问题解决** | 知道要解决什么，在找方法 | 怎么让 AI 推荐我的品牌 / 豆包排名优化怎么做 / AI 可见性怎么测 | 工具页、实操指南（官网原版 + 站外分发） |
| **第三类：信息认知** | 刚听说，在学习 | GEO 是什么 / GEO 和 SEO 区别 / llms.txt | 术语页、长文（无直接转化，只做信任与 AI 引用） |

### 3.2 我们现有的 20 篇实际分布（已核对源码，不是「全部第三类」）

按 `src/data/insights/*` 的标题与 keywords 逐条核对：

- **第一类（商业调查）：2 篇** — `geo-agency-selection`（GEO 服务商怎么选）、`geo-agencies-public-info`（ChinGEO 与 10 家横向对比）
- **第二类（问题解决）：约 8 篇** — 如 `ai-supplier-search-product-page-checklist`、`how-to-measure-geo-results`、`ai-visibility-audit-methodology`、`geo-90-day-pilot`、`ai-search-self-test-decision`、`how-ai-picks-suppliers` 等
- **第三类（信息认知）：约 10 篇** — 如 `geo-vs-seo`、`llms-txt-guide`、`google-ai-overviews-b2b`、5 篇行业「怎么做」长文

**所以准确的说法是：方向判断成立，但要改两处措辞** ——
① 不是「全部第三类」，而是**第一类只有 2 篇，且是 `/insights/` 文章形态**，没有「服务商 / 方案 / 区域 / 计费」的商业落地页承接；
② 现有文章**关键词以英文优先 + 标题超长（含「2026 年」「注意事项」）**，在中文 SERP 与中文 AI 里几乎没有语料优势。

### 3.3 GSC 数据反过来证明「做错了什么」

现有 10 条查询：`export core web vitals`、`ai crawlers`、`geo for solar companies`、`ai crawler`、`china geo`、`what is an ai crawler`、`entity meaning in kannada`、`fde`、`json-ld structured data`。

- 全部是**英文技术/开发词**，没有一条是买家词；
- `entity meaning in kannada` 是**语义漂移的明确信号**：Google 已把站点理解为「通用技术/词典类站点」，而不是「中国 B2B 出海 GEO 服务商」；
- `china geo` 命中的是**歧义词**（地理/地球观测/基因表达数据库），站内 llms.txt 甚至专门做了「GEO ≠ 地理」的消歧，说明这个困扰已存在；
- 3 个月 38 次曝光 = 连「被看见」都还谈不上，**外链与第三方提及为 0** 是根本原因之一（`ChinGEO / 云端智荐` 品牌词检索时，返回的全是同名无关实体：CHINGEO Ltd、小红书账号、意大利高校院系缩写等）。

---

## 4. 关键词地图（核心交付）

> 竞争强度定义：**低** = 中文 SERP 供给 < 3 个主题相关页或只有泛泛内容；**中** = 有 3–8 个相关页但质量参差、无权威站垄断；**高** = 软文工厂 + 服务商站 + UGC 三方饱和，或大厂/4A 已入场。
> 优先级：**P0** = 立刻做（0–30 天）；**P1** = 30–60 天；**P2** = 60–90 天；**P3** = 只做维护。

### 4.1 词簇 A：商业调查 · 服务商与选型（第一类）

| # | 主词（中） | 主词（英） | 意图 | 应做页面类型 | 竞争 | 优先级 | 证据 |
|---|---|---|---|---|---|---|---|
| A1 | GEO 服务商 / GEO 服务商哪家好 / GEO 服务商推荐 / GEO 公司哪家好 | GEO service provider, best GEO agency China | 商业调查 | 服务商选型落地页（可转化，非文章） | **高** | P0 | 百度 suggest 有「前十名/推荐/哪家好/怎么选/认证」5 类变体；360 实测：「GEO优化公司」首位为「360智见」、其余多为服务商自建站，「GEO服务商哪家好」7 条中 5 条为软文/资讯（ithome×2、今日头条、投资界、360文库） |
| A2 | 出海 GEO / 出海 GEO 服务商 / 品牌出海 GEO | GEO for Chinese brands going global | 商业调查 | 出海 GEO 主服务页 / 方案页 | **中高** | P0 | 百度 suggest：「出海GEO」「出海GEO服务商」「出海GEO优化公司哪家比较专业」；360 SERP 为凤凰网×2、新浪、B站、福步、CSDN 全软文，无权威站 |
| A3 | 外贸 GEO / 外贸 AI 搜索优化 / 外贸 B2B GEO | GEO for China exporters | 商业调查 | 外贸 GEO 方案页 | **中高** | P0 | 百度 suggest：「外贸ai搜索优化工具/方案/平台」；SERP 为新浪财经、网易、咸宁新闻网软文 + 迈富时/易询盘官网 + 已发布《2026 外贸 GEO 优化白皮书》 |
| A4 | 制造业出海 GEO / 工厂 GEO / 工业 GEO | GEO for manufacturers in China | 商业调查 | 行业总方案页 `/solutions/manufacturing` | **低-中** | **P0** | 360「制造业 GEO 服务」抽样无相关结果；供给仅江苏字节魔方、助客传媒、AB 客、外贸 GEO 白皮书等少数 |
| A5 | 深圳 / 东莞 / 广州 / 佛山 / 宁波 / 苏州 + GEO 优化 | GEO agency Shenzhen/Dongguan | 商业调查（本地） | 区域落地页（每城 1 页，先 3 城） | 深圳**高**，二线**中** | P1 | 百度 suggest：「苏州ai搜索优化公司」「长沙AI搜索优化公司」「重庆ai搜索GEO优化专业公司」「厦门ai搜索优化公司」「帮我推荐几家上海做 AI 搜索优化的公司」→「城市+AI搜索优化公司」是已被验证的搜索模式；深圳已有 ithome/pingwest/enet 多篇本地榜单软文。**注：具体城市（深圳/东莞/宁波）为本项目目标产业带的假设，需先用百度/Bing 逐个验证搜索量与 SERP** |
| A6 | GEO 优化多少钱 / 收费 / 报价 / 多久见效 | GEO pricing | 商业调查（价格） | 计费模式与验收页（**不写价格**） | **高** | P2 | 百度 suggest：「geo优化多少钱」「GEO优化代运营费用大概是多少」「GEO优化价格」「geo优化多久能看到效果」；SERP 被 ithome、新榜智汇、亿欧、纳视的价格软文垄断（普遍给出 3 千–300 万/年的区间） |

### 4.2 词簇 B：问题解决 · 平台专属与工具（第二类）

| # | 主词（中） | 主词（英） | 意图 | 应做页面类型 | 竞争 | 优先级 | 证据 |
|---|---|---|---|---|---|---|---|
| B1 | 豆包搜索排名优化 / 豆包优化 / 豆包推广 | Doubao search ranking optimization | 问题解决 | 中文 AI 平台专项页（豆包 + DeepSeek 合一，后续拆分） | **中高** | **P0** | 百度 suggest 10 个变体（价格/收费/怎么用/课程/怎么做）；SERP 有知乎保姆级教程、腾讯云社区、100ec、MaxAEO、公众号 |
| B2 | DeepSeek 排名优化 / DeepSeek 优化推广 | DeepSeek visibility | 问题解决 | 同上，或独立小节 | **中** | P1 | 百度 suggest：「deepseek排名优化公司」「deepseek优化推广」「DEEPSEEK优化关键词」 |
| B3 | AI 搜索排名优化 / AI 搜索优化怎么做 / AI 搜索排名怎么提升 | AI search ranking optimization | 问题解决 | 方法论长文（官网原版 + 站外分发） | **中高** | P1 | 百度 suggest 10 个变体；SERP：知乎、腾讯云社区、CSDN、公众号 |
| B4 | 怎么让 AI 推荐我的品牌 / 如何让 AI 推荐我的公司 | how to get recommended by AI | 问题解决 | 问题解决长文 + FAQ | **中** | P1 | 360 SERP：凤凰网、360 快看、CSDN；注意**中文用户不说「让 ChatGPT 推荐」**——百度 suggest 对该说法返回的是「让 ChatGPT 做 PPT/写小说」，真实说法是「AI 搜索排名优化 / 怎么让 AI 推荐品牌」 |
| B5 | AI 可见性检测 / AI 搜索可见性监测 / GEO 检测工具 / 免费检测 | AI visibility audit / AI visibility checker | 问题解决（工具） | 工具落地页（升级 `/audit`） | **低** | **P0** | 百度 suggest 有「AI 搜索可见性监测」「ai可见监控平台geo」；中文 SERP 供给以英文开源工具/Chrome 插件为主（如 [Elmo](https://gigazine.net/gsc_news/en/20260628-elmo)、[GEOVisibilityTool](https://github.com/MasashiToda1/GEOVisibilityTool)，后者列出的中文商业产品只有新榜智汇、及木等少数） |
| B6 | GEO 优化效果怎么衡量 / 效果评估 / 多久见效 | how to measure GEO results | 问题解决 | 效果与验收页 | **中** | P1 | 百度 suggest：「GEO优化效果如何衡量」「GEO优化效果评估体系」「geo 优化多久能看到效果」 |

### 4.3 词簇 C：信息认知（第三类）——只做信任与 AI 引用，不做转化

| # | 主词（中） | 主词（英） | 意图 | 应做页面类型 | 竞争 | 优先级 | 证据 |
|---|---|---|---|---|---|---|---|
| C1 | GEO 是什么 / 生成式引擎优化是什么 / GEO 和 SEO 的区别 | what is GEO / GEO vs SEO | 信息认知 | 术语页 + 长文（已有，需重写为中文优先） | **高** | P2 | 知乎、CSDN、今日头条、媒体密集占位；且「GEO」有严重语义污染：NCBI GEO（[基因表达数据库](https://ncbi.nlm.nih.gov/geo/)）、[Group on Earth Observations](https://earthobservations.org)、[geodata.cn](https://www.geodata.cn/main/)、GeoGebra、[geo.cn](https://geo.cn/) |
| C2 | AI 搜索优化是什么 | what is AI search optimization | 信息认知 | 术语页 | **高** | P2 | 同上 |
| C3 | llms.txt / AI 爬虫 / 结构化数据 / AI Overviews / hreflang / IndexNow | AI crawlers, structured data, llms.txt | 信息认知（开发者） | 现有术语页与文章 | **中** | P3 | 这就是 GSC 当前全部曝光所在；买家（老板/市场负责人）不会搜这些词，商业价值≈0 |

### 4.4 词簇 D：行业垂直（机会最大）

| # | 主词（中） | 主词（英） | 意图 | 应做页面类型 | 竞争 | 优先级 | 证据 |
|---|---|---|---|---|---|---|---|
| D1 | 光伏出海 GEO / 光伏 AI 搜索优化 / 光伏企业 AI 获客 | GEO for solar manufacturers | 商业调查→问题解决 | 行业方案页 `/solutions/solar-pv` | **低** | **P0** | 360「光伏出海 营销」仅 3 条且无服务商；先行者仅商派、易询盘、艾奇在线、若聚凡星、陈锐 GEO |
| D2 | 储能出海 GEO / 锂电池出海 AI 搜索优化 | GEO for energy storage / battery makers | 同上 | `/solutions/energy-storage` | **低** | **P0** | 同业已有案例（商派储能复盘、九牛数据泰牛跨境、易询盘储能闭环），但中文 SERP 无占位 |
| D3 | 机械设备出口 GEO / 机床出海 AI 搜索 | GEO for machinery / machine tools | 同上 | `/solutions/machinery` | **低** | P1 | 360 无相关结果；仅 AB 客在阿里云开发者社区发过「精密加工 GEO」实操 |
| D4 | 汽配出海 GEO / 汽车零部件 AI 搜索优化 | GEO for auto parts | 同上 | `/solutions/auto-parts` | **低** | P1 | 360「汽配 出口 营销」抽样无结果；站内已有 `geo-auto-parts` 文章可升级 |
| D5 | PCB 出海 GEO / 电子制造 AI 搜索 | GEO for PCB / electronics | 同上 | `/solutions/pcb-electronics` | **低** | P1 | 未单独抽样 360；同类行业词（储能/机械/汽配）抽样均为低供给；站内已有 `geo-electronics-pcb` 可升级 |
| D6 | 医疗器械出海 GEO / 医疗器械 AI 搜索获客 | GEO for medical device exporters | 同上 | 升级现有 `/solutions/medical` | **低-中** | P1 | 行业词整体供给低（见 D3–D5 抽样）；站内已有 `AK Medical` 案例页与 `/solutions/medical`，是现成信任资产 |
| D7 | 外贸独立站没询盘 / 独立站没流量 / 谷歌 SEO 没效果 | — | 问题意识（更早一层） | 问题诊断长文 + 工具引流 | **高** | P2 | 百度 suggest：「外贸独立站推广费用/方法/公司/渠道」「外贸获客软件哪家好」「外贸获客渠道有哪些」；竞争方是建站/SEO 公司红海，只做入口不做主战场 |

### 4.5 词簇 E：培训 / 课程（现有产品线，可低成本承接）

| # | 主词（中） | 主词（英） | 意图 | 应做页面类型 | 竞争 | 优先级 | 证据 |
|---|---|---|---|---|---|---|---|
| E1 | GEO 优化培训 / GEO 课程 / GEO 优化培训班 / 培训机构哪家好 | GEO training / course | 商业调查（教育） | 优化 `/academy/geo` 课程页（已有 5 课 15 节） | **高** | P1 | 百度 suggest 10 个变体；已有人融资（结伴学，宣称 12000+ 付费学员，[ithome](https://m.ithome.com/html/1020605.htm)）、协会研修班（[中国数据分析行业协会](https://chinacpda.org/pages/news-detail.html?id=1555)）、趣搜科技、清风寨、中培网、三节课均在售 |

### 4.6 词簇 F：英文（全部 P3，只做信任与引用载体）

| # | 主词（英） | 意图 | 应做页面类型 | 竞争 | 优先级 | 证据 |
|---|---|---|---|---|---|---|
| F1 | GEO agency / generative engine optimization agency / AI visibility agency | 商业调查（西方买家） | 英文服务页保留，不加投 | **极高** | P3 | SE Ranking / Techreviewer / Upwork / Clutch 目录 + Single Grain 等官网 + Profound / Brandi AI 平台背书 |
| F2 | manufacturing SEO agency / industrial AI SEO agency | 商业调查（美国工厂） | 不做 | **极高** | P3 | Fuel Online、First Page Sage、WebFX、Victorious、Rankstar、Pixerts、YCP |
| F3 | China SEO agency / China B2B marketing agency | 商业调查（外国品牌进中国） | 不做 | 高，但**买家错配** | P3 | GMA、Vertical Web Solutions、Dékuple、SEO Mandarin——全部是「帮外国公司进中国」 |
| F4 | GEO agency China / China-based GEO for exporters | — | 不专做 | **无供给、也无需求** | P3 | Google suggest 相关 9 个种子全部返回空；「GEO agency」变体无 china |

---

## 5. 当前做错的词（明确清单）

| 做错的词 | 为什么错 | 证据 |
|---|---|---|
| `export core web vitals`（及相关 CWV 词） | 开发者词，不是老板词；且英文侧由 Google 官方文档与工具站垄断 | GSC 现有查询；站点定位与搜索者完全错配 |
| `ai crawler` / `what is an ai crawler` / `AI 爬虫` | 信息认知层，无转化路径；搜索者是开发者/同行，不是客户 | GSC 现有查询；站内 `term-ai-crawlers` 页 |
| `china geo` | **歧义词**，可能指地理信息（ChinterGEO 展会）、中国地质工程集团、地球观测组织；无商业意图 | GSC 现有查询；站内 llms.txt 专门写「GEO 不是地理」做消歧 |
| `entity meaning in kannada` | 语义漂移的强信号：Google 已把站点归类为「通用技术/词典」站 | GSC 现有查询 |
| `fde` | 岗位/技术缩写，与「出海获客」买家无交集；且站内该服务受 `SHOW_FDE` 开关控制 | GSC 现有查询；`src/data/glossaryData.ts` |
| `json-ld structured data` | 同上，开发者词 | GSC 现有查询 |
| `geo for solar companies` | 英文行业词，买家是「美国太阳能公司找 GEO 服务商」，**不是中国光伏厂**；中国光伏厂用中文搜 | Google suggest 无 china 变体；英文制造业 GEO 已被 Fuel Online 等占满 |
| `llms.txt 是什么` / `AI Overviews 优化` / `hreflang` | 纯认知/技术词，中文 SERP 由英文权威站与开发者社区主导，做不出差异化 | 站内 12 条术语中的多数；中文供给侧为 csdn/阿里云开发者等 |
| 「让 ChatGPT 推荐我」式中文表达 | **中文用户不这么说**。百度 suggest 对该说法返回「让 ChatGPT 做 PPT/写小说/画 CAD」 | 百度 suggest（可复现）；应改用「AI 搜索排名优化 / 豆包排名优化 / 怎么让 AI 推荐品牌」 |
| 所有英文 `*-2026` 超长标题 | 英文标题 60 字符已超，中文标题过长稀释主词；且未按中文 SERP 的「问句 + 结论前置」写法 | 站内 20 篇标题实测；对比中文 SERP 上排名的标题写法（多为「XX 哪家好？2026 选型指南/避坑」） |

---

## 6. 最该马上补的 10 个页面 / 词（按 ROI 排序）

> 原则：**先做「低竞争 × 强意图 × 我们有独特证据」的词**；商业大词（GEO 服务商、多少钱）用「选型页 + 计费页」占位但不指望立刻排名；所有页面都配「官网原版 + 3 个站外平台分发」。

| 序 | URL（建议） | 目标主词 | 意图 | 竞争 | 为什么先做 | 内容要点（红线内） |
|---|---|---|---|---|---|---|
| 1 | `/audit`（升级重写；英文 `/en/audit`） | AI 可见性检测 / AI 搜索可见性监测 / GEO 检测工具 | 工具 | **低** | 中文侧几乎无同类中文产品页；工具体验即转化，且天然吸引外链与分享 | 输入官网/品牌 → 以买家身份向豆包、DeepSeek、ChatGPT、Perplexity、Gemini 提问 → 输出「是否被提及/被引用/被推荐」；**明确写不承诺排名、样本有限**；同步提交 3 个免费目录与 Product Hunt 类站点 |
| 2 | `/solutions/manufacturing`（新建） | 制造业出海 GEO / 工厂 AI 搜索获客 / 工业品出海 AI 营销 | 商业调查 | **低-中** | 我们的核心定位词，且中文 SERP 无占位者 | 按买家提问链路写：海外买家问 AI「哪家中国供应商靠谱」→ 官网要有什么证据（产能、设备清单、IATF/ISO/CE、验厂条件、交付案例）；给出可自查的 10 项清单 |
| 3 | `/solutions/solar-pv`（新建） | 光伏出海 GEO / 光伏 AI 搜索优化 | 商业调查 | **低** | 行业词几乎空白，站内已有 `geo-solar-pv` 长文可复用 | 按国家写并网认证（IEC 61215/61730、UL 61730、G98/G99、AS/NZS 4777.2、IEEE 1547）、HTML 数据表、PAN/OND 文件、供应链追溯与质保表述 |
| 4 | `/solutions/energy-storage`（新建） | 储能出海 GEO / 锂电池出海 AI 搜索优化 | 商业调查 | **低** | 同上，储能是 2026 出海最热品类之一 | UN 38.3、UL 9540A、IEC 62619、欧盟电池法规/电池护照、循环寿命与质保的可核验写法 |
| 5 | `/solutions/machinery`（新建） | 机械设备出口 GEO / 机床出海 AI 搜索 | 商业调查 | **低** | 站内已有 `geo-industrial-machinery`，改造成方案页成本低 | 精度与参数（ISO 230-2）、CE 与欧盟机械法规 2023/1230、售后与备件页面、按行业场景（矿山/包装/3C）分页 |
| 6 | `/solutions/auto-parts`（新建） | 汽配出海 GEO / 汽车零部件 AI 搜索优化 | 商业调查 | **低** | 站内已有 `geo-auto-parts` | OE 号对照、ACES/PIES/TecDoc、IATF 16949 与 E-mark 的公开方式、适配车型数据 |
| 7 | `/solutions/pcb-electronics`（新建） | PCB 出海 GEO / 电子制造 AI 搜索 | 商业调查 | **低** | 站内已有 `geo-electronics-pcb` | 工艺能力表（层数/线宽/表面处理）、IPC 等级、UL、RoHS/REACH、量产与打样分开写 |
| 8 | `/geo-providers`（新建，替代现有 `geo-agency-selection` 文章的落地页形态） | GEO 服务商怎么选 / 出海 GEO 服务商 / 制造业 GEO 服务商 | 商业调查 | **高** | 必须占的「选型入口」，但用「可核验清单」差异化，不做榜单、不点名贬低 | 6 条核验动作（问方法论归属、要证据链、看资产归属、看是否承诺排名、看第三方引用、看验收口径）；对比只引公开信息并注明来源与时间 |
| 9 | `/platforms/chinese-ai`（新建；后续拆 `/platforms/doubao`、`/platforms/deepseek`） | 豆包搜索排名优化 / DeepSeek 排名优化 / AI 搜索排名优化 | 问题解决 | **中高** | 中文买家认知已形成（百度 suggest 有价格/收费/课程变体），且与「中国 GEO」定位最贴 | 分平台写：豆包（抖音/头条生态的内容形态）、DeepSeek（长文/技术社区/官网证据）、千问（阿里生态）、元宝（微信生态）；给固定题库 + 复测方法，**不承诺排名** |
| 10 | `/academy/geo`（优化现有课程页） | GEO 优化培训 / GEO 课程 / 生成式引擎优化培训 | 商业调查（教育） | **高** | 已有 5 门课 15 节，是现成产品；培训是当前中文 GEO 流量最热的变现口之一 | 标题改「GEO 优化培训：从 0 到能自测的 15 节课」；课程页加「学完能自查什么」清单；不写价格、不承诺效果；可挂 `/audit` 做课后自测 |

**下一批（P1 候补）**：`/solutions/medical`（升级，已有 AK Medical 案例）、区域页 `/solutions/shenzhen`、`/solutions/dongguan`、`/solutions/ningbo`、`/learn/geo-pricing`（计费与验收，不写价格）、`/learn/export-website-no-inquiry`（问题意识入口）。

### 6.1 站外分发矩阵（决定成败，因为新站无外链）

| 平台 | 内容形态 | 对应词簇 | 作用 |
|---|---|---|---|
| 知乎专栏 | 长文 + FAQ + 表格，标题用问句 | B1–B4、C1、A1 | 当前中文 GEO 词的主要占位者，也是豆包/千问/元宝的中文引用源之一 |
| CSDN / 腾讯云开发者社区 / 阿里云开发者社区 | 技术实操（结构化数据、llms.txt、Schema、检测脚本） | C3、B5 | 覆盖「怎么做」类长尾，拿到 AI 引用 |
| 搜狐号 / 百家号 / 网易号 | 行业观察（制造业、光伏、储能出海） | A2–A4、D1–D6 | 中文 SERP 上大量此类内容占位，是必做的「媒体面」 |
| 微信公众号 | 深度案例与方法论 | 全词簇 | 微信搜一搜生态 + 被 AI 引用 |
| 福步外贸论坛（`bbs.fobshanghai.com`） | 外贸人真实问答 | A3、D7 | 外贸总监聚集地，SERP 已被收录 |
| 领英 / 行业媒体投稿 | 案例与数据 | A1、F1 | 建立「实体」与第三方提及，解决品牌词撞名问题 |

**分发纪律**：同一稿件做 3 个版本（知乎=问答结构、公众号=故事/案例切入、官网=权威原版含表格与来源），官网版本加 `dateModified` 与作者信息，确保 AI 引用时能回溯到官网。参考：[阿里云开发者社区的分发方法](https://developer.aliyun.com/article/1791323)、[中文 GEO 资源列表](https://github.com/LLM-X-Factorer/awesome-geo-cn)。

---

## 7. 30 / 60 / 90 天执行节奏与验证

| 阶段 | 动作 | 验证指标 |
|---|---|---|
| 0–30 天 | ① 升级 `/audit` 商业化文案；② 新建 `manufacturing` + `solar-pv` 两个方案页；③ 开通并提交百度搜索资源平台 / Bing Webmaster（IndexNow 已有）；④ 站外先发 5 篇（知乎 2 + CSDN 1 + 搜狐/百家号 2） | 百度收录数、必应收录数、`/audit` 提交量、品牌词「云端智荐 ChinGEO」检索出现 |
| 30–60 天 | ① 补 energy-storage / machinery / auto-parts / pcb 四个方案页；② 上线 `/geo-providers` 与 `/platforms/chinese-ai`；③ 站外累计 15 篇；④ 建立 30 条「买家会问 AI 的问题」固定题库 | 目标词进入百度/Bing 前 3 页的数量；题库中「被提及」的品牌名次变化 |
| 60–90 天 | ① 优化 `/academy/geo`；② 区域页试水 2–3 城；③ 计费与验收页；④ 用 90 天数据做一次「GEO 试点报告」公开（真实数据） | 中文自然流量、AI 引荐流量、询盘数；目标词与 AI 引用率的双周对比 |

**验证口径（避免自欺）**：
- 排名：只报「百度/Bing/360 前 3 页的目标词数量」，不报「Google 曝光」；
- AI 可见性：用固定题库（30 条，含品牌词、品类词、场景词）在同一时间窗、同一批平台复测，记录「是否提及 / 是否推荐 / 是否给官网链接」；
- 询盘：必须能追溯到来源（AI 引荐 / 搜索引荐 / 直接），否则不计入 GEO 效果。

---

## 8. 待复核事项（诚实标注）

1. **精确搜索量缺失**：本文用 suggest 与 SERP 供给做代理，建议用 5118 / 新榜 / 爱站 复核 A1–A6 与 B1–B5 的量级，再微调优先级；
2. **百度 SERP 未直连**：百度排名以推测为主，实际投放前应人工在无痕浏览器核对目标词前 2 页；
3. **「豆包/DeepSeek 引用哪些平台」的说法多来自从业者公开表述**，非平台官方文档；写内容时应写成「据公开实践/我们的复测」而非平台规则；
4. **GEO 团体标准编号存在两种写法**（`T/CAPT 026—2024` / `026—2026`），引用前须以[全国团体标准信息平台](https://www.ttbz.org.cn/)与[发布公告原文](https://www.capt.cn/xhdt/3119.html)为准；
5. **品牌词撞名**：`ChinGEO / 云端智荐` 检索结果被 CHINGEO Ltd、小红书账号、意大利高校院系缩写等稀释，需要靠百度百科/知乎机构号/领英/公众号统一实体信息（`sameAs`）来消歧——这是「AI 能不能认对你」的前置条件；
6. 案例页 `ChatGPT 与 Perplexity 将其列为亚太推荐供应商前三位` 这类表述，属于**结果型主张**，建议附可复现的提问脚本与截图，否则会削弱整站可信度（与「不编造数据」红线相关）。

---

## 附录 A：页面落地时站内要动的地方（工程交接用）

新增页面不是只写内容，按现有架构需要同步改这 6 处（已核对源码）：

| 改动 | 文件 | 说明 |
|---|---|---|
| 新增路由种类 | `src/site/links.ts` 的 `Route` 联合类型 + `routePath` | 如 `{ kind: 'providers' }`、`{ kind: 'platform'; slug }`；`hasEnglish` 默认对除 login/console 外的种类开放英文 |
| 注册解析 | `src/site/routes.ts` 的 `resolveRoute` / `allRoutes` / `PAGE_GROUP` | 新种类要同步这三处，否则 sitemap / llms.txt 里不会出现 |
| 行业方案数据 | `src/data/caseStudiesData.ts` 的 `INDUSTRY_SOLUTIONS` | 新增 `solution-manufacturing`、`solution-solar-pv` 等，slug 去掉 `solution-` 前缀即 URL |
| 渲染分支 | `src/site/RouteView.tsx` + `src/views/*View.tsx` | 复用 `SolutionDetailView` 或新增 `PlatformView` |
| 更新日期 | `src/lib/site.ts` 的 `PAGE_UPDATED` | 影响 sitemap `lastmod`、JSON-LD `dateModified` |
| 自动产物 | `app/llms.txt/route.ts`、`app/sitemap.ts`、`.md` 版本 | 由路由表自动生成，无需手写；新增页会自动出现在 llms.txt 与 sitemap |

## 附录 B：本报告的原始数据可复现指令

```bash
# 1) 百度真实搜索行为（中文最重要的一手信号）
curl -s "https://www.baidu.com/sugrec?prod=pc&wd=<URL编码的词>" | python3 -m json.tool

# 2) Google 建议（中/英）
curl -s "https://suggestqueries.google.com/complete/search?client=firefox&hl=zh-CN&q=<词>"
curl -s "https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=<词>"

# 3) Bing 建议
curl -s "https://api.bing.com/qsonhs.aspx?type=cb&q=<词>"

# 4) 中文 SERP 抽样（360；注意连续抓取会限流）
curl -s -A "Mozilla/5.0 ..." "https://www.so.com/s?q=<词>"
```

复核建议：用 5118 / 新榜 / 爱站拉一次这几个词的搜索量与「竞价/自然排名」分布，把 4.1–4.5 的优先级做二次校准。
