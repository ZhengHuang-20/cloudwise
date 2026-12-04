/**
 * /api/gemini/chat（AI 售前顾问）。修改 chat 响应字段时同步三处：提示词里的 JSON 模板、chatFallback、前端 AiConsultantModal 的 ChatMessage。
 */
import { config } from '../config';
import { textModel } from '../llm';
import { clientIP, json, readJSON, route, str } from '../http';
import { limits } from '../ratelimit';
import { serviceCountCN, systemKnowledge } from '../knowledge';
import { CONTACTS } from '../../data/contactsData';

const orDefault = (s: string, def: string) => (s ? s : def);

/** 模型输出是合法的 JSON 对象时原样透传，保留模型返回的全部字段 */
function asJSONObject(text: string): string | null {
  const t = text.trim();
  if (!t.startsWith('{')) return null;
  try {
    JSON.parse(t);
    return t;
  } catch {
    return null;
  }
}

const rawJSON = (body: string) => new Response(body, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });

interface ChatRequest {
  message: string;
  /** 访客界面语言：en 时回答全部用英文 */
  lang: 'zh' | 'en';
  role: string;
  company: string;
  industry: string;
  frictions: string[];
}

export const chat = route(async (req) => {
  const body = await readJSON(req);
  const uc = (body.userContext && typeof body.userContext === 'object' ? body.userContext : {}) as Record<string, unknown>;
  const r: ChatRequest = {
    message: str(body.message),
    lang: str(body.lang) === 'en' ? 'en' : 'zh',
    role: str(uc.role),
    company: str(uc.company),
    industry: str(uc.industry),
    frictions: Array.isArray(uc.frictions) ? uc.frictions.filter((f): f is string => typeof f === 'string') : [],
  };
  if (!r.message) return json({ error: 'Message is required' }, 400);
  if (!(await limits.chat(clientIP(req)))) return json({ error: '咨询次数过多，请一小时后再试' }, 429);

  const m = textModel();
  if (m) {
    const frictions = r.frictions.length > 0 ? r.frictions.join(', ') : '未测评';
    const prompt = `
访客上下文：
- 职位/角色: ${orDefault(r.role, '未提供')}
- 企业名称: ${orDefault(r.company, '未提供')}
- 行业领域: ${orDefault(r.industry, '出海制造/科技')}
- 已测卡点: ${frictions}

访客最新消息：
"${r.message}"

${r.lang === 'en' ? '本次访客使用英文界面：answer、intentReason、extractedFields 的值、recommendedServices、suggestedNextAction 全部用英文撰写（覆盖知识库中“用中文回答”的要求）；sourceCitations 使用英文书名。\n' : ''}
请以资深售前专家身份进行解答，并返回纯 JSON 格式：
{
  "answer": "对访客的详细专业解答（包含观点支撑、案例依据与下一步建议）",
  "intent": "HIGH | MEDIUM | LOW",
  "intentReason": "判定意向的依据说明",
  "extractedFields": {
    "industry": "提取的行业",
    "targetMarkets": "提取的目标市场",
    "budgetSignal": "预算信号",
    "timeline": "上线时间预期"
  },
  "recommendedServices": ["服务名称1", "服务名称2"],
  "suggestedNextAction": "下一步建议（如：预约30分钟诊断会 / 进行AI可见性测评）",
  "sourceCitations": ["知识库引用出处1", "引用出处2"]
}
`;
    try {
      const text = await m.generate(systemKnowledge(config().showFDE), prompt, {
        maxTokens: 4096,
        effort: 'medium',
        temperature: 0.7,
        signal: AbortSignal.timeout(60_000),
      });
      const obj = asJSONObject(text);
      if (obj) return rawJSON(obj);
      return json({
        answer: text,
        intent: 'MEDIUM',
        intentReason: '自然语言应答解析',
        extractedFields: {},
        recommendedServices: ['出海GEO优化', 'AI智能客服及系统对接'],
        suggestedNextAction: '建议在 /audit 提交“AI 可见性测评”申请，我们完成测评后联系你交付报告。',
        sourceCitations: ['《云端智荐知识库 · 售前五个卡点总览》'],
      });
    } catch (err) {
      console.warn('Gemini chat error:', err);
    }
  }
  return json(r.lang === 'en' ? chatFallbackEn(r) : chatFallback(r));
});

/** 无 key / 调用失败时的确定性关键词匹配结果 */
function chatFallback(r: ChatRequest) {
  const show = config().showFDE;
  const count = serviceCountCN(show);
  const msg = r.message.toLowerCase();
  const has = (...words: string[]) => words.some((w) => msg.includes(w));

  let answer: string;
  let intent = 'MEDIUM';
  let intentReason = '常规业务咨询';
  const services: string[] = [];
  let next = '建议在 /audit 提交“AI 可见性测评”申请，再用“方案规划”匹配最适合的服务组合。';
  const citations = ['服务介绍（chingeo.com/services）', '出海学院（chingeo.com/academy）'];

  if (has('联系', '电话', '手机', '人工', '客户经理', '负责人', '微信')) {
    const list = CONTACTS.map((c) => `- ${c.title}：${c.name}，手机 ${c.phone}`).join('\n');
    answer = `您可以直接联系我们的售前同事：\n${list}\n\n电话沟通前，建议先在 /audit 提交“AI 可见性测评”申请，我们完成测评后把报告一起看，沟通会更有针对性。`;
    intent = 'HIGH';
    intentReason = '主动索要联系方式，希望与人工售前沟通';
    next = '直接致电上方联系人，或预约 30 分钟线上诊断会。';
  } else if (has('多少钱', '价格', '费用', '预算', '报价', '收费', '付费', '按效果', 'kpi')) {
    const fdeWord = show ? '、FDE 驻场' : '';
    answer = `我们不在线上提供统一报价。GEO${fdeWord}、独立站、SEO、AI 客服的投入取决于产品 SKU 规模、目标市场与语种数量、年度内容量以及需要打通的企业系统，每家企业差异很大。\n\nGEO 服务有两种付费方式，任选其一：按服务周期和交付内容付费，或按官网收到的有效线索付费（线索按全站统计，什么算有效线索在合作开始前双方约定）。无论选哪种，衡量效果的 KPI 都由双方商定，先用测评做基线，之后每月复测汇报。按线索付费不代表保证线索数量。\n\n建议分两步：先用站内“方案规划”组合服务，查看交付周期、阶段排期与交付物清单；再预约 30 分钟诊断会，由架构师结合实测结果出具定制方案。`;
    intent = 'HIGH';
    intentReason = '询问合作费用，进入高意向商务评估阶段';
    services.push(`整体服务组合（${count}项全做）`);
    next = '建议打开站内“方案规划”查看交付周期与交付物，再预约 30 分钟诊断会获取定制方案。';
  } else if (has('服务商', '选型', '哪家好', '怎么选', '对比', '靠谱')) {
    answer =
      '选 GEO 服务商，建议按六条可核验的标准逐项核对：① 方法论与验收口径是否写清楚；② 证据链是否能被第三方核对（专利、认证、案例）；③ 是否承诺「保证 AI 推荐/排名」；④ 内容、数据与账号归谁；⑤ 能否先给出可复测的基线；⑥ 有没有可公开核对的第三方来源。\n\n我们把这六条和自己的回答都公开在选型页上，可以直接拿去核对任何一家服务商，包括我们。';
    intent = 'MEDIUM';
    intentReason = '正在比较 GEO 服务商，处于选型阶段';
    services.push('出海 GEO 优化');
    next = '打开「GEO 服务商怎么选」（chingeo.com/geo-providers），按六条标准逐项核对；需要时可以先申请免费测评拿到基线。';
    citations.push('GEO 服务商怎么选（chingeo.com/geo-providers）');
  } else if (has('行业方案', '制造业', '光伏', '储能', '机械', '汽配', '汽车零部件', 'pcb', '电子制造', '医疗', '环保')) {
    answer =
      '我们按行业整理了 GEO 方案，写清这类企业的买家会问 AI 什么、官网要准备哪些可核验的证据：制造业、光伏、储能、机械设备、汽车零部件、PCB 与电子制造、医疗器械、环保与市政工程。\n\n如果你告诉我主营品类和目标市场，我也可以直接说这类产品最该先补的三类证据。';
    intent = 'MEDIUM';
    intentReason = '关注本行业的 GEO 做法，处于方案评估阶段';
    services.push('出海 GEO 优化', '外贸 SEO 优化');
    next = '打开行业方案页（chingeo.com/solutions）选择你的行业，看该类企业该准备的证据与做法。';
    citations.push('行业方案（chingeo.com/solutions）');
  } else if (has('检测', '测评', '监测', '检查', 'audit', '基线')) {
    answer =
      '免费的 AI 可见性测评会做两件事：① 以海外买家身份向 ChatGPT、Perplexity、Gemini 提问，统计品牌被提及、被引用的次数与引用页面；② 检查官网能否被 AI 读取（AI 爬虫、正文、结构化数据、sitemap）。提交申请后由我们完成测评并联系你交付报告，页面不会即时出结果。结果可以作为后续按月复测的基线。\n\n注意：AI 回答有随机性，单次检测不代表长期结果，我们也不承诺排名或「保证 AI 推荐」。';
    intent = 'MEDIUM';
    intentReason = '关注 AI 可见性测评与基线，处于问题确认阶段';
    services.push('AI 可见性测评');
    next = '打开测评页（chingeo.com/audit）提交申请，我们完成测评后联系你交付基线报告。';
    citations.push('AI 可见性测评（chingeo.com/audit）');
  } else if (has('geo', 'chatgpt', 'ai推荐', '可见性')) {
    answer =
      'GEO（生成式引擎优化）是我们的核心服务。不同于传统 SEO 仅在搜索结果列表排位，GEO 的核心是提高 ChatGPT、Perplexity、Gemini 等主流 AI 在向海外采购商推荐供应商时提到并引用您的品牌的机会；AI 的回答没有人能保证，所以我们每月用固定问题复测并汇报。\n\n我们通过六步闭环（诊断、建模、内容、信源、口碑、监测）建立权威证据链。以爱康医疗为例，我们新建的海外官网在 Google 搜索近 3 个月有 272 次点击（Search Console 数据，点击最多的是品牌词）。AI 平台的引荐访问以客户后台记录为准，对话里不承诺具体数字。\n\n如果希望费用和效果挂钩，GEO 可以选择按线索付费，KPI 也由双方商定。';
    intent = 'HIGH';
    intentReason = '主动咨询 GEO 服务，具备获客升级意向';
    services.push('出海 GEO 优化', '外贸 SEO 优化');
    next = '在 /audit 提交“AI 可见性测评”申请，我们完成测评后一起看你的品牌在 ChatGPT、Perplexity 等 AI 回答里的位置。';
    citations.push('案例：爱康医疗（chingeo.com/cases/ak-medical）');
  } else if (has('客服', '询盘', 'crm', '漏单')) {
    answer =
      '海外客户与我们有很大的时差，不少询盘发生在国内的夜间。传统表单或人工响应通常需要等到次日上午，采购商早已向竞争对手询价。\n\n云端智荐的 AI 智能客服基于您企业的结构化知识库（参数表、认证、工程案例），在 03:00 凌晨以多语种即时答复买家技术疑问，并智能抽取采购数量、交期要求，自动写入您的 CRM/企业微信，实现“销售早晨上班直接发精准报价单”。';
    intent = 'HIGH';
    intentReason = '关注询盘漏单与转化流失痛点，对应智能客服商机';
    services.push('AI 智能客服及系统对接');
    next = '建议用“方案规划”查看 AI 客服的交付周期与交付物，或预约 30 分钟诊断会演示凌晨询盘的接待流程。';
    citations.push('AI 智能客服（chingeo.com/services/ai-customer-service）');
  } else if (show && has('fde', '驻场', '工程师')) {
    answer =
      'FDE（Forward Deployed Engineer，前线部署工程师）源自 Palantir，如今 OpenAI、Anthropic 等 AI 公司也在用它推动企业 AI 落地。咨询给的是建议，外包给的是代码，SaaS 给的是账号，而 FDE 带着 AI 驻场您的业务一线，对业务结果负责。\n\nFDE 的工作自下而上分三层：\n- 标准化：把老业务员的报价、询盘分级等经验写成规则\n- 信息化：把规则装进系统，打通独立站、邮件、WhatsApp、CRM 与 ERP\n- 智能化：在干净的数据上让 AI 客服、报价助手等场景真正干活\n\n每周一轮“观察-原型-试用-沉淀”，离场时源码、数据、文档和会用的人都留给企业。';
    intentReason = '了解交付模式与技术落地保障';
    services.push('FDE 驻场工程师服务');
    next = '建议预约 60 分钟技术对接评估会，与我们的技术专家面对面梳理系统现状。';
  } else {
    const pain = show
      ? '五个卡点：看不见（SEO/GEO）、读不懂（独立站）、不被信（权威内容）、接不住（AI 客服）、连不上（经验、系统与 AI 没打通，由 FDE 驻场解决）'
      : '四个卡点：看不见（SEO/GEO）、读不懂（独立站）、不被信（权威内容）、接不住（AI 客服）';
    answer = `您好，我是云端智荐 AI 售前顾问。我们专注解决中国企业出海获客全链路的${pain}。\n\n您可以告诉我您企业的主营产品和目前海外获客遇到的主要困扰，我将为您梳理最精准的破局路径。`;
    intent = 'LOW';
    intentReason = '初次探索交流';
    services.push('AI 可见性测评', '独立站建站');
  }

  return {
    answer,
    intent,
    intentReason,
    extractedFields: {
      industry: orDefault(r.industry, '海外出口制造'),
      targetMarkets: '欧美/一带一路',
      budgetSignal: intent === 'HIGH' ? '具备采购预算意向' : '信息探索中',
      timeline: '近 1-3 个月',
    },
    recommendedServices: services,
    suggestedNextAction: next,
    sourceCitations: citations,
  };
}

/** 英文界面下无 key / 调用失败时的确定性关键词匹配结果，与 chatFallback 的分支一一对应 */
function chatFallbackEn(r: ChatRequest) {
  const show = config().showFDE;
  const countEn = show ? 'five' : 'four';
  const msg = r.message.toLowerCase();
  const has = (...words: string[]) => words.some((w) => msg.includes(w));

  let answer: string;
  let intent = 'MEDIUM';
  let intentReason = 'General business question';
  const services: string[] = [];
  let next = 'Apply for the AI visibility audit at chingeo.com/en/audit; we run it and contact you with the report, then use the Project planner to match the right service package.';
  const citations = ['Services (chingeo.com/en/services)', 'Export Academy (chingeo.com/en/academy)'];

  if (has('contact', 'phone', 'call', 'human', 'account manager', 'talk to', 'speak to', 'wechat')) {
    const list = CONTACTS.map((c) => `- ${c.titleEn}: ${c.nameEn}, phone ${c.phone}`).join('\n');
    answer = `You can contact our pre-sales team directly:\n${list}\n\nBefore calling, we suggest applying for the AI visibility audit at chingeo.com/en/audit; we run it and contact you with the report, so the conversation can be more specific.`;
    intent = 'HIGH';
    intentReason = 'Asked for contact details and wants to speak to a person';
    next = 'Call the contacts above directly, or book a 30-minute online diagnosis call.';
  } else if (has('price', 'cost', 'budget', 'quote', 'how much', 'fee', 'pricing', 'pay per', 'per lead', 'kpi')) {
    const fdeWord = show ? ', FDE on-site engineering' : '';
    answer = `We do not publish a standard price online. The investment for GEO${fdeWord}, websites, SEO and AI customer service depends on the number of products, target markets and languages, the annual content volume and the company systems to be integrated, and it varies widely from company to company.\n\nGEO can be paid for in either of two ways: for an agreed service period and deliverables, or per valid lead received by your website (leads are counted across the whole site, and what counts as a valid lead is agreed before the work starts). Either way, the KPIs are agreed between us: we set a baseline with the audit and re-test monthly. Paying per lead is not a guarantee of a number of leads.\n\nTwo steps: use the Project planner on this site to combine services and review timelines and deliverables, then book a 30-minute diagnosis call so an architect can prepare a tailored plan based on real test results.`;
    intent = 'HIGH';
    intentReason = 'Asked about cost, so the conversation has moved into a high-intent commercial assessment';
    services.push(`Full package (all ${countEn} services)`);
    next = 'Open the Project planner to review timelines and deliverables, then book a 30-minute diagnosis call for a tailored plan.';
  } else if (has('choose', 'selection', 'which agency', 'compare', 'credible', 'trust')) {
    answer =
      'When choosing a GEO agency, check six verifiable criteria: (1) is the method and acceptance criteria written down; (2) can the evidence be checked by a third party (patents, certifications, cases); (3) does it promise guaranteed AI recommendations or rankings; (4) who owns the content, data and accounts; (5) can it give you a re-testable baseline; (6) does it have public, checkable third-party sources.\n\nWe publish all six, with our own answers, on the selection page — use it to check any provider, including us.';
    intent = 'MEDIUM';
    intentReason = 'Comparing GEO agencies and in the selection stage';
    services.push('Export GEO');
    next = 'Open "How to choose a GEO agency" (chingeo.com/en/geo-providers) and check each criterion; apply for the free audit first if you need a baseline.';
    citations.push('How to choose a GEO agency (chingeo.com/en/geo-providers)');
  } else if (has('industry', 'manufacturing', 'solar', 'storage', 'machinery', 'auto parts', 'pcb', 'medical', 'environmental')) {
    answer =
      'We publish GEO plans by industry, setting out what buyers in that industry ask AI and what verifiable evidence the website should prepare: manufacturing, solar, energy storage, machinery, auto parts, PCB and electronics, medical devices, and environmental and municipal engineering.\n\nTell me your product category and target market and I can point to the three kinds of evidence to fix first.';
    intent = 'MEDIUM';
    intentReason = 'Asking about GEO for a specific industry, evaluating options';
    services.push('Export GEO', 'Export SEO');
    next = 'Open the industry plans (chingeo.com/en/solutions), pick your industry and see the evidence checklist and approach.';
    citations.push('Industry plans (chingeo.com/en/solutions)');
  } else if (has('audit', 'check', 'monitor', 'baseline', 'test', 'visibility check')) {
    answer =
      'The free AI visibility audit does two things: (1) asks ChatGPT, Perplexity and Gemini questions as an overseas buyer would, scoring mentions, citations and cited pages; (2) checks whether AI can read your website (AI crawlers, body text, structured data, sitemap). After you apply, our team runs the audit and contacts you with the report; results are not shown instantly on the page. The report works as a baseline for monthly re-tests.\n\nNote: AI answers vary, so one check is not a long-term result, and we do not promise rankings or guaranteed recommendations.';
    intent = 'MEDIUM';
    intentReason = 'Asking about AI visibility checks and baselines';
    services.push('AI visibility audit');
    next = 'Open chingeo.com/en/audit, submit an application, and we will contact you with the baseline report.';
    citations.push('AI visibility audit (chingeo.com/en/audit)');
  } else if (has('geo', 'chatgpt', 'perplexity', 'gemini', 'visibility', 'recommend')) {
    answer =
      'GEO (generative engine optimisation) is our core service. Unlike traditional SEO, which only competes for positions in a results list, GEO raises the chance that ChatGPT, Perplexity, Gemini and other leading AI tools mention and cite your brand when they recommend suppliers to overseas buyers. Nobody can guarantee what an AI will answer, so we re-test a fixed set of questions every month and report the change.\n\nWe build the evidence chain through a six-step closed loop: diagnosis, modelling, content, sources, reputation and monitoring. Aikang Medical is an example: the new overseas site had 272 clicks from Google Search in 3 months (Search Console data, and the top query by clicks is a brand term). AI referral traffic is reported per the client’s own analytics; we do not promise specific numbers in a chat.\n\nIf you want the fee tied to results, GEO can be paid for per lead, with the KPIs agreed between us.';
    intent = 'HIGH';
    intentReason = 'Asked about the GEO service, with an intent to upgrade lead generation';
    services.push('Export GEO', 'Export SEO');
    next = 'Apply for the AI visibility audit at chingeo.com/en/audit; we run it and contact you with the report.';
    citations.push('Case study: Aikang Medical (chingeo.com/en/cases/ak-medical)');
  } else if (has('enquir', 'inquir', 'crm', 'lead', 'overnight', 'after hours', 'missed', 'customer service')) {
    answer =
      'Overseas buyers are many hours away, and many enquiries arrive during the Chinese night. Traditional forms or manual replies usually wait until the next morning, and by then the buyer has already asked your competitors.\n\nChinGEO AI customer service works from your structured knowledge base (parameter sheets, certifications, engineering cases). At 3 a.m. it replies to technical questions in several languages, extracts order quantity and lead-time requirements, and writes them to your CRM and WeCom, so the salesperson can send an accurate quotation as soon as they start work.';
    intent = 'HIGH';
    intentReason = 'Concerned about lost enquiries and conversion leakage, which points to an AI customer service opportunity';
    services.push('AI customer service and system integration');
    next = 'Use the Project planner to see the AI customer service timeline and deliverables, or book a 30-minute diagnosis call to see how an overnight enquiry is handled.';
    citations.push('AI customer service (chingeo.com/en/services/ai-customer-service)');
  } else if (show && has('fde', 'on-site', 'onsite', 'forward deployed', 'engineer')) {
    answer =
      'An FDE (forward deployed engineer) originated at Palantir, and OpenAI and Anthropic now use the role to bring AI into real businesses. Consulting gives advice, outsourcing gives code, SaaS gives an account, while an FDE works alongside your front line and is accountable for business results.\n\nThe FDE builds in three layers from the bottom up:\n- Standardisation: write veteran salespeople’s experience, such as quoting and enquiry grading, as rules\n- Digitisation: load the rules into systems and connect your website, email, WhatsApp, CRM and ERP\n- Intelligence: let AI customer service, quoting assistants and other scenarios do real work on clean data\n\nEach week goes through one observe–prototype–trial–consolidate cycle. When the FDE leaves, the source code, data, documents and trained people stay with your company.';
    intentReason = 'Wants to understand the delivery model and technical safeguards';
    services.push('FDE on-site engineering service');
    next = 'Book a 60-minute technical integration review to go through your current systems face to face with our technical experts.';
  } else {
    const pain = show
      ? 'five bottlenecks: invisible (SEO/GEO), hard to read (websites), not trusted (authoritative content), can’t keep up (AI customer service) and not connected (experience, systems and AI are not yet connected, solved by an FDE on-site)'
      : 'four bottlenecks: invisible (SEO/GEO), hard to read (websites), not trusted (authoritative content) and can’t keep up (AI customer service)';
    answer = `Hello. I am the ChinGEO AI pre-sales advisor. We focus on the ${pain} in an export company’s overseas lead-generation chain.\n\nTell me about your main products and the biggest challenges you face in overseas lead generation today, and I will map out the most precise route forward.`;
    intent = 'LOW';
    intentReason = 'Early exploratory conversation';
    services.push('AI visibility audit', 'Overseas websites');
  }

  return {
    answer,
    intent,
    intentReason,
    extractedFields: {
      industry: orDefault(r.industry, 'Export manufacturing'),
      targetMarkets: 'Europe and US / Belt and Road',
      budgetSignal: intent === 'HIGH' ? 'Has a purchase budget in view' : 'Still exploring',
      timeline: 'Within 1–3 months',
    },
    recommendedServices: services,
    suggestedNextAction: next,
    sourceCitations: citations,
  };
}
