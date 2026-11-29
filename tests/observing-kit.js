/* 手动目标计划与暗夜地点纯函数验收： node tests/observing-kit.js */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');
const KIT = require('../js/observing-kit.js');
const NOTE_PREFIX = 'Almanac target ID / 天历目标 ID: ';
let passed = 0;
let failed = 0;

function test(name, run) {
  try {
    run();
    passed += 1;
    console.log(`ok ${passed} - ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`not ok - ${name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

function expectError(result, field, code) {
  assert.equal(result.ok, false);
  assert.ok(result.errors.some(error => error.field === field && error.code === code),
    `缺少错误 ${field}/${code}：${JSON.stringify(result.errors)}`);
}

function marker(targetId) { return `${NOTE_PREFIX}${targetId}`; }
function markerCount(notes) { return notes.split('\n').filter(line => line.trimStart().startsWith(NOTE_PREFIX)).length; }
function snapshot(value) { return JSON.parse(JSON.stringify(value)); }
function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach(deepFreeze);
  }
  return value;
}

function almanac(targetId = 'M42', overrides = {}) {
  return { id: targetId, name: '猎户座星云', type: 'deep-sky', ...overrides };
}

function validTarget(overrides = {}) {
  return { id: 'target-test', name: '测试目标', ...overrides };
}

function validSite(overrides = {}) {
  return { id: 'site-test', name: '测试地点', latitude: 31.2, longitude: 121.5, ...overrides };
}

test('CommonJS 与浏览器全局均导出六个 API，且无 document 也可加载', () => {
  const moduleRecord = { exports: {} };
  const context = { window: {}, module: moduleRecord, exports: moduleRecord.exports, console };
  vm.createContext(context);
  const file = path.join(ROOT, 'js/observing-kit.js');
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  assert.equal(context.module.exports, context.window.LIZZ_OBSERVING_KIT);
  assert.deepEqual(Object.keys(context.module.exports).sort(),
    ['buildDarkSiteRecord', 'buildTargetRecord', 'init', 'matchingObservationCount', 'refresh', 'upsertAlmanacTarget'].sort());
  ['init', 'refresh', 'buildTargetRecord', 'buildDarkSiteRecord', 'matchingObservationCount', 'upsertAlmanacTarget']
    .forEach(name => assert.equal(typeof KIT[name], 'function', name));
});

test('buildTargetRecord 接受合法表单值并规范化默认值', () => {
  const result = KIT.buildTargetRecord({
    name: '  M42  ', date: '2026-11-28T20:30:15.125+08:00',
    latitude: '31.2304', longitude: '-121.47', notes: '  保留笔记空格  '
  });
  assert.equal(result.ok, true);
  assert.match(result.record.id, /^target-/);
  assert.ok(result.record.id.length <= 80);
  assert.deepEqual(result.record, {
    id: result.record.id, name: 'M42', type: 'other', date: '2026-11-28T20:30:15.125+08:00',
    latitude: 31.2304, longitude: -121.47, notes: '  保留笔记空格  ', status: 'planned'
  });
  const full = KIT.buildTargetRecord(validTarget({ type: 'planet', status: 'observed', date: '2024-02-29' }));
  assert.equal(full.ok, true);
  assert.equal(full.record.type, 'planet');
  assert.equal(full.record.status, 'observed');
  assert.equal(full.record.date, '2024-02-29');
  assert.equal(full.record.latitude, null);
  assert.equal(full.record.longitude, null);
});

test('buildTargetRecord 拒绝非对象、空名称及非法类型和状态', () => {
  [null, undefined, [], '目标', 1].forEach(input => {
    const result = KIT.buildTargetRecord(input);
    assert.equal(result.ok, false);
    assert.deepEqual(result.errors, [{ field: '', code: 'invalid-input' }]);
  });
  expectError(KIT.buildTargetRecord(validTarget({ name: '   ' })), 'name', 'name-required');
  expectError(KIT.buildTargetRecord(validTarget({ name: 42 })), 'name', 'invalid-input');
  expectError(KIT.buildTargetRecord(validTarget({ type: 'galaxy' })), 'type', 'type-invalid');
  expectError(KIT.buildTargetRecord(validTarget({ status: 'done' })), 'status', 'status-invalid');
});

test('两个构建器遵守 ID 空值、80 字符上限、去空格、数字转换和重复检查', () => {
  for (const build of [KIT.buildTargetRecord, KIT.buildDarkSiteRecord]) {
    const base = build === KIT.buildTargetRecord ? validTarget() : validSite();
    const id80 = 'i'.repeat(80);
    const padded = build(base, { id: '  abc  ' });
    assert.equal(padded.ok, true);
    assert.equal(padded.record.id, 'abc');
    const boundary = build(base, { id: id80 });
    assert.equal(boundary.ok, true);
    assert.equal(boundary.record.id, id80);
    expectError(build(base, { id: id80, existingIds: [id80] }), 'id', 'id-duplicate');
    expectError(build(base, { id: 'i'.repeat(81) }), 'id', 'id-too-long');
    expectError(build(base, { id: '   ' }), 'id', 'id-required');
    expectError(build(base, { id: null }), 'id', 'id-required');
    assert.equal(build(base, { id: 42 }).record.id, '42');
    expectError(build(base, { id: 42, existingIds: ['42'] }), 'id', 'id-duplicate');
  }
  const first = KIT.buildTargetRecord(validTarget());
  const second = KIT.buildTargetRecord(validTarget(), { existingIds: [first.record.id] });
  assert.equal(second.ok, true);
  assert.notEqual(second.record.id, first.record.id);
  assert.ok(second.record.id.length <= 80);
});

test('buildTargetRecord 的名称、笔记和日期长度边界不被放宽', () => {
  const name160 = KIT.buildTargetRecord(validTarget({ name: '名'.repeat(160), notes: 'n'.repeat(2000) }));
  assert.equal(name160.ok, true);
  assert.equal(name160.record.name.length, 160);
  assert.equal(name160.record.notes.length, 2000);
  expectError(KIT.buildTargetRecord(validTarget({ name: '名'.repeat(161) })), 'name', 'name-too-long');
  expectError(KIT.buildTargetRecord(validTarget({ notes: 'n'.repeat(2001) })), 'notes', 'notes-too-long');
  expectError(KIT.buildTargetRecord(validTarget({ date: 'x'.repeat(41) })), 'date', 'date-too-long');
  expectError(KIT.buildTargetRecord(validTarget({ date: 'x'.repeat(40) })), 'date', 'date-invalid');
});

test('buildTargetRecord 校验日期历法、时间、时区及类型', () => {
  const invalidDates = [
    '2026-02-29', '2024-02-30', '2026-13-01', '2026-00-01', '2026-01-00',
    '2026-01-01T24:00', '2026-01-01T23:60', '2026-01-01T23:59:60',
    '2026-01-01T00:00+24:00', '2026-01-01T00:00+08:60',
    '2026-01-01T00:00:00.125+24:00', '2026-01-01T00:00:00.125+08:60',
    '2026-1-01', 'not-a-date', 20261128
  ];
  invalidDates.forEach(date => expectError(KIT.buildTargetRecord(validTarget({ date })), 'date', 'date-invalid'));
  ['2024-02-29', '2026-01-01T00:00', '2026-01-01T00:00:59.1Z',
    '2026-11-28T20:30:15.123', '2026-11-28T20:30:15.125+08:00', '2026-01-01T00:00-08:30']
    .forEach(date => assert.equal(KIT.buildTargetRecord(validTarget({ date })).record.date, date));
});

test('buildTargetRecord 接受坐标边界并拒绝缺失以外的非法经纬度', () => {
  const boundary = KIT.buildTargetRecord(validTarget({ latitude: -90, longitude: 180 }));
  assert.equal(boundary.ok, true);
  assert.equal(boundary.record.latitude, -90);
  assert.equal(boundary.record.longitude, 180);
  assert.equal(KIT.buildTargetRecord(validTarget({ latitude: 90, longitude: -180 })).ok, true);
  assert.equal(KIT.buildTargetRecord(validTarget({ latitude: '', longitude: ' ' })).record.latitude, null);
  [-90.1, 90.1, NaN, Infinity, -Infinity, 'north', true, {}].forEach(latitude => {
    expectError(KIT.buildTargetRecord(validTarget({ latitude })), 'latitude', 'latitude-invalid');
  });
  [-180.1, 180.1, NaN, Infinity, -Infinity, 'east', false, []].forEach(longitude => {
    expectError(KIT.buildTargetRecord(validTarget({ longitude })), 'longitude', 'longitude-invalid');
  });
});

test('buildDarkSiteRecord 接受合法地点、边界估计值并规范化空选项', () => {
  const result = KIT.buildDarkSiteRecord({
    name: '  郊外山顶  ', region: '  本地  ', latitude: '-90', longitude: '180',
    bortle: '1', limitingMagnitude: '-2', source: '  现场笔记  ', notes: '  笔记  ', cautions: '  注意  '
  }, { id: 'site-test' });
  assert.equal(result.ok, true);
  assert.deepEqual(result.record, {
    id: 'site-test', name: '郊外山顶', region: '本地', latitude: -90, longitude: 180,
    bortle: 1, limitingMagnitude: -2, notes: '  笔记  ', cautions: '  注意  ', source: '现场笔记'
  });
  const upper = KIT.buildDarkSiteRecord(validSite({ latitude: 90, longitude: -180, bortle: 9, limitingMagnitude: 30 }));
  assert.equal(upper.ok, true);
  assert.equal(upper.record.bortle, 9);
  assert.equal(upper.record.limitingMagnitude, 30);
  const empty = KIT.buildDarkSiteRecord(validSite({ region: '', bortle: '', limitingMagnitude: null, source: '', notes: '', cautions: '' }));
  assert.equal(empty.ok, true);
  assert.equal(empty.record.region, '');
  assert.equal(empty.record.bortle, null);
  assert.equal(empty.record.limitingMagnitude, null);
});

test('buildDarkSiteRecord 强制坐标并拒绝非法 Bortle、极限星等及坐标', () => {
  [null, undefined, '', '   '].forEach(value => {
    expectError(KIT.buildDarkSiteRecord(validSite({ latitude: value })), 'latitude', 'latitude-required');
    expectError(KIT.buildDarkSiteRecord(validSite({ longitude: value })), 'longitude', 'longitude-required');
  });
  [0, 10, 1.5, NaN, Infinity, 'dark', true].forEach(bortle => {
    expectError(KIT.buildDarkSiteRecord(validSite({ bortle })), 'bortle', 'bortle-invalid');
  });
  [-2.1, 30.1, NaN, Infinity, -Infinity, 'faint', false].forEach(limitingMagnitude => {
    expectError(KIT.buildDarkSiteRecord(validSite({ limitingMagnitude })), 'limitingMagnitude', 'limiting-magnitude-invalid');
  });
  expectError(KIT.buildDarkSiteRecord(validSite({ latitude: 91 })), 'latitude', 'latitude-invalid');
  expectError(KIT.buildDarkSiteRecord(validSite({ longitude: -181 })), 'longitude', 'longitude-invalid');
  expectError(KIT.buildDarkSiteRecord({ id: 'site-test', name: '地点' }), 'latitude', 'latitude-required');
});

test('buildDarkSiteRecord 的名称、地区、来源、笔记和注意事项长度边界', () => {
  const limits = [
    ['name', 160, 'name-too-long'], ['region', 160, 'region-too-long'], ['source', 500, 'source-too-long'],
    ['notes', 2000, 'notes-too-long'], ['cautions', 2000, 'cautions-too-long']
  ];
  limits.forEach(([field, max, code]) => {
    assert.equal(KIT.buildDarkSiteRecord(validSite({ [field]: 'x'.repeat(max) })).ok, true, field);
    expectError(KIT.buildDarkSiteRecord(validSite({ [field]: 'x'.repeat(max + 1) })), field, code);
  });
});

test('matchingObservationCount 只按完整名称去首尾空格精确匹配', () => {
  const observations = [
    { target: 'M42' }, { target: '  M42  ' }, { target: 'm42' }, { target: 'M42 extra' },
    { target: 42 }, null, [], {}
  ];
  assert.equal(KIT.matchingObservationCount('  M42 ', observations), 2);
  assert.equal(KIT.matchingObservationCount('', observations), 0);
  assert.equal(KIT.matchingObservationCount('   ', observations), 0);
  assert.equal(KIT.matchingObservationCount(null, observations), 0);
  assert.equal(KIT.matchingObservationCount('M42', []), 0);
  assert.equal(KIT.matchingObservationCount('M42', null), 0);
});

test('upsertAlmanacTarget 从空数组创建稳定 ID 的合法计划', () => {
  const data = almanac(' M42 ', { date: '2026-11-28T20:30' });
  const sky = { latitude: '31.2', longitude: '121.5', date: '2026-11-28T19:00' };
  const first = KIT.upsertAlmanacTarget([], data, sky);
  const again = KIT.upsertAlmanacTarget([], data, sky);
  assert.equal(first.ok, true);
  assert.equal(first.created, true);
  assert.equal(first.records.length, 1);
  assert.equal(first.record.id, again.record.id);
  assert.match(first.record.id, /^almanac-M42-[0-9a-f]{16}$/);
  assert.ok(first.record.id.length <= 80);
  assert.equal(first.record.name, '猎户座星云');
  assert.equal(first.record.type, 'deep-sky');
  assert.equal(first.record.status, 'planned');
  assert.equal(first.record.date, data.date);
  assert.equal(first.record.latitude, 31.2);
  assert.equal(first.record.longitude, 121.5);
  assert.equal(markerCount(first.record.notes), 1);
  assert.ok(first.record.notes.endsWith(marker('M42')));
  assert.deepEqual(first.warnings, []);
});

test('upsertAlmanacTarget 重复保存原位更新且保留状态、名称、类型和用户笔记', () => {
  const first = KIT.upsertAlmanacTarget([], almanac(), { latitude: 31.2, longitude: 121.5, date: '2026-11-28T20:00' });
  const other = KIT.buildTargetRecord(validTarget({ id: 'manual-1', name: '手动目标' })).record;
  const existing = {
    ...first.record, status: 'observed', type: 'star', name: '用户改名',
    notes: `用户笔记\n${marker('旧来源')}\n最后一行`
  };
  const records = deepFreeze([other, existing]);
  const data = deepFreeze(almanac('M42', { name: '天历新名', type: 'planet', date: '2026-11-29T21:00' }));
  const sky = deepFreeze({ latitude: -33.9, longitude: 151.2, date: '2026-11-29T20:00' });
  const before = snapshot(records);
  const result = KIT.upsertAlmanacTarget(records, data, sky);
  assert.equal(result.ok, true);
  assert.equal(result.created, false);
  assert.equal(result.records.length, 2);
  assert.equal(result.records[0], other);
  assert.equal(result.record.id, first.record.id);
  assert.equal(result.record.name, '用户改名');
  assert.equal(result.record.type, 'star');
  assert.equal(result.record.status, 'observed');
  assert.equal(result.record.date, data.date);
  assert.equal(result.record.latitude, -33.9);
  assert.equal(result.record.longitude, 151.2);
  assert.equal(result.record.notes, `用户笔记\n${marker('M42')}\n最后一行`);
  assert.equal(markerCount(result.record.notes), 1);
  assert.deepEqual(snapshot(records), before);
  assert.deepEqual(result.warnings, []);
});

test('upsertAlmanacTarget 对空天空数据给出坐标和日期警告', () => {
  const result = KIT.upsertAlmanacTarget([], almanac());
  assert.equal(result.ok, true);
  assert.equal(result.record.date, '');
  assert.equal(result.record.latitude, null);
  assert.equal(result.record.longitude, null);
  assert.deepEqual(result.warnings, ['sky-coordinates-unavailable', 'date-unavailable']);
});

test('upsertAlmanacTarget 忽略无效天历日期并回退到有效天空日期', () => {
  const result = KIT.upsertAlmanacTarget([], almanac('M42', { date: '2026-02-30' }), {
    latitude: 0, longitude: 0, date: '2026-12-01T19:30'
  });
  assert.equal(result.ok, true);
  assert.equal(result.record.date, '2026-12-01T19:30');
  assert.deepEqual(result.warnings, ['target-date-invalid']);
  const precedence = KIT.upsertAlmanacTarget([], almanac('M42', { date: '2026-12-02' }), {
    latitude: 0, longitude: 0, date: '2026-12-01T19:30'
  });
  assert.equal(precedence.record.date, '2026-12-02');
  assert.deepEqual(precedence.warnings, []);
});

test('upsertAlmanacTarget 合并日期警告且不写入无效日期', () => {
  const result = KIT.upsertAlmanacTarget([], almanac('M42', { date: 'bad-target-date' }), {
    latitude: 0, longitude: 0, date: 'bad-sky-date'
  });
  assert.equal(result.ok, true);
  assert.equal(result.record.date, '');
  assert.deepEqual(result.warnings, ['target-date-invalid', 'sky-date-invalid', 'date-unavailable']);
  const skyOnly = KIT.upsertAlmanacTarget([], almanac('M42'), { latitude: 0, longitude: 0, date: 'bad-sky-date' });
  assert.deepEqual(skyOnly.warnings, ['sky-date-invalid', 'date-unavailable']);
});

test('upsertAlmanacTarget 的无效天空坐标和日期不会覆盖已有合法值', () => {
  const first = KIT.upsertAlmanacTarget([], almanac('M42', { date: '2026-11-28T20:00' }), {
    latitude: 31.2, longitude: 121.5
  });
  const result = KIT.upsertAlmanacTarget(first.records, almanac('M42'), {
    latitude: 91, longitude: 'bad', date: 'bad-sky-date'
  });
  assert.equal(result.ok, true);
  assert.equal(result.created, false);
  assert.equal(result.record.date, first.record.date);
  assert.equal(result.record.latitude, 31.2);
  assert.equal(result.record.longitude, 121.5);
  assert.deepEqual(result.warnings, ['sky-coordinates-unavailable', 'sky-date-invalid', 'date-unavailable']);
});

test('upsertAlmanacTarget 拒绝非数组、非对象、缺失或超长目标 ID 及控制字符', () => {
  expectError(KIT.upsertAlmanacTarget(null, almanac()), '', 'invalid-input');
  expectError(KIT.upsertAlmanacTarget([], null), '', 'invalid-input');
  expectError(KIT.upsertAlmanacTarget([], []), '', 'invalid-input');
  expectError(KIT.upsertAlmanacTarget([], almanac('   ')), 'targetId', 'target-id-required');
  expectError(KIT.upsertAlmanacTarget([], almanac('x'.repeat(81))), 'targetId', 'target-id-too-long');
  expectError(KIT.upsertAlmanacTarget([], almanac('M42\ninjected')), 'targetId', 'target-id-invalid');
  expectError(KIT.upsertAlmanacTarget([], almanac('M42\u0000')), 'targetId', 'target-id-invalid');
  const max = KIT.upsertAlmanacTarget([], almanac('x'.repeat(80)), { latitude: 0, longitude: 0, date: '2026-11-28' });
  assert.equal(max.ok, true);
  assert.ok(max.record.id.length <= 80);
});

test('upsertAlmanacTarget 校验名称和类型，并拒绝来源笔记超过 2000 字符', () => {
  expectError(KIT.upsertAlmanacTarget([], almanac('M42', { name: ' ' })), 'name', 'name-required');
  expectError(KIT.upsertAlmanacTarget([], almanac('M42', { name: 'x'.repeat(161) })), 'name', 'name-too-long');
  expectError(KIT.upsertAlmanacTarget([], almanac('M42', { type: 'comet' })), 'type', 'type-invalid');
  assert.equal(KIT.upsertAlmanacTarget([], almanac('M42', { name: 'x'.repeat(160) })).ok, true);
  const first = KIT.upsertAlmanacTarget([], almanac('M42'), { latitude: 0, longitude: 0, date: '2026-11-28' });
  const records = [{ ...first.record, notes: 'n'.repeat(2000) }];
  const before = snapshot(records);
  expectError(KIT.upsertAlmanacTarget(records, almanac('M42')), 'notes', 'notes-too-long');
  assert.deepEqual(snapshot(records), before);
});

test('upsertAlmanacTarget 发现同一稳定 ID 的重复记录时拒绝写入', () => {
  const first = KIT.upsertAlmanacTarget([], almanac('M42'), { latitude: 0, longitude: 0, date: '2026-11-28' });
  const records = deepFreeze([first.record, { ...first.record }]);
  const before = snapshot(records);
  expectError(KIT.upsertAlmanacTarget(records, almanac('M42')), 'id', 'duplicate-record-id');
  assert.deepEqual(snapshot(records), before);
});

test('upsertAlmanacTarget 默认限制 200 条，但允许更新满额中的已有计划', () => {
  const full = Array.from({ length: 200 }, (_, index) => ({ id: `manual-${index}`, name: `手动 ${index}` }));
  expectError(KIT.upsertAlmanacTarget(full, almanac('M42')), '', 'limit');
  const first = KIT.upsertAlmanacTarget([], almanac('M42'), { latitude: 0, longitude: 0, date: '2026-11-28' });
  const atLimit = [first.record, ...Array.from({ length: 199 }, (_, index) => ({ id: `manual-${index}`, name: `手动 ${index}` }))];
  const updated = KIT.upsertAlmanacTarget(atLimit, almanac('M42', { date: '2026-11-29' }), { latitude: 1, longitude: 2 });
  assert.equal(updated.ok, true);
  assert.equal(updated.created, false);
  assert.equal(updated.records.length, 200);
  assert.equal(updated.record.date, '2026-11-29');
});

test('upsertAlmanacTarget 兼容缺少可选字段的旧记录并补齐默认值', () => {
  const first = KIT.upsertAlmanacTarget([], almanac('M42'), { latitude: 0, longitude: 0, date: '2026-11-28' });
  const legacy = deepFreeze([{ id: first.record.id, name: '旧计划' }]);
  const result = KIT.upsertAlmanacTarget(legacy, almanac('M42', { date: '2026-11-29' }), { latitude: 45, longitude: -75 });
  assert.equal(result.ok, true);
  assert.equal(result.created, false);
  assert.equal(result.record.id, first.record.id);
  assert.equal(result.record.name, '旧计划');
  assert.equal(result.record.type, 'other');
  assert.equal(result.record.status, 'planned');
  assert.equal(result.record.date, '2026-11-29');
  assert.equal(result.record.latitude, 45);
  assert.equal(result.record.longitude, -75);
  assert.equal(markerCount(result.record.notes), 1);
});

test('upsertAlmanacTarget 不放宽旧记录中的非法状态或坐标边界', () => {
  const first = KIT.upsertAlmanacTarget([], almanac('M42'), { latitude: 0, longitude: 0, date: '2026-11-28' });
  const badStatus = deepFreeze([{ ...first.record, status: 'legacy-unknown' }]);
  expectError(KIT.upsertAlmanacTarget(badStatus, almanac('M42')), 'status', 'status-invalid');
  const badCoordinates = deepFreeze([{ ...first.record, latitude: 91, longitude: 0 }]);
  expectError(KIT.upsertAlmanacTarget(badCoordinates, almanac('M42')), 'latitude', 'latitude-invalid');
  assert.equal(badCoordinates[0].latitude, 91);
});

test('空观测与空地点数据返回明确结果而不抛异常', () => {
  assert.equal(KIT.matchingObservationCount('M42', []), 0);
  const noSite = KIT.buildDarkSiteRecord({});
  assert.equal(noSite.ok, false);
  assert.ok(noSite.errors.some(error => error.code === 'latitude-required'));
  assert.ok(noSite.errors.some(error => error.code === 'longitude-required'));
  const emptyPlan = KIT.buildTargetRecord({ name: '空计划' });
  assert.equal(emptyPlan.ok, true);
  assert.equal(emptyPlan.record.date, '');
  assert.equal(emptyPlan.record.latitude, null);
  assert.equal(emptyPlan.record.longitude, null);
});

if (failed) {
  console.error(`\n观测工具验收失败：${passed} 通过，${failed} 失败。`);
} else {
  console.log(`\n观测工具验收通过：${passed} 项测试。`);
}
