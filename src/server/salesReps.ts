/**
 * 销售代表的手机号（只在服务端使用，不要从前端代码 import）。
 * 2026-12 起网站不再公开任何联系电话；这里的号码只用于后台「线索管理」把线索分配给销售代表并发送短信
 * （routes/analytics.ts）与测评报告 PDF（auditPdf.ts）。姓名与职务在 src/data/salesTeam.ts，按英文姓名对应。
 */
import { SALES_TEAM, type SalesMember } from '../data/salesTeam';

/** 英文姓名 → 11 位手机号 */
const PHONES: Record<string, string> = {
  'Zhou Rongyue': '13880491401',
  'Wu Keyi': '13912085558',
  'Cui Yue': '13811954582',
  'Fu Yue': '13438197470',
};

export interface SalesRep extends SalesMember {
  phone: string;
}

export const CONTACTS: SalesRep[] = SALES_TEAM.map((m) => ({ ...m, phone: PHONES[m.nameEn] ?? '' })).filter((m) => m.phone);

/** 13880491401 → 138 8049 1401 */
export const formatPhone = (phone: string) => phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3');
