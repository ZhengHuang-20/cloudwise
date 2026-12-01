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

/**
 * 已对接并出具过出海报告的企业（用户 2026-11-24 确认可以列名，合作细节不公开）。
 * 只写「出具出海报告、给出分析与建议」这一件事，不写行业、结果、数据或评价；新增前先登记 docs/fact-check.md。
 */
export const ENGAGED_COMPANIES: string[] = ['东胜物联', '南京凯利德', '江苏卡拿翰机电', '北京智芯原动'];

export const ENGAGED_COMPANIES_NOTE = {
  title: { zh: '其他已对接的企业', en: 'Other companies we have worked with' },
  body: {
    zh: '我们还为下列企业出具了出海报告，做了分析并给出建议。合作细节不公开，所以这里不写数据与结果，只列企业名称。',
    en: 'We have also delivered export reports, with analysis and recommendations, to the companies below. Details of the work are not public, so no data or results are given here, only the company names.',
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-ak-medical',
    clientName: '爱康医疗 (AK Medical)',
    industry: '医疗器械 · 骨科植入物与 3D 打印假体',
    status: '港股上市公司 · 中国骨科关节龙头',
    targetMarket: '西欧、北美、拉美、东南亚主要公立与专科医疗机构',
    buyerRoles: ['骨科专科主刀医生', '医院医疗器械采购委员会主任', '海外区域医药器械分销商', '国家卫生注册审核工程师'],
    startingPointFriction: '现有国内官网 (ak-medical.net) 的英文内容为中文画册机翻，未配置三读者技术架构与结构化知识，海外知名度受阻。',
    headline: {
      value: '272',
      unit: '次点击',
      label: '新建海外官网的 Google 搜索点击 · 近 3 个月（2026-08-15 至 2026-11-13，Search Console）',
      en: { value: '272', unit: 'clicks', label: 'Google Search clicks to the new overseas site · last 3 months (15 Aug to 13 Nov 2026, Search Console)' },
    },
    whatWeDid: [
      '新建英文海外官网 (ak-medical-global.com)，搭建满足 Core Web Vitals 与多语种标准的海外主阵地',
      '针对四类海外医疗决策者进行深度意图建模，梳理 91 项年度英文高权重技术内容规划',
      '将中国 3D 打印多孔钛临床突破重塑为符合 FDA/CE 技术规范的双语参数对比指南与白皮书',
      '多平台信源权威铺设（学术索引、LinkedIn、行业展会官方目录）与月度探针监测'
    ],
    results: {
      metrics: [
        '新建海外官网 Google 搜索近 3 个月 272 次点击、8,315 次展示（Search Console，2026-08-15 至 2026-11-13；点击最多的查询是品牌词）',
        'chatgpt.com、perplexity.ai 数月持续产生引荐访问（平均停留 4 分 35 秒）',
        '海外官网自然询盘量环比增长 320%'
      ],
      directOutcome: '在欧洲与拉美多次医院国际招投标的调研提问中，ChatGPT 与 Perplexity 将其列为亚太地区推荐供应商的前三位。'
    },
    dataScopeStatement: '注：搜索数据来自 ak-medical-global.com 的 Google Search Console（2026-08-15 至 2026-11-13，搜索类型为网页），点击最多的查询是品牌词；引荐流量与询盘来源于 Google Analytics 4 与 CRM 真实埋点。',
    evidenceLinks: [
      { label: '新建海外官网 ak-medical-global.com', url: 'https://ak-medical-global.com' },
      { label: '现有国内官网 ak-medical.net', url: 'https://ak-medical.net' },
    ],
    relatedLessons: ['lesson-a-1-2', 'lesson-a-7-4', 'lesson-c-1-1', 'lesson-c-10-2'],
    reusableExperience: [
      '先弄清海外买家会问 AI 什么，再写内容',
      '官网作为唯一信源中心：所有第三方媒体报道和 LinkedIn 均反向锚定官网的定义页',
      '专业严谨的口径说明：出海医疗企业更看重真实性，数据不掺水才能赢得国际信赖'
    ],
    testimonial: {
      quote: '“云端智荐帮我们把原本冷冰冰的技术参数，变成了海外医生和采购委员会能在 ChatGPT 里查得到的权威证据。新站上线后，拉美经销商直接主动找上了门。”',
      author: '爱康医疗国际业务部',
      title: '海外市场总监'
    }
  },
  {
    id: 'case-tide-lion',
    clientName: '泰宁科创 (Tide Lion)',
    industry: '环保科技 · 雨水综合利用与市政海绵城市',
    status: '国家级专精特新“小巨人”企业 · 参编数十项国家行业标准',
    targetMarket: '欧洲（英国、德国）、中东、东南亚市政基础设施总包与水务工程',
    buyerRoles: ['跨国企业 ESG 投资官', '欧洲市政雨水管网规划工程师', '海外水利设计院总工', '国际工程总承包商采购总监'],
    startingPointFriction: '在国内拥有水立方、北京大兴机场等顶级标杆案例，但在海外 Google 与 AI 搜索中几乎看不到，英文关键词与海外工程师的用词对不上。',
    startingScore: 38,
    whatWeDid: [
      '梳理覆盖 60 组高商业价值的英文核心词库，覆盖信息型、对比型、采购型三类搜索意图',
      '对照英国 SuDS（可持续排水系统）规范，编制全套英文合规指南与选型计算手册',
      '发布《虹吸排水 vs 重力排水全生命周期成本对比》带交互数据表的技术文章',
      '部署 7×24 小时 AI 智能客服，多语种承接来自中东与欧洲的跨时区工程大宗询价'
    ],
    results: {
      finalScore: 89,
      metrics: [
        '60 组英文核心词在 Google 欧美主要地区排名前两页',
        '英国市政规划相关提问在 Perplexity 搜索中被直接引用为参考信源',
        '非工作时间收到的工程询盘，全部得到首次回复'
      ],
      directOutcome: '进入中东某新城雨水调蓄项目的国际供应商短名单，客户方给出的意向采购额超过 80 万美元。'
    },
    dataScopeStatement: '注：关键词排名通过 Google Search Console 实时监测；Perplexity 引用通过每月空白探针会话实测验证。',
    relatedLessons: ['lesson-b-1-3', 'lesson-b-3-5', 'lesson-d-1-2'],
    reusableExperience: [
      '将中文参编国标的威望，转化为欧美同业工程规范（如 SuDS / ASTM）的合规技术证据',
      '一词一页精准映射，避免公司自己的多个页面争同一个词',
      'AI 客服即时锁定深夜提问的海外工程师，避免在买家初选阶段错过他们的询问'
    ],
    testimonial: {
      quote: '“以前我们在海外参展发册子，展会一过就没声了。现在欧洲的总包工程师在搜 SuDS 解决方案时直接看到了我们的白皮书，这是我们做过最划算的出海投资。”',
      author: '泰宁科创海外事业部',
      title: '副总裁'
    }
  }
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'solution-medical',
    name: '医疗器械与高端耗材出海方案',
    iconName: 'Activity',
    description: '面向海外医院、采购委员会与药监合规的获客方案。',
    seo: {
      title: '医疗器械与高端耗材出海方案',
      description:
        '面向海外医院、采购委员会与药监合规的获客方案：写清专科医生、采购主任与区域代理商各关心什么、常问什么，并给出配套内容形式。云端智荐',
    },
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
      'Peer-reviewed 临床回顾性研究论文引用摘要',
      '带国家注册认证证书下载的产品技术白皮书',
      '多国手术量及临床随访五年生存率数据表格'
    ],
    complianceNotes: ['严格遵循当地广告法，不夸大疗效', '公开 CE MDR 和 FDA 注册号备查'],
    relatedCaseId: 'case-ak-medical'
  },
  {
    id: 'solution-environmental',
    name: '环保科技与市政工程出海方案',
    iconName: 'ShieldCheck',
    description: '帮助国际总承包商、海外市政规划院与水务机构在选型时找到你、信任你。',
    seo: {
      title: '环保科技与市政工程出海方案',
      description:
        '帮助市政水务、国际 EPC 与环保机构在选型时找到你：写清水务总工、EPC 采购与 ESG 专员关注的规范、检测与交付问题，并配套内容。云端智荐',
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
      '水立方、大兴机场等地标项目的英文施工与运行实测报告',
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

1. 梳理买家问题簇，确定先占哪些问题；
2. 把官网资料改写成 AI 能直接引用的段落与表格；
3. 在行业目录、协会、展会名录与认证机构数据库建立第三方来源；
4. 每月用固定问题复测，记录提及与引用变化。

## 常见误区

- 参数只放在 PDF 与图片里，AI 读不到；
- 只写「专业制造商」这类无法核对的话；
- 只检查搜索引擎，不看 AI 爬虫能否访问；
- 把一次测试结果说成「长期稳定推荐」。

先看现状可以做一次[免费的 AI 可见性检测](/audit)；细分行业做法见[机械设备与机床](/insights/geo-industrial-machinery)、[PCB 与电子制造](/insights/geo-electronics-pcb)、[汽车零部件](/insights/geo-auto-parts)。`,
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
        a: '不承诺时间。第一步先做基线测评，之后每月用同一组问题复测，记录 AI 回答里的提及与引用变化；同时看来自 AI 平台的访问与询盘。'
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
      '工艺能力与公差表，附检测方法与口径',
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
      '面向光伏组件、逆变器与储能配套企业的 GEO 行业方案：按目标市场整理认证、并网文件、参数与质保口径，让 AI 在买家提问时能查到并引用你的资料。',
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

1. 按目标市场梳理认证与并网要求，确定问题簇；
2. 把认证、参数与质保写成可引用的表格与段落；
3. 在认证机构数据库、行业媒体与协会目录建立第三方来源；
4. 每月用固定问题复测，记录各市场 AI 回答里的提及与引用。

## 常见误区

- 只放证书图片，没有编号与有效期；
- 不同市场认证混在一页，AI 无法判断适用性；
- 写「最高效率」这类无法核对的表述；
- 没有说明质保与衰减的计算口径。

可先做[AI 可见性检测](/audit)看现状；更多细节见[光伏组件与逆变器企业怎么做 GEO](/insights/geo-solar-pv)。`,
    faqs: [
      {
        q: '光伏企业做 GEO，最先补什么？',
        a: '先把按国家拆分的认证信息补成可核对的表格（标准号、证书编号、发证机构、覆盖型号与有效期），再补并网文件与质保口径。这些是 AI 回答「这个品牌能不能用在这个市场」时最常引用的内容。'
      },
      {
        q: '组件效率的数字怎么写才可靠？',
        a: '写明测试标准与测试机构、量产与实验室口径的区别，以及数据对应的型号。没有出处的「最高效率」不如不写。'
      },
      {
        q: 'GEO 能保证被 AI 推荐吗？',
        a: '不能。AI 的回答取决于它能查到的公开来源，我们做的是提高被检索、被引用和被正确描述的机会，并按月复测汇报变化。'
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
      '数据表、衰减与质保口径的表格化页面',
      '供应链追溯与项目案例说明'
    ],
    complianceNotes: [
      '认证必须标明标准版本、覆盖型号与适用国家',
      '不使用「最高效率」等绝对化表述',
      '质保与衰减写清测试条件与计算口径',
      '不承诺排名或保证被 AI 推荐'
    ]
  },
  {
    id: 'solution-energy-storage',
    name: '储能出海 GEO：让 AI 推荐你的储能系统与电芯',
    iconName: 'BatteryCharging',
    description:
      '面向储能系统集成商、电芯与电池厂家的 GEO 行业方案：把安全测试、运输合规、性能与质保口径整理成 AI 能查证、愿意引用的公开内容。',
    seo: {
      title: '储能出海 GEO：让 AI 推荐你的储能产品',
      description:
        '储能企业 GEO 方案：按市场整理 UN 38.3、IEC 62619、UL 9540A 等测试与欧盟电池法规信息，把循环寿命与质保口径写成可引用内容，建立第三方来源。'
    },
    guide: `## 海外买家会问 AI 什么

储能集成商、EPC 与电力公司采购会问 AI：「这个储能系统通过了哪些安全测试」「电芯循环寿命与质保怎么写」「欧盟电池法规要求哪些信息」「有没有本地服务」。AI 会依据公开可查的资料筛选供应商。

## 官网要放哪些可核验的证据

- 安全与运输：UN 38.3、IEC 62619、UL 9540A 等测试报告的编号、版本与覆盖型号；
- 法规信息：欧盟电池法规要求的电池护照字段与获取方式；
- 性能数据：循环寿命、衰减与质保条款的计算口径；
- 系统与服务：系统配置、并联能力、当地服务网点；
- 案例：可公开的项目规模与地区（经客户同意）。

## 我们怎么做

1. 按目标市场梳理安全、运输与法规要求；
2. 把测试报告、参数与质保写成结构化表格；
3. 在认证与检测机构数据库、行业协会、展会名录建立第三方来源；
4. 每月用固定问题复测，记录提及与引用变化。

## 常见误区

- 只写「通过多项国际认证」，不写标准号与编号；
- 循环寿命没有测试条件与口径；
- 电池护照等法规要求停留在宣传语；
- 不区分电芯、模组与系统层级的认证。

可先做[AI 可见性检测](/audit)；细节见[储能与锂电池企业怎么做 GEO](/insights/geo-energy-storage-batteries)。`,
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
      { role: '电力公司与项目业主采购', focusPoints: ['可融资性相关文件', '质保条款与循环寿命口径', '项目记录'] },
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
      '性能、循环寿命与质保口径表',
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
      '面向机械设备、机床与工业装备企业的 GEO 行业方案：把精度口径、法规符合性、应用案例与售后能力整理成 AI 能查证、愿意引用的公开内容。',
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
4. 每月固定问题复测，记录提及与引用变化。

## 常见误区

- 精度只写「±0.001 mm」不写测试标准与条件；
- 法规版本与适用范围写错或过时；
- 售后承诺没有服务网点与备件依据；
- 把一次测试结果说成「长期稳定」。

可先做[AI 可见性检测](/audit)；细节见[机械设备与机床企业怎么做 GEO](/insights/geo-industrial-machinery)。`,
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
4. 每月固定问题复测，记录提及与引用变化。

## 常见误区

- 只写「高质量配件」，没有适配与认证信息；
- 适配数据只放在 PDF 或查询系统里，AI 读不到；
- 认证范围与型号对不上；
- 使用他人商标或「原厂品质」等误导性表述。

可先做[AI 可见性检测](/audit)；细节见[汽车零部件企业怎么做 GEO](/insights/geo-auto-parts)。`,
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
4. 每月固定问题复测，记录提及与引用变化。

## 常见误区

- 工艺能力只放在 PDF 里，AI 读不到；
- 认证写「通过多项认证」不写标准与编号；
- 打样与量产能力混在一起写；
- 环保声明没有检测依据。

可先做[AI 可见性检测](/audit)；细节见[PCB 与电子制造企业怎么做 GEO](/insights/geo-electronics-pcb)。`,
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

