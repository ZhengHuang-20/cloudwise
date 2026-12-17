import { test } from 'node:test';
import assert from 'node:assert/strict';
import { outline } from '../src/lib/markdown';
import { INSIGHTS } from '../src/data/insights';

test('outline 取二级标题的纯文本，忽略三级标题与加粗标记', () => {
  const src = '## 先说结论\n\n正文\n\n### 小节\n\n## **环节一**：被抓到\n\n- 项\n';
  assert.deepEqual(outline(src), ['先说结论', '环节一：被抓到']);
});

test('每篇洞察文章的中英文都有至少 3 个二级标题，目录才有意义，且中英文数量一致', () => {
  for (const a of INSIGHTS) {
    const zh = outline(a.zh.body).length;
    const en = outline(a.en.body).length;
    assert.ok(zh >= 3, `${a.slug} zh 二级标题 ${zh} 个`);
    assert.equal(zh, en, `${a.slug} 中英文二级标题数量不一致`);
  }
});

test('文章开头的直接回答：中文 50～120 字，英文 40～80 词（docs/geo-content-guide.md）', () => {
  for (const a of INSIGHTS) {
    const zh = [...a.zh.answer].length;
    const en = a.en.answer.trim().split(/\s+/).length;
    assert.ok(zh >= 50 && zh <= 120, `${a.slug} zh answer ${zh} 字`);
    assert.ok(en >= 40 && en <= 80, `${a.slug} en answer ${en} 词`);
  }
});
