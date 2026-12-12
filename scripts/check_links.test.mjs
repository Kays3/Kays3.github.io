import assert from 'node:assert/strict';
import test from 'node:test';
import { severity } from './check_links.mjs';

const url = 'https://example.org/guide';
const broken = { url, state: 'BROKEN' };

test('temporary external failures remain visible as warnings', () => {
  for (const status of [0, 408, 429, 500, 502, 503, 504]) {
    assert.equal(severity({ ...broken, status }), 'warning');
  }
});

test('missing or inaccessible destinations still fail', () => {
  for (const status of [400, 401, 403, 404, 410, undefined]) {
    assert.equal(severity({ ...broken, status }), 'error');
  }
});

test('local failures are always errors', () => {
  for (const status of [0, 404, 429, 503]) {
    assert.equal(severity({ ...broken, url: '_site/guide/', status }), 'error');
  }
});

test('bot challenges are visible and normal skips stay quiet', () => {
  assert.equal(severity({ url, state: 'SKIPPED', status: 403 }), 'warning');
  assert.equal(severity({ url, state: 'SKIPPED' }), null);
  assert.equal(severity({ url, state: 'OK', status: 200 }), null);
});
