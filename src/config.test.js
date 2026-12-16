import { test } from 'node:test';
import assert from 'node:assert/strict';
import { googleTagIds } from './config.js';

test('nothing configured: no tags, analytics stays off', () => {
  assert.deepEqual(googleTagIds(undefined, undefined), []);
});

test('GA4 tag plus Ads conversion configures both', () => {
  assert.deepEqual(googleTagIds('G-ABC123', 'AW-111/xyz'), ['G-ABC123', 'AW-111']);
});

test('Ads tag matching the conversion is configured once', () => {
  assert.deepEqual(googleTagIds('AW-111', 'AW-111/xyz'), ['AW-111']);
});

test('only a conversion still loads the Ads tag', () => {
  assert.deepEqual(googleTagIds('', 'AW-111/xyz'), ['AW-111']);
});
