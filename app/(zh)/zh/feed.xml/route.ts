import { feedResponse } from '../../../../src/site/feed';

// 双语站 chingeo.com 的中文「GEO 洞察」RSS（/zh/feed.xml），构建时生成；仅中文站的 RSS 在根路径 /feed.xml
export const dynamic = 'force-static';

export function GET() {
  return feedResponse('zh');
}
