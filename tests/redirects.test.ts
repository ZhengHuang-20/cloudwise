/**
 * next.config.mjs 的跳转规则（默认是双语站 chingeo.com 的配置；仅中文站见 zh-only.test.ts）。
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import nextConfig from '../next.config.mjs';
import { redirectResolver, type Rule } from './support/redirects';

const rules = (await nextConfig.redirects!()) as Rule[];
const resolve = redirectResolver(rules);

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
