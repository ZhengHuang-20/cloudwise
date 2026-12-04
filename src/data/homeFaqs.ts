/**
 * 首页的常见问题：回答「这家公司是谁、做什么、适合谁、怎么开始」，页面与 FAQPage 结构化数据共用。
 * 只写站内已有的事实（服务见 servicesData.ts，案例与口径见 caseStudiesData.ts）；不写价格，不承诺结果。
 */
import type { Bi } from '../lib/i18n';
import { SERVICE_COUNT_CN, SERVICE_COUNT_EN, SHOW_FDE } from '../lib/features';
import { BRAND } from '../lib/site';

export const HOME_FAQS: { q: Bi; a: Bi }[] = [
  {
    q: { zh: `${BRAND.zh}（${BRAND.en}）是做什么的？`, en: `What does ${BRAND.en} (${BRAND.zh}) do?` },
    a: {
      zh: `${BRAND.zh}（英文名 ${BRAND.en}）是一家面向中国出海制造企业的服务公司，提供${SERVICE_COUNT_CN}项核心服务：出海 GEO（让 ChatGPT、Perplexity、Gemini 等 AI 引用并推荐你的品牌）、${SHOW_FDE ? 'FDE 驻场工程师、' : ''}SEO 与建站（海外独立站加外贸 SEO）与 AI 客服。目标是让海外买家找得到、读得懂、信得过，询盘来了有人接。`,
      en: `${BRAND.en} (${BRAND.zh} in Chinese) is a service company for Chinese manufacturers going global. It offers ${SERVICE_COUNT_EN.toLowerCase()} core services: export GEO (getting AI such as ChatGPT, Perplexity and Gemini to cite and recommend your brand), ${SHOW_FDE ? 'FDE on-site engineering, ' : ''}SEO and website (an overseas site plus export SEO) and AI customer service. The aim is that overseas buyers can find you, understand you and trust you, and that every enquiry gets answered.`,
    },
  },
  {
    q: { zh: 'GEO 和 SEO 有什么区别，需要都做吗？', en: 'How do GEO and SEO differ, and do we need both?' },
    a: {
      zh: 'SEO 让你的页面出现在 Google、Bing 的搜索结果里；GEO 让 AI 在回答买家问题时引用并提到你。两者共用同一套基础：能被抓取的官网、清楚的内容和可查证的资料。通常先把官网与 SEO 的底座做好，再做 GEO 的信源建设与每月复测。',
      en: 'SEO gets your pages into Google and Bing results. GEO gets AI to cite and name you when it answers a buyer’s question. Both rest on the same foundation: a crawlable website, clear content and verifiable material. The usual order is to get the website and SEO foundation right first, then build sources for GEO and re-test every month.',
    },
  },
  {
    q: { zh: '哪些企业适合找云端智荐？', en: `Which companies is ${BRAND.en} a good fit for?` },
    a: {
      zh: '做 B2B 出口的中国中型制造企业，尤其是采购决策周期长、买家会反复核对参数、认证与工程案例的行业，例如医疗器械与环保工程。已经有专利、认证和真实项目，但海外买家搜不到或 AI 不提及的企业，改进空间最明确。',
      en: 'Mid-sized Chinese manufacturers that export B2B, especially in industries with long buying cycles where buyers check specifications, certifications and engineering cases repeatedly, such as medical devices and environmental engineering. Companies that already have patents, certifications and real projects, yet cannot be found by overseas buyers or are not mentioned by AI, have the clearest room to improve.',
    },
  },
  {
    q: { zh: 'AI 可见性测评测什么？是免费的吗？', en: 'What does the AI visibility audit test, and is it free?' },
    a: {
      zh: '免费。提交官网或品牌名、联系人与手机号后，我们以海外买家的身份向 ChatGPT、Perplexity、Gemini 提问，统计你的品牌是否被提及、排在第几位、和哪些品牌一起被推荐；同时检查官网能否被 AI 读取，包括 AI 爬虫权限、不执行脚本时的正文、结构化数据、sitemap 与 llms.txt。测评由我们完成，通常 1 个工作日内联系你交付 PDF 报告；页面不直接显示结果。',
      en: 'It is free. Submit your website or brand name, a contact name and a mobile number. Our team asks ChatGPT, Perplexity and Gemini questions as an overseas buyer would, then reports whether your brand is mentioned, where it ranks and which brands are recommended alongside it. It also checks whether AI can read your website: AI crawler permissions, content without scripts, structured data, the sitemap and llms.txt. We run the audit and usually contact you within one business day with the PDF report; results are not shown on the page.',
    },
  },
  {
    q: { zh: '有可以核实的案例吗？', en: 'Are there cases we can verify?' },
    a: {
      zh: '有两个公开案例，都写明了数据口径。爱康医疗：新建海外官网在 Google 搜索近 3 个月（2026-08-15 至 2026-11-13）有 272 次点击、8,315 次展示（Search Console 数据，点击最多的是品牌词）。泰宁科创：围绕英国 SuDS 规范整理英文技术内容。其余说法以案例页口径为准，未经客户授权不在首页展开。',
      en: 'There are two public cases, each with the basis of its data stated. Aikang Medical: the new overseas website had 272 clicks and 8,315 impressions on Google Search in 3 months, 15 Aug to 13 Nov 2026 (Search Console data; the top query is a brand term). Taining Tech: English technical content built around the UK SuDS standard. Other details follow the basis stated on the case pages and are not expanded on the home page without client approval.',
    },
  },
  {
    q: { zh: '服务怎么收费？', en: 'How are the services charged?' },
    a: {
      zh: '网站不公开价格。GEO 服务有两种付费方式，任选其一：按服务周期和交付内容付费，或按官网收到的有效线索付费；衡量效果的 KPI 由双方商定。投入取决于产品规模、目标市场、语种和需要打通的系统。可以先用方案规划工具查看周期与交付物，再预约 30 分钟诊断会，会后给出书面的改进清单与定制方案。',
      en: 'The website does not publish prices. GEO can be paid for in either of two ways: for an agreed service period and deliverables, or per valid lead received by your website, with the KPIs agreed between us. The investment depends on the size of your product range, target markets, languages and the systems that need connecting. Use the project planner to see timelines and deliverables, then book a 30-minute diagnosis call. A written improvement list and a tailored plan follow the call.',
    },
  },
  {
    q: {
      zh: '面向 B2B 制造企业，GEO 和 SEO 到底有什么区别？',
      en: 'What is GEO vs SEO for B2B manufacturers?',
    },
    a: {
      zh: 'SEO 让独立站页面出现在 Google、Bing 的关键词搜索结果里，争夺的是排名与点击；GEO（生成式引擎优化）让 ChatGPT、Perplexity、Gemini、Google AI 概览在回答买家问题时引用并推荐你的品牌，争夺的是答案里的推荐位。对采购周期长、买家反复核对参数与认证的 B2B 制造企业，两者共用同一套可抓取的官网、清楚的内容和可查证资料，通常先做好 SEO 底座，再做 GEO 的信源建设与监测。',
      en: 'SEO gets your website pages into Google and Bing keyword results, competing on ranking and clicks. GEO (Generative Engine Optimization) gets ChatGPT, Perplexity, Gemini and Google AI Overviews to cite and recommend your brand inside their answers, competing for the recommendation slot. For B2B manufacturers with long buying cycles, both share one crawlable website, clear content and verifiable material: build the SEO foundation first, then layer on GEO sources and monitoring.',
    },
  },
  {
    q: {
      zh: 'llms.txt 有用吗？',
      en: 'Is llms.txt worth adding?',
    },
    a: {
      zh: 'llms.txt 是放在网站根目录（/llms.txt）、写给大模型看的 Markdown 导航文件，由 Answer.AI 的 Jeremy Howard 在 2024 年 9 月提出（llmstxt.org），目前仍是社区提案，不是正式标准。它用一段简介和链接列表说明网站是谁、哪些页面最重要。截至目前没有主流 AI 平台公开确认在生成回答时读取它，所以它成本低、值得加，但替代不了 robots.txt、sitemap、服务端渲染的正文和第三方来源。本站的 llms.txt 在 /llms.txt。',
      en: 'llms.txt is a Markdown navigation file at the site root (/llms.txt), written for language models. It was proposed by Jeremy Howard of Answer.AI in September 2024 (llmstxt.org) and is still a community proposal, not a formal standard. A short summary and a list of links tell models who the site is and which pages matter most. No major AI platform has publicly confirmed reading it when generating answers, so it is cheap and worth adding, but it cannot replace robots.txt, a sitemap, server-rendered text or third-party sources. This site publishes it at /llms.txt.',
    },
  },
  {
    q: {
      zh: 'AI 可见性怎么衡量？',
      en: 'How do you measure AI visibility?',
    },
    a: {
      zh: '免费 AI 可见性测评以海外买家身份，向 ChatGPT、Perplexity、Gemini 提出一批不带品牌名的采购问题和两个带品牌名的问题，统计四项指标：品牌提及率（被提到的比例与平均排位）、官网被引用率（回答来源里列出你官网的比例）、品牌认知（直接问品牌时 AI 能否说出具体信息）、官网 AI 可读取性（爬虫权限、无脚本正文、结构化数据、sitemap、llms.txt）。报告同时列出 AI 在这些问题里提到的其他品牌及次数。AI 的回答有随机性，一次测评的样本有限，结果用作基线，之后用同样的方法复测对比。',
      en: 'The free AI visibility audit asks ChatGPT, Perplexity and Gemini a set of buyer questions that do not name your brand, plus two that do, and reports four metrics: brand mention rate (how often you appear and at what average position), citation rate (how often your website is listed as a source), brand knowledge (whether AI gives specific information when asked about you directly), and website AI readability (crawler access, text without scripts, structured data, sitemap, llms.txt). The report also lists the other brands the answers name and how often. AI answers vary between runs and one audit is a limited sample, so treat the result as a baseline and re-test the same way to compare.',
    },
  },
  {
    q: {
      zh: '多语言 AI 客服能帮外贸企业接住询盘吗？',
      en: 'Can a multi-language AI agent help exporters capture enquiries?',
    },
    a: {
      zh: '可以。AI 客服依据企业自己的参数库，全天候用多语种解答公差、认证与交期问题；超出资料范围的问题转给销售；同时识别询盘意向并同步到 CRM，避免海外买家在半夜或非工作时间提问后没有回应。它与 GEO、独立站共用同一套企业资料，询盘进来后有人接、接得住。',
      en: 'Yes. Powered by the company’s own product data, an AI customer service agent answers multilingual questions about tolerances, certifications and lead times around the clock. Questions beyond the material go to a human sales rep, and buying intent is detected and synced to the CRM, so overseas enquiries are not left unanswered outside working hours. It shares the same company material as GEO and the website, so enquiries that come in get answered.',
    },
  },
];
