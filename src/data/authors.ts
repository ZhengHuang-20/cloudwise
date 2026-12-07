import { SAME_AS } from '../lib/site';
import { FOUNDER } from './founder';

/**
 * 文章作者：id → 署名资料。
 * - person：Person，@id 为 `${SITE_URL}/#<id>`，介绍页为 /about；文章页输出完整节点。
 * - organization：公司署名（「ChinGEO 每周文章」这类品牌专栏），输出 Organization 节点。
 */
export const AUTHORS = {
  founder: { kind: 'person' as const, ...FOUNDER },
  chingeo: {
    kind: 'organization' as const,
    name: { zh: 'ChinGEO（云端智荐）', en: 'ChinGEO' },
    title: { zh: 'GEO 内容团队', en: 'GEO content team' },
    sameAs: SAME_AS,
  },
};

export type AuthorId = keyof typeof AUTHORS;
