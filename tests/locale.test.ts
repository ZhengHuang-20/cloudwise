import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { langHref, localizePath, splitLocale } from '../src/site/locale';
import { listsLang, pageUrl } from '../src/lib/site';

// 默认环境是双语站 chingeo.com：英文在根路径，中文在 /zh 下，中文规范地址仍在本站（ZH_CANONICAL=self）
describe('双语站的路径与规范地址', () => {
  it('pageUrl：英文在根路径，中文在 /zh 下，规范地址不带查询参数与结尾斜杠', () => {
    assert.equal(pageUrl('/', 'en'), 'https://chingeo.com');
    assert.equal(pageUrl('/services/geo', 'en'), 'https://chingeo.com/services/geo');
    assert.equal(pageUrl('/', 'zh'), 'https://chingeo.com/zh');
    assert.equal(pageUrl('/services/geo', 'zh'), 'https://chingeo.com/zh/services/geo');
  });

  it('localizePath：中文内容页加 /zh，后台、接口与静态文件不加', () => {
    assert.equal(localizePath('/services', 'zh'), '/zh/services');
    assert.equal(localizePath('/', 'zh'), '/zh');
    assert.equal(localizePath('/services', 'en'), '/services');
    assert.equal(localizePath('/console/leads', 'zh'), '/console/leads');
    assert.equal(localizePath('/api/health', 'zh'), '/api/health');
    assert.equal(localizePath('/cases/ak-medical/shot.png', 'zh'), '/cases/ak-medical/shot.png');
  });

  it('splitLocale 与 localizePath 互逆', () => {
    for (const path of ['/', '/services/geo', '/academy/geo/c-1-1']) {
      assert.deepEqual(splitLocale(localizePath(path, 'zh')), { lang: 'zh', path });
      assert.deepEqual(splitLocale(localizePath(path, 'en')), { lang: 'en', path });
    }
    // Next 重写后的内部路径 /en/... 也认得
    assert.deepEqual(splitLocale('/en/services'), { lang: 'en', path: '/services' });
  });

  it('语言切换链接在同一个域名内', () => {
    assert.equal(langHref('/services', 'zh'), '/zh/services');
    assert.equal(langHref('/services', 'en'), '/services');
  });

  it('sitemap 与 llms.txt 同时列出两种语言', () => {
    assert.equal(listsLang('en'), true);
    assert.equal(listsLang('zh'), true);
  });
});
