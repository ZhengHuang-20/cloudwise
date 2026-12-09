/**
 * next.config.mjs 的跳转规则（默认是双语站 chingeo.com 的配置）。
 * 用 Next 自带的 path-to-regexp 按 Next 的方式匹配 source、拼出 destination，复现 next start 的行为：
 * 通配规则在参数为空时会拼出空字符串，返回 Location 为空的 308（2026-12-09 发现的 /en 问题）。
 */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { describe, it } from 'node:test';
import nextConfig from '../next.config.mjs';

const require = createRequire(import.meta.url);
const { match, compile } = require('next/dist/compiled/path-to-regexp') as {
  match: (path: string) => (input: string) => false | { params: Record<string, unknown> };
  compile: (path: string) => (params: Record<string, unknown>) => string;
};

type Rule = { source: string; destination: string; permanent?: boolean; has?: unknown[] };

const rules = (await nextConfig.redirects!()) as Rule[];

/** 第一条命中的规则（带 has 条件的按主机名生效，这里跳过）与拼出的目标地址 */
const resolve = (path: string) => {
  for (const rule of rules) {
    if (rule.has) continue;
    const hit = match(rule.source)(path);
    if (hit) return { rule, location: compile(rule.destination)(hit.params) };
  }
  return null;
};

describe('redirects', () => {
  const cases: [string, string][] = [
    ['/en', '/'],
    ['/en/services', '/services'],
    ['/en/insights/geo-vs-seo', '/insights/geo-vs-seo'],
    ['/index', '/'],
    ['/services/seo-website', '/services/website'],
    ['/services/fde', '/services'],
    ['/academy/fde/e-1-1', '/academy'],
    ['/insights/llms-txt-guide', '/insights'],
    ['/insights/llms-txt-guide.md', '/insights.md'],
  ];
  for (const [from, to] of cases) {
    it(`${from} → ${to}（永久跳转、Location 非空）`, () => {
      const hit = resolve(from);
      assert.ok(hit, `${from} 没有命中任何跳转规则`);
      assert.equal(hit.rule.permanent, true);
      assert.notEqual(hit.location, '', 'Location 不能为空');
      assert.equal(hit.location, to);
    });
  }

  it('正常页面不跳转', () => {
    for (const path of ['/', '/services', '/zh/services', '/solutions/solar-pv', '/audit']) assert.equal(resolve(path), null, path);
  });

  it('www 主机名永久跳到裸域', () => {
    const www = rules.find((rule) => rule.has);
    assert.ok(www);
    assert.equal(www.permanent, true);
    assert.match(www.destination, /^https:\/\/chingeo\.com\/:path\*$/);
  });
});
