/**
 * 隐私政策页（/privacy）的正文，中英双语。只写本站实际发生的数据处理行为：
 * 免费 AI 可见性测评表单收集域名/品牌名、联系人姓名、手机号；测评把域名/品牌名发给
 * AI 平台提问；联系方式用于发送报告与安排诊断会；官网自身使用访问统计与客服组件。
 * 不承诺具体的留存天数、不声称通过某项认证，避免写出与事实不符的条款。
 * 页面、Markdown 版本与 llms.txt 共用这一份数据。
 */
import type { Bi } from '../lib/i18n';

export interface PrivacySection {
  heading: Bi;
  /** Markdown 正文（站内相对链接由调用方绝对化） */
  body: Bi;
}

export const PRIVACY_PAGE: {
  h1: Bi;
  intro: Bi;
  updatedAt: string;
  sections: PrivacySection[];
  faqs: { q: Bi; a: Bi }[];
} = {
  h1: { zh: '隐私政策与数据使用说明', en: 'Privacy policy and how we use data' },
  intro: {
    zh: '本页说明云端智荐（ChinGEO）在处理您通过本网站提交的信息时遵循的做法。使用本站的测评、预约与咨询功能，即表示您已阅读并理解本说明。',
    en: 'This page explains how ChinGEO (云端智荐) handles information you submit through this website. By using the audit, booking and consultation features, you acknowledge that you have read and understood this notice.',
  },
  updatedAt: '2026-12-29',
  sections: [
    {
      heading: { zh: '我们收集哪些信息', en: 'What we collect' },
      body: {
        zh: `- **免费 AI 可见性测评**：您需要填写官网域名或品牌名称、联系人姓名与手机号。域名或品牌名用于我们发起测评；提交后由顾问在后台发起，不会在页面上即时展示结果。联系人与手机号用于联系您、交付报告，并在需要时安排 30 分钟诊断会。您选填的关注平台与备注只给顾问参考。
- **预约与咨询**：通过预约诊断会或 AI 售前顾问留下的联系信息，用于回复您的咨询。
- **客户后台**：如果您是客户，后台会保存您授权我们分析的站点、线索与测评记录，用于提供服务与出具报告。
- **自动收集的技术信息**：本站使用访问统计与会话分析组件，会记录页面访问、浏览器与设备类型等聚合信息，用于改进网站体验。`,
        en: `- **Free AI visibility audit**: you provide a website domain or brand name, a contact name and a mobile number. The domain or brand is used by our team to run the audit; it is started by an adviser after you apply, and results are not shown instantly on the page. Your name and number are used to contact you, deliver the report and, where needed, arrange a 30-minute diagnosis call. The platforms you pick and any notes are optional and only guide the adviser.
- **Bookings and consultations**: contact details left through a booking or the AI pre-sales advisor are used to reply to your enquiry.
- **Client console**: if you are a client, the console stores the sites, leads and audit records you authorised us to analyse, so we can deliver the service and issue reports.
- **Automated technical data**: the site uses analytics and session components that record aggregate page visits, browser and device types to improve the experience. These are not used to identify your business secrets.`,
      },
    },
    {
      heading: { zh: '我们如何使用您的信息', en: 'How we use your information' },
      body: {
        zh: `- 生成并发送您申请的 AI 可见性测评报告；
- 在您同意的前提下安排诊断会、方案沟通与后续服务；
- 回复您的问题，并在您主动咨询时提供与出海 GEO、SEO 相关的信息；
- 改进本站内容、工具与用户体验。
我们不会把您的联系方式出售或出租给第三方，也不会用于与本页说明无关的目的。`,
        en: `- Generate and send the AI visibility audit report you requested;
- Arrange diagnosis calls, proposal discussions and follow-up services with your consent;
- Answer your questions and, when you ask, provide information about export GEO and SEO;
- Improve the content, tools and experience of this site.
We do not sell or rent your contact details to third parties, and we do not use them for purposes unrelated to this notice.`,
      },
    },
    {
      heading: { zh: '测评中向 AI 平台发送的内容', en: 'What is sent to AI platforms during an audit' },
      body: {
        zh: 'AI 可见性测评会以海外买家的视角，就您填写的域名或品牌名称向 ChatGPT、Perplexity、Gemini 等 AI 平台发起公开查询，用来统计品牌被提及与被引用的情况。发送的是您主动提交的域名或品牌名称，不是您的联系人姓名或手机号，也不是您的私有资料。这些回答可能被相应平台按其自身政策处理。',
        en: 'The audit asks AI platforms such as ChatGPT, Perplexity and Gemini public, buyer-style questions about the domain or brand you entered, in order to count mentions and citations. What is sent is the domain or brand name you submitted — not your contact name, mobile number or private material. Answers may be handled by those platforms under their own policies.',
      },
    },
    {
      heading: { zh: '信息的存储与保护', en: 'Storage and protection' },
      body: {
        zh: '您提交的信息存储在本站运行所需的数据库中，仅由内部授权人员在处理您的请求时访问。我们采取合理的管理与技术措施保护信息安全，但互联网传输无法保证绝对安全，请您理解。',
        en: 'Information you submit is stored in the database that runs this site and is accessed only by authorised staff when handling your request. We apply reasonable administrative and technical measures to protect it, but no internet transmission can be guaranteed absolutely secure.',
      },
    },
    {
      heading: { zh: '第三方服务', en: 'Third-party services' },
      body: {
        zh: '本站使用 Vercel 提供托管与访问分析，使用 Microsoft Clarity 了解页面使用情况，测评功能会调用 AI 平台接口。这些第三方按其各自的隐私政策处理相关数据。本站嵌入的第三方脚本仅在正式站点加载。',
        en: 'This site uses Vercel for hosting and analytics, Microsoft Clarity to understand page usage, and AI platform APIs for the audit. These third parties process data under their own privacy policies. Embedded third-party scripts load only on the production site.',
      },
    },
    {
      heading: { zh: '您的权利', en: 'Your rights' },
      body: {
        zh: '您可以请求访问、更正或删除您通过本站提交的个人信息，也可以撤回此前同意。请通过下方企业邮箱与我们联系，我们会在核实身份后处理您的请求。',
        en: 'You may request access to, correction of, or deletion of the personal information you submitted through this site, and may withdraw consent previously given. Please contact us at the company email below; we will act on your request after verifying your identity.',
      },
    },
    {
      heading: { zh: '政策更新', en: 'Changes to this policy' },
      body: {
        zh: '本页内容可能随本站功能调整而更新，更新日期显示在页面顶部。重大变更会在页面上明确标注。',
        en: 'This page may be updated as the site evolves; the update date is shown at the top. Material changes will be clearly indicated on the page.',
      },
    },
    {
      heading: { zh: '联系我们', en: 'Contact us' },
      body: {
        zh: '如对本隐私政策有疑问或需要行使上述权利，请联系：深圳市云端智荐科技有限公司，企业邮箱 [chingeo@chingeo.com](mailto:chingeo@chingeo.com)。',
        en: 'For questions about this policy or to exercise the rights above, contact: Shenzhen Cloudwise Zhijian Technology Co., Ltd., email [chingeo@chingeo.com](mailto:chingeo@chingeo.com).',
      },
    },
  ],
  faqs: [
    {
      q: { zh: '测评需要填写手机号，会被用于推销吗？', en: 'Do I need to give a phone number, and will it be used for sales calls?' },
      a: {
        zh: '手机号仅用于发送测评报告和安排您主动预约的诊断会，不会出售或出租给第三方，也不用于与本页说明无关的推销。',
        en: 'The mobile number is used only to send the audit report and arrange a diagnosis call you request. It is not sold or rented to third parties and is not used for unrelated marketing.',
      },
    },
    {
      q: { zh: '提交的品牌或域名会被怎么用？', en: 'How is the brand or domain I submit used?' },
      a: {
        zh: '仅用于以买家视角向 AI 平台发起公开查询、统计提及与引用情况。不会把您的客户名单或私有资料提交给 AI。',
        en: 'It is used only to run public, buyer-style queries on AI platforms and count mentions and citations. Your customer list or private material is never submitted to the AI.',
      },
    },
    {
      q: { zh: '如何删除我提交的信息？', en: 'How do I delete the information I submitted?' },
      a: {
        zh: '发送邮件至 chingeo@chingeo.com 说明诉求，我们在核实身份后处理删除或更正请求。',
        en: 'Email chingeo@chingeo.com with your request. After verifying your identity, we will process the deletion or correction.',
      },
    },
  ],
};
