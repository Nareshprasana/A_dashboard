const test = require('node:test');
const assert = require('node:assert/strict');
const rows = require('./service-usage.json');

test('service label cleanup yields eight services', () => {
  const names = new Set(rows.map(row => row.service.trim().toLowerCase()));
  assert.equal(names.size, 8);
  assert.equal(rows.filter(row => row.service.trim().toLowerCase() === 'payments-api').length, 32);
});

test('missing latency remains missing', () => {
  assert.equal(rows.filter(row => row.p95_ms === null).length, 2);
});

test('dataset contains 241 records over 30 dates', () => {
  assert.equal(rows.length, 241);
  assert.equal(new Set(rows.map(row => row.date)).size, 30);
});
