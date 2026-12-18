import { makeCounter, memoize } from '../src/closures.js';
import { TaskQueue } from '../src/task-queue.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { retry, withTimeout, pool, sleep } from '../src/async-utils.js';

test('retry succeeds after failures', async () => {
  let calls = 0;
  const result = await retry(async () => {
    if (++calls < 3) throw new Error('flaky');
    return 'ok';
  }, { retries: 3, delayMs: 5 });
  assert.equal(result, 'ok');
  assert.equal(calls, 3);
});

test('withTimeout rejects slow work', async () => {
  await assert.rejects(withTimeout(sleep(200), 20), /Timed out/);
});

test('pool preserves order', async () => {
  const out = await pool([1, 2, 3].map((n) => async () => { await sleep(10); return n; }), 2);
  assert.deepEqual(out, [1, 2, 3]);
});


test('makeCounter increments and decrements', async () => {
  const counter = makeCounter(5);

  assert.equal(counter.value, 5);
  assert.equal(counter.inc(), 6);
  assert.equal(counter.dec(), 5);
});

test('memoize caches results', async () => {
  let calls = 0;

  const double = memoize((n) => {
    calls++;
    return n * 2;
  });

  assert.equal(double(5), 10);
  assert.equal(double(5), 10);
  assert.equal(calls, 1);
});

test('TaskQueue runs tasks in order and clears its queue', async () => {
  const queue = new TaskQueue('test');

  queue.push(async () => 1);
  queue.push(async () => 2);

  assert.equal(queue.size, 2);
  assert.deepEqual(await queue.runAll(), [1, 2]);
  assert.equal(queue.size, 0);
});
