/* 钦天监夜值内容验收： node tests/ancient.js */
const assert = require('node:assert/strict');
global.window = globalThis;
global.LIZZ = { choose: (zh, en) => en, escapeHTML: value => String(value) };
const ANCIENT = require('../js/ancient-observatory.js');

let passed = 0;
const test = (name, fn) => { fn(); passed += 1; console.log(`ok ${passed} - ${name}`); };

test('包含七个历史天象条目与稳定 ID', () => {
  const ids = ANCIENT.omens.map(item => item.id).sort();
  assert.deepEqual(ids, ['comet', 'eclipse', 'five', 'guest-star', 'meteor', 'moon-antares', 'moon-mao', 'venus-day', 'yinghuo', 'ziwei']);
});

test('每条都有中英双语的天象、古义、今解与来源', () => {
  for (const item of ANCIENT.omens) {
    for (const field of ['title', 'observation', 'omen', 'modern', 'source']) {
      assert.equal(item[field].length, 2, `${item.id}/${field}`);
      assert.ok(item[field][0].trim() && item[field][1].trim(), `${item.id}/${field} empty`);
    }
  }
});

test('古义与今解分开陈述，现代解释含科学机制', () => {
  for (const item of ANCIENT.omens) {
    assert.notEqual(item.omen[1], item.modern[1], item.id);
    assert.ok(item.modern[1].length > 40, item.id);
  }
});

test('新增客星、太白昼见与月掩心宿', () => {
  for (const id of ['guest-star', 'venus-day', 'moon-antares']) {
    const item = ANCIENT.omens.find(entry => entry.id === id);
    assert.ok(item, id);
    assert.match(item.modern[0], /新星|超新星|金星|月球|掩星/);
  }
});

test('紫微星与荧惑守心包含明确的古义和现代对照', () => {
  const ziwei = ANCIENT.omens.find(item => item.id === 'ziwei');
  const yinghuo = ANCIENT.omens.find(item => item.id === 'yinghuo');
  assert.match(ziwei.omen[0], /帝星|君主/);
  assert.match(ziwei.modern[0], /造父变星|消光/);
  assert.match(yinghuo.omen[0], /兵灾|朝局/);
  assert.match(yinghuo.modern[0], /逆行|视运动/);
});

console.log(`钦天监夜值验收通过：${passed} 项。`);
