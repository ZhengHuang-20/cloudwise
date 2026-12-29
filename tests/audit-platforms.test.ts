import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseAuditPlatforms } from '../src/lib/auditPlatforms';

describe('parseAuditPlatforms', () => {
  it('只保留名单内的平台，去重并按固定顺序返回', () => {
    assert.deepEqual(parseAuditPlatforms(['Perplexity', 'ChatGPT', 'ChatGPT', '豆包', 1]), ['ChatGPT', 'Perplexity']);
  });
  it('没有选或格式不对时返回空', () => {
    for (const raw of [undefined, null, 'ChatGPT', {}, []]) assert.deepEqual(parseAuditPlatforms(raw), []);
  });
});
