/**
 * 首页的常见问题：回答「这家公司是谁、做什么、适合谁、怎么开始、怎么收费」，页面（折叠展示）与 FAQPage 结构化数据共用。
 * 首页只放 5 条；更细的问题放在对应页面（测评方法在 /audit，llms.txt 在术语与文章里，AI 客服在服务页）。
 * 只写站内已有的事实（服务见 servicesData.ts，案例与口径见 caseStudiesData.ts）；不写价格，不承诺结果。
 */
import type { Bi } from '../lib/i18n';
import { SERVICE_COUNT_CN, SERVICE_COUNT_EN } from '../lib/features';
import { BRAND } from '../lib/site';

export const HOME_FAQS: { q: Bi; a: Bi }[] = [
  {
    q: { zh: `${BRAND.zh}（${BRAND.en}）是做什么的？`, en: `What does ${BRAND.en} (${BRAND.zh}) do?` },
    a: {
      zh: `${BRAND.zh}（英文名 ${BRAND.en}）是深圳的 GEO 定制化服务专家，帮中国工厂和外贸公司建网站、做 Google 排名、让 AI 推荐你，提供${SERVICE_COUNT_CN}项服务：外贸独立站、谷歌 SEO、GEO（让 ChatGPT、Perplexity、Gemini 等 AI 在回答里提到并引用你，含社媒运营）与 AI 客服，其中独立站与谷歌 SEO 一起交付。目标是让海外买家在 Google 和 AI 里找得到你、读得懂你、信得过你，询盘来了有人接。`,
      en: `${BRAND.en} (${BRAND.zh} in Chinese) is a custom GEO specialist for Chinese manufacturers and trading companies. It offers ${SERVICE_COUNT_EN.toLowerCase()} services: export websites, Google SEO, GEO (getting AI such as ChatGPT, Perplexity and Gemini to mention and cite you, including social media operation) and AI customer service, with the website and Google SEO delivered together. The aim is that overseas buyers can find, understand and trust you on Google and in AI answers, and that every enquiry gets answered.`,
    },
  },
  {
    q: { zh: '哪些企业适合找云端智荐？', en: `Which companies is ${BRAND.en} a good fit for?` },
    a: {
      zh: '做 B2B 出口的中国企业，尤其是采购周期长、买家会反复核对参数、认证与工程案例的制造业，例如医疗器械与环保工程；也包括替合作工厂做出口的贸易型外贸公司。已经有专利、认证和真实项目（或合作工厂的真实资料），但海外买家搜不到、AI 也不提及的企业，改进空间更明确。',
      en: 'Chinese companies that export B2B, especially manufacturers with long buying cycles where buyers check specifications, certifications and engineering cases repeatedly, such as medical devices and environmental engineering, as well as export trading companies that sell for partner factories. Companies that already have patents, certifications and real projects (or real material from partner factories), yet cannot be found by overseas buyers or are not mentioned by AI, have clear room to improve.',
    },
  },
  {
    q: { zh: 'GEO 和 SEO 有什么区别，需要都做吗？', en: 'How do GEO and SEO differ, and do we need both?' },
    a: {
      zh: 'SEO 让你的页面出现在 Google、Bing 的搜索结果里，争的是排名与点击；GEO 让 AI 在回答买家问题时引用并提到你，争的是答案里的推荐位。两者共用同一套基础：能被抓取的官网、清楚的内容和可查证的资料。通常先把独立站与 SEO 的基础做好，再做 GEO 的第三方资料建设与季度复测。',
      en: 'SEO gets your pages into Google and Bing results, competing on ranking and clicks. GEO gets AI to cite and name you when it answers a buyer’s question, competing for the recommendation slot inside the answer. Both rest on the same foundation: a crawlable website, clear content and verifiable material. The usual order is to get the website and SEO foundation right first, then build sources for GEO and re-test every quarter.',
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
    q: { zh: '服务怎么收费？', en: 'How are the services charged?' },
    a: {
      zh: '网站不公开价格。GEO 服务有两种付费方式，任选其一：按服务周期和交付内容付费，或按官网收到的有效线索付费；衡量效果的 KPI 由双方商定。投入取决于产品规模、目标市场、语种和需要打通的系统。可以先用方案规划工具查看周期与交付物，再预约 30 分钟诊断会，会后给出书面的改进清单与定制方案。',
      en: 'The website does not publish prices. GEO can be paid for in either of two ways: for an agreed service period and deliverables, or per valid lead received by your website, with the KPIs agreed between us. The investment depends on the size of your product range, target markets, languages and the systems that need connecting. Use the project planner to see timelines and deliverables, then book a 30-minute diagnosis call. A written improvement list and a tailored plan follow the call.',
    },
  },
];
