(() => {
  'use strict';
  const S = window.LIZZ_SCHEMA;
  const KEY = 'lizzstar-state-v4';
  const CORRUPT_KEY = 'lizzstar-corrupt-state-v4';
  const LEGACY_KEYS = {
    'lizzstar-favorites': 'favorites', 'lizzstar-progress': 'progress', 'lizzstar-quiz-history': 'quizHistory',
    'lizzstar-observations': 'observations', 'lizzstar-stories': 'stories', 'lizzstar-photo-checklist': 'photoChecklist',
    'lizzstar-family-mode': 'familyMode', 'lizzstar-language': 'language', 'lizzstar-sky-settings': 'skySettings', 'lizzstar-games': 'games',
    'alioth-favorites': 'favorites', 'alioth-observations': 'observations', 'alioth-stories': 'stories', 'alioth-family-mode': 'familyMode'
  };
  let storage = null;
  let persistent = false;
  let state = S.createDefaultState();
  let available = false;
  let issues = [];
  let initialized = false;

  const clone = value => JSON.parse(JSON.stringify(value));
  const memoryStorage = () => {
    const data = new Map();
    return {
      getItem: key => data.has(key) ? data.get(key) : null,
      setItem: (key, value) => data.set(key, String(value)),
      removeItem: key => data.delete(key),
      key: index => [...data.keys()][index] ?? null,
      get length() { return data.size; }
    };
  };
  const notifyStorageError = reason => {
    if (typeof document === 'undefined' || typeof CustomEvent === 'undefined') return;
    document.dispatchEvent(new CustomEvent('lizz:storage-error', { detail: { reason } }));
  };
  const byteLength = value => {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(value).length;
    try { return new Blob([value]).size; } catch (error) { return value.length; }
  };
  const readJSON = (key) => {
    let raw;
    try { raw = storage.getItem(key); } catch (error) { return { exists: true, raw: null, error }; }
    if (raw === null) return { exists: false, raw: null, value: undefined };
    try { return { exists: true, raw, value: JSON.parse(raw) }; } catch (error) { return { exists: true, raw, value: undefined, error }; }
  };

  function legacyProgress(value) {
    if (Array.isArray(value)) return value;
    if (!value || typeof value !== 'object') return [];
    const maps = {
      beginner: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06'],
      culture: ['L33', 'L34', 'L35', 'L36', 'L37', 'L38'],
      physics: ['L17', 'L18', 'L19', 'L20', 'L21', 'L22']
    };
    const completed = [];
    Object.entries(maps).forEach(([path, ids]) => (Array.isArray(value[path]) ? value[path] : []).forEach(index => { if (ids[index]) completed.push(ids[index]); }));
    return completed;
  }

  function commit(next) {
    const previous = snapshot();
    try {
      storage.setItem(KEY, JSON.stringify(next));
      state = clone(next);
      if (!persistent) {
        available = false;
        issues = [...new Set([...issues, 'storage-unavailable'])];
        notifyStorageError('storage-unavailable');
        return true;
      }
      available = true;
      issues = issues.filter(issue => issue !== 'save-failed' && issue !== 'storage-unavailable');
      return true;
    } catch (error) {
      try {
        if (previous.exists && previous.raw !== null) storage.setItem(KEY, previous.raw);
        else if (previous.exists) storage.setItem(KEY, '');
        else storage.removeItem(KEY);
      } catch (rollbackError) { console.warn('LIZZSTAR 存储回滚失败', rollbackError); }
      available = false;
      issues = [...new Set([...issues, 'save-failed'])];
      notifyStorageError(error?.name || 'storage-error');
      return false;
    }
  }

  function load() {
    const existing = readJSON(KEY);
    if (!existing.exists) {
      const migrated = S.createDefaultState();
      const defaults = S.createDefaultState();
      Object.entries(LEGACY_KEYS).forEach(([legacyKey, field]) => {
        if (JSON.stringify(migrated[field]) !== JSON.stringify(defaults[field])) return;
        const legacy = readJSON(legacyKey);
        if (!legacy.exists || legacy.error) return;
        migrated[field] = legacy.value;
      });
      const oldProgress = readJSON('alioth-progress');
      if (oldProgress.exists && !oldProgress.error && !migrated.progress.length) migrated.progress = legacyProgress(oldProgress.value);
      const clean = S.sanitizeState(migrated);
      issues = clean.errors;
      if (!commit(clean.state) && !issues.includes('storage-unavailable')) issues.push('storage-unavailable');
      return;
    }
    if (existing.error || existing.raw === null) {
      issues = ['本地状态无法解析，已使用空白状态并保留原始内容'];
      try { if (!storage.getItem(CORRUPT_KEY)) storage.setItem(CORRUPT_KEY, existing.raw || ''); } catch (error) { available = false; }
      const clean = S.sanitizeState({});
      if (!commit(clean.state) && !issues.includes('storage-unavailable')) issues.push('storage-unavailable');
      return;
    }
    const clean = S.sanitizeState(existing.value);
    issues = clean.errors;
    state = clean.state;
    available = persistent;
    if (issues.length) commit(state);
  }

  function init(targetStorage) {
    if (initialized) return;
    initialized = true;
    if (targetStorage) {
      storage = targetStorage;
      persistent = true;
    } else {
      try {
        storage = typeof window !== 'undefined' ? window.localStorage : null;
        persistent = Boolean(storage);
      } catch (error) {
        storage = null;
        persistent = false;
      }
      if (!storage) storage = memoryStorage();
    }
    if (!storage) { available = false; issues = ['storage-unavailable']; return; }
    load();
    try {
      storage.addEventListener?.('storage', event => {
        if (event.key === KEY) load();
      });
    } catch (error) { /* 部分隐私模式不提供存储事件 */ }
  }

  function get(key, fallback) {
    if (!S.FIELDS.includes(key)) return fallback;
    return clone(key in state ? state[key] : fallback);
  }

  function set(key, value, touch = true) {
    if (!S.FIELDS.includes(key)) return false;
    const result = S.sanitizeField(key, value, true);
    if (result.errors.length) { console.warn(`LIZZSTAR 未保存 ${key}`, result.errors); return false; }
    const next = clone(state);
    next[key] = result.value;
    if (touch) next.updatedAt = new Date().toISOString();
    return commit(next);
  }

  function snapshot() {
    try { return storage ? { key: KEY, exists: storage.getItem(KEY) !== null, raw: storage.getItem(KEY) } : { key: KEY, exists: false, raw: null }; } catch (error) { return { key: KEY, exists: false, raw: null }; }
  }

  function restore(saved) {
    if (!saved || saved.key !== KEY) return false;
    try {
      if (saved.exists) storage.setItem(KEY, saved.raw); else storage.removeItem(KEY);
      load();
      return true;
    } catch (error) { available = false; return false; }
  }

  function exportBackup() {
    return { app: 'LIZZSTAR', version: S.VERSION, schema: 'UserV4', exportedAt: new Date().toISOString(), ...clone(state) };
  }

  function importBackup(payload) {
    const result = S.validateBackup(payload);
    if (!result.state) return { ok: false, errors: result.errors };
    result.state.updatedAt = new Date().toISOString();
    if (!commit(result.state)) return { ok: false, errors: ['浏览器存储不可用，原状态未改变'] };
    issues = persistent ? [] : ['storage-unavailable'];
    return { ok: true, persistent, errors: persistent ? [] : ['导入仅保留在当前页面内存，刷新或关闭后将丢失'] };
  }

  function clear() {
    const keys = [...new Set([KEY, CORRUPT_KEY, ...Object.keys(LEGACY_KEYS), 'alioth-progress', 'lizzstar-migration-v2'])];
    const previous = keys.map(key => {
      try { return { key, exists: storage.getItem(key) !== null, raw: storage.getItem(key) }; } catch (error) { return { key, exists: false, raw: null }; }
    });
    try {
      keys.forEach(key => storage.removeItem(key));
      state = S.createDefaultState();
      if (!persistent) {
        issues = ['storage-unavailable'];
        available = false;
        notifyStorageError('storage-unavailable');
      } else {
        issues = [];
        available = true;
      }
      return true;
    } catch (error) {
      previous.forEach(item => { try { if (item.exists) storage.setItem(item.key, item.raw); else storage.removeItem(item.key); } catch (rollbackError) { console.warn('LIZZSTAR 清除回滚失败', rollbackError); } });
      load();
      available = false;
      return false;
    }
  }

  function usage() {
    let bytes = 0;
    try {
      for (let index = 0; index < storage.length; index++) {
        const key = storage.key(index);
        if (key && /^(?:lizzstar|alioth)-/.test(key)) bytes += byteLength(key) + byteLength(storage.getItem(key) || '');
      }
    } catch (error) { bytes = byteLength(JSON.stringify(state)); }
    return { bytes, approximate: true };
  }

  init();
  window.LIZZSTORE = {
    KEY, init, get, set, snapshot, restore, exportBackup, importBackup, clear, usage,
    get state() { return clone(state); }, get available() { return available; }, get issues() { return [...issues]; },
    get updatedAt() { return state.updatedAt; }
  };
})();
