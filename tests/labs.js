'use strict';
const assert = require('node:assert/strict');
global.window = globalThis;
require('../js/astro.js');
global.LIZZ = { language: 'zh' };
const LABS = require('../js/labs.js');
let passed = 0;
function test(name, fn) { fn(); passed += 1; console.log(`ok ${passed} - ${name}`); }

const labIds = ['spectrum', 'evolution', 'distance', 'gravity', 'hr', 'kepler', 'magnitude', 'telescope'];

test('八个实验均有独立基准参数', () => {
  labIds.forEach(id => assert.ok(Object.keys(LABS.baselineValues(id)).length >= 1, id));
  assert.deepEqual(LABS.baselineValues('kepler'), { 'orbit-distance': 1, 'orbit-mass': 1 });
  assert.deepEqual(LABS.baselineValues('hr'), { 'hr-temperature': 5800, 'hr-luminosity': 0 });
});

test('精确输入按步长归一化并限制在有效范围', () => {
  assert.equal(LABS.normalized(5801, { min: 3000, max: 15000, step: 100 }), 5800);
  assert.equal(LABS.normalized(.26, { min: .2, max: 30, step: .1 }), .3);
  assert.equal(LABS.normalized(-999, { min: -500, max: 500, step: 10 }), -500);
  assert.equal(LABS.normalized(9999, { min: 50, max: 400, step: 10 }), 400);
  assert.equal(LABS.normalized('', { min: 0, max: 1, step: .1 }), null);
  assert.equal(LABS.normalized(Infinity, { min: 0, max: 1, step: .1 }), null);
});

test('光谱基准与当前峰值、Hα 波长分别比较', () => {
  const baseline = LABS.comparisonRows('spectrum')[0];
  const current = LABS.comparisonRows('spectrum', { temperature: 11600, 'radial-velocity': 100 });
  assert.equal(baseline.current, '500 nm');
  assert.equal(baseline.delta, '基准');
  assert.equal(current[0].current, '250 nm');
  assert.match(current[1].current, /656\.5/);
});

test('恒星演化寿命按质量反比关系变化', () => {
  const rows = LABS.comparisonRows('evolution', { 'stellar-mass': 2 });
  assert.equal(rows[0].baseline, '10 Gyr');
  assert.equal(rows[0].current, '1.77 Gyr');
  assert.equal(rows[0].delta, '−82.3%');
});

test('视差距离与光年使用同一换算', () => {
  const rows = LABS.comparisonRows('distance', { parallax: 200 });
  assert.equal(rows[0].current, '5 pc');
  assert.match(rows[1].current, /16\.31 ly/);
});

test('双星半径比随质量比反转', () => {
  const rows = LABS.comparisonRows('gravity', { 'mass-ratio': 4, eccentricity: .4 });
  assert.equal(rows[0].baseline, '0.5');
  assert.equal(rows[0].current, '0.25');
  assert.equal(rows[1].delta, '+0.2');
});

test('赫罗图探针把光度对数转换成线性光度', () => {
  const rows = LABS.comparisonRows('hr', { 'hr-temperature': 10000, 'hr-luminosity': 1 });
  assert.equal(rows[0].current, '10,000 K');
  assert.equal(rows[1].current, '10 L☉');
});

test('开普勒周期使用圆轨道二体公式', () => {
  const rows = LABS.comparisonRows('kepler', { 'orbit-distance': 4, 'orbit-mass': 1 });
  assert.equal(rows[0].current, '8 yr');
  assert.match(rows[1].current, /2,922 d/);
});

test('距离模数对距离呈指数影响', () => {
  const rows = LABS.comparisonRows('magnitude', { 'apparent-mag': 10, 'absolute-mag': 5 });
  assert.equal(rows[0].current, '5 mag');
  assert.equal(rows[1].current, '100 pc');
  assert.equal(rows[1].delta, '+900%');
});

test('望远镜集光按口径平方变化，分辨估计按口径反比变化', () => {
  const rows = LABS.comparisonRows('telescope', { 'telescope-aperture': 200 });
  assert.equal(rows[0].delta, '+300%');
  assert.match(rows[1].current, /0\.69″/);
  assert.equal(rows[1].delta, '−50%');
});

test('单变量对照锁定其他参数，只分离一个自变量的影响', () => {
  const temperatureOnly = LABS.comparisonRows('spectrum', { temperature: 11600, 'radial-velocity': 100 }, 'temperature');
  assert.equal(temperatureOnly[0].current, '250 nm');
  assert.equal(temperatureOnly[1].current, '656.3 nm');
  const velocityOnly = LABS.comparisonRows('spectrum', { temperature: 11600, 'radial-velocity': 100 }, 'radial-velocity');
  assert.equal(velocityOnly[0].current, '500 nm');
  assert.match(velocityOnly[1].current, /656\.5/);
});

test('光谱分类覆盖 OBAFGKM 并给出双语颜色', () => {
  const cases = [[35000, 'O'], [15000, 'B'], [8000, 'A'], [6500, 'F'], [5500, 'G'], [4500, 'K'], [3200, 'M']];
  cases.forEach(([temperature, code]) => {
    const item = LABS.spectralClassification(temperature);
    assert.equal(item.code, code);
    assert.ok(item.zh && item.en && /^#[0-9a-f]{6}$/i.test(item.color));
  });
  assert.equal(LABS.spectralClassification(Number.NaN), null);
});

test('每个 LAB 的统一局限组件至少列出三项明确遗漏', () => {
  labIds.forEach(id => {
    const boundary = LABS.modelBoundaries(id);
    assert.ok(boundary.omissions.length >= 3, id);
    boundary.omissions.forEach(item => { assert.equal(item.length, 2); assert.ok(item[0] && item[1]); });
  });
});

test('预测验证覆盖双星质量比与开普勒周期并拒绝非法输入', () => {
  const binary = LABS.predictionScenario('gravity');
  assert.equal(binary.expected, 4);
  assert.equal(binary.values['mass-ratio'], 4);
  assert.equal(LABS.verifyPrediction('gravity', 4).correct, true);
  assert.equal(LABS.verifyPrediction('gravity', 2).correct, false);
  const kepler = LABS.predictionScenario('kepler');
  assert.equal(kepler.expected, 8);
  assert.equal(kepler.values['orbit-distance'], 4);
  assert.equal(LABS.verifyPrediction('kepler', '8').correct, true);
  assert.equal(LABS.verifyPrediction('kepler', '').valid, false);
  assert.equal(LABS.verifyPrediction('kepler', Infinity).valid, false);
});

test('英文模式输出英文指标与单位', () => {
  global.LIZZ.language = 'en';
  const rows = LABS.comparisonRows('distance', { parallax: 200 });
  assert.equal(rows[0].label[1], 'Distance');
  assert.equal(rows[0].current, '5 pc');
  assert.equal(rows[0].baseline, '10 pc');
  global.LIZZ.language = 'zh';
});

test('模块可在无 document 环境加载并导出浏览器 API', () => {
  assert.equal(global.LIZZ_LABS, LABS);
  assert.equal(typeof LABS.init, 'function');
  assert.equal(typeof LABS.refreshAll, 'function');
  assert.equal(typeof LABS.spectralClassification, 'function');
  assert.equal(typeof LABS.modelBoundaries, 'function');
  assert.equal(typeof LABS.predictionScenario, 'function');
  assert.equal(typeof LABS.verifyPrediction, 'function');
});

console.log(`实验互动验收通过：${passed} 项测试。`);
