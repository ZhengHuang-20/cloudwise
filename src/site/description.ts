/**
 * meta description 的长度规则，src/site/meta.ts 与检查脚本共用（单元测试见 tests/description.test.ts）。
 *
 * Bing 网站扫描把 65～85 字（中文）与 140～160 字符（英文）的描述也判为「过短」（2026-12-22 扫描），所以下限抬到中文 110 字、英文 165 字符；
 * 搜索结果的摘要大约显示中文 80 字、英文 160 字符，更长的部分可能被截断，因此开头第一句必须自成完整的一句话。超长的描述会被截断，
 * 截在半句话中间（「…was kept under the…」）的摘要读起来像坏掉的页面，点击率更低。所以按以下顺序收敛：
 * 1. 在句末（。！？. ! ?）断开，断开处不短于下限时直接用整句，不加省略号；
 * 2. 在分句处断开（中文的，；：、，英文的 ; : — 与引出新分句的逗号），加省略号；
 * 3. 都断不开才按字截断：英文不截半个单词、去掉结尾的虚词（the、with、to…），中文不把夹着的英文单词截一半。
 * 过短时原样返回，由内容层补足，这里不硬凑。
 */
import type { Lang } from '../lib/i18n';

export const DESCRIPTION_LIMIT: Record<Lang, { min: number; max: number }> = {
  zh: { min: 110, max: 140 },
  en: { min: 165, max: 190 },
};

/** 摘要长度按字符（码点）计：汉字与英文字母都算 1 */
export const descriptionWidth = (text: string) => [...text].length;

/** 英文截断后不能停在这些词上：读起来是半句话 */
const EN_TRAILING_WORDS =
  /\s+(a|an|the|and|or|but|of|to|for|from|with|without|on|in|at|by|as|into|than|that|which|who|how|what|when|where|is|are|was|were|be|can|so|its|their|your|our|vs)$/i;

/** 英文里引出新分句的逗号：逗号后面跟着这些词时，在逗号处断开是完整的一截 */
const EN_CLAUSE_COMMA = /,(?=\s+(?:so|and|but|which|while|then|plus|with|because|or|where|when|from|including)\b)/gi;

const trimTail = (text: string) => text.replace(/[\s（(（,，、;；:：—–-]+$/u, '');

/** 在最后一个落在区间内的分句处截断，返回去掉结尾标点后的文字；找不到时返回空串。长度按截断后的结果算，省略号也计入 */
function cutAtLastBoundary(text: string, pattern: RegExp, min: number, max: number): string {
  let found = '';
  for (const match of text.matchAll(pattern)) {
    const head = trimTail(text.slice(0, match.index ?? 0));
    const width = descriptionWidth(head) + 1;
    if (width >= min && width <= max) found = head;
  }
  return found;
}

export function fitDescription(text: string, lang: Lang): string {
  const { min, max } = DESCRIPTION_LIMIT[lang];
  const clean = text.replace(/\s+/g, ' ').trim();
  if (descriptionWidth(clean) <= max) return clean;

  // 1. 句末
  let atSentence = -1;
  for (const match of clean.matchAll(/[。！？!?]|\.(?=\s|$)/g)) {
    const end = (match.index ?? 0) + match[0].length;
    if (descriptionWidth(clean.slice(0, end)) <= max) atSentence = end;
  }
  if (atSentence > 0 && descriptionWidth(clean.slice(0, atSentence)) >= min) return clean.slice(0, atSentence).trim();

  // 2. 分句：英文先找分号、冒号、破折号，再找引出新分句的逗号；中文找，；：、与左括号
  const clauses = lang === 'en' ? [/[;:](?=\s)|\s[—–]\s/g, EN_CLAUSE_COMMA] : [/[，；：、（]/g];
  for (const pattern of clauses) {
    const head = cutAtLastBoundary(clean, pattern, min, max);
    if (head) return `${head}…`;
  }

  // 3. 按字截断
  let cut = [...clean].slice(0, max - 1).join('');
  if (lang === 'en') {
    const space = cut.lastIndexOf(' ');
    if (space > max * 0.6) cut = cut.slice(0, space);
    cut = trimTail(cut);
    // 去掉结尾的虚词，但不能因此短于下限（过短的描述 Bing 会判为问题，宁可留一个虚词）
    while (EN_TRAILING_WORDS.test(cut)) {
      const shorter = trimTail(cut.replace(EN_TRAILING_WORDS, ''));
      if (descriptionWidth(shorter) + 1 < min) break;
      cut = shorter;
    }
  } else {
    // 中文描述里可能夹着英文词（如 Authoritativeness），别把单词截一半
    cut = cut.replace(/[A-Za-z0-9]+$/, '');
  }
  return `${trimTail(cut)}…`;
}
