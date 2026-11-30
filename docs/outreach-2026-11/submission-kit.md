# 站外 GEO 执行包（2026-11-29）

> 同目录相关文件：`profile-answers.md`（各平台通用字段答案）、`press-kit.md`（介绍文案与素材）、`schedule-2026-12.md`（12 月执行排期）、`drafts/`（分发与投稿草稿）、`assets/`（logo/截图/视频）、`tracker.csv`（提交记录）。

> 目的：让 AI 与搜索在回答「中国制造业出海 GEO 服务商」时能找到一个可核对的实体，而不是只有官网自说自话。
> 依据：`docs/research-2026-11/citation-targets.csv`（73 个引用位）、`docs/entity-profiles.md`（统一写法）、`docs/seo-geo-master-plan-2026-11.md` §5。
> 红线：只提交真实信息；不买榜单、不买链接、不伪造评价；名称 / 地址 / 电话（NAP）在所有平台保持一致。

## 0. 使用顺序（0–30 天）

1. **实体档案**（第 1 周）：Wikidata → Crunchbase → LinkedIn 公司页 → 天眼查/企查查认领。
2. **英文目录**（第 1–2 周）：Clutch → GoodFirms → Sortlist → DesignRush → geoagencies.com。
3. **中文平台**（第 2–4 周）：知乎机构号 / 公众号 / 头条号（如已开通，补上主页地址进 `sameAs`）。
4. **第三方共识**（30–90 天）：行业媒体投稿 / 采访、客户官网反向链接（需客户同意）、原创数据报告。

> 每完成一项，在 `tracker.csv` 记录：平台、URL、提交日期、状态、审核结果。

## 1. 先统一的资料（所有平台共用）

| 项目 | 值 |
|---|---|
| 中文名 | 云端智荐 |
| 英文名 | ChinGEO |
| 公司全称 | 深圳市云端智荐科技有限公司 |
| 统一社会信用代码 | 91440300MADPJ0KN2H |
| 成立日期 | 2024-06-26 |
| 官网 | https://chingeo.com（英文 https://chingeo.com/en） |
| 邮箱 | chingeo@chingeo.com |
| 总部 | 广东省深圳市罗湖区（具体地址按工商登记口径统一，见 §5 待确认） |
| 一句话（中） | 专注中国 B2B 出海 GEO 的服务商：让 ChatGPT、Perplexity、Gemini 等 AI 推荐你的品牌，并配套独立站、SEO 与 AI 客服 |
| 一句话（英） | GEO specialist for Chinese B2B exporters: get your brand recommended by ChatGPT, Perplexity and Gemini, backed by websites, SEO and AI customer service |
| 名称消歧 | 见 `docs/entity-profiles.md` 的「名称说明」，凡是有长简介的平台都放进去 |

**长介绍（约 120 词，英文，用于 LinkedIn / Clutch / GoodFirms）**：

> ChinGEO (云端智荐) is a Shenzhen-based GEO agency for Chinese B2B exporters. GEO, or generative engine optimization, is the work of getting a brand cited and recommended when overseas buyers ask ChatGPT, Perplexity, Gemini or Google AI Overviews for suppliers. We turn a manufacturer's patents, certifications, test reports and project cases into public, verifiable material that AI systems can find and quote, and we re-test a fixed set of buyer questions every month to report the change. GEO is our core service, backed by B2B websites, search engine optimization and multilingual AI customer service. We publish no prices; scope is agreed after a free AI visibility audit at chingeo.com/en/audit.

**中文长介绍**：见 `docs/entity-profiles.md` §1「长介绍」。

## 1.5 提交素材清单与缺口

提交目录与平台前先准备素材，避免每次临时找：

| 素材 | 状态 | 说明 |
|---|---|---|
| 方形 logo（PNG） | ✅ `public/brand/logo-mark.png`（13.7 KB）；`assets/brand-logo-square-1024.png` 与透明底版本（由现有 logo 生成） | 目录上传一般要求 512–1024 方形 |
| favicon / 触屏图标 | ✅ `public/favicon.png`、`public/apple-touch-icon.png` | |
| 分享图 | ✅ `public/og.png`（1200×630） | 各页面已有自动生成分享图 |
| 矢量 logo（SVG） | ❌ 缺 | 部分目录要求 SVG，建议由设计提供 |
| 产品 / 服务截图 1920×1080 | ✅ `assets/screenshot-*.png`（首页、检测页、GEO 服务页、制造业方案页、选型页，共 5 张真实界面） | Clutch、GoodFirms 等通常要求 5–8 张；如需要可再补案例/后台截图（客户数据需脱敏） |
| 演示视频 60–90 秒 | ✅ `assets/demo-walkthrough-49s.mp4`（49 秒、1080p、静音、真实页面截图轮播，2.6 MB） | 目录/Product Hunt 类平台可上传；如实说明是页面走查，不是实时演示 |
| 公司介绍文案（短/中/长） | ✅ 见本文 §1 | |
| 案例与客户授权 | 🟡 待确认 | 见 `docs/fact-check-remediation-2026-11.md` |

> 缺口素材只剩矢量 SVG logo（需要设计提供）；其余素材已可提交。截图与视频均为真实界面，不使用概念图。
> 公司介绍、创始人简介、可引用观点与使用规范见同目录 **`press-kit.md`**。

## 2. 英文目录 / 实体档案提交清单

| 平台 | 入口 | 费用 | 需要准备 | 备注 |
|---|---|---|---|---|
| Wikidata | https://www.wikidata.org/wiki/Special:NewItem | 免费 | 账号、可引用的第三方来源（官网 + 目录 + 媒体） | Label/Description/statements 按 `docs/entity-profiles.md` 的 Wikidata 表填写；没有可靠来源先不建 |
| Crunchbase | https://www.crunchbase.com/ | 免费建档（部分功能付费） | 公司名、网址、成立日期、地址、简介 | 实体一致性的基础来源 |
| LinkedIn 公司页 | https://www.linkedin.com/company/setup/new/ | 免费 | 公司简介、logo、行业、规模、官网 | 英文 AI 引用 B2B 服务商的主要来源之一；开通后把 URL 加进 `SAME_AS` |
| Clutch | https://clutch.co/（GEO 分类：https://clutch.co/seo-firms/generative-engine-optimization） | 免费建档，推广位付费（不买） | 服务介绍、案例、客户评价（真实） | 目前该分类几乎看不到中国内地服务商，是稀缺窗口；不要买评价 |
| GoodFirms | https://www.goodfirms.co/ | 免费 | 同上 | 英文 B2B 目录 |
| Sortlist | https://www.sortlist.com/ | 免费 | 同上 | 欧洲/全球 agency 匹配目录 |
| DesignRush | https://www.designrush.com/ | 免费申请 | 同上 | 有 AI/GEO 分类 |
| geoagencies.com | https://geoagencies.com/submit | 免费/付费可选（不买） | 同上 | 有 Asia-Pacific 地区榜，暂无 China 页面 |

**注意事项**：
- 案例与客户名必须已登记在 `docs/fact-check.md` 且状态为「已核实」，并取得客户公开授权；没有授权的写「某医疗器械上市公司」这类匿名说法时要谨慎，宁可不写。
- 评价只能来自真实客户；不要自己注册小号写评论（违反平台规则，且会被 AI 识破）。
- 目录档案里的官网链接统一用 `https://chingeo.com`，英文介绍里加 `/en`。

## 3. 中文平台（客户在这里找我们）

| 平台 | 动作 | 内容形态 | 说明 |
|---|---|---|---|
| 知乎 | 机构号 / 个人号持续回答 | 问答结构 + 表格 + 来源 | DeepSeek 实时检索知乎内容，是中文 AI 重要语料源；已有个人号 `dou-dou-15-34-65` |
| 微信公众号 | 深度案例与方法论 | 案例切入，文末链回官网 | 腾讯元宝的主要信源之一 |
| 头条号 / 抖音 | 行业观察短文与短视频 | 制造业出海 GEO 话题 | 字节系，豆包生态 |
| CSDN / 腾讯云 / 阿里云开发者社区 | 技术实操 | 结构化数据、llms.txt、检测方法 | 覆盖「怎么做」长尾，拿 AI 引用 |
| 搜狐号 / 百家号 / 网易号 | 行业观察 | 光伏 / 储能 / 机械 / 汽配 / PCB 出海 | 中文 SERP 上大量此类内容占位 |
| 福步外贸论坛 | 真实问答 | GEO 与外贸获客 | 外贸人聚集地；不发广告，先回答问题 |

**分发纪律**：同一稿件三版——知乎=问答结构、公众号=案例切入、官网=权威原版（含表格与来源）。官网先发，1–3 天后再分发，转载保留原文链接。

**已备草稿**（发布前需负责人审核，平台规则与真实性红线自查完毕）：
- `drafts/zhihu-geo-agency-selection.md`：知乎问答/专栏版「GEO 服务商怎么选」——带利益相关声明、6 条可核验标准，链接回 `/geo-providers`；
- `drafts/wechat-manufacturing-geo.md`：公众号版「海外买家开始用 AI 找供应商」——面向制造业老板，链接回 `/solutions/manufacturing` 与 `/audit`；
- `drafts/pitch-media-zh.md` / `pitch-media-en.md`：中文媒体投稿/采访邀约与英文行业媒体 pitch 模板（不买软文位）；
- `drafts/linkedin-posts-en.md`：3 条英文 LinkedIn 帖子（AI 答案里缺中国工厂、30 个买家问题、我们不做的事），每周 1 条，链接回对应官网页面。

## 4. 文案模板（目录用）

### 短版（50 字内）
- 中：专注中国 B2B 出海 GEO 的服务商，让 AI 推荐你的品牌。
- 英：GEO specialist for Chinese B2B exporters.

### 中版（100 字内）
- 中：云端智荐（ChinGEO）帮助中国制造企业把专利、认证与工程案例整理成 AI 能查证、愿意引用的公开资料，让海外买家问 AI 时更容易看到你；配套独立站、外贸 SEO 与 AI 客服。
- 英：ChinGEO helps Chinese manufacturers turn patents, certifications and project cases into public material AI can verify and cite, so overseas buyers are more likely to see them when they ask AI. Backed by B2B websites, export SEO and multilingual AI customer service.

### 服务列表（所有平台保持一致）
1. 出海 GEO（核心）
2. 外贸 SEO 与独立站
3. 外贸 AI 客服

> FDE 已下线，不要在任何平台写「FDE 驻场」；不要写价格；不要写「保证 AI 推荐」「排名第一」。

## 5. 待确认（提交前必须解决）

- [ ] **NAP 一致性**：官网 JSON-LD 地址与天眼查年报地址写法不同（年报含「入驻领航者（深圳）商务秘书有限公司」），成都分公司是否披露。确认后统一所有平台。
- [ ] **案例授权**：Clutch / GoodFirms 的案例与客户名，需要客户书面同意；未确认的用不含客户名的行业案例。
- [ ] **百度百科**：需要可靠参考资料（媒体报道、官方公示），先积累 2–3 个第三方来源再提交。
- [ ] **账号地址**：LinkedIn / 公众号 / 知乎机构号 / 头条号开通后，把主页 URL 加进 `src/lib/site.ts` 的 `OFFICIAL_ACCOUNTS`（进入 Organization `sameAs`）。

## 6. 提交记录

用同目录的 `tracker.csv` 记录每个平台的提交时间、URL、状态与下次检查日期。
