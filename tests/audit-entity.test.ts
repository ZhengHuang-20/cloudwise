import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { ProbeEngine } from '../src/server/engines';

// 走内存存储与假的 Gemini，不连数据库也不联网
for (const k of ['DATABASE_URL', 'OPENROUTER_API_KEY']) process.env[k] = '';
process.env.GEMINI_API_KEY = 'test-key';

const { nameAppears } = await import('../src/server/auditSite');
const { runAudit } = await import('../src/server/audit');
const { auditStore } = await import('../src/server/auditStore');

const INVENTED = {
  brand: 'CloudRec',
  aliases: ['Yunduan Zhijian', 'Cloud Smart Recommend'],
  industry: 'GEO 服务',
  categoryEn: 'generative engine optimization services',
  products: [],
  market: '',
  marketEn: '',
};

/** business：联网查业务时的回答；返回发给探测平台的问题 */
async function run(id: string, business: string, sources: { web: { uri: string } }[]) {
  const asked: string[] = [];
  const engine: ProbeEngine = {
    id: 'fake',
    name: 'Fake',
    ask: async (q) => {
      asked.push(q);
      return { text: 'CloudRec is a security tool. 云端智荐 shares the name.', sources: [] };
    },
  };
  const real = globalThis.fetch;
  globalThis.fetch = (async (_url: unknown, init: { body: string }) => {
    const p: string = JSON.parse(init.body).contents.at(-1).parts[0].text;
    let text = '{}';
    let chunks: unknown[] = [];
    if (p.startsWith('What is the official')) text = 'NONE';
    else if (p.startsWith('Search the web')) [text, chunks] = [business, sources];
    else if (p.includes('识别企业品牌与业务')) text = JSON.stringify(INVENTED);
    else if (p.startsWith('You are auditing')) {
      const ids = [...p.matchAll(/### ANSWER (\d+)/g)].map((m) => Number(m[1]));
      text = JSON.stringify({ results: ids.map((i) => ({ i, mentioned: false, position: 0, knowsBrand: false, brands: [] })) });
    }
    return Response.json({ candidates: [{ content: { parts: [{ text }] }, groundingMetadata: { groundingChunks: chunks } }] });
  }) as unknown as typeof fetch;
  try {
    await auditStore().create(id, id);
    await runAudit(id, '', '云端智荐', [engine]);
  } finally {
    globalThis.fetch = real;
  }
  return { job: (await auditStore().get(id))!, asked };
}

test('只有中文品牌名时，提问与报告都用原名，不用模型编的英文名与别名', async () => {
  const { job, asked } = await run('a1', '云端智荐 provides GEO services.', [{ web: { uri: 'https://example.com' } }]);
  assert.equal(job.status, 'done', job.error);
  assert.equal(job.report!.entity.brand, '云端智荐');
  assert.deepEqual(job.report!.entity.aliases, []);
  assert.equal(asked.filter((q) => q.includes('云端智荐')).length, 2);
  assert.ok(!asked.some((q) => /CloudRec|Yunduan/i.test(q)));
  // 回答说的是同名的其他公司：不算认识本品牌
  assert.equal(job.report!.metrics.brandKnowledge, 0);
  assert.ok(job.report!.evidence.filter((e) => e.branded).every((e) => !e.mentioned));
});

test('查不到业务资料（或回答没有来源）时不出报告，也不向平台提问', async () => {
  for (const [id, text, src] of [
    ['b1', 'NONE', [{ web: { uri: 'https://example.com' } }]],
    ['b2', 'It is an AI recommendation SaaS.', []],
  ] as const) {
    const { job, asked } = await run(id, text, [...src]);
    assert.equal(job.status, 'failed');
    assert.match(job.error, /官网域名/);
    assert.equal(asked.length, 0);
  }
});

test('品牌写法必须在官网内容里原样出现', () => {
  const site = 'ChinGEO（云端智荐） | AK-Medical record';
  for (const n of ['chingeo', '云端智荐', 'AK Medical']) assert.ok(nameAppears(n, site), n);
  for (const n of ['CloudRec', 'Yunduan Zhijian', 'Rec', '']) assert.ok(!nameAppears(n, site), n);
});
