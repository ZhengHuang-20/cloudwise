import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { serviceForTerm } from '../src/site/links';
import { insightsForSolution } from '../src/site/pageData';
import { glossaryList } from '../src/data/glossaryData';
import { INDUSTRY_SOLUTIONS } from '../src/data/caseStudiesData';
import { INSIGHTS } from '../src/data/insights';

describe('serviceForTerm：每个术语都能走到一个服务页', () => {
  it('所有术语（中英文）都有对应服务', () => {
    for (const lang of ['zh', 'en'] as const) {
      for (const term of glossaryList(lang)) assert.ok(serviceForTerm(term), `${term.id}（${lang}）没有对应服务`);
    }
  });

  it('有相关课时时按课时归到课程对应的服务', () => {
    assert.equal(serviceForTerm({ relatedLessonId: 'lesson-c-1-1', category: '技术底座' })?.slug, 'geo');
    assert.equal(serviceForTerm({ relatedLessonId: 'lesson-a-1-4', category: 'SEO/GEO' })?.slug, 'website');
  });

  it('没有相关课时时按分类兜底', () => {
    assert.equal(serviceForTerm({ category: '技术底座' })?.slug, 'website');
    assert.equal(serviceForTerm({ category: 'SEO/GEO' })?.slug, 'geo');
    assert.equal(serviceForTerm({ category: '智能客服' })?.slug, 'ai-customer-service');
    // 课时 id 认不出来时同样按分类兜底，不挂到错误的服务上
    assert.equal(serviceForTerm({ relatedLessonId: 'lesson-x-9-9', category: '技术底座' })?.slug, 'website');
  });
});

describe('insightsForSolution：行业方案页的相关文章', () => {
  it('只返回 relatedSolutions 写了该方案的文章，最多 3 篇', () => {
    for (const solution of INDUSTRY_SOLUTIONS) {
      const slug = solution.id.replace(/^solution-/, '');
      const items = insightsForSolution(slug);
      assert.ok(items.length <= 3);
      for (const item of items) assert.ok(item.relatedSolutions?.includes(slug), `${item.slug} 不属于 ${slug}`);
    }
  });

  it('只挂这一个方案的行业专文排在前面', () => {
    const items = insightsForSolution('solar-pv');
    assert.equal(items[0]?.slug, 'geo-solar-pv');
    const widths = items.map((item) => item.relatedSolutions!.length);
    assert.deepEqual(widths, [...widths].sort((a, b) => a - b));
  });

  it('不改动 INSIGHTS 本身的顺序', () => {
    const before = INSIGHTS.map((item) => item.slug).join();
    insightsForSolution('manufacturing', 10);
    assert.equal(INSIGHTS.map((item) => item.slug).join(), before);
  });
});
