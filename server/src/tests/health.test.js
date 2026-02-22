import test from 'node:test';
import assert from 'node:assert/strict';
import { signAccessToken } from '../services/tokenService.js';

test('signAccessToken returns token', () => {
  const token = signAccessToken({ id: 'u1' });
  assert.equal(typeof token, 'string');
});
