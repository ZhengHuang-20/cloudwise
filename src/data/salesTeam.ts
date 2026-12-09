/**
 * 销售团队名单（不含任何联系方式，前端可以引用）。
 * 手机号只放在服务端的 src/server/salesReps.ts（后台线索分配短信与测评 PDF 用），
 * 不要把号码放进任何会被打进浏览器脚本的文件。网站不公开联系电话。
 */
export interface SalesMember {
  name: string;
  /** 英文姓名（拼音），同时作为后台分配线索时的唯一标识 */
  nameEn: string;
  /** 职务，如“西南大区负责人” */
  title: string;
  titleEn: string;
}

export const SALES_TEAM: SalesMember[] = [
  { name: '周荣岳', nameEn: 'Zhou Rongyue', title: '江浙沪销售负责人', titleEn: 'Jiangsu-Zhejiang-Shanghai Sales Lead' },
  { name: '吴科一', nameEn: 'Wu Keyi', title: '江苏办事处负责人', titleEn: 'Jiangsu Office Lead' },
  { name: '崔跃', nameEn: 'Cui Yue', title: '华北大区负责人', titleEn: 'North China Regional Lead' },
  { name: '付越', nameEn: 'Fu Yue', title: '西南大区负责人', titleEn: 'Southwest Regional Lead' },
];
