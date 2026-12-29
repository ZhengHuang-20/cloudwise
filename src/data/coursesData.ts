import { COURSE_COUNT_CN } from '../lib/features';
import { courseA } from './en/courseA';
import { courseB } from './en/courseB';
import { courseC } from './en/courseC';
import { courseD } from './en/courseD';
import { pathsEn } from './en/paths';
import type { CourseEn, LessonEn } from './en/types';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleIndex: number;
  title: string;
  summary: string; // 一句话直答
  durationMinutes: number;
  conceptContent: string;
  diagrams?: {
    title: string;
    caption: string;
    type: 'comparison' | 'flowchart' | 'radar' | 'architecture';
    data: any;
  };
  caseSnippet?: {
    company: string;
    title: string;
    description: string;
  };
  misconceptions: string[];
  executiveTakeaway: string; // 决策者要点
  videoUrl: string; // 课程视频，放在 public/videos/<课程字母>/ 下
  quiz?: QuizQuestion[];
  exercise?: {
    title: string;
    description: string;
    inputPlaceholder: string;
    outputKey: string;
    actionLabel: string;
  };
  nextStep: {
    label: string;
    actionType: 'lesson' | 'tool' | 'configurator' | 'booking';
    targetId: string;
  };
}

export interface CourseModule {
  index: number;
  name: string;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  code: 'A' | 'B' | 'C' | 'D';
  title: string;
  subtitle: string;
  targetAudience: string;
  totalModules: number;
  durationHours: number;
  relatedService: string;
  frictionPoint: '看不懂' | '搜不到' | '不敢信' | '没人回';
  heroCase: string;
  // 配套工具：目前只有首页的 AI 可见性测评，没有合适工具的课程不设
  relatedTool?: {
    id: string;
    name: string;
    type: string;
  };
  executiveModuleSummary: string;
  modules: CourseModule[];
}

export interface RoleLearningPath {
  id: string;
  title: string;
  targetRole: string;
  durationText: string;
  description: string;
  endGoal: string;
  featuredLessonIds: string[];
  recommendedToolId: string;
}

export const COURSES: Course[] = [
  {
    id: 'course-a-global-site',
    code: 'A',
    title: '独立站建站——一个网站，同时写给买家、Google 和 AI',
    subtitle: '学完能独立规划一个外贸独立站：写给谁、放哪些页面、达到哪些技术标准、上线后看哪些数据。',
    targetAudience: '出海企业决策者、外贸总监、技术负责人',
    totalModules: 8,
    durationHours: 12,
    relatedService: '外贸独立站',
    frictionPoint: '看不懂',
    heroCase: '爱康医疗海外新官网 (ak-medical-global.com)',
    relatedTool: {
      id: 'tool-ai-visibility',
      name: 'AI 可见性测评',
      type: 'ai_visibility',
    },
    executiveModuleSummary: '建站不是套模板，而是海外获客的第一数据资产。网站要同时给买家、Google 和 AI 看，上线时就按收录和询盘的要求搭好。',
    modules: [
      {
        index: 1,
        name: 'M1 认知：独立站是你自己的海外网站',
        description: '弄清独立站、平台店铺与“电子画册”官网的本质差异',
        lessons: [
          {
            id: 'lesson-a-1-1',
            moduleIndex: 1,
            title: '1.1 独立站、平台店铺、“电子画册”官网有什么区别',
            summary: '平台店铺借流量难留存，电子画册自说自话；独立站是客户资料留在你自己手里，各渠道的询盘都接到这里。',
            durationMinutes: 15,
            conceptContent: `传统外贸企业出海常陷入两大误区：一是完全依赖阿里巴巴国际站等第三方平台，受制于规则变动且客户资产无法沉淀；二是把中文宣传册机械翻译成英文放上网，做成无人问津的“僵尸画册”。\n\n真正的现代独立站具有三大不可替代的价值：\n1. 客户数据自主可控：每一个海外访客的浏览偏好、表单询盘均完整归属于企业私域。\n2. 适配海外B2B采购流程：海外大型买家（采购经理、工程师）在下单前平均查阅 7-10 份技术规格与案例，独立站是支撑决策的唯一权威资料。\n3. Google 与 AI 的唯一实体映射：缺乏独立站的品牌无法在 Google 与 ChatGPT 等大模型中建立被认证的知识图谱实体。`,
            misconceptions: [
              '认为做独立站就是找建站公司套个 WordPress 模板，花两三千块钱就行。',
              '把中文画册直接机翻成英文放上去，忽视了海外技术规范和度量衡差异。',
              '只看页面“好不好看”，忽视了加载速度、移动端体验和结构化代码。'
            ],
            executiveTakeaway: '外贸独立站是投资而非成本。它是企业出海所有流量（SEO、GEO、展会、广告）的最后都要落到的地方。',
            videoUrl: '/videos/a/a-1-1.mp4',
            quiz: [
              {
                question: '现代海外外贸独立站的核心定位是什么？',
                options: [
                  '仅用于展会上发名片时让客户看一眼',
                  '同时写给海外买家、Google 与 AI 的自己的获客网站',
                  '完全照搬中文官网的英文机翻镜像',
                  '替代销售员的一切人工接待工作'
                ],
                correctIndex: 1,
                explanation: '现代外贸独立站必须同时满足海外买家的采购决策、Google 的索引抓取与 AI 大模型的答案推荐，这样才接得住各个来源的询盘。'
              }
            ],
            exercise: {
              title: '自查您的企业当前官网属于哪一类',
              description: '输入您现有的官网网址或核心产品，评估属于“僵尸画册”还是“获客阵地”',
              inputPlaceholder: '例如：www.mycompany.com 或 医疗骨科植入耗材',
              outputKey: 'site_nature_evaluation',
              actionLabel: '一键评估',
            },
            nextStep: {
              label: '进入 1.2 为什么一个网站要同时给买家、Google 和 AI 看',
              actionType: 'lesson',
              targetId: 'lesson-a-1-2'
            }
          },
          {
            id: 'lesson-a-1-2',
            moduleIndex: 1,
            title: '1.2 为什么一个网站要同时给买家、Google 和 AI 看',
            summary: '人类买家需要信任证据与采购逻辑，Google 依靠结构清晰的语义索引，而 AI 大模型需要有定义、有数据、有结构的知识实体。',
            durationMinutes: 18,
            conceptContent: `在 2026 年的今天，海外采购的链路已经发生根本性重塑：\n- 读者 1：人类买家（工程师与采购总监）——他们带着具体参数、交付期和认证合规需求而来，需要立刻看到参数表、工程案例与防伪资质。\n- 读者 2：Google 搜索引擎——需要清晰的 H1/H2 层次、Schema 结构化标记、Canonical 规范标签和极速的 Core Web Vitals 性能。\n- 读者 3：AI 问答模型（ChatGPT, Perplexity, Gemini）——依靠抓取公开的高价值定义、数值表格与 FAQ 来组织答案。如果你没有在网站上清晰定义自己的品类，AI 就会在答案中忽视你！`,
            misconceptions: [
              '认为网站写得越花哨、动效越多越能吸引海外买家，结果拖慢加载速度，AI 爬虫完全读不到内容。',
              '只顾堆砌关键词骗搜索引擎，买家进来看不懂，很快就离开。'
            ],
            executiveTakeaway: '在设计网站前，必须把买家、Google 和 AI 的需求映射到每个模块：产品页给买家参数，代码底层给 Google 结构，定义与 FAQ 喂给 AI。',
            videoUrl: '/videos/a/a-1-2.mp4',
            quiz: [
              {
                question: 'AI 大模型（如 ChatGPT / Perplexity）在评估一个独立站时最青睐什么样的内容形态？',
                options: [
                  '全由大幅无文字海报图片构成的幻灯片',
                  '有明确概念定义、有实测数值表格、有问句式 FAQ 的结构化文本',
                  '加了复杂 JavaScript 加密且阻止爬虫访问的页面',
                  '复制维基百科的大段无关文字'
                ],
                correctIndex: 1,
                explanation: '大模型基于检索增强生成 (RAG) 和预训练权重，对有定义、有数据、有问答结构的知识有极高的引用亲和度。'
              }
            ],
            nextStep: {
              label: '免费评估官网出海就绪度',
              actionType: 'tool',
              targetId: 'tool-ai-visibility'
            }
          },
          {
            id: 'lesson-a-1-4',
            moduleIndex: 1,
            title: '1.4 决策者篇：投入、周期与验收',
            summary: '搞懂外贸独立站的投入构成、2-3个月的交付节奏与5大客观验收标准，老板花15分钟即可做出决定。',
            durationMinutes: 12,
            conceptContent: `老板做独立站最关心的三件事：\n1. 投入花在哪：专业建站的主要投入不在敲代码，而在“海外买家画像调研”、“英文行业母语级内容与技术文档改写”以及“Core Web Vitals 海外 CDN 架构部署”。\n2. 周期多久：标准交付周期为 8~12 周。前期 3 周做买家建模与内容梳理，中期 4 周做前后端开发与多语种部署，后期 3 周做技术 SEO 联调、AI 爬虫通道与表单打通。\n3. 如何验收：不要用主观的“好看不好看”验收，必须看客观指标：Google PageSpeed 评分 > 85、Schema 结构化校验零错误、海外主要节点加载 < 2.5 秒、表单自动入库 CRM。`,
            misconceptions: [
              '追求几天上线的快速建站，结果交付的是漏洞百出的模板站，半年后收录仅个位数。',
              '把验收标准完全寄托在老板个人的主观视觉审美上，忽视了海外采购商的阅读习惯。'
            ],
            executiveTakeaway: '以工程化、数据化的交付物指标进行验收，确保独立站上线当天即可开始被 Google 与 AI 有效抓取。',
            videoUrl: '/videos/a/a-1-4.mp4',
            nextStep: {
              label: '打开方案规划查看建站周期',
              actionType: 'configurator',
              targetId: 'configurator'
            }
          }
        ]
      },
      {
        index: 7,
        name: 'M7 数据看板：看懂出海官网的核心指标',
        description: '从访客、跳出率、ChatGPT 引荐量到询盘转化，读懂获客仪表盘',
        lessons: [
          {
            id: 'lesson-a-7-4',
            moduleIndex: 7,
            title: '7.4 案例：用爱康医疗海外站的数据看懂获客指标',
            summary: '以爱康医疗新建海外官网的 Google Search Console 数据为例，看懂点击、展示、点击率、平均排名与品牌词口径，再说明 AI 平台带来的访问该怎么记录。',
            durationMinutes: 20,
            conceptContent: `以下数据来自爱康医疗新建海外官网 ak-medical-global.com 的 Google Search Console（2026-08-15 至 2026-11-13，搜索类型：网页），依据客户提供的截图：\n1. 近 3 个月 272 次点击、8,315 次展示，平均点击率 3.3%，平均排名 8。\n2. 点击最多的查询是品牌词：ak medical（60 次点击、1,882 次展示）、ak medical china（12 次点击、126 次展示）。汇报时要写明这些点击主要来自品牌词，不能说成非品牌词排名。\n3. 来自 chatgpt.com、perplexity.ai 等 AI 平台的访问，要在 GA4 的引荐来源（或单独建的「AI 助手」渠道组）里记录，写清时间段和基数后再和其他渠道比较。没有截图和口径的数字，不写进报告。`,
            caseSnippet: {
              company: '爱康医疗 (港股上市)',
              title: '新建海外官网近 3 个月 272 次 Google 搜索点击',
              description: '数据来自 ak-medical-global.com 的 Search Console，点击最多的是品牌词；报告里写清时间段、搜索类型与品牌词口径。'
            },
            misconceptions: [
              '看数据只看 PV 和 UV，不看来源渠道质量与真实询盘转化率。'
            ],
            executiveTakeaway: '合格的外贸独立站必须自带数据透明看板，每一条来自 Google 或 ChatGPT 的访问都清晰可溯源。',
            videoUrl: '/videos/a/a-7-4.mp4',
            nextStep: {
              label: '预约 30 分钟深度诊断会',
              actionType: 'booking',
              targetId: 'booking'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-b-seo',
    code: 'B',
    title: 'SEO——让海外买家在 Google 里找到你',
    subtitle: '看懂并管理一个外贸 SEO 项目：Google 标准、关键词映射、E-E-A-T 质量框架与效果衡量。',
    targetAudience: '外贸总经理、海外市场总监、出海品牌运营',
    totalModules: 8,
    durationHours: 11,
    relatedService: '谷歌 SEO',
    frictionPoint: '搜不到',
    heroCase: '泰宁科创 60 组英文核心词库与 SuDS 英国规范',
    relatedTool: {
      id: 'tool-ai-visibility',
      name: 'AI 可见性测评',
      type: 'ai_visibility',
    },
    executiveModuleSummary: 'SEO 不只是排关键词，更是 GEO 的底层知识通道。通过 E-E-A-T 权威信号与主题内容集群，构筑长期不灭的自然获客壁垒。',
    modules: [
      {
        index: 1,
        name: 'M1 认知：搜索引擎如何工作与分工',
        description: '抓取、索引、排序与海外买家的搜索心理',
        lessons: [
          {
            id: 'lesson-b-1-3',
            moduleIndex: 1,
            title: '1.3 SEO、付费广告与 GEO 的关系',
            summary: '付费广告停投即归零；SEO 是打底的持续公域资产；GEO 是基于搜索索引的终极推荐，三者协同形成获客漏斗。',
            durationMinutes: 16,
            conceptContent: `传统外贸获客往往过度依赖 Google Ads 关键词竞价，单次点击费用逐年高涨，一旦停止预算流量瞬间断崖。而 SEO 沉淀的是企业数字资产的自然权威，Google 收录的每一篇技术文章都在持续产生长尾复利。\n\n更为关键的是：今天主流 AI（如 Google AI Overview、Perplexity、ChatGPT Search）的答案生成，底层正是建立在对 Google 已经抓取并信任的高权重索引网页的实时检索！没有健康的 SEO 基础，GEO 推荐就是空中楼阁。`,
            misconceptions: [
              '以为做 SEO 就是找印度外包团队刷外链、堆砌关键词，结果被 Google 算法惩罚降权。',
              '把 SEO 和 GEO 对立起来，不知道 SEO 的技术基础正是 GEO 的燃料。'
            ],
            executiveTakeaway: '把 SEO 预算视为数字固定资产投资，SEO 为全站建立被 Google 索引的通行证，直接支撑后续的 GEO 推荐。',
            videoUrl: '/videos/b/b-1-3.mp4',
            quiz: [
              {
                question: '为什么说“SEO 是出海 GEO 的底层通道”？',
                options: [
                  '因为 SEO 见效比 GEO 快很多',
                  '因为大模型进行实时联网检索（如 ChatGPT Search / Perplexity）高度依赖被主流搜索引擎收录的高权重网页',
                  '因为 Google 和 OpenAI 是同一家公司',
                  '因为外贸买家只在 Google 搜索，从不使用 AI'
                ],
                correctIndex: 1,
                explanation: '大模型的检索增强机制依赖公开网页的高质量索引，健康的 SEO 结构化数据是让 AI 顺利抓取引用的先决条件。'
              }
            ],
            nextStep: {
              label: '进入 3.5 泰宁科创 60 组核心词案例',
              actionType: 'lesson',
              targetId: 'lesson-b-3-5'
            }
          }
        ]
      },
      {
        index: 3,
        name: 'M3 关键词体系与内容集群',
        description: '从买家搜索意图推出核心词、长尾词与问题词体系',
        lessons: [
          {
            id: 'lesson-b-3-5',
            moduleIndex: 3,
            title: '3.5 案例：泰宁科创 60 组英文核心词体系搭建全过程',
            summary: '从中文雨水收集产品线，到精准映射欧美市政工程工程师习惯的 60 组高商业价值英文词库。',
            durationMinutes: 22,
            conceptContent: `泰宁科创是一家做雨水综合利用与海绵城市的企业，在出海初期曾直接将“雨水模块”、“渗透井”字面翻译为 Rainwater Module，在海外搜索量极低且不符合工程惯例。\n\n云端智荐团队为其进行了深度买家意图重构：\n1. 词系归类：将词库分为信息型（What is SuDS compliance?）、对比型（Siphon drainage vs Gravity drainage cost comparison）、采购型（Stormwater attenuation tank manufacturer supplier）。\n2. 落地页一词一页映射：绝不让多个内部页面互相争抢相同关键词。\n3. 结合英国与欧盟规范：专门围绕 SuDS（可持续排水系统）撰写权威合规技术指引，让国际总包方直接按图索骥。`,
            caseSnippet: {
              company: '泰宁科创 (Tide Lion)',
              title: '60 组英文核心词：按欧美市政工程师的用词重建词库',
              description: '把国内工程经验整理成对照英国 SuDS 规范与 ASTM 标准、海外工程师能核对的英文技术资料。'
            },
            misconceptions: [
              '用机器翻译软件直接翻关键词，忽视了欧美工程师行业内部的标准技术代号。'
            ],
            executiveTakeaway: '关键词不是拍脑袋想的，必须来源于海外买家的真实采购意图与当地工程技术规范。',
            videoUrl: '/videos/b/b-3-5.mp4',
            nextStep: {
              label: '预约诊断，规划贵司的核心词体系',
              actionType: 'booking',
              targetId: 'booking'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-c-geo',
    code: 'C',
    title: 'GEO 优化培训——让 AI 在答案里说出你的名字',
    subtitle: 'GEO 优化培训课：AI 如何挑选供应商、如何衡量你在 AI 里的位置、如何按六步闭环持续改进，以及怎么自己做一次基线检测。',
    targetAudience: '出海企业决策者、市场总监、外贸业务掌门人',
    totalModules: 10,
    durationHours: 14,
    relatedService: 'GEO 优化',
    frictionPoint: '不敢信',
    heroCase: '爱康医疗新建海外官网：近 3 个月 272 次 Google 搜索点击',
    relatedTool: {
      id: 'tool-ai-visibility',
      name: 'AI 可见性测评',
      type: 'ai_visibility',
    },
    executiveModuleSummary: '买家的第一站正在从搜索框迁移到 AI 对话框。做 GEO 就是提高你出现在 ChatGPT、Perplexity 和 Gemini 给出的 3~5 个供应商名字里的机会。',
    modules: [
      {
        index: 1,
        name: 'M1 认知：从搜索框到 AI 对话框的巨变',
        description: '海外买家采购行为的代际变迁与大模型工作机理',
        lessons: [
          {
            id: 'lesson-c-1-1',
            moduleIndex: 1,
            title: '1.1 买家的第一站在变：从翻看几十个网页到直接问 AI 要名单',
            summary: '过去买家在搜索结果里点开 10 个网页慢慢筛选，现在 AI 直接综合全网给出 3-5 个推荐供应商及理由。如果不在答案里，问 AI 的买家就可能看不到你。',
            durationMinutes: 18,
            conceptContent: `越来越多的欧美 B2B 采购决策者在立项调研初期，会直接向 ChatGPT、Perplexity 或 Gemini 提问，例如：“推荐 3 家具备 CE/FDA 认证的亚太骨科植入物供应商”。\n\nAI 在生成回答时，不会展示数千条蓝色链接，而是直接输出一段凝练的段落与对比表格。这意味着：\n- 过去排在 Google 第 8 名可能还有几百次点击；\n- 今天如果 AI 没有在生成的 3 个名字里提到你，潜在客户在一开始就不知道你的存在。这就是出海企业面临的“搜不到、不敢信”断点。`,
            misconceptions: [
              '认为 AI 只是玩具，严肃的工业品或医疗器械海外大客户不可能用 AI 寻找供应商。',
              '以为在自己网站上挂几篇 AI 自动生成的洗稿文章就算是做了 GEO。'
            ],
            executiveTakeaway: 'GEO 是出海企业未来 3-5 年最大的结构性红利。越早建立在各大 AI 知识库中的权威资料引用，护城河越深。',
            videoUrl: '/videos/c/c-1-1.mp4',
            quiz: [
              {
                question: '面对海外买家向 AI（如 ChatGPT / Perplexity）直接提问推荐供应商的趋势，出海企业最核心的应对策略是？',
                options: [
                  '继续在传统 B2B 黄页上大量花钱做横幅广告',
                  '实施 GEO（生成式引擎优化），构建高权重证据链与权威的第三方资料引用',
                  '完全封锁自己的网站不让任何爬虫抓取',
                  '花钱雇水军去各大论坛刷好评'
                ],
                correctIndex: 1,
                explanation: 'GEO 核心在于通过结构化证据、决策者建模、权威的第三方资料铺设，让大模型在检索比对时有理有据地推荐你的品牌。'
              }
            ],
            nextStep: {
              label: '提交 AI 可见性测评申请',
              actionType: 'tool',
              targetId: 'tool-ai-visibility'
            }
          },
          {
            id: 'lesson-c-1-2',
            moduleIndex: 1,
            title: '1.2 GEO 是什么：与 SEO 的区别与联系',
            summary: 'SEO 的目标是排进搜索结果列表前列；GEO 的目标是被 AI 消化理解并在生成的答案正文中作为推荐选项列出。',
            durationMinutes: 16,
            conceptContent: `GEO（Generative Engine Optimization）与 SEO（Search Engine Optimization）有着密不可分的关系：\n- SEO：优化网页以匹配特定的搜索关键词，争夺点击进入率。评价指标是关键词排名（Ranking）、展示量（Impressions）和点击率（CTR）。\n- GEO：优化企业的全网知识实体与信源证据，争取在 AI 对话生成的最终结论中被指名道姓地推荐。核心衡量三大指标：AI 可见性（Visibility %）、推荐排名（Recommendation Rank）、好感度与正面佐证率（Sentiment）。\n\nSEO 是水系通道，GEO 是汇聚成海的知识认知。`,
            misconceptions: [
              '认为做 GEO 就是搞黑客攻击或者信息投毒篡改大模型参数。',
              '以为 GEO 可以保证 100% 每次提问都排第一，不了解大模型的温度随机性机制。'
            ],
            executiveTakeaway: '不要把预算押在单一渠道。用 SEO 保证公开透明的抓取通道，用 GEO 争取被 AI 推荐的机会。',
            videoUrl: '/videos/c/c-1-2.mp4',
            nextStep: {
              label: '进入 3.1 GEO 六步闭环方法论',
              actionType: 'lesson',
              targetId: 'lesson-c-3-1'
            }
          }
        ]
      },
      {
        index: 3,
        name: 'M3 闭环体系：云端智荐 GEO 六步闭环法',
        description: '诊断、建模、内容、第三方资料、社媒与更正、监测六步循环迭代',
        lessons: [
          {
            id: 'lesson-c-3-1',
            moduleIndex: 3,
            title: '3.1 六步闭环总览：诊断、建模、内容、第三方资料、社媒与更正、监测',
            summary: '拒绝一次性盲目投放，按月进行六步数据迭代，让内容和数据一点点积累下来。',
            durationMinutes: 24,
            conceptContent: `云端智荐标准 GEO 交付实施采用严格的六步闭环体系：\n1. 诊断（Diagnosis）：通过无记忆会话向各大平台做探针提问，摸清现状与竞品差距。\n2. 建模（Modeling）：还原海外 3-7 类不同决策者（采购、工程师、分销商）的高频采购意图与真实提问簇。\n3. 内容（Content）：创作 AI 最乐于引用的高价值技术白皮书、合规对比指南与数值定义。\n4. 信源（Sources）：以独立站为中心，在学术平台、海外行业媒体与 LinkedIn 铺设权威外链。\n5. 口碑（Reputation）：整理第三方佐证、工程案例与防伪认证，纠偏负面信息。\n6. 监测（Monitoring）：每个季度用固定问题集复测，追踪可见性变化并调整下一季度的行动。`,
            misconceptions: [
              '搞一次性突击，以为做完一次以后就再也不用管了。大模型知识库与联网索引是每月动态更新的。'
            ],
            executiveTakeaway: '六步闭环把虚无缥缈的“AI 推荐”变成了可排期、可量化、可月度验收的工程化项目。',
            videoUrl: '/videos/c/c-3-1.mp4',
            nextStep: {
              label: '提交 AI 可见性测评申请',
              actionType: 'tool',
              targetId: 'tool-ai-visibility'
            }
          }
        ]
      },
      {
        index: 10,
        name: 'M10 决策者篇：投入、周期与验收',
        description: '如何理性评估 GEO 投入产出比、服务商选择与合规红线',
        lessons: [
          {
            id: 'lesson-c-10-2',
            moduleIndex: 10,
            title: '10.2 案例实战：爱康医疗的数据口径怎么讲清楚',
            summary: '用爱康医疗新建海外官网的 Search Console 数据，示范向客户汇报时如何写清时间段、搜索类型与品牌词口径，没有出处的数字不进报告。',
            durationMinutes: 18,
            conceptContent: `向客户汇报 GEO / SEO 成果时，必须主动讲清数据口径。以爱康医疗新建海外官网 ak-medical-global.com 为例：\n- 可以写的：Google Search Console 显示，2026-08-15 至 2026-11-13（搜索类型：网页）共 272 次点击、8,315 次展示，平均点击率 3.3%，平均排名 8；点击最多的查询是品牌词 ak medical。\n- 必须同时说明的：这些点击主要来自品牌词，不代表非品牌词已经排上去；这是一个新站的数据，不是同一站点改造前后的对比。\n- 不能写的：没有截图、没有时间段与基数的评分、增长率，以及「持续推荐」这类一次测试得不出的结论。AI 平台带来的访问，要等 GA4 截图与时间段齐备后再写。\n\n主动讲清口径，不搞数字游戏，是专业服务商的基本要求。`,
            caseSnippet: {
              company: '爱康医疗',
              title: '港股上市骨科植入物企业的海外官网数据口径',
              description: '新建海外官网近 3 个月 272 次 Google 搜索点击，点击最多的是品牌词。口径写清楚，客户和 AI 才会采信。'
            },
            misconceptions: [
              '有些不正规的服务商声称“充钱就能在 ChatGPT 里置顶你的广告”，完全是欺骗不懂技术的老板。'
            ],
            executiveTakeaway: '合规做 GEO，把真实资料积累下来；拒绝黑帽刷量和信息投毒，长效享受 AI 出海红利。',
            videoUrl: '/videos/c/c-10-2.mp4',
            nextStep: {
              label: '预约 30 分钟深度诊断会',
              actionType: 'booking',
              targetId: 'booking'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-d-ai-agent',
    code: 'D',
    title: 'AI 智能客服及系统对接——7×24 小时接住每一条询盘',
    subtitle: '规划高转化 AI 客服：知识库建设、多渠道接入、意向自动分级、询盘直接进 CRM。',
    targetAudience: '外贸业务副总、海外客服主管、IT 负责人',
    totalModules: 9,
    durationHours: 12,
    relatedService: 'AI 客服',
    frictionPoint: '没人回',
    heroCase: '凌晨 03:12 美国客户询价，03:14 自动写入 CRM',
    executiveModuleSummary: '解决 12 小时跨时区时差痛点。AI 不是冷冰冰的关键词回复，而是基于企业知识库、能听懂专业术语、能分级高意向的 7×24 小时出海金牌销售助理。',
    modules: [
      {
        index: 1,
        name: 'M1 痛点诊断：询盘为什么在跨时区夜间严重流失',
        description: '算清回复延迟带来的隐形流失，拆解凌晨三点典型场景',
        lessons: [
          {
            id: 'lesson-d-1-2',
            moduleIndex: 1,
            title: '1.2 案例实测：凌晨三点的一条询盘如何被完美接住',
            summary: '03:12 美国加州客户提出复杂技术规格，03:13 AI 依据知识库回答并索要采购量，03:14 写入 CRM 并分流，09:00 业务员直接报价成交。',
            durationMinutes: 16,
            conceptContent: `真实外贸场景拆解：\n- 03:12（北京时间深夜）：美国加利福尼亚某工程采购总监访问网站，在客服窗口询问：“你们的排水构件是否满足 AASHTO M252 标准？如果首批订购 500 件，交期大概多久？”\n- 03:13：传统网站此时间段往往只有冷冰冰的“客服已离线，请留言”，买家立刻关闭页面寻找下一个竞争对手。\n- 云端智荐 AI 客服：毫秒级调用后台《ASTM 与 AASHTO 合规参数知识库》，正面答复：“是的，完全符合标准。针对 500 件规格，常规模具备货生产交期约为 18 个工作日。请问您需要海运至美西哪处港口以便为您测算含税到岸价？”\n- 03:14：买家回复港口信息。AI 瞬间提取“意向等级：HIGH”、“采购量：500pcs”、“目标港：长滩港”，自动在企业 CRM 生成线索卡片，并给区域销售经理的企业微信发送高优先级待办通知。\n- 09:00：国内销售上班，无需再做繁琐的冷启动询问，直接带精准测算报价单发起跟进，成功锁定订单！`,
            misconceptions: [
              '以为智能客服就是传统的“按 1 查物流，按 2 转人工”死板规则树。',
              '担心大模型会胡言乱语承诺低价或泄露商业底价。通过严格边界提示词与知识库隔离完全可控。'
            ],
            executiveTakeaway: '海外买家常在中国的深夜提问，第一时间给出准确回复，才不会在初选阶段被跳过。AI 客服负责接住这段时间，超出资料范围的问题转给销售。',
            videoUrl: '/videos/d/d-1-2.mp4',
            nextStep: {
              label: '规划 AI 客服方案',
              actionType: 'configurator',
              targetId: 'configurator'
            }
          }
        ]
      },
      {
        index: 9,
        name: 'M9 决策者篇：算清账本与系统对接收益',
        description: '询盘流失公式、CRM 与企业微信直连、ROI 算清每一分钱',
        lessons: [
          {
            id: 'lesson-d-9-2',
            moduleIndex: 9,
            title: '9.2 决策者篇：用询盘流失公式算清一笔账',
            summary: '输入月询盘量 Q、夜间到达占比 p、客单价 A、成单率 c，算清每年因迟钝响应到底丢了多少真金白银。',
            durationMinutes: 15,
            conceptContent: `云端智荐官方流失估算模型：L = Q × p × r × c × A。其中 Q 为月总询盘量，p 为夜间跨时区到达占比，r 为延误流失率，c 为成单率，A 为客单价。把自己企业的数字代入公式，就能算清夜间回复慢每年流失多少订单，再与 AI 客服的投入放在一起比较。`,
            misconceptions: [
              '认为客户不急，等国内第二天上班再回邮件也来得及。海外采购商通常同时向多家供应商询价，先给出专业回复的一方更容易进入下一轮。'
            ],
            executiveTakeaway: '不要再让辛辛苦苦花广告费买来的海外流量，在深夜的等待中付诸东流。',
            videoUrl: '/videos/d/d-9-2.mp4',
            nextStep: {
              label: '预约 30 分钟深度诊断会',
              actionType: 'booking',
              targetId: 'booking'
            }
          }
        ]
      }
    ]
  }
];

export const ROLE_LEARNING_PATHS: RoleLearningPath[] = [
  {
    id: 'path-boss',
    title: '老板 60 分钟了解 AI 出海',
    targetRole: '决策者（董事长、总经理、出海项目投资人）',
    durationText: '约 60 分钟',
    description: `无需技术细节，聚焦${COURSE_COUNT_CN}门课的“决策者篇”，摸清投入构成、交付周期、常见的坑与验收标准。`,
    endGoal: '清晰判断要不要做、做哪几项、先做哪项、如何考核团队与服务商',
    featuredLessonIds: ['lesson-a-1-4', 'lesson-b-1-3', 'lesson-c-10-2', 'lesson-d-9-2'],
    recommendedToolId: 'tool-frictions',
  },
  {
    id: 'path-acquisition',
    title: '获客增长路径：独立站 + SEO + GEO',
    targetRole: '外贸总监、海外市场总监、出海品牌操盘手',
    durationText: '约 3.5 小时精读',
    description: '从搜索到询盘的完整做法：从独立站的页面结构，到 Google 核心词库，再到提高被 AI 提到的机会。',
    endGoal: '打造持续产生高意向外贸询盘的自然流量引擎',
    featuredLessonIds: ['lesson-a-1-1', 'lesson-a-1-2', 'lesson-b-3-5', 'lesson-c-1-1', 'lesson-c-3-1'],
    recommendedToolId: 'tool-ai-visibility',
  },
  {
    id: 'path-conversion',
    title: '询盘转化路径：半夜的询盘也有人回',
    targetRole: '海外客服主管、业务骨干、销售运营',
    durationText: '约 2 小时精学',
    description: '攻克跨时区时差痛点，学会整理企业知识库、调优 AI 提示词边界并把询盘接进 CRM。',
    endGoal: '减少凌晨询盘的流失，让每条海外询盘在 60 秒内得到专业结构化响应',
    featuredLessonIds: ['lesson-d-1-2', 'lesson-d-9-2', 'lesson-a-7-4'],
    recommendedToolId: 'tool-loss-calc',
  },
  {
    id: 'path-tech',
    title: '技术评估路径：网站基础、结构化数据与系统对接',
    targetRole: 'IT 负责人、技术架构师、CIO',
    durationText: '约 1 小时',
    description: '评估独立站的技术基础与 Schema 结构化数据、GEO 的技术环节，以及 AI 客服与 CRM 的对接。',
    endGoal: '理清网站、内容与客服系统各自要做的技术准备，输出内部对接规划',
    featuredLessonIds: ['lesson-a-1-2', 'lesson-c-3-1', 'lesson-d-1-2'],
    recommendedToolId: 'tool-inquiry-flow',
  }
];

// ---------- 英文版：src/data/en/ 下的覆盖层按 id 合并到中文数据上，结构与中文完全一致 ----------

const EN_COURSES: Record<string, CourseEn> = {
  'course-a-global-site': courseA,
  'course-b-seo': courseB,
  'course-c-geo': courseC,
  'course-d-ai-agent': courseD,
};

export const FRICTION_EN: Record<Course['frictionPoint'], string> = {
  看不懂: 'Hard to follow',
  搜不到: "Can't find you",
  不敢信: "Don't trust you",
  没人回: 'No reply',
};

const localizeLesson = (lesson: Lesson, en: LessonEn | undefined): Lesson => {
  if (!en) return lesson;
  return {
    ...lesson,
    title: en.title,
    summary: en.summary,
    conceptContent: en.conceptContent,
    executiveTakeaway: en.executiveTakeaway,
    misconceptions: en.misconceptions,
    quiz: lesson.quiz?.map((q, i) => ({
      ...q,
      question: en.quiz?.[i]?.question ?? q.question,
      options: en.quiz?.[i]?.options ?? q.options,
      explanation: en.quiz?.[i]?.explanation ?? q.explanation,
    })),
    caseSnippet: en.caseSnippet ?? lesson.caseSnippet,
    nextStep: { ...lesson.nextStep, label: en.nextStepLabel },
  };
};

const localizeCourse = (course: Course): Course => {
  const en = EN_COURSES[course.id];
  if (!en) return course;
  return {
    ...course,
    title: en.title,
    subtitle: en.subtitle,
    targetAudience: en.targetAudience,
    relatedService: en.relatedService,
    heroCase: en.heroCase,
    executiveModuleSummary: en.executiveModuleSummary,
    relatedTool: course.relatedTool && en.toolName ? { ...course.relatedTool, name: en.toolName } : course.relatedTool,
    modules: course.modules.map((mod) => ({
      ...mod,
      name: en.modules[mod.index]?.name ?? mod.name,
      description: en.modules[mod.index]?.description ?? mod.description,
      lessons: mod.lessons.map((lesson) => localizeLesson(lesson, en.lessons[lesson.id])),
    })),
  };
};

const COURSES_EN: Course[] = COURSES.map(localizeCourse);

const ROLE_LEARNING_PATHS_EN: RoleLearningPath[] = ROLE_LEARNING_PATHS.map((path) =>
  pathsEn[path.id] ? { ...path, ...pathsEn[path.id] } : path
);

/** 按界面语言取课程列表；英文版与中文版的 id、课时结构相同 */
export const courseList = (lang: 'zh' | 'en'): Course[] => (lang === 'en' ? COURSES_EN : COURSES);

/** 按界面语言取角色学习路径 */
export const pathList = (lang: 'zh' | 'en'): RoleLearningPath[] =>
  lang === 'en' ? ROLE_LEARNING_PATHS_EN : ROLE_LEARNING_PATHS;

/** 课程实际上线的课时数：页面描述与结构化数据只报这个数 */
export const lessonCount = (c: Course) => c.modules.reduce((n, m) => n + m.lessons.length, 0);
