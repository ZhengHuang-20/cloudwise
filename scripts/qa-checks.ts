/**
 * seo-qa.ts 用的 HTML 检查（纯函数，单元测试见 tests/qa-checks.test.ts）：
 * 结构化数据必须与页面上看得见的内容一致（Google 结构化数据通用准则），这里核对两类最容易悄悄走样的：
 * - FAQPage 的每个问题都要在页面正文里出现；
 * - BreadcrumbList 的名称要与页面上的面包屑（<nav aria-label="面包屑|Breadcrumb">）逐项一致。
 */

type Json = Record<string, unknown>;

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'", '&nbsp;': ' ' };

export const decodeHtml = (text: string) => text.replace(/&(?:amp|lt|gt|quot|nbsp|#x27|#39);/g, (m) => ENTITIES[m] ?? m);

const normalize = (text: string) => decodeHtml(text).replace(/\s+/g, ' ').trim();

/** 页面里全部 JSON-LD 节点（展开 @graph）；解析失败的块跳过（由调用方单独报错） */
export function jsonLdNodes(html: string): Json[] {
  const nodes: Json[] = [];
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(block[1]) as Json;
      const graph = data['@graph'];
      nodes.push(...(Array.isArray(graph) ? (graph as Json[]) : [data]));
    } catch {
      // 忽略，seo-qa 的 jsonld 规则会报
    }
  }
  return nodes;
}

/** 用户看得见的文本：去掉脚本、样式与标签，解码实体并合并空白 */
export const visibleText = (html: string) =>
  normalize(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '));

/** FAQPage 里在页面正文找不到的问题 */
export function faqQuestionsNotVisible(html: string): string[] {
  const text = visibleText(html);
  return jsonLdNodes(html)
    .filter((node) => node['@type'] === 'FAQPage')
    .flatMap((node) => (Array.isArray(node.mainEntity) ? (node.mainEntity as Json[]) : []))
    .map((question) => normalize(String(question.name ?? '')))
    .filter((name) => name && !text.includes(name));
}

/** 页面上可见的面包屑（链接与当前项的文字，按顺序）；页面没有面包屑时返回 null */
export function visibleBreadcrumbs(html: string): string[] | null {
  const nav = /<nav\b[^>]*aria-label="(?:面包屑|Breadcrumb)"[^>]*>([\s\S]*?)<\/nav>/.exec(html);
  if (!nav) return null;
  return [...nav[1].matchAll(/<(a|span)\b[^>]*>([^<]*)<\/\1>/g)]
    .map((m) => normalize(m[2]))
    .filter((label) => label && !/^[/›>»·]$/.test(label));
}

/** JSON-LD 面包屑与可见面包屑不一致时返回两边的名称；一致或页面没有可见面包屑时返回 null */
export function breadcrumbMismatch(html: string): { visible: string[]; jsonLd: string[] } | null {
  const visible = visibleBreadcrumbs(html);
  if (!visible) return null;
  const list = jsonLdNodes(html).find((node) => node['@type'] === 'BreadcrumbList');
  if (!list) return null;
  const jsonLd = (Array.isArray(list.itemListElement) ? (list.itemListElement as Json[]) : []).map((item) => normalize(String(item.name ?? '')));
  return JSON.stringify(visible) === JSON.stringify(jsonLd) ? null : { visible, jsonLd };
}

/** <link rel="canonical"> 的地址 */
export const canonicalOf = (html: string) =>
  decodeHtml(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i.exec(html)?.[1] ?? /<link\b[^>]*href="([^"]+)"[^>]*rel="canonical"/i.exec(html)?.[1] ?? '');

/** 页面 <html lang>：仅中文站（yunduanzhijian.com）首页是 zh-CN，双语站（chingeo.com）首页是 en */
export const htmlLang = (html: string) => /<html\b[^>]*\blang="([^"]+)"/i.exec(html)?.[1] ?? '';
