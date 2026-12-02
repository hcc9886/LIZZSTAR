(() => {
  'use strict';
  const VERSION = 4;
  const LIMITS = { favorites: 500, progress: 500, quizHistory: 100, observations: 500, stories: 100, photoChecklist: 500, abilities: 200, reviews: 500, targets: 200, photoPlans: 200, darkSites: 200, games: 200 };
  const FIELDS = Object.keys(LIMITS).concat(['familyMode', 'language', 'skySettings', 'preferences', 'createdAt', 'updatedAt']);
  const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  const now = () => new Date().toISOString();
  const text = (value, max = 500, fallback = '') => typeof value === 'string' ? value.slice(0, max) : fallback;
  const identifier = (value, max = 80) => typeof value === 'string' || typeof value === 'number' ? String(value).trim().slice(0, max) : '';
  const number = (value, min, max, fallback = null) => value !== null && value !== '' && (typeof value === 'number' || typeof value === 'string') && Number.isFinite(Number(value)) && Number(value) >= min && Number(value) <= max ? Number(value) : fallback;
  const integer = (value, min, max, fallback = 0) => value !== null && value !== '' && (typeof value === 'number' || typeof value === 'string') && Number.isInteger(Number(value)) && Number(value) >= min && Number(value) <= max ? Number(value) : fallback;
  const isoDate = value => {
    if (typeof value !== 'string' || !/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})?)?$/.test(value)) return '';
    const parts = value.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})?)?$/);
    const year = Number(parts[1]); const month = Number(parts[2]); const day = Number(parts[3]);
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
    if (!days || day < 1 || day > days || Number(parts[4] || 0) > 23 || Number(parts[5] || 0) > 59 || Number(parts[6] || 0) > 59) return '';
    return Number.isFinite(Date.parse(value)) ? value : '';
  };
  const payloadObject = (value, depth = 0) => {
    if (!isObject(value) || depth > 2) return {};
    const clean = {};
    Object.entries(value).slice(0, 40).forEach(([key, item]) => {
      if (key === '__proto__' || key === 'prototype' || key === 'constructor') return;
      if (typeof item === 'string') clean[key] = item.slice(0, 2000);
      else if (typeof item === 'number' && Number.isFinite(item)) clean[key] = item;
      else if (typeof item === 'boolean' || item === null) clean[key] = item;
      else if (Array.isArray(item)) clean[key] = item.slice(0, 100).map(entry => typeof entry === 'string' ? entry.slice(0, 500) : typeof entry === 'number' && Number.isFinite(entry) ? entry : null);
      else if (isObject(item)) clean[key] = payloadObject(item, depth + 1);
    });
    return clean;
  };
  const idList = value => Array.isArray(value) ? [...new Set(value.map(item => identifier(item)).filter(Boolean))].slice(0, LIMITS.favorites) : [];
  const courseReadingFields = Object.freeze({
    date: 10, time: 5, altitude: 90, latitude: 90, phaseEstimate: 30,
    cloud: 20, terminator: 1000, notes: 1000
  });
  const courseRules = Object.freeze({
    'venus-altitude': Object.freeze({ minimum: 3, required: ['date', 'time', 'altitude', 'cloud'] }),
    'polaris-latitude': Object.freeze({ minimum: 2, required: ['date', 'time', 'latitude', 'altitude'] }),
    'lunar-terminator': Object.freeze({ minimum: 3, required: ['date', 'time', 'terminator'], distinctDates: true })
  });
  const courseReadings = value => {
    if (!Array.isArray(value) || !value.length || value.length > 20) return { valid: false, readings: [] };
    const readings = [];
    let valid = true;
    value.forEach(item => {
      if (!isObject(item)) { valid = false; return; }
      const row = {};
      const date = typeof item.date === 'string' ? item.date.trim() : '';
      const time = typeof item.time === 'string' ? item.time.trim() : '';
      if (!isoDate(`${date}T00:00:00`) || !/^(\d{4})-(\d{2})-(\d{2})$/.test(date) || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) valid = false;
      row.date = date.slice(0, 10);
      row.time = time.slice(0, 5);
      if (item.altitude !== undefined && item.altitude !== '') {
        const altitude = number(item.altitude, -10, 90);
        if (altitude === null) valid = false; else row.altitude = altitude;
      }
      if (item.latitude !== undefined && item.latitude !== '') {
        const latitude = number(item.latitude, 0, 90);
        if (latitude === null) valid = false; else row.latitude = latitude;
      }
      if (item.phaseEstimate !== undefined && item.phaseEstimate !== '') {
        const phase = number(item.phaseEstimate, 0, 30);
        if (phase === null) valid = false; else row.phaseEstimate = phase;
      }
      if (item.cloud !== undefined && item.cloud !== '') {
        const cloud = typeof item.cloud === 'string' ? item.cloud.trim().toLowerCase() : '';
        if (!['clear', 'thin-cloud', 'overcast'].includes(cloud)) valid = false; else row.cloud = cloud.slice(0, 20);
      }
      ['terminator', 'notes'].forEach(key => {
        if (item[key] === undefined || item[key] === '') return;
        if (typeof item[key] !== 'string' || item[key].length > courseReadingFields[key]) { valid = false; return; }
        const text = item[key].trim();
        if (text) row[key] = text;
      });
      readings.push(row);
    });
    return { valid: valid && readings.length > 0, readings };
  };

  function createDefaultState() {
    const timestamp = now();
    return {
      favorites: [], progress: [], quizHistory: [], observations: [], stories: [], photoChecklist: [],
      familyMode: false, language: 'zh', skySettings: null,
      preferences: { lessonDepth: 'intuitive', selectedPath: 'beginner' },
      abilities: [], reviews: [], targets: [], photoPlans: [], darkSites: [], games: [],
      createdAt: timestamp, updatedAt: timestamp
    };
  }

  function sanitizeRecord(type, value, strict = false) {
    if (!isObject(value)) return null;
    if (type === 'quizHistory') {
      const total = integer(value.total, 1, 50, 0);
      const score = integer(value.score, 0, total, -1);
      const date = isoDate(value.date);
      if (!identifier(value.id) || !identifier(value.lessonId) || !total || score < 0 || !date) return null;
      const answers = {};
      if (isObject(value.answers)) Object.entries(value.answers).slice(0, 50).forEach(([key, answer]) => { if (/^\d+$/.test(key) && Number.isInteger(Number(answer)) && Number(answer) >= 0 && Number(answer) <= 50) answers[key] = Number(answer); });
      return {
        id: identifier(value.id), lessonId: identifier(value.lessonId), score, total, date,
        wrongQuestionIds: Array.isArray(value.wrongQuestionIds) ? [...new Set(value.wrongQuestionIds.map(item => integer(item, 0, total - 1, -1)).filter(index => index >= 0))].slice(0, total) : [],
        answers
      };
    }
    if (type === 'observations') {
      const date = /^\d{4}-\d{2}-\d{2}$/.test(value.date || '') ? isoDate(`${value.date}T00:00:00`) : '';
      if (!identifier(value.id) || !date || !text(value.location, 120).trim() || !text(value.target, 120).trim()) return null;
      const latitude = value.latitude === undefined || value.latitude === null || value.latitude === '' ? null : number(value.latitude, -90, 90);
      const longitude = value.longitude === undefined || value.longitude === null || value.longitude === '' ? null : number(value.longitude, -180, 180);
      if ((value.latitude !== undefined && value.latitude !== null && value.latitude !== '' && latitude === null) || (value.longitude !== undefined && value.longitude !== null && value.longitude !== '' && longitude === null)) return null;
      const record = {
        id: identifier(value.id), date: date.slice(0, 10), location: text(value.location, 120).trim(), target: text(value.target, 120).trim(),
        seeing: text(value.seeing, 120), notes: text(value.notes, 5000), latitude, longitude,
        bortle: value.bortle === undefined || value.bortle === '' ? null : integer(value.bortle, 1, 9, 0) || null,
        limitingMagnitude: number(value.limitingMagnitude, -2, 30, null),
        equipment: text(value.equipment, 500), durationMinutes: number(value.durationMinutes, 0, 1440, 0),
        targetId: identifier(value.targetId), abilityIds: idList(value.abilityIds), evidence: text(value.evidence, 2000)
      };
      const courseId = identifier(value.courseId);
      if (courseId || value.readings !== undefined) {
        const rule = courseRules[courseId];
        const cleaned = rule ? courseReadings(value.readings) : { valid: false, readings: [] };
        const complete = cleaned.valid && cleaned.readings.length >= rule?.minimum
          && cleaned.readings.every(row => rule.required.every(field => row[field] !== undefined))
          && (!rule.distinctDates || new Set(cleaned.readings.map(row => row.date)).size >= rule.minimum);
        if (rule && complete) {
          record.courseId = courseId;
          record.readings = cleaned.readings;
        } else if (strict) return null;
      }
      return record;
    }
    if (type === 'stories') {
      if (!identifier(value.id) || !text(value.title, 160).trim() || !text(value.text, 12000).trim()) return null;
      return { id: identifier(value.id), star: text(value.star, 120), culture: text(value.culture, 120), title: text(value.title, 160).trim(), text: text(value.text, 12000).trim(), createdAt: isoDate(value.createdAt) || now() };
    }
    if (type === 'abilities') {
      if (!identifier(value.id)) return null;
      return { id: identifier(value.id), level: integer(value.level, 0, 4), evidenceIds: idList(value.evidenceIds), updatedAt: isoDate(value.updatedAt) || now() };
    }
    if (type === 'reviews') {
      if (!identifier(value.id) || !identifier(value.lessonId)) return null;
      return { id: identifier(value.id), lessonId: identifier(value.lessonId), questionIndex: integer(value.questionIndex, 0, 49), answer: text(value.answer, 1000), correct: Boolean(value.correct), date: isoDate(value.date) || now() };
    }
    if (type === 'targets') {
      if (!identifier(value.id) || !text(value.name, 160).trim()) return null;
      const latitude = value.latitude === undefined || value.latitude === null || value.latitude === '' ? null : number(value.latitude, -90, 90);
      const longitude = value.longitude === undefined || value.longitude === null || value.longitude === '' ? null : number(value.longitude, -180, 180);
      if ((value.latitude !== undefined && value.latitude !== null && value.latitude !== '' && latitude === null) || (value.longitude !== undefined && value.longitude !== null && value.longitude !== '' && longitude === null)) return null;
      return { id: identifier(value.id), name: text(value.name, 160).trim(), type: text(value.type, 80), date: text(value.date, 40), latitude, longitude, notes: text(value.notes, 2000), status: text(value.status, 40, 'planned') };
    }
    if (type === 'photoPlans') {
      if (!identifier(value.id) || !identifier(value.guideId)) return null;
      const review = isObject(value.review) ? {
        status: ['planned', 'done', 'missed'].includes(value.review.status) ? value.review.status : 'planned',
        actualResult: text(value.review.actualResult, 2000),
        weather: text(value.review.weather, 500),
        notes: text(value.review.notes, 2000),
        updatedAt: isoDate(value.review.updatedAt) || null
      } : null;
      return { id: identifier(value.id), guideId: identifier(value.guideId), conditions: payloadObject(value.conditions), decision: text(value.decision, 3000), calculations: payloadObject(value.calculations), createdAt: isoDate(value.createdAt) || now(), review };
    }
    if (type === 'games') {
      const game = identifier(value.game, 40);
      const total = integer(value.total, 1, 1000, 0);
      const score = integer(value.score, 0, total, -1);
      const date = isoDate(value.date);
      if (!identifier(value.id) || !game || !total || score < 0 || !date) return null;
      return { id: identifier(value.id), game, score, total, date, detail: text(value.detail, 160) };
    }
    if (type === 'darkSites') {
      const latitude = number(value.latitude, -90, 90);
      const longitude = number(value.longitude, -180, 180);
      if (!identifier(value.id) || !text(value.name, 160).trim() || latitude === null || longitude === null) return null;
      return { id: identifier(value.id), name: text(value.name, 160).trim(), region: text(value.region, 160), latitude, longitude, bortle: integer(value.bortle, 1, 9, 0) || null, limitingMagnitude: number(value.limitingMagnitude, -2, 30, null), notes: text(value.notes, 2000), cautions: text(value.cautions, 2000), source: text(value.source, 500) };
    }
    return null;
  }

  function sanitizeField(key, value, strict = false) {
    const errors = [];
    if (!FIELDS.includes(key)) return { value: undefined, errors: ['未知存储字段'] };
    if (LIMITS[key]) {
      if (!Array.isArray(value)) return { value: createDefaultState()[key], errors: [`${key} 必须是数组`] };
      if (strict && value.length > LIMITS[key]) errors.push(`${key} 超过 ${LIMITS[key]} 条限制`);
      const items = [];
      value.slice(0, LIMITS[key]).forEach((item, index) => {
        const clean = key === 'favorites' || key === 'progress' || key === 'photoChecklist' ? identifier(item) : sanitizeRecord(key, item, strict);
        if (clean) items.push(clean); else if (strict) errors.push(`${key}[${index}] 格式无效`);
      });
      if (key === 'favorites' || key === 'progress' || key === 'photoChecklist') {
        const unique = [...new Set(items.filter(Boolean))];
        return { value: unique, errors };
      }
      return { value: items, errors };
    }
    if (key === 'familyMode') {
      if (typeof value !== 'boolean') return { value: false, errors: ['familyMode 必须是布尔值'] };
      return { value, errors };
    }
    if (key === 'language') {
      if (value !== 'zh' && value !== 'en') return { value: 'zh', errors: ['language 无效'] };
      return { value, errors };
    }
    if (key === 'skySettings') {
      if (value === null) return { value: null, errors };
      if (!isObject(value)) return { value: null, errors: ['skySettings 格式无效'] };
      const latitude = number(value.latitude, -90, 90);
      const longitude = number(value.longitude, -180, 180);
      const minimumAltitude = number(value.minimumAltitude, 0, 90, 20);
      if (latitude === null || longitude === null || minimumAltitude === null) return { value: null, errors: ['skySettings 坐标无效'] };
      return { value: { latitude, longitude, minimumAltitude }, errors };
    }
    if (key === 'preferences') {
      if (!isObject(value)) return { value: createDefaultState().preferences, errors: ['preferences 格式无效'] };
      const depth = ['intuitive', 'standard', 'advanced'].includes(value.lessonDepth) ? value.lessonDepth : 'intuitive';
      const selectedPath = ['beginner', 'culture', 'physics'].includes(value.selectedPath) ? value.selectedPath : 'beginner';
      return { value: { lessonDepth: depth, selectedPath }, errors };
    }
    const date = isoDate(value);
    if (!date) return { value: now(), errors: [`${key} 日期无效`] };
    return { value: date, errors };
  }

  function sanitizeState(input, strict = false) {
    const defaults = createDefaultState();
    const source = isObject(input) ? input : {};
    const errors = [];
    const state = {};
    FIELDS.forEach(key => {
      const result = sanitizeField(key, source[key] === undefined ? defaults[key] : source[key], strict);
      state[key] = result.value;
      errors.push(...result.errors);
    });
    if (!isoDate(state.createdAt)) state.createdAt = defaults.createdAt;
    if (!isoDate(state.updatedAt)) state.updatedAt = defaults.updatedAt;
    return { state, errors: [...new Set(errors)] };
  }

  function validateBackup(payload) {
    if (!isObject(payload) || payload.app !== 'LIZZSTAR' || ![2, VERSION].includes(payload.version)) return { state: null, errors: ['不是受支持的 LIZZSTAR 备份'] };
    if (!Array.isArray(payload.favorites) || !Array.isArray(payload.progress)) return { state: null, errors: ['备份缺少收藏或课程进度'] };
    const result = sanitizeState(payload, true);
    if (result.errors.length) return { state: null, errors: result.errors };
    return result;
  }

  window.LIZZ_SCHEMA = { VERSION, LIMITS, FIELDS, createDefaultState, sanitizeField, sanitizeState, validateBackup };
})();
