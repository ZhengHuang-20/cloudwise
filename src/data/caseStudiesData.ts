import { CASE_STUDIES_EN, SOLUTIONS_EN } from './en/cases';

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  status: string;
  targetMarket: string;
  buyerRoles: string[];
  startingPointFriction: string;
  /** 评分对比（仅在有可核实的评分时填写）。没有时用 headline 展示一个主数据 */
  startingScore?: number;
  /** 可选：案例的主数据，写明口径；没有评分对比时代替评分展示 */
  headline?: { value: string; unit: string; label: string; en: { value: string; unit: string; label: string } };
  // 评分对比的口径：两个分数分别测的是哪个站点。缺省时页面显示「改造前 / 改造后」
  scoreComparison?: {
    metric: string;
    beforeLabel: string;
    afterLabel: string;
  };
  whatWeDid: string[];
  results: {
    finalScore?: number;
    metrics: string[];
    directOutcome: string;
  };
  dataScopeStatement: string; // 口径声明
  /** 可选：读者可以自己点开核对的公开链接（客户官网、评测工具等），只放真实存在的地址 */
  evidenceLinks?: { label: string; url: string }[];
  /**
   * 可选：带日期的 AI 回答记录，证明「某天在某个 AI 平台问某个买家问题时，回答提到了客户」。
   * 只登记真实发生过、留有截图的记录，不改写回答内容；截图放 public/cases/<案例 slug>/，写站内路径。
   * 英文覆盖层可以只翻译 question 与 result，日期、平台、截图沿用中文数据（按顺序对应）。
   */
  aiChecks?: AiCheck[];
  relatedLessons: string[];
  reusableExperience: string[];
  testimonial?: {
    quote: string;
    author: string;
    title: string;
  };
}

export interface AiCheck {
  /** 提问日期 YYYY-MM-DD */
  date: string;
  /** AI 平台，如 ChatGPT、Perplexity、Gemini、Google AI Overviews、豆包 */
  platform: string;
  /** 原样记录的提问 */
  question: string;
  /** 回答里与客户有关的结果，如「推荐的 5 家供应商中排第 2，并引用了官网产品页」 */
  result: string;
  /** 截图的站内路径，如 /cases/ak-medical/2026-11-20-chatgpt.png */
  screenshot?: string;
}

export interface IndustrySolution {
  id: string;
  name: string;
  iconName: string;
  description: string;
  /** 可选：该行业方案页的 SEO 标题与描述（缺省用 name / description）。中文标题约 30 字内、英文 60 字符内 */
  seo?: { title: string; description: string };
  /** 可选：行业方案正文（Markdown 子集，站内链接写相对路径），页面、.md 与 llms-full 共用 */
  guide?: string;
  /** 可选：常见问题，页面与 FAQPage 结构化数据共用 */
  faqs?: { q: string; a: string }[];
  overseasDecisionMakers: {
    role: string;
    focusPoints: string[];
  }[];
  typicalProblemClusters: string[];
  recommendedContentFormat: string[];
  complianceNotes: string[];
  /** 可选：对应的公开案例 id；没有可公开的行业案例时留空 */
  relatedCaseId?: string;
}

// 已对接的企业名单在 clients.ts（首页也要用，单独成文件）；这里转出，保持原有引用不变
export { ENGAGED_COMPANIES, ENGAGED_COMPANIES_NOTE } from './clients';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-ak-medical',
    clientName: '爱康医疗 (AK Medical)',
    industry: '医疗器械 · 骨科植入物与 3D 打印假体',
    status: '港股上市公司（1789.HK）· 骨科植入物与 3D 打印假体',
    targetMarket: '西欧、北美、拉美、东南亚主要公立与专科医疗机构',
    buyerRoles: ['骨科专科主刀医生', '医院医疗器械采购委员会主任', '海外区域医药器械分销商', '国家卫生注册审核工程师'],
    startingPointFriction: '现有国内官网 (ak-medical.net) 的英文内容为中文画册机翻，页面结构混乱，Google 和 AI 难以读取，海外买家不容易知道这家公司。',
    headline: {
      value: '272',
      unit: '次点击',
      label: '新建海外官网的 Google 搜索点击 · 近 3 个月（2026-08-15 至 2026-11-13，Search Console）',
      en: { value: '272', unit: 'clicks', label: 'Google Search clicks to the new overseas site · last 3 months (15 Aug to 13 Nov 2026, Search Console)' },
    },
    whatWeDid: [
      '新建英文海外官网 (ak-medical-global.com)，搭建满足 Core Web Vitals 与多语种要求的海外网站',
      '整理医生、采购主任等四类人会搜什么、问什么，并据此规划全年英文技术内容',
      '将中国 3D 打印多孔钛临床突破重塑为符合 FDA/CE 技术规范的双语参数对比指南与白皮书',
      '多平台信源权威铺设（学术索引、LinkedIn、行业展会官方目录）与月度探针监测'
    ],
    results: {
      metrics: [
        '新建海外官网 Google 搜索近 3 个月 272 次点击、8,315 次展示（Search Console，2026-08-15 至 2026-11-13；点击最多的查询是品牌词）',
      ],
      directOutcome: '新建英文海外官网 ak-medical-global.com，近 3 个月在 Google 搜索获得 272 次点击、8,315 次展示（Search Console，2026-08-15 至 2026-11-13，点击最多的查询是品牌词）。'
    },
    dataScopeStatement: '注：搜索数据来自 ak-medical-global.com 的 Google Search Console（2026-08-15 至 2026-11-13，搜索类型为网页），点击最多的查询是品牌词。AI 引荐流量、询盘量与 AI 回答截图等数据在取得客户授权后补充。',
    evidenceLinks: [
      { label: '新建海外官网 ak-medical-global.com', url: 'https://ak-medical-global.com' },
      { label: '现有国内官网 ak-medical.net', url: 'https://ak-medical.net' },
    ],
    relatedLessons: ['lesson-a-1-2', 'lesson-a-7-4', 'lesson-c-1-1', 'lesson-c-10-2'],
    reusableExperience: [
      '先弄清海外买家会问 AI 什么，再写内容',
      '媒体报道和 LinkedIn 都链接回官网',
      '每个数字都写明时间段和来源'
    ],
  },
  {
    id: 'case-tide-lion',
    clientName: '泰宁科创 (Tide Lion)',
    industry: '环保科技 · 雨水综合利用与市政海绵城市',
    status: '雨水综合利用与海绵城市解决方案企业',
    targetMarket: '欧洲（英国、德国）、中东、东南亚市政基础设施总包与水务工程',
    buyerRoles: ['跨国企业 ESG 投资官', '欧洲市政雨水管网规划工程师', '海外水利设计院总工', '国际工程总承包商采购总监'],
    startingPointFriction: '在国内有大型市政工程经验，但在海外 Google 与 AI 搜索中几乎看不到，英文关键词与海外工程师的用词对不上。',
    whatWeDid: [
      '梳理覆盖 60 组高商业价值的英文核心词库，覆盖信息型、对比型、采购型三类搜索意图',
      '对照英国 SuDS（可持续排水系统）规范，编制全套英文合规指南与选型计算手册',
      '发布《虹吸排水 vs 重力排水全生命周期成本对比》带交互数据表的技术文章',
      '部署 7×24 小时 AI 智能客服，多语种承接来自中东与欧洲的跨时区工程大宗询价'
    ],
    results: {
      metrics: [],
      directOutcome: '为其建立 60 组英文核心词库，对照英国 SuDS 规范编写英文合规指南与选型手册，并部署多语种 AI 客服承接跨时区询价；效果数据待客户授权后公开。'
    },
    dataScopeStatement: '注：本案例目前只写我们交付了什么；效果数据需要客户的 Search Console 截图、带日期的 AI 回答截图与公开授权，齐备后再补充。',
    relatedLessons: ['lesson-b-1-3', 'lesson-b-3-5', 'lesson-d-1-2'],
    reusableExperience: [
      '把国内工程经验转化为欧美同业工程规范（如 SuDS / ASTM）能核对的技术证据',
      '每个重要搜索词单独做一页，避免公司自己的多个页面争同一个词',
      '半夜有工程师提问，AI 客服马上回复'
    ],
  },
  {
    id: 'case-icetech',
    clientName: '北京智芯原动 (ICETECH)',
    industry: '智慧停车 · 车牌识别与车位引导',
    status: '智慧停车终端与车牌识别设备企业',
    targetMarket: '全球停车系统集成商、停车运营商、市政停车管理方与充电运营商',
    buyerRoles: ['停车系统集成商', '停车运营商', '市政停车管理部门', '充电运营商'],
    startingPointFriction:
      '官网已经写有车牌覆盖国家、专利与认证等强证据，但没有按海外买家的选型路径落到产品页；海外买家难以逐型号核对支持国家、接口协议与认证。',
    whatWeDid: [
      '按海外买家的五步筛选路径（被找到、被看懂、被信任、被选择、被联系）完成 42 项检查，其中实测 31 项',
      '梳理 15 个产品型号、4 条产品线与 4 类海外买家，明确各产品线进入英文选型资料的先后顺序',
      '把车牌覆盖、认证、接口协议与海外项目证据整理成产品页可用的结构化资料建议',
      '交付第一周可自行完成的 5 项调整与四周验证计划'
    ],
    results: {
      metrics: [],
      directOutcome:
        '为北京智芯原动完成海外买家视角的获客诊断：42 项检查、15 个型号、4 条产品线与 4 类买家，并交付第一周修改清单；效果数据待客户提供后台数据并授权后公开。'
    },
    dataScopeStatement:
      '注：本案例只写交付内容与诊断范围，时间、型号与检查项数字来自 2026 年 10 月的《ICETECH 海外买家视角获客诊断》。产品线、买家类型与市场判断来自报告基于公开信息的初步分析，不是客户后台数据；报告中的搜索观察是当时的抽样，不是 Google 官方排名数据。没有客户结果数据，不写排名、AI 推荐率或询盘变化。',
    evidenceLinks: [{ label: 'ICETECH 官网', url: 'https://icetechglobal.com' }],
    relatedLessons: ['lesson-a-1-2', 'lesson-c-1-1'],
    reusableExperience: [
      '强证据要放到买家选型时真正会看的产品页，而不是只放在 About 页',
      '把支持国家、认证、接口协议和项目证据做成可逐项核对的结构化资料',
      '先修通询价与联系方式，再谈内容分发和排名'
    ],
  },
  {
    id: 'case-hongming-shieldtechnic',
    clientName: '成都宏明电子 (Shieldtechnic)',
    industry: '电子元器件 · 薄膜电容与 EMI 滤波器',
    status: '电子元器件制造商 · 成都宏明电子二分厂海外销售团队',
    targetMarket: '工业控制、测试测量、医疗设备、通信、光伏与风电、直流快充及轨道交通客户',
    buyerRoles: ['电力电子工程师', 'EMC 工程师', '采购与供应商质量工程师', '分销商与代理'],
    startingPointFriction:
      '产品线覆盖 DC-link 薄膜电容、穿心滤波器、脉冲电容、平面阵列电容和特种工程塑料，但英文选型资料与欧美同行不同步：系列命名、单品 datasheet、公开目录与交期，海外工程师不容易在产品页直接核对。',
    whatWeDid: [
      '完成 32 项检查（实测 24 项），覆盖 5 条产品线与 5 类海外买家',
      '对照公开的欧美同行选型资料，梳理系列/料号、单品 datasheet、公开目录、商务条款与询价承接的差距',
      '按产品线与海外买家优先级规划英文选型资料体系，并给出第一周零成本修改清单',
      '交付四周验证计划，先验证询盘质量再决定后续投入'
    ],
    results: {
      metrics: [],
      directOutcome:
        '为成都宏明电子（Shieldtechnic）完成海外买家视角诊断：32 项检查、5 条产品线，并交付英文选型资料体系建议与第一周修改清单；效果数据待客户授权后公开。'
    },
    dataScopeStatement:
      '注：本案例只写交付内容与诊断范围，时间、产品线与检查项数字来自 2026 年 10 月的《Shieldtechnic 海外买家视角获客诊断》。产品线、买家类型与市场判断来自报告基于公开信息的初步分析，不是客户后台数据；同行对比来自公开资料。没有客户结果数据，不写排名、AI 推荐率或询盘变化。',
    evidenceLinks: [{ label: 'Shieldtechnic 官网', url: 'https://shieldtechnic.com' }],
    relatedLessons: ['lesson-a-1-2'],
    reusableExperience: [
      '欧美工程师先核对系列、料号、单品规格与交期，技术叙事替代不了这些表',
      '把认证、商务条款与目录获取方式写清楚，可以降低询价前的核对成本',
      '涉及高电压或可两用品的品类，先完成出口合规归类再做海外内容'
    ],
  },
  {
    id: 'case-nuobikan',
    clientName: '诺比侃 (Nuobikan)',
    industry: '轨道交通与机场 · 接触网检测与目视停靠引导',
    status: '轨道交通智能运维与智慧机场设备 · 含慧泊航安 A-VDGS 团队',
    targetMarket: '中东、亚洲与“一带一路”沿线的轨道交通业主、EPC 与机场业主',
    buyerRoles: ['海外线路业主与运维承包商', '中国 EPC 总承包商', '机场业主与运营方', '机场 EPC 与机电集成商'],
    startingPointFriction:
      '公司在国内铁路与机场场景有技术与项目积累，但海外买家用英文能核验的资料不足；海外线路业主与机场业主需要先看到可核验的资质、标准符合性与案例，才进入下一轮。',
    whatWeDid: [
      '按海外线路业主、EPC 承包商与机场业主的采购路径完成 30 项检查，其中实测 12 项',
      '梳理 4C 接触网检测、A-VDGS 等 5 条业务线与 4 类海外买家，明确先做 4C 接触网检测与 A-VDGS',
      '把英文公司简介、脱敏案例、标准对照表与合作资料包列成项目资料体系，逐项列出缺口',
      '交付第一周 5 项零成本修改与四周验证计划'
    ],
    results: {
      metrics: [],
      directOutcome:
        '为诺比侃（含慧泊航安智慧机场团队）完成海外买家视角诊断：30 项检查、5 条业务线，并交付英文项目资料体系建议与第一周修改清单；效果数据待客户提供后台数据并授权后公开。'
    },
    dataScopeStatement:
      '注：本案例只写交付内容与诊断范围，时间、业务线与检查项数字来自 2026 年 10 月的《Nuobikan 海外买家视角获客诊断》。业务线、买家类型与市场判断来自报告基于公开信息的初步分析，不是客户后台数据；报告的范围仅限当时可取得的公开信息。没有客户结果数据，不写排名、AI 推荐率或询盘变化。',
    evidenceLinks: [{ label: 'Nuobikan 官网', url: 'https://www.nuobikan.com' }],
    relatedLessons: ['lesson-a-1-2', 'lesson-c-1-1'],
    reusableExperience: [
      '海外基础设施买家先看可核验的海外案例与标准符合性',
      '把国内的资质、覆盖规模与项目经验写成英文、落到具体证据上',
      '统一英文品牌名与产品名，减少买家和 AI 认错公司'
    ],
  },
  {
    id: 'case-chiangmai-cedar',
    clientName: '清迈香柏树国际学校 (CCS)',
    industry: '国际教育 · K-12 多语种招生',
    status: '泰国清迈的 K-12 国际学校',
    targetMarket: '泰国清迈的中国大陆、韩国、缅甸、泰国本地及欧美外派家庭',
    buyerRoles: ['中国大陆陪读与低龄留学家庭', '韩国早期留学家庭', '缅甸跨境与泰国本地家庭', '清迈欧美外派与数字游民家庭'],
    startingPointFriction:
      '学校已有五语种官网、公开的学费与多语言招生团队，但家长在 AI 里问“清迈有哪些国际学校”时，AI 推荐的学校名单大多抄自少数几个汇总网站；学校需要把已有的可核实信息组织成搜索引擎和 AI 都能稳定引用的学校基本信息。',
    whatWeDid: [
      '完成五语种官网（英、中、泰、韩、缅）的 SEO/GEO 战略规划 v1.2',
      '按五类目标家庭梳理搜索与 AI 提问、语种投入与关键词分层',
      '规划三件事（写清学校基本信息、把事实整理成表格、让别的网站提到学校）与内容结构规范',
      '建立 22 个基准监测问题与一年四阶段的内容执行计划'
    ],
    results: {
      metrics: [],
      directOutcome:
        '为清迈香柏树国际学校完成五语种 SEO/GEO 战略规划 v1.2：目标家庭、关键词分层、内容结构规范与 22 问基准监测集；实施效果数据未公开。'
    },
    dataScopeStatement:
      '注：本案例只写交付内容与规划范围，时间与内容来自 2026 年 9 月的《清迈香柏树国际学校 SEO & GEO 战略规划报告 v1.2》。目标家庭与策略判断来自报告分析；没有实施后的搜索或招生结果数据，不写排名、AI 推荐率或招生变化。',
    evidenceLinks: [{ label: '清迈香柏树国际学校官网', url: 'https://www.chiangmaicedar.ac.th' }],
    relatedLessons: ['lesson-c-1-1'],
    reusableExperience: [
      '家长会直接问 AI“清迈有哪些国际学校”，学校需要进入 AI 会去查的汇总网站，并把学校信息写一致',
      '把学费、学段、语言、地址等可核实事实组织成结构化页面，方便 AI 引用',
      '五语种站点要分别匹配各语种家庭的搜索用词，而不是只翻译英文页面'
    ],
  }
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'solution-medical',
    name: '医疗器械出海 GEO：让海外医院与经销商找到你',
    iconName: 'Activity',
    description:
      '面向医疗器械与高端耗材企业的 GEO 行业方案：把注册信息、适用范围、临床与测试资料整理成 AI 能查证、愿意引用的公开内容，让海外医院、医生与代理商问 AI 时更容易看到你。',
    seo: {
      title: '医疗器械出海 GEO：让海外医院与经销商找到你',
      description:
        '医疗器械企业 GEO 方案：把 CE MDR、FDA 510(k)、适用范围与临床资料写成可核对的公开内容，说明三种容易出问题的写法，并附爱康医疗海外官网的 Google 搜索数据。',
    },
    guide: `## 海外买家会问 AI 什么

医院采购、专科医生与区域代理商会问 AI：「亚洲有哪些做多孔钛植入物的厂家」「这款器械有没有 FDA 510(k)」「CE 证书是哪家公告机构发的」「代理商能拿到哪些培训和售后」。AI 会依据公开资料给出候选与理由，查不到依据的厂家很难被提到。

## 官网要放哪些可核验的证据

- 欧盟注册：写明 CE 证书编号、公告机构、适用型号与有效期，并附上可查询的入口。[欧盟医疗器械数据库 EUDAMED](https://health.ec.europa.eu/medical-devices-eudamed/overview_en) 的主体注册、UDI 与器械注册、公告机构与证书、市场监督四个模块，自 2026 年 5 月 28 日起强制使用；
- 美国注册：写明 510(k) 编号与对应产品，买家可以在 [FDA 的 510(k) 数据库](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm)核对；
- 预期用途：官网、说明书与证书上的适用范围写法一致；
- 临床与测试：论文写明期刊、年份与样本范围，检测报告写明标准与实验室；
- 代理支持：培训、售后与备货方式，写成代理商能直接转发的页面。

## 三种容易出问题的写法

- 把 510(k) 写成「FDA 批准」。美国法规写明，[实质等同的认定不代表官方批准](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-807/subpart-E/section-807.97)；
- 把企业注册号当成产品资质。[企业在 FDA 注册不代表企业或产品获得批准](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-807/subpart-B/section-807.39)；
- 夸大疗效或适用范围。[欧盟 MDR 第 7 条](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02017R0745-20250110)禁止在标签、说明书与广告中使用会误导用户或患者的说法。

AI 可能把这些说法带进回答；买家一旦核对出不符，会怀疑其他资料是否可信。

## 我们怎么做

1. 按目标市场整理医生、采购与代理商各自会问的问题；
2. 把注册信息、适用范围与测试资料写成可以引用的表格和段落，由企业的法规人员审核；
3. 在学术索引、行业展会名录与注册数据库建立第三方来源；
4. 每个季度用同一组问题复测，记录提及与引用变化。

## 案例：爱康医疗

爱康医疗是港股上市的骨科植入物企业（1789.HK），原来的国内官网英文内容是中文画册机翻。我们为它新建了英文海外官网 ak-medical-global.com。2026 年 8 月 15 日至 11 月 13 日，这个网站在 Google 搜索有 272 次点击、8,315 次展示（来源：Search Console，网页搜索）。点击较多的查询是品牌词，所以这组数据说明搜到品牌的人能进到英文官网，不代表 AI 推荐的效果。详情见[爱康医疗案例](/cases/ak-medical)。

可先申请[AI 可见性测评](/audit)，看 AI 现在怎么回答你的产品问题；服务内容见[出海 GEO 服务](/services/geo)。`,
    faqs: [
      {
        q: '医疗器械企业做 GEO，要先有 CE 或 FDA 注册吗？',
        a: '目标市场要求的注册是销售的前提，也是买家核对的第一步。注册还在办理时，可以先整理产品参数、测试报告与已发表的论文，并如实写明注册进度，不要写成已经取得。',
      },
      {
        q: '510(k) 可以写成「FDA 认证」或「FDA 批准」吗？',
        a: '不建议。510(k) 是实质等同的认定，美国法规 21 CFR 807.97 写明它不代表官方批准。可以写「已取得 510(k)」，并附编号和对应产品，方便买家在 FDA 数据库核对。',
      },
      {
        q: '没有海外临床数据能做 GEO 吗？',
        a: '可以。先公开注册信息、检测报告、材料与工艺说明，以及国内已发表的论文，并写清数据来自哪里、覆盖什么范围。没有的数据不要写，也不要把国内数据说成海外数据。',
      },
      {
        q: '内容涉及疗效，谁来审核？',
        a: '由企业的法规与医学人员审核后再发布。我们负责把资料写清楚、写成 AI 和买家都能读懂的形式，不代替企业做法规判断。',
      },
    ],
    overseasDecisionMakers: [
      { role: '专科主治医生', focusPoints: ['临床实证数据', '生物相容性', '手术器械手感与操作便捷性'] },
      { role: '采购委员会主任', focusPoints: ['总采购成本', 'FDA/CE 认证编号', '批次稳定性与供应链交付'] },
      { role: '海外区域代理商', focusPoints: ['独家代理保护政策', '起订量', '本地售后与技术培训支持'] }
    ],
    typicalProblemClusters: [
      'What are the clinically proven alternatives to traditional orthopedic titanium implants?',
      'FDA 510(k) certified porous titanium bone graft manufacturers in Asia',
      'Customized 3D printing implant lead time and clinical case studies'
    ],
    recommendedContentFormat: [
      '注册信息表：证书编号、公告机构、适用型号与有效期',
      '经同行评审的临床论文摘要，写明期刊、年份与样本范围',
      '产品技术资料，附各国注册证书下载',
      '有据可查的手术量与随访数据表格'
    ],
    complianceNotes: [
      '严格遵循当地广告法，不夸大疗效与适用范围',
      '公开 CE MDR 和 FDA 注册号备查，不把 510(k) 或企业注册写成「FDA 批准」',
      '法规要求以官方文本为准，发布前由企业的法规人员审核'
    ],
    relatedCaseId: 'case-ak-medical'
  },
  {
    id: 'solution-environmental',
    name: '环保科技与市政工程出海获客方案',
    iconName: 'ShieldCheck',
    description: '帮助国际总承包商、海外市政规划院与水务机构在选型时找到你、信任你。',
    seo: {
      title: '环保科技出海获客方案：让海外水务与 EPC 找到你',
      description:
        '帮助市政水务、国际 EPC 与环保机构在选型时找到你：写清水务总工、EPC 采购与 ESG 专员关注的规范、检测与交付问题，并配套内容。',
    },
    overseasDecisionMakers: [
      { role: '市政工程水务总工', focusPoints: ['暴雨重现期计算依据', '材质抗压等级', 'ASTM 检验报告'] },
      { role: '国际 EPC 总承包采购', focusPoints: ['装箱海运容积率', '现场拼装工时节约', '国际付款条件与质保'] },
      { role: '跨国企业 ESG 专员', focusPoints: ['再生材料占比', '全生命周期碳足迹', 'LEED 绿建认证加分'] }
    ],
    typicalProblemClusters: [
      'How to design stormwater attenuation systems complying with UK SuDS manual?',
      'Cost comparison: Siphonic roof drainage vs conventional gravity system in industrial warehouses',
      'Heavy-duty underground modular rainwater storage tanks manufacturer'
    ],
    recommendedContentFormat: [
      '符合当地规范的工程选型计算器与 CAD 节点图下载',
      '地标项目的英文施工与运行实测报告',
      '抗压试验及使用寿命第三方检测实验室报告'
    ],
    complianceNotes: ['明确注明适用欧美当地工程标准（BS EN 17152-1, ASTM 等）'],
    relatedCaseId: 'case-tide-lion'
  },
  {
    id: 'solution-manufacturing',
    name: '制造业出海 GEO：让 AI 推荐你的工厂',
    iconName: 'Factory',
    description:
      '面向中国工厂与制造企业的 GEO 行业方案：把产能、设备、认证与交付能力整理成 AI 能查证、愿意引用的公开资料，让海外买家问 AI 找供应商时更容易看到你。',
    seo: {
      title: '制造业出海 GEO：让 AI 推荐你的工厂',
      description:
        '制造业出海 GEO 方案：梳理海外买家会问 AI 的问题，把产能、设备清单、认证与交付案例整理成可查证的内容与第三方来源，提高被 AI 引用的机会。'
    },
    guide: `## 海外买家会问 AI 什么

采购经理与工程师现在会直接问 AI：「这家中国工厂可靠吗」「做某种工艺的供应商有哪些」「MOQ 和交期一般多少」「有没有 ISO 或 IATF 认证」。AI 会综合公开资料给出名单和理由，而不是只看谁投了广告。

## 官网要放哪些可核验的证据

- 工厂与产线：厂区面积、设备清单、关键工序、产能与交期范围（写能核对的数字）；
- 质量与认证：证书名称、编号、有效期与认证范围；
- 产品与工艺：材料牌号、公差、表面处理、包装与装柜信息；
- 真实项目：经客户同意后可公开的行业与应用场景；
- 组织信息：公司全称、地址、成立时间与可核对的官方账号。

## 我们怎么做

1. 梳理买家问题清单，确定先占哪些问题；
2. 把官网资料改写成 AI 能直接引用的段落与表格；
3. 在行业目录、协会、展会名录与认证机构数据库建立第三方来源；
4. 每个季度用固定问题复测，记录提及与引用变化。

## 常见误区

- 参数只放在 PDF 与图片里，AI 读不到；
- 只写「专业制造商」这类无法核对的话；
- 只检查搜索引擎，不看 AI 爬虫能否访问；
- 把一次测试结果说成「长期稳定推荐」。

先看现状可以申请一次[免费的 AI 可见性测评](/audit)；细分行业做法见[机械设备与机床](/insights/geo-industrial-machinery)、[PCB 与电子制造](/insights/geo-electronics-pcb)、[汽车零部件](/insights/geo-auto-parts)。`,
    faqs: [
      {
        q: '制造业做 GEO 和做外贸 SEO 有什么区别？',
        a: 'SEO 的目标是让页面在搜索结果里排得靠前；GEO 的目标是让 AI 在回答里提到并引用你，除了页面本身，还需要可查证的资料和第三方来源。两者共用同一套官网，先做 SEO 的基础，再做 GEO 的引用建设。'
      },
      {
        q: '工厂没有英文资料，能做 GEO 吗？',
        a: '可以，通常从认证、设备清单与产品参数开始整理补英文版本。关键不是文采，而是资料能被第三方核对：证书编号、参数标准、测试报告都要写得清楚。'
      },
      {
        q: '多久能看到变化？',
        a: '不承诺时间。第一步先做基线测评，之后每个季度用同一组问题复测，记录 AI 回答里的提及与引用变化；同时看来自 AI 平台的访问与询盘。'
      }
    ],
    overseasDecisionMakers: [
      { role: '海外 OEM 与分销商采购', focusPoints: ['产能与交期是否可核对', '认证范围与有效期', 'MOQ 与付款条件'] },
      { role: '设计与工艺工程师', focusPoints: ['公差与工艺能力', '材料牌号与检测报告', '打样与变更流程'] },
      { role: '合规与质量负责人', focusPoints: ['ISO / IATF 等体系认证', '第三方检测与验厂报告', '追溯与批次一致性'] }
    ],
    typicalProblemClusters: [
      'reliable Chinese factory for custom machined parts with ISO 9001 and short lead times',
      'how to verify a Chinese supplier factory and certifications before ordering',
      'Chinese manufacturer with IATF 16949 and PPAP support for auto parts'
    ],
    recommendedContentFormat: [
      '工厂能力页：设备清单、关键工序与产能用 HTML 表格呈现',
      '认证登记表：标准、编号、发证机构与有效期',
      '工艺能力与公差表，附检测方法',
      '经客户同意的项目案例页（行业、应用与地区）'
    ],
    complianceNotes: [
      '不编造产能、客户与认证信息，认证以证书原件为准',
      '客户名称与项目需书面授权后才公开',
      '不使用「领先」「第一」等无法证明的表述',
      '不承诺 AI 一定推荐或保证排名'
    ]
  },
  {
    id: 'solution-solar-pv',
    name: '光伏出海 GEO：让 AI 引用你的组件与逆变器',
    iconName: 'Sun',
    description:
      '面向光伏组件、逆变器与储能配套企业的 GEO 行业方案：按目标市场整理认证、并网文件、参数与质保说明，让 AI 在买家提问时能查到并引用你的资料。',
    seo: {
      title: '光伏出海 GEO：让 AI 引用你的光伏产品',
      description:
        '光伏企业 GEO 方案：按国家梳理 IEC、UL 与并网认证，把 PAN / OND 文件、效率与衰减、质保条款整理成可引用内容，并建立可查证的第三方来源。'
    },
    guide: `## 海外买家会问 AI 什么

项目开发商、EPC 采购与运维工程师会问 AI：「某国市场需要哪些并网认证」「这个品牌的组件衰减与质保怎么写」「有没有 UL 或 IEC 报告」「供应链能否追溯」。AI 会按公开资料给出候选名单，并说明依据。

## 官网要放哪些可核验的证据

- 按国家列认证：标准号、证书编号、发证机构、覆盖型号与有效期；
- 并网文件：PAN / OND 等文件的适用范围与获取方式；
- 产品数据：效率、温度系数、衰减与质保条款的表格化写法；
- 供应链：关键物料来源与追溯说明；
- 项目与案例：可公开的项目类型与地区（经客户同意）。

## 我们怎么做

1. 按目标市场梳理认证与并网要求，确定问题清单；
2. 把认证、参数与质保写成可引用的表格与段落；
3. 在认证机构数据库、行业媒体与协会目录建立第三方来源；
4. 每个季度用固定问题复测，记录各市场 AI 回答里的提及与引用。

## 常见误区

- 只放证书图片，没有编号与有效期；
- 不同市场认证混在一页，AI 无法判断适用性；
- 写「最高效率」这类无法核对的表述；
- 没有说明质保与衰减的计算方法。

可先申请[AI 可见性测评](/audit)看现状；更多细节见[光伏组件与逆变器企业怎么做 GEO](/insights/geo-solar-pv)。`,
    faqs: [
      {
        q: '光伏企业做 GEO，最先补什么？',
        a: '先把按国家拆分的认证信息补成可核对的表格（标准号、证书编号、发证机构、覆盖型号与有效期），再补并网文件与质保说明。这些是 AI 回答「这个品牌能不能用在这个市场」时最常引用的内容。'
      },
      {
        q: '组件效率的数字怎么写才可靠？',
        a: '写明测试标准与测试机构、量产数据与实验室数据的区别，以及数据对应的型号。没有出处的「最高效率」不如不写。'
      },
      {
        q: 'GEO 能保证被 AI 推荐吗？',
        a: '不能。AI 的回答取决于它能查到的公开来源，我们做的是提高被检索、被引用和被正确描述的机会，并每个季度复测汇报变化。'
      }
    ],
    overseasDecisionMakers: [
      { role: '项目开发商与 EPC 采购', focusPoints: ['目标市场并网认证', '质保与衰减条款', '交付与项目记录'] },
      { role: '运维与工程团队', focusPoints: ['数据表与监控能力', '备件与本地服务', '故障处理流程'] },
      { role: '合规与融资方', focusPoints: ['认证范围与有效期', '可融资性相关文件', '供应链追溯'] }
    ],
    typicalProblemClusters: [
      'which grid certifications are required for solar modules in Germany and the UK',
      'solar module warranty and degradation terms explained',
      'Chinese solar module and inverter manufacturer with IEC and UL certificates'
    ],
    recommendedContentFormat: [
      '按国家组织的认证矩阵表（标准、编号、机构、有效期）',
      'PAN / OND 等并网文件的适用范围与获取方式',
      '数据表、衰减与质保说明的表格化页面',
      '供应链追溯与项目案例说明'
    ],
    complianceNotes: [
      '认证必须标明标准版本、覆盖型号与适用国家',
      '不使用「最高效率」等绝对化表述',
      '质保与衰减写清测试条件与计算方法',
      '不承诺排名或保证被 AI 推荐'
    ]
  },
  {
    id: 'solution-energy-storage',
    name: '储能出海 GEO：让 AI 推荐你的储能系统与电芯',
    iconName: 'BatteryCharging',
    description:
      '面向储能系统集成商、电芯与电池厂家的 GEO 行业方案：把安全测试、运输合规、性能与质保说明整理成 AI 能查证、愿意引用的公开内容。',
    seo: {
      title: '储能出海 GEO：让 AI 推荐你的储能产品',
      description:
        '储能企业 GEO 方案：按市场整理 UN 38.3、IEC 62619、UL 9540A 等测试与欧盟电池法规信息，把循环寿命与质保说明写成可引用内容，建立第三方来源。'
    },
    guide: `## 海外买家会问 AI 什么

储能集成商、EPC 与电力公司采购会问 AI：「这个储能系统通过了哪些安全测试」「电芯循环寿命与质保怎么写」「欧盟电池法规要求哪些信息」「有没有本地服务」。AI 会依据公开可查的资料筛选供应商。

## 官网要放哪些可核验的证据

- 安全与运输：UN 38.3、IEC 62619、UL 9540A 等测试报告的编号、版本与覆盖型号；
- 法规信息：欧盟电池法规要求的电池护照字段与获取方式；
- 性能数据：循环寿命、衰减与质保条款的计算方法；
- 系统与服务：系统配置、并联能力、当地服务网点；
- 案例：可公开的项目规模与地区（经客户同意）。

## 我们怎么做

1. 按目标市场梳理安全、运输与法规要求；
2. 把测试报告、参数与质保写成结构化表格；
3. 在认证与检测机构数据库、行业协会、展会名录建立第三方来源；
4. 每个季度用固定问题复测，记录提及与引用变化。

## 常见误区

- 只写「通过多项国际认证」，不写标准号与编号；
- 循环寿命没有测试条件；
- 电池护照等法规要求停留在宣传语；
- 不区分电芯、模组与系统层级的认证。

可先申请[AI 可见性测评](/audit)；细节见[储能与锂电池企业怎么做 GEO](/insights/geo-energy-storage-batteries)。`,
    faqs: [
      {
        q: '储能企业做 GEO，认证怎么写才有效？',
        a: '按「层级 + 型号 + 标准 + 编号 + 发证机构 + 有效期」写清楚：电芯、模组与系统各自通过什么测试，覆盖哪些型号。只写「通过多项国际认证」无法被核对。'
      },
      {
        q: '电池护照这类新规要现在写吗？',
        a: '如果产品出口欧盟，可以先把电池护照需要公开的字段与获取方式写成说明页，注明法规名称与生效时间；不确定的部分写「以官方文本为准」，不要编造要求。'
      },
      {
        q: 'GEO 和产品页优化是什么关系？',
        a: '产品页是 GEO 的主要载体：把参数、测试报告与质保写成 AI 能直接引用的表格与段落，再补第三方来源与固定问题复测，才构成完整的 GEO 工作。'
      }
    ],
    overseasDecisionMakers: [
      { role: '系统集成商与 EPC', focusPoints: ['安全测试与认证覆盖', '系统配置与并联能力', '交付与本地服务'] },
      { role: '电力公司与项目业主采购', focusPoints: ['可融资性相关文件', '质保条款与循环寿命说明', '项目记录'] },
      { role: '安全与合规工程师', focusPoints: ['UL 9540A 等测试报告', '运输与安装合规', '电池护照字段'] }
    ],
    typicalProblemClusters: [
      'energy storage system safety certifications UL 9540A and IEC 62619 for Europe',
      'lithium battery cycle life and warranty terms for commercial and industrial storage',
      'EU battery passport requirements for imported batteries'
    ],
    recommendedContentFormat: [
      '安全与运输测试报告登记表（标准、编号、版本、覆盖型号）',
      '电池护照字段说明与获取方式',
      '性能、循环寿命与质保说明表',
      '系统配置与本地服务页面'
    ],
    complianceNotes: [
      '认证按电芯、模组与系统层级区分，不能混写',
      '测试报告编号与版本必须可核对',
      '不承诺绝对安全，不使用无法证明的表述',
      '不写价格，不承诺 AI 一定推荐'
    ]
  },
  {
    id: 'solution-machinery',
    name: '机械设备出海 GEO：让 AI 在选型提问时推荐你的设备',
    iconName: 'Cog',
    description:
      '面向机械设备、机床与工业装备企业的 GEO 行业方案：把精度说明、法规符合性、应用案例与售后能力整理成 AI 能查证、愿意引用的公开内容。',
    seo: {
      title: '机械设备出海 GEO：让 AI 推荐你的设备',
      description:
        '机械设备企业 GEO 方案：按目标市场梳理 CE 与欧盟机械法规、精度测试口径、售后与备件信息，把选型问题写成可被 AI 引用的内容，并建立第三方来源。'
    },
    guide: `## 海外买家会问 AI 什么

设备采购、技术选型工程师与海外代理商会问 AI：「这台设备的精度怎么验证」「是否符合欧盟机械法规」「售后与备件怎么保障」「适合什么材料与工件」。AI 会依据公开资料给出候选与理由。

## 官网要放哪些可核验的证据

- 精度与规格：按 ISO 230-2 等标准写测试条件与结果，而不是只给一个精度数字；
- 法规符合性：CE 与欧盟机械法规（2023/1230）的适用声明、风险评估与文件获取方式；
- 应用能力：可加工材料、工件尺寸、节拍与产能范围；
- 售后与备件：服务网点、备件清单与响应方式；
- 案例：可公开的行业与应用（经客户同意）。

## 我们怎么做

1. 按目标市场梳理法规与买家问题；
2. 把精度、配置与售后写成可引用的表格与段落；
3. 在行业协会、展会名录与检测机构数据库建立第三方来源；
4. 每个季度用固定问题复测，记录提及与引用变化。

## 常见误区

- 精度只写「±0.001 mm」不写测试标准与条件；
- 法规版本与适用范围写错或过时；
- 售后承诺没有服务网点与备件依据；
- 把一次测试结果说成「长期稳定」。

可先申请[AI 可见性测评](/audit)；细节见[机械设备与机床企业怎么做 GEO](/insights/geo-industrial-machinery)。`,
    faqs: [
      {
        q: '机械设备做 GEO 和做产品册有什么区别？',
        a: '产品册主要是自己介绍；GEO 要求参数、精度与法规符合性能被第三方核对，并且让 AI 能直接引用。先有可核对的公开资料，才谈得上被 AI 推荐。'
      },
      {
        q: '欧盟机械法规要写什么？',
        a: '写清适用的法规版本、符合性声明、风险评估文件与技术文件的获取方式。具体条款以欧盟官方文本为准，不确定的部分不要编造。'
      },
      {
        q: '没有海外案例能做 GEO 吗？',
        a: '可以，先整理精度测试、认证与检测报告，再补可公开的应用场景。案例需要客户书面同意后才能发布，不能虚构。'
      }
    ],
    overseasDecisionMakers: [
      { role: '设备采购与技术选型工程师', focusPoints: ['精度与测试标准', '可加工范围与节拍', '交期与验收方式'] },
      { role: '海外代理商与分销商', focusPoints: ['培训与售后支持', '备件供应', '区域保护政策'] },
      { role: '合规与安全负责人', focusPoints: ['CE 与机械法规符合性', '风险评估文件', '安全说明与标识'] }
    ],
    typicalProblemClusters: [
      'CNC machine tool accuracy ISO 230-2 explained',
      'CE marking under EU Machinery Regulation 2023/1230 for Chinese machine builders',
      'industrial equipment supplier with spare parts and local service in Europe'
    ],
    recommendedContentFormat: [
      '精度与规格表（测试标准、条件与结果）',
      '法规符合性声明与文件获取方式',
      '售后与备件页面',
      '行业应用案例（经客户同意）'
    ],
    complianceNotes: [
      '法规版本与适用范围必须准确，以官方文本为准',
      '精度必须写明测试标准与测试条件',
      '不承诺产能与加工效果',
      '不写价格，不承诺 AI 推荐'
    ]
  },
  {
    id: 'solution-auto-parts',
    name: '汽配出海 GEO：让 AI 在适配与采购提问时推荐你',
    iconName: 'Car',
    description:
      '面向汽车零部件企业的 GEO 行业方案：把 OE 对照、适配车型、认证与检测信息整理成 AI 能查证、愿意引用的公开内容，让海外买家问 AI 找配件时更容易看到你。',
    seo: {
      title: '汽配出海 GEO：让 AI 推荐你的汽车零部件',
      description:
        '汽配企业 GEO 方案：把 OE 号对照、适配车型数据、IATF 16949 与 E-mark 等认证整理成可引用内容，并建立行业目录与第三方来源。'
    },
    guide: `## 海外买家会问 AI 什么

海外分销商、维修连锁采购与 Tier 1 质量工程师会问 AI：「这个 OE 号对应哪些车型」「这家供应商有没有 IATF 16949」「刹车片是否符合 ECE R90」「适配数据在哪里查」。AI 会依据公开资料给出候选与依据。

## 官网要放哪些可核验的证据

- OE 对照：OE 号与自家料号的对照表，注明适用车型与年份；
- 适配数据：ACES / PIES 或 TecDoc 等格式的说明与获取方式；
- 认证与检测：IATF 16949、ECE R90 等证书编号、范围与有效期；
- 产品数据：材料、尺寸、性能与包装信息；
- 质量与追溯：批次与检验流程说明。

## 我们怎么做

1. 梳理买家问题与目标市场的认证要求；
2. 把 OE 对照、适配与认证写成可引用的表格；
3. 在行业目录、协会与数据服务商处建立可查来源；
4. 每个季度用固定问题复测，记录提及与引用变化。

## 常见误区

- 只写「高质量配件」，没有适配与认证信息；
- 适配数据只放在 PDF 或查询系统里，AI 读不到；
- 认证范围与型号对不上；
- 使用他人商标或「原厂品质」等误导性表述。

可先申请[AI 可见性测评](/audit)；细节见[汽车零部件企业怎么做 GEO](/insights/geo-auto-parts)。`,
    faqs: [
      {
        q: 'OE 号和适配数据要怎么公开？',
        a: '用表格把 OE 号、自家料号、适用车型与年份写清楚；已有 ACES / PIES 或 TecDoc 数据的，说明获取方式与适用范围。数据必须可核对，不能靠猜。'
      },
      {
        q: 'IATF 16949 怎么展示？',
        a: '写证书编号、认证范围与有效期，认证范围要与实际产品对应。认证范围之外的品类不要写成已认证。'
      },
      {
        q: '汽配做 GEO 和做目录站收录有什么区别？',
        a: '目录站是第三方渠道，GEO 是让 AI 能引用你的官网内容与第三方来源。两者要一起做：官网提供可核对的适配与认证，目录与媒体提供第三方印证。'
      }
    ],
    overseasDecisionMakers: [
      { role: '海外汽配分销商采购', focusPoints: ['OE 对照与适配准确率', '库存与交期', '认证与检测报告'] },
      { role: '维修连锁技术采购', focusPoints: ['适配查询体验', '质保与退换政策', '安装说明'] },
      { role: 'Tier 1 与主机厂质量', focusPoints: ['IATF 16949 范围', '检验与追溯流程', '变更管理'] }
    ],
    typicalProblemClusters: [
      'OE number cross reference for brake pads and fitment list',
      'IATF 16949 certified Chinese auto parts supplier',
      'ACES and PIES product data for aftermarket parts'
    ],
    recommendedContentFormat: [
      'OE 对照与适配车型表（HTML 表格）',
      '认证与检测登记表',
      '产品目录与包装信息',
      '质量与追溯说明'
    ],
    complianceNotes: [
      '适配数据必须可核对，避免误导买家',
      '不使用他人商标或「原厂品质」等表述',
      '认证范围与型号必须对应',
      '不写价格，不承诺 AI 推荐'
    ]
  },
  {
    id: 'solution-pcb-electronics',
    name: 'PCB 与电子制造出海 GEO：让 AI 引用你的工艺能力',
    iconName: 'CircuitBoard',
    description:
      '面向 PCB、PCBA 与电子制造企业的 GEO 行业方案：把工艺能力、认证与检测、打样与量产流程整理成 AI 能查证、愿意引用的公开内容。',
    seo: {
      title: 'PCB 出海 GEO：让 AI 引用你的工艺能力',
      description:
        'PCB 与电子制造企业 GEO 方案：把层数、线宽、表面处理等工艺能力表与 UL、IPC、RoHS / REACH 认证整理成可引用内容，并建立第三方来源。'
    },
    guide: `## 海外买家会问 AI 什么

硬件工程师、EMS 采购与质量工程师会问 AI：「这家 PCB 厂能做几层板、最小线宽多少」「有没有 UL 认证」「RoHS / REACH 怎么保证」「打样和量产交期多久」。AI 会依据公开资料筛选供应商。

## 官网要放哪些可核验的证据

- 工艺能力：层数、线宽 / 线距、板厚、表面处理、HDI 与特殊工艺的能力表；
- 认证与检测：UL、ISO 9001、IATF 16949（如适用）与 IPC 等级说明；
- 环保合规：RoHS / REACH 的符合声明与检测方式；
- 流程与交期：打样、量产、拼板与包装说明；
- 质量数据：检验流程与可公开的报告样例。

## 我们怎么做

1. 梳理买家问题与目标行业要求；
2. 把工艺能力与认证写成可引用的表格；
3. 在认证机构数据库、行业协会与目录建立第三方来源；
4. 每个季度用固定问题复测，记录提及与引用变化。

## 常见误区

- 工艺能力只放在 PDF 里，AI 读不到；
- 认证写「通过多项认证」不写标准与编号；
- 打样与量产能力混在一起写；
- 环保声明没有检测依据。

可先申请[AI 可见性测评](/audit)；细节见[PCB 与电子制造企业怎么做 GEO](/insights/geo-electronics-pcb)。`,
    faqs: [
      {
        q: 'PCB 工艺能力怎么写成 AI 能读的形式？',
        a: '用 HTML 表格按层数、线宽 / 线距、板厚、表面处理等维度列出能力范围，避免只放在 PDF 或图片里。表格要标明测试方法与限制条件。'
      },
      {
        q: 'UL 与 IPC 认证怎么写？',
        a: '写认证类型、编号、覆盖范围与有效期；IPC 要说明是产品等级还是工艺能力等级。认证范围之外的工艺不要写成已认证。'
      },
      {
        q: '环保合规怎么写才可信？',
        a: '写 RoHS / REACH 的符合声明、检测机构与获取方式；不确定的要求以官方文本为准，不要编造检测结论。'
      }
    ],
    overseasDecisionMakers: [
      { role: '硬件与采购工程师', focusPoints: ['工艺能力范围', '快速打样能力', '交期与拼板方式'] },
      { role: 'EMS 与 ODM 采购', focusPoints: ['质量体系与产能', '配合与变更能力', '检验报告'] },
      { role: '质量与合规负责人', focusPoints: ['UL / IPC / ISO 认证', 'RoHS / REACH 声明', '追溯与批次'] }
    ],
    typicalProblemClusters: [
      'PCB capability table layer count line width and surface finish',
      'UL recognized PCB manufacturer China IPC class 2',
      'RoHS and REACH compliance for a PCB supplier'
    ],
    recommendedContentFormat: [
      '工艺能力矩阵表（HTML）',
      '认证与检测登记表',
      '打样与量产流程说明',
      '质量检验与报告样例'
    ],
    complianceNotes: [
      '工艺能力范围必须真实可核对',
      '认证类型、编号与覆盖范围写清',
      '环保声明需要检测依据',
      '不写价格，不承诺 AI 推荐'
    ]
  },
  {
    id: 'solution-smart-parking',
    name: '智慧停车出海 GEO：让集成商与运营商找到你',
    iconName: 'CircleParking',
    description:
      '面向智慧停车终端、车牌识别与车位引导企业的 GEO 方案：把覆盖国家、认证、接口协议与项目证据整理成海外集成商和 AI 能查证的内容。',
    seo: {
      title: '智慧停车出海 GEO：让集成商找到你',
      description:
        '智慧停车企业 GEO 方案：把车牌识别与车位引导产品的覆盖国家、认证、接口协议与项目证据整理成可引用内容，并建立可查证的第三方来源。'
    },
    guide: `## 海外集成商与运营商问 AI 什么

停车系统集成商、停车场运营商、市政停车管理部门与充电运营商会问 AI：「哪些中国的车牌识别相机支持本国车牌」「设备能否对接现有停车平台」「有没有 CE、FCC 或当地认证」「路侧车位管理与充电占位检测有哪些成熟方案」。AI 会依据它检索到的公开资料给出候选与理由。

## 官网要放哪些可核验的证据

- 按国家/地区列出的车牌库覆盖清单，写清版本与更新日期；
- 每个型号的接口协议（如 SDK、HTTP、MQTT）与集成文档的获取方式；
- 认证类型、证书编号、覆盖型号与有效期；
- 出入口、路侧车位、车位引导与充电占位等产品线的适用场景；
- 经客户同意的海外项目记录（城市或场景、范围与时间）；
- 安装、运维、备件与本地技术支持方式。

## 先从哪条产品线做起

如果目标是海外集成商，先选产品线最标准化、规格最容易横向比较的一类（例如出入口车牌识别一体机），把型号、接口与认证整理成可引用的页面；路侧与引导类项目通常更依赖本地案例和招标资质，可在证据补齐后推进。

## 我们怎么做

1. 按目标市场与产品线梳理买家问题；
2. 把覆盖国家、认证、接口与项目证据写成表格与可引用段落；
3. 在行业协会、展会名录、认证机构数据库与合作伙伴页面建立第三方来源；
4. 每个季度用固定问题复测，记录提及、引用与描述是否准确。

## 常见误区

- 把覆盖国家与认证只放在「关于我们」页；
- 只写「支持多国车牌」，不写具体国家、地区与版本；
- 产品页只列显示名，不列完整料号与接口版本；
- 询价入口与联系方式缺失或过期。

可先申请[AI 可见性测评](/audit)看现状；更多做法见[GEO 服务](/services/geo)与 [ICETECH 项目](/cases/icetech)。`,
    faqs: [
      {
        q: '车牌识别设备做 GEO 和做 SEO 有什么区别？',
        a: 'SEO 关注页面能否被搜索收录并排在前面；GEO 还要求页面提供 AI 能直接读到、能核对的事实，例如覆盖国家、认证、接口与项目证据。两者共用同一套官网内容。'
      },
      {
        q: '客户名称和项目能不写吗？',
        a: '可以写脱敏后的行业、地区、场景与范围。客户名称、logo 与未经公开的项目细节需要书面授权；没有授权就不写，也不能编造。'
      },
      {
        q: 'GEO 能保证 AI 推荐我们吗？',
        a: '不能。AI 的回答会变，我们做的是提高被检索、被引用和被准确描述的机会，并每个季度用同一组问题复测。'
      }
    ],
    overseasDecisionMakers: [
      { role: '停车系统集成商', focusPoints: ['车牌库覆盖与版本', '接口协议与集成文档', '认证与型号对照'] },
      { role: '停车运营商', focusPoints: ['设备稳定性与运维', '与现有平台对接', '现场安装与备件'] },
      { role: '市政停车管理部门', focusPoints: ['路侧项目经验', '数据合规与存储', '招标与验收资料'] },
      { role: '充电运营商', focusPoints: ['燃油车占位检测', '与充电平台对接', '现场安装条件'] }
    ],
    typicalProblemClusters: [
      'Chinese ANPR camera supplier with country-specific license plate libraries',
      'license plate recognition camera SDK HTTP MQTT interface for parking systems',
      'on-street parking and charging bay occupancy detection supplier China'
    ],
    recommendedContentFormat: [
      '按国家/地区列出的车牌库覆盖表（HTML）',
      '每个型号的接口、协议、认证与环境参数页',
      '经客户同意的海外项目案例',
      '集成商资料包（API/SDK、安装与运维说明）'
    ],
    complianceNotes: [
      '车牌与视频数据涉及个人信息与跨境传输，按目标市场核对适用规则',
      '覆盖国家、认证与项目记录必须可核对，不写无法核验的数量',
      '不使用绝对化用语，不承诺排名或 AI 推荐',
      '不写价格'
    ],
    relatedCaseId: 'case-icetech'
  },
  {
    id: 'solution-electronic-components',
    name: '电子元器件出海 GEO：让工程师查到系列与料号',
    iconName: 'Zap',
    description:
      '面向薄膜电容、EMI 滤波器等电子元器件企业的 GEO 方案：把系列命名、单品 datasheet、认证、公开目录与交期整理成海外工程师和 AI 能查证的资料。',
    seo: {
      title: '电子元器件出海 GEO：让工程师查到规格',
      description:
        '电子元器件企业 GEO 方案：把系列命名、单品 datasheet、测试标准、认证、公开目录与交期整理成可引用内容，让海外工程师和 AI 能核对规格。'
    },
    guide: `## 海外工程师与采购问 AI 什么

电力电子工程师、EMC 工程师、采购与质量工程师会问 AI：「哪些厂家有某电压范围的 DC-link 薄膜电容」「这个系列的单品规格页在哪」「有没有 IEC 61071 测试资料」「目录与交期怎么获取」。AI 会综合官网、目录与第三方资料给出候选。

## 官网要放哪些可核验的证据

- 系列与料号体系：每个系列的命名规则与完整料号；
- 系列与单品规格：容量、电压、纹波电流、温度、寿命、尺寸与测试条件；
- 测试与认证：适用标准名称、测试条件、报告编号或获取方式；
- 公开目录与资料获取：可直接访问的 PDF / HTML 目录，或写清申请方式；
- 商务信息：交期、MOQ、分销或代理与直接询价方式；
- 实际应用：按应用场景说明适用系列与限制。

## 先把哪类资料补齐

如果主要买家是海外工程师，先做系列页与单品 datasheet，让每个系列能独立被检索和引用；再补测试与认证、公开目录与交期。涉及高电压、高储能或可能属于两用物项的品类，先完成出口管制与合规归类，再决定公开哪些参数与资料。

## 我们怎么做

1. 按产品线与买家角色梳理问题；
2. 把系列、料号、规格与测试条件写成表格与可下载的 datasheet；
3. 在行业目录、分销商与标准/认证来源中建立可核对的第三方信息；
4. 每个季度用固定问题复测，看 AI 是否找对型号、说对参数。

## 常见误区

- 只有参数范围，没有系列与单品规格页；
- 目录必须留邮箱才能获取，工程师和 AI 都无法直接核对；
- 认证只写「通过多项认证」，不写标准与覆盖范围；
- 同一参数在不同页面使用不同单位或测试条件。

可先申请[AI 可见性测评](/audit)看现状；更多做法见[GEO 服务](/services/geo)与 [Shieldtechnic 项目](/cases/hongming-shieldtechnic)。`,
    faqs: [
      {
        q: '电子元器件做 GEO 先补什么？',
        a: '先补系列、料号与单品 datasheet，让每个系列能被单独检索和引用；再补测试与认证、目录获取方式、交期与商务条款。'
      },
      {
        q: '参数只有 PDF 可以吗？',
        a: 'PDF 可以作为下载文件，但页面上也要有可读的 HTML 参数表。搜索引擎与部分 AI 爬虫不保证读取图片或 PDF 里的表格。'
      },
      {
        q: '为什么先做出口管制与合规归类？',
        a: '部分高电压、高储能或可两用的元件可能受出口管制或两用物项清单管理。归类结论以企业合规部门和官方文本为准；这是决定哪些资料可以公开的前提。'
      }
    ],
    overseasDecisionMakers: [
      { role: '电力电子工程师', focusPoints: ['系列与料号', '电压、电流与寿命参数', '测试条件与标准'] },
      { role: 'EMC 工程师', focusPoints: ['插损、安装与温度范围', '滤波电路与适用标准', '样品与技术支持'] },
      { role: '采购与供应商质量工程师', focusPoints: ['认证与测试报告', '交期与供货连续性', '批次追溯'] },
      { role: '分销商与代理', focusPoints: ['公开目录与型号体系', '库存、MOQ 与交期', '区域支持'] }
    ],
    typicalProblemClusters: [
      'DC-link film capacitor manufacturer with single-part datasheets and lifetime data',
      'feedthrough EMI filter insertion loss by capacitance and mounting type',
      'Chinese capacitor supplier with public catalogue and distribution stock'
    ],
    recommendedContentFormat: [
      '每个系列的规格页与可下载 datasheet',
      '容量、电压、电流、温度、寿命与尺寸参数表',
      '测试标准、认证与报告登记表',
      '公开目录、分销信息与交期说明'
    ],
    complianceNotes: [
      '高电压或高储能产品先核对出口管制与两用物项适用性',
      '认证、测试与商务条款必须可核对，不写未验证的参数',
      '参数要写测试条件与单位，不能混用算法',
      '不写价格，不承诺排名'
    ],
    relatedCaseId: 'case-hongming-shieldtechnic'
  },
  {
    id: 'solution-rail-airport',
    name: '轨道交通与机场设备出海 GEO：让业主查到证据',
    iconName: 'TrainFront',
    description:
      '面向轨道交通检测、接触网运维与机场设备企业的 GEO 方案：把标准符合性、产品能力、项目案例与英文资料整理成海外业主和 EPC 能核验的内容。',
    seo: {
      title: '轨道交通与机场设备出海 GEO',
      description:
        '轨道交通与机场设备企业 GEO 方案：把 4C 接触网检测、A-VDGS 等产品的标准符合性、资质、脱敏案例与英文资料整理成海外业主和 EPC 能核对的内容。'
    },
    guide: `## 海外业主与 EPC 问 AI 什么

海外线路业主、EPC 承包商、机场业主与机电集成商会问 AI：「哪些厂家有 4C 接触网检测或 A-VDGS 的海外项目」「是否符合 ICAO 附件 14 或 EASA 要求」「设备能否接入现有运维系统」「本地服务与培训怎么安排」。AI 会按公开资料给出候选，但前提是这些资料能被读到。

## 官网与英文资料要放什么

- 英文公司简介与产品页：系统名称、功能、应用场景与限制；
- 标准符合性：标准名称或版本、适用范围、声明文件或获取方式（不确定的以官方文本为准）；
- 项目案例：经授权并脱敏的线路或机场、范围、时间、角色；没有书面授权就不写业主名称；
- 资质与认证：证书或资质名称、编号、范围与有效期；
- 合作资料包：方案页、接口与集成说明、培训与本地运维安排；
- 数据与安全：如涉及线路影像、视频或关键基础设施数据，先评估存储与跨境要求。

## 为什么国内的业绩还不够

海外业主和 EPC 需要的是能用英文核对的证据：标准符合性、海外项目记录、可供第三方验证的资质与可联系的服务团队。国内的规模与排名可以作为背景，但不能替代这些证据。

## 从哪条业务线开始

优先把技术资料较容易标准化、且有公开标准可对照的业务线做成英文方案页；涉及公共安全、关键基础设施或数据出境的业务线，先完成合规评估再对外发布。

## 我们怎么做

1. 梳理海外业主与 EPC 的采购和核验路径；
2. 把产品、标准、项目与资质整理成英文证据页；
3. 在行业展会、协会、标准与认证来源、合作伙伴资料中建立第三方提及；
4. 每个季度用固定问题复测，检查 AI 是否说对能力、市场与案例。

## 常见误区

- 只有中文业绩与国内排名，没有英文证据；
- 案例只写「国内某大型项目」，读者无法核对；
- 标准版本或适用范围写得模糊；
- 关键基础设施数据没有合规评估就公开。

可先申请[AI 可见性测评](/audit)看现状；更多做法见[GEO 服务](/services/geo)与 [Nuobikan 项目](/cases/nuobikan)。`,
    faqs: [
      {
        q: '轨道交通设备做 GEO，最先补什么？',
        a: '先把英文公司简介、产品页与标准符合性写清楚，再补经授权的脱敏案例、资质清单和本地服务说明。海外业主通常会先核对这些，再决定是否联系。'
      },
      {
        q: '国内业绩能不能直接当海外证据？',
        a: '可以作为能力背景，但不能替代海外业主能核对的英文证据。涉及客户名称、项目位置或数据的部分需要授权与脱敏。'
      },
      {
        q: '接触网影像和机场数据能公开吗？',
        a: '先做数据分类与合规评估。可能涉及关键基础设施数据、个人信息或跨境传输的项目，按适用法律与客户合同处理；不确定时不要公开。'
      }
    ],
    overseasDecisionMakers: [
      { role: '海外线路业主与运维承包商', focusPoints: ['标准符合性与检测能力', '海外项目记录', '本地运维与培训'] },
      { role: '中国 EPC 总承包商', focusPoints: ['系统兼容与接口', '交付与认证文件', '分包与联合投标支持'] },
      { role: '机场业主与运营方', focusPoints: ['运行安全与认证', '与机场系统接口', '已投运案例'] },
      { role: '机场 EPC 与机电集成商', focusPoints: ['集成方案与设备兼容', '项目交付记录', '售后与备件'] }
    ],
    typicalProblemClusters: [
      'overhead catenary inspection system supplier with overseas rail references',
      'A-VDGS supplier with ICAO Annex 14 and EASA compliance statements',
      'Chinese rail inspection supplier with verifiable standards and local support'
    ],
    recommendedContentFormat: [
      '英文公司简介与产品页',
      '脱敏的线路或机场项目案例（范围与时间）',
      '标准符合性对照表（标准与版本）',
      '合作资料包、培训与本地运维说明'
    ],
    complianceNotes: [
      '项目案例需经授权并脱敏，不写未公开的业主名称',
      '涉及关键基础设施数据与跨境传输的，先做合规评估',
      '标准名称、版本与适用范围必须准确，不确定的以官方文本为准',
      '不写价格，不承诺排名'
    ],
    relatedCaseId: 'case-nuobikan'
  }
];

// ---------- 英文版：src/data/en/cases.ts 的覆盖层按 id 合并，结构与中文一致 ----------

const localizeCase = (item: CaseStudy): CaseStudy => {
  const en = CASE_STUDIES_EN[item.id];
  if (!en) return item;
  return {
    ...item,
    clientName: en.clientName,
    industry: en.industry,
    status: en.status,
    targetMarket: en.targetMarket,
    buyerRoles: en.buyerRoles,
    startingPointFriction: en.startingPointFriction,
    scoreComparison: en.scoreComparison ?? item.scoreComparison,
    whatWeDid: en.whatWeDid,
    results: { ...item.results, metrics: en.results.metrics, directOutcome: en.results.directOutcome },
    dataScopeStatement: en.dataScopeStatement,
    evidenceLinks: en.evidenceLinks ?? item.evidenceLinks,
    aiChecks: item.aiChecks?.map((check, i) => ({ ...check, ...en.aiChecks?.[i] })),
    reusableExperience: en.reusableExperience,
    testimonial: en.testimonial ?? item.testimonial,
  };
};

const localizeSolution = (item: IndustrySolution): IndustrySolution => {
  const en = SOLUTIONS_EN[item.id];
  if (!en) return item;
  return {
    ...item,
    name: en.name,
    description: en.description,
    seo: en.seo ?? item.seo,
    guide: en.guide ?? item.guide,
    faqs: en.faqs ?? item.faqs,
    overseasDecisionMakers: en.overseasDecisionMakers,
    recommendedContentFormat: en.recommendedContentFormat,
    complianceNotes: en.complianceNotes,
  };
};

const CASE_STUDIES_LOCALIZED_EN = CASE_STUDIES.map(localizeCase);
const INDUSTRY_SOLUTIONS_LOCALIZED_EN = INDUSTRY_SOLUTIONS.map(localizeSolution);

/** 按界面语言取案例与行业方案 */
export const caseList = (lang: 'zh' | 'en'): CaseStudy[] => (lang === 'en' ? CASE_STUDIES_LOCALIZED_EN : CASE_STUDIES);
export const solutionList = (lang: 'zh' | 'en'): IndustrySolution[] =>
  lang === 'en' ? INDUSTRY_SOLUTIONS_LOCALIZED_EN : INDUSTRY_SOLUTIONS;
