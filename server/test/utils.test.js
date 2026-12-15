import { test } from 'node:test';
import assert from 'node:assert';
import { normalize, escapeRegex } from '../utils.js';

test('normalizes phone numbers', () => {
  assert.equal(normalize('+91 98765-43210'), '9876543210');
});

test('normalizes URLs', () => {
  assert.equal(normalize('https://www.Fake-Bank.in/'), 'fake-bank.in');
});

test('escapes regex characters', () => {
  assert.equal(escapeRegex('a.b'), 'a\\.b');
});
