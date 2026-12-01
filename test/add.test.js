import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../index.js';

test('Postgres adds two numbers', async () => {
  assert.equal(await add(2, 3), 5);
});
