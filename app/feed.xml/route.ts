import { SITE_LANG } from '../../src/lib/site';
import { feedResponse } from '../../src/site/feed';

// 「GEO 洞察」RSS（当前站点的语言），构建时生成
export const dynamic = 'force-static';

export function GET() {
  return feedResponse(SITE_LANG);
}
