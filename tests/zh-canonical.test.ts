/**
 * chingeo.com 在中文站 yunduanzhijian.com 上线后的配置（Vercel 环境变量 NEXT_PUBLIC_ZH_CANONICAL=cn）：
 * chingeo.com/zh/* 仍可访问，但中文规范地址改指 yunduanzhijian.com。
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

delete process.env.NEXT_PUBLIC_SITE_URL;
delete process.env.NEXT_PUBLIC_SITE_LANG;
process.env.NEXT_PUBLIC_ZH_CANONICAL = 'cn';

const site = await import('../src/lib/site');
const { pageSchema } = await import('../src/site/schema');

type Json = Record<string, unknown>;

describe('ZH_CANONICAL=cn：中文规范地址交给 yunduanzhijian.com', () => {
  it('仍是双语站，中文规范地址在 yunduanzhijian.com', () => {
    assert.equal(site.SITE_MODE, 'bilingual');
    assert.equal(site.pageUrl('/services/geo', 'zh'), 'https://yunduanzhijian.com/services/geo');
    assert.equal(site.pageUrl('/services/geo', 'en'), 'https://chingeo.com/services/geo');
  });

  it('chingeo.com 的 sitemap、llms.txt 不再列中文页面', () => {
    assert.equal(site.listsLang('en'), true);
    assert.equal(site.listsLang('zh'), false);
  });

  it('Organization 仍用 chingeo.com，并在 sameAs 里写上中文站', () => {
    const org = (pageSchema({ kind: 'home' }, 'en')['@graph'] as Json[]).find((node) => node['@type'] === 'Organization')!;
    assert.equal(org['@id'], 'https://chingeo.com/#organization');
    assert.ok((org.sameAs as string[]).includes('https://yunduanzhijian.com'));
  });
});
