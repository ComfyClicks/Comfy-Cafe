import test from 'node:test';
import assert from 'node:assert/strict';
import { cafePeriod } from '../src/modules/cafeClock.mjs';

for (const [hour, expected] of [
  [0, 'evening'], [4, 'evening'], [5, 'morning'], [11, 'morning'],
  [12, 'afternoon'], [17, 'afternoon'], [18, 'evening'], [23, 'evening'],
]) {
  test('local hour ' + hour + ' uses ' + expected, () => {
    assert.equal(cafePeriod(hour), expected);
  });
}
