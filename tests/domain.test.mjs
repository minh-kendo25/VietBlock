import test from 'node:test';
import assert from 'node:assert/strict';
import { seedOrders, filterOrders, total, csvText } from '../dist/domain.mjs';
test('Search matches Vietnamese names without accents and unformatted phone numbers', () => {
  const orders = seedOrders();
  assert.ok(filterOrders(orders, { query: 'dang tuan kiet' }).every(o => o.customer === 'Đặng Tuấn Kiệt'));
  assert.equal(filterOrders(orders, { query: '0900100200' })[0].id, 'MC10248');
});
test('Combined filters and Bangkok dates include only matching orders', () => {
  const result = filterOrders(seedOrders('2026-12-04T03:42:00Z'), { status: 'shipping', payment: 'unpaid', channel: 'Tại cửa hàng', from: '2026-12-04', to: '2026-12-04' });
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'MC10247');
});
test('Total includes quantity and shipping; value sort orders numerically', () => {
  const orders = seedOrders();
  assert.equal(total(orders[0]), 249000 + 189000 + 30000);
  const sorted = filterOrders(orders, { sort: 'highest' });
  for (let i = 1; i < sorted.length; i++) assert.ok(total(sorted[i - 1]) >= total(sorted[i]));
});
test('Empty search result and CSV formula safety', () => {
  assert.equal(filterOrders(seedOrders(), { query: 'not-a-real-person' }).length, 0);
  const order = { ...seedOrders()[0], customer: '=HYPERLINK("evil")' };
  const text = csvText([order]);
  assert.ok(text.startsWith('\uFEFF'));
  assert.ok(text.includes('"\'=HYPERLINK(""evil"")"'));
});
