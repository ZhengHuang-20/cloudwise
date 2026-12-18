/**
 * 测评里「AI 实际搜了什么词」的汇总。纯函数，前端（报告页）与服务端（PDF、Markdown）共用。
 *
 * 搜索词来自各平台联网搜索时的真实检索（OpenAI Responses API 的 web_search_call、Gemini 的 webSearchQueries），
 * 不是我们提问的原文。Perplexity 与经 OpenRouter 的平台不返回这些词，对应记录没有 queries 字段，
 * 汇总时不会出现在结果里，也不能据此判断“它没搜”。
 */

export interface QueryLogEntry {
  engine: string;
  ok: boolean;
  queries?: string[];
}

export interface EngineQueries {
  engine: string;
  /** 去重后的搜索词与出现次数，按次数从多到少 */
  queries: { text: string; count: number }[];
}

export function searchQueriesByEngine(log: QueryLogEntry[] | null | undefined): EngineQueries[] {
  const byEngine = new Map<string, Map<string, { text: string; count: number }>>();
  for (const entry of log ?? []) {
    if (!entry.ok || !entry.queries) continue;
    const bucket = byEngine.get(entry.engine) ?? new Map();
    byEngine.set(entry.engine, bucket);
    for (const raw of entry.queries) {
      const text = raw.trim();
      if (!text) continue;
      const key = text.toLowerCase();
      const hit = bucket.get(key);
      if (hit) hit.count++;
      else bucket.set(key, { text, count: 1 });
    }
  }
  return [...byEngine]
    .map(([engine, bucket]) => ({ engine, queries: [...bucket.values()].sort((a, b) => b.count - a.count) }))
    .filter((e) => e.queries.length > 0);
}

/** 平台返回的搜索词：去空、去重、限制条数与长度，避免日志过大 */
export function cleanQueries(list: unknown[], maxCount = 8, maxLen = 200): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    if (typeof item !== 'string') continue;
    const text = item.replace(/\s+/g, ' ').trim().slice(0, maxLen);
    const key = text.toLowerCase();
    if (!text || seen.has(key)) continue;
    seen.add(key);
    out.push(text);
    if (out.length >= maxCount) break;
  }
  return out;
}
