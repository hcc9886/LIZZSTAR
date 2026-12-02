/* 三个实测课程的读数校验、导出与观测证据保存。所有数据仅留在本机。 */
(function (root) {
  'use strict';

  const RULES = Object.freeze({
    'venus-altitude': Object.freeze({ minimum: 3, maximum: 20, defaultRows: 4, distinctDates: false }),
    'polaris-latitude': Object.freeze({ minimum: 2, maximum: 20, defaultRows: 3, distinctDates: false }),
    'lunar-terminator': Object.freeze({ minimum: 3, maximum: 20, defaultRows: 4, distinctDates: true })
  });
  const FIELD_ORDER = Object.freeze(['date', 'time', 'altitude', 'cloud', 'latitude', 'phaseEstimate', 'terminator', 'notes']);
  const CLOUDS = Object.freeze(['clear', 'thin-cloud', 'overcast']);
  const ABILITIES = Object.freeze({
    'venus-altitude': Object.freeze(['celestial-location', 'measurement-analysis', 'observation-recording']),
    'polaris-latitude': Object.freeze(['celestial-location', 'measurement-analysis', 'evidence-reasoning', 'observation-recording']),
    'lunar-terminator': Object.freeze(['observation-recording', 'evidence-reasoning', 'physical-explanation'])
  });
  const state = { courseId: 'venus-altitude', drafts: Object.create(null), result: null, savedId: '', bound: null, handlers: null };

  const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  const blank = value => value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
  const language = () => root.LIZZ?.language === 'en' ? 'en' : 'zh';
  const choose = (zh, en) => language() === 'en' ? en : zh;
  const escapeHTML = (value = '') => String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const pick = (item, key) => language() === 'en' ? item?.[`${key}En`] || item?.[key] || '' : item?.[key] || '';

  function courses() {
    const list = root.LIZZSTAR_CONTENT?.fieldCourses || root.LIZZSTAR_DATA?.fieldCourses;
    return Array.isArray(list) ? list.filter(item => RULES[item?.id]) : [];
  }

  function courseById(id) {
    return courses().find(item => item.id === id) || null;
  }

  function courseAbilities(id) {
    return [...(ABILITIES[id] || [])];
  }

  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const instant = new Date(`${value}T00:00:00Z`);
    return Number.isFinite(instant.getTime()) && instant.toISOString().slice(0, 10) === value;
  }

  function validTime(value) {
    return typeof value === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
  }

  function numeric(value, min, max) {
    if ((typeof value !== 'number' && typeof value !== 'string') || (typeof value === 'string' && value.trim() === '')) return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= min && number <= max ? number : null;
  }

  function cleanRow(courseId, input, rowIndex) {
    const errors = [];
    const row = {};
    if (!isObject(input)) return { row, errors: [{ row: rowIndex, field: '', code: 'invalid-row' }] };
    FIELD_ORDER.forEach(field => {
      const value = input[field];
      if (blank(value)) return;
      if (field === 'date') {
        const date = typeof value === 'string' ? value.trim() : '';
        if (!validDate(date)) errors.push({ row: rowIndex, field, code: 'date-invalid' });
        else row.date = date;
      } else if (field === 'time') {
        const time = typeof value === 'string' ? value.trim() : '';
        if (!validTime(time)) errors.push({ row: rowIndex, field, code: 'time-invalid' });
        else row.time = time;
      } else if (field === 'altitude') {
        const altitude = numeric(value, -10, 90);
        if (altitude === null) errors.push({ row: rowIndex, field, code: 'altitude-invalid' });
        else row.altitude = altitude;
      } else if (field === 'latitude') {
        const latitude = numeric(value, 0, 90);
        if (latitude === null) errors.push({ row: rowIndex, field, code: 'latitude-invalid' });
        else row.latitude = latitude;
      } else if (field === 'phaseEstimate') {
        const phase = numeric(value, 0, 30);
        if (phase === null) errors.push({ row: rowIndex, field, code: 'phase-invalid' });
        else row.phaseEstimate = phase;
      } else if (field === 'cloud') {
        const cloud = typeof value === 'string' ? value.trim().toLowerCase() : '';
        if (!CLOUDS.includes(cloud)) errors.push({ row: rowIndex, field, code: 'cloud-invalid' });
        else row.cloud = cloud;
      } else {
        const max = field === 'notes' ? 1000 : 1000;
        if (typeof value !== 'string') errors.push({ row: rowIndex, field, code: 'text-invalid' });
        else {
          const text = value.trim();
          if (text.length > max) errors.push({ row: rowIndex, field, code: 'text-too-long' });
          else if (text) row[field] = text;
        }
      }
    });
    return { row, errors };
  }

  function requiredErrors(courseId, row, rowIndex) {
    const errors = [];
    const required = ['date', 'time'];
    if (courseId === 'venus-altitude') required.push('altitude', 'cloud');
    if (courseId === 'polaris-latitude') required.push('latitude', 'altitude');
    if (courseId === 'lunar-terminator') required.push('terminator');
    required.forEach(field => { if (blank(row[field])) errors.push({ row: rowIndex, field, code: 'required' }); });
    return errors;
  }

  function summarize(courseId, readings) {
    const rows = Array.isArray(readings) ? readings : [];
    if (courseId === 'venus-altitude') {
      const altitudes = rows.map(row => row.altitude).filter(Number.isFinite);
      const ordered = rows.filter(row => validDate(row.date) && validTime(row.time)).slice().sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
      const first = ordered[0];
      const last = ordered[ordered.length - 1];
      const elapsedMinutes = first && last ? (Date.parse(`${last.date}T${last.time}:00Z`) - Date.parse(`${first.date}T${first.time}:00Z`)) / 60000 : 0;
      return {
        count: rows.length,
        minAltitude: altitudes.length ? Math.min(...altitudes) : null,
        maxAltitude: altitudes.length ? Math.max(...altitudes) : null,
        firstAltitude: first?.altitude ?? null,
        lastAltitude: last?.altitude ?? null,
        change: first && last ? last.altitude - first.altitude : null,
        elapsedMinutes: elapsedMinutes > 0 ? elapsedMinutes : null,
        degreesPerHour: first && last && elapsedMinutes > 0 ? (last.altitude - first.altitude) / elapsedMinutes * 60 : null
      };
    }
    if (courseId === 'polaris-latitude') {
      const deviations = rows.filter(row => Number.isFinite(row.altitude) && Number.isFinite(row.latitude)).map(row => row.altitude - row.latitude);
      const mean = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
      return {
        count: rows.length,
        meanLatitude: mean(rows.map(row => row.latitude).filter(Number.isFinite)),
        meanAltitude: mean(rows.map(row => row.altitude).filter(Number.isFinite)),
        meanDeviation: mean(deviations),
        meanAbsoluteDeviation: mean(deviations.map(Math.abs)),
        maxAbsoluteDeviation: deviations.length ? Math.max(...deviations.map(Math.abs)) : null,
        minDeviation: deviations.length ? Math.min(...deviations) : null,
        maxDeviation: deviations.length ? Math.max(...deviations) : null
      };
    }
    const dates = [...new Set(rows.map(row => row.date).filter(validDate))].sort();
    const phases = rows.map(row => row.phaseEstimate).filter(Number.isFinite);
    return {
      count: rows.length,
      distinctDates: dates.length,
      dates,
      phaseMin: phases.length ? Math.min(...phases) : null,
      phaseMax: phases.length ? Math.max(...phases) : null
    };
  }

  function validateReadings(courseId, input) {
    const rule = RULES[courseId];
    if (!rule) return { ok: false, courseId, readings: [], errors: [{ row: 0, field: '', code: 'course-unknown' }], summary: null };
    if (!Array.isArray(input)) return { ok: false, courseId, readings: [], errors: [{ row: 0, field: '', code: 'readings-invalid' }], summary: null };
    const errors = [];
    const readings = [];
    if (input.length > rule.maximum) errors.push({ row: 0, field: '', code: 'too-many-rows' });
    input.slice(0, rule.maximum).forEach((raw, index) => {
      if (isObject(raw) && FIELD_ORDER.every(field => blank(raw[field]))) return;
      const cleaned = cleanRow(courseId, raw, index + 1);
      errors.push(...cleaned.errors, ...requiredErrors(courseId, cleaned.row, index + 1));
      if (!cleaned.errors.length && requiredErrors(courseId, cleaned.row, index + 1).length === 0) readings.push(cleaned.row);
    });
    if (readings.length < rule.minimum) errors.push({ row: 0, field: '', code: 'minimum-readings' });
    if (rule.distinctDates && new Set(readings.map(row => row.date)).size < rule.minimum) errors.push({ row: 0, field: 'date', code: 'distinct-dates' });
    const summary = summarize(courseId, readings);
    if (courseId === 'venus-altitude' && readings.some(row => row.altitude <= 0)) summary.warning = 'below-horizon';
    if (courseId === 'polaris-latitude' && readings.some(row => row.latitude < 10)) summary.warning = 'low-latitude';
    return { ok: errors.length === 0, courseId, readings, errors, summary };
  }

  function formatNumber(value, digits = 2) {
    if (!Number.isFinite(value)) return '—';
    try { return new Intl.NumberFormat(language() === 'en' ? 'en-US' : 'zh-CN', { maximumFractionDigits: digits }).format(value); }
    catch (_) { return String(Number(value.toFixed(digits))); }
  }

  function summaryRows(courseId, summary, lang = language()) {
    if (!summary) return [];
    const en = lang === 'en';
    if (courseId === 'venus-altitude') return [
      [en ? 'Valid readings' : '有效读数', String(summary.count)],
      [en ? 'Altitude range' : '高度范围', `${formatNumber(summary.minAltitude)}° – ${formatNumber(summary.maxAltitude)}°`],
      [en ? 'First → last altitude' : '首末高度', `${formatNumber(summary.firstAltitude)}° → ${formatNumber(summary.lastAltitude)}°`],
      [en ? 'Change' : '高度变化', `${formatNumber(summary.change)}°`],
      [en ? 'Mean rate' : '平均变化率', Number.isFinite(summary.degreesPerHour) ? `${formatNumber(summary.degreesPerHour)}°/h` : '—']
    ];
    if (courseId === 'polaris-latitude') return [
      [en ? 'Valid readings' : '有效读数', String(summary.count)],
      [en ? 'Mean latitude' : '平均纬度', `${formatNumber(summary.meanLatitude)}°`],
      [en ? 'Mean altitude' : '平均高度', `${formatNumber(summary.meanAltitude)}°`],
      [en ? 'Mean deviation (alt − lat)' : '平均偏差（高度 − 纬度）', `${formatNumber(summary.meanDeviation)}°`],
      [en ? 'Mean absolute deviation' : '平均绝对偏差', `${formatNumber(summary.meanAbsoluteDeviation)}°`],
      [en ? 'Maximum absolute deviation' : '最大绝对偏差', `${formatNumber(summary.maxAbsoluteDeviation)}°`]
    ];
    return [
      [en ? 'Valid readings' : '有效读数', String(summary.count)],
      [en ? 'Distinct dates' : '不同日期数', String(summary.distinctDates)],
      [en ? 'Dates' : '日期', summary.dates.join(', ') || '—'],
      [en ? 'Estimated phase-age range' : '估计月龄范围', Number.isFinite(summary.phaseMin) ? `${formatNumber(summary.phaseMin)} – ${formatNumber(summary.phaseMax)} d` : '—']
    ];
  }

  function fieldLabel(course, key, lang = language()) {
    const field = course?.fields?.find(item => item.key === key);
    return field ? (lang === 'en' ? field.labelEn || field.label : field.label) : key;
  }

  function csvCell(value) {
    if (value === null || value === undefined) return '';
    if (typeof value === 'number') return Number.isFinite(value) ? String(value) : '';
    let text = String(value);
    if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  function toCSV(course, validation, context = {}, lang = language()) {
    if (!validation?.ok || !course) throw new Error('CSV export requires a valid course result.');
    const keys = course.fields.map(field => field.key);
    const headers = ['course_id', 'course_name', 'location', 'session_notes', ...keys];
    const lines = [headers.map(csvCell).join(',')];
    validation.readings.forEach(row => {
      lines.push([course.id, lang === 'en' ? course.nameEn : course.name, context.location || '', context.notes || '', ...keys.map(key => row[key])].map(csvCell).join(','));
    });
    return `\uFEFF${lines.join('\r\n')}\r\n`;
  }

  function toText(course, validation, context = {}, lang = language()) {
    if (!validation?.ok || !course) throw new Error('Text export requires a valid course result.');
    const en = lang === 'en';
    const lines = [
      `LIZZSTAR · ${en ? course.nameEn : course.name}`,
      `${en ? 'Course ID' : '课程 ID'}: ${course.id}`,
      `${en ? 'Scope' : '精度边界'}: ${en ? 'Local approximate field record; not a precision ephemeris or navigation product.' : '本地近似实测记录，非精密星历或导航用途。'}`,
      `${en ? 'Duration' : '时长'}: ${en ? course.durationEn : course.duration}`,
      `${en ? 'Equipment' : '器材'}: ${en ? course.equipmentEn : course.equipment}`,
      `${en ? 'Location' : '地点'}: ${context.location || (en ? 'Not recorded' : '未记录')}`,
      `${en ? 'Session notes' : '本次备注'}: ${context.notes || (en ? 'None' : '无')}`,
      '',
      `${en ? 'Summary' : '汇总'}:`,
      ...summaryRows(course.id, validation.summary, lang).map(([label, value]) => `- ${label}: ${value}`),
      '',
      `${en ? 'Validation criteria' : '验收标准'}: ${en ? course.validationEn : course.validation}`,
      `${en ? 'Error discussion' : '误差讨论'}: ${en ? course.discussionEn : course.discussion}`,
      '',
      `${en ? 'Readings' : '原始读数'}:`
    ];
    validation.readings.forEach((row, index) => {
      lines.push(`${index + 1}. ${course.fields.map(field => `${fieldLabel(course, field.key, lang)}=${row[field.key] ?? ''}`).join(' | ')}`);
    });
    return `${lines.join('\n')}\n`;
  }

  function buildObservation(course, validation, context = {}, id = '') {
    if (!validation?.ok || !course) throw new Error('A valid course result is required.');
    const dates = validation.readings.map(row => row.date).sort();
    const en = language() === 'en';
    const summary = summaryRows(course.id, validation.summary).map(([label, value]) => `${label}: ${value}`).join('; ');
    return {
      id,
      date: dates[0],
      location: String(context.location || '').trim(),
      target: String(en ? course.nameEn : course.name).slice(0, 120),
      seeing: String(context.seeing || '').slice(0, 120),
      notes: String(context.notes || '').slice(0, 5000),
      evidence: `${en ? 'Field course' : '实测课程'} ${course.id} · ${summary}`.slice(0, 2000),
      latitude: course.id === 'polaris-latitude' ? validation.readings[0].latitude : undefined,
      longitude: undefined,
      bortle: undefined,
      limitingMagnitude: undefined,
      durationMinutes: 0,
      equipment: String(en ? course.equipmentEn : course.equipment).slice(0, 500),
      targetId: String(context.targetId || '').trim().slice(0, 80),
      abilityIds: [...new Set((context.abilityIds || []).map(String).filter(Boolean))].slice(0, 50),
      courseId: course.id,
      readings: validation.readings.map(row => ({ ...row }))
    };
  }

  function linkEvidence(records, abilityIds, evidenceId, timestamp = new Date().toISOString()) {
    const source = Array.isArray(records) ? records : [];
    const ids = [...new Set((Array.isArray(abilityIds) ? abilityIds : []).map(String).filter(Boolean))];
    let changed = false;
    const updated = source.map(record => {
      if (!ids.includes(String(record.id)) || (record.evidenceIds || []).includes(evidenceId)) return record;
      changed = true;
      return { ...record, evidenceIds: [...(record.evidenceIds || []), evidenceId].slice(-50), updatedAt: timestamp };
    });
    ids.forEach(id => {
      if (updated.some(record => String(record.id) === id)) return;
      changed = true;
      updated.push({ id, level: 0, evidenceIds: [evidenceId], updatedAt: timestamp });
    });
    return { records: updated, changed };
  }

  function errorText(error, lang = language()) {
    const en = lang === 'en';
    const messages = {
      'course-unknown': ['未知实测课程。', 'Unknown field course.'],
      'readings-invalid': ['读数必须是数组。', 'Readings must be an array.'],
      'invalid-row': ['读数行格式无效。', 'The reading row is invalid.'],
      'date-invalid': ['日期无效，请使用年-月-日。', 'Enter a valid YYYY-MM-DD date.'],
      'time-invalid': ['时间无效，请使用 24 小时制 HH:mm。', 'Enter a valid 24-hour HH:mm time.'],
      'altitude-invalid': ['高度角须在 −10° 至 90° 之间。', 'Altitude must be between −10° and 90°.'],
      'latitude-invalid': ['纬度须在 0° 至 90° 之间；本课程只适用于北半球粗估。', 'Latitude must be between 0° and 90°; this course is a rough northern-hemisphere exercise.'],
      'phase-invalid': ['估计月龄须在 0 至 30 天之间。', 'Estimated phase age must be between 0 and 30 days.'],
      'cloud-invalid': ['请选择晴、薄云或阴。', 'Choose clear, thin cloud or overcast.'],
      'text-invalid': ['文字字段格式无效。', 'The text field is invalid.'],
      'text-too-long': ['文字不能超过 1000 个字符。', 'Text cannot exceed 1,000 characters.'],
      required: ['此项为必填。', 'This field is required.'],
      'minimum-readings': ['有效读数数量不足。', 'Not enough valid readings.'],
      'distinct-dates': ['月面课程至少需要三个不同日期。', 'The lunar course needs at least three different dates.'],
      'too-many-rows': ['读数行数超过 20 行上限。', 'The 20-row limit was exceeded.']
    };
    const pair = messages[error?.code] || messages['invalid-row'];
    return en ? pair[1] : pair[0];
  }

  function errorMessage(error) {
    const field = error?.field ? ` · ${fieldLabel(courseById(state.courseId), error.field)}` : '';
    return `${error?.row ? `${choose('第', 'Row ')}${error.row}${choose(' 行', '')}` : ''}${field}：${errorText(error)}`;
  }

  function createDraft(course) {
    const rule = RULES[course.id];
    return {
      rows: Array.from({ length: rule.defaultRows }, () => ({})),
      location: '', seeing: '', notes: '', targetId: '', abilityIds: courseAbilities(course.id)
    };
  }

  function draftFor(course) {
    if (!state.drafts[course.id]) state.drafts[course.id] = createDraft(course);
    return state.drafts[course.id];
  }

  function captureDraft() {
    const course = courseById(state.courseId);
    const form = root.document?.getElementById('field-course-form');
    if (!course || !form) return;
    const draft = draftFor(course);
    draft.rows = [...form.querySelectorAll('.field-reading-row')].map(node => {
      const row = {};
      node.querySelectorAll('[data-reading-field]').forEach(control => { row[control.dataset.readingField] = control.value; });
      return row;
    });
    form.querySelectorAll('[data-course-context]').forEach(control => { draft[control.dataset.courseContext] = control.value; });
    draft.abilityIds = [...form.querySelectorAll('[data-course-ability]:checked')].map(control => control.value);
  }

  function renderField(course, field, row, rowIndex) {
    const id = `field-course-${course.id}-${rowIndex}-${field.key}`;
    const label = fieldLabel(course, field.key);
    const description = pick(field, 'description');
    const common = `id="${escapeHTML(id)}" data-reading-row="${rowIndex}" data-reading-field="${escapeHTML(field.key)}" aria-describedby="${escapeHTML(id)}-help"`;
    let control;
    if (field.key === 'date') control = `<input ${common} type="date" value="${escapeHTML(row.date || '')}" required>`;
    else if (field.key === 'time') control = `<input ${common} type="time" value="${escapeHTML(row.time || '')}" required>`;
    else if (field.key === 'cloud') control = `<select ${common} required><option value="">${escapeHTML(choose('请选择', 'Choose'))}</option>${[['clear', '晴', 'Clear'], ['thin-cloud', '薄云', 'Thin cloud'], ['overcast', '阴', 'Overcast']].map(([value, zh, en]) => `<option value="${value}"${row.cloud === value ? ' selected' : ''}>${escapeHTML(choose(zh, en))}</option>`).join('')}</select>`;
    else if (field.key === 'altitude' || field.key === 'latitude' || field.key === 'phaseEstimate') {
      const min = field.key === 'altitude' ? -10 : field.key === 'phaseEstimate' ? 0 : 0;
      const max = field.key === 'phaseEstimate' ? 30 : 90;
      control = `<input ${common} type="number" min="${min}" max="${max}" step="any" inputmode="decimal" value="${escapeHTML(row[field.key] ?? '')}" required>`;
    } else {
      const rows = field.key === 'notes' ? 2 : 3;
      control = `<textarea ${common} rows="${rows}" maxlength="1000">${escapeHTML(row[field.key] || '')}</textarea>`;
    }
    return `<label for="${escapeHTML(id)}">${escapeHTML(label)}${control}<small id="${escapeHTML(id)}-help">${escapeHTML(description)}${field.unit ? ` (${escapeHTML(language() === 'en' && field.unitEn ? field.unitEn : field.unit)})` : ''}</small></label>`;
  }

  function renderAbilities(course, draft) {
    const skills = root.LIZZSTAR_CONTENT?.learningMap?.passportSkills || root.LIZZSTAR_DATA?.learningMap?.passportSkills || [];
    return skills.length ? `<fieldset class="observation-abilities field-course-abilities"><legend>${escapeHTML(choose('这份记录可支持哪些护照能力？', 'Which passport abilities can this record support?'))}</legend><div>${skills.map(skill => `<label><input type="checkbox" value="${escapeHTML(skill.id)}" data-course-ability ${draft.abilityIds.includes(skill.id) ? 'checked' : ''}><span>${escapeHTML(pick(skill, 'name'))}</span></label>`).join('')}</div><p class="fine-print">${escapeHTML(choose('只关联证据，不自动改变自评等级；未自评项保持 0 级。', 'Links evidence only; self-assessed levels never change automatically. Unassessed abilities remain level 0.'))}</p></fieldset>` : '';
  }

  function renderMarkup() {
    const list = courses();
    if (!list.length) return `<div class="empty-state">${escapeHTML(choose('实测课程数据未能载入，请检查离线资源。', 'Field-course data could not be loaded. Check the offline assets.'))}</div>`;
    if (!courseById(state.courseId)) state.courseId = list[0].id;
    const course = courseById(state.courseId);
    const draft = draftFor(course);
    const en = language() === 'en';
    return `<section class="field-courses" aria-labelledby="field-courses-title">
      <p class="scope-note field-course-scope"><strong>${escapeHTML(choose('实测与精度边界', 'Field work and precision limits'))}</strong> ${escapeHTML(choose('三个课程均使用手工读数；不自动定位、不连接后端。汇总只用于检查趋势与误差，不是精密星历、测绘或导航结果。', 'All three courses use manual readings with no automatic geolocation or backend. Summaries check trends and errors only; they are not precision ephemerides, surveys or navigation products.'))}</p>
      <div class="field-course-tabs" role="tablist" aria-label="${escapeHTML(choose('选择实测课程', 'Choose a field course'))}">${list.map(item => `<button type="button" role="tab" id="field-course-tab-${escapeHTML(item.id)}" aria-controls="field-course-panel" aria-selected="${item.id === course.id}" tabindex="${item.id === course.id ? '0' : '-1'}" data-select-field-course="${escapeHTML(item.id)}">${escapeHTML(en ? item.nameEn : item.name)}</button>`).join('')}</div>
      <div class="almanac-card field-course-card" id="field-course-panel" role="tabpanel" aria-labelledby="field-course-tab-${escapeHTML(course.id)}" tabindex="-1">
        <header class="field-course-header"><div><p class="mini-label">FIELD COURSE · ${escapeHTML(course.id)}</p><h3>${escapeHTML(en ? course.nameEn : course.name)}</h3></div><p>${escapeHTML(en ? course.durationEn : course.duration)}</p></header>
        <div class="field-course-brief"><section><h4>${escapeHTML(choose('器材最低要求', 'Minimum equipment'))}</h4><p>${escapeHTML(en ? course.equipmentEn : course.equipment)}</p></section><section><h4>${escapeHTML(choose('验收标准', 'Validation criteria'))}</h4><p>${escapeHTML(en ? course.validationEn : course.validation)}</p></section></div>
        <details class="field-course-steps"><summary>${escapeHTML(choose('查看测量步骤（共 5 步）', 'View the five measuring steps'))}</summary><ol>${(en ? course.stepsEn : course.steps).map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol></details>
        <form id="field-course-form" data-field-course-form novalidate>
          <div class="workflow-controls field-course-context">
            <label>${escapeHTML(choose('观测地点', 'Observing site'))}<input type="text" maxlength="120" required data-course-context="location" value="${escapeHTML(draft.location)}" placeholder="${escapeHTML(choose('例如：郊外山顶', 'e.g. a hill outside town'))}"></label>
            <label>${escapeHTML(choose('天空条件', 'Sky conditions'))}<input type="text" maxlength="120" data-course-context="seeing" value="${escapeHTML(draft.seeing)}" placeholder="${escapeHTML(choose('晴 / 薄云 / 风与视宁', 'Clear / thin cloud / wind and seeing'))}"></label>
            <label>${escapeHTML(choose('关联目标计划 ID（可选）', 'Related target-plan ID (optional)'))}<input type="text" maxlength="80" data-course-context="targetId" value="${escapeHTML(draft.targetId)}" autocomplete="off" spellcheck="false"></label>
            <label>${escapeHTML(choose('本次备注', 'Session notes'))}<input type="text" maxlength="5000" data-course-context="notes" value="${escapeHTML(draft.notes)}"></label>
          </div>
          <div class="field-reading-heading"><h4>${escapeHTML(choose('结构化读数', 'Structured readings'))}</h4><p>${escapeHTML(choose('空白行会忽略；不要猜测或补填缺失值。所有字段均保留原始输入。', 'Completely blank rows are ignored. Never invent missing values; raw inputs are preserved.'))}</p></div>
          <div class="field-reading-rows">${draft.rows.map((row, index) => `<fieldset class="field-reading-row"><legend>${escapeHTML(choose('读数', 'Reading'))} ${index + 1}</legend><div class="field-reading-fields">${course.fields.map(field => renderField(course, field, row, index)).join('')}</div>${draft.rows.length > RULES[course.id].minimum ? `<button class="text-button" type="button" data-remove-reading="${index}">${escapeHTML(choose('移除这一行', 'Remove this row'))}</button>` : ''}</fieldset>`).join('')}</div>
          <div class="workflow-actions field-course-actions"><button class="button button-ghost" type="button" data-add-reading>${escapeHTML(choose('添加读数', 'Add reading'))}</button><button class="button button-ghost" type="button" data-course-action="validate">${escapeHTML(choose('校验读数', 'Validate readings'))}</button><button class="button button-ghost" type="button" data-course-action="csv">${escapeHTML(choose('导出 CSV', 'Export CSV'))}</button><button class="button button-ghost" type="button" data-course-action="text">${escapeHTML(choose('导出文本', 'Export text'))}</button><button class="button button-primary" type="submit">${escapeHTML(choose('保存为观测证据', 'Save as observing evidence'))}</button></div>
          ${renderAbilities(course, draft)}
        </form>
        <p id="field-course-status" class="workflow-status" role="status" aria-live="polite"></p>
        <div id="field-course-errors" class="field-course-errors" role="alert" hidden></div>
        <div id="field-course-result" class="field-course-result" aria-live="polite"></div>
        <section class="field-course-discussion"><h4>${escapeHTML(choose('误差与替代解释', 'Errors and alternative explanations'))}</h4><p>${escapeHTML(en ? course.discussionEn : course.discussion)}</p></section>
      </div>
    </section>`;
  }

  function renderFeedback() {
    const status = root.document?.getElementById('field-course-status');
    const errorsNode = root.document?.getElementById('field-course-errors');
    const resultNode = root.document?.getElementById('field-course-result');
    const form = root.document?.getElementById('field-course-form');
    if (!status || !errorsNode || !resultNode || !form) return;
    const result = state.result;
    form.querySelectorAll('[aria-invalid="true"]').forEach(node => node.removeAttribute('aria-invalid'));
    errorsNode.hidden = !result?.errors?.length;
    errorsNode.innerHTML = result?.errors?.length ? `<strong>${escapeHTML(choose('请检查以下读数：', 'Check these readings:'))}</strong><ul>${result.errors.map(error => `<li>${escapeHTML(errorMessage(error))}</li>`).join('')}</ul>` : '';
    if (result?.errors?.length) {
      const first = result.errors.find(error => error.field);
      if (first) form.querySelector(`[data-reading-row="${first.row}"][data-reading-field="${first.field}"]`)?.setAttribute('aria-invalid', 'true');
    }
    if (!result) {
      resultNode.innerHTML = '';
      return;
    }
    if (!result.ok) {
      resultNode.innerHTML = `<div class="empty-state">${escapeHTML(choose('校验未通过；原始输入保留在页面中，尚未保存。', 'Validation did not pass; inputs remain on the page and nothing was saved.'))}</div>`;
      return;
    }
    const summary = summaryRows(result.courseId, result.summary);
    const warning = result.summary?.warning === 'below-horizon'
      ? choose('有读数不高于地平线；请检查测量窗口与折射影响。', 'At least one reading is at or below the horizon; check the observing window and refraction.')
      : result.summary?.warning === 'low-latitude'
        ? choose('纬度低于 10°；北极星接近地平线，此粗估方法不宜使用。', 'Latitude is below 10°; Polaris is near the horizon and this rough method is unsuitable.')
        : '';
    resultNode.innerHTML = `<div class="almanac-metrics field-metrics">${summary.map(([label, value]) => `<article><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></article>`).join('')}</div>${warning ? `<p class="field-warning">${escapeHTML(warning)}</p>` : ''}<p class="fine-print">${escapeHTML(choose('本地近似汇总，非精密星历 / 导航用途。请保留原始读数并阅读误差讨论。', 'Local approximate summary, not a precision ephemeris or navigation product. Keep raw readings and read the error discussion.'))}</p>`;
  }

  function setStatus(message, tone = '') {
    const node = root.document?.getElementById('field-course-status');
    if (!node) return;
    node.textContent = message;
    node.dataset.tone = tone;
  }

  function validateCurrent(focusError = true) {
    const course = courseById(state.courseId);
    if (!course) return null;
    captureDraft();
    const result = validateReadings(course.id, draftFor(course).rows);
    const draft = draftFor(course);
    if (!String(draft.location || '').trim()) result.errors.push({ row: 0, field: 'location', code: 'required' });
    result.ok = result.errors.length === 0;
    state.result = result;
    renderFeedback();
    const location = root.document?.querySelector('[data-course-context="location"]');
    if (!result.ok && result.errors.some(error => error.field === 'location')) location?.setAttribute('aria-invalid', 'true');
    if (result.ok) setStatus(choose('读数校验通过；可以导出或保存为观测证据。', 'Readings validated; export them or save them as observing evidence.'));
    else {
      setStatus(choose('校验未通过；请修正标记字段。', 'Validation did not pass; correct the marked fields.'), 'error');
      if (focusError) {
        const first = root.document?.querySelector('#field-course-form [aria-invalid="true"]');
        first?.focus?.();
      }
    }
    return result;
  }

  function filename(extension) {
    return `LIZZSTAR-${state.courseId}-${root.LIZZ?.getLocalDate?.() || new Date().toISOString().slice(0, 10)}.${extension}`;
  }

  function download(content, type, name) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = root.document.createElement('a');
    link.href = url;
    link.download = name;
    root.document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCurrent(format) {
    const result = validateCurrent(false);
    if (!result?.ok) return;
    const course = courseById(state.courseId);
    const draft = draftFor(course);
    try {
      if (format === 'csv') download(toCSV(course, result, draft), 'text/csv;charset=utf-8', filename('csv'));
      else download(toText(course, result, draft), 'text/plain;charset=utf-8', filename('txt'));
      setStatus(choose('导出文件已生成；未上传任何内容。', 'Export file created; nothing was uploaded.'));
    } catch (error) {
      setStatus(choose(`导出失败：${error.message}`, `Export failed: ${error.message}`), 'error');
    }
  }

  function saveCurrent() {
    const result = validateCurrent(false);
    if (!result?.ok) return;
    const course = courseById(state.courseId);
    const draft = draftFor(course);
    const observations = root.LIZZ?.readStore?.('observations', []) || [];
    if (observations.length >= (root.LIZZ_SCHEMA?.LIMITS?.observations || 500)) {
      setStatus(choose('观测记录已达到 500 条上限；请先导出并整理本机数据。', 'The 500-observation limit has been reached; export and review local data first.'), 'error');
      return;
    }
    const id = typeof root.crypto?.randomUUID === 'function' ? `observation-course-${root.crypto.randomUUID()}` : `observation-course-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    let record;
    try { record = buildObservation(course, result, draft, id); }
    catch (error) { setStatus(choose(`无法建立观测记录：${error.message}`, `Could not build the observation: ${error.message}`), 'error'); return; }
    if (!root.LIZZ?.writeStore?.('observations', [record, ...observations].slice(0, 500))) return;
    const abilities = root.LIZZ?.readStore?.('abilities', []) || [];
    const linked = linkEvidence(abilities, draft.abilityIds, id);
    const evidenceSaved = !linked.changed || root.LIZZ?.writeStore?.('abilities', linked.records);
    state.savedId = id;
    setStatus(evidenceSaved
      ? choose(`已保存观测证据 ${id}；护照等级未改变。`, `Observing evidence ${id} saved; passport levels are unchanged.`)
      : choose(`观测已保存，但护照证据关联未写入；请检查存储空间并导出备份。记录 ID：${id}`, `Observation saved, but passport evidence links were not written. Check storage and export a backup. Record ID: ${id}`), evidenceSaved ? '' : 'error');
    root.document?.dispatchEvent?.(new root.CustomEvent('lizz:course-evidence', { detail: { courseId: course.id, observationId: id, abilityIds: draft.abilityIds } }));
  }

  function selectCourse(id) {
    if (!courseById(id) || id === state.courseId) return;
    captureDraft();
    state.courseId = id;
    state.result = null;
    state.savedId = '';
    render();
    root.document?.getElementById(`field-course-tab-${id}`)?.focus?.();
  }

  function addReading() {
    const course = courseById(state.courseId);
    if (!course) return;
    captureDraft();
    const draft = draftFor(course);
    if (draft.rows.length >= RULES[course.id].maximum) return;
    draft.rows.push({});
    state.result = null;
    render();
    root.document?.querySelector('[data-add-reading]')?.focus?.();
  }

  function removeReading(index) {
    const course = courseById(state.courseId);
    if (!course) return;
    captureDraft();
    const draft = draftFor(course);
    if (draft.rows.length <= RULES[course.id].minimum) return;
    draft.rows.splice(index, 1);
    state.result = null;
    render();
    root.document?.querySelector('[data-add-reading]')?.focus?.();
  }

  function onClick(event) {
    const tab = event.target?.closest?.('[data-select-field-course]');
    if (tab) { selectCourse(tab.dataset.selectFieldCourse); return; }
    if (event.target?.closest?.('[data-add-reading]')) { addReading(); return; }
    const remove = event.target?.closest?.('[data-remove-reading]');
    if (remove) { removeReading(Number(remove.dataset.removeReading)); return; }
    const action = event.target?.closest?.('[data-course-action]')?.dataset.courseAction;
    if (action === 'validate') validateCurrent();
    else if (action === 'csv' || action === 'text') exportCurrent(action);
  }

  function onSubmit(event) {
    const form = event.target?.closest?.('[data-field-course-form]');
    if (!form || !state.bound?.contains(form)) return;
    event.preventDefault();
    saveCurrent();
  }

  function onInput() {
    captureDraft();
    if (state.result) setStatus(choose('读数已修改；请重新校验后再导出或保存。', 'Readings changed; validate again before exporting or saving.'));
  }

  function onKeydown(event) {
    const tab = event.target?.closest?.('[data-select-field-course]');
    if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const list = courses();
    const index = list.findIndex(item => item.id === tab.dataset.selectFieldCourse);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? list.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length;
    selectCourse(list[next].id);
  }

  function bind(container) {
    if (state.bound === container) return;
    if (state.bound && state.handlers) {
      state.bound.removeEventListener('click', state.handlers.click);
      state.bound.removeEventListener('submit', state.handlers.submit);
      state.bound.removeEventListener('input', state.handlers.input);
      state.bound.removeEventListener('keydown', state.handlers.keydown);
    }
    state.handlers = { click: onClick, submit: onSubmit, input: onInput, keydown: onKeydown };
    container.addEventListener('click', state.handlers.click);
    container.addEventListener('submit', state.handlers.submit);
    container.addEventListener('input', state.handlers.input);
    container.addEventListener('keydown', state.handlers.keydown);
    state.bound = container;
  }

  function render() {
    const container = root.document?.getElementById('field-courses');
    if (!container) return false;
    const active = root.document.activeElement;
    const focusId = active && container.contains(active) ? active.id : '';
    container.innerHTML = renderMarkup();
    bind(container);
    renderFeedback();
    if (focusId) root.document.getElementById(focusId)?.focus?.({ preventScroll: true });
    return true;
  }

  function init() {
    if (!root.document) return false;
    return render();
  }

  function refresh() {
    if (!root.document?.getElementById('field-course-form')) return render();
    captureDraft();
    return render();
  }

  const api = Object.freeze({ init, refresh, validateReadings, summarize, summaryRows, toCSV, toText, buildObservation, linkEvidence, courseAbilities });
  if (typeof window !== 'undefined') window.LIZZ_FIELD_COURSES = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
