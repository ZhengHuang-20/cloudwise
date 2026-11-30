# 英文目录 / 平台档案：通用字段答案表（2026-11）

> 用途：提交 Clutch、GoodFirms、Sortlist、DesignRush、geoagencies、Crunchbase、Wikidata 时，大部分字段可以直接从这里复制。
> 原则：只用已核实信息（`docs/fact-check.md`）；**不知道的字段标「待确认」，不要编**；目录要求填价格/项目规模时，由负责人决定填法（站点本身不公开价格）。
> 文案与素材见 `press-kit.md`，素材文件在 `assets/`。

## 1. 基础字段（所有平台通用）

| 字段 | 英文填写 | 中文备注 |
|---|---|---|
| Company / brand name | ChinGEO | 品牌名 |
| Legal name | Shenzhen Cloudwise Zhijian Technology Co., Ltd. | 营业执照全称（中文原文见 `src/lib/site.ts` 的 `COMPANY.legalName`） |
| Chinese name | 云端智荐 | |
| Website | https://chingeo.com | 英文站 https://chingeo.com/en |
| Founded | 2024-06-26 | 营业执照 |
| Headquarters | Room 510, Chang'an Building, 1133 Shennan East Road, Huangbei Subdistrict, Luohu District, Shenzhen, Guangdong, China | 与官网一致 |
| Company type | Agency / Service provider | |
| Company size | 待确认 | 由负责人填写（不要估算） |
| Hourly rate / minimum project size | 待确认 | 站点不公开价格；目录必填时由负责人决定口径 |
| Languages | Chinese, English | 站点为双语 |
| Contact email | 见 `COMPANY.email`（官网页脚公开） | 目录可填公司邮箱 |
| Phone | 不公开公司总机；目录需要时填销售联系人（`src/data/contactsData.ts`） | 注意 NAP 一致性 |
| Social profiles | Zhihu: https://www.zhihu.com/people/dou-dou-15-34-65 · Bilibili: https://space.bilibili.com/375232709 | LinkedIn 开通后补 |

## 2. 服务与专长（用于 Services / Focus areas）

**Services:**

1. Generative Engine Optimization (GEO) — core service
2. Search Engine Optimization (SEO) for export websites
3. B2B website development (overseas sites for Chinese manufacturers)
4. Multilingual AI customer service for export enquiries

**Focus areas / Specialties:**

- AI search visibility (ChatGPT, Perplexity, Gemini, Google AI Overviews)
- Technical SEO and structured data
- Content strategy for B2B manufacturers
- Entity and third-party source building
- AI customer service integration

**Industries served（目标行业）:**

- Industrial machinery and equipment
- Solar / renewable energy
- Energy storage and batteries
- Automotive parts
- Electronics and PCB manufacturing
- Medical devices
- Environmental and municipal engineering

**Markets:** clients are Chinese manufacturers exporting to Europe, North America, Latin America, the Middle East and Southeast Asia.

## 3. 公司简介（按平台长度取用）

- 一句话（EN）：GEO specialist for Chinese B2B exporters.
- 50 词：ChinGEO is a Shenzhen-based GEO agency for Chinese B2B exporters. We turn patents, certifications and engineering cases into public, verifiable material that AI can cite, and re-test buyer questions monthly. Backed by export websites, SEO and AI customer service.
- 120 词 / 中文长介绍：直接复制 `press-kit.md` 第 1 节，不要临时改写。
- 差异化说明（可用在 "Why us" 字段）：

> We focus on verifiable evidence rather than promises: every claim on a client site needs a source, every engagement starts with a baseline and ends with a monthly re-test, and we write down the method and acceptance criteria before work starts. We do not guarantee AI recommendations or rankings, and we do not buy rankings, links or reviews.

## 4. 各平台需要额外准备的内容

| 平台 | 额外字段 | 状态 |
|---|---|---|
| Clutch | 至少 1 条客户评价（Clutch 核实流程）、案例研究页、价格区间 | 🟡 需客户授权评价；案例授权见真实性待办 |
| GoodFirms | 服务、行业、团队人数、报价区间、客户评价 | 🟡 团队人数与报价待确认 |
| Sortlist | 服务、预算范围、团队规模、语言 | 🟡 预算与规模待确认 |
| DesignRush | 分类（AI/GEO、SEO、Web Design）、作品集链接 | 🟢 服务与作品集可用现有案例页（需授权） |
| geoagencies.com | 地区（Asia-Pacific）、服务、最低项目额、案例 | 🟡 最低项目额待确认 |
| Crunchbase | 公司简介、成立日期、地址、网站、社媒 | 🟢 基础字段齐全 |
| Wikidata | 可靠第三方来源、statements | 🟡 需要 2–3 个独立来源；先做目录与媒体提及 |

## 5. 提交前检查

- [ ] 名称、地址、邮箱、网站在所有平台与官网一致（NAP）；
- [ ] 简介/服务/行业与官网措辞一致，定位固定为「专注中国 B2B 出海 GEO 的服务商」；
- [ ] 案例与客户名有书面授权（没有就先用不含客户名的行业案例）；
- [ ] 不写价格、不写「保证 AI 推荐/排名」、不写「领先/第一」；
- [ ] 上传素材使用 `assets/` 中的方形 logo 与真实截图；
- [ ] 提交后把 URL、日期、状态记入 `tracker.csv`。
