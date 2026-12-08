import { llmsFullTxt, textResponse } from '../../../../src/site/llms';

// 双语站 chingeo.com 的中文全文版（/zh/llms-full.txt），构建时生成；仅中文站的全文版在根路径 /llms-full.txt
export const dynamic = 'force-static';

export function GET() {
  return textResponse(llmsFullTxt('zh'));
}
