/**
 * 仅中文站 yunduanzhijian.com（ICP 备案，面向国内）的部署：中文在根路径，英文交给 chingeo.com。
 * 站点模式在模块加载时由环境变量决定，所以先设环境变量，再动态引入（node:test 每个测试文件单独一个进程）。
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { redirectResolver, type Rule } from './support/redirects';

process.env.NEXT_PUBLIC_SITE_URL = 'https://yunduanzhijian.com';
delete process.env.NEXT_PUBLIC_SITE_LANG;
delete process.env.NEXT_PUBLIC_ZH_CANONICAL;
delete process.env.NEXT_PUBLIC_ICP_RECORD;

const site = await import('../src/lib/site');
const { localizePath, splitLocale } = await import('../src/site/locale');
const { pageSchema } = await import('../src/site/schema');
const { default: nextConfig } = await import('../next.config.mjs');
const rules = (await nextConfig.redirects!()) as Rule[];
const resolve = redirectResolver(rules);

type Json = Record<string, unknown>;

describe('仅中文站：模式与规范地址', () => {
  it('按 NEXT_PUBLIC_SITE_URL 识别为仅中文站', () => {
    assert.equal(site.SITE_LANG, 'zh');
    assert.equal(site.SITE_MODE, 'zh-only');
  });

  it('中文页面的规范地址在 yunduanzhijian.com 根路径，英文版指向 chingeo.com', () => {
    assert.equal(site.pageUrl('/', 'zh'), 'https://yunduanzhijian.com');
    assert.equal(site.pageUrl('/services/geo', 'zh'), 'https://yunduanzhijian.com/services/geo');
    assert.equal(site.pageUrl('/services/geo', 'en'), 'https://chingeo.com/services/geo');
  });

  it('页脚显示 ICP 备案号（工信部 2026-12-17 审核通过）', () => {
    assert.equal(site.ICP_RECORD, '粤ICP备2026209160号');
  });

  it('sitemap、llms.txt 只列中文页面', () => {
    assert.equal(site.listsLang('zh'), true);
    assert.equal(site.listsLang('en'), false);
  });

  it('站内链接不带 /zh 前缀', () => {
    assert.equal(localizePath('/services', 'zh'), '/services');
    assert.equal(localizePath('/', 'zh'), '/');
    assert.deepEqual(splitLocale('/services/geo'), { lang: 'zh', path: '/services/geo' });
  });
});

describe('仅中文站：跳转', () => {
  const cases: [string, string][] = [
    ['/en', 'https://chingeo.com/'],
    ['/en/services', 'https://chingeo.com/services'],
    ['/en/services/geo.md', 'https://chingeo.com/services/geo.md'],
    ['/zh', '/'],
    ['/zh/services', '/services'],
    ['/zh/services/geo.md', '/services/geo.md'],
    ['/index', '/'],
    ['/services/fde', '/services'],
  ];
  for (const [from, to] of cases) {
    it(`${from} → ${to}（永久跳转、Location 非空）`, () => {
      const hit = resolve(from);
      assert.ok(hit, `${from} 没有命中任何跳转规则`);
      assert.equal(hit.rule.permanent, true);
      assert.equal(hit.location, to);
    });
  }

  it('中文内容页本身不跳转', () => {
    for (const path of ['/', '/services', '/solutions/solar-pv', '/glossary/geo', '/audit']) assert.equal(resolve(path), null, path);
  });

  it('www.yunduanzhijian.com 永久跳到裸域', () => {
    const www = rules.find((rule) => rule.has);
    assert.ok(www);
    assert.equal(www.destination, 'https://yunduanzhijian.com/:path*');
  });
});

describe('仅中文站：结构化数据', () => {
  const graph = pageSchema({ kind: 'services' }, 'zh')['@graph'] as Json[];
  const org = graph.find((node) => node['@type'] === 'Organization')!;

  it('Organization 用中文站自己的域名，并在 sameAs 里写上 chingeo.com', () => {
    assert.equal(org['@id'], 'https://yunduanzhijian.com/#organization');
    assert.equal(org.url, 'https://yunduanzhijian.com');
    assert.ok((org.sameAs as string[]).includes('https://chingeo.com'));
  });

  it('页面与面包屑的地址都在 yunduanzhijian.com', () => {
    const page = graph.find((node) => String(node['@id']).endsWith('#webpage'))!;
    assert.equal(page.url, 'https://yunduanzhijian.com/services');
    const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList')!.itemListElement as Json[];
    for (const item of crumbs) assert.match(String(item.item), /^https:\/\/yunduanzhijian\.com(\/|$)/);
  });
});
