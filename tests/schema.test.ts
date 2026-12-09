import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { crumbs, pageSchema } from '../src/site/schema';
import { allRoutes, isIndexable, routePath, type Route } from '../src/site/routes';
import { routeMeta } from '../src/site/meta';
import { solutionList } from '../src/data/caseStudiesData';
import { glossaryList } from '../src/data/glossaryData';

type Json = Record<string, unknown>;
const graph = (route: Route, lang: 'zh' | 'en') => (pageSchema(route, lang)['@graph'] as Json[]) ?? [];
const node = (route: Route, lang: 'zh' | 'en', type: string) => graph(route, lang).find((n) => n['@type'] === type);

describe('BreadcrumbList 与页面上的面包屑一致', () => {
  it('当前页用页面上的短名，而不是 <title> 里的长标题', () => {
    assert.deepEqual(
      crumbs({ kind: 'service', slug: 'geo' }, 'zh').map((c) => c.name),
      ['首页', '服务', 'GEO 优化']
    );
    assert.deepEqual(
      crumbs({ kind: 'term', slug: 'geo' }, 'en').map((c) => c.name),
      ['Home', 'Glossary', glossaryList('en').find((t) => t.id === 'term-geo')!.term]
    );
    assert.deepEqual(
      crumbs({ kind: 'case', slug: 'ak-medical' }, 'zh').map((c) => c.name),
      ['首页', '案例', '爱康医疗']
    );
    assert.deepEqual(
      crumbs({ kind: 'lesson', course: 'geo', slug: 'c-1-1' }, 'zh').map((c) => c.path),
      ['/', '/academy', '/academy/geo', '/academy/geo/c-1-1']
    );
  });

  it('所有可索引页面的面包屑：从首页开始、最后一项指向本页、名称不为空', () => {
    for (const route of allRoutes().filter(isIndexable)) {
      for (const lang of ['zh', 'en'] as const) {
        const trail = crumbs(route, lang);
        if (route.kind === 'home') {
          assert.equal(trail.length, 0);
          continue;
        }
        assert.equal(trail[0].path, '/', routePath(route));
        assert.equal(trail[trail.length - 1].path, routePath(route));
        for (const item of trail) assert.ok(item.name.trim(), `${routePath(route)} 有空名称`);
      }
    }
  });

  it('一级页面的面包屑名称是栏目名，不是 SEO 长标题', () => {
    for (const kind of ['services', 'cases', 'academy', 'insights', 'glossary', 'audit', 'about', 'configurator'] as const) {
      const route = { kind } as Route;
      for (const lang of ['zh', 'en'] as const) {
        const last = crumbs(route, lang).at(-1)!.name;
        assert.notEqual(last, routeMeta(route, lang).title, `${kind}（${lang}）`);
        assert.ok([...last].length <= 24, `${kind}（${lang}）的面包屑名称过长：${last}`);
      }
    }
  });
});

describe('行业方案页的结构化数据', () => {
  for (const solution of solutionList('zh')) {
    const slug = solution.id.replace(/^solution-/, '');
    it(`${slug}：主体是 Service，由本站 Organization 提供，不带价格`, () => {
      for (const lang of ['zh', 'en'] as const) {
        const route: Route = { kind: 'solution', slug };
        const service = node(route, lang, 'Service');
        assert.ok(service, '缺少 Service');
        assert.deepEqual(service.provider, { '@id': 'https://chingeo.com/#organization' });
        assert.equal(service.offers, undefined, '站点不展示价格，Service 不能带 offers');
        assert.equal(node(route, lang, 'Article'), undefined, '方案页不再输出 Article');
        const page = node(route, lang, 'WebPage')!;
        assert.deepEqual(page.mainEntity, { '@id': service['@id'] });
      }
    });
  }
});

describe('全站结构化数据', () => {
  it('不出现价格字段', () => {
    for (const route of allRoutes().filter(isIndexable)) {
      for (const lang of ['zh', 'en'] as const) {
        const text = JSON.stringify(pageSchema(route, lang));
        assert.doesNotMatch(text, /"(price|priceRange|priceSpecification|lowPrice|highPrice)"/, routePath(route));
      }
    }
  });
});

describe('两个官网的关联（默认：中文站还没上线）', () => {
  it('ZH_CANONICAL=self 时 sameAs 不写 yunduanzhijian.com', () => {
    const org = node({ kind: 'home' }, 'en', 'Organization')!;
    assert.equal(org['@id'], 'https://chingeo.com/#organization');
    assert.ok(!(org.sameAs as string[]).some((url) => url.includes('yunduanzhijian.com')));
  });
});
