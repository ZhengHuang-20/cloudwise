import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { TITLE_LIMIT, fitTitle, resolveTitleText, shortenEnglish, titleWidth } from '../src/site/title';

describe('titleWidth', () => {
  it('中文按汉字 1、其他字符 0.5 计；英文按字符数计', () => {
    assert.equal(titleWidth('外贸 SEO', 'zh'), 2 + 0.5 * 4);
    assert.equal(titleWidth('Google SEO', 'en'), 10);
  });
});

describe('fitTitle', () => {
  it('放得下品牌后缀时返回模板标题（由 title.template 补「 - 品牌」）', () => {
    assert.equal(fitTitle(['GEO 服务商怎么选：6 条可核验的标准'], 'zh'), 'GEO 服务商怎么选：6 条可核验的标准');
  });

  it('带后缀放不下、去掉后缀放得下时返回 absolute 标题', () => {
    const title = 'Export website development for Chinese B2B manufacturers';
    assert.ok(titleWidth(title, 'en') <= TITLE_LIMIT.en);
    assert.deepEqual(fitTitle([title], 'en'), { absolute: title });
  });

  it('完整标题放不下时依次换用 shortTitles', () => {
    const long = 'AI platform optimization: how ChatGPT, Perplexity, Gemini and AI Overviews cite you';
    assert.equal(fitTitle([long, 'AI platform optimization'], 'en'), 'AI platform optimization');
  });

  it('都放不下时英文按词截断，不留结尾虚词', () => {
    const out = fitTitle(['Case study: reading one week of dashboard data on the Aikang overseas website and what it means'], 'en');
    assert.ok(typeof out === 'object');
    assert.ok(out.absolute.length <= TITLE_LIMIT.en);
  });
});

describe('shortenEnglish', () => {
  it('优先取冒号前的主题', () => {
    assert.equal(shortenEnglish('Export website development: a site buyers can read and trust, step by step', 40), 'Export website development');
  });
  it('按词截断并去掉结尾的虚词', () => {
    assert.equal(shortenEnglish('How to choose a GEO agency and what to check in the contract before signing it', 30), 'How to choose a GEO agency');
  });
});

describe('resolveTitleText', () => {
  it('返回最终写进 <title> 的文本', () => {
    assert.deepEqual(resolveTitleText({ title: '方案规划' }, 'zh'), { text: '方案规划 - 云端智荐', fitted: true });
  });
});
