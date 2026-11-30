/* 实测课程验收： node tests/field-courses.js */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');

global.window = global;
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'data/astronomy-expansion.js'), 'utf8'), { filename: 'data/astronomy-expansion.js' });
const FIELD = require('../js/field-courses.js');
let passed = 0;

function test(name, run) {
  run();
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
}

function course(id) {
  const item = global.LIZZSTAR_CONTENT.fieldCourses.find(entry => entry.id === id);
  assert.ok(item, id);
  return item;
}

function venusRows() {
  return [
    { date: '2026-11-01', time: '18:00', altitude: 20, cloud: 'clear' },
    { date: '2026-11-01', time: '18:20', altitude: 24, cloud: 'clear' },
    { date: '2026-11-01', time: '18:40', altitude: 28, cloud: 'thin-cloud' }
  ];
}

function polarisRows() {
  return [
    { date: '2026-11-01', time: '20:00', latitude: 39.9, altitude: 40.1 },
    { date: '2026-11-01', time: '20:10', latitude: 39.9, altitude: 39.7 }
  ];
}

function lunarRows() {
  return [
    { date: '2026-11-01', time: '20:00', phaseEstimate: 8, terminator: '明暗界线近似直线' },
    { date: '2026-11-02', time: '20:00', phaseEstimate: 9, terminator: '明暗界线略弯' },
    { date: '2026-11-03', time: '20:00', phaseEstimate: 10, terminator: '明亮月面比例增加' }
  ];
}

function expectError(result, field, code) {
  assert.equal(result.ok, false);
  assert.ok(result.errors.some(error => error.field === field && error.code === code), JSON.stringify(result.errors));
}

function schemaEnvironment() {
  const context = { window: {}, console };
  vm.createContext(context);
  for (const file of ['js/schema.js', 'js/store.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), context, { filename: file });
  }
  return context.window;
}

test('CommonJS 与浏览器全局 API 一致', () => {
  const moduleRecord = { exports: {} };
  const context = { window: {}, module: moduleRecord, exports: moduleRecord.exports, console };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/field-courses.js'), 'utf8'), context, { filename: 'js/field-courses.js' });
  assert.equal(context.module.exports, context.window.LIZZ_FIELD_COURSES);
  ['validateReadings', 'summarize', 'toCSV', 'toText', 'buildObservation', 'linkEvidence'].forEach(name => assert.equal(typeof FIELD[name], 'function'));
});

test('金星高度课程要求至少三条有效读数并按时间汇总', () => {
  const result = FIELD.validateReadings('venus-altitude', venusRows());
  assert.equal(result.ok, true);
  assert.equal(result.readings.length, 3);
  assert.equal(result.summary.minAltitude, 20);
  assert.equal(result.summary.maxAltitude, 28);
  assert.equal(result.summary.change, 8);
  assert.equal(result.summary.elapsedMinutes, 40);
  assert.equal(result.summary.degreesPerHour, 12);
  expectError(FIELD.validateReadings('venus-altitude', venusRows().slice(0, 2)), '', 'minimum-readings');
});

test('金星课程拒绝非法日期、时间、高度和云况', () => {
  const rows = venusRows();
  rows[0].date = '2026-02-30';
  rows[1].time = '25:00';
  rows[2].altitude = 91;
  const result = FIELD.validateReadings('venus-altitude', rows);
  expectError(result, 'date', 'date-invalid');
  expectError(result, 'time', 'time-invalid');
  expectError(result, 'altitude', 'altitude-invalid');
  expectError(FIELD.validateReadings('venus-altitude', venusRows().map((row, index) => index === 0 ? { ...row, cloud: 'storm' } : row)), 'cloud', 'cloud-invalid');
});

test('北极星课程汇总偏差并在低纬度给出警告', () => {
  const result = FIELD.validateReadings('polaris-latitude', polarisRows());
  assert.equal(result.ok, true);
  assert.ok(Math.abs(result.summary.meanDeviation) < 1e-9);
  assert.ok(Math.abs(result.summary.meanAbsoluteDeviation - 0.2) < 1e-9);
  assert.ok(Math.abs(result.summary.maxAbsoluteDeviation - 0.2) < 1e-9);
  const low = FIELD.validateReadings('polaris-latitude', polarisRows().map(row => ({ ...row, latitude: 5 })));
  assert.equal(low.ok, true);
  assert.equal(low.summary.warning, 'low-latitude');
  expectError(FIELD.validateReadings('polaris-latitude', [{ date: '2026-11-01', time: '20:00', latitude: -1, altitude: 40 }]), 'latitude', 'latitude-invalid');
});

test('月面课程要求至少三个不同日期', () => {
  assert.equal(FIELD.validateReadings('lunar-terminator', lunarRows()).ok, true);
  const sameDate = lunarRows().map(row => ({ ...row, date: '2026-11-01' }));
  expectError(FIELD.validateReadings('lunar-terminator', sameDate), 'date', 'distinct-dates');
  expectError(FIELD.validateReadings('lunar-terminator', lunarRows().map((row, index) => index === 0 ? { ...row, terminator: '' } : row)), 'terminator', 'required');
});

test('空白行忽略、未知课程拒绝、20 行上限生效', () => {
  const withBlank = [{}, ...venusRows(), { date: '', time: '', altitude: '', cloud: '' }];
  assert.equal(FIELD.validateReadings('venus-altitude', withBlank).ok, true);
  expectError(FIELD.validateReadings('unknown', []), '', 'course-unknown');
  const tooMany = Array.from({ length: 21 }, (_, index) => ({ date: '2026-11-01', time: `18:${String(index).padStart(2, '0')}`, altitude: 20, cloud: 'clear' }));
  expectError(FIELD.validateReadings('venus-altitude', tooMany), '', 'too-many-rows');
});

test('CSV 包含 BOM、正确引号并中和公式注入', () => {
  const item = course('venus-altitude');
  const result = FIELD.validateReadings('venus-altitude', venusRows());
  const csv = FIELD.toCSV(item, result, { location: '=SUM(A1:A2)', notes: 'a,b"c' }, 'zh');
  assert.equal(csv.charCodeAt(0), 0xFEFF);
  assert.match(csv, /'=SUM\(A1:A2\)/);
  assert.match(csv, /"a,b""c"/);
  assert.match(csv, /course_id/);
});

test('文本导出包含精度边界、器材、验收、误差讨论与原始读数', () => {
  const item = course('lunar-terminator');
  const result = FIELD.validateReadings('lunar-terminator', lunarRows());
  const text = FIELD.toText(item, result, { location: '测试地点', notes: '测试备注' }, 'zh');
  ['非精密星历或导航用途', item.equipment, item.validation, item.discussion, '测试地点', '原始读数', '明暗界线近似直线'].forEach(part => assert.ok(text.includes(part), part));
});

test('buildObservation 保留 courseId 与结构化读数', () => {
  const item = course('polaris-latitude');
  const result = FIELD.validateReadings(item.id, polarisRows());
  const record = FIELD.buildObservation(item, result, { location: '北纬约 40°', abilityIds: ['celestial-location', 'celestial-location'] }, 'observation-course-test');
  assert.equal(record.courseId, 'polaris-latitude');
  assert.equal(record.readings.length, 2);
  assert.equal(record.latitude, 39.9);
  assert.deepEqual(record.abilityIds, ['celestial-location']);
  assert.equal(record.date, '2026-11-01');
});

test('linkEvidence 保留等级、去重证据并创建 0 级记录', () => {
  const source = [{ id: 'celestial-location', level: 3, evidenceIds: ['old'] }];
  const linked = FIELD.linkEvidence(source, ['celestial-location', 'measurement-analysis', 'measurement-analysis'], 'observation-1', '2026-11-30T00:00:00.000Z');
  assert.equal(linked.changed, true);
  assert.equal(linked.records[0].level, 3);
  assert.deepEqual(linked.records[0].evidenceIds, ['old', 'observation-1']);
  assert.equal(linked.records[1].id, 'measurement-analysis');
  assert.equal(linked.records[1].level, 0);
  assert.deepEqual(linked.records[1].evidenceIds, ['observation-1']);
  const again = FIELD.linkEvidence(linked.records, ['celestial-location'], 'observation-1');
  assert.equal(again.changed, false);
  assert.deepEqual(source[0].evidenceIds, ['old']);
});

test('存储 schema 保留合法课程观测并拒绝损坏读数', () => {
  const env = schemaEnvironment();
  const item = course('venus-altitude');
  const result = FIELD.validateReadings(item.id, venusRows());
  const record = FIELD.buildObservation(item, result, { location: '测试地点', abilityIds: ['observation-recording'] }, 'observation-course-test');
  const valid = env.LIZZ_SCHEMA.sanitizeField('observations', [record], true);
  assert.deepEqual(Array.from(valid.errors), []);
  assert.equal(valid.value[0].courseId, 'venus-altitude');
  assert.equal(valid.value[0].readings.length, 3);
  const badDate = { ...record, readings: record.readings.map((row, index) => index === 0 ? { ...row, date: '2026-02-30' } : row) };
  const invalid = env.LIZZ_SCHEMA.sanitizeField('observations', [badDate], true);
  assert.ok(invalid.errors.length);
  assert.equal(invalid.value.length, 0);
  const unknown = env.LIZZ_SCHEMA.sanitizeField('observations', [{ ...record, courseId: 'unknown' }], true);
  assert.ok(unknown.errors.length);
  const lenient = env.LIZZ_SCHEMA.sanitizeField('observations', [{ ...record, courseId: 'unknown' }], false);
  assert.equal(lenient.value[0].courseId, undefined);
  assert.equal(lenient.value[0].readings, undefined);
});

test('UserV4 存储与备份往返保留课程证据', () => {
  const values = new Map();
  const storage = {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key),
    key: index => [...values.keys()][index] ?? null,
    get length() { return values.size; }
  };
  const env = schemaEnvironment();
  env.LIZZSTORE.init(storage);
  const item = course('lunar-terminator');
  const result = FIELD.validateReadings(item.id, lunarRows());
  const record = FIELD.buildObservation(item, result, { location: '测试地点' }, 'observation-course-lunar');
  assert.equal(env.LIZZSTORE.set('observations', [record]), true);
  assert.equal(env.LIZZSTORE.get('observations')[0].readings.length, 3);
  const backup = env.LIZZSTORE.exportBackup();
  const validated = env.LIZZ_SCHEMA.validateBackup(backup);
  assert.ok(validated.state, JSON.stringify(validated.errors));
  assert.equal(validated.state.observations[0].courseId, 'lunar-terminator');
  assert.equal(env.LIZZSTORE.importBackup(backup).ok, true);
  assert.equal(env.LIZZSTORE.get('observations')[0].readings[0].terminator, '明暗界线近似直线');
});

console.log(`实测课程验收通过：${passed} 项。`);
