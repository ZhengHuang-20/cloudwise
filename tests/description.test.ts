import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DESCRIPTION_LIMIT, descriptionWidth, fitDescription } from '../src/site/description';

const within = (text: string, lang: 'zh' | 'en') => {
  const width = descriptionWidth(text);
  assert.ok(width <= DESCRIPTION_LIMIT[lang].max, `超过上限：${width}「${text}」`);
  assert.ok(width >= DESCRIPTION_LIMIT[lang].min, `低于下限：${width}「${text}」`);
};

describe('fitDescription', () => {
  it('不超长时原样返回（只合并空白）', () => {
    assert.equal(fitDescription('  外贸 B2B 获客服务商：\n做独立站与 SEO。 ', 'zh'), '外贸 B2B 获客服务商： 做独立站与 SEO。');
    assert.equal(fitDescription('Short text.', 'en'), 'Short text.');
  });

  it('句末能断开时取整句，不加省略号', () => {
    const first = 'GEO 是把企业资料整理成 AI 能查证、愿意引用的公开来源，提高 ChatGPT、Perplexity、Gemini 等在回答海外采购问题时提到你的机会。它和 SEO 的区别是：SEO 看网页排第几，GEO 看买家问 AI 时回答里有没有你。';
    const out = fitDescription(`${first}第二句用来把总长度推过上限，这样才会触发截断逻辑，看看是否在句末断开。第三句继续加长。`, 'zh');
    assert.equal(out, first);
    within(out, 'zh');
  });

  it('中文句末断不开时在分句处断开并加省略号', () => {
    const text =
      'E-E-A-T 是 Google 质量评估指南里评价内容可信度的框架：真实经验 (Experience)、专业水准 (Expertise)、行业权威度 (Authoritativeness) 与最核心的可信赖度 (Trustworthiness)，评估员据此判断一个页面是否值得信任、是否应该排在前面，而不是只看关键词出现了几次。';
    const out = fitDescription(text, 'zh');
    assert.ok(out.endsWith('…'));
    assert.match(out, /\)…$/, '应落在顿号前，而不是把单词截一半');
    within(out, 'zh');
  });

  it('英文不停在虚词上，也不截半个单词', () => {
    const text =
      'AI crawlers fetch pages for training, for search indexes, or live when a user asks a question in an assistant, and the owners of the website decide in robots.txt what the crawlers are allowed to read on the site';
    const out = fitDescription(text, 'en');
    assert.ok(out.endsWith('…'));
    assert.doesNotMatch(out, /\b(the|to|a|and|with|of|in)…$/i);
    assert.match(out, /\w…$/);
    within(out, 'en');
  });

  it('英文优先在引出新分句的逗号处断开', () => {
    const head =
      'GEO turns a company’s material into public sources that AI assistants can verify and are willing to cite when they answer questions about suppliers in a given country and product category';
    const out = fitDescription(`${head}, so that ChatGPT, Perplexity and Gemini mention you more often when buyers ask them which factories to shortlist for a new project`, 'en');
    assert.equal(out, `${head}…`);
    within(out, 'en');
  });

  it('去掉结尾虚词后不能低于下限', () => {
    const text =
      'AEO is the practice of getting your content chosen as the direct answer by search engines and AI assistants: one page answers one question, with the conclusion first and the evidence after. It overlaps heavily with GEO.';
    within(fitDescription(text, 'en'), 'en');
  });

  it('中文硬截断时不把夹着的英文单词截一半', () => {
    const text = '这是一段没有任何标点符号的很长的中文描述用来测试硬截断的情况会不会把后面夹着的英文单词截成一半所以这里继续写到超过上限为止并且要写得足够长才行再多写几十个字让它真正超过一百四十个字的上限并且还要继续写下去直到再多出一大截为止然后在接近上限的位置放一个很长的单词Authoritativeness结束';
    const out = fitDescription(text, 'zh');
    assert.ok(out.endsWith('…'));
    assert.doesNotMatch(out, /[A-Za-z]…$/);
  });
});
