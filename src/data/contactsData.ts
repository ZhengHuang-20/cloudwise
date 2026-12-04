/**
 * 对外联系人。页脚、方案空间与 AI 顾问知识库（src/server/knowledge.ts）都引用这里，
 * 换人或换号码只改这一处。
 */
export interface Contact {
  name: string;
  /** 英文姓名（拼音），英文界面使用 */
  nameEn: string;
  /** 职务，如“西南大区客户经理” */
  title: string;
  titleEn: string;
  /** 11 位手机号，展示时用 formatPhone 分段 */
  phone: string;
}

export const CONTACTS: Contact[] = [
  { name: '周荣岳', nameEn: 'Zhou Rongyue', title: '江浙沪销售负责人', titleEn: 'Jiangsu-Zhejiang-Shanghai Sales Lead', phone: '13880491401' },
  { name: '吴科一', nameEn: 'Wu Keyi', title: '江苏办事处负责人', titleEn: 'Jiangsu Office Lead', phone: '13912085558' },
  { name: '崔跃', nameEn: 'Cui Yue', title: '华北大区负责人', titleEn: 'North China Regional Lead', phone: '13811954582' },
  { name: '付越', nameEn: 'Fu Yue', title: '西南大区负责人', titleEn: 'Southwest Regional Lead', phone: '13438197470' },
];

/** 13880491401 → 138 8049 1401 */
export const formatPhone = (phone: string) => phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3');
