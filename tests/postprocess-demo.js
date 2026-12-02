/* 后期拉伸示意验收： node tests/postprocess-demo.js */
const assert = require('node:assert/strict');
global.window = globalThis;
global.LIZZ = { choose: (zh, en) => en, debounce: fn => fn };
const DEMO = require('../js/postprocess-demo.js');
assert.ok(Math.abs(DEMO.gammaFor(0) - 1.9) < 1e-12);
assert.ok(Math.abs(DEMO.gammaFor(0.5) - 1.2) < 1e-12);
assert.ok(Math.abs(DEMO.gammaFor(1) - 0.5) < 1e-12);
assert.equal(DEMO.gammaFor(-1), 1.9);
assert.equal(DEMO.gammaFor(2), 0.5);
for (let value = 0; value <= 1; value += 0.1) {
  assert.ok(DEMO.gammaFor(value) >= DEMO.gammaFor(value + 0.1));
}
console.log('后期示意验收通过：gamma 曲线单调且边界受限。');
