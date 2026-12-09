/**
 * 按 next start 的方式解析 next.config.mjs 的跳转规则：用 Next 自带的 path-to-regexp 匹配 source、拼出 destination。
 * 通配规则在参数为空时会拼出空字符串，也就是 Location 为空的 308（2026-12-09 发现的 /en 问题），测试里要能复现。
 */
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { match, compile } = require('next/dist/compiled/path-to-regexp') as {
  match: (path: string) => (input: string) => false | { params: Record<string, unknown> };
  compile: (path: string) => (params: Record<string, unknown>) => string;
};

export type Rule = { source: string; destination: string; permanent?: boolean; has?: unknown[] };

/** 第一条命中的规则（带 has 条件的按主机名生效，这里跳过）与拼出的目标地址 */
export const redirectResolver = (rules: Rule[]) => (path: string) => {
  for (const rule of rules) {
    if (rule.has) continue;
    const hit = match(rule.source)(path);
    if (!hit) continue;
    // 跳到另一个域名（仅中文站把 /en 交给 chingeo.com）时，Next 只对路径部分套参数
    const [, origin = '', pathname] = /^(https?:\/\/[^/]+)?(.*)$/.exec(rule.destination)!;
    return { rule, location: origin + compile(pathname || '/')(hit.params) };
  }
  return null;
};
