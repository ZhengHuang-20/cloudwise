// 创始人资料：关于我们页的创始人介绍，以及文章署名作者（src/data/authors.ts）的 Person 结构化数据。
import type { Bi } from '../lib/i18n';

/** 创始人介绍（关于我们页）。项目只写已确认的事实；规模、成果等数据确认后再补 */
export const FOUNDER = {
  name: { zh: '黄拯', en: 'Huang Zheng' },
  title: { zh: '创始人 · 系统架构师', en: 'Founder · Systems architect' },
  /** Person.sameAs：本人运营的账号 */
  sameAs: ['https://www.zhihu.com/people/dou-dou-15-34-65', 'https://space.bilibili.com/375232709'],
  /** Person.knowsAbout：与简介和署名文章的主题对应 */
  knowsAbout: [
    'Generative Engine Optimization (GEO)',
    'Search Engine Optimization (SEO)',
    'Enterprise system architecture',
    'B2B export websites',
  ],
  intro: {
    zh: '12 年企业系统建设经验。先后在保险、支付、电商平台和教育出海领域主导过多个从 0 到 1 的系统，从需求梳理、架构设计到上线运营全程负责。',
    en: '12 years of building enterprise systems. He has led several zero-to-one systems in insurance, payments, e-commerce platforms and education going global, owning everything from requirements and architecture to launch and operations.',
  },
  projects: [
    {
      name: { zh: '泰康 · 经纪人小程序（0 到 1）', en: 'Taikang · agent mini-program (0 to 1)' },
      desc: {
        zh: '在强监管的保险行业，为经纪人搭建展业系统。客户信息高度敏感，每一项功能都要先过合规这一关。',
        en: 'A sales system for insurance agents in a heavily regulated industry. Customer information is highly sensitive, so every feature had to clear compliance first.',
      },
    },
    {
      name: { zh: '贝壳 · 钱包运营自动化系统（0 到 1）', en: 'Beike · wallet operations automation (0 to 1)' },
      desc: {
        zh: '系统直接处理资金流转。账务不能错，权限要分清，每一笔操作都要可追溯。',
        en: 'The system handles money movement directly. Accounting must be exact, permissions clearly separated, and every operation traceable.',
      },
    },
    {
      name: { zh: '快手 · 商户系统低代码自动化（0 到 1）', en: 'Kuaishou · merchant-system low-code automation (0 to 1)' },
      desc: {
        zh: '把复杂多变的商户业务抽象成可配置的规则和流程，业务人员自己改配置，不必每次排期找开发。',
        en: 'Complex, changing merchant operations were abstracted into configurable rules and workflows, so business staff change configuration themselves instead of queuing for developers.',
      },
    },
    {
      name: { zh: '教育软件出海（多次 0 到 1）', en: 'Education software going global (several 0-to-1 builds)' },
      desc: {
        zh: '从海外用户的视角设计产品，处理多语言、海外部署和当地数据合规要求。',
        en: 'Products designed from the overseas user’s point of view, handling multiple languages, overseas deployment and local data-compliance requirements.',
      },
    },
  ] as { name: Bi; desc: Bi }[],
  common: {
    zh: '这些项目有一个共同点：业务在跑，系统要换；用户是真人，数据不能出错。今天我们为出海制造企业做的，是同一件事。',
    en: 'These projects share one trait: the business keeps running while the system is replaced, users are real people, and the data cannot be wrong. What we do for exporting manufacturers today is the same job.',
  } as Bi,
};
