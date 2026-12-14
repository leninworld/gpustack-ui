import assert from 'node:assert/strict';
import test, { mock } from 'node:test';

mock.module(new URL('../../apis/index.ts', import.meta.url).href, {
  namedExports: { MODEL_PROXY: '/model/proxy' }
});

Object.defineProperty(globalThis, 'window', {
  configurable: true,
  value: { location: { origin: 'http://localhost:8080' } }
});

const { generateRerankCode } = await import('../rerank');

test('rerank code examples omit an undefined top_n', () => {
  const code = generateRerankCode({
    api: '/v1/rerank',
    parameters: {
      model: 'reranker',
      query: 'query',
      documents: ['one', 'two'],
      top_n: undefined
    }
  });

  for (const value of Object.values(code)) {
    assert.doesNotMatch(value, /top_n/);
  }
});

test('rerank code examples retain a defined top_n', () => {
  const code = generateRerankCode({
    api: '/v1/rerank',
    parameters: {
      model: 'reranker',
      query: 'query',
      documents: ['one', 'two'],
      top_n: 2
    }
  });

  for (const value of Object.values(code)) {
    assert.match(value, /"top_n": 2/);
  }
});
