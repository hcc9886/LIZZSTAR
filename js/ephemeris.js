/* 独立本地星历模块。先加载 vendor/astronomy-engine.js，再加载本文件。
 * 日期参数接受 Date、可解析日期字符串或 Unix 毫秒数；日事件按运行设备的
 * 本地日历日解释，事件 time 始终为 UTC ISO 字符串，localTime 为设备本地时间。
 * 不发起网络请求，不访问 DOM。
 */
(function (root, factory) {
  'use strict';
  let api;
  if (root && root.Astronomy) api = factory(root.Astronomy);
  else if (typeof module === 'object' && module.exports) api = factory(require('../vendor/astronomy-engine.js'));
  else throw new Error('LIZZSTAR_EPHEMERIS 需要先加载 astronomy-engine UMD。');
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.LIZZSTAR_EPHEMERIS = api;
})(typeof window !== 'undefined' ? window : globalThis, function (AE) {
  'use strict';

  const VERSION = '1.0.0';
  const ENGINE_VERSION = '2.1.19';
  const DAY = 86400000;
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const LIMIT_COMMON = [
    '几何与标准大气折射估算；未建模地形、建筑、天气、云量、光害、视力及观测者身高。 / Geometric and standard-refraction estimates; terrain, buildings, weather, cloud, skyglow, eyesight and observer height are not modelled.',
    '不可用于导航、导弹或望远镜自动指向；实际观测请以当地权威预报和现场条件为准。 / Not for navigation, missiles or automated telescope pointing; use authoritative local forecasts and field conditions for actual observing.'
  ];

  const normalize = (value, cycle = 360) => ((value % cycle) + cycle) % cycle;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const round = (value, digits = 4) => Number.isFinite(value) ? Number(value.toFixed(digits)) : null;
  const pad = value => String(value).padStart(2, '0');

  function asDate(value) {
    let date;
    if (value instanceof AE.AstroTime) date = new Date(value.date.getTime());
    else if (value instanceof Date) date = new Date(value.getTime());
    else if (typeof value === 'number') date = new Date(value);
    else if (typeof value === 'string') date = new Date(value);
    else throw new TypeError('date 必须是 Date、日期字符串、Unix 毫秒数或 AstroTime。');
    if (Number.isNaN(date.getTime())) throw new RangeError('date 不是有效日期。');
    return date;
  }

  function makeObserver(latitude, longitude) {
    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) throw new RangeError('latitude 必须在 −90 至 90 之间。');
    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) throw new RangeError('longitude 必须在 −180 至 180 之间。');
    return new AE.Observer(latitude, longitude, 0);
  }

  function localIso(date) {
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, -1);
  }

  function localDate(date) { return localIso(date).slice(0, 10); }

  function localDayStart(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function baseResult(date, latitude, longitude) {
    return {
      date: date.toISOString(),
      localDate: localDate(date),
      timeBasis: '设备本地日历日；time=UTC ISO，localTime=设备本地时间',
      timeZoneOffsetMinutes: -date.getTimezoneOffset(),
      latitude: round(latitude, 6),
      longitude: round(longitude, 6)
    };
  }

  function timeObject(date, extra) {
    return { time: date.toISOString(), localTime: localIso(date), ...(extra || {}) };
  }

  function astroEventDate(event) { return event ? new Date(event.date.getTime()) : null; }

  /* 从本地日前后各两天搜索，避免极区漏事件或把邻日事件误作当日事件。 */
  function findDayEvent(body, observer, direction, dayStart, altitude) {
    const dayEnd = dayStart.getTime() + DAY;
    const hardEnd = dayEnd + 2 * DAY;
    let cursor = new Date(dayStart.getTime() - 2 * DAY);
    for (let attempt = 0; attempt < 7; attempt += 1) {
      const limitDays = (hardEnd - cursor.getTime()) / DAY;
      const event = altitude === null
        ? AE.SearchRiseSet(body, observer, direction, cursor, limitDays, 0)
        : AE.SearchAltitude(body, observer, direction, cursor, limitDays, altitude);
      const found = astroEventDate(event);
      if (!found || found.getTime() > hardEnd) return null;
      if (found.getTime() >= dayStart.getTime() && found.getTime() < dayEnd) return found;
      cursor = new Date(found.getTime() + 60000);
    }
    return null;
  }

  function bodyHorizontal(body, observer, date, refraction = 'normal') {
    const equator = AE.Equator(body, date, observer, true, true);
    const horizon = AE.Horizon(date, observer, equator.ra, equator.dec, refraction);
    return {
      altitude: round(horizon.altitude),
      azimuth: round(normalize(horizon.azimuth)),
      ra: round(equator.ra, 7),
      dec: round(equator.dec)
    };
  }

  function riseSetObject(body, observer, date) {
    const position = bodyHorizontal(body, observer, date);
    return timeObject(date, { azimuth: position.azimuth, altitude: position.altitude });
  }

  function altitudeObject(body, observer, date, targetAltitude) {
    return timeObject(date, { targetAltitude });
  }

  function interval(start, end) { return { start, end }; }

  function sunEvents(latitude, longitude, value) {
    const date = asDate(value);
    const observer = makeObserver(latitude, longitude);
    const dayStart = localDayStart(date);
    const find = (direction, altitude) => findDayEvent(AE.Body.Sun, observer, direction, dayStart, altitude);
    const sunriseDate = find(1, null);
    const sunsetDate = find(-1, null);
    const goldenRiseDate = find(1, -4);
    const goldenSetDate = find(-1, -4);
    const civilDawnDate = find(1, -6);
    const civilDuskDate = find(-1, -6);
    const nauticalDawnDate = find(1, -12);
    const nauticalDuskDate = find(-1, -12);
    const astronomicalDawnDate = find(1, -18);
    const astronomicalDuskDate = find(-1, -18);
    const sunrise = sunriseDate ? riseSetObject(AE.Body.Sun, observer, sunriseDate) : null;
    const sunset = sunsetDate ? riseSetObject(AE.Body.Sun, observer, sunsetDate) : null;
    const crossing = (id, label, labelEn, targetAltitude, eventDate, activity, activityEn) => eventDate
      ? { id, label, labelEn, targetAltitude, ...altitudeObject(AE.Body.Sun, observer, eventDate, targetAltitude), activity, activityEn }
      : null;
    const markers = [
      crossing('astronomical-dawn', '天文晨光始', 'Astronomical dawn begins', -18, astronomicalDawnDate,
        '天空刚开始变亮；最暗深空目标接近极限，普通晨拍仍偏暗。', 'The sky starts brightening; the faintest deep-sky targets are near their limit and ordinary dawn imaging is still dark.'),
      crossing('nautical-dawn', '航海晨光始', 'Nautical dawn begins', -12, nauticalDawnDate,
        '多数亮星仍清楚，东方地平线可辨；可准备器材与构图。', 'Most bright stars remain clear and the eastern horizon emerges; prepare equipment and composition.'),
      crossing('civil-dawn', '民用晨光始', 'Civil dawn begins', -6, civilDawnDate,
        '亮行星与主要星座仍易读，适合收尾和弱光地景。', 'Bright planets and major constellations remain readable; useful for closing out and dim foregrounds.'),
      crossing('morning-golden-start', '蓝调结束 · 黄金晨光开始', 'Blue hour ends · golden morning begins', -4, goldenRiseDate,
        '地平线暖光开始占优势；先检查直射光与器材安全，再准备地景曝光。', 'Warm horizon light begins to dominate; check direct light and equipment safety before preparing foreground exposures.'),
      crossing('sunrise', '日出', 'Sunrise', null, sunriseDate,
        '光线快速变化；开始日间拍摄前确认视野中没有太阳直射光路。', 'Light changes quickly; before daytime imaging, ensure no direct solar beam enters the optical path.'),
      crossing('sunset', '日落', 'Sunset', null, sunsetDate,
        '黄金时段起点；暖光适合地景，勿用裸眼或未滤光光学设备看太阳。', 'Golden period begins; warm light suits foregrounds. Never view the Sun unaided or through unfiltered optics.'),
      crossing('evening-golden-end', '黄金暮光结束 · 蓝调开始', 'Golden evening ends · blue hour begins', -4, goldenSetDate,
        '暖光迅速转为冷色平衡；可用包围曝光或固定机位记录变化。', 'Warm light quickly shifts toward cool balance; bracketing or a fixed position can record the change.'),
      crossing('civil-dusk', '民用暮光终', 'Civil dusk ends', -6, civilDuskDate,
        '主要亮星与行星更容易显现，天空仍有余光。', 'Major stars and planets emerge more readily while the sky retains residual light.'),
      crossing('nautical-dusk', '航海暮光终', 'Nautical dusk ends', -12, nauticalDuskDate,
        '较暗恒星渐显，银河细节开始改善；可校准对焦与试拍。', 'Fainter stars emerge and Milky Way detail improves; calibrate focus and take test frames.'),
      crossing('astronomical-dusk', '天文暮光终', 'Astronomical dusk ends', -18, astronomicalDuskDate,
        '理想深空暗夜窗口开始；实际仍受月光、云量、光害与地形影响。', 'The ideal deep-sky dark window begins; moonlight, clouds, skyglow and terrain still matter.')
    ];
    const timeline = markers.filter(Boolean).sort((a, b) => Date.parse(a.time) - Date.parse(b.time));
    const missingIds = ['astronomical-dawn', 'nautical-dawn', 'civil-dawn', 'morning-golden-start', 'sunrise', 'sunset', 'evening-golden-end', 'civil-dusk', 'nautical-dusk', 'astronomical-dusk'];
    const presentIds = new Set(timeline.map(event => event.id));
    return {
      ...baseResult(date, latitude, longitude),
      sunrise,
      sunset,
      goldenHour: {
        definition: '太阳中心高度 0° 至 −4°；日出/日落采用上边缘与标准折射',
        definitionEn: 'Solar center 0° to −4°; sunrise/sunset use the upper limb and standard refraction.',
        morning: interval(goldenRiseDate ? altitudeObject(AE.Body.Sun, observer, goldenRiseDate, -4) : null, sunrise),
        evening: interval(sunset, goldenSetDate ? altitudeObject(AE.Body.Sun, observer, goldenSetDate, -4) : null)
      },
      blueHour: {
        definition: '太阳中心高度 −6° 至 −4°',
        definitionEn: 'Solar center −6° to −4°.',
        morning: interval(civilDawnDate ? altitudeObject(AE.Body.Sun, observer, civilDawnDate, -6) : null,
          goldenRiseDate ? altitudeObject(AE.Body.Sun, observer, goldenRiseDate, -4) : null),
        evening: interval(goldenSetDate ? altitudeObject(AE.Body.Sun, observer, goldenSetDate, -4) : null,
          civilDuskDate ? altitudeObject(AE.Body.Sun, observer, civilDuskDate, -6) : null)
      },
      civilTwilight: {
        definition: '太阳中心低于地平线 0° 至 −6°',
        definitionEn: 'Solar center 0° to −6° below the horizon.',
        dawn: interval(civilDawnDate ? altitudeObject(AE.Body.Sun, observer, civilDawnDate, -6) : null, sunrise),
        dusk: interval(sunset, civilDuskDate ? altitudeObject(AE.Body.Sun, observer, civilDuskDate, -6) : null)
      },
      nauticalTwilight: {
        definition: '太阳中心高度 −6° 至 −12°',
        definitionEn: 'Solar center −6° to −12°.',
        dawn: interval(nauticalDawnDate ? altitudeObject(AE.Body.Sun, observer, nauticalDawnDate, -12) : null,
          civilDawnDate ? altitudeObject(AE.Body.Sun, observer, civilDawnDate, -6) : null),
        dusk: interval(civilDuskDate ? altitudeObject(AE.Body.Sun, observer, civilDuskDate, -6) : null,
          nauticalDuskDate ? altitudeObject(AE.Body.Sun, observer, nauticalDuskDate, -12) : null)
      },
      astronomicalTwilight: {
        definition: '太阳中心高度 −12° 至 −18°',
        definitionEn: 'Solar center −12° to −18°.',
        dawn: interval(astronomicalDawnDate ? altitudeObject(AE.Body.Sun, observer, astronomicalDawnDate, -18) : null,
          nauticalDawnDate ? altitudeObject(AE.Body.Sun, observer, nauticalDawnDate, -12) : null),
        dusk: interval(nauticalDuskDate ? altitudeObject(AE.Body.Sun, observer, nauticalDuskDate, -12) : null,
          astronomicalDuskDate ? altitudeObject(AE.Body.Sun, observer, astronomicalDuskDate, -18) : null)
      },
      timeline,
      missingTimelineEvents: missingIds.filter(id => !presentIds.has(id)),
      method: `astronomy-engine ${ENGINE_VERSION}：SearchRiseSet 求日出/日落，SearchAltitude 求 −4°、−6°、−12°、−18° 交点；方位角由 Equator+Horizon 计算。`,
      limitations: [
        ...LIMIT_COMMON,
        '黄金时刻与蓝调采用上述高度带的教学/摄影近似定义，不同资料定义可能不同。',
        '高纬度和极昼极夜可能缺少一个或多个时段，此时对应值为 null；活动建议不构成天气或安全保证。',
        '太阳观察必须使用前端安装、完好且经过认证的太阳滤光；不可裸眼或通过未滤光光学设备观察。'
      ]
    };
  }

  const PHASES = [
    ['new', '新月', 'New Moon'], ['waxing-crescent', '娥眉月', 'Waxing Crescent'],
    ['first-quarter', '上弦月', 'First Quarter'], ['waxing-gibbous', '盈凸月', 'Waxing Gibbous'],
    ['full', '满月', 'Full Moon'], ['waning-gibbous', '亏凸月', 'Waning Gibbous'],
    ['last-quarter', '下弦月', 'Last Quarter'], ['waning-crescent', '残月', 'Waning Crescent']
  ];

  function phaseAt(date) {
    const angle = normalize(AE.MoonPhase(date));
    const illumination = AE.Illumination(AE.Body.Moon, date);
    const phase = PHASES[Math.floor(normalize(angle + 22.5, 360) / 45) % 8];
    return {
      phase: phase[0], name: phase[1], nameEn: phase[2],
      phaseAngle: round(angle), illumination: round(illumination.phase_fraction, 6),
      illuminatedPercent: round(illumination.phase_fraction * 100, 2),
      magnitude: round(illumination.mag), ageDays: round(angle / 360 * 29.530588853, 3),
      waxing: angle > 0 && angle < 180
    };
  }

  function moonPhase(value) {
    const date = asDate(value);
    return {
      date: date.toISOString(),
      ...phaseAt(date),
      method: `astronomy-engine ${ENGINE_VERSION}：MoonPhase 求日/月真黄经差，Illumination 求相位比例与视星等；月龄按平均朔望月换算。`,
      limitations: [
        ...LIMIT_COMMON,
        '月相为地心几何相位；月龄是近似值，不等同于精确上一次朔的时刻。',
        '实际月面观感还受月 libration、大气和光学设备影响。'
      ]
    };
  }

  function moonEvents(latitude, longitude, value) {
    const date = asDate(value);
    const observer = makeObserver(latitude, longitude);
    const dayStart = localDayStart(date);
    const riseDate = findDayEvent(AE.Body.Moon, observer, 1, dayStart, null);
    const setDate = findDayEvent(AE.Body.Moon, observer, -1, dayStart, null);
    const position = bodyHorizontal(AE.Body.Moon, observer, date);
    return {
      ...baseResult(date, latitude, longitude),
      rise: riseDate ? riseSetObject(AE.Body.Moon, observer, riseDate) : null,
      set: setDate ? riseSetObject(AE.Body.Moon, observer, setDate) : null,
      position: { ...position, aboveHorizon: position.altitude >= 0 },
      phase: phaseAt(date),
      method: `astronomy-engine ${ENGINE_VERSION}：SearchRiseSet 求月球上边缘升落，Equator+Horizon 求给定时刻位置；月相另由 MoonPhase/Illumination 计算。`,
      limitations: [
        ...LIMIT_COMMON,
        '月相不随观测地点改变；升落时刻随地点和日期变化，极区或相邻日期可能缺事件。',
        '未计入高山地平线、月面地形遮挡及观测者眼高。'
      ]
    };
  }

  const PLANETS = [
    { id: 'mercury', body: AE.Body.Mercury, name: '水星', nameEn: 'Mercury', radiusKm: 2439.7 },
    { id: 'venus', body: AE.Body.Venus, name: '金星', nameEn: 'Venus', radiusKm: 6051.8 },
    { id: 'mars', body: AE.Body.Mars, name: '火星', nameEn: 'Mars', radiusKm: 3389.5 },
    { id: 'jupiter', body: AE.Body.Jupiter, name: '木星', nameEn: 'Jupiter', radiusKm: 69911 },
    { id: 'saturn', body: AE.Body.Saturn, name: '土星', nameEn: 'Saturn', radiusKm: 58232 },
    { id: 'uranus', body: AE.Body.Uranus, name: '天王星', nameEn: 'Uranus', radiusKm: 25362 },
    { id: 'neptune', body: AE.Body.Neptune, name: '海王星', nameEn: 'Neptune', radiusKm: 24622 }
  ];

  const CONJUNCTION_BODIES = [
    { id: 'sun', body: AE.Body.Sun, name: '太阳', nameEn: 'Sun' },
    { id: 'moon', body: AE.Body.Moon, name: '月球', nameEn: 'Moon' },
    ...PLANETS.filter(definition => definition.id !== 'uranus' && definition.id !== 'neptune')
  ];
  const CONJUNCTION_PAIRS = [];
  for (let first = 0; first < CONJUNCTION_BODIES.length; first += 1) {
    for (let second = first + 1; second < CONJUNCTION_BODIES.length; second += 1) {
      const a = CONJUNCTION_BODIES[first];
      const b = CONJUNCTION_BODIES[second];
      if (a.id === 'sun' && b.id === 'moon') continue;
      CONJUNCTION_PAIRS.push({ key: `${a.id}-${b.id}`, first: a, second: b });
    }
  }

  function requireOptionsObject(value, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError(`${label} 必须是对象 / ${label} must be an object.`);
  }

  function finiteInRange(value, min, max, label) {
    if (!Number.isFinite(value) || value < min || value > max) throw new RangeError(`${label} 必须在 ${min} 至 ${max} 之间 / ${label} must be between ${min} and ${max}.`);
    return value;
  }

  function signedLongitudeDifference(first, second) {
    return normalize(second - first + 180, 360) - 180;
  }

  function eclipticPosition(definition, date) {
    return AE.Ecliptic(AE.GeoVector(definition.body, date, true));
  }

  function nearestCulmination(definition, observer, date) {
    const previous = AE.SearchHourAngle(definition.body, observer, 0, date, -1);
    const next = AE.SearchHourAngle(definition.body, observer, 0, date, 1);
    const previousTime = new Date(previous.time.date.getTime());
    const nextTime = new Date(next.time.date.getTime());
    const event = Math.abs(previousTime.getTime() - date.getTime()) <= Math.abs(nextTime.getTime() - date.getTime()) ? previous : next;
    const time = new Date(event.time.date.getTime());
    return {
      time: time.toISOString(), localTime: localIso(time),
      altitude: round(event.hor.altitude), azimuth: round(normalize(event.hor.azimuth)),
      hoursFromConjunction: round((time.getTime() - date.getTime()) / 3600000, 4)
    };
  }

  function conjunctionVisibility(pair, date, observer) {
    const firstSky = bodyHorizontal(pair.first.body, observer, date);
    const secondSky = bodyHorizontal(pair.second.body, observer, date);
    const hasSun = pair.first.id === 'sun' || pair.second.id === 'sun';
    const sunAltitude = hasSun ? (pair.first.id === 'sun' ? firstSky.altitude : secondSky.altitude)
      : bodyHorizontal(AE.Body.Sun, observer, date).altitude;
    const bothAbove = firstSky.altitude >= 0 && secondSky.altitude >= 0;
    const highestAltitude = Math.max(firstSky.altitude, secondSky.altitude);
    let status;
    let label;
    let labelEn;
    if (hasSun && sunAltitude >= -6) {
      status = 'solar-glare';
      label = '涉及太阳，通常受日光或眩光影响';
      labelEn = 'Sun involved; usually affected by daylight or glare';
    } else if (!bothAbove) {
      status = 'below-horizon';
      label = '至少一个天体在合相时刻位于地平线以下';
      labelEn = 'At least one body is below the horizon at conjunction';
    } else if (sunAltitude >= -6) {
      status = 'twilight';
      label = '白昼或暮光几何条件，通常不宜观测';
      labelEn = 'Daylight/twilight geometry; usually poor';
    } else if (highestAltitude < 10) {
      status = 'low';
      label = '低空几何概算，消光与遮挡风险较高';
      labelEn = 'Low-altitude geometry; extinction and obstruction likely';
    } else {
      status = 'potentially-visible';
      label = '几何条件可能有利，但不保证天空可见';
      labelEn = 'Geometry may be favorable; sky visibility is not guaranteed';
    }
    const firstHighest = nearestCulmination(pair.first, observer, date);
    const secondHighest = nearestCulmination(pair.second, observer, date);
    const bestHighest = firstHighest.altitude >= secondHighest.altitude
      ? { bodyId: pair.first.id, ...firstHighest } : { bodyId: pair.second.id, ...secondHighest };
    const nameOf = id => CONJUNCTION_BODIES.find(body => body.id === id).name;
    const bestNameEn = CONJUNCTION_BODIES.find(body => body.id === bestHighest.bodyId).nameEn;
    return {
      status, label, labelEn,
      atConjunction: {
        first: { id: pair.first.id, altitude: firstSky.altitude, azimuth: firstSky.azimuth, aboveHorizon: firstSky.altitude >= 0 },
        second: { id: pair.second.id, altitude: secondSky.altitude, azimuth: secondSky.azimuth, aboveHorizon: secondSky.altitude >= 0 },
        sunAltitude
      },
      highestPoints: { first: firstHighest, second: secondHighest },
      bestHighestPoint: bestHighest,
      reasons: [
        `合相时刻${pair.first.name}高度 ${firstSky.altitude}°，${pair.second.name}高度 ${secondSky.altitude}°。`,
        `合相时刻太阳高度 ${sunAltitude}°；${nameOf(bestHighest.bodyId)}最近最高点高度 ${bestHighest.altitude}°。`,
        '最高点按各天体分别计算，并非同时发生，也不代表可观测。'
      ],
      reasonsEn: [
        `At conjunction: ${pair.first.nameEn} altitude ${firstSky.altitude}°, ${pair.second.nameEn} altitude ${secondSky.altitude}°.`,
        `Solar altitude at conjunction is ${sunAltitude}°; the nearest culmination of ${bestNameEn} is ${bestHighest.altitude}°.`,
        'Culminations are calculated separately, are not simultaneous, and do not imply observability.'
      ]
    };
  }

  function refineConjunction(pair, left, right, leftDifference) {
    let low = left;
    let high = right;
    let lowDifference = leftDifference;
    while (high - low > 60000) {
      const middle = Math.floor((low + high) / 2);
      const difference = signedLongitudeDifference(
        eclipticPosition(pair.first, new Date(middle)).elon,
        eclipticPosition(pair.second, new Date(middle)).elon
      );
      if (difference === 0) return middle;
      if (Math.sign(difference) === Math.sign(lowDifference)) {
        low = middle;
        lowDifference = difference;
      } else high = middle;
    }
    return Math.round((low + high) / 2);
  }

  function conjunctionDirection(pair, time) {
    const before = signedLongitudeDifference(
      eclipticPosition(pair.first, new Date(time - 60000)).elon,
      eclipticPosition(pair.second, new Date(time - 60000)).elon
    );
    const after = signedLongitudeDifference(
      eclipticPosition(pair.first, new Date(time + 60000)).elon,
      eclipticPosition(pair.second, new Date(time + 60000)).elon
    );
    return after >= before ? 'east' : 'west';
  }

  function conjunctionEvent(pair, time, startTime, observer) {
    const date = new Date(time);
    const firstPosition = eclipticPosition(pair.first, date);
    const secondPosition = eclipticPosition(pair.second, date);
    const bodyObject = (definition, position) => ({
      id: definition.id, name: definition.name, nameEn: definition.nameEn,
      eclipticLongitudeDegrees: round(normalize(position.elon), 6)
    });
    return {
      time: date.toISOString(), localTime: localIso(date),
      first: bodyObject(pair.first, firstPosition),
      second: bodyObject(pair.second, secondPosition),
      latitudeSeparationDegrees: round(Math.abs(secondPosition.elat - firstPosition.elat), 6),
      angularSeparationDegrees: round(AE.AngleBetween(firstPosition.vec, secondPosition.vec), 6),
      direction: conjunctionDirection(pair, time),
      daysUntil: round((time - startTime) / DAY, 4),
      ...(observer ? { visibility: conjunctionVisibility(pair, date, observer) } : {})
    };
  }

  function conjunctions(value, options = {}) {
    requireOptionsObject(options, 'options');
    const date = asDate(value);
    const days = options.days === undefined ? 120 : finiteInRange(options.days, 7, 366, 'options.days');
    const stepHours = options.stepHours === undefined ? 6 : options.stepHours;
    if (!Number.isFinite(stepHours) || stepHours <= 0) throw new RangeError('options.stepHours 必须是正有限数 / options.stepHours must be a positive finite number.');
    const limit = options.limit === undefined ? 20 : options.limit;
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new RangeError('options.limit 必须是 1 至 100 的整数 / options.limit must be an integer from 1 to 100.');
    const hasLocation = options.latitude !== undefined || options.longitude !== undefined;
    const observer = hasLocation ? makeObserver(options.latitude, options.longitude) : null;
    const startTime = date.getTime();
    const endTime = startTime + days * DAY;
    if (!Number.isFinite(endTime) || Number.isNaN(new Date(endTime).getTime())) throw new RangeError('搜索结束日期超出有效范围 / Search end date is out of range.');
    const stepMilliseconds = stepHours * 3600000;
    if (!Number.isFinite(stepMilliseconds)) throw new RangeError('options.stepHours 过大 / options.stepHours is too large.');
    const sampleCount = Math.ceil(days * DAY / stepMilliseconds);
    if (sampleCount > 100000) throw new RangeError('采样间隔过密，请增大 options.stepHours / Sampling interval is too dense; increase options.stepHours.');
    let previousTime = startTime;
    const initialPositions = CONJUNCTION_BODIES.map(body => eclipticPosition(body, date));
    let previousDifferences = CONJUNCTION_PAIRS.map(pair => signedLongitudeDifference(
      initialPositions[CONJUNCTION_BODIES.indexOf(pair.first)].elon,
      initialPositions[CONJUNCTION_BODIES.indexOf(pair.second)].elon
    ));
    const roots = [];
    const lastRoots = new Map();
    const addRoot = (pair, time) => {
      if (time <= startTime || time > endTime) return;
      const previousRoot = lastRoots.get(pair.key);
      if (previousRoot !== undefined && Math.abs(time - previousRoot) < 120000) return;
      lastRoots.set(pair.key, time);
      roots.push({ pair, time });
    };
    for (let sample = 1; sample <= sampleCount; sample += 1) {
      const time = sample === sampleCount ? endTime : Math.min(endTime, startTime + sample * stepMilliseconds);
      const positions = CONJUNCTION_BODIES.map(body => eclipticPosition(body, new Date(time)));
      CONJUNCTION_PAIRS.forEach((pair, pairIndex) => {
        const difference = signedLongitudeDifference(
          positions[CONJUNCTION_BODIES.indexOf(pair.first)].elon,
          positions[CONJUNCTION_BODIES.indexOf(pair.second)].elon
        );
        const previousDifference = previousDifferences[pairIndex];
        if (difference === 0) addRoot(pair, time);
        else if (previousDifference !== 0 && Math.sign(difference) !== Math.sign(previousDifference)
          && Math.abs(difference - previousDifference) < 180) {
          addRoot(pair, refineConjunction(pair, previousTime, time, previousDifference));
        }
      });
      previousTime = time;
      previousDifferences = CONJUNCTION_PAIRS.map(pair => signedLongitudeDifference(
        positions[CONJUNCTION_BODIES.indexOf(pair.first)].elon,
        positions[CONJUNCTION_BODIES.indexOf(pair.second)].elon
      ));
    }
    roots.sort((a, b) => a.time - b.time);
    const normalizedOptions = {
      days: round(days, 6), stepHours: round(stepHours, 6), limit,
      ...(hasLocation ? { latitude: round(options.latitude, 6), longitude: round(options.longitude, 6) } : {})
    };
    return {
      date: date.toISOString(), options: normalizedOptions,
      conjunctions: roots.slice(0, limit).map(root => conjunctionEvent(root.pair, root.time, startTime, observer)),
      method: `astronomy-engine ${ENGINE_VERSION}：以真黄道/当日春分点的地心视黄经相等为合相，每 ${stepHours} 小时采样，过零区间二分至 ≤1 分钟；direction 表示 second 相对 first 黄经增加（east）或减少（west）。 / Geocentric apparent longitude in the true ecliptic of date is matched by sampling and bisection to ≤1 minute; east/west is the longitude change of second relative to first.`,
      limitations: [
        '这是地心黄经合相，不是三维接触、掩食或精确实时预报；采样可能漏掉同一区间内的多次过零或相切。 / This is a geocentric longitude conjunction, not a 3D contact, occultation, or exact real-time forecast; close multiple crossings or tangencies within one sample may be missed.',
        '黄纬度间距取绝对差，角距离另由三维方向向量计算。 / Latitude separation is the absolute latitude difference; angular separation is calculated from 3D direction vectors.',
        '可选地点可见性仅为地平高度、太阳高度与独立最高点的几何概算；两天体最高点并不同时，且不保证天空可见。 / Optional location visibility is only a geometry estimate of altitude, solar altitude, and separate culminations; it does not guarantee that both bodies or the sky are visible.',
        '未建模天气、云量、光害、地形、建筑、视力及设备条件；实际观测请核对当地权威预报。 / Weather, clouds, light pollution, terrain, buildings, eyesight, and equipment are not modeled; consult local authoritative information.'
      ]
    };
  }

  const CLOUD_LAYERS = new Set(['none', 'low', 'middle', 'high', 'mixed', 'unknown']);

  function normalizeSunsetConditions(conditions) {
    const input = conditions === undefined ? {} : conditions;
    requireOptionsObject(input, 'conditions');
    const defaultsApplied = [];
    const cloudCover = input.cloudCover === undefined ? 100 : finiteInRange(input.cloudCover, 0, 100, 'conditions.cloudCover');
    const cloudLayer = input.cloudLayer === undefined ? 'unknown' : input.cloudLayer;
    const visibilityKm = input.visibilityKm === undefined ? 0.1 : finiteInRange(input.visibilityKm, 0.1, 1000, 'conditions.visibilityKm');
    if (input.cloudCover === undefined) defaultsApplied.push('cloudCover');
    if (input.cloudLayer === undefined) defaultsApplied.push('cloudLayer');
    if (input.visibilityKm === undefined) defaultsApplied.push('visibilityKm');
    if (!CLOUD_LAYERS.has(cloudLayer)) throw new RangeError('conditions.cloudLayer 必须是 none、low、middle、high、mixed 或 unknown / conditions.cloudLayer must be none, low, middle, high, mixed, or unknown.');
    const source = defaultsApplied.length === 0 ? 'manual' : defaultsApplied.length === 3 ? 'default-assumptions' : 'manual-with-defaults';
    return {
      cloudCover, cloudLayer, visibilityKm, source, defaultsApplied,
      note: defaultsApplied.length
        ? '未提供字段使用保守占位假设（100%、unknown、0.1 km），不是天气观测。'
        : '云况全部由调用者手工提供；日期只用于计算几何时段。',
      noteEn: defaultsApplied.length
        ? 'Missing fields use conservative placeholders (100%, unknown, 0.1 km), not weather observations.'
        : 'All cloud inputs are supplied manually; the date is used only for geometric periods.'
    };
  }

  function cloudConditionReasons(conditions) {
    const reasons = [];
    const reasonsEn = [];
    const add = (zh, en) => { reasons.push(zh); reasonsEn.push(en); };
    if (conditions.cloudCover === 100) add('云量 100%：按满覆盖处理，通常没有 useful 窗口。', 'Cloud cover is 100%: treated as overcast, usually with no useful window.');
    else if (conditions.cloudCover >= 95) add('云量接近满覆盖：结果限为最低分。', 'Near-total cloud cover: the result is capped at the lowest score.');
    else if (conditions.cloudCover >= 80) add('云量很高：大幅扣分。', 'Very high cloud cover: heavily penalized.');
    else if (conditions.cloudCover >= 60) add('云量较多：明显扣分。', 'Mostly cloudy: significantly penalized.');
    else if (conditions.cloudCover >= 25) add('云量中等：适度扣分。', 'Moderate cloud cover: moderately penalized.');
    else add('云量较低：扣分较少。', 'Low cloud cover: lightly penalized.');
    if (conditions.cloudLayer === 'low') add('低云最不利：更容易遮挡太阳与天空。', 'Low cloud is most unfavorable because it more readily blocks the Sun and sky.');
    else if (conditions.cloudLayer === 'middle') add('中云遮挡风险高于高云。', 'Middle cloud presents more obstruction risk than high cloud.');
    else if (conditions.cloudLayer === 'high') add('高云仍可能遮光，但保守规则扣分低于低云。', 'High cloud can still block light, but is penalized less than low cloud.');
    else if (conditions.cloudLayer === 'mixed') add('混合云层按含低云的不利情形处理。', 'Mixed cloud is treated as the unfavorable case of containing low cloud.');
    else if (conditions.cloudLayer === 'unknown') add('云层未知：追加保守扣分。', 'Cloud layer unknown: an additional conservative penalty is applied.');
    else add('无云层：不追加云层扣分。', 'No cloud layer: no additional layer penalty.');
    if (conditions.visibilityKm < 1) add('能见度低于 1 km：严重扣分。', 'Visibility below 1 km: severely penalized.');
    else if (conditions.visibilityKm < 5) add('能见度较低：明显扣分。', 'Low visibility: significantly penalized.');
    else if (conditions.visibilityKm < 20) add('能见度一般：轻度扣分。', 'Moderate visibility: lightly penalized.');
    else add('能见度较好：不追加扣分。', 'Good visibility: no additional penalty.');
    return { reasons, reasonsEn };
  }

  function sunsetWindowAssessment(window, conditions, name, nameEn) {
    const start = window?.start || null;
    const end = window?.end || null;
    const available = Boolean(start && end && Date.parse(start.time) < Date.parse(end.time));
    const conditionReasons = cloudConditionReasons(conditions);
    const reasons = [...conditionReasons.reasons];
    const reasonsEn = [...conditionReasons.reasonsEn];
    let score = 0;
    let status = 'unavailable';
    let label = '当地没有该几何时段';
    let labelEn = 'This geometric period is unavailable at this location';
    if (!available) {
      reasons.push(`${name}缺少有效的起止时刻，可能是极昼、极夜或几何窗口缺失。`);
      reasonsEn.push(`${nameEn} has no valid start/end pair, possibly because of polar day, polar night, or a missing geometric window.`);
    } else {
      const coverPenalty = conditions.cloudCover <= 5 ? 0 : conditions.cloudCover <= 20 ? 8
        : conditions.cloudCover <= 40 ? 18 : conditions.cloudCover <= 60 ? 32
          : conditions.cloudCover <= 80 ? 50 : conditions.cloudCover < 95 ? 68 : 85;
      const goldenLayerPenalty = { none: 0, low: 25, middle: 14, high: 6, mixed: 30, unknown: 20 };
      const blueLayerPenalty = { none: 0, low: 35, middle: 18, high: 10, mixed: 40, unknown: 28 };
      const layerPenalty = (name === 'goldenHour' ? goldenLayerPenalty : blueLayerPenalty)[conditions.cloudLayer];
      const visibilityPenalty = conditions.visibilityKm < 1 ? 55 : conditions.visibilityKm < 2 ? 40
        : conditions.visibilityKm < 5 ? 25 : conditions.visibilityKm < 10 ? 12 : conditions.visibilityKm < 20 ? 4 : 0;
      score = clamp(100 - coverPenalty - layerPenalty - visibilityPenalty, 0, 100);
      if (conditions.cloudCover === 100) score = 0;
      else if (conditions.cloudCover >= 95) score = Math.min(score, 5);
      score = round(score, 1);
      if (conditions.cloudCover >= 95 || score <= 10) {
        status = 'no-useful-window';
        label = '通常没有 useful 窗口';
        labelEn = 'Usually no useful window';
      } else if (score < 40) {
        status = 'poor';
        label = '云况规则评分较低';
        labelEn = 'Low score under the cloud rules';
      } else if (score < 65) {
        status = 'fair';
        label = '云况规则评分一般';
        labelEn = 'Fair score under the cloud rules';
      } else {
        status = 'favorable';
        label = '云况规则较有利，但不保证可见';
        labelEn = 'Favorable under the cloud rules; visibility not guaranteed';
      }
      reasons.push(`${name}几何时段有效；规则得分 ${score}/100，不是概率。`);
      reasonsEn.push(`${nameEn} has a valid geometric interval; the rule score is ${score}/100 and is not a probability.`);
    }
    return { start, end, available, score, status, label, labelEn, reasons, reasonsEn };
  }

  function sunsetOverall(goldenHour, blueHour) {
    const windows = [
      { id: 'goldenHour', name: '黄金时刻', nameEn: 'Golden hour', result: goldenHour },
      { id: 'blueHour', name: '蓝调时刻', nameEn: 'Blue hour', result: blueHour }
    ];
    const available = windows.filter(window => window.result.available);
    const reasons = windows.map(window => `${window.name}：${window.result.label}（${window.result.score}/100）。`);
    const reasonsEn = windows.map(window => `${window.nameEn}: ${window.result.labelEn} (${window.result.score}/100).`);
    if (!available.length) {
      return {
        score: 0, status: 'unavailable', label: '两个晚间时段均不可用', labelEn: 'Both evening periods are unavailable',
        bestWindow: null, availableWindows: [], reasons, reasonsEn
      };
    }
    const best = available.reduce((current, window) => window.result.score > current.result.score ? window : current);
    reasons.push('overall 取可用时段中的较高分，仅作规则概算。');
    reasonsEn.push('Overall uses the higher score among available periods and is only a rule-based estimate.');
    return {
      score: best.result.score, status: best.result.status, label: best.result.label, labelEn: best.result.labelEn,
      bestWindow: best.id, availableWindows: available.map(window => window.id), reasons, reasonsEn
    };
  }

  function sunsetConditions(latitude, longitude, value, conditions = {}) {
    const manualConditions = normalizeSunsetConditions(conditions);
    const sun = sunEvents(latitude, longitude, value);
    const goldenHour = {
      ...sun.goldenHour,
      evening: sunsetWindowAssessment(sun.goldenHour.evening, manualConditions, '黄金时刻', 'Golden hour')
    };
    const blueHour = {
      ...sun.blueHour,
      evening: sunsetWindowAssessment(sun.blueHour.evening, manualConditions, '蓝调时刻', 'Blue hour')
    };
    return {
      ...sun,
      timeBasis: '设备本地日历日；time=UTC ISO，localTime=设备本地时间 / Device-local calendar day; time=UTC ISO and localTime=device local time.',
      sunset: sun.sunset,
      goldenHour,
      blueHour,
      civilTwilight: sun.civilTwilight,
      conditions: manualConditions,
      overall: sunsetOverall(goldenHour.evening, blueHour.evening),
      method: '复用 sunEvents 的当地几何时段，再将调用者手工云况按保守规则分别评分；不含天气预报，日期只用于几何计算，overall 取可用晚间时段的较高分。 / Reuses local geometric periods from sunEvents and scores manually supplied cloud conditions conservatively; this is not a weather forecast, the date is used only for geometry, and overall uses the higher available evening score.',
      limitations: [
        '这不是天气预报：云量、云层与能见度必须由调用者手工提供，未提供项只使用明确标注的保守占位假设。 / This is not a weather forecast: cloud cover, layer, and visibility are manual inputs; missing fields use explicitly labeled conservative placeholders.',
        '云量比例、云底高度/云类、光学厚度、光度变化、降水与风场均未精细建模；low/middle/high/mixed/unknown 只是保守分类。 / Cloud fraction, cloud-base height/type, optical depth, luminosity changes, precipitation, and wind are not finely modeled; layer categories are conservative heuristics.',
        '低云遮挡通常比高云更不利；满覆盖通常没有 useful 窗口，低能见度会扣分，但任何分数都不是可观测概率或保证。 / Low cloud is generally more obstructive than high cloud; overcast usually leaves no useful window and low visibility is penalized, but no score is a probability or guarantee.',
        '未建模地形、建筑、光害、视力及设备；极区缺失时段返回 unavailable 与原始 null，不伪造时间。 / Terrain, buildings, light pollution, eyesight, and equipment are not modeled; missing polar periods return unavailable with the original null times.'
      ]
    };
  }


  function assessPlanet(altitude, sunAltitude, elongation, id) {
    const glareLimit = id === 'mercury' ? 12 : 8;
    if (altitude < 0) return { status: 'below-horizon', label: '地平线以下', labelEn: 'Below horizon', score: 0, visible: false };
    if (sunAltitude >= -6) return { status: 'daylight', label: '白昼或暮光，通常不宜观测', labelEn: 'Daylight/twilight; usually poor', score: 1, visible: false };
    if (elongation < glareLimit) return { status: 'solar-glare', label: '距日过近，日光眩光强', labelEn: 'Too close to the Sun', score: 1, visible: false };
    if (altitude < 10) return { status: 'low', label: '低空可见性概算，受消光影响', labelEn: 'Low; extinction likely', score: 2, visible: true };
    return { status: 'favorable', label: '高度与日照条件较有利', labelEn: 'Favorable geometry', score: 3, visible: true };
  }

  function planetSnapshot(definition, observer, date, sunAltitude) {
    const position = bodyHorizontal(definition.body, observer, date);
    const light = AE.Illumination(definition.body, date);
    const elongation = AE.Elongation(definition.body, date);
    const sun = sunAltitude === undefined ? bodyHorizontal(AE.Body.Sun, observer, date).altitude : sunAltitude;
    const visibility = assessPlanet(position.altitude, sun, elongation.elongation, definition.id);
    const distanceKm = light.geo_dist * 149597870.7;
    const apparentDiameterArcsec = distanceKm > 0
      ? 2 * Math.asin(clamp(definition.radiusKm / distanceKm, -1, 1)) * RAD * 3600
      : null;
    return {
      id: definition.id, name: definition.name, nameEn: definition.nameEn,
      altitude: position.altitude, azimuth: position.azimuth,
      aboveHorizon: position.altitude >= 0, magnitude: round(light.mag),
      phaseFraction: round(light.phase_fraction, 5), phaseAngleDeg: round(light.phase_angle, 3), distanceAu: round(light.geo_dist, 7),
      apparentDiameterArcsec: round(apparentDiameterArcsec, 3),
      elongation: round(elongation.elongation), eclipticSeparation: round(elongation.ecliptic_separation),
      bestPeriod: elongation.visibility === 'morning' ? '清晨' : '傍晚',
      bestPeriodEn: elongation.visibility === 'morning' ? 'Morning' : 'Evening',
      visibility,
      ...(Number.isFinite(light.ring_tilt) ? { ringTiltDeg: round(light.ring_tilt) } : {})
    };
  }

  function planets(latitude, longitude, value) {
    const date = asDate(value);
    const observer = makeObserver(latitude, longitude);
    const sunAltitude = bodyHorizontal(AE.Body.Sun, observer, date).altitude;
    return {
      ...baseResult(date, latitude, longitude),
      sunAltitude,
      planets: PLANETS.map(definition => planetSnapshot(definition, observer, date, sunAltitude)),
      method: `astronomy-engine ${ENGINE_VERSION}：Equator+Horizon 计算水、金、火、木、土、天王、海王的地平坐标；Illumination 与 Elongation 提供星等、相位、视直径和离日角。`,
      limitations: [
        ...LIMIT_COMMON,
        '可见性仅为高度、太阳高度与离日角的规则概算，不预测天气、光害、行星表面细节或望远镜成像。'
      ]
    };
  }

  const PLUTO = { id: 'pluto', body: AE.Body.Pluto, name: '冥王星', nameEn: 'Pluto', radiusKm: 1188.3 };
  const SINGLE_PLANET_DEFINITIONS = [...PLANETS, PLUTO];

  function planetDefinition(id) {
    const definition = SINGLE_PLANET_DEFINITIONS.find(item => item.id === id);
    if (!definition) throw new RangeError('planet id 必须是水、金、火、木、土、天王、海王或冥王星 / planet id must identify a supported planet or Pluto.');
    return definition;
  }

  function planet(id, latitude, longitude, value) {
    const definition = planetDefinition(id);
    const date = asDate(value);
    const observer = makeObserver(latitude, longitude);
    const sunAltitude = bodyHorizontal(AE.Body.Sun, observer, date).altitude;
    return {
      ...baseResult(date, latitude, longitude),
      sunAltitude,
      planet: planetSnapshot(definition, observer, date, sunAltitude),
      method: `astronomy-engine ${ENGINE_VERSION}：单一行星快照复用 Equator+Horizon、Illumination 与 Elongation；冥王星使用引擎内置 Pluto 模型。/ Single-body snapshots reuse Equator+Horizon, Illumination and Elongation; Pluto uses the engine's built-in model.`,
      limitations: [
        ...LIMIT_COMMON,
        '相位、视直径与星等为几何近似；可见性规则不包含天气、光害、地形、云量和望远镜成像条件。 / Phase, apparent diameter and magnitude are geometric approximations; visibility excludes weather, skyglow, terrain, cloud and telescope conditions.'
      ]
    };
  }

  function planetSeries(id, latitude, longitude, value, options) {
    const definition = planetDefinition(id);
    const date = asDate(value);
    const observer = makeObserver(latitude, longitude);
    const input = options === undefined ? {} : options;
    requireOptionsObject(input, 'options');
    const startOffsetDays = input.startOffsetDays === undefined ? -180 : input.startOffsetDays;
    const endOffsetDays = input.endOffsetDays === undefined ? 180 : input.endOffsetDays;
    const stepDays = input.stepDays === undefined ? 1 : input.stepDays;
    if (![startOffsetDays, endOffsetDays, stepDays].every(Number.isFinite)) throw new RangeError('时间偏移与步长必须是有限数值 / Offsets and step must be finite numbers.');
    if (startOffsetDays > endOffsetDays) throw new RangeError('startOffsetDays 不能大于 endOffsetDays / startOffsetDays cannot exceed endOffsetDays.');
    if (stepDays <= 0 || stepDays > 30) throw new RangeError('stepDays 必须在 0 至 30 天之间 / stepDays must be greater than 0 and at most 30.');
    const sampleCount = Math.floor((endOffsetDays - startOffsetDays) / stepDays + 1e-9) + 1;
    if (sampleCount > 1000) throw new RangeError('时间序列最多 1000 个采样点 / A time series may contain at most 1000 samples.');
    const samples = [];
    for (let index = 0; index < sampleCount; index += 1) {
      const offsetDays = startOffsetDays + index * stepDays;
      const sampleDate = new Date(date.getTime() + offsetDays * DAY);
      const sunAltitude = bodyHorizontal(AE.Body.Sun, observer, sampleDate).altitude;
      samples.push({
        offsetDays: round(offsetDays, 6),
        time: sampleDate.toISOString(),
        localTime: localIso(sampleDate),
        ...planetSnapshot(definition, observer, sampleDate, sunAltitude)
      });
    }
    const extrema = field => ({
      maximum: samples.reduce((best, sample) => !best || sample[field] > best[field] ? sample : best, null),
      minimum: samples.reduce((best, sample) => !best || sample[field] < best[field] ? sample : best, null)
    });
    return {
      ...baseResult(date, latitude, longitude),
      planet: { id: definition.id, name: definition.name, nameEn: definition.nameEn },
      query: { startOffsetDays, endOffsetDays, stepDays, sampleCount },
      samples,
      extrema: {
        altitude: extrema('altitude'),
        phaseFraction: extrema('phaseFraction'),
        apparentDiameterArcsec: extrema('apparentDiameterArcsec')
      },
      method: `astronomy-engine ${ENGINE_VERSION}：以固定时间步长重复单行星快照，用于比较相位、视直径与几何高度；不插值成连续预报。/ Repeats single-body snapshots at a fixed step to compare phase, apparent diameter and altitude; it is not interpolated into a continuous forecast.`,
      limitations: [
        ...LIMIT_COMMON,
        '采样点之间的短期变化可能被遗漏；最佳采样点不等于精确升落、 transit 或 occultation 时刻。 / Short-term changes between samples may be missed; the best sample is not an exact rise/set, transit or occultation time.'
      ]
    };
  }

  const JUPITER_MOONS = [
    { id: 'io', key: 'io', name: '木卫一', nameEn: 'Io', periodDays: 1.769, color: '#f4d889' },
    { id: 'europa', key: 'europa', name: '木卫二', nameEn: 'Europa', periodDays: 3.551, color: '#d8e6ef' },
    { id: 'ganymede', key: 'ganymede', name: '木卫三', nameEn: 'Ganymede', periodDays: 7.155, color: '#c9b79d' },
    { id: 'callisto', key: 'callisto', name: '木卫四', nameEn: 'Callisto', periodDays: 16.689, color: '#9e9388' }
  ];

  function unitVector(vector) {
    const length = Math.hypot(vector.x, vector.y, vector.z);
    if (!Number.isFinite(length) || length <= 0) throw new RangeError('无法建立木卫投影基向量 / Cannot build a Galilean-moon projection basis.');
    return { x: vector.x / length, y: vector.y / length, z: vector.z / length };
  }

  function dot(first, second) { return first.x * second.x + first.y * second.y + first.z * second.z; }

  function jupiterMoons(latitude, longitude, value) {
    const date = asDate(value);
    const observer = makeObserver(latitude, longitude);
    const jupiterVector = AE.GeoVector(AE.Body.Jupiter, date, true);
    const lineOfSight = unitVector(jupiterVector);
    const north = unitVector({ x: -lineOfSight.x * lineOfSight.z, y: -lineOfSight.y * lineOfSight.z, z: 1 - lineOfSight.z * lineOfSight.z });
    const east = unitVector({ x: north.y * lineOfSight.z - north.z * lineOfSight.y, y: north.z * lineOfSight.x - north.x * lineOfSight.z, z: north.x * lineOfSight.y - north.y * lineOfSight.x });
    const distanceAu = Math.hypot(jupiterVector.x, jupiterVector.y, jupiterVector.z);
    const positions = AE.JupiterMoons(date);
    const arcsecPerAu = RAD * 3600 / distanceAu;
    const moons = JUPITER_MOONS.map(definition => {
      const position = positions[definition.key].position || positions[definition.key];
      const xArcsec = dot(position, east) * arcsecPerAu;
      const yArcsec = dot(position, north) * arcsecPerAu;
      const depthAu = dot(position, lineOfSight);
      return {
        id: definition.id, name: definition.name, nameEn: definition.nameEn,
        periodDays: definition.periodDays, color: definition.color,
        xArcsec: round(xArcsec, 3), yArcsec: round(yArcsec, 3),
        separationArcsec: round(Math.hypot(xArcsec, yArcsec), 3),
        depthAu: round(depthAu, 8), nearSide: depthAu < 0
      };
    });
    const jupiter = planetSnapshot(PLANETS.find(definition => definition.id === 'jupiter'), observer, date);
    return {
      ...baseResult(date, latitude, longitude),
      jupiter,
      orientation: { eastRight: true, northUp: true, basis: 'J2000 赤道天球切平面 / J2000 equatorial sky-plane tangent basis' },
      moons,
      method: `astronomy-engine ${ENGINE_VERSION}：JupiterMoons 提供相对木星的 EQJ 位置，投影到地心视线的东—北切平面；深度只区分前/后侧。 / JupiterMoons supplies EQJ positions relative to Jupiter, projected onto an east–north tangent plane; depth only distinguishes near/far sides.`,
      limitations: [
        ...LIMIT_COMMON,
        '这是相对位置示意，不预测凌木、食、卫星影子或大气变化；未做观测者视差、木星扁率与完整光学 orientation 修正。 / This is a relative-position schematic, not a prediction of transits, eclipses, shadow transits or atmospheric changes; observer parallax, Jovian oblateness and full optical orientation are not modeled.',
        '靠近木星的卫星可能被木星强光淹没；实际能否分辨取决于口径、倍率、视宁度与天空条件。 / Moons close to Jupiter may be lost in its glare; splitting depends on aperture, magnification, seeing and sky conditions.'
      ]
    };
  }

  function moonLibration(value) {
    const date = asDate(value);
    const libration = AE.Libration(date);
    return {
      ...baseResult(date, null, null),
      opticalLibration: {
        eastLongitudeDeg: round(libration.elon, 4),
        northLatitudeDeg: round(libration.elat, 4)
      },
      distanceKm: round(libration.dist_km, 2),
      apparentDiameterArcsec: round(libration.diam_deg * 3600, 3),
      method: `astronomy-engine ${ENGINE_VERSION}：Libration 给出光学天平动、地心距离与视直径；月面标记仅为近似定位。/ Libration supplies optical libration, geocentric distance and apparent diameter; lunar markers are approximate locating aids.`,
      limitations: [
        ...LIMIT_COMMON,
        '光学天平动不等于精确月面坐标投影；未建模观测者视差、月面地形与摄影镜头方向。 / Optical libration is not an exact lunar-surface projection; observer parallax, terrain and camera orientation are not modeled.'
      ]
    };
  }

  /* IMO 2026 Calendar Table 5（Working List of Visual Meteor Showers）的极大太阳黄经。
   * 来源仅供追溯，运行时完全使用此内置表：
   * https://www.imo.net/files/meteor-shower/cal2026.pdf
   * 活动窗口为表列 nominal calendar window，并非精确预报。
   */
  const SHOWERS = [
    { code: '010 QUA', id: 'quadrantids', name: '象限仪座流星雨', nameEn: 'Quadrantids', longitude: 283.15, zhr: 80, start: '12-28', end: '01-12' },
    { code: '006 LYR', id: 'lyrids', name: '天琴座流星雨', nameEn: 'Lyrids', longitude: 32.32, zhr: 18, start: '04-14', end: '04-30' },
    { code: '031 ETA', id: 'eta-aquariids', name: '宝瓶座η流星雨', nameEn: 'Eta Aquariids', longitude: 45.5, zhr: 50, start: '04-19', end: '05-28' },
    { code: '005 SDA', id: 'southern-delta-aquariids', name: '宝瓶座δ南流星雨', nameEn: 'Southern Delta Aquariids', longitude: 128, zhr: 25, start: '07-12', end: '08-23' },
    { code: '007 PER', id: 'perseids', name: '英仙座流星雨', nameEn: 'Perseids', longitude: 140, zhr: 100, start: '07-17', end: '08-24' },
    { code: '008 ORI', id: 'orionids', name: '猎户座流星雨', nameEn: 'Orionids', longitude: 208, zhr: 20, start: '10-02', end: '11-07' },
    { code: '002 STA', id: 'southern-taurids', name: '金牛座南流星雨', nameEn: 'Southern Taurids', longitude: 223, zhr: 7, start: '09-20', end: '11-20' },
    { code: '017 NTA', id: 'northern-taurids', name: '金牛座北流星雨', nameEn: 'Northern Taurids', longitude: 230, zhr: 5, start: '10-20', end: '12-10' },
    { code: '013 LEO', id: 'leonids', name: '狮子座流星雨', nameEn: 'Leonids', longitude: 235.27, zhr: 15, start: '11-06', end: '11-30' },
    { code: '004 GEM', id: 'geminids', name: '双子座流星雨', nameEn: 'Geminids', longitude: 262.2, zhr: 150, start: '12-04', end: '12-20' },
    { code: '015 URS', id: 'ursids', name: '小熊座流星雨', nameEn: 'Ursids', longitude: 270.7, zhr: 10, start: '12-17', end: '12-26' }
  ];

  function monthDayNumber(value) { return Number(value.slice(0, 2)) * 100 + Number(value.slice(3, 5)); }

  function inActivityWindow(date, shower) {
    const current = date.getUTCMonth() * 100 + date.getUTCDate();
    const start = monthDayNumber(shower.start);
    const end = monthDayNumber(shower.end);
    return start <= end ? current >= start && current <= end : current >= start || current <= end;
  }

  function peaksForYear(year) {
    const start = new Date(Date.UTC(year, 0, 1));
    return SHOWERS.map(shower => {
      const event = AE.SearchSunLongitude(shower.longitude, start, 366);
      if (!event) throw new Error(`无法求解 ${shower.nameEn} 的太阳黄经日期。`);
      const peak = new Date(event.date.getTime());
      return {
        id: shower.id, code: shower.code, name: shower.name, nameEn: shower.nameEn,
        peak: peak.toISOString(), peakDateUtc: peak.toISOString().slice(0, 10),
        solarLongitude: shower.longitude, zhr: shower.zhr,
        activityWindow: { start: shower.start, end: shower.end, crossesYear: shower.start > shower.end }
      };
    }).sort((a, b) => Date.parse(a.peak) - Date.parse(b.peak));
  }

  function meteorShowers(value) {
    const date = asDate(value);
    const year = date.getUTCFullYear();
    const annual = peaksForYear(year).map(shower => ({ ...shower, daysFromDate: round((Date.parse(shower.peak) - date.getTime()) / DAY, 3) }));
    const following = peaksForYear(year + 1);
    const upcoming = [...annual, ...following]
      .filter(shower => Date.parse(shower.peak) > date.getTime())
      .sort((a, b) => Date.parse(a.peak) - Date.parse(b.peak))
      .slice(0, 4)
      .map(shower => ({ ...shower, daysUntil: round((Date.parse(shower.peak) - date.getTime()) / DAY, 3) }));
    return {
      date: date.toISOString(), utcYear: year,
      activeEstimate: annual.filter(shower => inActivityWindow(date, SHOWERS.find(item => item.id === shower.id))),
      upcoming,
      showers: annual,
      method: `astronomy-engine ${ENGINE_VERSION} SearchSunLongitude 求解内置 IMO 2026 Table 5 太阳黄经对应的 UTC 极大日期；无联网更新。`,
      limitations: [
        ...LIMIT_COMMON,
        'IMO 黄经多为约 1° 级平均值，实际极大可年际变化；本结果不是年度爆发或精确时刻预报。',
        'ZHR 为理想观测条件参考值；活动窗口为名义日期，未计算当地辐射点高度、月光、天气和云量。'
      ]
    };
  }

  const DEEP_SKY_COORDINATES = {
    M42: { ra: 5.5881, dec: -5.3916 },
    M45: { ra: 3.7917, dec: 24.1167 },
    M31: { ra: 0.7123, dec: 41.2694 }
  };

  function catalogHorizontal(ra, dec, observer, date) {
    if (!Number.isFinite(ra) || !Number.isFinite(dec) || dec < -90 || dec > 90) return null;
    const time = AE.MakeTime(date);
    const raRadians = normalize(ra, 24) * 15 * DEG;
    const decRadians = dec * DEG;
    const vector = new AE.Vector(
      Math.cos(decRadians) * Math.cos(raRadians),
      Math.cos(decRadians) * Math.sin(raRadians),
      Math.sin(decRadians), time
    );
    const equatorOfDate = AE.RotateVector(AE.Rotation_EQJ_EQD(time), vector);
    const horizontal = AE.RotateVector(AE.Rotation_EQD_HOR(time, observer), equatorOfDate);
    const sphere = AE.HorizonFromVector(horizontal, 'normal');
    return { altitude: round(sphere.lat), azimuth: round(normalize(sphere.lon)) };
  }

  const TARGET_TYPE_ALIASES = {
    star: 'stars', stars: 'stars', 'deep-sky': 'deep-sky', deepsky: 'deep-sky', 'deep sky': 'deep-sky',
    planet: 'planets', planets: 'planets', moon: 'moon', all: 'all'
  };
  const ALL_TARGET_TYPES = ['stars', 'deep-sky', 'planets', 'moon'];

  function normalizeTargetTypes(value) {
    if (value === undefined || value === null || value === '') return ALL_TARGET_TYPES;
    const requested = Array.isArray(value) ? value : String(value).split(',');
    const selected = new Set();
    for (const entry of requested) {
      const type = TARGET_TYPE_ALIASES[String(entry).trim().toLowerCase()];
      if (!type) throw new RangeError('targetTypes 仅支持 stars、deep-sky、planets、moon 或 all。');
      if (type === 'all') return ALL_TARGET_TYPES;
      selected.add(type);
    }
    return selected.size ? ALL_TARGET_TYPES.filter(type => selected.has(type)) : ALL_TARGET_TYPES;
  }

  function magnitudeLimit(value) {
    if (value === undefined || value === null || value === '') return null;
    if (!Number.isFinite(value) || value < -30 || value > 30) throw new RangeError('maxMagnitude 必须在 −30 至 30 之间。');
    return value;
  }

  function withinMagnitude(magnitude, limit) {
    return limit === null || (Number.isFinite(magnitude) && magnitude <= limit);
  }

  function queryTargets(data, settings, value) {
    const input = settings || {};
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('settings 必须是对象。');
    const date = asDate(value === undefined ? input.date : value);
    const observer = makeObserver(input.latitude, input.longitude);
    const minimumAltitude = input.minimumAltitude === undefined ? 0 : input.minimumAltitude;
    if (!Number.isFinite(minimumAltitude) || minimumAltitude < -90 || minimumAltitude > 90) throw new RangeError('minimumAltitude 必须在 −90 至 90 之间。');
    const maxMagnitude = magnitudeLimit(input.maxMagnitude);
    const types = normalizeTargetTypes(input.targetTypes);
    const targetLimit = input.targetLimit === undefined ? 200 : input.targetLimit;
    if (!Number.isInteger(targetLimit) || targetLimit < 1 || targetLimit > 300) throw new RangeError('targetLimit 必须是 1 至 300 的整数。');
    const source = data || {};
    const targets = [];
    const addCatalog = (item, type, extra = {}) => {
      const position = catalogHorizontal(item.ra, item.dec, observer, date);
      if (!position || position.altitude < minimumAltitude || !withinMagnitude(item.magnitude, maxMagnitude)) return;
      targets.push({
        id: String(item.id), type, ...displayName(item), magnitude: Number.isFinite(item.magnitude) ? round(item.magnitude, 3) : null,
        altitude: position.altitude, azimuth: position.azimuth, aboveHorizon: position.altitude >= 0,
        direction: normalize(position.azimuth), ra: round(item.ra, 6), dec: round(item.dec, 6),
        ...extra
      });
    };
    if (types.includes('stars')) {
      for (const star of Array.isArray(source.stars) ? source.stars : []) {
        if (!star || !Number.isFinite(star.ra) || !Number.isFinite(star.dec)) continue;
        addCatalog(star, 'star', {
          latin: star.latin || '', constellation: star.constellation || '', constellationEn: star.constellationEn || ''
        });
      }
    }
    if (types.includes('deep-sky')) {
      for (const item of Array.isArray(source.deepSky) ? source.deepSky : []) {
        if (!item) continue;
        const coordinates = Number.isFinite(item.ra) && Number.isFinite(item.dec)
          ? item : DEEP_SKY_COORDINATES[String(item.id).toUpperCase()];
        if (!coordinates) continue;
        addCatalog({ ...item, ra: coordinates.ra, dec: coordinates.dec }, 'deep-sky', {
          objectType: item.type || '', objectTypeEn: item.typeEn || '', equipment: item.equipment || '', equipmentEn: item.equipmentEn || '',
          nakedEye: item.nakedEye || '', nakedEyeEn: item.nakedEyeEn || '', finding: item.finding || '', findingEn: item.findingEn || ''
        });
      }
    }
    const bodyTarget = (definition, type, extra = {}) => {
      const position = bodyHorizontal(definition.body, observer, date);
      if (position.altitude < minimumAltitude || !withinMagnitude(extra.magnitude, maxMagnitude)) return;
      targets.push({
        id: definition.id, type, name: definition.name, nameEn: definition.nameEn,
        magnitude: extra.magnitude ?? null, altitude: position.altitude, azimuth: position.azimuth,
        aboveHorizon: position.altitude >= 0, direction: position.azimuth, ...extra
      });
    };
    if (types.includes('planets')) {
      for (const definition of PLANETS) {
        const snapshot = planetSnapshot(definition, observer, date);
        const details = (source.planets || []).find(item => item.id === definition.id) || {};
        bodyTarget(definition, 'planet', {
          magnitude: snapshot.magnitude, elongation: snapshot.elongation, phaseFraction: snapshot.phaseFraction,
          apparentDiameterArcsec: snapshot.apparentDiameterArcsec, visibility: snapshot.visibility,
          observation: details.observation || '', observationEn: details.observationEn || '',
          equipment: details.telescope || '', equipmentEn: details.telescopeEn || ''
        });
      }
    }
    if (types.includes('moon')) {
      const illumination = AE.Illumination(AE.Body.Moon, date);
      const distanceKm = illumination.geo_dist * 149597870.7;
      bodyTarget({ id: 'moon', body: AE.Body.Moon, name: '月球', nameEn: 'Moon' }, 'moon', {
        magnitude: round(illumination.mag), phaseFraction: round(illumination.phase_fraction, 5),
        illuminatedPercent: round(illumination.phase_fraction * 100, 2),
        apparentDiameterArcsec: round(2 * Math.asin(clamp(1737.4 / distanceKm, -1, 1)) * RAD * 3600, 3)
      });
    }
    targets.sort((a, b) => b.altitude - a.altitude
      || (Number.isFinite(a.magnitude) && Number.isFinite(b.magnitude) ? a.magnitude - b.magnitude : 0)
      || a.type.localeCompare(b.type) || a.id.localeCompare(b.id));
    const limited = targets.slice(0, targetLimit);
    return {
      ...baseResult(date, input.latitude, input.longitude),
      query: { targetTypes: types, minimumAltitude, maxMagnitude, targetLimit, exactTime: true },
      targets: limited,
      counts: {
        total: limited.length,
        stars: limited.filter(item => item.type === 'star').length,
        deepSky: limited.filter(item => item.type === 'deep-sky').length,
        planets: limited.filter(item => item.type === 'planet').length,
        moon: limited.filter(item => item.type === 'moon').length,
        beforeLimit: targets.length
      },
      method: `astronomy-engine ${ENGINE_VERSION}：目录 J2000 坐标先经 Rotation_EQJ_EQD 转到当日赤道，再经 Rotation_EQD_HOR 求地平位置；行星与月球使用 Equator+Horizon。`,
      limitations: [
        ...LIMIT_COMMON,
        '查询只覆盖传入目录；未列入目录的恒星与深空目标不会出现。视星等筛选不判断器材、表面亮度或实际可见性。',
        '标准折射与几何高度不等同于现场可观测性；不使用实时天气、光害、云量或地形数据。'
      ]
    };
  }

  function compareLatitudes(data, settings, value) {
    const input = settings || {};
    if (!Number.isFinite(input.latitude) || !Number.isFinite(input.comparisonLatitude)) throw new RangeError('latitude 与 comparisonLatitude 必须为有限数值。');
    const date = asDate(value === undefined ? input.date : value);
    const common = { ...input, targetLimit: 300 };
    const first = queryTargets(data, common, date);
    const second = queryTargets(data, { ...common, latitude: input.comparisonLatitude }, date);
    const secondById = new Map(second.targets.map(item => [`${item.type}:${item.id}`, item]));
    const firstById = new Map(first.targets.map(item => [`${item.type}:${item.id}`, item]));
    const keys = [...new Set([...firstById.keys(), ...secondById.keys()])];
    const comparisons = keys.map(key => {
      const a = firstById.get(key) || null;
      const b = secondById.get(key) || null;
      return {
        key, target: a || b,
        first: a, second: b,
        altitudeDifference: a && b ? round(b.altitude - a.altitude, 3) : null,
        azimuthDifference: a && b ? round(((b.azimuth - a.azimuth + 540) % 360) - 180, 3) : null,
        visibilityChanged: Boolean(a) !== Boolean(b)
      };
    }).sort((a, b) => (b.first?.altitude ?? -90) - (a.first?.altitude ?? -90));
    return {
      date: date.toISOString(),
      longitude: round(input.longitude, 6),
      first: { latitude: round(input.latitude, 6), result: first },
      second: { latitude: round(input.comparisonLatitude, 6), result: second },
      comparisons,
      method: `astronomy-engine ${ENGINE_VERSION}：两个纬度使用完全相同时刻、经度、目录与筛选条件分别计算。`,
      limitations: [
        ...LIMIT_COMMON,
        '差异只来自纬度几何；不包含地形、建筑、天气、光害、观测者身高与当地时区差异。',
        '方位角差按最短角差归一化到 −180° 至 180°；缺失目标表示未通过筛选或不在目录中。'
      ]
    };
  }

  function displayName(item) {
    return { name: item.name || item.nameEn || item.latin || item.id, nameEn: item.nameEn || item.latin || item.id || item.name };
  }

  function moonPenalty(altitude, illumination) {
    if (altitude < -5) return 0;
    return illumination * clamp((altitude + 5) / 25, 0, 1) * 45;
  }

  function tonightTargets(data, settings, value) {
    const date = asDate(value);
    const input = settings || {};
    const observer = makeObserver(input.latitude, input.longitude);
    const minimumAltitude = input.minimumAltitude === undefined ? 10 : input.minimumAltitude;
    if (!Number.isFinite(minimumAltitude) || minimumAltitude < -90 || minimumAltitude > 90) throw new RangeError('minimumAltitude 必须在 −90 至 90 之间。');
    const targetLimit = clamp(Math.round(input.targetLimit ?? input.limit ?? 5) || 5, 1, 20);
    const maxMagnitude = magnitudeLimit(input.maxMagnitude);
    const targetTypes = normalizeTargetTypes(input.targetTypes === undefined ? ['stars', 'deep-sky', 'planets'] : input.targetTypes);
    const maxSunAltitude = input.maxSunAltitude === undefined ? -6 : input.maxSunAltitude;
    if (!Number.isFinite(maxSunAltitude) || maxSunAltitude < -90 || maxSunAltitude > 90) throw new RangeError('maxSunAltitude 必须在 −90 至 90 之间。');
    const source = data || {};
    const dayStart = localDayStart(date);
    const nextStart = new Date(dayStart.getTime() + DAY);
    const sun = sunEvents(input.latitude, input.longitude, date);
    const windowStartDate = sun.civilTwilight.dusk?.end?.time ? new Date(sun.civilTwilight.dusk.end.time)
      : sun.sunset?.time ? new Date(sun.sunset.time) : dayStart;
    const dawnDate = findDayEvent(AE.Body.Sun, observer, 1, nextStart, -6)
      || findDayEvent(AE.Body.Sun, observer, 1, nextStart, null) || nextStart;
    const windowEndDate = dawnDate > windowStartDate ? dawnDate : nextStart;
    const sampleTimes = [];
    for (let time = windowStartDate.getTime(); time <= windowEndDate.getTime(); time += 30 * 60000) sampleTimes.push(new Date(time));
    if (!sampleTimes.length || sampleTimes[sampleTimes.length - 1].getTime() < windowEndDate.getTime()) sampleTimes.push(windowEndDate);
    const darkSamples = sampleTimes.filter(time => bodyHorizontal(AE.Body.Sun, observer, time).altitude <= maxSunAltitude);
    const midpoint = new Date((windowStartDate.getTime() + windowEndDate.getTime()) / 2);
    const phase = phaseAt(midpoint);

    function bestCatalogTarget(item, coordinates) {
      let best = null;
      for (const time of darkSamples) {
        const position = catalogHorizontal(coordinates.ra, coordinates.dec, observer, time);
        if (!best || position.altitude > best.altitude) best = { time, ...position };
      }
      return best;
    }

    function finishTarget(item, best, score, extra) {
      return {
        id: item.id, ...displayName(item), bestTime: best.time.toISOString(), bestLocalTime: localIso(best.time),
        bestAltitude: best.altitude, bestAzimuth: best.azimuth, score: round(clamp(score, 0, 100), 1),
        ...(extra || {})
      };
    }

    const brightStars = [];
    for (const star of Array.isArray(source.stars) ? source.stars : []) {
      if (!targetTypes.includes('stars') || !Number.isFinite(star.ra) || !Number.isFinite(star.dec) || !Number.isFinite(star.magnitude) || !withinMagnitude(star.magnitude, maxMagnitude)) continue;
      const best = bestCatalogTarget(star, star);
      if (!best || best.altitude < minimumAltitude) continue;
      const moonAltitude = bodyHorizontal(AE.Body.Moon, observer, best.time).altitude;
      const penalty = moonPenalty(moonAltitude, phase.illumination);
      brightStars.push(finishTarget(star, best, 60 - star.magnitude * 4 + best.altitude * .6 - penalty * .3, {
        type: 'star', magnitude: star.magnitude,
        constellation: star.constellation || '', constellationEn: star.constellationEn || '',
        moonInterference: round(penalty, 1)
      }));
    }

    const deepSky = [];
    const unlocatedDeepSky = [];
    for (const item of Array.isArray(source.deepSky) ? source.deepSky : []) {
      if (!targetTypes.includes('deep-sky') || !withinMagnitude(item.magnitude, maxMagnitude)) continue;
      const coordinates = Number.isFinite(item.ra) && Number.isFinite(item.dec)
        ? item : DEEP_SKY_COORDINATES[String(item.id).toUpperCase()];
      if (!coordinates) { unlocatedDeepSky.push(item.id); continue; }
      const best = bestCatalogTarget(item, coordinates);
      if (!best || best.altitude < minimumAltitude) continue;
      const moonAltitude = bodyHorizontal(AE.Body.Moon, observer, best.time).altitude;
      const penalty = moonPenalty(moonAltitude, phase.illumination);
      deepSky.push(finishTarget(item, best, best.altitude * 2.2 - penalty, {
        type: 'deep-sky', objectType: item.type || '', objectTypeEn: item.typeEn || '',
        observing: item.observing || '', moonInterference: round(penalty, 1)
      }));
    }

    const planetTargets = [];
    for (const definition of PLANETS) {
      if (!targetTypes.includes('planets')) continue;
      let best = null;
      for (const time of darkSamples) {
        const snapshot = planetSnapshot(definition, observer, time);
        if (!best || snapshot.altitude > best.altitude) best = { time, snapshot };
      }
      if (!best || best.snapshot.altitude < minimumAltitude) continue;
      const snapshot = best.snapshot;
      if (!withinMagnitude(snapshot.magnitude, maxMagnitude)) continue;
      planetTargets.push(finishTarget(
        { id: definition.id, name: definition.name, nameEn: definition.nameEn },
        { time: best.time, altitude: snapshot.altitude, azimuth: snapshot.azimuth },
        snapshot.altitude + snapshot.elongation * .25 + (6 - snapshot.magnitude) * 2,
        {
          type: 'planet', magnitude: snapshot.magnitude, elongation: snapshot.elongation,
          phaseFraction: snapshot.phaseFraction, phaseAngleDeg: snapshot.phaseAngleDeg,
          apparentDiameterArcsec: snapshot.apparentDiameterArcsec, visibility: snapshot.visibility,
          ...(Number.isFinite(snapshot.ringTiltDeg) ? { ringTiltDeg: snapshot.ringTiltDeg } : {})
        }
      ));
    }

    const moonTargets = [];
    if (targetTypes.includes('moon')) {
      let best = null;
      for (const time of darkSamples) {
        const position = bodyHorizontal(AE.Body.Moon, observer, time);
        const light = AE.Illumination(AE.Body.Moon, time);
        if (!best || position.altitude > best.altitude) best = { time, position, magnitude: round(light.mag) };
      }
      if (best && best.position.altitude >= minimumAltitude && withinMagnitude(best.magnitude, maxMagnitude)) {
        moonTargets.push(finishTarget(
          { id: 'moon', name: '月球', nameEn: 'Moon' },
          { time: best.time, altitude: best.position.altitude, azimuth: best.position.azimuth },
          best.position.altitude * 1.5 + (10 - best.magnitude) * 2,
          { type: 'moon', magnitude: best.magnitude }
        ));
      }
    }

    const sortTargets = items => items.sort((a, b) => b.score - a.score || b.bestAltitude - a.bestAltitude).slice(0, targetLimit);
    return {
      date: date.toISOString(), localDate: localDate(date), latitude: round(input.latitude, 6), longitude: round(input.longitude, 6),
      observingWindow: {
        start: timeObject(windowStartDate), end: timeObject(windowEndDate),
        darkness: sun.civilTwilight.dusk?.end && dawnDate ? '民用暮光至次日民用晨光' : '日出/日落或极区回退窗口',
        maxSunAltitude, hasDarkSamples: darkSamples.length > 0, sampleMinutes: 30
      },
      moon: { at: midpoint.toISOString(), ...phase },
      brightStars: sortTargets(brightStars), deepSky: sortTargets(deepSky), planets: sortTargets(planetTargets), moonTargets: sortTargets(moonTargets),
      query: { targetTypes, maxMagnitude, minimumAltitude, targetLimit },
      counts: {
        brightStars: Math.min(brightStars.length, targetLimit), deepSky: Math.min(deepSky.length, targetLimit),
        planets: Math.min(planetTargets.length, targetLimit), moon: Math.min(moonTargets.length, targetLimit)
      },
      unlocatedDeepSky,
      method: `astronomy-engine ${ENGINE_VERSION}：J2000 星表坐标经 Rotation_EQJ_EQD 与 Rotation_EQD_HOR 转换，在民用暗夜窗口内每 30 分钟采样；行星与月相使用同一本地引擎。`,
      limitations: [
        ...LIMIT_COMMON,
        '目标类型、最低高度与视星等上限由调用者筛选；目录缺坐标的目标会明确列入 unlocatedDeepSky，不补造位置。',
        '最佳高度是 30 分钟采样近似；月光扣分为启发式，不能替代当地云量、光害和辐射点/目标升落预报。'
      ]
    };
  }

  return {
    version: VERSION,
    engine: { name: 'astronomy-engine', version: ENGINE_VERSION, license: 'MIT', build: 'astronomy.browser.js (UMD)' },
    sunEvents, moonPhase, moonEvents, planets, planet, planetSeries, jupiterMoons, moonLibration,
    meteorShowers, tonightTargets, conjunctions, sunsetConditions, queryTargets, compareLatitudes
  };
});
