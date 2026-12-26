import test from 'node:test';
import assert from 'node:assert/strict';
import { title, monthStartIST } from '../lib/format.mjs';

test('title capitalises words without breaking apostrophes', () => {
  assert.equal(title("farmer's MARKET"), "Farmer's Market");
});

test('month starts at midnight IST', () => {
  assert.equal(monthStartIST(new Date('2026-12-15T10:00:00Z')), '2026-11-30T18:30:00.000Z');
});

test('late UTC evening on the last day already counts as next month in India', () => {
  assert.equal(monthStartIST(new Date('2026-12-31T20:00:00Z')), '2026-12-31T18:30:00.000Z');
});
