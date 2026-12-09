import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { breadcrumbMismatch, canonicalOf, faqQuestionsNotVisible, htmlLang, visibleBreadcrumbs, visibleText } from '../scripts/qa-checks';

const ld = (data: unknown) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
const nav = (...labels: string[]) =>
  `<nav aria-label="Breadcrumb"><ol>${labels
    .map((label, i) => (i < labels.length - 1 ? `<li><a href="/">${label}</a></li>` : `<li><svg></svg><span aria-current="page">${label}</span></li>`))
    .join('')}</ol></nav>`;
const breadcrumbList = (...names: string[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: names.map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })),
});

describe('qa-checks', () => {
  it('visibleText 去掉脚本与标签并解码实体', () => {
    assert.equal(visibleText('<p>A &amp; B</p><script>var x = "hidden"</script><b>C</b>'), 'A & B C');
  });

  it('FAQ 问题不在正文里时报出来', () => {
    const faq = { '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'GEO 能保证推荐吗？' }, { name: 'Hidden question?' }] };
    const html = `<html><body>${ld({ '@graph': [faq] })}<h3>GEO 能保证推荐吗？</h3></body></html>`;
    assert.deepEqual(faqQuestionsNotVisible(html), ['Hidden question?']);
  });

  it('面包屑一致时不报', () => {
    const html = `${nav('Home', 'Services', 'GEO')}${ld({ '@graph': [breadcrumbList('Home', 'Services', 'GEO')] })}`;
    assert.deepEqual(visibleBreadcrumbs(html), ['Home', 'Services', 'GEO']);
    assert.equal(breadcrumbMismatch(html), null);
  });

  it('JSON-LD 用了长标题时报出来', () => {
    const html = `${nav('Home', 'Services', 'GEO')}${ld({ '@graph': [breadcrumbList('Home', 'Services', 'GEO services: Generative Engine Optimization')] })}`;
    assert.deepEqual(breadcrumbMismatch(html), {
      visible: ['Home', 'Services', 'GEO'],
      jsonLd: ['Home', 'Services', 'GEO services: Generative Engine Optimization'],
    });
  });

  it('页面没有可见面包屑时不比较', () => {
    assert.equal(breadcrumbMismatch(ld({ '@graph': [breadcrumbList('Home', 'About')] })), null);
  });

  it('canonicalOf 读出 canonical（属性顺序不限）', () => {
    assert.equal(canonicalOf('<link rel="canonical" href="https://chingeo.com/services"/>'), 'https://chingeo.com/services');
    assert.equal(canonicalOf('<link href="https://chingeo.com/zh/services" rel="canonical"/>'), 'https://chingeo.com/zh/services');
    assert.equal(canonicalOf('<p>none</p>'), '');
  });
});

describe('htmlLang', () => {
  it('读出 <html lang>，用来区分仅中文站与双语站', () => {
    assert.equal(htmlLang('<!DOCTYPE html><html lang="zh-CN" class="x"><head>'), 'zh-CN');
    assert.equal(htmlLang('<html class="x" lang="en">'), 'en');
    assert.equal(htmlLang('<p>none</p>'), '');
  });
});
