/* 每日一题验收： node tests/daily.js */
const assert = require('node:assert/strict');
global.window = globalThis;
global.LIZZ = { choose: (zh, en) => en, escapeHTML: value => String(value), readStore: () => [], writeStore: () => true };
const GAMES = require('../js/games.js');
assert.equal(GAMES.daily.length, 8);
assert.equal(GAMES.dailyIndex('2026-12-02'), GAMES.dailyIndex('2026-12-02'));
assert.ok(GAMES.dailyIndex('2026-12-02') < GAMES.daily.length);
assert.equal(GAMES.dailyStreak([{ id: 'daily-2026-12-02', game: 'daily' }, { id: 'daily-2026-12-01', game: 'daily' }], '2026-12-02'), 2);
assert.equal(GAMES.dailyStreak([{ id: 'daily-2026-11-30', game: 'daily' }], '2026-12-02'), 0);
assert.equal(GAMES.dailyStreak([], '2026-12-02'), 0);
console.log('每日一题验收通过：8 道题、日期确定性、连续天数计算。');
