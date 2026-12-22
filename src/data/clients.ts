import type { Bi } from '../lib/i18n';

/**
 * 服务过的企业：首页「服务过的企业」与案例列表页共用。单独成文件，首页引入时不会带上全部案例正文。
 * 只列用户确认可以列名的企业（docs/fact-check.md）；没有授权，不放 logo，也不写合作细节。
 */

/**
 * 已对接并出具过出海报告的企业（用户 2026-11-24 确认可以列名，合作细节不公开）。
 * 只写「出具出海报告、给出分析与建议」这一件事，不写行业、结果、数据或评价；新增前先登记 docs/fact-check.md。
 * 英文名用户没有提供，英文页面也写中文名，不自行音译。
 */
export const ENGAGED_COMPANIES: string[] = ['东胜物联', '南京凯利德', '江苏卡拿翰机电'];

export const ENGAGED_COMPANIES_NOTE = {
  title: { zh: '其他已对接的企业', en: 'Other companies we have worked with' },
  body: {
    zh: '我们还为下列企业做过一次海外买家视角的网站诊断，做了分析并给出建议。合作细节不公开，所以这里不写数据与结果，只列企业名称。',
    en: 'We have also diagnosed the websites, from an overseas buyer’s view, of the companies below. Details of the work are not public, so no data or results are given here, only the company names.',
  },
};

/**
 * 首页信任条「服务过的企业」（用户 2026-12-07 同意，2026-12-17 补充已公开案例）：公开案例在前，其后是出过出海报告的企业。
 * note 只写可公开核对的事实（爱康医疗的港股代码）。
 */
export const SERVED_COMPANIES: { name: Bi; note?: Bi }[] = [
  { name: { zh: '爱康医疗', en: 'Aikang Medical' }, note: { zh: '港股 1789.HK', en: 'HKEX: 1789' } },
  { name: { zh: '泰宁科创', en: 'Taining Tech' } },
  { name: { zh: '北京智芯原动', en: 'ICETECH' } },
  { name: { zh: '成都宏明电子', en: 'Shieldtechnic' } },
  { name: { zh: '诺比侃', en: 'Nuobikan' } },
  { name: { zh: '清迈香柏树国际学校', en: 'Chiangmai Cedar International School' } },
  ...ENGAGED_COMPANIES.map((zh) => ({ name: { zh, en: zh } })),
];
