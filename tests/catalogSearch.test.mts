// Run with Node 22+ and tsx: npx tsx --test tests/catalogSearch.test.mts
import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../constants.tsx';
import { indexCatalog, searchCatalog } from '../content/catalogSearch.ts';

const index = indexCatalog(PRODUCTS);
const find = (q: string) => searchCatalog(index, q, 'all').map(p => p.slug);

test('blank searches preserve the catalog order', () => {
  assert.deepEqual(find('  '), PRODUCTS.map(p => p.slug));
});
test('matches words in any order across names and localized pilot offers', () => {
  assert.deepEqual(find('  SAGLAYICIYLA  AnswerRank '), ['answerrank']);
  assert.deepEqual(find('provider answerrank agreed'), ['answerrank']);
  assert.deepEqual(find('доказательствами AnswerRank'), ['answerrank']);
  assert.deepEqual(find('AnswerRank nonexistentterm'), []);
});
test('status is applied alongside search terms', () => {
  assert.equal(searchCatalog(index, 'answerrank', 'live').length, 0);
  assert.ok(searchCatalog(index, 'answerrank', 'prototype').some(p => p.slug === 'answerrank'));
});
test('Turkish case and accent variants produce the same results', () => {
  assert.ok(find('GÖRÜNÜRLÜK').includes('answerrank'));
  assert.deepEqual(find('GÖRÜNÜRLÜK'), find('gorunurluk'));
});
