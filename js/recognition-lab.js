/* 认星实验室：季节几何、遮挡掩膜、连线猜测与导航复核。
   所有计算均在本机进行；星座图只示意形态，不是精确天球投影。 */
(function (root) {
  'use strict';

  const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
  const NARROW_SECTOR_DEGREES = 2;
  const state = {
    listenerMap: new WeakMap(),
    guessId: null,
    guessedEdges: new Map(),
    pendingPoint: null,
    checked: false,
    revealed: false,
    score: null,
    seasonAnchors: [],
    obstructionKey: null,
    obstructionOptionsKey: '',
    obstructionDrag: null,
    obstructionOptionsKey: '',
    comparisonId: 'orion',
    comparisonOptionsKey: '',
    comparisonIntroKey: '',
    seasonIntroKey: '',
    animateGuessEdge: null,
    navigationReview: null
  };

  function documentOrNull() {
    return typeof document === 'undefined' ? null : document;
  }

  function language() {
    const current = root.LIZZ?.language;
    if (current === 'en' || current === 'zh') return current;
    return documentOrNull()?.documentElement?.lang?.toLowerCase().startsWith('en') ? 'en' : 'zh';
  }

  const choose = (zh, en) => language() === 'en' ? en : zh;
  const escapeHTML = (value = '') => String(value).replace(/[&<>'"]/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[char]));
  const esc = escapeHTML;
  const byId = (doc, id) => doc?.getElementById(id) || null;
  const finite = (value, label) => {
    if (value === null || value === undefined || value === '') throw new TypeError(`${label} must be a finite number.`);
    const number = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(number)) throw new TypeError(`${label} must be a finite number.`);
    return number;
  };
  const bounded = (value, label, min, max) => {
    const number = finite(value, label);
    if (number < min || number > max) throw new RangeError(`${label} must be between ${min} and ${max}.`);
    return number;
  };
  const wrap = value => ((value % 360) + 360) % 360;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const numberValue = (node, fallback) => {
    const value = Number(node?.value);
    return Number.isFinite(value) ? value : fallback;
  };
  const edgeKey = (first, second) => JSON.stringify([first, second].sort());
  const pointLabel = index => index < 26 ? String.fromCharCode(65 + index) : `P${index + 1}`;
  const COMPARISON_COLORS = ['#8fd3c7', '#f4d9a6', '#b9ade8', '#e7a4a4', '#8db8e8'];
  const COMPARISONS = [
    {
      id: 'orion',
      groups: [
        { zh: '参宿', en: 'Shen · Three Stars', points: ['betelgeuse', 'bellatrix', 'alnitak', 'alnilam', 'mintaka', 'saiph', 'rigel'], lines: [['betelgeuse', 'bellatrix'], ['betelgeuse', 'alnitak'], ['bellatrix', 'mintaka'], ['alnitak', 'alnilam'], ['alnilam', 'mintaka'], ['alnitak', 'saiph'], ['mintaka', 'rigel'], ['saiph', 'rigel']] },
        { zh: '觜宿', en: 'Zi · Turtle Beak', points: ['meissa'], lines: [] }
      ],
      noteZh: '参宿覆盖猎户座肩、腰带与脚部，觜一则单独立在头部；现代星座边界不会把这两组分开命名。',
      noteEn: 'Shen groups Orion’s shoulders, belt and feet, while Zi stands alone at the head; the modern constellation boundary does not separate these names.'
    },
    {
      id: 'ursa-major',
      groups: [
        { zh: '斗魁', en: 'Doukui · Dipper bowl', points: ['dubhe', 'merak', 'phecda', 'megrez'], lines: [['dubhe', 'merak'], ['merak', 'phecda'], ['phecda', 'megrez'], ['megrez', 'dubhe']] },
        { zh: '斗柄', en: 'Doubing · Dipper handle', points: ['megrez', 'alioth', 'mizar', 'alkaid'], lines: [['megrez', 'alioth'], ['alioth', 'mizar'], ['mizar', 'alkaid']] }
      ],
      noteZh: '北斗七星在两种体系里都是同一组星；中国星官常再分为斗魁与斗柄，现代星座图则通常把七星连成一个北斗。',
      noteEn: 'Both systems use the same seven stars. Chinese asterism teaching often divides the bowl and handle, while a modern constellation figure usually draws one Big Dipper.'
    },
    {
      id: 'cygnus',
      groups: [
        { zh: '天津', en: 'Tianjin · Celestial Ford', points: ['deneb', 'sadr', 'delta-cyg', 'gienah'], lines: [['deneb', 'sadr'], ['sadr', 'delta-cyg'], ['sadr', 'gienah']] },
        { zh: '辇道', en: 'Niandao · Imperial Passage', points: ['albireo'], lines: [] }
      ],
      noteZh: '天津横跨天鹅座亮星，辇道增七另属辇道；右图是常见教学分组，不是唯一历史连线。',
      noteEn: 'Tianjin spans Cygnus’s bright stars, while Albireo belongs to Niandao. The grouping is a teaching aid, not a unique historical line scheme.'
    },
    {
      id: 'scorpius',
      groups: [
        { zh: '房宿', en: 'Fang · Room', points: ['graffias', 'dschubba', 'pi-sco'], lines: [['graffias', 'dschubba'], ['dschubba', 'pi-sco']] },
        { zh: '心宿', en: 'Xin · Heart', points: ['sigma-sco', 'antares'], lines: [['sigma-sco', 'antares']] },
        { zh: '尾宿', en: 'Wei · Tail', points: ['epsilon-sco', 'mu-sco', 'zeta-sco', 'eta-sco', 'theta-sco', 'shaula', 'lesath'], lines: [['epsilon-sco', 'mu-sco'], ['mu-sco', 'zeta-sco'], ['zeta-sco', 'eta-sco'], ['eta-sco', 'theta-sco'], ['theta-sco', 'shaula'], ['shaula', 'lesath']] }
      ],
      noteZh: '房、心、尾三宿把天蝎座头胸与弯尾拆成有名称的区段；西方星座图更强调一整只蝎子的轮廓。',
      noteEn: 'Fang, Xin and Wei name sections of the scorpion’s head, heart and curved tail; the Western figure emphasises one continuous scorpion outline.'
    },
    {
      id: 'taurus',
      groups: [
        { zh: '毕宿', en: 'Bi · Net', points: ['theta-tau', 'lambda-tau', 'aldebaran', 'hyadum'], lines: [['theta-tau', 'lambda-tau'], ['aldebaran', 'theta-tau'], ['aldebaran', 'hyadum']] },
        { zh: '昴宿', en: 'Mao · Pleiades', points: ['alcyone'], lines: [] },
        { zh: '天关', en: 'Tianguan · Celestial Pass', points: ['zeta-tau'], lines: [] },
        { zh: '五车', en: 'Wuche · Five Chariots', points: ['elnath'], lines: [] }
      ],
      noteZh: '毕宿、昴宿、天关与五车把金牛座亮星划入不同星官；现代金牛座图则用角、脸与V形牛头连续连接。',
      noteEn: 'Bi, Mao, Tianguan and Wuche place Taurus’s bright stars in different asterisms; the modern figure connects the horns, face and V-shaped head.'
    }
  ];

  function obstructionDecision(options = {}) {
    if (!options || typeof options !== 'object') throw new TypeError('obstructionDecision needs an options object.');
    const altitude = bounded(options.altitude, 'altitude', -90, 90);
    const height = bounded(options.height, 'height', 0, 90);
    const requestedWidth = bounded(options.width, 'width', 0, 360);
    const width = requestedWidth === 0 ? NARROW_SECTOR_DEGREES : requestedWidth;
    const azimuth = wrap(finite(options.azimuth, 'azimuth'));
    const bearing = wrap(finite(options.bearing, 'bearing'));
    const angularOffset = Math.abs(wrap(azimuth - bearing + 180) - 180);
    const inSector = width >= 360 || angularOffset <= width / 2 + 1e-10;
    let status = 'clear';
    let reasonZh;
    let reasonEn;

    if (altitude <= 0) {
      status = 'below-horizon';
      reasonZh = `目标高度 ${altitude.toFixed(1)}° 位于几何地平线或以下，不评估障碍遮挡。`;
      reasonEn = `The target altitude is ${altitude.toFixed(1)}°, at or below the geometric horizon, so obstruction is not evaluated.`;
    } else if (height > 0 && altitude <= height + 1e-10 && inSector) {
      status = 'blocked';
      reasonZh = `目标方位偏差 ${angularOffset.toFixed(1)}° 落在 ${bearing.toFixed(1)}° 为中心、宽 ${width.toFixed(1)}° 的扇区内，且高度 ${altitude.toFixed(1)}° 未超过障碍高度 ${height.toFixed(1)}°。`;
      reasonEn = `The target is ${angularOffset.toFixed(1)}° from the sector centre at ${bearing.toFixed(1)}° (width ${width.toFixed(1)}°), and its ${altitude.toFixed(1)}° altitude does not exceed the ${height.toFixed(1)}° obstacle height.`;
    } else if (height === 0) {
      reasonZh = '障碍高度为 0°，地平线以上的方向均不被这个掩膜遮挡。';
      reasonEn = 'The obstacle height is 0°, so this mask blocks no above-horizon direction.';
    } else if (!inSector) {
      reasonZh = `目标方位偏差 ${angularOffset.toFixed(1)}° 位于障碍扇区之外，因此不被遮挡。`;
      reasonEn = `The target is ${angularOffset.toFixed(1)}° from the sector centre, outside the obstacle sector, so it is not blocked.`;
    } else {
      reasonZh = `目标高度 ${altitude.toFixed(1)}° 高于障碍高度 ${height.toFixed(1)}°，因此不被遮挡。`;
      reasonEn = `The target altitude of ${altitude.toFixed(1)}° is above the ${height.toFixed(1)}° obstacle height, so it is not blocked.`;
    }

    const labels = {
      blocked: ['遮挡', 'Blocked'],
      clear: ['无遮挡', 'Clear'],
      'below-horizon': ['地平线以下', 'Below horizon']
    }[status];
    const modelZh = '这是高度与方位角构成的均匀扇区掩膜近似，不是地形或建筑测量。';
    const modelEn = 'This is a uniform altitude-and-azimuth sector mask, not a terrain or building survey.';
    const widthZh = requestedWidth === 0 ? '宽度 0° 按中心两侧各 0.5°（总宽 2°）的窄方向扇区处理。' : '';
    const widthEn = requestedWidth === 0 ? 'Width 0° means a narrow directional sector totalling 2° (±0.5°).' : '';

    return {
      status,
      decision: status,
      label: { zh: labels[0], en: labels[1] },
      explanation: {
        zh: `${reasonZh} ${widthZh} ${modelZh}`,
        en: `${reasonEn} ${widthEn} ${modelEn}`
      },
      altitude,
      azimuth,
      bearing,
      height,
      width,
      requestedWidth,
      angularOffset,
      inSector,
      blocked: status === 'blocked',
      model: 'uniform-angular-mask'
    };
  }

  function uniqueEdges(lines) {
    const edges = new Set();
    if (!Array.isArray(lines)) return edges;
    lines.forEach(pair => {
      if (!Array.isArray(pair) || pair.length < 2) return;
      const first = String(pair[0] ?? '').trim();
      const second = String(pair[1] ?? '').trim();
      if (!first || !second || first === second) return;
      edges.add(edgeKey(first, second));
    });
    return edges;
  }

  function scoreGuessedLines(expected, guessed) {
    const expectedSet = uniqueEdges(expected);
    const guessedSet = uniqueEdges(guessed);
    let matched = 0;
    expectedSet.forEach(key => { if (guessedSet.has(key)) matched += 1; });
    return {
      matched,
      expectedCount: expectedSet.size,
      guessedCount: guessedSet.size,
      precision: guessedSet.size ? matched / guessedSet.size : 0,
      recall: expectedSet.size ? matched / expectedSet.size : 0
    };
  }

  function compareGuessedLines(expected, guessed) {
    const expectedSet = uniqueEdges(expected);
    const guessedSet = uniqueEdges(guessed);
    const pair = key => JSON.parse(key);
    return {
      matched: [...expectedSet].filter(key => guessedSet.has(key)).map(pair),
      extra: [...guessedSet].filter(key => !expectedSet.has(key)).map(pair),
      missed: [...expectedSet].filter(key => !guessedSet.has(key)).map(pair)
    };
  }

  function content() {
    return root.LIZZSTAR_CONTENT || root.LIZZSTAR_DATA || {};
  }

  function constellations() {
    return Array.isArray(content().constellations) ? content().constellations.filter(item => item && typeof item === 'object') : [];
  }

  function stars() {
    return Array.isArray(content().stars) ? content().stars.filter(item => item && typeof item === 'object') : [];
  }

  function normalizedDiagram(constellation) {
    const points = [];
    const seen = new Set();
    (Array.isArray(constellation?.stars) ? constellation.stars : []).forEach(point => {
      const id = String(point?.id ?? '').trim();
      const x = Number(point?.x);
      const y = Number(point?.y);
      if (!id || seen.has(id) || !Number.isFinite(x) || !Number.isFinite(y)) return;
      seen.add(id);
      points.push({ ...point, id, x, y });
    });
    const lines = [];
    const lineSeen = new Set();
    (Array.isArray(constellation?.lines) ? constellation.lines : []).forEach(pair => {
      if (!Array.isArray(pair) || pair.length < 2) return;
      const first = String(pair[0] ?? '').trim();
      const second = String(pair[1] ?? '').trim();
      if (!seen.has(first) || !seen.has(second) || first === second) return;
      const key = edgeKey(first, second);
      if (lineSeen.has(key)) return;
      lineSeen.add(key);
      lines.push([first, second]);
    });
    return { points, lines, byId: new Map(points.map(point => [point.id, point])) };
  }

  function seasonKeys(value) {
    const text = String(value || '').toLowerCase();
    const keys = new Set();
    if (/all|全年|circumpolar/.test(text)) SEASONS.forEach(season => keys.add(season));
    if (/spring|春/.test(text)) keys.add('spring');
    if (/summer|夏/.test(text)) keys.add('summer');
    if (/autumn|fall|秋/.test(text)) keys.add('autumn');
    if (/winter|冬/.test(text)) keys.add('winter');
    return keys;
  }

  function hemisphereKey(constellation) {
    const text = `${constellation?.hemisphere || ''} ${constellation?.hemisphereEn || ''}`.toLowerCase();
    if (/south|南/.test(text)) return 'south';
    if (/north|北/.test(text)) return 'north';
    if (/equator|赤道/.test(text)) return 'both';
    return '';
  }

  function selectedValue(id, fallback) {
    const value = byId(documentOrNull(), id)?.value;
    return value || fallback;
  }

  function seasonalRecords(season = selectedValue('recognition-season', 'spring'), hemisphere = selectedValue('recognition-hemisphere', 'north')) {
    const activeSeason = SEASONS.includes(season) ? season : 'spring';
    const activeHemisphere = hemisphere === 'south' ? 'south' : 'north';
    const starMap = new Map(stars().map(star => [star.id, star]));
    return constellations()
      .map((constellation, index) => {
        const skyHemisphere = hemisphereKey(constellation);
        const matchesHemisphere = skyHemisphere === activeHemisphere || skyHemisphere === 'both';
        const matchesSeason = seasonKeys(constellation.season).has(activeSeason) || seasonKeys(constellation.seasonEn).has(activeSeason);
        if (!matchesHemisphere || !matchesSeason) return null;
        const diagram = normalizedDiagram(constellation);
        const anchor = anchorFor(constellation, diagram, starMap);
        return {
          constellation,
          diagram,
          anchor,
          index,
          hasDiagram: diagram.points.length >= 2 && diagram.lines.length > 0,
          hasCoordinates: Boolean(anchor.star && Number.isFinite(anchor.star.ra) && Number.isFinite(anchor.star.dec))
        };
      })
      .filter(Boolean)
      .sort((a, b) => Number(b.hasDiagram) - Number(a.hasDiagram) || Number(b.hasCoordinates) - Number(a.hasCoordinates) || a.index - b.index)
      .slice(0, 8);
  }

  function anchorFor(constellation, diagram, starMap) {
    const ids = [constellation?.brightestStarId, ...diagram.points.map(point => point.starId).filter(Boolean)];
    let star = ids.map(id => starMap.get(id)).find(item => item && Number.isFinite(item.ra) && Number.isFinite(item.dec));
    star = star || ids.map(id => starMap.get(id)).find(Boolean) || null;
    const point = star
      ? diagram.points.find(item => item.starId === star.id || item.id === star.id)
      : diagram.points[0] || null;
    return { star, point, key: star ? `${constellation.id}:${star.id}` : '' };
  }

  function displayName(item, fallback = 'Unknown') {
    if (!item) return fallback;
    const zh = item.name || item.id || fallback;
    const en = item.nameEn || item.latin || item.id || fallback;
    return zh === en ? en : `${zh} / ${en}`;
  }

  function selectedHour() {
    return clamp(numberValue(byId(documentOrNull(), 'recognition-hour'), 22), 18, 30);
  }

  function skyContext() {
    let input = null;
    try {
      if (typeof root.LIZZ_SKY?.getInput === 'function') input = root.LIZZ_SKY.getInput();
    } catch (_) {
      input = null;
    }
    const base = input?.date ? new Date(input.date) : null;
    const validBase = base && !Number.isNaN(base.getTime()) ? base : null;
    const latitude = Number(input?.latitude);
    const longitude = Number(input?.longitude);
    const validCoordinates = Number.isFinite(latitude) && latitude >= -90 && latitude <= 90
      && Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;
    const hour = selectedHour();
    let instant = null;
    if (validBase) {
      instant = new Date(validBase.getFullYear(), validBase.getMonth(), validBase.getDate(), Math.floor(hour) % 24, (hour % 1) * 60, 0, 0);
      instant.setDate(instant.getDate() + Math.floor(hour / 24));
    }
    return {
      input,
      baseDate: validBase,
      date: instant,
      latitude: validCoordinates ? latitude : null,
      longitude: validCoordinates ? longitude : null,
      valid: Boolean(instant && validCoordinates),
      hour
    };
  }

  function horizontalPosition(star, sky) {
    if (!star || !sky.valid || typeof root.LIZZ_ASTRO?.equatorialToHorizontal !== 'function') return null;
    try {
      const position = root.LIZZ_ASTRO.equatorialToHorizontal(star.ra, star.dec, sky.latitude, sky.longitude, sky.date);
      return Number.isFinite(position.altitude) && Number.isFinite(position.azimuth) ? position : null;
    } catch (_) {
      return null;
    }
  }

  function hourText(hour) {
    const minutes = Math.round(hour * 60);
    const day = Math.floor(minutes / 1440);
    const withinDay = minutes % 1440;
    const hh = String(Math.floor(withinDay / 60)).padStart(2, '0');
    const mm = String(withinDay % 60).padStart(2, '0');
    return `${hh}:${mm}${day ? ` · +${day} ${choose('天', 'day')}` : ''}`;
  }

  function momentText(date) {
    if (!date) return choose('不可用', 'Unavailable');
    try {
      return new Intl.DateTimeFormat(language() === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
    } catch (_) {
      return date.toISOString();
    }
  }

  function positionText(position) {
    if (!position) return choose('高度/方位不可用', 'Altitude/azimuth unavailable');
    const direction = typeof root.LIZZ_ASTRO?.directionName === 'function'
      ? root.LIZZ_ASTRO.directionName(position.azimuth, language())
      : '';
    const below = position.altitude <= 0 ? ` · ${choose('地平线以下', 'below horizon')}` : '';
    return `${choose('高度', 'Altitude')} ${position.altitude.toFixed(1)}° · ${choose('方位', 'Azimuth')} ${position.azimuth.toFixed(1)}°${direction ? ` (${direction})` : ''}${below}`;
  }

  const GUIDE_EN = {
    '太阳赤纬近0°、全球昼夜近等长；可用北斗斗口指北，仙后座常与北斗分居北极星两侧。': 'Near the equinox, solar declination is close to 0° and day and night are similar in length. Use the Big Dipper pointers; Cassiopeia often lies on the opposite side of Polaris.',
    '由半人马座α、β连线寻找南十字，再由十字架二指向十字架一并延长4—4.5倍找南天极。': 'Use the Alpha–Beta Centauri line to find the Southern Cross, then extend from Acrux through Gacrux by about 4–4.5 times toward the south celestial pole.',
    '北半球白昼较长、正午太阳较高；夜间仍以斗口延长线指北极星，不能把太阳方位直接当夜间方位。': 'Northern days are longer and the noon Sun is higher. At night, still use the Big Dipper pointer line; the Sun’s daytime bearing is not a night-time bearing.',
    '南半球白昼较短；入夜后沿用南十字与半人马座双星定位，南天极方向仍为正南。': 'Southern days are shorter. After dark, use the Southern Cross and the Alpha–Beta Centauri pair; the south celestial pole still indicates south.',
    '太阳赤纬再次近0°；北斗与仙后座相对北极星的位置随夜晚时刻改变，先认形状再作延长线。': 'Solar declination is again near 0°. The Big Dipper and Cassiopeia change position around Polaris through the night, so identify the shape before extending a pointer.',
    '昼夜近等长；辨认南十字时可用半人马座α、β延长线交叉核对，避免把伪十字当作目标。': 'Day and night are nearly equal. Cross-check the Southern Cross with the Alpha–Beta Centauri extension to avoid mistaking the False Cross.',
    '北半球白昼较短、正午太阳较低；冬季夜晚可用高悬的仙后座辅助寻找北极星。': 'Northern days are shorter and the noon Sun is lower. High Cassiopeia can help locate Polaris on winter nights.',
    '南半球白昼较长、正午太阳较高；夜间用南十字找南天极，必要时以半人马座双星确认星形。': 'Southern days are longer and the noon Sun is higher. At night, use the Southern Cross toward the south celestial pole and confirm the pattern with Alpha–Beta Centauri when needed.',
    '日期为北半球天文季节的近似锚点，南半球季节相反；太阳赤纬不是逐日定值。': 'The date is an approximate northern astronomical-season anchor; southern seasons are opposite, and solar declination varies from day to day.',
    '星座高度、朝向与可见性随纬度、地方时、月相、天气和光害变化。': 'Constellation altitude, direction and visibility vary with latitude, local time, Moon phase, weather and skyglow.',
    '只作认星与学习提示，不替代当日星图、地图或安全导航。': 'These are recognition and learning cues, not a substitute for a current sky chart, map or safety navigation.'
  };

  function guideText(value) {
    return language() === 'en' ? (GUIDE_EN[value] || 'The local season guide has no English translation for this entry; treat it only as a teaching anchor.') : value;
  }

  function schematicDiagram(diagram, intro = false) {
    if (!diagram.points.length) return '';
    const lines = diagram.lines.map(([first, second]) => {
      const a = diagram.byId.get(first);
      const b = diagram.byId.get(second);
      return `<line pathLength="1" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#b9ade8" stroke-width="1.2"/>`;
    }).join('');
    const points = diagram.points.map(point => `<circle cx="${point.x}" cy="${point.y}" r="1.5" fill="#fff0d7"/>`).join('');
    return `<svg class="recognition-season-diagram${intro ? ' is-intro' : ''}" viewBox="-6 -6 112 69" role="img" aria-label="${esc(choose('星座形态示意，不是精确天球投影', 'Schematic constellation pattern, not an accurate sky projection'))}"><title>${esc(choose('仅用于辨认形态', 'Shape recognition only'))}</title><g class="recognition-diagram-lines">${lines}</g><g class="recognition-diagram-stars">${points}</g></svg>`;
  }

  function renderSeason() {
    const container = byId(documentOrNull(), 'recognition-targets');
    const hourOutput = byId(documentOrNull(), 'recognition-hour-value');
    const hour = selectedHour();
    if (hourOutput) hourOutput.textContent = hourText(hour);
    const records = seasonalRecords();
    const sky = skyContext();
    state.seasonAnchors = records
      .filter(item => item.anchor.key && item.anchor.star && Number.isFinite(item.anchor.star.ra) && Number.isFinite(item.anchor.star.dec))
      .map(item => ({ ...item, key: item.anchor.key }));
    if (!container) return;

    const selectedSeason = selectedValue('recognition-season', 'spring');
    const season = SEASONS.includes(selectedSeason) ? selectedSeason : 'spring';
    const hemisphere = selectedValue('recognition-hemisphere', 'north') === 'south' ? 'south' : 'north';
    const seasonIntroKey = `${language()}|${season}|${hemisphere}`;
    const seasonIntro = state.seasonIntroKey !== seasonIntroKey;
    state.seasonIntroKey = seasonIntroKey;
    const guide = Array.isArray(root.LIZZSTAR_TOOLS?.timeSeasonGuide) ? root.LIZZSTAR_TOOLS.timeSeasonGuide.find(item => item?.id === season) : null;
    const guideCue = guide ? (hemisphere === 'south' ? guide.southernSky : guide.northernSky) : '';
    const limitations = Array.isArray(guide?.limitations) ? guide.limitations.map(guideText) : [];
    const context = `<div class="recognition-season-context"><p><strong>${esc(guide ? displayName(guide) : choose('季节指南不可用', 'Season guide unavailable'))}</strong> · ${esc(hemisphere === 'south' ? choose('南半球', 'Southern hemisphere') : choose('北半球', 'Northern hemisphere'))}</p>${guideCue ? `<p>${esc(guideText(guideCue))}</p>` : ''}<p><strong>${esc(choose('计算瞬间', 'Calculation instant'))}:</strong> ${esc(momentText(sky.date))} · ${sky.valid ? `${sky.latitude.toFixed(4)}°, ${sky.longitude.toFixed(4)}°` : esc(choose('请在星空表单提供有效日期与经纬度', 'Enter a valid date and coordinates in the sky form'))}</p><p class="fine-print">${esc(choose('季节沿用目录与指南的北半球教学锚点；南半球季节相反。选择季节不代表这些目标此刻一定可见。', 'Seasons follow the catalogue and guide’s northern teaching anchors; southern seasons are opposite. A season choice does not claim that every target is visible now.'))}</p><p class="fine-print">${esc(choose('时间滑块按设备本地时区，将所选时刻应用到星空表单日期；24:00 与 30:00 分别进入次日 00:00 与 06:00。', 'The slider applies the chosen time to the sky-form calendar date in the device-local time zone; 24:00 and 30:00 mean 00:00 and 06:00 on the next day.'))}</p>${limitations.length ? `<ul class="fine-print">${limitations.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}</div>`;

    if (!records.length) {
      container.innerHTML = `${context}<div class="empty-state">${esc(choose('当前筛选没有可用星座记录。', 'No constellation records match this filter.'))}</div>`;
      return;
    }
    const cards = records.map(item => {
      const position = horizontalPosition(item.anchor.star, sky);
      const cue = language() === 'en' ? (item.constellation.findingEn || item.constellation.featureEn) : (item.constellation.finding || item.constellation.feature);
      return `<article class="recognition-season-card"><div class="recognition-card-heading"><h4>${esc(displayName(item.constellation))}</h4><span>${esc(hemisphere === 'south' ? choose('南天筛选', 'Southern filter') : choose('北天筛选', 'Northern filter'))}</span></div>${schematicDiagram(item.diagram, seasonIntro)}<p>${esc(cue || choose('暂无辨认线索。', 'No finding cue is available.'))}</p><p class="recognition-anchor"><strong>${esc(choose('锚点亮星', 'Anchor star'))}:</strong> ${esc(displayName(item.anchor.star || item.anchor.point, choose('未收录', 'Not catalogued')))}</p><p>${esc(positionText(position))}</p><small>${esc(choose('近似计算 · 形态示意 · 非实时可见性保证', 'Approximate calculation · schematic shape · not a visibility guarantee'))}</small></article>`;
    }).join('');
    container.innerHTML = `${context}<div class="recognition-season-grid">${cards}</div><p class="fine-print">${esc(choose('方位约定：0° 为北，90° 为东，180° 为南，270° 为西。未计入地形、月球、天气、光害与大气消光。', 'Azimuth convention: 0° north, 90° east, 180° south, 270° west. Terrain, Moon, weather, skyglow and atmospheric extinction are excluded.'))}</p>`;
  }

  function obstructionOptions() {
    const signature = `${language()}|${state.seasonAnchors.map(item => item.key).join('|')}`;
    const select = byId(documentOrNull(), 'recognition-obstruction-target');
    if (!select) return;
    if (state.obstructionOptionsKey === signature && select.options.length) return;
    state.obstructionOptionsKey = signature;
    const available = state.seasonAnchors.some(item => item.key === state.obstructionKey);
    if (!available) state.obstructionKey = state.seasonAnchors[0]?.key || null;
    select.replaceChildren();
    if (!state.seasonAnchors.length) {
      const option = documentOrNull().createElement('option');
      option.value = '';
      option.textContent = choose('没有带真实坐标的季节锚点', 'No seasonal anchor with catalogue coordinates');
      option.disabled = true;
      select.append(option);
    } else {
      state.seasonAnchors.forEach(item => {
        const option = documentOrNull().createElement('option');
        option.value = item.key;
        option.textContent = `${displayName(item.constellation)} — ${displayName(item.anchor.star)}`;
        select.append(option);
      });
      select.value = state.obstructionKey || '';
    }
    select.disabled = !state.seasonAnchors.length;
  }

  function obstructionContext() {
    obstructionOptions();
    const selected = byId(documentOrNull(), 'recognition-obstruction-target');
    if (selected?.value) state.obstructionKey = selected.value;
    const item = state.seasonAnchors.find(anchor => anchor.key === state.obstructionKey);
    if (!item) return { item: null };
    const sky = skyContext();
    const position = horizontalPosition(item.anchor.star, sky);
    if (!position) return { item, position: null };
    const height = clamp(numberValue(byId(documentOrNull(), 'recognition-obstruction-height'), 20), 0, 90);
    const bearing = clamp(numberValue(byId(documentOrNull(), 'recognition-obstruction-bearing'), 0), -180, 180);
    const width = clamp(numberValue(byId(documentOrNull(), 'recognition-obstruction-width'), 90), 0, 360);
    let decision = null;
    try { decision = obstructionDecision({ altitude: position.altitude, azimuth: position.azimuth, height, bearing, width }); } catch (_) { decision = null; }
    return { item, sky, position, height, bearing, width, decision };
  }

  function obstructionRectangles(bearing, width) {
    const centre = wrap(bearing);
    if (width >= 360) return [[0, 360]];
    const start = wrap(centre - width / 2);
    const end = wrap(centre + width / 2);
    return start <= end ? [[start, end]] : [[start, 360], [0, end]];
  }

  function renderObstructionResult(context) {
    const result = byId(documentOrNull(), 'recognition-obstruction-result');
    if (!result) return;
    const { item, position, height, bearing, width, decision } = context;
    if (!item) {
      result.innerHTML = `<p>${esc(choose('没有可测试的锚点。请选择有星座记录与真实恒星坐标的季节筛选。', 'No testable anchor is available. Choose a season with constellation records and catalogue star coordinates.'))}</p>`;
      return;
    }
    if (!position || !decision) {
      result.innerHTML = `<p>${esc(choose('锚点高度/方位不可用或参数无效：请检查星空表单的日期、经纬度及遮挡输入。', 'Anchor altitude/azimuth is unavailable or the parameters are invalid: check the sky form and obstruction inputs.'))}</p>`;
      return;
    }
    const lang = language();
    result.innerHTML = `<div class="recognition-obstruction-decision is-${decision.status}"><strong>${esc(decision.label[lang])}</strong><p>${esc(decision.explanation[lang])}</p><p><strong>${esc(displayName(item.constellation))}</strong> · ${esc(displayName(item.anchor.star))}<br>${esc(positionText(position))}<br>${esc(choose('障碍', 'Obstacle'))}: ${height.toFixed(1)}° · ${esc(choose('中心方位', 'Centre bearing'))} ${bearing.toFixed(1)}° · ${esc(choose('角宽', 'Angular width'))} ${width.toFixed(1)}°</p><p class="fine-print">${esc(choose('只模拟从地平线到指定角高度的均匀扇区；不是地形/建筑勘测，也不判断天气或月光。', 'Only a uniform sector from the horizon to the stated angular height is modelled; this is not a terrain/building survey and does not assess weather or moonlight.'))}</p></div>`;
  }

  function renderObstructionDiagram(context) {
    const container = byId(documentOrNull(), 'recognition-obstruction-diagram');
    if (!container) return;
    const { item, position, height, bearing, width, decision } = context;
    if (!item || !position || !decision) {
      container.innerHTML = `<p class="empty-state">${esc(choose('设置有效锚点后显示遮挡示意。', 'Set a valid anchor to show the obstruction schematic.'))}</p>`;
      return;
    }
    const centre = wrap(bearing);
    const effectiveWidth = decision.width;
    const top = 88 - height / 90 * 80;
    const rectangles = obstructionRectangles(centre, effectiveWidth).map(([start, end], index) => {
      const x = start; const w = Math.max(.2, end - start);
      return `<g><rect x="${x.toFixed(2)}" y="${top.toFixed(2)}" width="${w.toFixed(2)}" height="${(88 - top).toFixed(2)}" fill="rgba(231,164,164,.2)" stroke="#e7a4a4" stroke-width=".8" data-obstruction-drag="move"/><rect x="${x.toFixed(2)}" y="${top.toFixed(2)}" width="${w.toFixed(2)}" height="${(88 - top).toFixed(2)}" fill="transparent" data-obstruction-drag="move"><title>${esc(choose('拖动移动障碍扇区', 'Drag to move the obstruction sector'))}</title></rect>${index === 0 ? `<line x1="${centre.toFixed(2)}" y1="${top.toFixed(2)}" x2="${centre.toFixed(2)}" y2="88" stroke="#f4d9a6" stroke-width=".7" stroke-dasharray="2 3" pointer-events="none"/>` : ''}</g>`;
    }).join('');
    const start = wrap(centre - effectiveWidth / 2);
    const end = wrap(centre + effectiveWidth / 2);
    const targetY = position.altitude >= 0 ? 88 - clamp(position.altitude, 0, 90) / 90 * 80 : 94;
    const targetX = wrap(position.azimuth);
    const slider = (mode, x, y, label, min, max, value) => `<g data-obstruction-drag="${mode}" role="slider" tabindex="0" focusable="true" aria-label="${esc(label)}" aria-valuemin="${min}" aria-valuemax="${max}" aria-valuenow="${Number(value).toFixed(1)}"><circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="5.5" fill="#f4d9a6" stroke="#0b1220" stroke-width="1.5"/><title>${esc(label)}</title></g>`;
    container.innerHTML = `<svg class="recognition-obstruction-svg" viewBox="0 0 360 108" role="group" aria-label="${esc(choose('可拖动障碍扇区。方向键调整中心、宽度或高度。', 'Draggable obstruction sector. Use arrow keys to adjust centre, width or height.'))}"><title>${esc(choose('障碍高度与方位示意，不是地形测量', 'Obstruction altitude and bearing schematic, not a terrain survey'))}</title><rect width="360" height="108" fill="#0b1220"/>${[0, 30, 60, 90].map(altitude => { const y = 88 - altitude / 90 * 80; return `<line x1="0" y1="${y}" x2="360" y2="${y}" stroke="rgba(185,173,232,.16)" stroke-width=".6"/><text x="4" y="${y - 3}" fill="#8f9bb0" font-size="7">${altitude}°</text>`; }).join('')}${[0, 90, 180, 270, 360].map(azimuth => `<line x1="${azimuth}" y1="8" x2="${azimuth}" y2="88" stroke="rgba(185,173,232,.1)" stroke-width=".6"/><text x="${azimuth === 0 ? 4 : azimuth === 360 ? 356 : azimuth}" y="103" text-anchor="${azimuth === 0 ? 'start' : azimuth === 360 ? 'end' : 'middle'}" fill="#8f9bb0" font-size="7">${azimuth}°</text>`).join('')}${rectangles}${slider('move', centre, Math.min(86, top + 10), choose('中心方位', 'Centre bearing'), -180, 180, bearing)}${slider('start', start, Math.min(86, top + 10), choose('扇区左边界', 'Sector left edge'), 0, 360, effectiveWidth)}${slider('end', end, Math.min(86, top + 10), choose('扇区右边界', 'Sector right edge'), 0, 360, effectiveWidth)}${slider('height', centre, top, choose('障碍高度', 'Obstacle height'), 0, 90, height)}<g pointer-events="none"><circle cx="${targetX.toFixed(2)}" cy="${targetY.toFixed(2)}" r="4.5" fill="#8fd3c7" stroke="#0b1220" stroke-width="1.4"/><path d="M${targetX.toFixed(2)} ${(targetY - 8).toFixed(2)}l-3 5h6z" fill="#8fd3c7"/><text x="${Math.min(350, targetX + 7).toFixed(2)}" y="${Math.max(12, targetY - 7).toFixed(2)}" fill="#bff0e7" font-size="7">${esc(choose('目标', 'Target'))}</text></g></svg>`;
  }

  function renderObstruction() {
    const context = obstructionContext();
    renderObstructionDiagram(context);
    renderObstructionResult(context);
  }

  function setObstructionInputs(height, bearing, width) {
    const values = { 'recognition-obstruction-height': height, 'recognition-obstruction-bearing': bearing, 'recognition-obstruction-width': width };
    Object.entries(values).forEach(([id, value]) => { const node = byId(documentOrNull(), id); if (node) node.value = Number(value).toFixed(1); });
  }

  function obstructionPointerPosition(event) {
    const scope = event.currentTarget;
    const svg = scope?.closest?.('svg') || scope?.querySelector?.('svg') || event.target.closest?.('svg');
    const rect = svg?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return null;
    return { x: (event.clientX - rect.left) / rect.width * 360, y: (event.clientY - rect.top) / rect.height * 108 };
  }

  function beginObstructionDrag(event) {
    const handle = event.target.closest?.('[data-obstruction-drag]');
    if (!handle || event.isPrimary === false || event.button !== 0) return;
    const context = obstructionContext();
    const point = obstructionPointerPosition(event);
    if (!context.decision || !point) return;
    event.preventDefault();
    const capture = event.currentTarget;
    state.obstructionDrag = {
      mode: handle.dataset.obstructionDrag,
      pointerId: event.pointerId,
      height: context.height,
      bearing: context.bearing,
      width: context.width,
      bearingOffset: wrap(point.x - wrap(context.bearing)),
      pointerHeight: (88 - point.y) / 80 * 90,
      capture
    };
    try { capture.setPointerCapture?.(event.pointerId); } catch (_) {}
    try { handle.focus({ preventScroll: true }); } catch (_) { handle.focus(); }
  }

  function moveObstructionDrag(event) {
    const drag = state.obstructionDrag;
    const point = obstructionPointerPosition(event);
    if (!drag || !point || drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    let { height, bearing, width } = drag;
    if (drag.mode === 'move') bearing = wrap(point.x - drag.bearingOffset + 180) - 180;
    else if (drag.mode === 'start' || drag.mode === 'end') width = Math.abs(wrap(point.x - wrap(bearing) + 180) - 180) * 2;
    else if (drag.mode === 'height') height = drag.height + (88 - point.y) / 80 * 90 - drag.pointerHeight;
    setObstructionInputs(clamp(height, 0, 90), clamp(bearing, -180, 180), clamp(width, 0, 360));
    renderObstruction();
  }

  function endObstructionDrag(event) {
    const drag = state.obstructionDrag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    state.obstructionDrag = null;
    try { if (drag.capture?.hasPointerCapture?.(event.pointerId)) drag.capture.releasePointerCapture(event.pointerId); } catch (_) {}
  }

  function adjustObstructionKeyboard(event) {
    const handle = event.target.closest?.('[data-obstruction-drag]');
    if (!handle || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    const context = obstructionContext();
    if (!context.decision) return;
    event.preventDefault();
    const step = event.shiftKey ? 10 : 1;
    const direction = event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 1 : -1;
    let { height, bearing, width } = context;
    if (handle.dataset.obstructionDrag === 'move') bearing = wrap(bearing + direction * step + 180) - 180;
    else if (handle.dataset.obstructionDrag === 'start' || handle.dataset.obstructionDrag === 'end') width = clamp(width + direction * step * 2, 0, 360);
    else height = clamp(height + direction * step, 0, 90);
    setObstructionInputs(height, bearing, width);
    renderObstruction();
    byId(documentOrNull(), 'recognition-obstruction-diagram')?.querySelector(`[role="slider"][data-obstruction-drag="${handle.dataset.obstructionDrag}"]`)?.focus?.({ preventScroll: true });
  }

  function comparisonRecords() {
    return COMPARISONS.map(pattern => {
      const constellation = constellations().find(item => item.id === pattern.id);
      if (!constellation) return null;
      const diagram = normalizedDiagram(constellation);
      const groups = pattern.groups.map((group, index) => ({
        ...group,
        color: COMPARISON_COLORS[index % COMPARISON_COLORS.length],
        points: group.points.filter(id => diagram.byId.has(id)),
        lines: group.lines.filter(pair => diagram.byId.has(pair[0]) && diagram.byId.has(pair[1]))
      })).filter(group => group.points.length);
      return { pattern, constellation, diagram, groups };
    }).filter(record => record && record.diagram.points.length >= 2 && record.groups.length);
  }

  function comparisonSVG(record, groups, intro, label) {
    const lines = groups.map(group => group.lines.map(pair => {
      const a = record.diagram.byId.get(pair[0]);
      const b = record.diagram.byId.get(pair[1]);
      return `<line pathLength="1" data-comparison-group="${esc(group.en)}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${group.color}" stroke-width="1.35"/>`;
    }).join('')).join('');
    const points = record.diagram.points.map((point, index) => {
      const labelText = pointLabel(index);
      return `<g><circle cx="${point.x}" cy="${point.y}" r="1.9" fill="#fff0d7"/><text x="${point.x + 2.4}" y="${point.y - 2.2}" fill="#8f9bb0" font-size="4.2">${labelText}</text><title>${esc(guessPointName(point, index))}</title></g>`;
    }).join('');
    return `<svg class="recognition-comparison-svg${intro ? ' is-intro' : ''}" viewBox="-6 -6 112 69" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title><g class="recognition-comparison-groups">${lines}</g><g class="recognition-comparison-points">${points}</g></svg>`;
  }

  function comparisonCard(record, groups, title, caption, intro) {
    const legend = groups.map(group => `<span><i style="border-color:${group.color}"></i>${esc(language() === 'en' ? group.en : group.zh)} · ${group.lines.length}</span>`).join('');
    return `<figure class="recognition-comparison-card"><h5>${esc(title)}</h5>${comparisonSVG(record, groups, intro, title)}<div class="recognition-comparison-legend">${legend}</div><figcaption>${esc(caption)}</figcaption></figure>`;
  }

  function renderComparison() {
    const doc = documentOrNull();
    const select = byId(doc, 'recognition-comparison-select');
    const container = byId(doc, 'recognition-comparison-diagrams');
    const note = byId(doc, 'recognition-comparison-note');
    const records = comparisonRecords();
    if (select) {
      if (select.value && records.some(record => record.pattern.id === select.value)) state.comparisonId = select.value;
      const signature = `${language()}|${records.map(item => item.pattern.id).join('|')}`;
      if (state.comparisonOptionsKey !== signature || !select.options.length) {
        state.comparisonOptionsKey = signature;
        select.replaceChildren();
        records.forEach(record => {
          const option = doc.createElement('option');
          option.value = record.pattern.id;
          option.textContent = displayName(record.constellation);
          select.append(option);
        });
      }
      if (!records.some(record => record.pattern.id === state.comparisonId)) state.comparisonId = records[0]?.pattern.id || '';
      select.value = state.comparisonId;
      select.disabled = !records.length;
    }
    if (!container) return;
    const record = records.find(item => item.pattern.id === state.comparisonId) || records[0];
    if (!record) {
      state.comparisonId = '';
      container.innerHTML = `<div class="empty-state">${esc(choose('当前数据没有可用的中西星官对照图。', 'No Western–Chinese comparison diagram is available in the current data.'))}</div>`;
      if (note) note.textContent = '';
      return;
    }
    state.comparisonId = record.pattern.id;
    const introKey = `${language()}|${record.pattern.id}`;
    const intro = state.comparisonIntroKey !== introKey;
    state.comparisonIntroKey = introKey;
    const western = [{ zh: '现代星座认星线', en: 'Modern constellation lines', color: COMPARISON_COLORS[0], lines: record.diagram.lines, points: record.diagram.points.map(point => point.id) }];
    container.innerHTML = `${comparisonCard(record, western, choose('西方星座常见认星线', 'Western constellation teaching lines'), choose('用连续轮廓帮助辨认整个星座。', 'A continuous outline helps recognise the whole constellation.'), intro)}${comparisonCard(record, record.groups, choose('中国星官常见教学分组', 'Chinese asterism teaching groups'), choose('颜色区分星官；数字为连线数量，单星组也保留。', 'Colours distinguish asterisms; numbers count lines, and single-star groups remain visible.'), intro)}`;
    if (note) note.textContent = `${choose('两侧星点完全相同，只改变分组与叙事边界；连线是常见教学辅助，不对应唯一历史星官界线。', 'Both sides use exactly the same points; only the grouping and narrative boundary change. These are common teaching lines, not a unique historical asterism scheme.')} ${language() === 'en' ? record.pattern.noteEn : record.pattern.noteZh}`;
  }

  function guessCandidates() {
    return constellations().map(constellation => ({ constellation, diagram: normalizedDiagram(constellation) }))
      .filter(item => item.diagram.points.length >= 4 && item.diagram.lines.length >= 3);
  }

  function resetGuessState() {
    state.guessedEdges = new Map();
    state.pendingPoint = null;
    state.checked = false;
    state.revealed = false;
    state.score = null;
    state.animateGuessEdge = null;
  }

  function ensureGuess() {
    const candidates = guessCandidates();
    if (candidates.some(item => item.constellation.id === state.guessId)) return;
    const preferred = new Set(seasonalRecords().map(item => item.constellation.id));
    const next = candidates.find(item => preferred.has(item.constellation.id)) || candidates[0] || null;
    state.guessId = next?.constellation.id || null;
    resetGuessState();
  }

  function currentGuess() {
    return guessCandidates().find(item => item.constellation.id === state.guessId) || null;
  }

  function guessPointName(point, index) {
    return language() === 'en'
      ? (point?.nameEn || point?.name || `Point ${pointLabel(index)}`)
      : (point?.name || point?.nameEn || `星点 ${pointLabel(index)}`);
  }

  function renderGuessSVG(item) {
    const container = byId(documentOrNull(), 'recognition-guess-diagram');
    if (!container) return;
    if (!item) {
      container.innerHTML = `<p class="empty-state">${esc(choose('没有至少 4 个星点和 3 条连线的可用星座图。', 'No constellation diagram has at least four points and three lines.'))}</p>`;
      return;
    }
    const { diagram } = item;
    const pointIndex = new Map(diagram.points.map((point, index) => [point.id, index]));
    const feedback = state.checked ? compareGuessedLines(diagram.lines, [...state.guessedEdges.values()]) : { matched: [], extra: [], missed: [] };
    const keySet = pairs => new Set(pairs.map(pair => edgeKey(pair[0], pair[1])));
    const matchedKeys = keySet(feedback.matched);
    const extraKeys = keySet(feedback.extra);
    const missedKeys = keySet(feedback.missed);
    const pointsFor = pairs => new Set(pairs.flat());
    const hitPoints = pointsFor(feedback.matched);
    const missedPoints = new Set([...pointsFor(feedback.extra), ...pointsFor(feedback.missed)]);
    const animateKey = state.animateGuessEdge;
    state.animateGuessEdge = null;
    const line = (pair, className, key) => {
      const a = diagram.byId.get(pair[0]);
      const b = diagram.byId.get(pair[1]);
      const answer = className === 'recognition-guess-answer-edge';
      const status = answer ? (missedKeys.has(key) ? 'is-missed' : 'is-matched') : (matchedKeys.has(key) ? 'is-matched' : extraKeys.has(key) ? 'is-extra' : '');
      const animated = !answer && animateKey === key ? ' is-new' : '';
      return `<line class="${className} ${status}${animated}" data-guess-edge="${esc(key)}" pathLength="1" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${answer ? '#8fd3c7' : '#f4d9a6'}" stroke-width="1.1"${answer ? ' stroke-dasharray="2.5 1.5"' : ''}/>`;
    };
    const guessed = [...state.guessedEdges.values()].map(pair => line(pair, 'recognition-guess-edge', edgeKey(pair[0], pair[1]))).join('');
    const answers = state.checked ? diagram.lines.map(pair => line(pair, 'recognition-guess-answer-edge', edgeKey(pair[0], pair[1]))).join('') : '';
    const points = diagram.points.map((point, index) => {
      const label = pointLabel(index);
      const selected = state.pendingPoint === point.id;
      const title = state.revealed ? guessPointName(point, index) : `${choose('星点', 'Point')} ${label}`;
      const pointStatus = missedPoints.has(point.id) ? 'is-missed' : hitPoints.has(point.id) ? 'is-hit' : '';
      return `<g class="recognition-guess-point" data-guess-point="${esc(point.id)}" role="button" tabindex="0" focusable="true" aria-label="${esc(`${choose('星点', 'Point')} ${label}`)}" aria-pressed="${selected}"><title>${esc(title)}</title><circle class="recognition-guess-focus" cx="${point.x}" cy="${point.y}" r="6.5" fill="none" stroke="#f4d9a6" stroke-width="1.2" opacity="${selected ? 1 : 0}"/><circle class="recognition-guess-hit" cx="${point.x}" cy="${point.y}" r="5" fill="transparent"/><circle class="recognition-guess-visible ${pointStatus}" cx="${point.x}" cy="${point.y}" r="2.4" fill="#fff0d7"/></g>`;
    }).join('');
    container.innerHTML = `<svg class="recognition-guess-svg" viewBox="-8 -8 116 73" role="group" aria-label="${esc(choose('无标签星点连线猜测图。点击或按回车/空格选择两点。仅为形态示意，不是精确天球投影。', 'Unlabelled point-line guessing diagram. Select two points by click or Enter/Space. Schematic shape only, not an accurate sky projection.'))}"><title>${esc(choose('认星连线练习 · 示意', 'Constellation-line practice · schematic'))}</title><g class="recognition-guess-answer-lines">${answers}</g><g class="recognition-guess-lines">${guessed}</g><g class="recognition-guess-points">${points}</g></svg>`;
  }

  function findGuessNode(container, attribute, id) {
    if (!container || !id) return null;
    return [...container.querySelectorAll(`[${attribute}]`)].find(node => node.getAttribute(attribute) === id) || null;
  }

  function renderGuess() {
    ensureGuess();
    const item = currentGuess();
    const doc = documentOrNull();
    const activePoint = doc?.activeElement?.dataset?.guessPoint || null;
    const activeChoice = doc?.activeElement?.dataset?.guessChoice || null;
    const choices = byId(doc, 'recognition-guess-choices');
    const check = byId(doc, 'recognition-guess-check');
    const reset = byId(doc, 'recognition-guess-reset');
    renderGuessSVG(item);
    if (choices) {
      if (!item) {
        choices.innerHTML = `<p class="empty-state">${esc(choose('连线猜测暂不可用。', 'Line guessing is unavailable.'))}</p>`;
      } else {
        const buttons = item.diagram.points.map((point, index) => {
          const label = pointLabel(index);
          return `<button class="recognition-guess-point-choice" type="button" data-guess-choice="${esc(point.id)}" aria-pressed="${state.pendingPoint === point.id}">${esc(`${choose('星点', 'Point')} ${label}`)}</button>`;
        }).join('');
        choices.innerHTML = `<div class="recognition-guess-actions"><button type="button" data-guess-new>${esc(choose('换一个无标签图形', 'Another unlabelled pattern'))}</button></div><div class="recognition-guess-point-choices">${buttons}</div><p class="fine-print">${esc(choose('依次选择两点添加边；再次选择同一对可删除。字母只标识星点，不显示恒星名。', 'Select two points to add an edge; select the same pair again to remove it. Letters identify points without revealing star names.'))}</p>`;
      }
    }
    if (check) check.disabled = !item;
    if (reset) reset.disabled = !item;
    const result = byId(doc, 'recognition-guess-result');
    if (result) {
      if (!item) {
        result.innerHTML = '';
      } else if (!state.checked && !state.revealed) {
        result.innerHTML = `<p>${esc(choose('添加至少一条猜测连线后即可核对。', 'Add at least one guessed edge before checking.'))}</p>`;
      } else {
        const score = state.score;
        const scoreText = state.checked && score
          ? `<p class="recognition-guess-score-summary"><strong>${esc(choose('匹配', 'Matched'))} ${score.matched}/${score.expectedCount}</strong> · ${esc(choose('猜边数', 'Guessed'))} ${score.guessedCount} · ${esc(choose('精确率', 'Precision'))} ${Math.round(score.precision * 100)}% · ${esc(choose('召回率', 'Recall'))} ${Math.round(score.recall * 100)}%</p>`
          : '';
        const reveal = state.checked && !state.revealed
          ? `<button type="button" data-guess-reveal>${esc(choose('显示星点名称', 'Reveal point names'))}</button>`
          : '';
        const feedback = state.checked ? compareGuessedLines(item.diagram.lines, [...state.guessedEdges.values()]) : { matched: [], extra: [], missed: [] };
        const pointIndex = new Map(item.diagram.points.map((point, i) => [point.id, i]));
        const pairText = pair => `${pointLabel(pointIndex.get(pair[0]))}—${pointLabel(pointIndex.get(pair[1]))}`;
        const feedbackList = pairs => pairs.length ? `<ul>${pairs.map(pair => `<li>${esc(pairText(pair))}</li>`).join('')}</ul>` : `<p>${esc(choose('无', 'None'))}</p>`;
        const legend = state.checked ? `<div class="recognition-guess-legend" aria-label="${esc(choose('猜线反馈图例', 'Guess feedback legend'))}"><span><i></i>${esc(choose('命中', 'Matched'))}</span><span><i class="is-extra"></i>${esc(choose('多连', 'Extra'))}</span><span><i class="is-missed"></i>${esc(choose('漏连', 'Missed'))}</span></div>` : '';
        const feedbackCards = state.checked ? `<div class="recognition-guess-feedback"><article><h5>${esc(choose('命中连线', 'Matched edges'))} · ${feedback.matched.length}</h5>${feedbackList(feedback.matched)}</article><article><h5>${esc(choose('多连连线', 'Extra edges'))} · ${feedback.extra.length}</h5>${feedbackList(feedback.extra)}</article><article><h5>${esc(choose('漏连连线', 'Missed edges'))} · ${feedback.missed.length}</h5>${feedbackList(feedback.missed)}</article></div>` : '';
        let answer = '';
        if (state.revealed) {
          const pairs = item.diagram.lines.map(pair => {
            const a = item.diagram.byId.get(pair[0]);
            const b = item.diagram.byId.get(pair[1]);
            return `<li>${pointLabel(pointIndex.get(pair[0]))} (${esc(guessPointName(a, pointIndex.get(pair[0])))}) — ${pointLabel(pointIndex.get(pair[1]))} (${esc(guessPointName(b, pointIndex.get(pair[1])))})</li>`;
          }).join('');
          answer = `<h4>${esc(displayName(item.constellation))}</h4><p>${esc(choose('虚线为答案连线；以下列表显示星点名称。', 'Dashed lines are answer edges; the list below reveals point names.'))}</p><ul>${pairs}</ul>`;
        }
        result.innerHTML = `<div class="recognition-guess-score">${scoreText}${reveal}</div>${legend}${feedbackCards}${answer}`;
      }
    }
    if (activePoint && item?.diagram.byId.has(activePoint)) focusGuessPoint(activePoint);
    else if (activeChoice && item?.diagram.byId.has(activeChoice)) findGuessNode(choices, 'data-guess-choice', activeChoice)?.focus();
  }

  function focusGuessPoint(id) {
    const doc = documentOrNull();
    const point = findGuessNode(byId(doc, 'recognition-guess-diagram'), 'data-guess-point', id);
    if (!point) return;
    try { point.focus({ preventScroll: true }); } catch (_) { point.focus(); }
    point.querySelector('.recognition-guess-focus')?.setAttribute('opacity', '1');
  }

  function toggleGuessPoint(id, focus = true) {
    const item = currentGuess();
    if (!item?.diagram.byId.has(id)) return;
    if (!state.pendingPoint) state.pendingPoint = id;
    else if (state.pendingPoint === id) state.pendingPoint = null;
    else {
      const pair = [state.pendingPoint, id];
      const key = edgeKey(pair[0], pair[1]);
      if (state.guessedEdges.has(key)) state.guessedEdges.delete(key);
      else {
        state.guessedEdges.set(key, pair);
        state.animateGuessEdge = key;
      }
      state.pendingPoint = null;
      state.checked = false;
      state.revealed = false;
      state.score = null;
    }
    renderGuess();
    if (focus) focusGuessPoint(id);
  }

  function checkGuess() {
    const item = currentGuess();
    if (!item) return;
    if (!state.guessedEdges.size) {
      state.checked = false;
      state.score = null;
      const result = byId(documentOrNull(), 'recognition-guess-result');
      if (result) result.innerHTML = `<p>${esc(choose('请先选择两颗星点，添加至少一条猜测连线。', 'Select two points to add at least one guessed edge first.'))}</p>`;
      return;
    }
    state.score = scoreGuessedLines(item.diagram.lines, [...state.guessedEdges.values()]);
    state.checked = true;
    renderGuess();
  }

  function nextGuess() {
    const candidates = guessCandidates();
    if (!candidates.length) return;
    const index = candidates.findIndex(item => item.constellation.id === state.guessId);
    state.guessId = candidates[(index + 1) % candidates.length].constellation.id;
    resetGuessState();
    renderGuess();
  }

  const NAV_EN = {
    '找到北斗斗口的天璇与天枢。': 'Identify Merak and Dubhe at the lip of the Big Dipper’s bowl.',
    '由天璇指向天枢，延长约5倍。': 'Point from Merak toward Dubhe and extend the line about five times its length.',
    '在延长线附近找到北极星；面向北极星即大致面北，右手东、左手西、背后南。': 'Find Polaris near the extension. Facing it gives approximate north: east is to your right, west to your left, and south behind you.',
    '面向北极星即大致面北，右手东、左手西、背后南。': 'Facing Polaris gives approximate north: east is to your right, west to your left, and south behind you.',
    '沿天璇→天枢延长约5倍找北极星，面向它为北。': 'Extend Merak → Dubhe about five times to find Polaris; face it for north.',
    '沿王良四→王良一延长找北极星，面向它为北。': 'Extend Schedar → Caph to find Polaris; face it for north.',
    '北斗可能部分位于地平线下；确认斗口两星后再延长。': 'Part of the Big Dipper may be below the horizon; confirm both bowl-pointer stars before extending the line.',
    '认出仙后座的W或M形，定位王良四（Schedar, α）与王良一（Caph, β）。': 'Recognise Cassiopeia’s W or M and locate Schedar (Alpha) and Caph (Beta).',
    '由王良四穿过王良一延长约1倍，在北天极附近找北极星。': 'Extend from Schedar through Caph by roughly one more segment and look for Polaris near the north celestial pole.',
    '仙后座会随夜晚时刻旋转成W或M，须按星名而非画面左右判断；该指向不如北斗指针直观。': 'Cassiopeia rotates between W and M during the night; use star names rather than screen-left/right. Its pointer is less intuitive than the Big Dipper’s.',
    '暂无可用的北斗或仙后座指针：以校正后的指南针面向真北。': 'No usable Big Dipper or Cassiopeia pointer is available; face true north with a declination-corrected compass.',
    '用地图或GNSS确认当前位置与朝向。': 'Confirm your position and bearing with a map or GNSS.',
    '若有指南针，红针指磁北；校正当地磁偏角后面向真北。': 'A compass’s red needle points to magnetic north; correct for local magnetic declination before facing true north.',
    '面北时右手东、左手西、背后南；无仪器时不要凭单颗亮星定向。': 'Facing north, east is right, west left and south behind. Without instruments, never take a bearing from one bright star.',
    '磁北与真北可能相差数度，需校正磁偏角。': 'Magnetic and true north can differ by several degrees; magnetic declination must be corrected.',
    '云层、山地、城市峡谷和附近铁器会影响指南针；这是低置信度备用方案。': 'Cloud, terrain, urban canyons and nearby iron can affect a compass; this is a low-confidence fallback.',
    '先由半人马座α→β延长线核对南十字的位置。': 'First extend the Alpha → Beta Centauri line to cross-check the Southern Cross’s position.',
    '找到南十字的十字架二（Acrux）与十字架一（Gacrux）。': 'Identify Acrux and Gacrux in the Southern Cross.',
    '由十字架二指向十字架一，延长4—4.5倍到南天极附近。': 'Point from Acrux through Gacrux and extend 4–4.5 times toward the south celestial pole.',
    '从该点垂直向地平线落下视线即为南；面南时左手东、右手西、背后北。': 'Drop a vertical line from that point to the horizon for south. Facing south, east is left, west right and north behind.',
    '沿十字架二→十字架一延长4—4.5倍，交点垂直向下为南。': 'Extend Acrux → Gacrux by 4–4.5 times; the vertical direction below the intersection is south.',
    '南天极较暗，必须靠几何交点而非寻找一颗“南极星”；注意伪十字。': 'The south celestial pole is faint: use the geometric intersection, not a supposed “south star”, and beware the False Cross.',
    '连接半人马座α与β，由α向β一侧延长。': 'Join Alpha and Beta Centauri and extend from Alpha toward Beta.',
    '在延长线附近寻找南十字，再用十字架二→十字架一延长4—4.5倍。': 'Find the Southern Cross near the extension, then extend Acrux → Gacrux by 4–4.5 times.',
    '把南天极交点垂直落到地平线，面向该方向为南；若十字被遮挡，先用地图或指南针核准。': 'Drop the south-pole intersection vertically to the horizon and face that direction. If the Cross is obscured, verify with a map or compass.',
    '沿半人马座α→β找南十字，再以十字指针定南。': 'Use Alpha → Beta Centauri to find the Southern Cross, then use the Cross pointers for south.',
    '半人马双星连线用于找南十字，并非直接指向正南；看不见十字时不能把延长线当作精确南方。': 'The Alpha–Beta Centauri line locates the Cross; it does not point directly south. Without the Cross, do not treat that extension as precise south.',
    '暂无可用的南十字或半人马双星：以校正后的指南针面向真南。': 'No usable Southern Cross or Alpha–Beta Centauri cue is available; face true south with a declination-corrected compass.',
    '用指南针红针定向磁北，其反向为磁南；校正磁偏角后面向真南。': 'Use the red needle for magnetic north and its reverse for magnetic south; correct magnetic declination before facing true south.',
    '面南时左手东、右手西、背后北；无仪器时不要凭单颗亮星定向。': 'Facing south, east is left, west right and north behind. Without instruments, never take a bearing from one bright star.',
    '指南针红针仍指磁北，南方取其反向；磁偏角必须校正。': 'The red needle still indicates magnetic north; south is its reverse, and magnetic declination must be corrected.',
    '一拳约10°只适合臂展与手部比例相近的粗估，个体差异可达数度。': 'A fist spans roughly 10° only as a rough estimate for similar arm length and hand proportions; individual differences can be several degrees.',
    '纬度粗估为北极星高度；北极星绕北天极转动，修正量随时间在约 ±0.75° 内变化，因此结果给范围而非单一精密值。': 'Latitude is roughly estimated from Polaris’s altitude. Polaris circles the north celestial pole with a time-varying offset of about ±0.75°, so a range is appropriate rather than one precise value.',
    '仅适用于北半球认星；地平线遮挡、折射、眼高与气压未计入，赤道附近不宜使用。': 'For northern-hemisphere recognition only. Horizon obstruction, refraction, eye height and pressure are excluded; it is unsuitable near the equator.',
    '这是二维投影点的几何延长，不是球面天体坐标的精密解算；画面旋转或投影畸变会改变交点。': 'This is a geometric extension of two projected points, not a precise spherical-coordinate solution; image rotation or projection distortion changes the intersection.',
    '延长线只指向目标附近，不能保证目标一定可见；需结合地平线、天气、月相与光害判断。': 'The extension points only near the target and cannot guarantee visibility; consider the horizon, weather, Moon phase and skyglow.',
    '北斗约5倍指向北极星附近；南十字4—4.5倍指向南天极附近，南天极没有一等亮星作直接标志。': 'The Big Dipper’s roughly 5× extension points near Polaris; the Southern Cross’s 4–4.5× extension points near the south celestial pole, which has no bright first-magnitude marker.'
  };

  function navText(value, kind = 'step') {
    if (language() !== 'en') return String(value || '');
    const text = String(value || '');
    if (!/[\u3400-\u9fff]/.test(text)) return text;
    if (NAV_EN[text]) return NAV_EN[text];
    if (kind === 'limitation') return 'This limitation has no local English translation. Treat the cue as approximate and verify with a map/GNSS or declination-corrected compass.';
    if (kind === 'conclusion') return 'The local tool returned an untranslated conclusion. Do not infer a bearing from one star; use a map/GNSS or declination-corrected compass.';
    return 'The local tool returned an untranslated step. Do not infer a bearing from one star; use a map/GNSS or declination-corrected compass.';
  }

  function navigationInputs() {
    const doc = documentOrNull();
    const hemisphere = selectedValue('recognition-nav-hemisphere', 'north') === 'south' ? 'south' : 'north';
    return {
      hemisphere,
      hasBigDipper: Boolean(byId(doc, 'recognition-nav-bigdipper')?.checked),
      hasCassiopeia: Boolean(byId(doc, 'recognition-nav-cassiopeia')?.checked),
      hasSouthernCross: Boolean(byId(doc, 'recognition-nav-southerncross')?.checked),
      hasAlphaBetaCentauri: Boolean(byId(doc, 'recognition-nav-centauri')?.checked)
    };
  }

  function reviewNavigation() {
    const inputs = navigationInputs();
    const key = JSON.stringify(inputs);
    let result = null;
    let unavailable = false;
    try {
      if (typeof root.LIZZSTAR_TOOLS?.navigationDecision !== 'function') throw new Error('Navigation tool unavailable.');
      result = root.LIZZSTAR_TOOLS.navigationDecision(inputs);
    } catch (_) {
      unavailable = true;
    }
    state.navigationReview = { key, inputs, result, unavailable };
    renderNavigation();
  }

  function renderNavigation() {
    const container = byId(documentOrNull(), 'recognition-review-result');
    if (!container) return;
    const inputs = navigationInputs();
    const key = JSON.stringify(inputs);
    const review = state.navigationReview;
    if (!review || review.key !== key) {
      container.innerHTML = `<p>${esc(choose('选择半球与实际看到的星群，然后运行导航方法复核。只有当前半球的线索会参与决策。', 'Choose a hemisphere and the cues you can actually see, then run the navigation-method review. Only cues for the selected hemisphere are used.'))}</p>`;
      return;
    }
    if (review.unavailable || !review.result) {
      container.innerHTML = `<section class="recognition-nav-review"><h4>${esc(choose('导航工具不可用 · 备用方案', 'Navigation tool unavailable · fallback'))}</h4><p><strong>${esc(choose('低置信度', 'Low confidence'))}</strong></p><ol><li>${esc(choose('使用地图或 GNSS 确认位置与朝向。', 'Confirm position and bearing with a map or GNSS.'))}</li><li>${esc(choose('使用经过当地磁偏角校正的指南针；无仪器时不要凭单颗亮星定向。', 'Use a compass corrected for local magnetic declination; without instruments, never take a bearing from one bright star.'))}</li></ol><p class="fine-print">${esc(choose('云层、地形、城市环境与铁器可能影响指南针；这是学习复核，不是安全导航保证。', 'Cloud, terrain, urban environments and iron can affect a compass; this is a learning review, not a safety-navigation guarantee.'))}</p></section>`;
      return;
    }
    const result = review.result;
    const confidence = result.confidence === 'low' ? choose('低置信度', 'Low confidence') : choose('近似置信度', 'Approximate confidence');
    const targetLabels = {
      Polaris: ['北极星', 'Polaris'],
      'South celestial pole': ['南天极', 'South celestial pole'],
      'Southern Cross, then south celestial pole': ['南十字，再到南天极', 'Southern Cross, then south celestial pole'],
      'True north': ['真北', 'True north'],
      'True south': ['真南', 'True south']
    };
    const target = targetLabels[result.target];
    const targetText = target ? target[language() === 'en' ? 1 : 0] : navText(result.target, 'conclusion');
    const steps = (Array.isArray(result.steps) ? result.steps : []).map(step => `<li>${esc(navText(step, 'step'))}</li>`).join('');
    const limitations = (Array.isArray(result.limitations) ? result.limitations : []).map(item => `<li>${esc(navText(item, 'limitation'))}</li>`).join('');
    const safetyZh = '这些星群只能给近似方向；请用地图/GNSS 或经磁偏角校正的指南针复核，不要凭单颗亮星定向。';
    const safetyEn = 'These cues give only an approximate direction. Cross-check with a map/GNSS or declination-corrected compass; never rely on one bright star.';
    container.innerHTML = `<section class="recognition-nav-review"><h4>${esc(choose('导航方法复核', 'Navigation-method review'))} · ${esc(inputs.hemisphere === 'north' ? choose('北半球', 'Northern hemisphere') : choose('南半球', 'Southern hemisphere'))}</h4><p><strong>${esc(confidence)}</strong> · ${esc(choose('目标', 'Target'))}: ${esc(targetText)}</p><p>${esc(navText(result.conclusion, 'conclusion'))}</p><ol>${steps}</ol><h5>${esc(choose('限制与失效条件', 'Limitations and failure conditions'))}</h5><ul>${limitations}<li>${esc(language() === 'en' ? safetyEn : safetyZh)}</li></ul></section>`;
  }

  function listen(node, type, handler, options) {
    if (!node) return;
    let events = state.listenerMap.get(node);
    if (!events) {
      events = new Set();
      state.listenerMap.set(node, events);
    }
    if (events.has(type)) return;
    events.add(type);
    node.addEventListener(type, handler, options);
  }

  function attachListeners() {
    const doc = documentOrNull();
    if (!doc) return;
    listen(doc, 'lizz:language', refresh);
    ['recognition-season', 'recognition-hemisphere'].forEach(id => listen(byId(doc, id), 'change', refresh));
    listen(byId(doc, 'recognition-hour'), 'input', refresh);
    listen(byId(doc, 'recognition-obstruction-target'), 'change', renderObstruction);
    ['recognition-obstruction-height', 'recognition-obstruction-bearing', 'recognition-obstruction-width'].forEach(id => listen(byId(doc, id), 'input', renderObstruction));
    const obstructionDiagram = byId(doc, 'recognition-obstruction-diagram');
    listen(obstructionDiagram, 'pointerdown', beginObstructionDrag, { passive: false });
    listen(obstructionDiagram, 'pointermove', moveObstructionDrag, { passive: false });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => listen(obstructionDiagram, type, endObstructionDrag));
    listen(obstructionDiagram, 'keydown', adjustObstructionKeyboard);
    listen(byId(doc, 'recognition-comparison-select'), 'change', renderComparison);
    listen(byId(doc, 'recognition-guess-check'), 'click', checkGuess);
    listen(byId(doc, 'recognition-guess-reset'), 'click', () => { resetGuessState(); renderGuess(); });
    const choices = byId(doc, 'recognition-guess-choices');
    listen(choices, 'click', event => {
      const target = event.target.closest?.('[data-guess-point], [data-guess-choice]');
      if (target?.dataset.guessPoint || target?.dataset.guessChoice) toggleGuessPoint(target.dataset.guessPoint || target.dataset.guessChoice);
      else if (event.target.closest?.('[data-guess-new]')) nextGuess();
    });
    const diagram = byId(doc, 'recognition-guess-diagram');
    listen(diagram, 'click', event => {
      const point = event.target.closest?.('[data-guess-point]');
      if (point?.dataset.guessPoint) toggleGuessPoint(point.dataset.guessPoint);
    });
    listen(diagram, 'keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const point = event.target.closest?.('[data-guess-point]');
      if (!point?.dataset.guessPoint) return;
      event.preventDefault();
      toggleGuessPoint(point.dataset.guessPoint);
    });
    listen(diagram, 'focusin', event => {
      const point = event.target.closest?.('[data-guess-point]');
      point?.querySelector('.recognition-guess-focus')?.setAttribute('opacity', '1');
    });
    listen(diagram, 'focusout', event => {
      const point = event.target.closest?.('[data-guess-point]');
      if (point) point.querySelector('.recognition-guess-focus')?.setAttribute('opacity', state.pendingPoint === point.dataset.guessPoint ? '1' : '0');
    });
    const guessResult = byId(doc, 'recognition-guess-result');
    listen(guessResult, 'click', event => {
      if (!event.target.closest?.('[data-guess-reveal]')) return;
      state.revealed = true;
      renderGuess();
    });
    listen(byId(doc, 'recognition-review-button'), 'click', reviewNavigation);
    ['recognition-nav-hemisphere', 'recognition-nav-bigdipper', 'recognition-nav-cassiopeia', 'recognition-nav-southerncross', 'recognition-nav-centauri'].forEach(id => listen(byId(doc, id), 'change', renderNavigation));
    const skyForm = byId(doc, 'sky-form');
    listen(skyForm, 'input', refresh);
    listen(skyForm, 'change', refresh);
  }

  function statusMessage() {
    const doc = documentOrNull();
    const missing = [];
    ['recognition-targets', 'recognition-obstruction-diagram', 'recognition-obstruction-result', 'recognition-guess-diagram', 'recognition-guess-choices', 'recognition-guess-result', 'recognition-comparison-select', 'recognition-comparison-diagrams', 'recognition-comparison-note', 'recognition-review-result'].forEach(id => { if (!byId(doc, id)) missing.push(id); });
    if (!constellations().length || !stars().length) return choose('认星数据尚未载入；已保留可用控件，刷新即可重试。', 'Recognition data has not loaded; available controls remain, and refresh can retry.');
    if (!Array.isArray(root.LIZZSTAR_TOOLS?.timeSeasonGuide) || typeof root.LIZZ_ASTRO?.equatorialToHorizontal !== 'function') return choose('本地指南或天文计算模块缺失；季节卡片仍可显示，但近似位置不可用。', 'The local guide or astronomy module is missing; season cards remain, but approximate positions are unavailable.');
    if (typeof root.LIZZ_SKY?.getInput !== 'function') return choose('星空表单输入模块缺失；请在集成时载入 sky-map.js，近似位置暂不可用。', 'The sky-form input module is missing; load sky-map.js during integration to enable approximate positions.');
    if (missing.length) return choose(`部分认星容器缺失：${missing.join('、')}。其他区域仍可使用。`, `Some recognition containers are missing: ${missing.join(', ')}. Other areas remain usable.`);
    return choose('已在本机渲染。方位 0° 为北、90° 为东；未使用定位或网络，地形、月球与天气不在模型内。', 'Rendered locally. Azimuth is 0° north and 90° east; no geolocation or network is used, and terrain, Moon and weather are excluded.');
  }

  function refresh() {
    const doc = documentOrNull();
    if (!doc) return false;
    try {
      attachListeners();
      ensureGuess();
      renderSeason();
      renderObstruction();
      renderGuess();
      renderComparison();
      renderNavigation();
      const status = byId(doc, 'recognition-status');
      if (status) status.textContent = statusMessage();
      return true;
    } catch (_) {
      const status = byId(doc, 'recognition-status');
      if (status) status.textContent = choose('认星实验室未能完成本次渲染；请检查本地数据与控件后刷新。', 'The recognition lab could not complete this render; check local data and controls, then refresh.');
      return false;
    }
  }

  function init() {
    if (!documentOrNull()) return false;
    attachListeners();
    return refresh();
  }

  const api = { init, refresh, obstructionDecision, scoreGuessedLines, compareGuessedLines };
  root.LIZZ_RECOGNITION = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
