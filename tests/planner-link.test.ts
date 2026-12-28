/**
 * 方案规划（/configurator）的正文入口必须是真实的 <a href>（next/link），不是 JS 按钮：
 * 爬虫不把 <button onClick> 当链接，方案规划页在正文里就会没有任何入链
 * （与 seo/roast-roadmap.md 第 2 条「开始测评是 button 不是链接」同一类问题）。
 * 这里用 react-dom/server 预渲染视图（Next 构建时也是服务端预渲染），断言 href、语言前缀、样式类与文案没变。
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageProvider } from '../src/context/LanguageContext';
import { SiteContext, type SiteActions } from '../src/site/SiteContext';
import { PlannerLink } from '../src/components/PlannerLink';
import { ServicesView } from '../src/views/ServicesView';
import { ServiceDetailView } from '../src/views/ServiceDetailView';
import { SERVICES } from '../src/data/servicesData';
import type { Lang } from '../src/lib/i18n';

/** 与 SiteShell 提供的接口同形；测试里不需要真实的导航与弹窗 */
const actions: SiteActions = {
  navigate: () => undefined,
  openBooking: () => undefined,
  openMySpace: () => undefined,
  goToAudit: () => undefined,
  goToConfigurator: () => undefined,
  prefillConfigurator: () => undefined,
  configuratorPrefill: null,
  goToCourseTarget: () => undefined,
};

const render = (lang: Lang, node: React.ReactElement) =>
  renderToStaticMarkup(
    React.createElement(LanguageProvider, {
      lang,
      children: React.createElement(SiteContext.Provider, { value: actions, children: node }),
    })
  );

const PREFILL = { packageType: 'package-acquisition' };

/** 取出所有指向指定 href 的 <a>（含开始标签与内部文字） */
const anchorsTo = (html: string, href: string) =>
  [...html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)]
    .filter((match) => match[1] === href)
    .map((match) => match[0]);

describe('PlannerLink：指向方案规划的真实链接', () => {
  it('英文站输出根路径 <a href="/configurator">，保留按钮样式与文案', () => {
    const html = render(
      'en',
      React.createElement(PlannerLink, { prefill: PREFILL, className: 'btn btn-primary', children: 'Plan the package' })
    );
    assert.match(html, /^<a\b[^>]*href="\/configurator"[^>]*>Plan the package<\/a>$/);
    assert.match(html, /class="btn btn-primary"/);
  });

  it('双语站的中文页面带 /zh 前缀：href="/zh/configurator"', () => {
    const html = render(
      'zh',
      React.createElement(PlannerLink, { prefill: PREFILL, className: 'btn btn-primary', children: '配置获客组合' })
    );
    assert.match(html, /^<a\b[^>]*href="\/zh\/configurator"[^>]*>配置获客组合<\/a>$/);
    assert.match(html, /class="btn btn-primary"/);
  });
});

describe('服务页的方案规划入口是可爬取的链接', () => {
  it('/services 的「配置获客组合」是 <a href>，不是 button', () => {
    for (const [lang, href, text] of [
      ['zh', '/zh/configurator', '配置获客组合'],
      ['en', '/configurator', 'Plan the package'],
    ] as const) {
      const html = render(lang, React.createElement(ServicesView));
      const anchors = anchorsTo(html, href);
      assert.equal(anchors.length, 1, `${lang} 的 /services 应有且只有 1 个指向 ${href} 的链接`);
      assert.match(anchors[0], new RegExp(`btn btn-primary[^>]*>${text}<`));
      assert.doesNotMatch(html, new RegExp(`<button[^>]*>${text}</button>`), `${lang} 不应再渲染成按钮`);
    }
  });

  it('每个服务详情页的「打开方案规划」是 <a href>，4 个服务 × 中英文都有', () => {
    for (const lang of ['zh', 'en'] as const) {
      const href = lang === 'zh' ? '/zh/configurator' : '/configurator';
      const text = lang === 'zh' ? '打开方案规划' : 'Open the planner';
      for (const svc of SERVICES) {
        const html = render(lang, React.createElement(ServiceDetailView, { slug: svc.slug }));
        const anchors = anchorsTo(html, href);
        assert.equal(anchors.length, 1, `${lang} /services/${svc.slug} 应有且只有 1 个指向 ${href} 的链接`);
        assert.match(anchors[0], new RegExp(`btn btn-secondary[^>]*>${text}<`));
        assert.doesNotMatch(html, new RegExp(`<button[^>]*>${text}</button>`));
      }
    }
  });
});
