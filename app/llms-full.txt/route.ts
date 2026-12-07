import { SITE_LANG } from '../../src/lib/site';
import { llmsFullTxt, textResponse } from '../../src/site/llms';

// 网站内容全文版（当前站点的语言：中文站是中文，英文站是英文），构建时生成
export const dynamic = 'force-static';

export function GET() {
  return textResponse(llmsFullTxt(SITE_LANG));
}
