/* 本地状态验收： node tests/storage.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const root = path.resolve(__dirname, '..');

class MemoryStorage {
  constructor(initial = {}) { this.data = new Map(Object.entries(initial)); this.failWrites = false; }
  getItem(key) { return this.data.has(key) ? this.data.get(key) : null; }
  setItem(key, value) { if (this.failWrites) throw new Error('QuotaExceededError'); this.data.set(key, String(value)); }
  removeItem(key) { this.data.delete(key); }
  key(index) { return [...this.data.keys()][index] ?? null; }
  get length() { return this.data.size; }
}

function environment(initial = {}, configure) {
  const storage = new MemoryStorage(initial);
  if (configure) configure(storage);
  const context = { window: { localStorage: storage }, console, TextEncoder, Blob };
  vm.createContext(context);
  for (const file of ['js/schema.js', 'js/store.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  return { storage, store: context.window.LIZZSTORE, schema: context.window.LIZZ_SCHEMA };
}

function unavailableEnvironment() {
  const context = { window: {}, console, TextEncoder, Blob };
  Object.defineProperty(context.window, 'localStorage', {
    get() { const error = new Error('Storage denied'); error.name = 'SecurityError'; throw error; }
  });
  vm.createContext(context);
  for (const file of ['js/schema.js', 'js/store.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  return context.window.LIZZSTORE;
}

const first = environment();
assert.equal(first.store.get('favorites', null).length, 0);
assert.equal(first.store.set('favorites', ['sirius', 'sirius']), true);
assert.deepEqual(Array.from(first.store.get('favorites', [])), ['sirius']);
assert.equal(first.storage.getItem('lizzstar-state-v4') !== null, true);
assert.equal(first.storage.getItem('lizzstar-favorites'), null);
assert.equal(first.store.set('language', 'fr'), false);
assert.equal(first.store.get('language'), 'zh');
assert.equal(first.store.set('quizHistory', [{ id: 1, lessonId: 'L01', score: 9, total: 2, date: '2026-02-30T00:00:00.000Z' }]), false);
assert.equal(first.store.set('abilities', [{ id: 'star-recognition', level: 2, evidenceIds: ['observation-1', 'observation-1', 'plan-2'] }]), true);
assert.deepEqual(Array.from(first.store.get('abilities')[0].evidenceIds), ['observation-1', 'plan-2']);

const migrated = environment({
  'alioth-favorites': JSON.stringify(['vega']),
  'alioth-progress': JSON.stringify({ beginner: [0, 2], physics: [3] }),
  'lizzstar-language': JSON.stringify('en'),
  'lizzstar-sky-settings': JSON.stringify({ latitude: 31.23, longitude: 121.47, minimumAltitude: 15 })
});
assert.deepEqual(Array.from(migrated.store.get('favorites', [])), ['vega']);
assert.deepEqual(Array.from(migrated.store.get('progress', [])), ['L01', 'L03', 'L20']);
assert.equal(migrated.store.get('language'), 'en');
assert.equal(migrated.store.get('skySettings').minimumAltitude, 15);

const damagedRaw = '{broken-json';
const damaged = environment({ 'lizzstar-state-v4': damagedRaw });
assert.equal(damaged.store.get('favorites', null).length, 0);
assert.equal(damaged.storage.getItem('lizzstar-corrupt-state-v4'), damagedRaw);
assert.ok(damaged.store.issues.length);

const healthy = first.store.exportBackup();
healthy.language = 'en';
healthy.observations = [{ id: 'o1', date: '2026-11-27', location: '郊外', target: '夏季大三角', seeing: '晴朗', notes: '测试' }];
const imported = environment();
assert.equal(imported.store.importBackup(healthy).ok, true);
assert.equal(imported.store.get('language'), 'en');
assert.equal(imported.store.get('observations')[0].target, '夏季大三角');
const beforeInvalid = imported.storage.getItem('lizzstar-state-v4');
const invalid = imported.store.exportBackup();
invalid.quizHistory = [{ id: 'bad', lessonId: 'L01', score: 1, total: 1, date: 'not-a-date' }];
assert.equal(imported.store.importBackup(invalid).ok, false);
assert.equal(imported.storage.getItem('lizzstar-state-v4'), beforeInvalid);

const beforeQuota = imported.store.state;
imported.storage.failWrites = true;
const quotaPayload = imported.store.exportBackup();
quotaPayload.favorites = ['arcturus'];
assert.equal(imported.store.importBackup(quotaPayload).ok, false);
assert.deepEqual(imported.store.state, beforeQuota);
assert.equal(imported.storage.getItem('lizzstar-state-v4'), beforeInvalid);
imported.storage.failWrites = false;

const legacy = environment();
const oldBackup = { app: 'LIZZSTAR', version: 2, favorites: ['sirius'], progress: ['L01'], familyMode: true };
assert.equal(legacy.store.importBackup(oldBackup).ok, true);
assert.equal(legacy.store.get('familyMode'), true);
assert.equal(legacy.store.clear(), true);
assert.equal(legacy.store.get('favorites').length, 0);
assert.equal(legacy.storage.length, 0);
assert.ok(legacy.store.usage().bytes >= 0);
const unavailable = unavailableEnvironment();
assert.equal(unavailable.available, false);
assert.ok(unavailable.issues.includes('storage-unavailable'));
assert.equal(unavailable.set('favorites', ['vega']), true);
assert.deepEqual(Array.from(unavailable.get('favorites')), ['vega']);
assert.deepEqual(Array.from(unavailable.exportBackup().favorites), ['vega']);
assert.equal(unavailable.available, false);

const quota = environment();
const quotaBefore = quota.store.state;
const quotaRaw = quota.storage.getItem('lizzstar-state-v4');
quota.storage.failWrites = true;
assert.equal(quota.store.set('favorites', ['arcturus']), false);
assert.deepEqual(quota.store.state, quotaBefore);
assert.equal(quota.storage.getItem('lizzstar-state-v4'), quotaRaw);
assert.equal(quota.store.available, false);
assert.ok(quota.store.issues.includes('save-failed'));
quota.storage.failWrites = false;
assert.equal(quota.store.set('favorites', ['vega']), true);
assert.equal(quota.store.available, true);
assert.equal(quota.store.issues.includes('save-failed'), false);
assert.equal(quota.store.issues.includes('storage-unavailable'), false);

console.log('存储验收通过：迁移、清洗、隔离、预校验、配额回滚、不可用存储内存降级、旧备份与清除。');
