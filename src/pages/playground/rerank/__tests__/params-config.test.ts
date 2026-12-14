import assert from 'node:assert/strict';
import test from 'node:test';
import { fieldConfig } from '../params-config';
import { buildRerankRequestBody } from '../request';
import { getRelevanceScoreRange } from '../result';

test('top_n is an optional positive integer with localized empty-state help', () => {
  const topN = fieldConfig.find((field) => field.name === 'top_n');

  if (!topN) {
    throw new Error('top_n config is missing');
  }
  assert.equal(topN.attrs?.min, 1);
  assert.equal(topN.attrs?.precision, 0);
  assert.equal(topN.attrs?.alwaysFocus, true);
  assert.equal(
    topN.rules?.some((rule) => rule.required),
    false
  );
  assert.deepEqual(topN.placeholder, {
    text: 'playground.rerank.topN.placeholder',
    isLocalized: true
  });
  assert.deepEqual(topN.description, {
    text: 'playground.rerank.topN.tips',
    isLocalized: true
  });
});

test('clearing top_n normalizes null to undefined', () => {
  const topN = fieldConfig.find((field) => field.name === 'top_n');
  const normalize = topN?.formItemAttrs?.normalize;

  assert.equal(normalize?.(null), undefined);
  assert.equal(normalize?.(3), 3);
});

test('rerank requests omit an undefined top_n', () => {
  const request = buildRerankRequestBody({
    model: 'reranker',
    query: 'query',
    documents: ['one', 'two'],
    top_n: undefined
  });

  assert.equal(Object.hasOwn(request, 'top_n'), false);
  assert.equal(
    Object.hasOwn(buildRerankRequestBody({ ...request, top_n: null }), 'top_n'),
    false
  );
  assert.deepEqual(buildRerankRequestBody({ ...request, top_n: 2 }), {
    model: 'reranker',
    query: 'query',
    documents: ['one', 'two'],
    top_n: 2
  });
});

test('empty rerank results have no score range', () => {
  assert.equal(getRelevanceScoreRange([]), undefined);
  assert.equal(getRelevanceScoreRange(null), undefined);
  assert.equal(getRelevanceScoreRange(undefined), undefined);
  assert.deepEqual(
    getRelevanceScoreRange([
      { relevance_score: 0.8 },
      { relevance_score: 0.2 }
    ]),
    { min: 0.2, max: 0.8 }
  );
});
