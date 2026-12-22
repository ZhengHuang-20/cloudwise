# 对外资料的统一写法（实体资料包）

AI 判断「云端智荐 / ChinGEO 是谁」，靠的是多个独立来源对同一个实体的描述是否一致。开通 LinkedIn、Wikidata、Clutch 等平台时，名称、一句话介绍、地址和官网都照这份文件复制，不要每个平台临时改写。

站内的对应数据只在 `src/lib/site.ts` 维护：`BRAND`、`TAGLINE`、`DISAMBIGUATION`、`ALTERNATE_NAMES`、`COMPANY`、`OFFICIAL_ACCOUNTS`。这份文件和它们不一致时，以 `site.ts` 为准，并更新这份文件。

## 1. 标准写法

| 项目 | 中文 | English |
|---|---|---|
| 品牌名 | 云端智荐 | ChinGEO |
| 首次出现 | 云端智荐（ChinGEO） | ChinGEO (云端智荐) |
| 公司全称 | 深圳市云端智荐科技有限公司 | Shenzhen Cloudwise Zhijian Technology Co., Ltd.（译名，执照上只有中文） |
| 统一社会信用代码 | 91440300MADPJ0KN2H | 同左 |
| 成立日期 | 2024-06-26 | June 26, 2024 |
| 总部 | 广东省深圳市罗湖区 | Luohu District, Shenzhen, Guangdong, China |
| 官网 | https://chingeo.com/zh（中文站 yunduanzhijian.com 开通后改为它） | https://chingeo.com |
| 定位 | 外贸 B2B 获客服务商 | B2B lead generation agency for Chinese exporters |
| 服务 | GEO（含社媒运营）、外贸独立站、谷歌 SEO、AI 客服（独立站与谷歌 SEO 一起交付） | GEO (including social media), export websites, Google SEO, AI customer service (website and SEO delivered together) |

注意：英文译名里的 "Cloudwise" 和北京的云智慧（Cloudwise）重名。对外一律用 **ChinGEO**，只在需要填写法定名称的地方用公司全称。

**一句话介绍**

- 中文：外贸 B2B 获客服务商：做外贸独立站、谷歌 SEO、GEO 与 AI 客服，让海外买家在 Google 和 AI 里找到你
- English: B2B lead generation for Chinese exporters: export websites, Google SEO, GEO and AI customer service that help overseas buyers find you on Google and in AI answers

（2026-12-07 起改用这个定位，替换原来的「专注中国 B2B 出海 GEO 的服务商」。已经发布的平台资料按新写法逐个更新。）

**名称说明（消歧，凡是有「简介 / About」长字段的平台都放进去）**

- 中文：云端智荐（ChinGEO）是位于深圳的外贸 B2B 获客服务商，做外贸独立站、谷歌 SEO、GEO 与 AI 客服。名称里的 GEO 指生成式引擎优化（Generative Engine Optimization），不是地理信息。云端智荐与测绘地理信息展会 ChinterGEO、中国地质工程集团（China Geo-Engineering）以及北京的 IT 运维公司云智慧（Cloudwise）均无关联。
- English: ChinGEO (云端智荐) is a Shenzhen-based B2B lead generation agency for Chinese exporters, working on export websites, Google SEO, GEO and AI customer service. GEO in the name means generative engine optimization, not geography or geospatial data. ChinGEO is not affiliated with the ChinterGEO surveying and mapping exhibition, China Geo-Engineering Corporation, or the Beijing IT operations company Cloudwise (云智慧).

**长介绍（约 120 词，用于 LinkedIn About、Clutch、GoodFirms）**

> ChinGEO (云端智荐) is a Shenzhen-based B2B lead generation agency for Chinese exporters. We build export websites and run Google SEO so overseas buyers can find and understand a company on Google, and we do GEO (generative engine optimization, including social media operation) so the brand is cited when buyers ask ChatGPT, Perplexity, Gemini or Google AI Overviews for suppliers. We turn a manufacturer's patents, certifications, test reports and project cases into public, verifiable material, and re-test a fixed set of buyer questions every month to report the change. Multilingual AI customer service answers the enquiries that follow. The website and Google SEO are delivered together. We publish no prices; scope is agreed after a free AI visibility audit at chingeo.com/audit.

> 云端智荐（ChinGEO）是位于深圳的外贸 B2B 获客服务商。我们做外贸独立站与谷歌 SEO，让海外买家在 Google 上找得到、看得懂你；做 GEO（生成式引擎优化，含社媒运营），让买家向 ChatGPT、Perplexity、Gemini、Google AI 概览询问供应商时，AI 会提到并引用你。我们把企业的专利、认证、检测报告和工程案例整理成可查证的公开资料，每月用固定的买家问题复测并汇报变化；询盘来了，由多语言 AI 客服接待。外贸独立站与谷歌 SEO 一起交付。官网不公开价格，可以先在 chingeo.com/zh/audit 做一次免费的 AI 可见性测评。

**不要写的内容**：价格与折扣；没有出处的数字（“提升 300%”）；“合作伙伴”“官方认证”这类没有确认过的身份（只写「腾讯 WorkBuddy 生态共建企业」）；FDE 驻场（已下线）；“AI 售前支持系统”“能力样板间”这类旧定位，以及只说「GEO 服务商」的旧定位。

## 2. 各平台怎么填

开通后把主页地址加进 `src/lib/site.ts` 的 `OFFICIAL_ACCOUNTS`，它会进入 Organization 的 `sameAs`。只加本公司运营的主页，不加目录网站上的第三方页面。

### Wikidata（多个 AI 的知识来源，优先做）

- 先注册账号，再用 “Create a new Item” 创建条目。
- **Label**：en `ChinGEO`；zh `云端智荐`。
- **Description**：en `B2B lead generation agency for Chinese exporters (websites, SEO and generative engine optimization), based in Shenzhen`；zh `深圳的外贸 B2B 获客服务商`。
- **Also known as**：`云端智荐（ChinGEO）`、`深圳市云端智荐科技有限公司`、`chingeo.com`。
- **Statements**，属性名以 Wikidata 页面的搜索结果为准：

| 属性 | 值 |
|---|---|
| instance of | business |
| country | People's Republic of China |
| headquarters location | Shenzhen |
| inception | 2024-06-26 |
| official website | https://chingeo.com |
| official name | 深圳市云端智荐科技有限公司（语言选中文） |
| industry | search engine optimization |
| Unified Social Credit Identifier | 91440300MADPJ0KN2H |
| founded by | 黄拯（如果没有单独条目就先不填） |

- 每条陈述加 **reference**，至少引用官网关于页 https://chingeo.com/about 。有媒体报道或第三方榜单收录后，再补一条第三方引用。只有官网来源的条目可能被删除，所以第三方来源越早补越好。
- 建好后把条目地址（`https://www.wikidata.org/wiki/Q…`）加进 `OFFICIAL_ACCOUNTS`。

**用 QuickStatements 一次建好（可选）**

登录 Wikidata 后打开 QuickStatements（https://quickstatements.toolforge.org/ ），New batch → 粘贴下面的内容（V1 格式，字段之间是 Tab，不是空格）→ Import V1 commands → Run。每条陈述都带了官网关于页作为来源（S854）和检索日期（S813）。

```
CREATE
LAST	Len	"ChinGEO"
LAST	Lzh	"云端智荐"
LAST	Den	"B2B lead generation agency for Chinese exporters (websites, SEO and generative engine optimization), based in Shenzhen"
LAST	Dzh	"深圳的外贸 B2B 获客服务商"
LAST	Aen	"云端智荐"
LAST	Azh	"ChinGEO"
LAST	Azh	"深圳市云端智荐科技有限公司"
LAST	P31	Q4830453	S854	"https://chingeo.com/about"	S813	+2026-12-03T00:00:00Z/11
LAST	P17	Q148	S854	"https://chingeo.com/about"	S813	+2026-12-03T00:00:00Z/11
LAST	P159	Q15174	S854	"https://chingeo.com/about"	S813	+2026-12-03T00:00:00Z/11
LAST	P571	+2024-06-26T00:00:00Z/11	S854	"https://chingeo.com/about"	S813	+2026-12-03T00:00:00Z/11
LAST	P856	"https://chingeo.com"
LAST	P1448	zh:"深圳市云端智荐科技有限公司"	S854	"https://chingeo.com/about"	S813	+2026-12-03T00:00:00Z/11
LAST	P452	Q180711	S854	"https://chingeo.com/about"	S813	+2026-12-03T00:00:00Z/11
LAST	P6795	"91440300MADPJ0KN2H"	S854	"https://chingeo.com/about"	S813	+2026-12-03T00:00:00Z/11
```

运行前在 Wikidata 搜索框里逐个点开核对一次 ID（这些 ID 是按常用条目写的，这次整理时没法联网复核）：

| ID | 应该是 |
|---|---|
| Q4830453 | business（企业） |
| Q148 | People's Republic of China |
| Q15174 | Shenzhen |
| Q180711 | search engine optimization |
| P6795 | Unified Social Credit Identifier |
| P1448 / P452 / P571 / P159 / P856 | official name / industry / inception / headquarters location / official website |

对不上的，改成搜索到的正确 ID 再运行。`founded by`（创始人）先不建，等创始人有单独条目或第三方报道后再补。

**被删风险**：Wikidata 要求条目能用“严肃、公开的来源”描述。目前只有官网一个来源，有被提删的可能。建好后尽快补第三方来源（媒体报道、行业目录收录页、国家企业信用信息公示系统的企业信息页等），每补一个就加到对应陈述的 reference 里。


### LinkedIn 公司页

| 字段 | 填写 |
|---|---|
| Name | ChinGEO |
| Website | https://chingeo.com |
| Industry | Marketing Services |
| Company size | 按实际人数选 |
| Company type | Privately Held |
| Founded | 2024 |
| Headquarters | Shenzhen, Guangdong, China |
| Tagline（120 字符内） | B2B lead generation for Chinese exporters: export websites, Google SEO and GEO |
| About | 第 1 节的英文长介绍，末尾接一句英文名称说明 |
| Specialties | B2B lead generation, Export websites, Google SEO, Generative Engine Optimization, GEO, AI search visibility, Social media, AI customer service |

创始人的个人资料里，Experience 要关联到这个公司页。

### Clutch / GoodFirms / DesignRush（AI 回答“推荐服务商”时常引用）

- 公司名 `ChinGEO`，官网 `https://chingeo.com`，地点 Shenzhen, China。
- 服务线：SEO、Web Development、GEO / AI search optimization、AI customer service；GEO 是差异点，在简介里写清。
- 简介用英文长介绍。价格区间、最低预算这类字段选「不公开」或留空，不填数字。
- Clutch 的排名靠客户评价，需要请爱康医疗等客户按平台流程留评，不要代写。

### Crunchbase

名称、官网、成立日期、总部、简介照第 1 节填写；Industries 选 Search Engine Optimization、Marketing、Artificial Intelligence。

### 中文平台（知乎机构号、微信公众号、头条号、小红书、B 站）

- 名称统一为「云端智荐」，账号简介写中文的一句话介绍，最后加上官网 chingeo.com。
- 公众号与头条号的「账号主体」认证用公司全称。
- 文章末尾固定写：「云端智荐（ChinGEO），外贸 B2B 获客服务商。官网 chingeo.com」，并附原文链接。

## 3. 还需要你来做的

- [ ] 开通域名邮箱（如 hello@chingeo.com），替换 `COMPANY.email` 里的个人邮箱。B2B 买家和各平台审核都会看邮箱是否用公司域名。
- [ ] Wikidata 条目
- [ ] LinkedIn 公司页，以及创始人个人页关联到公司
- [ ] Clutch、GoodFirms、DesignRush
- [ ] Crunchbase
- [ ] 公众号的主页地址补进 `OFFICIAL_ACCOUNTS`（知乎、B 站、CSDN、头条、微博已登记）
- [ ] 百度搜索资源平台、360 站长平台验证与 sitemap 提交，步骤见 [`webmaster-cn-and-speed.md`](./webmaster-cn-and-speed.md)
- [ ] 大陆访问速度实测，步骤同上
