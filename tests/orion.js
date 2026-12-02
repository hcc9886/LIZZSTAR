/* 猎户座多类型对照验收： node tests/orion.js */
const assert = require('node:assert/strict');
global.window = globalThis;
global.LIZZ = { choose: (zh, en) => en, escapeHTML: value => String(value) };
const ORION = require('../js/orion-atlas.js');
assert.equal(ORION.categories.length, 4);
const categories = new Set(ORION.categories.map(item => item.id));
assert.deepEqual([...categories].sort(), ['bright', 'cluster', 'multiple', 'nebula']);
for (const object of ORION.objects) {
  assert.ok(categories.has(object.category), object.id);
  assert.ok(object.label.length === 2 && object.label[0] && object.label[1], object.id);
}
for (const category of categories) assert.ok(ORION.objects.some(item => item.category === category), category);
for (const item of ORION.categories) {
  assert.ok(item.label[0] && item.label[1] && item.text[0] && item.text[1], item.id);
}
console.log('猎户座多类型对照验收通过：四类天体均有对象与双语说明。');
