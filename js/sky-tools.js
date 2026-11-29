/* 认星与导航的独立纯计算模块：不访问 DOM、网络或共享状态。 */
(function (root) {
  'use strict';

  const DEG = Math.PI / 180;
  const DAY_MS = 86400000;
  const POLARIS_OFFSET_DEGREES = 0.75;
  const FIST_ANGLE_DEGREES = 10;
  const SOLAR_DAY_MINUTES = 1440;
  const SIDEREAL_DAY_MINUTES = 1436.068;
  const DAILY_ADVANCE_MINUTES = SOLAR_DAY_MINUTES - SIDEREAL_DAY_MINUTES;

  const polarisLimitations = Object.freeze([
    '一拳约10°只适合臂展与手部比例相近的粗估，个体差异可达数度。',
    '纬度粗估为北极星高度；北极星绕北天极转动，修正量随时间在约 ±0.75° 内变化，因此结果给范围而非单一精密值。',
    '仅适用于北半球认星；地平线遮挡、折射、眼高与气压未计入，赤道附近不宜使用。'
  ]);
  const pointerLimitations = Object.freeze([
    '这是二维投影点的几何延长，不是球面天体坐标的精密解算；画面旋转或投影畸变会改变交点。',
    '延长线只指向目标附近，不能保证目标一定可见；需结合地平线、天气、月相与光害判断。',
    '北斗约5倍指向北极星附近；南十字4—4.5倍指向南天极附近，南天极没有一等亮星作直接标志。'
  ]);
  const magnitudeLimitations = Object.freeze([
    '比值表示天体1与天体2的辐射流量比；星等差为负时比值小于1。',
    '直接比较时应使用同一测光波段；星际消光、仪器响应与大气衰减会改变实测星等。',
    '视星等还包含距离因素，流量比不等于物理大小或发光能力之比。'
  ]);
  const parallaxLimitations = Object.freeze([
    'parallaxDistance 的参数单位是角秒（arcsec）：d(pc)＝1/p(arcsec)；100 角秒对应 0.01 pc。',
    '毫角秒必须使用 parallaxDistanceMas：d(pc)＝1000/p(mas)；100 mas 对应 10 pc。',
    '采用周年视差与小角近似，忽略自行、相对论效应及测量误差；负视差或零视差不能给出有效距离。'
  ]);
  const solarNoonLimitations = Object.freeze([
    '返回太阳中心在当地真太阳时的几何上中天高度，不等于钟表12:00或民用时区正午。',
    '未计大气折射、太阳视半径、地形遮挡和眼高；实际日出日落时刻需另查星历。',
    'declination 应取当日太阳赤纬；超出±23.44°的输入只是几何演示，并非真实太阳赤纬。'
  ]);
  const siderealLimitations = Object.freeze([
    '每日提前量由平均太阳日与恒星日之差得到，所有恒星的过中天提前量近似相同，不随赤经改变。',
    '赤经只决定恒星时与哪颗星过中天的对应关系；换算采用1小时＝15°。',
    '未计岁差、自行、均时差、民用时与夏令时；升落提前量还随赤纬、纬度和地平线遮挡变化。'
  ]);
  const solarDeclinationLimitations = Object.freeze([
    '采用 fractional-year 傅里叶近似，误差通常约零点几度，不能替代精密太阳星历。',
    '按UTC日期与时刻计算；跨地方太阳日或历史历法日期需先统一时间基准。',
    '未计气动视差、光行时和地心坐标精修，也不用于日食预报或望远镜自动指向。'
  ]);
  const seasonLimitations = Object.freeze([
    '日期为北半球天文季节的近似锚点，南半球季节相反；太阳赤纬不是逐日定值。',
    '星座高度、朝向与可见性随纬度、地方时、月相、天气和光害变化。',
    '只作认星与学习提示，不替代当日星图、地图或安全导航。'
  ]);

  const POINTER_RULES = Object.freeze({
    bigDipper: Object.freeze({
      start: Object.freeze({ name: 'Merak', zh: '天璇' }),
      end: Object.freeze({ name: 'Dubhe', zh: '天枢' }),
      multiplier: 5,
      target: 'Polaris',
      limitations: pointerLimitations
    }),
    southernCross: Object.freeze({
      start: Object.freeze({ name: 'Acrux', zh: '十字架二' }),
      end: Object.freeze({ name: 'Gacrux', zh: '十字架一' }),
      multiplierRange: Object.freeze([4, 4.5]),
      target: 'South celestial pole',
      limitations: pointerLimitations
    })
  });

  const timeSeasonGuide = Object.freeze([
    Object.freeze({
      id: 'spring', name: '春分前后', nameEn: 'Around the vernal equinox',
      anchorDate: '03-20', solarDeclinationDegrees: 0,
      northernSky: '太阳赤纬近0°、全球昼夜近等长；可用北斗斗口指北，仙后座常与北斗分居北极星两侧。',
      southernSky: '由半人马座α、β连线寻找南十字，再由十字架二指向十字架一并延长4—4.5倍找南天极。',
      limitations: seasonLimitations
    }),
    Object.freeze({
      id: 'summer', name: '夏至前后', nameEn: 'Around the summer solstice',
      anchorDate: '06-21', solarDeclinationDegrees: 23.44,
      northernSky: '北半球白昼较长、正午太阳较高；夜间仍以斗口延长线指北极星，不能把太阳方位直接当夜间方位。',
      southernSky: '南半球白昼较短；入夜后沿用南十字与半人马座双星定位，南天极方向仍为正南。',
      limitations: seasonLimitations
    }),
    Object.freeze({
      id: 'autumn', name: '秋分前后', nameEn: 'Around the autumnal equinox',
      anchorDate: '09-23', solarDeclinationDegrees: 0,
      northernSky: '太阳赤纬再次近0°；北斗与仙后座相对北极星的位置随夜晚时刻改变，先认形状再作延长线。',
      southernSky: '昼夜近等长；辨认南十字时可用半人马座α、β延长线交叉核对，避免把伪十字当作目标。',
      limitations: seasonLimitations
    }),
    Object.freeze({
      id: 'winter', name: '冬至前后', nameEn: 'Around the winter solstice',
      anchorDate: '12-21', solarDeclinationDegrees: -23.44,
      northernSky: '北半球白昼较短、正午太阳较低；冬季夜晚可用高悬的仙后座辅助寻找北极星。',
      southernSky: '南半球白昼较长、正午太阳较高；夜间用南十字找南天极，必要时以半人马座双星确认星形。',
      limitations: seasonLimitations
    })
  ]);

  function finiteNumber(value, label) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new TypeError(`${label} 必须是有限数值。`);
    }
    return value;
  }

  function boundedNumber(value, label, minimum, maximum) {
    finiteNumber(value, label);
    if (value < minimum || value > maximum) {
      throw new RangeError(`${label} 必须在 ${minimum} 至 ${maximum} 之间。`);
    }
    return value;
  }

  function readPoint(value, label) {
    const point = Array.isArray(value) ? { x: value[0], y: value[1] } : value;
    if (!point || typeof point !== 'object') throw new TypeError(`${label} 必须是 {x, y} 或 [x, y]。`);
    return { x: finiteNumber(point.x, `${label}.x`), y: finiteNumber(point.y, `${label}.y`) };
  }

  function normalizeHemisphere(value) {
    const hemisphere = String(value || '').trim().toLowerCase();
    if (['north', 'northern', 'n', '北', '北半球'].includes(hemisphere)) return 'north';
    if (['south', 'southern', 's', '南', '南半球'].includes(hemisphere)) return 'south';
    throw new TypeError('hemisphere 必须是 north 或 south。');
  }

  function pointerRuleKey(target) {
    const key = String(target || '').toLowerCase().replace(/[\s_-]/g, '');
    if (key.includes('polaris') || key.includes('bigdipper') || key.includes('北斗') || key.includes('北天极')) return 'bigDipper';
    if (key.includes('southerncross') || key.includes('southcelestialpole') || key.includes('southpole') || key.includes('南十字') || key.includes('南天极')) return 'southernCross';
    return 'custom';
  }

  function polarisLatitude(fistsOrAngle, mode = 'fists') {
    const input = finiteNumber(fistsOrAngle, 'fistsOrAngle');
    if (input < 0) throw new RangeError('fistsOrAngle 不能为负。');
    const normalizedMode = String(mode).trim().toLowerCase();
    const isFists = ['fist', 'fists', '拳', '拳数'].includes(normalizedMode);
    const isAngle = ['angle', 'angles', 'degree', 'degrees', 'deg', '度', '角度'].includes(normalizedMode);
    if (!isFists && !isAngle) throw new TypeError('mode 必须是 fists 或 angle。');
    const polarisAltitudeDegrees = isFists ? input * FIST_ANGLE_DEGREES : input;
    boundedNumber(polarisAltitudeDegrees, '北极星高度', 0, 90);
    const latitude = polarisAltitudeDegrees;
    return {
      value: latitude,
      latitude,
      latitudeDegrees: latitude,
      latitudeRange: [Math.max(-90, latitude - POLARIS_OFFSET_DEGREES), Math.min(90, latitude + POLARIS_OFFSET_DEGREES)],
      polarisAltitudeDegrees,
      offsetDegrees: POLARIS_OFFSET_DEGREES,
      input: { value: input, mode: isFists ? 'fists' : 'angle' },
      formula: 'latitude ≈ Polaris altitude；北极星绕北天极转动带来约 ±0.75° 修正范围',
      limitations: polarisLimitations
    };
  }

  function pointerExtension(start, end, distanceMultiplier, target) {
    const from = readPoint(start, 'start');
    const to = readPoint(end, 'end');
    const ruleKey = pointerRuleKey(target);
    const rule = POINTER_RULES[ruleKey];
    const defaultMultiplier = ruleKey === 'southernCross' ? 4.5 : rule?.multiplier;
    const multiplier = distanceMultiplier === undefined ? defaultMultiplier : finiteNumber(distanceMultiplier, 'distanceMultiplier');
    if (multiplier === undefined || multiplier <= 0) throw new RangeError('distanceMultiplier 必须是正数。');
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const point = { x: to.x + dx * multiplier, y: to.y + dy * multiplier };
    const segmentLength = Math.hypot(dx, dy);
    if (segmentLength === 0) throw new RangeError('start 与 end 不能重合。');
    const limitations = [...pointerLimitations];
    const recommended = ruleKey === 'southernCross' ? '4—4.5' : rule ? String(rule.multiplier) : null;
    if (recommended && ((ruleKey === 'southernCross' && (multiplier < 4 || multiplier > 4.5)) || (ruleKey === 'bigDipper' && multiplier !== 5))) {
      limitations.push(`当前 ${multiplier} 倍不是该目标的推荐 ${recommended} 倍，结果仅为自定义几何点。`);
    }
    return {
      value: point,
      point,
      x: point.x,
      y: point.y,
      start: from,
      end: to,
      distanceMultiplier: multiplier,
      recommendedMultiplier: recommended,
      target: String(target || 'custom'),
      targetKey: ruleKey,
      segmentLength,
      extensionLength: segmentLength * multiplier,
      formula: 'point = end + distanceMultiplier × (end − start)；倍数指从 end 继续延长的长度 / 原线段长度',
      limitations
    };
  }

  function magnitudeRatio(m1, m2) {
    const first = finiteNumber(m1, 'm1');
    const second = finiteNumber(m2, 'm2');
    const magnitudeDifference = second - first;
    const ratio = Math.pow(10, 0.4 * magnitudeDifference);
    if (!Number.isFinite(ratio)) throw new RangeError('星等差过大，无法用有限数值表示流量比。');
    return {
      value: ratio,
      ratio,
      fluxRatio: ratio,
      m1: first,
      m2: second,
      magnitudeDifference,
      brighter: first === second ? 'same' : first < second ? 'm1' : 'm2',
      brighterToFainterRatio: Math.pow(10, 0.4 * Math.abs(magnitudeDifference)),
      formula: 'F1/F2 = 10^(0.4 × (m2 − m1))',
      limitations: magnitudeLimitations
    };
  }

  function parallaxDistance(parallaxArcsec) {
    const parallax = finiteNumber(parallaxArcsec, 'parallaxArcsec');
    if (parallax <= 0) throw new RangeError('视差必须大于0。');
    const distancePc = 1 / parallax;
    return {
      value: distancePc, parsecs: distancePc, distancePc, lightYears: distancePc * 3.26156,
      parallaxArcseconds: parallax, parallaxMilliarcseconds: parallax * 1000,
      unitConvention: 'arcseconds (arcsec)', formula: 'd(pc) = 1/p(arcsec)', limitations: parallaxLimitations
    };
  }

  function parallaxDistanceMas(parallaxMas) {
    const parallax = finiteNumber(parallaxMas, 'parallaxMas');
    if (parallax <= 0) throw new RangeError('视差必须大于0。');
    const distancePc = 1000 / parallax;
    return {
      value: distancePc, parsecs: distancePc, distancePc, lightYears: distancePc * 3.26156,
      parallaxMilliarcseconds: parallax, parallaxArcseconds: parallax / 1000,
      unitConvention: 'milliarcseconds (mas)', formula: 'd(pc) = 1000/p(mas)', limitations: parallaxLimitations
    };
  }

  function solarNoonAltitude(latitude, declination) {
    const latitudeDegrees = boundedNumber(latitude, 'latitude', -90, 90);
    const declinationDegrees = boundedNumber(declination, 'declination', -90, 90);
    const zenithDistance = Math.abs(latitudeDegrees - declinationDegrees);
    const altitude = 90 - zenithDistance;
    const limitations = [...solarNoonLimitations];
    if (Math.abs(declinationDegrees) > 23.44) limitations.push('当前 declination 超出真实太阳赤纬范围，结果仅用于几何验证。');
    return {
      value: altitude,
      altitude,
      altitudeDegrees: altitude,
      latitude: latitudeDegrees,
      declination: declinationDegrees,
      zenithDistance,
      aboveHorizon: altitude > 0,
      formula: 'h_noon = 90° − |latitude − declination|',
      limitations
    };
  }

  function siderealAdvanceMinutes(starRaDegrees) {
    const starRa = boundedNumber(starRaDegrees, 'starRaDegrees', 0, 360);
    const raToSiderealTimeMinutes = starRa * 4;
    return {
      value: raToSiderealTimeMinutes,
      minutes: raToSiderealTimeMinutes,
      raMinutes: raToSiderealTimeMinutes,
      dailyAdvanceMinutes: DAILY_ADVANCE_MINUTES,
      dailyAdvanceValue: DAILY_ADVANCE_MINUTES,
      approximateDailyAdvanceMinutes: 4,
      starRaDegrees: starRa,
      normalizedRaDegrees: ((starRa % 360) + 360) % 360,
      raToSiderealTimeMinutes,
      hourAngleAdvanceDegrees: DAILY_ADVANCE_MINUTES / 4,
      explanation: `赤经 ${starRa}° 对应恒星时 ${raToSiderealTimeMinutes.toFixed(2)} 分钟；恒星日比太阳日短约3分56秒，所以同一恒星每天约提前4分钟过中天。`,
      formula: 'daily advance = 1440 − 1436.068 ≈ 3.932 min; RA time = RA × 4 min',
      limitations: siderealLimitations
    };
  }

  function solarDeclinationApprox(date) {
    if (date === null || date === undefined || date === '') throw new TypeError('date 必须是有效 Date、时间戳或日期字符串。');
    // 仅日期字符串按 UTC 解析，避免主机时区改变纯函数结果。
    const instant = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : new Date(date);
    if (Number.isNaN(instant.getTime())) throw new TypeError('date 必须是有效日期。');
    const year = instant.getUTCFullYear();
    const yearStart = Date.UTC(year, 0, 1);
    const nextYear = Date.UTC(year + 1, 0, 1);
    const daysInYear = (nextYear - yearStart) / DAY_MS;
    const dayOfYear = (instant.getTime() - yearStart) / DAY_MS + 1;
    const utcHour = instant.getUTCHours() + instant.getUTCMinutes() / 60 + instant.getUTCSeconds() / 3600;
    const gamma = 2 * Math.PI / daysInYear * (dayOfYear - 1 + (utcHour - 12) / 24);
    const declinationRadians =
      0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma)
      - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma)
      - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);
    const degrees = declinationRadians / DEG;
    return {
      value: degrees,
      degrees,
      declinationDegrees: degrees,
      dateUtc: instant.toISOString(),
      utcDate: instant.toISOString().slice(0, 10),
      dayOfYear,
      approximation: 'NOAA fractional-year Fourier series',
      limitations: solarDeclinationLimitations
    };
  }

  function navigationDecision(options) {
    if (!options || typeof options !== 'object') throw new TypeError('navigationDecision 需要选项对象。');
    const hemisphere = normalizeHemisphere(options.hemisphere);
    const hasBigDipper = options.hasBigDipper === true;
    const hasCassiopeia = options.hasCassiopeia === true;
    const hasSouthernCross = options.hasSouthernCross === true;
    const hasAlphaBetaCentauri = options.hasAlphaBetaCentauri === true;
    let direction;
    let directionZh;
    let target;
    let method;
    let conclusion;
    let steps;
    let limitations;

    if (hemisphere === 'north') {
      direction = 'north';
      directionZh = '北';
      if (hasBigDipper) {
        target = 'Polaris';
        method = 'big-dipper-pointers';
        steps = [
          '找到北斗斗口的天璇与天枢。',
          '由天璇指向天枢，延长约5倍。',
          '在延长线附近找到北极星；面向北极星即大致面北，右手东、左手西、背后南。'
        ];
        conclusion = '沿天璇→天枢延长约5倍找北极星，面向它为北。';
        limitations = [...polarisLimitations, '北斗可能部分位于地平线下；确认斗口两星后再延长。'];
      } else if (hasCassiopeia) {
        target = 'Polaris';
        method = 'cassiopeia-pointers';
        steps = [
          '认出仙后座的W或M形，定位王良四（Schedar, α）与王良一（Caph, β）。',
          '由王良四穿过王良一延长约1倍，在北天极附近找北极星。',
          '面向北极星即大致面北，右手东、左手西、背后南。'
        ];
        conclusion = '沿王良四→王良一延长找北极星，面向它为北。';
        limitations = [...polarisLimitations, '仙后座会随夜晚时刻旋转成W或M，须按星名而非画面左右判断；该指向不如北斗指针直观。'];
      } else {
        target = 'True north';
        method = 'compass-map-fallback';
        steps = [
          '用地图或GNSS确认当前位置与朝向。',
          '若有指南针，红针指磁北；校正当地磁偏角后面向真北。',
          '面北时右手东、左手西、背后南；无仪器时不要凭单颗亮星定向。'
        ];
        conclusion = '暂无可用的北斗或仙后座指针：以校正后的指南针面向真北。';
        limitations = ['磁北与真北可能相差数度，需校正磁偏角。', '云层、山地、城市峡谷和附近铁器会影响指南针；这是低置信度备用方案。'];
      }
    } else {
      direction = 'south';
      directionZh = '南';
      if (hasSouthernCross) {
        target = 'South celestial pole';
        method = 'southern-cross-pointers';
        steps = [];
        if (hasAlphaBetaCentauri) steps.push('先由半人马座α→β延长线核对南十字的位置。');
        steps.push('找到南十字的十字架二（Acrux）与十字架一（Gacrux）。');
        steps.push('由十字架二指向十字架一，延长4—4.5倍到南天极附近。');
        steps.push('从该点垂直向地平线落下视线即为南；面南时左手东、右手西、背后北。');
        conclusion = '沿十字架二→十字架一延长4—4.5倍，交点垂直向下为南。';
        limitations = [...pointerLimitations, '南天极较暗，必须靠几何交点而非寻找一颗“南极星”；注意伪十字。'];
      } else if (hasAlphaBetaCentauri) {
        target = 'Southern Cross, then south celestial pole';
        method = 'centaurus-to-cross-fallback';
        steps = [
          '连接半人马座α与β，由α向β一侧延长。',
          '在延长线附近寻找南十字，再用十字架二→十字架一延长4—4.5倍。',
          '把南天极交点垂直落到地平线，面向该方向为南；若十字被遮挡，先用地图或指南针核准。'
        ];
        conclusion = '沿半人马座α→β找南十字，再以十字指针定南。';
        limitations = [...pointerLimitations, '半人马双星连线用于找南十字，并非直接指向正南；看不见十字时不能把延长线当作精确南方。'];
      } else {
        target = 'True south';
        method = 'compass-map-fallback';
        steps = [
          '用地图或GNSS确认当前位置与朝向。',
          '用指南针红针定向磁北，其反向为磁南；校正磁偏角后面向真南。',
          '面南时左手东、右手西、背后北；无仪器时不要凭单颗亮星定向。'
        ];
        conclusion = '暂无可用的南十字或半人马双星：以校正后的指南针面向真南。';
        limitations = ['指南针红针仍指磁北，南方取其反向；磁偏角必须校正。', '云层、山地、城市峡谷和附近铁器会影响指南针；这是低置信度备用方案。'];
      }
    }

    return {
      hemisphere,
      direction,
      directionZh,
      target,
      method,
      conclusion,
      steps,
      confidence: method === 'compass-map-fallback' ? 'low' : 'approximate',
      cues: { hasBigDipper, hasCassiopeia, hasSouthernCross, hasAlphaBetaCentauri },
      limitations
    };
  }

  const tools = Object.freeze({
    polarisLatitude,
    pointerExtension,
    magnitudeRatio,
    parallaxDistance,
    parallaxDistanceMas,
    solarNoonAltitude,
    siderealAdvanceMinutes,
    navigationDecision,
    solarDeclinationApprox,
    timeSeasonGuide,
    POINTER_RULES,
    CONSTANTS: Object.freeze({
      polarisOffsetDegrees: POLARIS_OFFSET_DEGREES,
      fistAngleDegrees: FIST_ANGLE_DEGREES,
      solarDayMinutes: SOLAR_DAY_MINUTES,
      siderealDayMinutes: SIDEREAL_DAY_MINUTES,
      dailyAdvanceMinutes: DAILY_ADVANCE_MINUTES
    })
  });
  root.LIZZSTAR_TOOLS = tools;
  if (typeof module === 'object' && module.exports) module.exports = tools;
})(typeof window !== 'undefined' ? window : globalThis);
