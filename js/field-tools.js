/* 野外估角、指极几何与太阳/恒星中天几何。所有计算均在本机完成，不访问网络或定位。 */
(function (root) {
  'use strict';

  const PRESETS = Object.freeze(['bigDipper', 'southernCross', 'custom']);
  const FALLBACK_DIAGRAMS = Object.freeze({
    bigDipper: Object.freeze({
      id: 'ursa-major',
      stars: Object.freeze([
        Object.freeze({ id: 'dubhe', name: '天枢', nameEn: 'Dubhe', x: 22, y: 20 }),
        Object.freeze({ id: 'merak', name: '天璇', nameEn: 'Merak', x: 28, y: 31 }),
        Object.freeze({ id: 'phecda', name: '天玑', nameEn: 'Phecda', x: 18, y: 40 }),
        Object.freeze({ id: 'megrez', name: '天权', nameEn: 'Megrez', x: 32, y: 40 }),
        Object.freeze({ id: 'alioth', name: '玉衡', nameEn: 'Alioth', x: 43, y: 35 }),
        Object.freeze({ id: 'mizar', name: '开阳', nameEn: 'Mizar', x: 53, y: 31 }),
        Object.freeze({ id: 'alkaid', name: '摇光', nameEn: 'Alkaid', x: 64, y: 27 })
      ]),
      lines: Object.freeze([['dubhe', 'merak'], ['merak', 'phecda'], ['phecda', 'megrez'], ['megrez', 'dubhe'], ['megrez', 'alioth'], ['alioth', 'mizar'], ['mizar', 'alkaid']])
    }),
    southernCross: Object.freeze({
      id: 'crux',
      stars: Object.freeze([
        Object.freeze({ id: 'acrux', name: '十字架二', nameEn: 'Acrux', x: 49, y: 48 }),
        Object.freeze({ id: 'mimosa', name: '十字架三', nameEn: 'Mimosa', x: 63, y: 30 }),
        Object.freeze({ id: 'gacrux', name: '十字架一', nameEn: 'Gacrux', x: 42, y: 20 }),
        Object.freeze({ id: 'delta-cru', name: '十字架四', nameEn: 'Delta Cru', x: 55, y: 12 })
      ]),
      lines: Object.freeze([['acrux', 'gacrux'], ['mimosa', 'delta-cru']])
    })
  });

  const POINTER_POINT_IDS = Object.freeze({
    bigDipper: Object.freeze({ start: 'merak', end: 'dubhe', target: 'polaris', multiplier: '5' }),
    southernCross: Object.freeze({ start: 'acrux', end: 'gacrux', target: 'south celestial pole', multiplier: '4.5' })
  });

  let state = null;
  let results = emptyResults();
  let dirty = emptyDirty();
  let boundContainer = null;
  let handlers = null;

  class InputError extends Error {
    constructor(code, field) {
      super(code);
      this.name = 'InputError';
      this.code = code;
      this.field = field || '';
    }
  }

  function emptyResults() {
    return { polaris: null, pointer: null, magnitude: null, parallax: null, solar: null };
  }

  function emptyDirty() {
    return { polaris: false, pointer: false, magnitude: false, parallax: false, solar: false };
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[char]));
  }

  function language() {
    return root.LIZZ?.language === 'en' ? 'en' : 'zh';
  }

  function choose(zh, en) {
    if (typeof root.LIZZ?.choose === 'function') return root.LIZZ.choose(zh, en);
    return language() === 'en' ? en : zh;
  }

  function localDateString() {
    if (typeof root.LIZZ?.getLocalDate === 'function') return root.LIZZ.getLocalDate();
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  function formatNumber(value, digits = 2) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
    const absolute = Math.abs(value);
    if (absolute !== 0 && (absolute >= 1e7 || absolute < 1e-4)) return value.toExponential(2);
    try {
      return new Intl.NumberFormat(language() === 'en' ? 'en-US' : 'zh-CN', {
        maximumFractionDigits: digits
      }).format(value);
    } catch (_) {
      return String(Number(value.toFixed(digits)));
    }
  }

  function finiteInput(value, field) {
    if ((typeof value !== 'number' && typeof value !== 'string') || (typeof value === 'string' && value.trim() === '')) {
      throw new InputError('invalid-number', field);
    }
    const number = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(number)) throw new InputError('invalid-number', field);
    return number;
  }

  function errorResult(error, fallback = 'calculation-failed') {
    return { ok: false, code: error instanceof InputError ? error.code : fallback, field: error?.field || '' };
  }

  function requireTools(tools, names) {
    if (!tools || names.some(name => typeof tools[name] !== 'function')) throw new InputError('tools-missing');
  }

  function calculatePolaris(input, tools) {
    try {
      requireTools(tools, ['polarisLatitude']);
      const mode = String(input?.mode || '').trim().toLowerCase();
      if (!['fists', 'degrees'].includes(mode)) throw new InputError('invalid-mode', 'mode');
      const value = finiteInput(input?.value, 'value');
      if (value < 0) throw new InputError('negative', 'value');
      const altitude = mode === 'fists' ? value * 10 : value;
      if (!Number.isFinite(altitude) || altitude > 90) throw new InputError('polaris-range', 'value');
      const data = tools.polarisLatitude(value, mode);
      if (![data.latitude, ...data.latitudeRange].every(Number.isFinite)) throw new InputError('calculation-failed');
      return { ok: true, data };
    } catch (error) {
      return errorResult(error, 'polaris-range');
    }
  }

  function calculatePointer(input, tools) {
    try {
      requireTools(tools, ['pointerExtension']);
      const preset = PRESETS.includes(input?.preset) ? input.preset : 'custom';
      const startX = finiteInput(input?.startX, 'startX');
      const startY = finiteInput(input?.startY, 'startY');
      const endX = finiteInput(input?.endX, 'endX');
      const endY = finiteInput(input?.endY, 'endY');
      const multiplier = finiteInput(input?.multiplier, 'multiplier');
      if (multiplier <= 0) throw new InputError('multiplier', 'multiplier');
      if (startX === endX && startY === endY) throw new InputError('identical', 'startX');
      const pointIds = POINTER_POINT_IDS[preset];
      const data = tools.pointerExtension(
        { x: startX, y: startY },
        { x: endX, y: endY },
        multiplier,
        pointIds ? pointIds.target : 'custom'
      );
      if (![data.x, data.y, data.segmentLength, data.extensionLength].every(Number.isFinite)) {
        throw new InputError('result-overflow', 'multiplier');
      }
      return { ok: true, data };
    } catch (error) {
      return errorResult(error, 'pointer-failed');
    }
  }

  function calculateMagnitude(input, tools) {
    try {
      requireTools(tools, ['magnitudeRatio']);
      const m1 = finiteInput(input?.m1, 'm1');
      const m2 = finiteInput(input?.m2, 'm2');
      const data = tools.magnitudeRatio(m1, m2);
      if (![data.ratio, data.brighterToFainterRatio].every(Number.isFinite)) {
        throw new InputError('magnitude-overflow', 'm1');
      }
      return { ok: true, data };
    } catch (error) {
      return errorResult(error, 'magnitude-overflow');
    }
  }

  function calculateParallax(input, tools) {
    try {
      requireTools(tools, ['parallaxDistance', 'parallaxDistanceMas']);
      const unit = String(input?.unit || '').trim().toLowerCase();
      if (!['arcsec', 'mas'].includes(unit)) throw new InputError('invalid-unit', 'unit');
      const value = finiteInput(input?.value, 'value');
      if (value <= 0) throw new InputError('parallax-positive', 'value');
      const data = unit === 'arcsec' ? tools.parallaxDistance(value) : tools.parallaxDistanceMas(value);
      if (![data.parsecs, data.lightYears].every(Number.isFinite)) {
        throw new InputError('distance-overflow', 'value');
      }
      return { ok: true, data };
    } catch (error) {
      return errorResult(error, 'distance-overflow');
    }
  }

  function validDateString(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const instant = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(instant.getTime()) && instant.toISOString().slice(0, 10) === value;
  }

  function calculateSolar(input, tools) {
    try {
      requireTools(tools, ['solarDeclinationApprox', 'solarNoonAltitude', 'siderealAdvanceMinutes']);
      const latitude = finiteInput(input?.latitude, 'latitude');
      if (latitude < -90 || latitude > 90) throw new InputError('latitude-range', 'latitude');
      const date = String(input?.date || '');
      if (!validDateString(date)) throw new InputError('invalid-date', 'date');
      const raHours = finiteInput(input?.raHours, 'raHours');
      if (raHours < 0 || raHours >= 24) throw new InputError('ra-range', 'raHours');
      const declination = tools.solarDeclinationApprox(date);
      const noon = tools.solarNoonAltitude(latitude, declination.declinationDegrees);
      const transit = tools.siderealAdvanceMinutes(raHours * 15);
      if (![declination.declinationDegrees, noon.altitudeDegrees, transit.minutes, transit.dailyAdvanceMinutes].every(Number.isFinite)) {
        throw new InputError('calculation-failed');
      }
      return { ok: true, data: { declination, noon, transit } };
    } catch (error) {
      return errorResult(error, 'solar-failed');
    }
  }

  function calculate(key, input, tools, content) {
    if (key === 'polaris') return calculatePolaris(input, tools);
    if (key === 'pointer') return calculatePointer(input, tools);
    if (key === 'magnitude') return calculateMagnitude(input, tools);
    if (key === 'parallax') return calculateParallax(input, tools);
    if (key === 'solar') return calculateSolar(input, tools);
    return { ok: false, code: 'calculation-failed', field: '' };
  }

  function pointerContext(preset, content) {
    if (!POINTER_POINT_IDS[preset]) {
      return {
        preset: 'custom', diagramId: null, source: 'custom', stars: [], lines: [],
        start: { id: 'custom-start', name: '自定义起点', nameEn: 'Custom start', x: 0, y: 0 },
        end: { id: 'custom-end', name: '自定义终点', nameEn: 'Custom end', x: 1, y: 0 }
      };
    }
    const ids = POINTER_POINT_IDS[preset];
    const fallback = FALLBACK_DIAGRAMS[preset];
    const diagram = Array.isArray(content?.constellations)
      ? content.constellations.find(item => item?.id === fallback.id)
      : null;
    const diagramStars = Array.isArray(diagram?.stars)
      ? diagram.stars.filter(star => typeof star?.id === 'string' && Number.isFinite(star.x) && Number.isFinite(star.y))
        .map(star => ({ id: star.id, name: star.name || star.id, nameEn: star.nameEn || star.name || star.id, x: star.x, y: star.y }))
      : [];
    const stars = diagramStars.slice();
    fallback.stars.forEach(star => {
      if (!stars.some(item => item.id === star.id)) stars.push({ ...star });
    });
    const pointIds = new Set(stars.map(star => star.id));
    const lines = Array.isArray(diagram?.lines)
      ? diagram.lines.filter(pair => Array.isArray(pair) && pair.length === 2 && pair.every(id => pointIds.has(id)))
      : fallback.lines;
    const start = stars.find(star => star.id === ids.start) || { ...fallback.stars.find(star => star.id === ids.start) };
    const end = stars.find(star => star.id === ids.end) || { ...fallback.stars.find(star => star.id === ids.end) };
    return { preset, diagramId: fallback.id, source: diagramStars.length ? 'diagram' : 'fallback', stars, lines, start, end };
  }

  function applyPointerPreset(pointer, preset, content) {
    const nextPreset = PRESETS.includes(preset) ? preset : 'custom';
    const next = { ...pointer, preset: nextPreset };
    if (nextPreset === 'custom') return next;
    const context = pointerContext(nextPreset, content);
    return {
      ...next,
      startX: String(context.start.x),
      startY: String(context.start.y),
      endX: String(context.end.x),
      endY: String(context.end.y),
      multiplier: POINTER_POINT_IDS[nextPreset].multiplier
    };
  }

  function createDefaultState(content) {
    const pointer = applyPointerPreset({ preset: 'bigDipper' }, 'bigDipper', content);
    return {
      polaris: { mode: 'fists', value: '' },
      pointer,
      magnitude: { m1: '', m2: '' },
      parallax: { unit: 'mas', value: '' },
      solar: { latitude: '', date: localDateString(), raHours: '' }
    };
  }

  function errorText(code, lang = language()) {
    const messages = {
      'invalid-number': ['请输入有限数值，不能留空或输入无限值。', 'Enter a finite number; this field cannot be blank or infinite.'],
      negative: ['输入不能为负。', 'The value cannot be negative.'],
      'invalid-mode': ['请选择拳数或角度模式。', 'Choose fists or degrees mode.'],
      'polaris-range': ['北极星高度须在 0°–90° 之间；请检查数值与模式。', 'Polaris altitude must be between 0° and 90°; check the value and mode.'],
      multiplier: ['延长倍数必须是大于 0 的有限数值。', 'The extension multiplier must be a finite number greater than zero.'],
      identical: ['起点与终点不能重合；请修改任一点的 x 或 y 坐标。', 'Start and end points cannot be identical; change either point’s x or y coordinate.'],
      'result-overflow': ['坐标或延长结果超出可表示的有限范围；请缩小数值。', 'The coordinates or extension exceed the finite numeric range; use smaller values.'],
      'pointer-failed': ['无法计算指极几何；请检查坐标与倍数。', 'Pointer geometry could not be calculated; check the coordinates and multiplier.'],
      'magnitude-overflow': ['星等差过大，无法用有限数值表示流量比；请缩小差值。', 'The magnitude difference is too large for a finite flux ratio; reduce the difference.'],
      'invalid-unit': ['请选择角秒或毫角秒。', 'Choose arcseconds or milliarcseconds.'],
      'parallax-positive': ['视差必须是大于 0 的有限数值；零或负视差不能给出有效距离。', 'Parallax must be a finite number greater than zero; zero or negative parallax cannot give a valid distance.'],
      'distance-overflow': ['视差过小，距离超出可表示的有限范围；请检查数值与单位。', 'The parallax is too small for a finite distance; check the value and unit.'],
      'latitude-range': ['纬度必须在 −90° 至 90° 之间。', 'Latitude must be between −90° and 90°.'],
      'invalid-date': ['请输入有效日期（年-月-日）。', 'Enter a valid date (YYYY-MM-DD).'],
      'ra-range': ['赤经必须在 0 至 24 小时之间，且不含 24；24 小时等同于 0 小时。', 'Right ascension must be at least 0 and less than 24 hours; 24 hours is equivalent to 0 hours.'],
      'solar-failed': ['无法计算太阳或恒星中天几何；请检查输入。', 'Solar or stellar transit geometry could not be calculated; check the inputs.'],
      'tools-missing': ['本地计算模块尚未载入；请确认离线资源完整后刷新。', 'The local calculation module is not loaded; check the offline assets and refresh.'],
      'calculation-failed': ['计算失败；请检查输入后再试。', 'Calculation failed; check the inputs and try again.']
    };
    const pair = messages[code] || messages['calculation-failed'];
    return lang === 'en' ? pair[1] : pair[0];
  }

  function limitationText(section, lang = language()) {
    const text = {
      estimation: [
        ['一拳、手距和小指宽度只是粗略估角工具。个体差异可达数度；手臂是否伸直、手掌姿势、握拳方式与眼位都会改变结果。', 'A fist, hand span and little-finger width are rough angular guides. Individual variation can be several degrees; arm extension, hand posture, fist shape and eye position all change the result.'],
        ['视力、明暗适应和大气条件会影响判断。近地平线的折射会改变天体的视位置；这些角度不是精密测量。', 'Eyesight, dark adaptation and atmospheric conditions affect judgement. Refraction near the horizon shifts apparent positions; these angles are not precision measurements.']
      ],
      polaris: [
        ['仅适用于北半球粗估。赤道附近北极星接近地平线时不宜使用；本工具不会判断或读取你所在的半球。', 'For rough northern-hemisphere estimates only. Polaris is unsuitable near the equator, and this tool neither determines nor reads your hemisphere.'],
        ['显示的范围只反映北极星绕北天极转动带来的约 ±0.75° 修正，不是置信区间，也未包含拳宽、视力、眼高、地形或折射误差。', 'The displayed range reflects only Polaris’s roughly ±0.75° motion around the north celestial pole. It is not a confidence interval and excludes fist-width, eyesight, eye-height, terrain and refraction errors.']
      ],
      pointer: [
        ['SVG 是二维教学示意，使用既有星座图的相对坐标；它不是真实天空、球面投影或精密星图。旋转、投影畸变与图形缩放都会改变几何结果。', 'The SVG is a 2D teaching schematic using relative coordinates from the existing constellation diagrams. It is not the real sky, a spherical projection or a precision star chart. Rotation, projection distortion and scaling change the geometry.'],
        ['延长线只给出目标附近的几何点，不保证那里有可见恒星，也不保证天气、地平线、月相或光害允许观察。', 'The extension gives only a geometric point near a target. It does not guarantee a visible star or suitable weather, horizon, moonlight or skyglow.'],
        ['北斗推荐约 5 倍；南十字推荐 4–4.5 倍。南天极没有一等亮星作直接标志，还须警惕伪十字。', 'About 5× is recommended for the Big Dipper and 4–4.5× for the Southern Cross. The south celestial pole has no bright first-magnitude marker, and false crosses must be ruled out.']
      ],
      magnitude: [
        ['只比较同一测光波段内的辐射流量。星际消光、仪器响应和大气衰减会改变实测星等。', 'Compare radiation flux only within the same photometric band. Interstellar extinction, instrument response and atmospheric attenuation change measured magnitudes.'],
        ['视星等包含距离因素；流量比不等于物理大小、表面亮度或本身发光能力之比。', 'Apparent magnitude includes distance. A flux ratio is not a ratio of physical size, surface brightness or intrinsic luminosity.']
      ],
      parallax: [
        ['采用周年视差与小角近似：d(pc)=1/p(arcsec)，或 d(pc)=1000/p(mas)。1 秒差距约为 3.26156 光年。', 'Uses annual parallax and the small-angle approximation: d(pc)=1/p(arcsec), or d(pc)=1000/p(mas). One parsec is about 3.26156 light-years.'],
        ['未计入自行、相对论效应、测量误差或非几何系统速度。距离不确定性通常随视差误差增大；零和负视差不能给出有效距离。', 'Proper motion, relativistic effects, measurement uncertainty and non-geometric system velocities are not modelled. Distance uncertainty generally grows with parallax error; zero and negative parallaxes cannot give valid distances.']
      ],
      solar: [
        ['日期按 UTC 的当日 00:00 解析。太阳赤纬采用 fractional-year 傅里叶近似，通常误差约零点几度，不是精密太阳星历。', 'The date is interpreted as 00:00 UTC. Solar declination uses a fractional-year Fourier approximation, typically accurate to within a few tenths of a degree; it is not a precision solar ephemeris.'],
        ['正午高度是太阳中心的真太阳时几何上中天高度：h=90°−|纬度−赤纬|。它不是钟表 12:00，也不是民用时区正午。', 'Noon altitude is the geometric upper-culmination altitude of the solar centre in local apparent solar time: h=90°−|latitude−declination|. It is neither 12:00 on a clock nor civil-zone noon.'],
        ['未计大气折射、太阳视半径、地形遮挡和眼高。均时差、时区、夏令时，以及赤经到当地恒星时的转换均未包括，因此不生成精确民用钟表过中天时刻。', 'Atmospheric refraction, the Sun’s apparent radius, terrain and eye height are excluded. The equation of time, time zone, daylight-saving time and right-ascension-to-local-sidereal-time conversion are not included, so no exact civil-clock transit time is produced.'],
        ['同一恒星的每日提前量由平均太阳日与恒星日之差得到，约 3.932 分钟（约 4 分钟），近似上不随赤经改变。升落提前量仍受赤纬、纬度与地平线遮挡影响。', 'A given star’s daily advance comes from the mean solar day minus the sidereal day: about 3.932 minutes (roughly 4 minutes), approximately independent of right ascension. Rise/set shifts still depend on declination, latitude and horizon obstruction.']
      ]
    };
    const pairs = text[section] || [];
    return pairs.map(pair => lang === 'en' ? pair[1] : pair[0]);
  }

  function metric(label, value, note) {
    return `<article><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong>${note ? `<small>${escapeHTML(note)}</small>` : ''}</article>`;
  }

  function list(values) {
    return `<ul>${values.map(value => `<li>${escapeHTML(value)}</li>`).join('')}</ul>`;
  }

  function errorBlock(code, id) {
    return `<p class="field-error" id="${id}" role="alert">${escapeHTML(errorText(code))}</p>`;
  }

  function emptyBlock(text) {
    return `<div class="empty-state">${escapeHTML(text)}</div>`;
  }

  function renderPolarisResult(result) {
    if (!result) return emptyBlock(choose('输入估角后计算近似纬度与范围。', 'Enter an angular estimate to calculate an approximate latitude and range.'));
    if (!result.ok) return errorBlock(result.code, 'field-polaris-result-error');
    const data = result.data;
    const range = data.latitudeRange.map(value => `${formatNumber(value, 2)}°`).join(' – ');
    return `<div class="almanac-metrics field-metrics">
      ${metric(choose('近似纬度', 'Approximate latitude'), `${choose('约 ', 'about ')}${formatNumber(data.latitude, 1)}°`)}
      ${metric(choose('北极星运动范围', 'Polaris-motion range'), range, choose('仅 ±0.75° 修正范围', 'Only the ±0.75° correction range'))}
    </div>
    <p class="formula-line"><strong>${choose('方法', 'Method')}</strong> ${escapeHTML(choose('纬度 ≈ 北极星高度；拳数按每拳约 10° 换算。', 'Latitude ≈ Polaris altitude; each fist is treated as about 10°.'))}</p>
    ${list(limitationText('polaris'))}`;
  }

  function pointerRecommendation(preset) {
    if (preset === 'bigDipper') return choose('推荐倍数：约 5×', 'Recommended multiplier: about 5×');
    if (preset === 'southernCross') return choose('推荐倍数：4–4.5×', 'Recommended multiplier: 4–4.5×');
    return choose('自定义几何：没有预设推荐倍数', 'Custom geometry: no preset multiplier is recommended');
  }

  function pointerSource(preset) {
    const context = pointerContext(preset, root.LIZZSTAR_CONTENT);
    if (preset === 'custom') return choose('自定义点；可编辑 x/y 坐标。', 'Custom points; edit the x/y coordinates.');
    const pointLabel = choose(
      `${context.start.id}（${context.start.name}） → ${context.end.id}（${context.end.name}）`,
      `${context.start.id} (${context.start.nameEn}) → ${context.end.id} (${context.end.nameEn})`
    );
    const source = context.source === 'diagram'
      ? choose(`来源：既有 ${context.diagramId} 星座图点 ID。`, `Source: existing ${context.diagramId} constellation-diagram point IDs.`)
      : choose(`来源：内置 ${context.diagramId} 示意点 ID（数据图尚未载入）。`, `Source: built-in ${context.diagramId} schematic point IDs (the data diagram is not loaded).`);
    return `${source} ${pointLabel}`;
  }

  function svgNumber(value) {
    return Number(value).toFixed(2);
  }

  function renderPointerDiagram(result) {
    const data = result.data;
    const preset = result.input.preset;
    const context = pointerContext(preset, root.LIZZSTAR_CONTENT);
    const width = 640;
    const height = 340;
    const padding = 42;
    const rawPoints = [
      { x: data.start.x, y: data.start.y },
      { x: data.end.x, y: data.end.y },
      { x: data.x, y: data.y },
      ...context.stars
    ];
    const scale = Math.max(1, ...rawPoints.map(point => Math.max(Math.abs(point.x), Math.abs(point.y))));
    const normalized = rawPoints.map(point => ({ x: point.x / scale, y: point.y / scale }));
    const minX = Math.min(...normalized.map(point => point.x));
    const maxX = Math.max(...normalized.map(point => point.x));
    const minY = Math.min(...normalized.map(point => point.y));
    const maxY = Math.max(...normalized.map(point => point.y));
    const spanX = Math.max(maxX - minX, 1e-12);
    const spanY = Math.max(maxY - minY, 1e-12);
    const factor = Math.min((width - padding * 2) / spanX, (height - padding * 2) / spanY);
    const centreX = (minX + maxX) / 2;
    const centreY = (minY + maxY) / 2;
    const project = point => ({
      x: width / 2 + (point.x / scale - centreX) * factor,
      y: height / 2 + (point.y / scale - centreY) * factor
    });
    const start = project(data.start);
    const end = project(data.end);
    const point = project({ x: data.x, y: data.y });
    const pointsById = new Map(context.stars.map(star => [star.id, project(star)]));
    const contextLines = context.lines.map(pair => {
      const from = pointsById.get(pair[0]);
      const to = pointsById.get(pair[1]);
      return from && to ? `<line x1="${svgNumber(from.x)}" y1="${svgNumber(from.y)}" x2="${svgNumber(to.x)}" y2="${svgNumber(to.y)}" stroke="#53627a" stroke-width="1" />` : '';
    }).join('');
    const contextStars = context.stars.map(star => {
      const position = project(star);
      const name = language() === 'en' ? star.nameEn : star.name;
      return `<circle cx="${svgNumber(position.x)}" cy="${svgNumber(position.y)}" r="2.6" fill="#aebbd0" opacity="0.65" data-point-id="${escapeHTML(star.id)}"><title>${escapeHTML(name)} (${escapeHTML(star.id)})</title></circle>`;
    }).join('');
    const startName = language() === 'en' ? context.start.nameEn : context.start.name;
    const endName = language() === 'en' ? context.end.nameEn : context.end.name;
    const edited = data.start.x !== context.start.x || data.start.y !== context.start.y
      || data.end.x !== context.end.x || data.end.y !== context.end.y;
    const editedNote = edited && preset !== 'custom'
      ? choose('坐标已编辑，不再与图示原点完全一致。', 'Coordinates have been edited and no longer exactly match the diagram points.')
      : '';
    return `<figure class="field-pointer-figure">
      <svg id="field-pointer-diagram" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="field-pointer-diagram-title field-pointer-diagram-desc">
        <title id="field-pointer-diagram-title">${escapeHTML(choose('指极延长线二维教学示意', '2D teaching schematic of pointer extension'))}</title>
        <desc id="field-pointer-diagram-desc">${escapeHTML(choose('显示起点、终点、原线段与延长段。坐标来自二维星座示意图，不是真实天空，也不表示目标恒星一定可见。', 'Shows the start, end, original segment and extension. Coordinates come from a 2D constellation schematic, not the real sky, and do not imply that a target star is visible.'))}</desc>
        <defs>
          <marker id="field-pointer-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--gold, #e6bc79)" />
          </marker>
        </defs>
        <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="12" fill="#0a1120" stroke="#26354b" />
        <g class="field-diagram-grid" aria-hidden="true" stroke="#24324a" stroke-width="1">
          <line x1="${width / 2}" y1="20" x2="${width / 2}" y2="${height - 20}" />
          <line x1="20" y1="${height / 2}" x2="${width - 20}" y2="${height / 2}" />
        </g>
        <g class="field-diagram-context" aria-hidden="true">${contextLines}${contextStars}</g>
        <line id="field-pointer-segment" x1="${svgNumber(start.x)}" y1="${svgNumber(start.y)}" x2="${svgNumber(end.x)}" y2="${svgNumber(end.y)}" stroke="#e6bc79" stroke-width="3" />
        <line id="field-pointer-extension" x1="${svgNumber(end.x)}" y1="${svgNumber(end.y)}" x2="${svgNumber(point.x)}" y2="${svgNumber(point.y)}" stroke="#7cd4c9" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#field-pointer-arrow)" />
        <circle id="field-pointer-start-marker" cx="${svgNumber(start.x)}" cy="${svgNumber(start.y)}" r="6" fill="#e6bc79" stroke="#0a1120" stroke-width="2" data-point-id="${escapeHTML(context.start.id)}"><title>${escapeHTML(startName)} (${escapeHTML(context.start.id)})</title></circle>
        <circle id="field-pointer-end-marker" cx="${svgNumber(end.x)}" cy="${svgNumber(end.y)}" r="6" fill="#e6bc79" stroke="#0a1120" stroke-width="2" data-point-id="${escapeHTML(context.end.id)}"><title>${escapeHTML(endName)} (${escapeHTML(context.end.id)})</title></circle>
        <circle id="field-pointer-result-marker" cx="${svgNumber(point.x)}" cy="${svgNumber(point.y)}" r="7" fill="#7cd4c9" stroke="#0a1120" stroke-width="2" />
        <g fill="#9ca8ba" font-size="12" font-family="sans-serif">
          <text x="${svgNumber(Math.min(width - 90, Math.max(12, start.x + 10)))}" y="${svgNumber(Math.min(height - 12, Math.max(18, start.y - 10)))}">${escapeHTML(choose('起点', 'Start'))}</text>
          <text x="${svgNumber(Math.min(width - 90, Math.max(12, end.x + 10)))}" y="${svgNumber(Math.min(height - 12, Math.max(18, end.y - 10)))}">${escapeHTML(choose('终点', 'End'))}</text>
          <text x="${svgNumber(Math.min(width - 130, Math.max(12, point.x + 10)))}" y="${svgNumber(Math.min(height - 12, Math.max(18, point.y + 18)))}">${escapeHTML(choose('几何端点', 'Geometric endpoint'))}</text>
        </g>
      </svg>
      <figcaption>${escapeHTML(choose('二维教学示意 · 非真实天空 · 不保证延长线端点有可见恒星。', '2D teaching schematic · not the real sky · no visible star is guaranteed at the endpoint.'))} ${escapeHTML(editedNote)}</figcaption>
    </figure>`;
  }

  function renderPointerResult(result) {
    if (!result) return emptyBlock(choose('选择预设或输入自定义坐标，然后计算延长线。', 'Choose a preset or enter custom coordinates, then calculate the extension.'));
    if (!result.ok) return errorBlock(result.code, 'field-pointer-result-error');
    const data = result.data;
    const outsideRecommendation = result.input.preset === 'bigDipper'
      ? data.distanceMultiplier !== 5
      : result.input.preset === 'southernCross' && (data.distanceMultiplier < 4 || data.distanceMultiplier > 4.5);
    return `<div class="almanac-metrics field-metrics">
      ${metric(choose('几何端点 x', 'Endpoint x'), formatNumber(data.x, 3), choose('示意坐标', 'schematic coordinate'))}
      ${metric(choose('几何端点 y', 'Endpoint y'), formatNumber(data.y, 3), choose('示意坐标；y 向下', 'schematic coordinate; y increases downward'))}
      ${metric(choose('延长倍数', 'Multiplier'), `${formatNumber(data.distanceMultiplier, 3)}×`, pointerRecommendation(result.input.preset))}
    </div>
    ${outsideRecommendation ? `<p class="field-warning" role="note">${escapeHTML(choose('当前倍数不在该预设的推荐范围内；结果只是自定义几何点。', 'The multiplier is outside this preset’s recommended range; the result is only a custom geometric point.'))}</p>` : ''}
    <p class="formula-line"><strong>${choose('公式', 'Formula')}</strong> ${escapeHTML(choose('端点 = 终点 + 倍数 ×（终点 − 起点）；倍数表示从终点继续延长的长度 ÷ 原线段长度。', 'Endpoint = end + multiplier × (end − start); the multiplier is the added length beyond end divided by the original segment length.'))}</p>
    ${renderPointerDiagram(result)}
    ${list(limitationText('pointer'))}`;
  }

  function renderMagnitudeResult(result) {
    if (!result) return emptyBlock(choose('输入同一波段的两个视星等，比较辐射流量。', 'Enter two apparent magnitudes in the same band to compare radiation flux.'));
    if (!result.ok) return errorBlock(result.code, 'field-magnitude-result-error');
    const data = result.data;
    const interpretation = data.brighter === 'same'
      ? choose('两者在该波段亮度相同。', 'The two objects have the same brightness in this band.')
      : data.brighter === 'm1'
        ? choose(`天体 1 更亮；F₁/F₂ 大于 1，天体 1 的辐射流量约为天体 2 的 ${formatNumber(data.brighterToFainterRatio, 3)} 倍。`, `Object 1 is brighter; F₁/F₂ is greater than 1, and object 1 has about ${formatNumber(data.brighterToFainterRatio, 3)} times object 2’s flux.`)
        : choose(`天体 2 更亮；F₁/F₂ 小于 1，天体 2 的辐射流量约为天体 1 的 ${formatNumber(data.brighterToFainterRatio, 3)} 倍。`, `Object 2 is brighter; F₁/F₂ is less than 1, and object 2 has about ${formatNumber(data.brighterToFainterRatio, 3)} times object 1’s flux.`);
    return `<div class="almanac-metrics field-metrics">
      ${metric('F₁ / F₂', `${formatNumber(data.ratio, 4)}×`, choose('天体 1 流量 ÷ 天体 2 流量', 'Object 1 flux ÷ object 2 flux'))}
      ${metric(choose('星等差 m₂ − m₁', 'Magnitude difference m₂ − m₁'), formatNumber(data.magnitudeDifference, 3))}
    </div>
    <p class="field-interpretation">${escapeHTML(interpretation)}</p>
    <p class="formula-line"><strong>${choose('公式', 'Formula')}</strong> F₁/F₂ = 10^(0.4 × (m₂ − m₁))</p>
    ${list(limitationText('magnitude'))}`;
  }

  function renderParallaxResult(result) {
    if (!result) return emptyBlock(choose('输入正视差并选择单位，估算距离。', 'Enter a positive parallax and choose its unit to estimate distance.'));
    if (!result.ok) return errorBlock(result.code, 'field-parallax-result-error');
    const data = result.data;
    const unit = result.input.unit === 'arcsec'
      ? choose('角秒（arcsec）', 'arcseconds (arcsec)')
      : choose('毫角秒（mas）', 'milliarcseconds (mas)');
    return `<div class="almanac-metrics field-metrics">
      ${metric(choose('距离', 'Distance'), `${formatNumber(data.parsecs, 4)} pc`, choose('秒差距', 'parsecs'))}
      ${metric(choose('等效距离', 'Equivalent distance'), `${formatNumber(data.lightYears, 4)} ly`, choose('光年', 'light-years'))}
    </div>
    <p class="formula-line"><strong>${choose('公式与单位', 'Formula and unit')}</strong> ${escapeHTML(result.input.unit === 'arcsec' ? 'd(pc) = 1 / p(arcsec)' : 'd(pc) = 1000 / p(mas)')} · ${escapeHTML(unit)}</p>
    ${list(limitationText('parallax'))}`;
  }

  function solarWarning() {
    return `<p class="field-warning field-solar-warning" role="note"><strong>${escapeHTML(choose('太阳安全警示', 'Solar safety warning'))}</strong> ${escapeHTML(choose('绝不能裸眼或通过未滤光的光学设备观察太阳。任何太阳观察都必须使用安装在前端、完好且经过认证的太阳滤光；墨镜、ND 滤镜、烟熏玻璃和过度曝光胶片都不是替代品。', 'Never observe the Sun with unaided eyes or through unfiltered optics. Any solar observation requires an undamaged, certified solar filter mounted at the front of the instrument; sunglasses, ND filters, smoked glass and overexposed film are not substitutes.'))}</p>`;
  }

  function renderSolarResult(result) {
    if (!result) return `<div>${emptyBlock(choose('输入纬度、日期和恒星赤经，计算几何太阳高度与每日中天提前量。', 'Enter latitude, date and stellar right ascension to calculate geometric solar altitude and the daily transit advance.'))}</div>${solarWarning()}`;
    if (!result.ok) return `${errorBlock(result.code, 'field-solar-result-error')}${solarWarning()}`;
    const data = result.data;
    const horizon = data.noon.altitudeDegrees > 0
      ? choose('几何上中天在地平线以上', 'Geometric upper culmination is above the horizon')
      : data.noon.altitudeDegrees === 0
        ? choose('几何上中天恰在地平线', 'Geometric upper culmination is on the horizon')
        : choose('几何上中天在地平线以下', 'Geometric upper culmination is below the horizon');
    return `<div class="almanac-metrics field-metrics">
      ${metric(choose('近似太阳赤纬', 'Approximate solar declination'), `${formatNumber(data.declination.declinationDegrees, 2)}°`, choose('UTC 日期；傅里叶近似', 'UTC date; Fourier approximation'))}
      ${metric(choose('几何正午高度', 'Geometric noon altitude'), `${formatNumber(data.noon.altitudeDegrees, 2)}°`, horizon)}
      ${metric(choose('同星每日中天提前', 'Same-star daily transit advance'), `${formatNumber(data.transit.dailyAdvanceMinutes, 3)} min`, choose('约 4 分钟/日', 'about 4 minutes/day'))}
      ${metric(choose('赤经对应的恒星时', 'Sidereal time for this RA'), `${formatNumber(data.transit.raToSiderealTimeMinutes, 2)} min`, choose('不是当地钟表时刻', 'not a local clock time'))}
    </div>
    <p class="formula-line"><strong>${choose('几何关系', 'Geometry')}</strong> ${escapeHTML(choose('h_noon = 90° − |纬度 − 太阳赤纬|；每日提前量 = 1440 − 1436.068 ≈ 3.932 分钟。', 'h_noon = 90° − |latitude − solar declination|; daily advance = 1440 − 1436.068 ≈ 3.932 minutes.'))}</p>
    ${solarWarning()}
    ${list(limitationText('solar'))}`;
  }

  function renderResult(key) {
    if (key === 'polaris') return renderPolarisResult(results.polaris);
    if (key === 'pointer') return renderPointerResult(results.pointer);
    if (key === 'magnitude') return renderMagnitudeResult(results.magnitude);
    if (key === 'parallax') return renderParallaxResult(results.parallax);
    return renderSolarResult(results.solar);
  }

  function selected(value, option) {
    return value === option ? ' selected' : '';
  }

  function invalidAttribute(key, field, code) {
    if (!code) return '';
    const fields = code === 'identical' ? ['startX', 'startY', 'endX', 'endY'] : [field];
    return fields.includes(field) ? ' aria-invalid="true"' : '';
  }

  function renderPolarisForm() {
    const input = state.polaris;
    const result = results.polaris;
    const code = result && !result.ok ? result.code : '';
    const field = result?.field || '';
    return `<section class="almanac-card field-card" aria-labelledby="field-polaris-title">
      <h3 id="field-polaris-title">${escapeHTML(choose('北极星估纬度', 'Polaris latitude estimate'))}</h3>
      <p>${escapeHTML(choose('用北极星高度粗估北纬；结果始终给出范围。', 'Estimate northern latitude roughly from Polaris’s altitude; a range is always shown.'))}</p>
      <form id="field-polaris-form" class="workflow-controls field-controls" data-field-form="polaris" novalidate>
        <label for="field-polaris-mode">${escapeHTML(choose('输入模式', 'Input mode'))}
          <select id="field-polaris-mode" data-field-value="mode" aria-describedby="field-polaris-mode-help field-polaris-error"${invalidAttribute('polaris', 'mode', code)}>
            <option value="fists"${selected(input.mode, 'fists')}>${escapeHTML(choose('拳数（每拳约 10°）', 'Fists (about 10° each)'))}</option>
            <option value="degrees"${selected(input.mode, 'degrees')}>${escapeHTML(choose('角度（°）', 'Degrees (°)'))}</option>
          </select>
        </label>
        <span id="field-polaris-mode-help" class="sr-only">${escapeHTML(choose('选择以拳数或角度输入北极星高度。', 'Choose whether Polaris altitude is entered in fists or degrees.'))}</span>
        <label for="field-polaris-value">${escapeHTML(choose('北极星估角', 'Estimated Polaris angle'))}
          <input id="field-polaris-value" data-field-value="value" type="number" min="0" step="any" inputmode="decimal" value="${escapeHTML(input.value)}" placeholder="${escapeHTML(input.mode === 'degrees' ? '40' : '4')}" aria-describedby="field-polaris-value-help field-polaris-error"${invalidAttribute('polaris', 'value', code)} />
        </label>
        <span id="field-polaris-value-help" class="sr-only">${escapeHTML(choose('非负数；角度模式须在 0° 至 90° 之间。', 'A nonnegative number; degrees mode must be between 0° and 90°.'))}</span>
        <div class="workflow-actions"><button class="button button-primary" type="submit">${escapeHTML(choose('计算纬度范围', 'Calculate latitude range'))}</button></div>
      </form>
      <p id="field-polaris-error" class="field-error" role="alert">${code ? escapeHTML(errorText(code)) : ''}</p>
      <p id="field-polaris-status" class="field-status" role="status" aria-live="polite"></p>
      <div id="field-polaris-result" class="field-result" aria-live="polite" aria-atomic="true">${renderResult('polaris')}</div>
    </section>`;
  }

  function renderPointerForm() {
    const input = state.pointer;
    const result = results.pointer;
    const code = result && !result.ok ? result.code : '';
    const field = result?.field || '';
    const coordinateInvalid = attribute => invalidAttribute('pointer', attribute, code);
    return `<section class="almanac-card field-card field-pointer-card" aria-labelledby="field-pointer-title">
      <h3 id="field-pointer-title">${escapeHTML(choose('指极针延长几何', 'Pointer-star extension geometry'))}</h3>
      <p>${escapeHTML(choose('编辑二维示意坐标，观察原线段与从终点继续的延长段。', 'Edit 2D schematic coordinates to inspect the original segment and the extension beyond its end.'))}</p>
      <form id="field-pointer-form" class="workflow-controls field-controls" data-field-form="pointer" novalidate>
        <label for="field-pointer-preset">${escapeHTML(choose('预设', 'Preset'))}
          <select id="field-pointer-preset" data-field-value="preset" aria-describedby="field-pointer-source field-pointer-recommendation">
            <option value="bigDipper"${selected(input.preset, 'bigDipper')}>${escapeHTML(choose('北斗：天璇 → 天枢', 'Big Dipper: Merak → Dubhe'))}</option>
            <option value="southernCross"${selected(input.preset, 'southernCross')}>${escapeHTML(choose('南十字：十字架二 → 十字架一', 'Southern Cross: Acrux → Gacrux'))}</option>
            <option value="custom"${selected(input.preset, 'custom')}>${escapeHTML(choose('自定义', 'Custom'))}</option>
          </select>
        </label>
        <fieldset class="field-point-fields">
          <legend>${escapeHTML(choose('起点 x / y', 'Start x / y'))}</legend>
          <label for="field-pointer-start-x">${escapeHTML(choose('起点 x', 'Start x'))}<input id="field-pointer-start-x" data-field-value="startX" type="number" step="any" inputmode="decimal" value="${escapeHTML(input.startX)}" aria-describedby="field-pointer-error"${coordinateInvalid('startX')} /></label>
          <label for="field-pointer-start-y">${escapeHTML(choose('起点 y', 'Start y'))}<input id="field-pointer-start-y" data-field-value="startY" type="number" step="any" inputmode="decimal" value="${escapeHTML(input.startY)}" aria-describedby="field-pointer-error"${coordinateInvalid('startY')} /></label>
        </fieldset>
        <fieldset class="field-point-fields">
          <legend>${escapeHTML(choose('终点 x / y', 'End x / y'))}</legend>
          <label for="field-pointer-end-x">${escapeHTML(choose('终点 x', 'End x'))}<input id="field-pointer-end-x" data-field-value="endX" type="number" step="any" inputmode="decimal" value="${escapeHTML(input.endX)}" aria-describedby="field-pointer-error"${coordinateInvalid('endX')} /></label>
          <label for="field-pointer-end-y">${escapeHTML(choose('终点 y', 'End y'))}<input id="field-pointer-end-y" data-field-value="endY" type="number" step="any" inputmode="decimal" value="${escapeHTML(input.endY)}" aria-describedby="field-pointer-error"${coordinateInvalid('endY')} /></label>
        </fieldset>
        <label for="field-pointer-multiplier">${escapeHTML(choose('从终点继续延长的倍数', 'Multiplier beyond the end'))}<input id="field-pointer-multiplier" data-field-value="multiplier" type="number" step="any" min="0" inputmode="decimal" value="${escapeHTML(input.multiplier)}" aria-describedby="field-pointer-multiplier-help field-pointer-error"${coordinateInvalid('multiplier')} /></label>
        <span id="field-pointer-multiplier-help" class="sr-only">${escapeHTML(choose('必须大于 0；1 倍表示从终点再延长一个原线段。', 'Must be greater than 0; 1 adds one more original-segment length beyond the end.'))}</span>
        <div class="workflow-actions"><button class="button button-primary" type="submit">${escapeHTML(choose('计算并绘制延长线', 'Calculate and draw extension'))}</button></div>
      </form>
      <p id="field-pointer-source" class="field-source">${escapeHTML(pointerSource(input.preset))}</p>
      <p id="field-pointer-recommendation" class="field-recommendation">${escapeHTML(pointerRecommendation(input.preset))}</p>
      <p id="field-pointer-error" class="field-error" role="alert">${code ? escapeHTML(errorText(code)) : ''}</p>
      <p id="field-pointer-status" class="field-status" role="status" aria-live="polite"></p>
      <div id="field-pointer-result" class="field-result" aria-live="polite" aria-atomic="true">${renderResult('pointer')}</div>
    </section>`;
  }

  function renderMagnitudeForm() {
    const input = state.magnitude;
    const result = results.magnitude;
    const code = result && !result.ok ? result.code : '';
    const field = result?.field || '';
    return `<section class="almanac-card field-card" aria-labelledby="field-magnitude-title">
      <h3 id="field-magnitude-title">${escapeHTML(choose('星等与辐射流量比', 'Magnitude and flux ratio'))}</h3>
      <form id="field-magnitude-form" class="workflow-controls field-controls" data-field-form="magnitude" novalidate>
        <label for="field-magnitude-m1">${escapeHTML(choose('天体 1 视星等 m₁', 'Object 1 apparent magnitude m₁'))}<input id="field-magnitude-m1" data-field-value="m1" type="number" step="any" inputmode="decimal" value="${escapeHTML(input.m1)}" aria-describedby="field-magnitude-help field-magnitude-error"${invalidAttribute('magnitude', 'm1', code)} /></label>
        <label for="field-magnitude-m2">${escapeHTML(choose('天体 2 视星等 m₂', 'Object 2 apparent magnitude m₂'))}<input id="field-magnitude-m2" data-field-value="m2" type="number" step="any" inputmode="decimal" value="${escapeHTML(input.m2)}" aria-describedby="field-magnitude-help field-magnitude-error"${invalidAttribute('magnitude', 'm2', code)} /></label>
        <span id="field-magnitude-help" class="sr-only">${escapeHTML(choose('星等可正可负；数值越小通常越亮。请使用同一测光波段。', 'Magnitudes may be positive or negative; smaller values are usually brighter. Use the same photometric band.'))}</span>
        <div class="workflow-actions"><button class="button button-primary" type="submit">${escapeHTML(choose('计算流量比', 'Calculate flux ratio'))}</button></div>
      </form>
      <p id="field-magnitude-error" class="field-error" role="alert">${code ? escapeHTML(errorText(code)) : ''}</p>
      <p id="field-magnitude-status" class="field-status" role="status" aria-live="polite"></p>
      <div id="field-magnitude-result" class="field-result" aria-live="polite" aria-atomic="true">${renderResult('magnitude')}</div>
    </section>`;
  }

  function renderParallaxForm() {
    const input = state.parallax;
    const result = results.parallax;
    const code = result && !result.ok ? result.code : '';
    const field = result?.field || '';
    return `<section class="almanac-card field-card" aria-labelledby="field-parallax-title">
      <h3 id="field-parallax-title">${escapeHTML(choose('周年视差与距离', 'Annual parallax and distance'))}</h3>
      <form id="field-parallax-form" class="workflow-controls field-controls" data-field-form="parallax" novalidate>
        <label for="field-parallax-value">${escapeHTML(choose('视差', 'Parallax'))}<input id="field-parallax-value" data-field-value="value" type="number" step="any" inputmode="decimal" value="${escapeHTML(input.value)}" aria-describedby="field-parallax-help field-parallax-error"${invalidAttribute('parallax', 'value', code)} /></label>
        <label for="field-parallax-unit">${escapeHTML(choose('视差单位', 'Parallax unit'))}<select id="field-parallax-unit" data-field-value="unit" aria-describedby="field-parallax-help field-parallax-error"${invalidAttribute('parallax', 'unit', code)}><option value="arcsec"${selected(input.unit, 'arcsec')}>${escapeHTML(choose('角秒 arcsec', 'Arcseconds arcsec'))}</option><option value="mas"${selected(input.unit, 'mas')}>${escapeHTML(choose('毫角秒 mas', 'Milliarcseconds mas'))}</option></select></label>
        <span id="field-parallax-help" class="sr-only">${escapeHTML(choose('视差必须大于 0。100 角秒等于 0.01 秒差距；100 毫角秒等于 10 秒差距。', 'Parallax must be greater than 0. 100 arcseconds gives 0.01 parsec; 100 milliarcseconds gives 10 parsecs.'))}</span>
        <div class="workflow-actions"><button class="button button-primary" type="submit">${escapeHTML(choose('估算距离', 'Estimate distance'))}</button></div>
      </form>
      <p id="field-parallax-error" class="field-error" role="alert">${code ? escapeHTML(errorText(code)) : ''}</p>
      <p id="field-parallax-status" class="field-status" role="status" aria-live="polite"></p>
      <div id="field-parallax-result" class="field-result" aria-live="polite" aria-atomic="true">${renderResult('parallax')}</div>
    </section>`;
  }

  function renderSolarForm() {
    const input = state.solar;
    const result = results.solar;
    const code = result && !result.ok ? result.code : '';
    const field = result?.field || '';
    return `<section class="almanac-card field-card field-solar-card" aria-labelledby="field-solar-title">
      <h3 id="field-solar-title">${escapeHTML(choose('太阳与恒星中天几何', 'Solar and stellar transit geometry'))}</h3>
      <p>${escapeHTML(choose('只计算几何高度和约 4 分钟的每日提前量，不生成民用钟表时刻。', 'Calculates geometric altitude and the roughly 4-minute daily advance only; it does not produce civil-clock times.'))}</p>
      ${solarWarning()}
      <form id="field-solar-form" class="workflow-controls field-controls" data-field-form="solar" novalidate>
        <label for="field-solar-latitude">${escapeHTML(choose('纬度（北正南负，°）', 'Latitude (north +, south −, °)'))}<input id="field-solar-latitude" data-field-value="latitude" type="number" min="-90" max="90" step="any" inputmode="decimal" value="${escapeHTML(input.latitude)}" aria-describedby="field-solar-latitude-help field-solar-error"${invalidAttribute('solar', 'latitude', code)} /></label>
        <span id="field-solar-latitude-help" class="sr-only">${escapeHTML(choose('手动输入 −90° 至 90°；不会自动定位。', 'Manually enter −90° to 90°; location is never read automatically.'))}</span>
        <label for="field-solar-date">${escapeHTML(choose('日期（按 UTC）', 'Date (interpreted as UTC)'))}<input id="field-solar-date" data-field-value="date" type="date" value="${escapeHTML(input.date)}" aria-describedby="field-solar-date-help field-solar-error"${invalidAttribute('solar', 'date', code)} /></label>
        <span id="field-solar-date-help" class="sr-only">${escapeHTML(choose('日期字符串按 UTC 当日 00:00 解析。', 'The date string is parsed as 00:00 UTC.'))}</span>
        <label for="field-solar-ra-hours">${escapeHTML(choose('恒星赤经（小时，0 ≤ RA < 24）', 'Star right ascension (hours, 0 ≤ RA < 24)'))}<input id="field-solar-ra-hours" data-field-value="raHours" type="number" min="0" max="24" step="any" inputmode="decimal" value="${escapeHTML(input.raHours)}" aria-describedby="field-solar-ra-help field-solar-error"${invalidAttribute('solar', 'raHours', code)} /></label>
        <span id="field-solar-ra-help" class="sr-only">${escapeHTML(choose('赤经只用于说明恒星时对应关系；24 小时等同于 0 小时，请输入小于 24。', 'Right ascension only explains the sidereal-time correspondence; 24 hours equals 0 hours, so enter less than 24.'))}</span>
        <div class="workflow-actions"><button class="button button-primary" type="submit">${escapeHTML(choose('计算几何结果', 'Calculate geometry'))}</button></div>
      </form>
      <p id="field-solar-error" class="field-error" role="alert">${code ? escapeHTML(errorText(code)) : ''}</p>
      <p id="field-solar-status" class="field-status" role="status" aria-live="polite"></p>
      <div id="field-solar-result" class="field-result" aria-live="polite" aria-atomic="true">${renderResult('solar')}</div>
    </section>`;
  }

  function renderMarkup() {
    return `<div class="field-tools">
      <p class="scope-note field-general-warning" role="note"><strong>${escapeHTML(choose('重要限制', 'Important limitation'))}</strong> ${escapeHTML(choose('仅供教育与粗略估算，不用于导航、紧急求生、测绘、望远镜自动指向或任何安全关键决策。结果不具导航级精度，也不构成安全观测许可。', 'For education and rough estimates only—not navigation, emergency survival, surveying, automated telescope pointing or any safety-critical decision. Results are not navigation-grade and do not constitute permission to observe safely.'))}</p>
      <p class="fine-print field-offline-note">${escapeHTML(choose('完全离线：不连接后端、不请求网络、不自动读取地理位置。所有输入仅保留在当前页面内存中。', 'Fully offline: no backend, network requests or automatic geolocation. Inputs remain only in this page’s memory.'))}</p>
      <section class="field-estimation" aria-labelledby="field-estimation-title">
        <h3 id="field-estimation-title">${escapeHTML(choose('野外估角卡', 'Field angle-estimation cards'))}</h3>
        <div class="field-estimation-grid">
          <article class="almanac-card field-estimation-card"><h4>${escapeHTML(choose('臂展一拳', 'Fist at arm’s length'))}</h4><p class="field-angle">~10°</p><p>${escapeHTML(choose('手臂向前伸直，握拳，以拳宽估算角距离。', 'Extend your arm forward, make a fist and use its width to estimate angular separation.'))}</p></article>
          <article class="almanac-card field-estimation-card"><h4>${escapeHTML(choose('张开手掌', 'Hand span'))}</h4><p class="field-angle">~15–20°</p><p>${escapeHTML(choose('拇指尖到小指尖的张开距离；手臂伸直、手掌朝向目标。', 'The span from thumb tip to little-finger tip with your arm extended and palm toward the target.'))}</p></article>
          <article class="almanac-card field-estimation-card"><h4>${escapeHTML(choose('小指宽度', 'Little-finger width'))}</h4><p class="field-angle">~1–1.5°</p><p>${escapeHTML(choose('手臂伸直，以小指宽度估算很小的角距离。', 'With your arm extended, use little-finger width to estimate very small angular separations.'))}</p></article>
        </div>
        ${list(limitationText('estimation'))}
      </section>
      <div class="field-tool-grid">${renderPolarisForm()}${renderPointerForm()}${renderMagnitudeForm()}${renderParallaxForm()}${renderSolarForm()}</div>
    </div>`;
  }

  function readFormValues(form, key) {
    const values = { ...state[key] };
    form.querySelectorAll('[data-field-value]').forEach(control => {
      if (control.dataset.fieldValue) values[control.dataset.fieldValue] = control.value;
    });
    return values;
  }

  function captureContainerValues(container) {
    container.querySelectorAll('form[data-field-form]').forEach(form => {
      const key = form.dataset.fieldForm;
      if (state && Object.prototype.hasOwnProperty.call(state, key)) state[key] = readFormValues(form, key);
    });
  }

  function setStatus(key, message) {
    const node = root.document.getElementById(`field-${key}-status`);
    if (node) node.textContent = message;
  }

  function setInvalidState(key, result) {
    const form = root.document.getElementById(`field-${key}-form`);
    if (!form) return;
    const fields = result && !result.ok && result.code === 'identical'
      ? ['startX', 'startY', 'endX', 'endY']
      : [result?.field || ''];
    form.querySelectorAll('[data-field-value]').forEach(control => {
      if (result && !result.ok && fields.includes(control.dataset.fieldValue)) control.setAttribute('aria-invalid', 'true');
      else control.removeAttribute('aria-invalid');
    });
  }

  function renderResultNode(key) {
    const node = root.document.getElementById(`field-${key}-result`);
    if (node) node.innerHTML = renderResult(key);
    const errorNode = root.document.getElementById(`field-${key}-error`);
    if (errorNode) {
      const result = results[key];
      errorNode.textContent = result && !result.ok ? errorText(result.code) : '';
    }
    setInvalidState(key, results[key]);
  }

  function markDirty(key) {
    if (dirty[key]) return;
    dirty[key] = true;
    if (results[key]) {
      setStatus(key, choose('输入已修改；请点击计算以更新结果。', 'Inputs changed; choose Calculate to update the result.'));
    }
  }

  function syncPointerControls() {
    const form = root.document.getElementById('field-pointer-form');
    if (!form) return;
    form.querySelectorAll('[data-field-value]').forEach(control => {
      if (Object.prototype.hasOwnProperty.call(state.pointer, control.dataset.fieldValue)) {
        control.value = state.pointer[control.dataset.fieldValue];
      }
    });
    const source = root.document.getElementById('field-pointer-source');
    const recommendation = root.document.getElementById('field-pointer-recommendation');
    if (source) source.textContent = pointerSource(state.pointer.preset);
    if (recommendation) recommendation.textContent = pointerRecommendation(state.pointer.preset);
  }

  function runCalculation(key) {
    const form = root.document.getElementById(`field-${key}-form`);
    if (!form) return;
    state[key] = readFormValues(form, key);
    const tools = root.LIZZSTAR_TOOLS;
    const result = calculate(key, state[key], tools, root.LIZZSTAR_CONTENT);
    results[key] = { ...result, input: { ...state[key] } };
    dirty[key] = false;
    renderResultNode(key);
    if (result.ok) {
      setStatus(key, choose('已在本机完成估算；请阅读下方限制。', 'Estimated locally; read the limitations below.'));
    } else {
      setStatus(key, choose('请检查输入；结果未更新。', 'Check the inputs; the result was not updated.'));
      const invalid = form.querySelector('[aria-invalid="true"]');
      if (invalid && typeof invalid.focus === 'function') invalid.focus();
    }
  }

  function onSubmit(event) {
    const form = event.target?.closest?.('form[data-field-form]');
    if (!form || !boundContainer?.contains(form)) return;
    event.preventDefault();
    runCalculation(form.dataset.fieldForm);
  }

  function controlContext(target) {
    const control = target?.closest?.('input, select');
    if (!control || !boundContainer?.contains(control)) return null;
    const form = control.closest('form[data-field-form]');
    if (!form || !control.dataset.fieldValue) return null;
    return { control, form, key: form.dataset.fieldForm, field: control.dataset.fieldValue };
  }

  function onInput(event) {
    const context = controlContext(event.target);
    if (!context || !state[context.key]) return;
    state[context.key][context.field] = context.control.value;
    if (context.key === 'pointer' && context.field === 'preset') return;
    markDirty(context.key);
  }

  function onChange(event) {
    const context = controlContext(event.target);
    if (!context || !state[context.key]) return;
    state[context.key][context.field] = context.control.value;
    if (context.key === 'pointer' && context.field === 'preset') {
      state.pointer = applyPointerPreset(state.pointer, state.pointer.preset, root.LIZZSTAR_CONTENT);
      syncPointerControls();
      runCalculation('pointer');
      return;
    }
    if (context.key === 'parallax' && context.field === 'unit' && results.parallax) {
      runCalculation('parallax');
      return;
    }
    markDirty(context.key);
  }

  function bind(container) {
    if (boundContainer === container) return;
    if (boundContainer && handlers) {
      boundContainer.removeEventListener('submit', handlers.submit);
      boundContainer.removeEventListener('input', handlers.input);
      boundContainer.removeEventListener('change', handlers.change);
    }
    handlers = { submit: onSubmit, input: onInput, change: onChange };
    container.addEventListener('submit', handlers.submit);
    container.addEventListener('input', handlers.input);
    container.addEventListener('change', handlers.change);
    boundContainer = container;
  }

  function restoreFocus(active) {
    if (!active?.id) return;
    const node = root.document.getElementById(active.id);
    if (!node || typeof node.focus !== 'function') return;
    node.focus({ preventScroll: true });
    if (typeof active.selectionStart === 'number' && typeof node.setSelectionRange === 'function') {
      try { node.setSelectionRange(active.selectionStart, active.selectionEnd); } catch (_) { /* Date inputs do not expose a text selection. */ }
    }
  }

  function init() {
    if (!root.document) return false;
    if (!state) state = createDefaultState(root.LIZZSTAR_CONTENT);
    const container = root.document.getElementById('field-tools');
    if (!container) return false;
    bind(container);
    return refresh();
  }

  function refresh() {
    if (!root.document) return false;
    const container = root.document.getElementById('field-tools');
    if (!container) return false;
    if (!state) state = createDefaultState(root.LIZZSTAR_CONTENT);
    const active = root.document.activeElement;
    const focus = active && boundContainer?.contains(active)
      ? { id: active.id, selectionStart: active.selectionStart, selectionEnd: active.selectionEnd }
      : null;
    captureContainerValues(container);
    container.innerHTML = renderMarkup();
    bind(container);
    restoreFocus(focus);
    return true;
  }

  const api = Object.freeze({ init, refresh });
  if (typeof window !== 'undefined') window.LIZZ_FIELD_TOOLS = api;
  if (typeof module === 'object' && module.exports) {
    module.exports = Object.freeze({
      init,
      refresh,
      helpers: Object.freeze({
        calculatePolaris,
        calculatePointer,
        calculateMagnitude,
        calculateParallax,
        calculateSolar,
        pointerContext,
        applyPointerPreset,
        createDefaultState,
        errorText,
        limitationText
      })
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
