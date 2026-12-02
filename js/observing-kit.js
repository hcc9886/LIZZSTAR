/* 手动目标计划与暗夜地点卡片。仅使用 UserV4 本机状态，不联网、不自动定位。 */
(function (root) {
  'use strict';

  const TARGET_TYPES = Object.freeze(['star', 'deep-sky', 'planet', 'meteor', 'other']);
  const TARGET_STATUSES = Object.freeze(['planned', 'observed', 'deferred']);
  const TYPE_LABELS = Object.freeze({
    star: ['恒星', 'Star'], 'deep-sky': ['深空天体', 'Deep sky'], planet: ['行星', 'Planet'],
    meteor: ['流星', 'Meteor'], other: ['其他', 'Other']
  });
  const STATUS_LABELS = Object.freeze({
    planned: ['计划中', 'Planned'], observed: ['已观测', 'Observed'], deferred: ['已推迟', 'Deferred']
  });
  const ALMANAC_NOTE_PREFIX = 'Almanac target ID / 天历目标 ID: ';
  const state = { doc: null, listenerDoc: null, feedback: { target: null, dark: null } };
  let idCounter = 0;

  const TEXT = {
    'target.eyebrow': ['手动目标计划', 'MANUAL TARGET PLANS'],
    'target.title': ['想看的星空，从这里开始', 'Turn a target into an observing plan'],
    'target.intro': ['所有字段均为手工填写，并保存在本机 UserV4 中。不使用网络或自动定位；名称匹配仅按完整名称计算，不是正式关联。', 'Every field is entered manually and stored in UserV4 on this device. No network or automatic geolocation is used; name matches are not formal links.'],
    'target.name': ['目标名称', 'Target name'], 'target.namePlaceholder': ['例如：夏季大三角', 'e.g. the Summer Triangle'],
    'target.type': ['目标类型', 'Target type'], 'target.date': ['日期与时间（可选）', 'Date and time (optional)'],
    'target.latitude': ['纬度（可选，北正南负）', 'Latitude (optional, north + / south −)'],
    'target.longitude': ['经度（可选，东正西负）', 'Longitude (optional, east + / west −)'],
    'target.notes': ['计划笔记', 'Plan notes'], 'target.notesPlaceholder': ['记录准备步骤、器材或想核实的问题…', 'Note preparation, equipment, or questions to verify…'],
    'target.status': ['状态', 'Status'], 'target.save': ['保存目标计划', 'Save target plan'],
    'target.savedTitle': ['已保存的计划', 'Saved plans'],
    'target.empty': ['还没有目标计划。可手工填写，也可从天历目标卡保存。', 'No target plans yet. Add one manually or save one from an almanac target card.'],
    'target.matchHelp': ['名称匹配只比较去除首尾空格后的完整目标名，不区分大小写或建立正式关联。', 'Name matches compare exact trimmed target names only; they are not formal links.'],
    'target.delete': ['删除目标计划', 'Delete target plan'], 'target.use': ['使用坐标', 'Use coordinates'],
    'target.prepare': ['准备观测记录', 'Prepare observation'],
    'dark.eyebrow': ['手动地点笔记', 'MANUAL SITE NOTES'],
    'dark.title': ['记录候选地点，不预设黑暗', 'Record candidate sites without assuming darkness'],
    'dark.intro': ['地点、估计值和来源均由你手工记录。没有地点被预设或声称此刻黑暗。', 'Sites, estimates, and sources are all entered manually. No site is preselected or claimed to be currently dark.'],
    'dark.disclaimerTitle': ['估计与出行限制', 'Estimates and travel limitations'],
    'dark.disclaimer': ['坐标均由用户提供；Bortle 与极限星等仅为粗略现场估计，不是测量结果。本工具不含实时光污染地图、天气、通行权限、安全或地形数据。出行前请核实访问权限与当地法规。', 'Coordinates are user-supplied; Bortle class and limiting magnitude are rough field estimates, not measurements. No live light-pollution map, weather, access permission, safety, or terrain data is included. Verify access and local regulations before travel.'],
    'dark.name': ['地点名称', 'Site name'], 'dark.namePlaceholder': ['例如：郊外山顶（仅记录，不验证）', 'e.g. a hill outside town (recorded, not verified)'],
    'dark.region': ['地区（可选）', 'Region (optional)'], 'dark.latitude': ['纬度（必填，北正南负）', 'Latitude (required, north + / south −)'],
    'dark.longitude': ['经度（必填，东正西负）', 'Longitude (required, east + / west −)'],
    'dark.bortle': ['Bortle 1–9（可选）', 'Bortle 1–9 (optional)'],
    'dark.bortleHelp': ['粗略现场估计，不是仪器测量。', 'A rough field estimate, not an instrument measurement.'],
    'dark.magnitude': ['极限星等 −2..30（可选）', 'Limiting magnitude −2 to 30 (optional)'],
    'dark.magnitudeHelp': ['粗略现场估计，不是已验证的测量结果。', 'A rough field estimate, not a verified measurement.'],
    'dark.source': ['来源（可选）', 'Source (optional)'], 'dark.sourcePlaceholder': ['例如：自己的现场笔记', 'e.g. my own field notes'],
    'dark.notes': ['笔记', 'Notes'], 'dark.cautions': ['注意事项', 'Cautions'],
    'dark.save': ['保存地点卡片', 'Save site card'], 'dark.savedTitle': ['已保存的地点卡片', 'Saved site cards'],
    'dark.empty': ['还没有地点卡片。只保存你手工记录的候选地点。', 'No site cards yet. Save only candidate sites you have entered manually.'],
    'dark.manual': ['手工录入 · 估计值不是测量结果', 'Manual entry · estimates are not measurements'],
    'dark.bortleShort': ['Bortle（手工估计）', 'Bortle (manual estimate)'],
    'dark.magnitudeShort': ['极限星等（手工估计）', 'Limiting magnitude (manual estimate)'],
    'dark.sourceShort': ['来源（用户提供）', 'Source (user-supplied)'], 'dark.cautionsShort': ['注意事项', 'Cautions'],
    'dark.regionShort': ['地区', 'Region'], 'dark.delete': ['删除地点卡片', 'Delete site card'],
    'dark.use': ['在天空表单中使用坐标', 'Use coordinates in the sky form'],
    'common.notRecorded': ['未记录', 'Not recorded'], 'common.coordinates': ['坐标', 'Coordinates'],
    'common.latitude': ['纬度', 'Latitude'], 'common.longitude': ['经度', 'Longitude'],
    'common.date': ['日期与时间', 'Date and time'], 'common.notes': ['笔记', 'Notes'],
    'common.statusUnknown': ['未知状态', 'Unknown status'], 'common.typeUnknown': ['未记录类型', 'Type not recorded']
  };

  const ERROR_TEXT = {
    'invalid-input': ['输入格式无效。', 'The input format is invalid.'],
    'id-required': ['记录 ID 不能为空。', 'The record ID is required.'],
    'id-too-long': ['记录 ID 超过 80 个字符。', 'The record ID exceeds 80 characters.'],
    'id-duplicate': ['记录 ID 已存在，未保存。', 'The record ID already exists; nothing was saved.'],
    'name-required': ['请填写名称。', 'Enter a name.'],
    'name-too-long': ['名称不能超过 160 个字符。', 'Names cannot exceed 160 characters.'],
    'type-invalid': ['请选择有效的目标类型。', 'Choose a valid target type.'],
    'status-invalid': ['状态只能是计划中、已观测或已推迟。', 'Status must be planned, observed, or deferred.'],
    'date-invalid': ['日期与时间格式无效。', 'The date and time are invalid.'],
    'date-too-long': ['日期与时间超过 40 个字符。', 'The date and time exceed 40 characters.'],
    'latitude-required': ['请填写纬度。', 'Enter a latitude.'],
    'latitude-invalid': ['纬度必须是 −90 到 90 之间的有限数值。', 'Latitude must be a finite number from −90 to 90.'],
    'longitude-required': ['请填写经度。', 'Enter a longitude.'],
    'longitude-invalid': ['经度必须是 −180 到 180 之间的有限数值。', 'Longitude must be a finite number from −180 to 180.'],
    'notes-too-long': ['笔记不能超过 2000 个字符。', 'Notes cannot exceed 2000 characters.'],
    'region-too-long': ['地区不能超过 160 个字符。', 'Region cannot exceed 160 characters.'],
    'bortle-invalid': ['Bortle 必须是 1 到 9 的整数。', 'Bortle must be an integer from 1 to 9.'],
    'limiting-magnitude-invalid': ['极限星等必须是 −2 到 30 之间的有限数值。', 'Limiting magnitude must be a finite number from −2 to 30.'],
    'source-too-long': ['来源不能超过 500 个字符。', 'Source cannot exceed 500 characters.'],
    'cautions-too-long': ['注意事项不能超过 2000 个字符。', 'Cautions cannot exceed 2000 characters.'],
    'target-id-required': ['天历目标缺少有效 ID，未保存。', 'The almanac target has no valid ID; nothing was saved.'],
    'target-id-too-long': ['天历目标 ID 超过 80 个字符。', 'The almanac target ID exceeds 80 characters.'],
    'target-id-invalid': ['天历目标 ID 含有无效控制字符。', 'The almanac target ID contains invalid control characters.'],
    'duplicate-record-id': ['同一目标已有重复记录，请先检查本地数据。', 'Duplicate records already exist for this target; check the local data first.']
  };

  function documentOrNull() {
    return typeof document === 'undefined' ? null : document;
  }

  function lizz() { return root.LIZZ || null; }
  function language() {
    if (lizz()?.language === 'en' || lizz()?.language === 'zh') return lizz().language;
    return documentOrNull()?.documentElement?.lang?.toLowerCase().startsWith('en') ? 'en' : 'zh';
  }
  const choose = (zh, en) => language() === 'en' ? en : zh;
  const text = key => TEXT[key][language() === 'en' ? 1 : 0];
  const esc = (value = '') => String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  const blank = value => value === undefined || value === null || (typeof value === 'string' && value.trim() === '');

  function addError(errors, field, code) { errors.push({ field, code }); }

  function cleanText(value, max, field, errors, options = {}) {
    const source = value === undefined || value === null ? '' : value;
    if (typeof source !== 'string') { addError(errors, field, 'invalid-input'); return ''; }
    if (source.length > max) { addError(errors, field, options.tooLongCode || `${field}-too-long`); return ''; }
    const clean = options.trim ? source.trim() : source;
    if (options.required && !clean.trim()) addError(errors, field, options.requiredCode || `${field}-required`);
    return clean;
  }

  function cleanIdentifier(value, errors) {
    const source = typeof value === 'number' ? String(value) : value;
    if (typeof source !== 'string') { addError(errors, 'id', 'id-required'); return ''; }
    if (source.length > 80) { addError(errors, 'id', 'id-too-long'); return ''; }
    const clean = source.trim();
    if (!clean) addError(errors, 'id', 'id-required');
    return clean;
  }

  function coordinate(value, min, max, field, errors, required = false) {
    if (blank(value)) {
      if (required) addError(errors, field, `${field}-required`);
      return null;
    }
    if (typeof value !== 'number' && typeof value !== 'string') {
      addError(errors, field, `${field}-invalid`);
      return null;
    }
    const number = Number(value);
    if (!Number.isFinite(number) || number < min || number > max) {
      addError(errors, field, `${field}-invalid`);
      return null;
    }
    return number;
  }

  function validCalendarDate(year, month, day, hour = 0, minute = 0, second = 0) {
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
    return Boolean(days) && day >= 1 && day <= days && hour <= 23 && minute <= 59 && second <= 59;
  }

  function isValidPlanDate(value) {
    if (typeof value !== 'string' || value.length > 40) return false;
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2})?)?$/);
    if (!match) return false;
    const year = Number(match[1]); const month = Number(match[2]); const day = Number(match[3]);
    const hour = Number(match[4] || 0); const minute = Number(match[5] || 0); const second = Number(match[6] || 0);
    if (!validCalendarDate(year, month, day, hour, minute, second)) return false;
    if (match[8] && match[8] !== 'Z') {
      const offsetHour = Number(match[8].slice(1, 3)); const offsetMinute = Number(match[8].slice(4, 6));
      if (offsetHour > 23 || offsetMinute > 59) return false;
    }
    return Number.isFinite(Date.parse(value));
  }

  function planDate(value, errors) {
    if (blank(value)) return '';
    if (typeof value !== 'string') { addError(errors, 'date', 'date-invalid'); return ''; }
    if (value.length > 40) { addError(errors, 'date', 'date-too-long'); return ''; }
    const clean = value.trim();
    if (!isValidPlanDate(clean)) addError(errors, 'date', 'date-invalid');
    return clean;
  }

  function createUniqueId(prefix, existingIds) {
    const used = new Set((Array.isArray(existingIds) ? existingIds : []).map(String));
    let id;
    do {
      const uuid = typeof root.crypto?.randomUUID === 'function' ? root.crypto.randomUUID() : '';
      idCounter += 1;
      id = uuid ? `${prefix}${uuid}` : `${prefix}${Date.now().toString(36)}-${idCounter.toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    } while (used.has(id) || id.length > 80);
    return id;
  }

  function buildTargetRecord(input, options = {}) {
    const errors = [];
    if (!isObject(input)) return { ok: false, errors: [{ field: '', code: 'invalid-input' }] };
    const existingIds = Array.isArray(options.existingIds) ? options.existingIds.map(String) : [];
    const id = cleanIdentifier(options.id === undefined ? createUniqueId('target-', existingIds) : options.id, errors);
    if (id && existingIds.includes(id)) addError(errors, 'id', 'id-duplicate');
    const name = cleanText(input.name, 160, 'name', errors, { required: true, trim: true });
    const rawType = blank(input.type) ? 'other' : input.type;
    const type = typeof rawType === 'string' && TARGET_TYPES.includes(rawType) ? rawType : '';
    if (!type) addError(errors, 'type', 'type-invalid');
    const rawStatus = blank(input.status) ? 'planned' : input.status;
    const status = typeof rawStatus === 'string' && TARGET_STATUSES.includes(rawStatus) ? rawStatus : '';
    if (!status) addError(errors, 'status', 'status-invalid');
    const date = planDate(input.date, errors);
    const latitude = coordinate(input.latitude, -90, 90, 'latitude', errors);
    const longitude = coordinate(input.longitude, -180, 180, 'longitude', errors);
    const notes = cleanText(input.notes, 2000, 'notes', errors);
    if (errors.length) return { ok: false, errors };
    return { ok: true, record: { id, name, type, date, latitude, longitude, notes, status } };
  }

  function buildDarkSiteRecord(input, options = {}) {
    const errors = [];
    if (!isObject(input)) return { ok: false, errors: [{ field: '', code: 'invalid-input' }] };
    const existingIds = Array.isArray(options.existingIds) ? options.existingIds.map(String) : [];
    const id = cleanIdentifier(options.id === undefined ? createUniqueId('site-', existingIds) : options.id, errors);
    if (id && existingIds.includes(id)) addError(errors, 'id', 'id-duplicate');
    const name = cleanText(input.name, 160, 'name', errors, { required: true, trim: true });
    const region = cleanText(input.region, 160, 'region', errors, { trim: true });
    const latitude = coordinate(input.latitude, -90, 90, 'latitude', errors, true);
    const longitude = coordinate(input.longitude, -180, 180, 'longitude', errors, true);
    let bortle = null;
    if (!blank(input.bortle)) {
      if (typeof input.bortle !== 'number' && typeof input.bortle !== 'string') addError(errors, 'bortle', 'bortle-invalid');
      else {
        const number = Number(input.bortle);
        if (!Number.isInteger(number) || number < 1 || number > 9) addError(errors, 'bortle', 'bortle-invalid');
        else bortle = number;
      }
    }
    let limitingMagnitude = null;
    if (!blank(input.limitingMagnitude)) {
      if (typeof input.limitingMagnitude !== 'number' && typeof input.limitingMagnitude !== 'string') addError(errors, 'limitingMagnitude', 'limiting-magnitude-invalid');
      else {
        const number = Number(input.limitingMagnitude);
        if (!Number.isFinite(number) || number < -2 || number > 30) addError(errors, 'limitingMagnitude', 'limiting-magnitude-invalid');
        else limitingMagnitude = number;
      }
    }
    const source = cleanText(input.source, 500, 'source', errors, { trim: true });
    const notes = cleanText(input.notes, 2000, 'notes', errors);
    const cautions = cleanText(input.cautions, 2000, 'cautions', errors);
    if (errors.length) return { ok: false, errors };
    return { ok: true, record: { id, name, region, latitude, longitude, bortle, limitingMagnitude, notes, cautions, source } };
  }

  function matchingObservationCount(targetName, observations) {
    if (typeof targetName !== 'string' || !targetName.trim() || !Array.isArray(observations)) return 0;
    const name = targetName.trim();
    return observations.reduce((count, observation) => count + (isObject(observation) && typeof observation.target === 'string' && observation.target.trim() === name ? 1 : 0), 0);
  }

  function hashString(value) {
    let first = 0x811c9dc5; let second = 0x9e3779b9;
    for (let index = 0; index < value.length; index += 1) {
      const code = value.charCodeAt(index);
      first = Math.imul(first ^ code, 0x01000193);
      second = Math.imul(second ^ code, 0x85ebca6b);
    }
    return `${(first >>> 0).toString(16).padStart(8, '0')}${(second >>> 0).toString(16).padStart(8, '0')}`;
  }

  function almanacRecordId(targetId) {
    const slug = targetId.replace(/[^A-Za-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'target';
    return `almanac-${slug}-${hashString(targetId)}`;
  }

  function mergeAlmanacNotes(existingNotes, targetId, errors) {
    const marker = `${ALMANAC_NOTE_PREFIX}${targetId}`;
    const existing = typeof existingNotes === 'string' ? existingNotes : '';
    const lines = existing.split('\n');
    let found = false;
    const merged = lines.map(line => {
      if (line.trimStart().startsWith(ALMANAC_NOTE_PREFIX)) { found = true; return marker; }
      return line;
    });
    if (!found) merged.push(marker);
    const notes = merged.join('\n');
    if (notes.length > 2000) addError(errors, 'notes', 'notes-too-long');
    return notes;
  }

  function upsertAlmanacTarget(records, data, skyInput = {}, options = {}) {
    const errors = [];
    if (!Array.isArray(records) || !isObject(data)) return { ok: false, errors: [{ field: '', code: 'invalid-input' }] };
    const targetId = cleanText(data.id, 80, 'targetId', errors, { required: true, trim: true, requiredCode: 'target-id-required', tooLongCode: 'target-id-too-long' });
    if (targetId && /[\u0000-\u001f\u007f]/.test(targetId)) addError(errors, 'targetId', 'target-id-invalid');
    const name = cleanText(data.name, 160, 'name', errors, { required: true, trim: true });
    const rawType = blank(data.type) ? 'other' : data.type;
    if (typeof rawType !== 'string' || !TARGET_TYPES.includes(rawType)) addError(errors, 'type', 'type-invalid');
    if (errors.length) return { ok: false, errors };

    const id = almanacRecordId(targetId);
    const matches = records.map((record, index) => String(record?.id) === id ? index : -1).filter(index => index >= 0);
    if (matches.length > 1) return { ok: false, errors: [{ field: 'id', code: 'duplicate-record-id' }] };
    const index = matches[0];
    const existing = index === undefined ? null : records[index];
    if (!existing && records.length >= (options.limit ?? 200)) return { ok: false, errors: [{ field: '', code: 'limit' }] };

    const warnings = [];
    const sky = isObject(skyInput) ? skyInput : {};
    let coordinates = null;
    if (!blank(sky.latitude) || !blank(sky.longitude)) {
      const latitude = coordinate(sky.latitude, -90, 90, 'latitude', []);
      const longitude = coordinate(sky.longitude, -180, 180, 'longitude', []);
      if (latitude !== null && longitude !== null) coordinates = { latitude, longitude };
    }
    if (!coordinates) warnings.push('sky-coordinates-unavailable');

    let date = '';
    if (!blank(data.date)) {
      const dateErrors = [];
      date = planDate(data.date, dateErrors);
      if (dateErrors.length) { date = ''; warnings.push('target-date-invalid'); }
    }
    if (!date && !blank(sky.date)) {
      const dateErrors = [];
      date = planDate(sky.date, dateErrors);
      if (dateErrors.length) { date = ''; warnings.push('sky-date-invalid'); }
    }
    if (!date) warnings.push('date-unavailable');

    const notes = mergeAlmanacNotes(existing?.notes, targetId, errors);
    if (errors.length) return { ok: false, errors };
    const existingIds = records.map(record => String(record?.id)).filter((recordId, recordIndex) => recordId !== id || recordIndex !== index);
    const built = existing
      ? buildTargetRecord({
        ...existing, date: date || existing.date || '', latitude: coordinates?.latitude ?? existing.latitude ?? null,
        longitude: coordinates?.longitude ?? existing.longitude ?? null, notes
      }, { id, existingIds })
      : buildTargetRecord({ id, name, type: rawType, date, latitude: coordinates?.latitude ?? null, longitude: coordinates?.longitude ?? null, notes, status: 'planned' }, { id, existingIds });
    if (!built.ok) return built;
    const next = existing ? records.map((record, recordIndex) => recordIndex === index ? built.record : record) : [built.record, ...records];
    return { ok: true, records: next, record: built.record, created: !existing, warnings: [...new Set(warnings)] };
  }

  function validationPair(errors) {
    const unique = [...new Map(errors.map(error => [error.code, error])).values()];
    const pair = code => ERROR_TEXT[code] || ERROR_TEXT['invalid-input'];
    return {
      zh: unique.map(error => pair(error.code)[0]).join('；'),
      en: unique.map(error => pair(error.code)[1]).join(' ')
    };
  }

  function warningPair(warnings) {
    const messages = {
      'sky-coordinates-unavailable': ['未找到有效的天空表单坐标；新计划未添加坐标，已有计划的坐标保持不变。', 'No valid sky-form coordinates were available; none were added to a new plan, and existing plan coordinates were kept.'],
      'target-date-invalid': ['天历目标日期无效，已忽略。', 'The almanac target date was invalid and was ignored.'],
      'sky-date-invalid': ['天空表单日期无效，已忽略。', 'The sky-form date was invalid and was ignored.'],
      'date-unavailable': ['没有有效计划日期；新计划未添加日期，已有计划的日期保持不变。', 'No valid plan date was available; none was added to a new plan, and an existing plan date was kept.']
    };
    const unique = [...new Set(warnings)];
    return {
      zh: unique.map(code => messages[code]?.[0] || '').filter(Boolean).join('；'),
      en: unique.map(code => messages[code]?.[1] || '').filter(Boolean).join(' ')
    };
  }

  function setFeedback(scope, pair, tone = 'success') {
    state.feedback[scope] = { ...pair, tone };
    renderFeedback(scope);
  }

  function notify(scope, pair, tone = 'success') {
    setFeedback(scope, pair, tone);
    lizz()?.toast?.(language() === 'en' ? pair.en : pair.zh);
  }

  function renderFeedback(scope) {
    const node = state.doc?.getElementById(scope === 'target' ? 'target-plan-feedback' : 'dark-site-feedback');
    if (!node) return;
    const feedback = state.feedback[scope];
    node.textContent = feedback ? (language() === 'en' ? feedback.en : feedback.zh) : '';
    node.dataset.tone = feedback?.tone || '';
  }

  function renderTargetStatus(record) {
    const known = TARGET_STATUSES.includes(record.status);
    const current = known ? esc(record.status) : '';
    const label = known ? STATUS_LABELS[record.status][language() === 'en' ? 1 : 0] : esc(record.status || text('common.statusUnknown'));
    const options = TARGET_STATUSES.map(status => `<option value="${status}" ${status === record.status ? 'selected' : ''}>${esc(STATUS_LABELS[status][language() === 'en' ? 1 : 0])}</option>`).join('');
    return `<small>${esc(label)}</small><label><span>${esc(text('target.status'))}</span><select data-target-status="${esc(record.id)}" aria-label="${esc(`${text('target.status')}: ${record.name}`)}">${known ? '' : `<option value="" selected>${label}</option>`}${options}</select></label>`;
  }

  function renderTargetCards() {
    const doc = state.doc;
    const list = doc?.getElementById('target-plan-list');
    if (!list) return;
    const records = readRecords('targets');
    const observations = readRecords('observations');
    doc.getElementById('target-plan-count').textContent = choose(`${records.length} 项`, `${records.length} plans`);
    list.innerHTML = records.length ? records.map(record => {
      const id = String(record.id);
      const type = TYPE_LABELS[record.type];
      const typeLabel = type ? type[language() === 'en' ? 1 : 0] : (record.type || text('common.typeUnknown'));
      const latitude = Number.isFinite(record.latitude) ? String(record.latitude) : text('common.notRecorded');
      const longitude = Number.isFinite(record.longitude) ? String(record.longitude) : text('common.notRecorded');
      const matches = matchingObservationCount(record.name, observations);
      const matchText = matches === 1
        ? choose(`名称匹配：${matches} 条观测；仅按完整名称去除首尾空格后匹配，不是正式关联。`, `Name match: ${matches} observation; exact trimmed target name only, not a formal link.`)
        : choose(`名称匹配：${matches} 条观测；仅按完整名称去除首尾空格后匹配，不是正式关联。`, `Name match: ${matches} observations; exact trimmed target name only, not a formal link.`);
      return `<article class="saved-item target-plan-card" data-target-record="${esc(id)}" tabindex="-1"><button class="delete-item" type="button" data-delete-target="${esc(id)}" aria-label="${esc(`${text('target.delete')}: ${record.name}`)}">×</button>${renderTargetStatus(record)}<small>${esc(typeLabel)}</small><h4>${esc(record.name)}</h4><p><strong>${esc(text('common.date'))}：</strong>${esc(record.date || text('common.notRecorded'))}</p><p><strong>${esc(text('common.coordinates'))}：</strong>${esc(text('common.latitude'))} ${esc(latitude)} · ${esc(text('common.longitude'))} ${esc(longitude)}</p><p><strong>${esc(text('common.notes'))}：</strong>${esc(record.notes || text('common.notRecorded'))}</p><p class="fine-print">${esc(matchText)}</p><div class="workflow-actions"><button class="text-button" type="button" data-use-target="${esc(id)}">${esc(text('target.use'))}</button><button class="text-button" type="button" data-prepare-target="${esc(id)}">${esc(text('target.prepare'))}</button></div></article>`;
    }).join('') : `<div class="empty-state">${esc(text('target.empty'))}</div>`;
  }

  function renderDarkCards() {
    const doc = state.doc;
    const list = doc?.getElementById('dark-site-list');
    if (!list) return;
    const records = readRecords('darkSites');
    doc.getElementById('dark-site-count').textContent = choose(`${records.length} 项`, `${records.length} sites`);
    list.innerHTML = records.length ? records.map(record => {
      const id = String(record.id);
      const bortle = Number.isInteger(record.bortle) && record.bortle >= 1 && record.bortle <= 9 ? String(record.bortle) : text('common.notRecorded');
      const magnitude = Number.isFinite(record.limitingMagnitude) ? String(record.limitingMagnitude) : text('common.notRecorded');
      return `<article class="saved-item dark-site-card"><button class="delete-item" type="button" data-delete-site="${esc(id)}" aria-label="${esc(`${text('dark.delete')}: ${record.name}`)}">×</button><small>${esc(text('dark.manual'))}</small><h4>${esc(record.name)}</h4><p><strong>${esc(text('dark.regionShort'))}：</strong>${esc(record.region || text('common.notRecorded'))}</p><p><strong>${esc(text('common.coordinates'))}：</strong>${esc(text('common.latitude'))} ${esc(record.latitude)} · ${esc(text('common.longitude'))} ${esc(record.longitude)}</p><p><strong>${esc(text('dark.bortleShort'))}：</strong>${esc(bortle)}</p><p><strong>${esc(text('dark.magnitudeShort'))}：</strong>${esc(magnitude)}</p><p><strong>${esc(text('dark.sourceShort'))}：</strong>${esc(record.source || text('common.notRecorded'))}</p><p><strong>${esc(text('common.notes'))}：</strong>${esc(record.notes || text('common.notRecorded'))}</p><p><strong>${esc(text('dark.cautionsShort'))}：</strong>${esc(record.cautions || text('common.notRecorded'))}</p><div class="workflow-actions"><button class="text-button" type="button" data-use-site="${esc(id)}">${esc(text('dark.use'))}</button></div></article>`;
    }).join('') : `<div class="empty-state">${esc(text('dark.empty'))}</div>`;
  }

  function targetTemplate() {
    return `<section class="personal-card" aria-labelledby="target-plan-title"><p class="mini-label" data-observing-text="target.eyebrow">${esc(text('target.eyebrow'))}</p><h3 id="target-plan-title" data-observing-text="target.title">${esc(text('target.title'))}</h3><p class="section-note" data-observing-text="target.intro">${esc(text('target.intro'))}</p><form id="target-plan-form" class="stack-form" novalidate><label><span data-observing-text="target.name">${esc(text('target.name'))}</span><input id="target-plan-name" name="target-plan-name" type="text" maxlength="160" required autocomplete="off" data-observing-placeholder="target.namePlaceholder" placeholder="${esc(text('target.namePlaceholder'))}"></label><label><span data-observing-text="target.type">${esc(text('target.type'))}</span><select id="target-plan-type" name="target-plan-type">${TARGET_TYPES.map(type => `<option value="${type}" ${type === 'other' ? 'selected' : ''}>${esc(TYPE_LABELS[type][language() === 'en' ? 1 : 0])}</option>`).join('')}</select></label><label><span data-observing-text="target.date">${esc(text('target.date'))}</span><input id="target-plan-date" name="target-plan-date" type="datetime-local" maxlength="40"></label><div class="form-row"><label><span data-observing-text="target.latitude">${esc(text('target.latitude'))}</span><input id="target-plan-latitude" name="target-plan-latitude" type="number" min="-90" max="90" step="any" inputmode="decimal"></label><label><span data-observing-text="target.longitude">${esc(text('target.longitude'))}</span><input id="target-plan-longitude" name="target-plan-longitude" type="number" min="-180" max="180" step="any" inputmode="decimal"></label></div><label><span data-observing-text="target.notes">${esc(text('target.notes'))}</span><textarea id="target-plan-notes" name="target-plan-notes" rows="3" maxlength="2000" data-observing-placeholder="target.notesPlaceholder" placeholder="${esc(text('target.notesPlaceholder'))}"></textarea></label><label><span data-observing-text="target.status">${esc(text('target.status'))}</span><select id="target-plan-status" name="target-plan-status">${TARGET_STATUSES.map(status => `<option value="${status}" ${status === 'planned' ? 'selected' : ''}>${esc(STATUS_LABELS[status][language() === 'en' ? 1 : 0])}</option>`).join('')}</select></label><button id="target-plan-submit" class="button button-primary" type="submit" data-observing-text="target.save">${esc(text('target.save'))}</button></form><p id="target-plan-feedback" class="workflow-status" role="status" aria-live="polite"></p><div class="personal-card-heading"><h4 data-observing-text="target.savedTitle">${esc(text('target.savedTitle'))}</h4><span id="target-plan-count">0</span></div><p class="fine-print" data-observing-text="target.matchHelp">${esc(text('target.matchHelp'))}</p><div id="target-plan-list" class="saved-items"></div></section>`;
  }

  function darkTemplate() {
    return `<section class="personal-card" aria-labelledby="dark-site-title"><p class="mini-label" data-observing-text="dark.eyebrow">${esc(text('dark.eyebrow'))}</p><h3 id="dark-site-title" data-observing-text="dark.title">${esc(text('dark.title'))}</h3><p class="section-note" data-observing-text="dark.intro">${esc(text('dark.intro'))}</p><div class="scope-note dark-site-disclaimer" role="note"><strong data-observing-text="dark.disclaimerTitle">${esc(text('dark.disclaimerTitle'))}</strong><p data-observing-text="dark.disclaimer">${esc(text('dark.disclaimer'))}</p></div><form id="dark-site-form" class="stack-form" novalidate><label><span data-observing-text="dark.name">${esc(text('dark.name'))}</span><input id="dark-site-name" name="dark-site-name" type="text" maxlength="160" required autocomplete="off" data-observing-placeholder="dark.namePlaceholder" placeholder="${esc(text('dark.namePlaceholder'))}"></label><label><span data-observing-text="dark.region">${esc(text('dark.region'))}</span><input id="dark-site-region" name="dark-site-region" type="text" maxlength="160" autocomplete="off"></label><div class="form-row"><label><span data-observing-text="dark.latitude">${esc(text('dark.latitude'))}</span><input id="dark-site-latitude" name="dark-site-latitude" type="number" min="-90" max="90" step="any" required inputmode="decimal"></label><label><span data-observing-text="dark.longitude">${esc(text('dark.longitude'))}</span><input id="dark-site-longitude" name="dark-site-longitude" type="number" min="-180" max="180" step="any" required inputmode="decimal"></label></div><label><span data-observing-text="dark.bortle">${esc(text('dark.bortle'))}</span><select id="dark-site-bortle" name="dark-site-bortle"><option value="">${esc(text('common.notRecorded'))}</option>${Array.from({ length: 9 }, (_, index) => `<option value="${index + 1}">${index + 1}</option>`).join('')}</select><small data-observing-text="dark.bortleHelp">${esc(text('dark.bortleHelp'))}</small></label><label><span data-observing-text="dark.magnitude">${esc(text('dark.magnitude'))}</span><input id="dark-site-limiting-magnitude" name="dark-site-limiting-magnitude" type="number" min="-2" max="30" step="any" inputmode="decimal"><small data-observing-text="dark.magnitudeHelp">${esc(text('dark.magnitudeHelp'))}</small></label><label><span data-observing-text="dark.source">${esc(text('dark.source'))}</span><input id="dark-site-source" name="dark-site-source" type="text" maxlength="500" autocomplete="off" data-observing-placeholder="dark.sourcePlaceholder" placeholder="${esc(text('dark.sourcePlaceholder'))}"></label><label><span data-observing-text="dark.notes">${esc(text('dark.notes'))}</span><textarea id="dark-site-notes" name="dark-site-notes" rows="3" maxlength="2000"></textarea></label><label><span data-observing-text="dark.cautions">${esc(text('dark.cautions'))}</span><textarea id="dark-site-cautions" name="dark-site-cautions" rows="3" maxlength="2000"></textarea></label><button id="dark-site-submit" class="button button-primary" type="submit" data-observing-text="dark.save">${esc(text('dark.save'))}</button></form><p id="dark-site-feedback" class="workflow-status" role="status" aria-live="polite"></p><div class="personal-card-heading"><h4 data-observing-text="dark.savedTitle">${esc(text('dark.savedTitle'))}</h4><span id="dark-site-count">0</span></div><div id="dark-site-list" class="saved-items"></div></section>`;
  }

  function ensureSkeletons(doc) {
    const target = doc.getElementById('target-plan-board');
    const dark = doc.getElementById('dark-site-library');
    if (target && !target.querySelector('#target-plan-form')) target.innerHTML = targetTemplate();
    if (dark && !dark.querySelector('#dark-site-form')) dark.innerHTML = darkTemplate();
    return Boolean(target || dark);
  }

  function translateBoard(board) {
    if (!board) return;
    board.querySelectorAll('[data-observing-text]').forEach(node => { node.textContent = text(node.dataset.observingText); });
    board.querySelectorAll('[data-observing-placeholder]').forEach(node => node.setAttribute('placeholder', text(node.dataset.observingPlaceholder)));
    board.querySelectorAll('[data-observing-aria]').forEach(node => node.setAttribute('aria-label', text(node.dataset.observingAria)));
    board.querySelectorAll('#target-plan-type option').forEach(node => { node.textContent = TYPE_LABELS[node.value][language() === 'en' ? 1 : 0]; });
    board.querySelectorAll('#target-plan-status option').forEach(node => { node.textContent = STATUS_LABELS[node.value][language() === 'en' ? 1 : 0]; });
  }

  function readRecords(key) {
    try {
      const value = lizz()?.readStore?.(key, []);
      return Array.isArray(value) ? value : [];
    } catch (_) { return []; }
  }

  function writeRecords(key, records) {
    try { return lizz()?.writeStore?.(key, records, true) === true; }
    catch (_) { return false; }
  }

  function recordLimit(key) { return lizz()?.writeStore && root.LIZZ_SCHEMA?.LIMITS?.[key] || 200; }
  function existingIds(records) { return records.map(record => String(record.id)); }
  function formValues(form) {
    const prefix = form.id === 'target-plan-form' ? 'target-plan-' : 'dark-site-';
    return Object.fromEntries([...new FormData(form).entries()].map(([key, value]) => {
      const field = key.startsWith(prefix) ? key.slice(prefix.length) : key;
      return [field === 'limiting-magnitude' ? 'limitingMagnitude' : field, value];
    }));
  }

  function markInvalid(errors, prefix) {
    const fields = [...new Set(errors.map(error => error.field).filter(Boolean))];
    fields.forEach(field => state.doc?.getElementById(`${prefix}-${field}`)?.setAttribute('aria-invalid', 'true'));
    const first = fields.map(field => state.doc?.getElementById(`${prefix}-${field}`)).find(Boolean);
    try { first?.focus({ preventScroll: false }); } catch (_) { first?.focus(); }
  }

  function saveTargetForm(form) {
    const records = readRecords('targets');
    if (records.length >= recordLimit('targets')) {
      notify('target', { zh: '目标计划已达到 200 条上限；请先导出并整理本机数据。', en: 'The 200-plan limit has been reached; export and review your local data first.' }, 'error');
      return;
    }
    const built = buildTargetRecord(formValues(form), { existingIds: existingIds(records) });
    if (!built.ok) { setFeedback('target', validationPair(built.errors), 'error'); markInvalid(built.errors, 'target-plan'); return; }
    if (!writeRecords('targets', [built.record, ...records])) {
      notify('target', { zh: '无法保存目标计划；浏览器存储不可用或数据未通过校验。', en: 'The target plan could not be saved; browser storage is unavailable or validation failed.' }, 'error');
      return;
    }
    form.reset();
    renderTargetCards();
    notify('target', { zh: '目标计划已保存在本机。', en: 'Target plan saved on this device.' });
  }

  function saveDarkForm(form) {
    const records = readRecords('darkSites');
    if (records.length >= recordLimit('darkSites')) {
      notify('dark', { zh: '地点卡片已达到 200 条上限；请先导出并整理本机数据。', en: 'The 200-site limit has been reached; export and review your local data first.' }, 'error');
      return;
    }
    const built = buildDarkSiteRecord(formValues(form), { existingIds: existingIds(records) });
    if (!built.ok) { setFeedback('dark', validationPair(built.errors), 'error'); markInvalid(built.errors, 'dark-site'); return; }
    if (!writeRecords('darkSites', [built.record, ...records])) {
      notify('dark', { zh: '无法保存地点卡片；浏览器存储不可用或数据未通过校验。', en: 'The site card could not be saved; browser storage is unavailable or validation failed.' }, 'error');
      return;
    }
    form.reset();
    renderDarkCards();
    notify('dark', { zh: '地点卡片已保存在本机；估计值未被视为测量结果。', en: 'Site card saved on this device; estimates were not treated as measurements.' });
  }

  function findRecord(key, id) {
    return readRecords(key).find(record => String(record.id) === String(id)) || null;
  }

  function changeTargetStatus(id, status) {
    if (!TARGET_STATUSES.includes(status)) {
      const errors = [{ field: 'status', code: 'status-invalid' }];
      setFeedback('target', validationPair(errors), 'error');
      return;
    }
    const records = readRecords('targets');
    const index = records.findIndex(record => String(record.id) === String(id));
    if (index < 0) { notify('target', { zh: '找不到这条目标计划，可能已被删除。', en: 'This target plan could not be found; it may have been deleted.' }, 'error'); return; }
    const next = records.slice();
    next[index] = { ...next[index], status };
    if (!writeRecords('targets', next)) { notify('target', { zh: '状态未能保存；原状态保持不变。', en: 'Status could not be saved; the previous status is unchanged.' }, 'error'); return; }
    renderTargetCards();
    notify('target', { zh: '目标计划状态已更新。', en: 'Target plan status updated.' });
  }

  function deleteTarget(id) {
    const records = readRecords('targets');
    const next = records.filter(record => String(record.id) !== String(id));
    if (next.length === records.length) { notify('target', { zh: '找不到这条目标计划，可能已被删除。', en: 'This target plan could not be found; it may have been deleted.' }, 'error'); return; }
    if (!writeRecords('targets', next)) { notify('target', { zh: '目标计划未能删除；原数据保持不变。', en: 'The target plan could not be deleted; the original data is unchanged.' }, 'error'); return; }
    renderTargetCards();
    notify('target', { zh: '目标计划已从本机删除。', en: 'Target plan deleted from this device.' });
  }

  function deleteSite(id) {
    const records = readRecords('darkSites');
    const next = records.filter(record => String(record.id) !== String(id));
    if (next.length === records.length) { notify('dark', { zh: '找不到这条地点卡片，可能已被删除。', en: 'This site card could not be found; it may have been deleted.' }, 'error'); return; }
    if (!writeRecords('darkSites', next)) { notify('dark', { zh: '地点卡片未能删除；原数据保持不变。', en: 'The site card could not be deleted; the original data is unchanged.' }, 'error'); return; }
    renderDarkCards();
    notify('dark', { zh: '地点卡片已从本机删除。', en: 'Site card deleted from this device.' });
  }

  function dispatchInput(node) {
    if (!node) return;
    ['input', 'change'].forEach(type => {
      let event;
      try { event = new state.doc.defaultView.Event(type, { bubbles: true }); }
      catch (_) { event = state.doc.createEvent('Event'); event.initEvent(type, true, false); }
      node.dispatchEvent(event);
    });
  }

  function setField(id, value) {
    const node = state.doc?.getElementById(id);
    if (!node) return false;
    node.value = String(value);
    dispatchInput(node);
    return true;
  }

  function scrollTo(node, block = 'start') {
    if (!node?.scrollIntoView) return;
    let behavior = 'auto';
    try { if (!state.doc.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches) behavior = 'smooth'; } catch (_) { /* 无 matchMedia 时立即滚动 */ }
    node.scrollIntoView({ behavior, block });
  }

  function skyDateTime(value) {
    if (!isValidPlanDate(value)) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?$/.test(value)) return value;
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    const zone = state.doc?.getElementById('sky-timezone')?.value || 'local';
    let shift = -date.getTimezoneOffset();
    if (zone !== 'local') {
      const sign = zone.startsWith('-') ? -1 : 1;
      shift = sign * (Number(zone.slice(1, 3)) * 60 + Number(zone.slice(4, 6)));
    }
    const shifted = new Date(date.getTime() + shift * 60000);
    const pad = number => String(number).padStart(2, '0');
    return `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}T${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}`;
  }

  function validRecordCoordinates(record) {
    return Number.isFinite(record?.latitude) && Number.isFinite(record?.longitude)
      && record.latitude >= -90 && record.latitude <= 90 && record.longitude >= -180 && record.longitude <= 180;
  }

  function useSkyCoordinates(record, scope, includeTime) {
    if (!validRecordCoordinates(record)) {
      notify(scope, { zh: '没有完整有效的坐标，未更改天空表单。', en: 'No complete valid coordinates were recorded; the sky form was not changed.' }, 'error');
      return;
    }
    const doc = state.doc;
    if (!doc?.getElementById('sky-latitude') || !doc?.getElementById('sky-longitude')) {
      notify(scope, { zh: '天空表单不可用，无法复制坐标。', en: 'The sky form is unavailable, so coordinates could not be copied.' }, 'error');
      return;
    }
    setField('sky-latitude', record.latitude);
    setField('sky-longitude', record.longitude);
    let timeCopied = false;
    if (includeTime) {
      const value = skyDateTime(record.date);
      if (value && doc.getElementById('sky-time')) { setField('sky-time', value); timeCopied = true; }
    }
    scrollTo(doc.getElementById('tonight'));
    if (!includeTime) {
      notify(scope, { zh: '坐标已复制到天空表单；请提交表单以更新星图。', en: 'Coordinates copied to the sky form; submit it to update the map.' });
    } else if (timeCopied) {
      notify(scope, { zh: '坐标和计划时间已复制到天空表单；请提交表单以更新星图。', en: 'Coordinates and plan time copied to the sky form; submit it to update the map.' });
    } else {
      notify(scope, { zh: '坐标已复制；没有完整有效的计划时间，天空时间保持不变。请提交表单以更新星图。', en: 'Coordinates copied; no complete valid plan time was recorded, so sky time is unchanged. Submit the form to update the map.' });
    }
  }

  function prepareObservation(record) {
    const doc = state.doc;
    const target = doc?.getElementById('observation-target');
    if (!target) { notify('target', { zh: '观测手账不可用，无法准备记录。', en: 'The observation journal is unavailable, so a record could not be prepared.' }, 'error'); return; }
    setField('observation-target', record.name);
    let complete = true;
    if (doc.getElementById('observation-date')) {
      if (isValidPlanDate(record.date)) setField('observation-date', record.date.slice(0, 10));
      else complete = false;
    }
    if (doc.getElementById('observation-location')) {
      if (validRecordCoordinates(record)) setField('observation-location', choose(`手动坐标：${record.latitude}, ${record.longitude}`, `Manual coordinates: ${record.latitude}, ${record.longitude}`));
      else complete = false;
    }
    if (doc.getElementById('observation-target-id')) setField('observation-target-id', record.id);
    if (validRecordCoordinates(record)) {
      setField('observation-latitude', record.latitude);
      setField('observation-longitude', record.longitude);
    }
    try { target.focus({ preventScroll: true }); } catch (_) { target.focus(); }
    scrollTo(target, 'center');
    notify('target', complete
      ? { zh: '已填入观测手账；请核对后自行保存，尚未创建观测记录。', en: 'The observation journal is prepared; review and save it yourself. No observation has been created yet.' }
      : { zh: '已用手头有效的计划数据填入手账；缺失的日期或地点保持不变。请核对后自行保存。', en: 'Available plan data was copied; missing date or location was left unchanged. Review and save the journal entry yourself.' });
  }

  function skyValues() {
    return {
      latitude: state.doc?.getElementById('sky-latitude')?.value ?? '',
      longitude: state.doc?.getElementById('sky-longitude')?.value ?? '',
      date: state.doc?.getElementById('sky-time')?.value ?? ''
    };
  }

  function saveAlmanacTarget(button) {
    const records = readRecords('targets');
    const result = upsertAlmanacTarget(records, {
      id: button.dataset.targetId, name: button.dataset.targetName, type: button.dataset.targetType, date: button.dataset.targetDate
    }, skyValues(), { limit: recordLimit('targets') });
    if (!result.ok) { setFeedback('target', validationPair(result.errors), 'error'); lizz()?.toast?.(language() === 'en' ? validationPair(result.errors).en : validationPair(result.errors).zh); return; }
    if (!writeRecords('targets', result.records)) {
      notify('target', { zh: '无法从天历保存目标；浏览器存储不可用或数据未通过校验。', en: 'The target could not be saved from the almanac; browser storage is unavailable or validation failed.' }, 'error');
      return;
    }
    renderTargetCards();
    const warning = warningPair(result.warnings);
    const base = result.created
      ? { zh: '计划目标已保存在本机。', en: 'Planned target saved on this device.' }
      : { zh: '已有计划已更新日期、坐标和来源笔记；原状态与用户笔记保持不变。', en: 'The existing plan date, coordinates, and source note were updated; its status and user notes were kept.' };
    const pair = warning.zh || warning.en ? { zh: `${base.zh}${warning.zh ? ` ${warning.zh}` : ''}`, en: `${base.en}${warning.en ? ` ${warning.en}` : ''}` } : base;
    notify('target', pair, warning.zh || warning.en ? 'warning' : 'success');
  }

  function closestElement(target, selector) { return target?.closest?.(selector) || null; }

  function handleClick(event) {
    const saveButton = closestElement(event.target, '[data-save-target]');
    if (saveButton) { event.preventDefault(); saveAlmanacTarget(saveButton); return; }
    const button = closestElement(event.target, '[data-delete-target], [data-use-target], [data-prepare-target], [data-delete-site], [data-use-site]');
    if (!button) return;
    if (button.dataset.deleteTarget !== undefined) deleteTarget(button.dataset.deleteTarget);
    else if (button.dataset.useTarget !== undefined) useSkyCoordinates(findRecord('targets', button.dataset.useTarget), 'target', true);
    else if (button.dataset.prepareTarget !== undefined) {
      const record = findRecord('targets', button.dataset.prepareTarget);
      if (record) prepareObservation(record);
      else notify('target', { zh: '找不到这条目标计划，可能已被删除。', en: 'This target plan could not be found; it may have been deleted.' }, 'error');
    } else if (button.dataset.deleteSite !== undefined) deleteSite(button.dataset.deleteSite);
    else if (button.dataset.useSite !== undefined) useSkyCoordinates(findRecord('darkSites', button.dataset.useSite), 'dark', false);
  }

  function handleChange(event) {
    if (event.target?.matches?.('[data-target-status]')) changeTargetStatus(event.target.dataset.targetStatus, event.target.value);
  }

  function handleSubmit(event) {
    if (event.target?.id === 'target-plan-form') { event.preventDefault(); saveTargetForm(event.target); }
    else if (event.target?.id === 'dark-site-form') { event.preventDefault(); saveDarkForm(event.target); }
  }

  function handleInput(event) {
    if (!event.target?.closest?.('#target-plan-form, #dark-site-form')) return;
    if (event.target?.getAttribute?.('aria-invalid') === 'true') event.target.removeAttribute('aria-invalid');
  }

  function attachListeners(doc) {
    if (state.listenerDoc === doc) return;
    doc.addEventListener('click', handleClick);
    doc.addEventListener('change', handleChange);
    doc.addEventListener('submit', handleSubmit);
    doc.addEventListener('input', handleInput);
    doc.addEventListener('lizz:language', () => refresh());
    const view = doc.defaultView || root;
    view.addEventListener?.('storage', event => { if (event.key === 'lizzstar-state-v4' || event.key === null) refresh(); });
    state.listenerDoc = doc;
  }

  function init() {
    const doc = documentOrNull();
    if (!doc) return false;
    state.doc = doc;
    attachListeners(doc);
    if (!ensureSkeletons(doc)) return false;
    refresh();
    return true;
  }

  function refresh() {
    const doc = documentOrNull();
    if (!doc) return false;
    if (state.doc !== doc) return init();
    if (!ensureSkeletons(doc)) return false;
    translateBoard(doc.getElementById('target-plan-board'));
    translateBoard(doc.getElementById('dark-site-library'));
    renderTargetCards();
    renderDarkCards();
    renderFeedback('target');
    renderFeedback('dark');
    return true;
  }

  const api = { init, refresh, buildTargetRecord, buildDarkSiteRecord, matchingObservationCount, upsertAlmanacTarget };
  root.LIZZ_OBSERVING_KIT = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
