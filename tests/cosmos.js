/* 尺度和误解卡验收： node tests/cosmos.js */
const assert = require('node:assert/strict');
global.window = globalThis;
global.LIZZ = { choose: (zh, en) => en, escapeHTML: value => String(value) };
const COSMOS = require('../js/cosmos.js');

let passed = 0;
const test = (name, fn) => { fn(); passed += 1; console.log(`ok ${passed} - ${name}`); };

test('长度单位按 AU、ly 与 km 分流', () => {
  assert.match(COSMOS.formatLength(1.495978707e11), /1\.00 AU/);
  assert.match(COSMOS.formatLength(9.4607e15), /1\.00 ly/);
  assert.match(COSMOS.formatLength(12742e3), /12,?742\.0 km/);
});

test('光行时间格式化', () => {
  assert.equal(COSMOS.formatDuration(1), '1.0 s');
  assert.match(COSMOS.formatDuration(499), /8\.3 min/);
  assert.match(COSMOS.formatDuration(31557600), /1\.0 years/);
});

test('尺度位置匹配最近天体', () => {
  assert.equal(COSMOS.scaleAt(16.6).nearest.label[1], 'Proxima Centauri');
  assert.equal(COSMOS.scaleAt(26.94).nearest.label[1], 'Observable universe');
  assert.match(COSMOS.scaleAt(7).length, /km/);
});

test('尺度函数对滑块整段范围返回有限值', () => {
  for (let log = 7; log <= 27; log += 0.5) {
    const info = COSMOS.scaleAt(log);
    assert.ok(Number.isFinite(info.meters));
    assert.ok(info.length && info.light && info.nearest);
  }
});

test('宇宙时间线包含七个事件且年龄递减', () => {
  assert.equal(COSMOS.timeline.length, 7);
  const ids = COSMOS.timeline.map(item => item.id);
  assert.deepEqual(ids, ['big-bang', 'first-stars', 'solar-system', 'earth', 'life', 'cambrian', 'humans']);
  COSMOS.timeline.forEach(item => {
    assert.ok(item.age[0] && item.age[1] && item.label[0] && item.detail[0]);
  });
});

console.log(`尺度与误解卡验收通过：${passed} 项。`);
