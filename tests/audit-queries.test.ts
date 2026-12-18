import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanQueries, searchQueriesByEngine } from '../src/lib/auditQueries';
import { openaiSearchQueries } from '../src/server/engines';

test('OpenAI 的 web_search_call 只取 search 动作的 query，忽略打开网页与消息', () => {
  const out = [
    { type: 'reasoning' },
    { type: 'web_search_call', action: { type: 'search', query: 'best CNC machining suppliers China' } },
    { type: 'web_search_call', action: { type: 'open_page', query: 'https://example.com' } },
    { type: 'web_search_call', action: { type: 'search', query: ' Best CNC machining suppliers China ', queries: ['CNC supplier ISO 9001', 42, ''] } },
    { type: 'message' },
  ];
  assert.deepEqual(openaiSearchQueries(out), ['best CNC machining suppliers China', 'CNC supplier ISO 9001']);
  assert.deepEqual(openaiSearchQueries(undefined), []);
});

test('cleanQueries 去重、去空、限制条数与长度', () => {
  assert.deepEqual(cleanQueries(['a', 'A', ' ', null, 'b']), ['a', 'b']);
  assert.equal(cleanQueries(['x'.repeat(500)])[0].length, 200);
  assert.equal(cleanQueries(Array.from({ length: 20 }, (_, i) => `q${i}`)).length, 8);
});

test('按平台汇总搜索词：失败的与不提供搜索词的记录不计入，重复的合并计数', () => {
  const log = [
    { engine: 'ChatGPT', ok: true, queries: ['cnc supplier', 'CNC Supplier'] },
    { engine: 'ChatGPT', ok: true, queries: ['cnc supplier', 'iso 9001 cnc'] },
    { engine: 'ChatGPT', ok: false, queries: ['ignored'] },
    { engine: 'Perplexity', ok: true },
    { engine: 'Gemini', ok: true, queries: [] },
  ];
  assert.deepEqual(searchQueriesByEngine(log), [
    { engine: 'ChatGPT', queries: [{ text: 'cnc supplier', count: 3 }, { text: 'iso 9001 cnc', count: 1 }] },
  ]);
  assert.deepEqual(searchQueriesByEngine(null), []);
});
