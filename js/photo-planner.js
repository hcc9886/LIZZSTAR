/* 独立天文摄影估算器：无 DOM、无网络、无共享依赖。
 * 单位：传感器/焦距 mm，像元 μm，光圈 f 值，快门与积分 s，ISO 数值。
 * 所有结果都是试拍起点；公式不包含云量、视宁度、镜头畸变或精确星历。
 */
(function () {
  'use strict';

  const RAD_TO_DEG = 180 / Math.PI;
  const LOG_TWO = Math.log(2);
  const SENSOR_PRESETS = Object.freeze({
    'full-frame': { label: '全画幅', width: 36, height: 24, cropFactor: 1 },
    'fullframe': { label: '全画幅', width: 36, height: 24, cropFactor: 1 },
    'ff': { label: '全画幅', width: 36, height: 24, cropFactor: 1 },
    '全画幅': { label: '全画幅', width: 36, height: 24, cropFactor: 1 },
    'aps-c': { label: 'APS-C', width: 23.5, height: 15.6, cropFactor: 1.5 },
    'apsc': { label: 'APS-C', width: 23.5, height: 15.6, cropFactor: 1.5 },
    '半画幅': { label: 'APS-C', width: 23.5, height: 15.6, cropFactor: 1.5 },
    'm43': { label: 'Micro Four Thirds', width: 17.3, height: 13, cropFactor: 2 },
    'mft': { label: 'Micro Four Thirds', width: 17.3, height: 13, cropFactor: 2 },
    'micro-four-thirds': { label: 'Micro Four Thirds', width: 17.3, height: 13, cropFactor: 2 },
    '1-inch': { label: '1 英寸', width: 13.2, height: 8.8, cropFactor: 2.7 }
  });
  const TARGET_ALIASES = Object.freeze({
    'stars': 'single-sky', 'star-field': 'single-sky', 'night-sky': 'single-sky',
    'single-sky': 'single-sky', 'single-star-sky': 'single-sky', 'milky-way': 'single-sky',
    '星空': 'single-sky', '星空单张': 'single-sky', '单张星空': 'single-sky', '银河': 'single-sky',
    'star-trails': 'star-trails', 'star-trail': 'star-trails', 'startrail': 'star-trails', '星轨': 'star-trails',
    'milky-way-panorama': 'milky-way-panorama', 'milky-way-mosaic': 'milky-way-panorama',
    'panorama': 'milky-way-panorama', 'mosaic': 'milky-way-panorama',
    '银河全景': 'milky-way-panorama', '银河拼接': 'milky-way-panorama', '全景': 'milky-way-panorama', '拼接': 'milky-way-panorama',
    'deep-sky': 'deep-sky', 'deepsky': 'deep-sky', '深空': 'deep-sky',
    'moon': 'moon', 'lunar': 'moon', '月面': 'moon', '月亮': 'moon',
    'day-to-night': 'day-to-night', 'daynight': 'day-to-night', '日转夜': 'day-to-night', '昼夜转场': 'day-to-night',
    'light-phenomenon': 'aurora', 'optical-phenomenon': 'aurora', 'aurora': 'aurora', '极光': 'aurora', '光象': 'aurora'
  });
  const TARGET_LABELS = Object.freeze({
    'single-sky': '单张星空/银河', 'star-trails': '星轨', 'milky-way-panorama': '银河全景/拼接',
    'deep-sky': '深空', 'moon': '月面', 'day-to-night': '日转夜', 'aurora': '光象（极光）'
  });
  const SKY_ISO = Object.freeze({
    sky: [1600, 1600, 3200, 3200, 3200, 6400, 6400, 12800, 12800],
    trails: [400, 400, 800, 800, 800, 1600, 1600, 3200, 3200],
    aurora: [800, 800, 1600, 1600, 1600, 3200, 3200, 6400, 6400]
  });

  function typeError(name, expected) {
    throw new TypeError(`${name} 必须是${expected}`);
  }

  function positive(value, name) {
    if (typeof value !== 'number' || !Number.isFinite(value)) typeError(name, '有限正数');
    if (value <= 0) throw new RangeError(`${name} 必须大于 0`);
    return value;
  }

  function nonNegative(value, name) {
    if (typeof value !== 'number' || !Number.isFinite(value)) typeError(name, '有限非负数');
    if (value < 0) throw new RangeError(`${name} 不能小于 0`);
    return value;
  }

  function bounded(value, name, min, max) {
    if (typeof value !== 'number' || !Number.isFinite(value)) typeError(name, '有限数');
    if (value < min || value > max) throw new RangeError(`${name} 必须在 ${min}–${max} 之间`);
    return value;
  }

  function plainObject(value, name) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) typeError(name, '对象');
    return value;
  }

  function finiteResult(value, name) {
    if (!Number.isFinite(value)) throw new RangeError(`${name} 超出可计算范围`);
    return value;
  }

  function safeFrameCount(value, name) {
    if (!Number.isFinite(value) || value > Number.MAX_SAFE_INTEGER) throw new RangeError(`${name} 过大，无法安全计数`);
    return Math.max(1, Math.ceil(value));
  }

  function positiveInteger(value, name, maximum = 10000000) {
    if (typeof value !== 'number' || !Number.isFinite(value)) typeError(name, '有限整数');
    if (!Number.isInteger(value) || value < 1 || value > maximum) throw new RangeError(`${name} 必须是 1–${maximum} 的整数`);
    return value;
  }

  /* 直线小角度模型：θ = 2 atan(传感器尺寸 / 2焦距)，输出角度。 */
  function fieldOfView(sensorWidth, sensorHeight, focal) {
    const width = positive(sensorWidth, 'sensorWidth');
    const height = positive(sensorHeight, 'sensorHeight');
    const focalMm = positive(focal, 'focal');
    const horizontal = finiteResult(2 * Math.atan(width / (2 * focalMm)) * RAD_TO_DEG, '水平视场');
    const vertical = finiteResult(2 * Math.atan(height / (2 * focalMm)) * RAD_TO_DEG, '垂直视场');
    const diagonal = finiteResult(2 * Math.atan(Math.hypot(width, height) / (2 * focalMm)) * RAD_TO_DEG, '对角视场');
    return {
      horizontal,
      vertical,
      diagonal,
      aspectRatio: finiteResult(width / height, '传感器长宽比'),
      units: 'degrees',
      formula: '角度 = 2 atan(传感器尺寸 mm / (2 × 焦距 mm))',
      why: ['视场由传感器实际尺寸与焦距决定，不用裁切系数反推更稳妥。'],
      failureConditions: ['忽略镜头畸变、有效焦距变化与像场遮挡；鱼眼或大变焦镜头需实测。']
    };
  }

  /* EV100 = log2(N²/t) - log2(ISO/100)；参考亮度为 f/1、1 s、ISO 100。 */
  function exposureTriangle(aperture, shutter, iso) {
    const fNumber = positive(aperture, 'aperture');
    const seconds = positive(shutter, 'shutter');
    const sensitivity = positive(iso, 'iso');
    const cameraEv = finiteResult(2 * Math.log2(fNumber) - Math.log2(seconds), '相机 EV');
    const ev = finiteResult(cameraEv - Math.log2(sensitivity) + Math.log2(100), 'EV100');
    const brightness = finiteResult(Math.pow(2, ev), '相对亮度');
    if (brightness <= 0) throw new RangeError('相对亮度超出可计算范围');
    return {
      aperture: fNumber,
      shutterSeconds: seconds,
      iso: sensitivity,
      cameraEv,
      ev,
      evAtIso100: ev,
      brightnessRelativeToReference: brightness,
      reference: { aperture: 1, shutterSeconds: 1, iso: 100 },
      formula: 'EV100 = log2(N²/t) - log2(ISO/100)；相对亮度 = 2^EV100',
      why: ['光圈面积、快门时间和 ISO 共同决定曝光；EV 每变化 1，亮度约变化 2 倍。'],
      failureConditions: ['亮度比只比较曝光量，不表示信噪比也提高同样倍数；高 ISO 噪声与传感器动态范围会改变结果。']
    };
  }

  function normalizeSensor(sensor, pixelPitchOverride) {
    let normalized;
    if (typeof sensor === 'string') {
      const preset = SENSOR_PRESETS[sensor.trim().toLowerCase()];
      if (!preset) throw new RangeError(`sensor 不支持预设：${sensor}`);
      normalized = { label: preset.label, widthMm: preset.width, heightMm: preset.height, cropFactor: preset.cropFactor, pixelPitchUm: null };
    } else {
      const input = plainObject(sensor, 'sensor');
      const widthMm = positive(input.width ?? input.widthMm, 'sensor.width');
      const heightMm = positive(input.height ?? input.heightMm, 'sensor.height');
      let pixelPitchUm = null;
      if (input.pixelPitchUm !== undefined || input.pixelPitch !== undefined) {
        pixelPitchUm = positive(input.pixelPitchUm ?? input.pixelPitch, 'sensor.pixelPitchUm');
      } else if (input.resolutionWidth !== undefined || input.resolutionHeight !== undefined) {
        const resolutionWidth = positive(input.resolutionWidth, 'sensor.resolutionWidth');
        const resolutionHeight = positive(input.resolutionHeight, 'sensor.resolutionHeight');
        if (!Number.isInteger(resolutionWidth) || !Number.isInteger(resolutionHeight)) throw new RangeError('sensor.resolutionWidth/Height 必须为整数');
        pixelPitchUm = finiteResult(widthMm * 1000 / resolutionWidth, '像元尺寸');
      }
      const cropFactor = input.cropFactor === undefined ? null : positive(input.cropFactor, 'sensor.cropFactor');
      normalized = { label: input.label || '自定义传感器', widthMm, heightMm, cropFactor, pixelPitchUm };
    }
    if (pixelPitchOverride !== undefined && pixelPitchOverride !== null && pixelPitchOverride !== '') {
      normalized.pixelPitchUm = positive(pixelPitchOverride, 'pixelPitchUm');
    }
    return normalized;
  }

  function normalizeTarget(target) {
    if (typeof target !== 'string') typeError('target', '目标字符串');
    const key = target.trim().toLowerCase().replace(/[\s_]+/g, '-');
    const canonical = TARGET_ALIASES[key];
    if (!canonical) throw new RangeError(`target 不支持：${target}`);
    return canonical;
  }

  function normalizeTracking(tracking) {
    if (tracking === undefined) return false;
    if (typeof tracking === 'boolean') return tracking;
    if (typeof tracking === 'string') {
      const key = tracking.trim().toLowerCase();
      if (['none', 'untracked', 'fixed', 'tripod', '无跟踪', '固定'].includes(key)) return false;
      if (['tracked', 'tracker', 'star-tracker', 'equatorial', '跟踪', '赤道仪', '星野跟踪'].includes(key)) return true;
    }
    typeError('tracking', '布尔值或受支持的跟踪状态字符串');
  }

  function normalizeMoon(moon) {
    if (moon === undefined) return 0;
    if (typeof moon === 'number' && Number.isFinite(moon)) {
      if (moon >= 0 && moon <= 1) return moon;
      if (moon > 1 && moon <= 100) return moon / 100;
      throw new RangeError('moon 必须在 0–1（比例）或 0–100（百分比）之间');
    }
    if (typeof moon === 'string') {
      const phases = { 'new': 0, 'none': 0, '无月': 0, 'crescent': 0.25, 'quarter': 0.5, '弦月': 0.5, 'gibbous': 0.75, 'full': 1, '满月': 1 };
      const value = phases[moon.trim().toLowerCase()];
      if (value !== undefined) return value;
    }
    typeError('moon', '0–1 的比例、0–100 的百分比或月相字符串');
  }

  function makeContext(options) {
    const input = plainObject(options, 'options');
    const sensor = normalizeSensor(input.sensor, input.pixelPitchUm);
    const focal = positive(input.focal, 'focal');
    const aperture = positive(input.aperture, 'aperture');
    const target = normalizeTarget(input.target);
    const bortle = input.bortle === undefined ? 4 : bounded(input.bortle, 'bortle', 1, 9);
    if (!Number.isInteger(bortle)) throw new RangeError('bortle 必须是 1–9 的整数');
    return {
      input, sensor, focal, aperture, target, bortle,
      tracking: normalizeTracking(input.tracking),
      moon: normalizeMoon(input.moon),
      fov: fieldOfView(sensor.widthMm, sensor.heightMm, focal)
    };
  }

  function baseResult(context) {
    return {
      target: context.target,
      targetLabel: TARGET_LABELS[context.target],
      sensor: { ...context.sensor },
      focalLengthMm: context.focal,
      apertureInput: context.aperture,
      tracking: context.tracking,
      bortle: context.bortle,
      moonIllumination: context.moon,
      fieldOfView: context.fov,
      approximate: true,
      precisionNote: '起始估算，不是精确曝光承诺；必须先试拍并检查 RAW 直方图、星点和四角。'
    };
  }

  function skyIso(context, table = 'sky') {
    return SKY_ISO[table][context.bortle - 1];
  }

  /* 与现有单位一致：NPF = (35 × f 值 + 30 × 像元 μm) / 焦距 mm，单位 s。 */
  function untrackedReference(context, trackedShutterSeconds = 30) {
    const rule500Seconds = finiteResult(500 / context.focal, '500 法则快门');
    const npfSeconds = context.sensor.pixelPitchUm === null ? null : finiteResult(
      (35 * context.aperture + 30 * context.sensor.pixelPitchUm) / context.focal,
      'NPF 快门'
    );
    const selectedShutterSeconds = context.tracking
      ? trackedShutterSeconds
      : npfSeconds ?? rule500Seconds;
    return {
      rule500Seconds,
      npfSeconds,
      selectedShutterSeconds,
      npfAvailable: npfSeconds !== null,
      selectionSource: context.tracking ? 'tracked' : npfSeconds === null ? '500-rule' : 'npf',
      inputs: {
        focalLengthMm: context.focal,
        aperture: context.aperture,
        pixelPitchUm: context.sensor.pixelPitchUm
      },
      substitutions: {
        rule500: `500 / ${context.focal} = ${rule500Seconds.toFixed(2)} s`,
        npf: npfSeconds === null ? chooseText('缺少像元尺寸，未计算 NPF', 'Pixel pitch missing; NPF was not calculated')
          : `(35 × ${context.aperture} + 30 × ${context.sensor.pixelPitchUm}) / ${context.focal} = ${npfSeconds.toFixed(2)} s`
      },
      formula: '500/f；NPF=(35N+30p)/f，其中 N 为 f 值、p 为像元 μm、f 为焦距 mm'
    };
  }

  function chooseText(zh, en) {
    return typeof window !== 'undefined' && window.LIZZ?.language === 'en' ? en : zh;
  }

  function skyFailures(context, reference) {
    const failures = [];
    if (context.bortle >= 6) failures.push('Bortle 6–9 的天空背景可能淹没银河暗部，需要更暗点位或降低预期。');
    if (context.moon >= 0.5) failures.push('月光较亮会抬高天空背景、削弱银河对比；改等月落或月后窗口。');
    if (!reference.npfAvailable) failures.push('缺少像元尺寸，只有 500 法则可用；高像素机身应补入像元并计算 NPF。');
    else if (reference.npfSeconds > reference.rule500Seconds) failures.push('NPF 长于 500 法则时，说明两种经验模型对拖线容忍度不同；先按 NPF 试拍，再按放大星点决定是否缩短。');
    if (context.tracking) failures.push('跟踪时地景会拖影，需单独拍摄地景；未对极轴也会造成星点漂移。');
    failures.push('云、雾、结露、镜头畸变和近景视差不在模型内；失焦或四角彗差会直接毁片。');
    return failures;
  }

  function singleSkyResult(context) {
    const calculations = untrackedReference(context, 30);
    const starting = {
      aperture: context.aperture,
      shutterSeconds: calculations.selectedShutterSeconds,
      iso: skyIso(context),
      frameCount: 1,
      format: 'RAW'
    };
    return {
      ...baseResult(context),
      starting,
      calculations,
      why: [
        '有像元尺寸时以 NPF 为主推荐、500 法则为快速对照；缺少像元才退回 500 法则。有跟踪时从 30 s 开始以兼顾星点和地景。',
        'ISO 仅按 Bortle 等级给粗分档；光圈保持输入值，四角星点差时可收半档到一档。',
        '单张用于确认构图；噪声高时可用相同参数连拍约 10 张叠加，但云移动会产生接缝。'
      ],
      failureConditions: skyFailures(context, calculations)
    };
  }

  function starTrailArcPlan(options = {}) {
    const input = plainObject(options, 'options');
    const targetArcDegrees = bounded(input.targetArcDegrees ?? 30, 'targetArcDegrees', 0.001, 360);
    const subExposureSeconds = positive(input.subExposureSeconds ?? input.subExposure ?? 20, 'subExposureSeconds');
    const gapSeconds = nonNegative(input.gapSeconds ?? 2, 'gapSeconds');
    const intervalSeconds = finiteResult(subExposureSeconds + gapSeconds, '拍摄间隔');
    const durationMinutes = finiteResult(targetArcDegrees / 0.25, '星轨总时长');
    const captureSeconds = finiteResult(durationMinutes * 60, '拍摄总秒数');
    const frameCount = safeFrameCount(captureSeconds / intervalSeconds, '星轨张数');
    const firstToLastSeconds = finiteResult((frameCount - 1) * intervalSeconds, '首末帧跨度');
    const firstToLastArcDegrees = finiteResult(firstToLastSeconds / 240, '首末帧星轨弧度');
    return {
      starting: {
        targetArcDegrees,
        totalDurationMinutes: durationMinutes,
        shutterSeconds: subExposureSeconds,
        gapSeconds,
        intervalSeconds,
        frameCount
      },
      calculations: {
        earthRotationDegreesPerHour: 15,
        plannedArcDegrees: targetArcDegrees,
        firstToLastArcDegrees,
        arcDifferenceDegrees: finiteResult(firstToLastArcDegrees - targetArcDegrees, '星轨弧度差'),
        formula: '时长(min)=目标弧度/0.25；张数=ceil(总秒数/(单帧秒数+间隔秒数))',
        formulaEn: 'Duration(min)=target arc/0.25; frames=ceil(total seconds/(exposure+gap))'
      },
      why: ['地球自转约 15°/小时，即 0.25°/分钟；目标弧度决定首末帧需要跨越的真实时间。'],
      whyEn: ['Earth rotates about 15°/hour, or 0.25°/minute; the target arc determines the elapsed time between the first and last frames.'],
      failureConditions: [
        '该换算只描述时间与角度的近似关系，不预测当晚极区位置、地平遮挡或云量。',
        '向上取整会带来少量超额弧长；间隔过长仍会造成断轨，三脚架漂移会造成重影。',
        '纬度改变星轨形状，但不改变这里采用的地球自转角速度近似。'
      ],
      failureConditionsEn: [
        'This only relates elapsed time to angle; it does not predict polar alignment, horizon obstruction or cloud.',
        'Rounding up adds a small amount of extra arc; long gaps still break trails and tripod drift creates ghosts.',
        'Latitude changes the shape of star trails, not the approximate Earth-rotation rate used here.'
      ],
      approximate: true
    };
  }

  function starTrailResult(context, durationMinutes, subExposureSeconds, gapSeconds) {
    const minutes = positive(durationMinutes, 'durationMinutes');
    const subExposure = positive(subExposureSeconds, 'subExposureSeconds');
    const gap = nonNegative(gapSeconds, 'gapSeconds');
    const interval = finiteResult(subExposure + gap, '拍摄间隔');
    const captureSeconds = finiteResult(minutes * 60, '总拍摄时长');
    const frameCount = safeFrameCount(captureSeconds / interval, '星轨张数');
    const firstToLastSeconds = finiteResult((frameCount - 1) * interval, '首末帧跨度');
    const plannedArcDegrees = finiteResult(minutes * 0.25, '计划星轨弧度');
    const firstToLastArcDegrees = finiteResult(firstToLastSeconds / 240, '首末帧星轨弧度');
    const calculations = {
      earthRotationDegreesPerHour: 15,
      plannedArcDegrees,
      firstToLastArcDegrees,
      intervalSeconds: interval,
      frameCount,
      formula: '星轨弧度≈总时长(min)×0.25°；张数=ceil(总秒数/(单帧秒数+间隔秒数))'
    };
    return {
      ...baseResult(context),
      starting: {
        aperture: context.aperture,
        shutterSeconds: subExposure,
        iso: skyIso(context, 'trails'),
        frameCount,
        intervalSeconds: interval,
        totalDurationMinutes: minutes,
        format: 'RAW'
      },
      calculations,
      why: [
        '用多张 20–30 s 短曝叠加，通常比单张数十分钟长曝更易控制热噪、过曝和电池风险。',
        '星轨长度由首末帧跨越的真实时间决定，不由单张快门单独决定；赤道附近近似直线，北天极附近近似圆弧。'
      ],
      failureConditions: [
        ...skyFailures(context, { npfAvailable: context.sensor.pixelPitchUm !== null }),
        '间隔过长会断轨；三脚架漂移、阵风或云层移动会造成重影和空洞。',
        '单帧超过约 30 s 时热噪与高光累积风险上升；超过相机电池或续航时应改用分段拍摄。',
        '前景合成必须来自同一机位并注明，不能把不同夜晚强行拼成现场。'
      ]
    };
  }

  function panoramaPlan(overlap = 30) {
    let overlapPercent;
    let horizontalFovDegrees = null;
    let verticalFovDegrees = null;
    let targetSpanDegrees = null;
    let rows = 1;
    let rotationDegrees = 0;
    let verticalOverlapPercent = null;
    if (typeof overlap === 'number') {
      overlapPercent = overlap;
    } else {
      const input = plainObject(overlap, 'overlap');
      overlapPercent = input.overlapPercent ?? input.overlap ?? 30;
      if (input.horizontalFovDegrees !== undefined) horizontalFovDegrees = bounded(input.horizontalFovDegrees, 'horizontalFovDegrees', 0.001, 360);
      if (input.verticalFovDegrees !== undefined) verticalFovDegrees = bounded(input.verticalFovDegrees, 'verticalFovDegrees', 0.001, 360);
      if (input.targetSpanDegrees !== undefined) targetSpanDegrees = bounded(input.targetSpanDegrees, 'targetSpanDegrees', 0.001, 360);
      if (input.rotationDegrees !== undefined) rotationDegrees = bounded(input.rotationDegrees, 'rotationDegrees', -45, 45);
      if (input.verticalOverlapPercent !== undefined) verticalOverlapPercent = bounded(input.verticalOverlapPercent, 'verticalOverlapPercent', 0.001, 99.999);
      if (input.rows !== undefined) {
        rows = bounded(input.rows, 'rows', 1, 100);
        if (!Number.isInteger(rows)) throw new RangeError('rows 必须为整数');
      }
    }
    bounded(overlapPercent, 'overlap', 0.001, 99.999);
    const verticalOverlap = verticalOverlapPercent ?? overlapPercent;
    const fraction = overlapPercent / 100;
    const verticalFraction = verticalOverlap / 100;
    const advanceFraction = 1 - fraction;
    const verticalAdvanceFraction = 1 - verticalFraction;
    const rotationRadians = rotationDegrees * Math.PI / 180;
    const rotationNeedsBothFovs = rotationDegrees !== 0 && (horizontalFovDegrees === null || verticalFovDegrees === null);
    const rotatedHorizontalFovDegrees = rotationNeedsBothFovs || horizontalFovDegrees === null ? null : finiteResult(
      rotationDegrees === 0 ? horizontalFovDegrees : horizontalFovDegrees * Math.abs(Math.cos(rotationRadians)) + verticalFovDegrees * Math.abs(Math.sin(rotationRadians)),
      '旋转后水平包络'
    );
    const rotatedVerticalFovDegrees = rotationNeedsBothFovs || verticalFovDegrees === null ? null : finiteResult(
      rotationDegrees === 0 ? verticalFovDegrees : verticalFovDegrees * Math.abs(Math.cos(rotationRadians)) + horizontalFovDegrees * Math.abs(Math.sin(rotationRadians)),
      '旋转后垂直包络'
    );
    const stepDegrees = rotatedHorizontalFovDegrees === null ? null : finiteResult(rotatedHorizontalFovDegrees * advanceFraction, '水平步进角');
    const verticalStepDegrees = rotatedVerticalFovDegrees === null ? null : finiteResult(rotatedVerticalFovDegrees * verticalAdvanceFraction, '垂直步进角');
    let framesPerRow = null;
    if (rotatedHorizontalFovDegrees !== null) {
      const span = targetSpanDegrees ?? 180;
      framesPerRow = span <= rotatedHorizontalFovDegrees ? 1 : safeFrameCount((span - rotatedHorizontalFovDegrees) / stepDegrees + 1, '每排张数');
      targetSpanDegrees = span;
    }
    const totalFrames = framesPerRow === null ? null : finiteResult(framesPerRow * rows, '全景总张数');
    const verticalSpanDegrees = rotatedVerticalFovDegrees === null ? null : finiteResult(
      rotatedVerticalFovDegrees + Math.max(0, rows - 1) * verticalStepDegrees,
      '多排垂直跨度'
    );
    const failures = [];
    const failuresEn = [];
    const fail = (zh, en) => { failures.push(zh); failuresEn.push(en); };
    if (overlapPercent < 20) fail('重叠低于约 20% 时，特征匹配和近景视差容错明显下降。', 'Below about 20% overlap, feature matching and near-field parallax tolerance drop sharply.');
    if (overlapPercent > 60) fail('重叠过高会显著增加张数、云移动机会和边缘畸变，收益通常有限。', 'Very high overlap adds frames, cloud opportunities and edge distortion for usually limited benefit.');
    if (verticalOverlap < 20) fail('多排拍摄的垂直重叠过低时，地平线或拱桥顶部容易在拼接处断裂。', 'Low vertical overlap can break the horizon or arch crown between rows.');
    if (rotationNeedsBothFovs) fail('旋转后包络必须同时知道水平与垂直视场；缺少任一尺寸时未计算张数。', 'A rotated envelope needs both horizontal and vertical FOV; frame count is unavailable when either is missing.');
    if (rotationDegrees !== 0) fail('旋转后的视场包络采用小角度近似；应实拍检查四角并保持每排滚转角一致。', 'The rotated envelope is a small-angle approximation; check the corners and keep roll consistent between rows.');
    fail('近景视差、水平偏差、曝光/白平衡变化和移动星空都可能造成拼接缝或重复星点。', 'Parallax, panning error, exposure or white-balance changes and a moving sky can create seams or duplicate stars.');
    return {
      starting: {
        overlapPercent,
        verticalOverlapPercent: verticalOverlap,
        rotationDegrees,
        horizontalStepDegrees: stepDegrees,
        verticalStepDegrees,
        rotatedHorizontalFovDegrees,
        rotatedVerticalFovDegrees,
        verticalSpanDegrees,
        targetSpanDegrees,
        framesPerRow,
        rows,
        totalFrames
      },
      calculations: {
        overlapFraction: fraction,
        verticalOverlapFraction: verticalFraction,
        advanceFraction,
        verticalAdvanceFraction,
        coverageMultiplier: finiteResult(1 / advanceFraction, '水平覆盖效率'),
        verticalCoverageMultiplier: finiteResult(1 / verticalAdvanceFraction, '垂直覆盖效率'),
        formula: '步进角=旋转后视场包络×(1-重叠比例)；帧数按目标跨度向上取整；垂直跨度=视场+(排数−1)×垂直步进',
        formulaEn: 'Step=rotated FOV envelope×(1−overlap); frames round up to cover the span; vertical span=FOV+(rows−1)×vertical step'
      },
      why: [
        '30% 左右重叠是常见起点；提供水平视场后才能把重叠比例换算成步进角和张数。',
        '绕光轴旋转会扩大传感器矩形的轴对齐包络；计算器据此增加步进角，避免凭未旋转视场少拍。'
      ],
      whyEn: [
        'About 30% overlap is a common start; horizontal FOV is needed to convert overlap into step angle and frame count.',
        'Roll enlarges the axis-aligned envelope of the sensor rectangle; the calculator increases the step to avoid framing too tightly.'
      ],
      failureConditions: failures,
      failureConditionsEn: failuresEn,
      approximate: true
    };
  }

  function deepSkyPlan(totalIntegration, subExposure) {
    const total = positive(totalIntegration, 'totalIntegration');
    const sub = positive(subExposure, 'subExposure');
    const frameCount = safeFrameCount(total / sub, '深空张数');
    const actualIntegrationSeconds = finiteResult(frameCount * sub, '实际积分时间');
    return {
      starting: {
        totalIntegrationSeconds: total,
        subExposureSeconds: sub,
        frameCount,
        actualIntegrationSeconds
      },
      calculations: {
        extraIntegrationSeconds: finiteResult(actualIntegrationSeconds - total, '额外积分时间'),
        integrationGainStops: finiteResult(Math.log2(actualIntegrationSeconds / sub), '相对单帧积分档数'),
        shotNoiseSnrGainUpperBound: finiteResult(Math.sqrt(frameCount), '散粒噪声信噪比增益上限')
      },
      formula: '张数=ceil(总积分 s / 单帧 s)；实际积分=张数×单帧；散粒噪声主导时 SNR≈√张数',
      formulaEn: 'Frames=ceil(target integration/sub-exposure); actual integration=frames×sub; SNR≈√frames only when shot noise dominates',
      why: ['单帧过长容易过曝、拖线或受云影响；把总积分拆成等长帧便于筛选坏帧和校准叠加。'],
      whyEn: ['Very long subs increase clipping, trailing and cloud risk; equal frames allow rejection and calibrated stacking.'],
      failureConditions: [
        '总积分不等于有效积分：失焦、导星失败、云、卫星轨迹和校准不当都会丢弃信号。',
        '√张数只在散粒噪声主导且各帧等质时近似成立；高背景、读出噪声和暗电流会降低收益。',
        '单帧超过总目标时仍会拍 1 帧并产生超额积分；核心高光溢出不能靠叠加修复。'
      ],
      failureConditionsEn: [
        'Target integration is not effective integration: focus, guiding, cloud, satellite trails and calibration losses discard signal.',
        '√frames is only an approximation under shot-noise-dominated, equal-quality frames; bright backgrounds, read noise and dark current reduce the gain.',
        'A sub longer than the target still produces one frame and extra integration; stacking cannot recover clipped core highlights.'
      ],
      approximate: true
    };
  }

  function stackingPlan(options = {}) {
    const input = plainObject(options, 'options');
    const frameCount = positiveInteger(input.frameCount ?? 20, 'frameCount');
    const subExposureSeconds = positive(input.subExposureSeconds ?? input.subExposure ?? 20, 'subExposureSeconds');
    const rejectedFrames = input.rejectedFrames === undefined ? 0 : bounded(input.rejectedFrames, 'rejectedFrames', 0, frameCount);
    if (!Number.isInteger(rejectedFrames)) throw new RangeError('rejectedFrames 必须为整数');
    if (rejectedFrames >= frameCount) throw new RangeError('rejectedFrames 必须小于总帧数，至少保留一帧');
    const effectiveFrames = frameCount - rejectedFrames;
    const actualIntegrationSeconds = finiteResult(effectiveFrames * subExposureSeconds, '有效积分时间');
    const failures = [];
    const failuresEn = [];
    const fail = (zh, en) => { failures.push(zh); failuresEn.push(en); };
    if (effectiveFrames < 10) fail('有效帧数少于约 10 张时，叠加收益有限，应先排查对焦、云和导星。', 'With fewer than about 10 effective frames, stacking gains are limited; check focus, cloud and guiding first.');
    if (rejectedFrames > frameCount * .5) fail('超过一半帧被剔除时，问题通常在拍摄或校准流程，不是继续增加曝光能解决。', 'When more than half the frames are rejected, the problem is usually capture or calibration rather than a need for more exposure.');
    fail('√N 只是散粒噪声主导、各帧等质且已对齐时的信噪比增益上限；读出噪声、暗电流、云和校准误差都会降低实际收益。', '√N is only a shot-noise-dominated, equal-quality, aligned upper bound; read noise, dark current, cloud and calibration errors reduce the actual gain.');
    fail('叠加不能修复过曝高光、失焦或严重拖线；有效信号必须在拍摄时已经存在。', 'Stacking cannot repair clipped highlights, missed focus or severe trailing; usable signal must exist at capture time.');
    return {
      starting: { frameCount, rejectedFrames, effectiveFrames, subExposureSeconds, actualIntegrationSeconds },
      calculations: {
        shotNoiseSnrGainUpperBound: finiteResult(Math.sqrt(effectiveFrames), '散粒噪声信噪比增益上限'),
        integrationGainStops: finiteResult(Math.log2(actualIntegrationSeconds / subExposureSeconds), '相对单帧积分档数'),
        formula: '有效积分=有效帧数×单帧秒数；散粒噪声主导时 SNR 增益上限≈√有效帧数',
        formulaEn: 'Effective integration=effective frames×sub-exposure; under shot-noise dominance the SNR gain upper bound≈√effective frames'
      },
      why: ['把总积分拆成等长短帧可以剔除坏帧，但叠加不会恢复过曝高光或失焦细节。'],
      whyEn: ['Splitting integration into equal short frames allows rejection, but stacking cannot restore clipped highlights or missed detail.'],
      failureConditions: failures,
      failureConditionsEn: failuresEn,
      approximate: true
    };
  }

  function frameSelectionPlan(options = {}) {
    const input = plainObject(options, 'options');
    const totalFrames = positiveInteger(input.totalFrames ?? 1000, 'totalFrames');
    const bestPercent = bounded(input.bestPercent ?? 15, 'bestPercent', 0.1, 100);
    const rejectedFrames = input.rejectedFrames === undefined ? 0 : bounded(input.rejectedFrames, 'rejectedFrames', 0, totalFrames);
    if (!Number.isInteger(rejectedFrames)) throw new RangeError('rejectedFrames 必须为整数');
    const selectedFrames = Math.max(1, Math.floor(totalFrames * bestPercent / 100));
    if (rejectedFrames >= selectedFrames) throw new RangeError('剔除后至少需要保留一帧入选画面');
    const effectiveFrames = selectedFrames - rejectedFrames;
    const failures = [];
    const failuresEn = [];
    const fail = (zh, en) => { failures.push(zh); failuresEn.push(en); };
    if (selectedFrames < 20) fail('入选帧少于约 20 张时，随机噪声抑制很有限；可增加视频时长或改善拍摄条件。', 'Fewer than about 20 selected frames gives limited random-noise suppression; record longer or improve conditions.');
    if (bestPercent > 35) fail('选帧比例过高可能把模糊帧重新引入；应结合清晰度分布，而不是只看比例。', 'A very high selection percentage may reintroduce blurred frames; use the sharpness distribution, not the percentage alone.');
    fail('这里的 √N 仅作散粒噪声主导时的上限示意；行星细节还受视宁度、焦点、RGB 对齐和锐化振铃限制。', '√N is only a shot-noise-dominated upper-bound illustration; planetary detail also depends on seeing, focus, RGB alignment and sharpening ringing.');
    return {
      starting: { totalFrames, bestPercent, selectedFrames, rejectedFrames, effectiveFrames },
      calculations: {
        shotNoiseSnrGainUpperBound: finiteResult(Math.sqrt(effectiveFrames), '散粒噪声信噪比增益上限'),
        formula: '入选帧=floor(总帧数×最佳比例)；有效帧=入选帧−剔除帧；SNR 增益上限≈√有效帧',
        formulaEn: 'Selected=floor(total frames×best percentage); effective=selected−rejected; SNR gain upper bound≈√effective'
      },
      why: ['先按清晰度排序，再选择合理比例；少而清晰的帧通常优于多但模糊的帧。'],
      whyEn: ['Rank by sharpness before choosing a percentage; fewer sharp frames usually beat more blurred frames.'],
      failureConditions: failures,
      failureConditionsEn: failuresEn,
      approximate: true
    };
  }

  function lightPollutionFilter(options = {}) {
    const input = plainObject(options, 'options');
    const target = typeof input.target === 'string' ? input.target.trim().toLowerCase() : 'deep-sky';
    const bortle = input.bortle === undefined ? 4 : bounded(input.bortle, 'bortle', 1, 9);
    if (!Number.isInteger(bortle)) throw new RangeError('bortle 必须是 1–9 的整数');
    const moonPercent = input.moonPercent === undefined ? 0 : bounded(input.moonPercent, 'moonPercent', 0, 100);
    const filterType = ['none', 'broadband', 'cls', 'uhc', 'duo'].includes(input.filterType) ? input.filterType : 'none';
    const reasonsZh = [];
    const reasonsEn = [];
    let recommendation = 'optional';
    let labelZh = '可选，先拍无滤镜对照';
    let labelEn = 'Optional; capture an unfiltered control frame';
    if (['moon', 'planet', 'planetary', 'day-to-night', 'aurora', 'star-trails', 'single-sky', 'milky-way'].includes(target)) {
      recommendation = 'avoid';
      labelZh = '通常不建议：滤镜会变暗目标或改变颜色';
      labelEn = 'Usually avoid: the filter dims the target or shifts colour';
      reasonsZh.push('月面、行星、银河宽带结构、星轨与光象更依赖亮度和自然色；窄带滤镜常得不偿失。');
      reasonsEn.push('Lunar and planetary detail, broadband Milky Way structure, star trails and light phenomena depend on brightness and natural colour; narrow-band filters often cost more than they return.');
    } else if (bortle <= 3) {
      recommendation = 'not-needed';
      labelZh = '暗夜下通常不需要';
      labelEn = 'Usually unnecessary at a dark site';
      reasonsZh.push('Bortle 1–3 的天空本身较暗，滤镜收益有限，却会损失进光量。');
      reasonsEn.push('At Bortle 1–3 the sky is already dark; a filter offers limited benefit while losing light.');
    } else if (filterType === 'broadband') {
      recommendation = 'avoid';
      labelZh = '宽带光害滤镜不适合作为深空主力';
      labelEn = 'A broadband filter is not a primary deep-sky solution';
      reasonsZh.push('宽带滤镜对点源影响较小，却也会削弱星云宽带辐射；不能替代暗夜点位。');
      reasonsEn.push('A broadband filter may preserve point sources but also attenuates nebular continuum; it cannot replace a dark site.');
    } else if (['cls', 'uhc', 'duo'].includes(filterType)) {
      recommendation = bortle >= 6 ? 'use' : 'optional';
      labelZh = bortle >= 6 ? '可用于特定目标，但必须拍对照' : '可按目标试用，必须拍对照';
      labelEn = bortle >= 6 ? 'Useful for selected targets, with a control frame' : 'Target-dependent trial, with a control frame';
      reasonsZh.push('窄带滤镜只对特定发射线或光害光谱有优势；星系、星团和反射星云不一定受益。');
      reasonsEn.push('Narrow-band filters help specific emission lines or skyglow spectra; galaxies, clusters and reflection nebulae may not benefit.');
    } else {
      reasonsZh.push('尚未选择滤镜类型；先判断目标光谱与现场光害来源，再决定是否加滤镜。');
      reasonsEn.push('No filter type selected; identify the target spectrum and local skyglow source before adding one.');
    }
    if (moonPercent >= 50) {
      reasonsZh.push('月光不是滤镜能消除的背景；应优先避开月所在天区或改期。');
      reasonsEn.push('Moonlight is not removed by a filter; avoid that sky area or choose another night.');
    }
    reasonsZh.push('本工具不识别实际光害光谱，也不替代同一晚、同一焦点的有/无滤镜对照。');
    reasonsEn.push('This tool does not measure the local skyglow spectrum and cannot replace same-night, same-focus filtered/unfiltered control frames.');
    return {
      recommendation,
      label: { zh: labelZh, en: labelEn },
      filterType,
      reasons: { zh: reasonsZh, en: reasonsEn },
      limitations: {
        zh: ['滤镜会减少进光量并改变色平衡；必须重新校准黑位、白平衡与曝光。', '云、月光、器材响应和目标表面亮度都会改变收益。'],
        en: ['Filters reduce light and change colour balance; recalibrate black level, white balance and exposure.', 'Cloud, moonlight, equipment response and target surface brightness all change the result.']
      },
      approximate: true
    };
  }

  function captureStrategy(options = {}) {
    const input = plainObject(options, 'options');
    const target = typeof input.target === 'string' ? input.target.trim().toLowerCase() : 'deep-sky';
    const tracking = normalizeTracking(input.tracking);
    const cloudRisk = ['low', 'medium', 'high'].includes(input.cloudRisk) ? input.cloudRisk : 'medium';
    const seeing = ['good', 'average', 'poor'].includes(input.seeing) ? input.seeing : 'average';
    const subExposureSeconds = positive(input.subExposureSeconds ?? 30, 'subExposureSeconds');
    const totalIntegrationSeconds = positive(input.totalIntegrationSeconds ?? 3600, 'totalIntegrationSeconds');
    const reasonsZh = [];
    const reasonsEn = [];
    let recommendation = 'stack';
    let labelZh = '连续短曝堆栈';
    let labelEn = 'Continuous short-exposure stacking';
    if (['moon', 'planet', 'planetary'].includes(target)) {
      recommendation = 'video-stack';
      labelZh = '高帧率视频选帧堆栈';
      labelEn = 'High-frame-rate video selection and stacking';
      reasonsZh.push('亮天体细节主要受视宁度与震动限制，短曝堆栈比单张长曝更容易保留清晰帧。');
      reasonsEn.push('Detail on bright bodies is mainly limited by seeing and vibration; short stacked exposures preserve sharp frames better than one long exposure.');
    } else if (target === 'star-trails' || target === 'day-to-night' || target === 'aurora') {
      recommendation = 'sequence';
      labelZh = '连续序列，不把单张拉长';
      labelEn = 'Use a continuous sequence, not one lengthened frame';
      reasonsZh.push('这类题材需要记录时间、运动或亮度变化；单张长曝会抹掉过程并累积云与高光风险。');
      reasonsEn.push('These subjects record time, motion or brightness changes; one long frame erases the sequence and accumulates cloud and clipping risk.');
    } else if (target === 'single-sky' && !tracking && totalIntegrationSeconds <= subExposureSeconds) {
      recommendation = 'single';
      labelZh = '单张试拍，再决定是否堆栈';
      labelEn = 'Take one test frame, then decide whether to stack';
      reasonsZh.push('总目标没有超过单张时长时，先用单张确认构图、焦点和天空亮度。');
      reasonsEn.push('When the target integration does not exceed one frame, first confirm composition, focus and sky brightness with a single exposure.');
    } else {
      reasonsZh.push('把总积分拆成等长帧可以剔除云、拖线和卫星轨迹，并保留重新对齐与校准的机会。');
      reasonsEn.push('Splitting integration into equal frames lets you reject cloud, trails and satellite tracks while preserving alignment and calibration options.');
    }
    if (tracking) {
      reasonsZh.push('跟踪只减少星点漂移，不保证导星、极轴或地景正确；长曝仍需检查星点。');
      reasonsEn.push('Tracking reduces drift but does not guarantee polar alignment, guiding or foreground correctness; inspect stars even in long frames.');
    } else {
      reasonsZh.push('无跟踪时，单张长度仍受焦距、像元与拖线容忍度限制；总积分不能靠无限延长单帧获得。');
      reasonsEn.push('Without tracking, frame length remains limited by focal length, pixel pitch and trailing tolerance; total integration cannot come from indefinitely long single frames.');
    }
    if (cloudRisk === 'high') {
      reasonsZh.push('云风险高时优先更短单帧，保留可用的晴窗；总积分目标应让位于有效帧数。');
      reasonsEn.push('With high cloud risk, prefer shorter subs to salvage clear gaps; usable-frame count matters more than the nominal integration target.');
    }
    if (seeing === 'poor') {
      reasonsZh.push('视宁度差时缩短单帧并增加帧数，细细节不会因长曝自动恢复。');
      reasonsEn.push('In poor seeing, shorten subs and increase frame count; long exposure does not restore lost fine detail.');
    }
    if (subExposureSeconds > 300) {
      reasonsZh.push('单帧超过约 5 分钟时，云、导星漂移、热噪与偶发轨迹的损失显著增加，应优先拆分。');
      reasonsEn.push('Beyond roughly five minutes per sub, cloud, guiding drift, heat and sporadic trails become costly; split the exposure first.');
    }
    return {
      recommendation,
      label: { zh: labelZh, en: labelEn },
      reasons: { zh: reasonsZh, en: reasonsEn },
      starting: { subExposureSeconds, totalIntegrationSeconds },
      limitations: {
        zh: ['这是流程决策，不保证目标细节或信噪比；必须由测试帧、直方图与坏帧比例修正。', '未建模云的光学厚度、光害光谱、镜头畸变、相机读出噪声与地形。'],
        en: ['This is a workflow decision, not a detail or SNR guarantee; revise it from test frames, histograms and rejection rates.', 'Cloud optical depth, skyglow spectrum, lens distortion, read noise and terrain are not modelled.']
      },
      approximate: true
    };
  }

  function twilightPhotoPlan(options = {}) {
    const input = plainObject(options, 'options');
    const period = ['golden-hour', 'blue-hour'].includes(input.period) ? input.period : 'blue-hour';
    const aperture = positive(input.aperture ?? (period === 'golden-hour' ? 8 : 5.6), 'aperture');
    const shutterSeconds = positive(input.shutterSeconds ?? (period === 'golden-hour' ? 1 / 125 : 2), 'shutterSeconds');
    const iso = positive(input.iso ?? (period === 'golden-hour' ? 100 : 200), 'iso');
    const cloudCover = bounded(input.cloudCover ?? 20, 'cloudCover', 0, 100);
    const exposure = exposureTriangle(aperture, shutterSeconds, iso);
    const failures = [];
    const failuresEn = [];
    const fail = (zh, en) => { failures.push(zh); failuresEn.push(en); };
    if (period === 'blue-hour' && shutterSeconds > 10) fail('蓝调起始快门超过约 10 s 时，云和亮度变化容易造成拖影或高光溢出，应先检查现场亮度。', 'Beyond about 10 s in blue hour, moving cloud and changing brightness can cause trails or clipped highlights; inspect the scene first.');
    if (cloudCover >= 55) fail('云量较高时，黄金/蓝调的色彩与亮度可能快速变化；固定参数不能替代连续试拍。', 'With high cloud cover, twilight colour and brightness can change quickly; fixed settings cannot replace a test sequence.');
    fail('参数卡不是天气预报；当地地形、云厚、月光、城市灯光和镜头口径都会改变正确曝光。', 'This card is not a weather forecast; terrain, cloud depth, moonlight, city lights and lens aperture all change correct exposure.');
    fail('画面包含太阳时，任何观察都必须使用前端认证且完好的太阳滤光；不能裸眼或经未滤光光学设备观察。', 'Whenever the Sun is in frame, use a certified, undamaged front-mounted solar filter; never view it unfiltered or through unfiltered optics.');
    const why = period === 'golden-hour'
      ? ['黄金时刻亮度变化快，先用参数卡试拍，再根据高光与云层连续调整。']
      : ['蓝调时刻天空与地景亮度差很大，先保护高光，再决定阴影提亮幅度。'];
    const whyEn = period === 'golden-hour'
      ? ['Golden-hour brightness changes quickly; test the card, then adjust continuously from highlights and cloud structure.']
      : ['Blue hour often has a large sky–foreground contrast; protect highlights before deciding how far to lift shadows.'];
    return {
      period,
      starting: { aperture, shutterSeconds, iso, cloudCover, format: 'RAW' },
      calculations: {
        exposure,
        formula: 'EV100=log2(N²/t)−log2(ISO/100)',
        formulaEn: 'EV100=log2(N²/t)−log2(ISO/100); N=f-number, t=seconds'
      },
      why,
      whyEn,
      guidance: {
        zh: period === 'golden-hour'
          ? ['以天空高光为曝光基准，保留云层与地景层次。', '可试用中长焦压缩太阳附近云层与地景，但必须确认太阳不在取景画面内或使用合规前端滤光。']
          : ['以天空亮度为基准，先保护高光再谨慎提亮阴影。', '固定白平衡与对焦，连续试拍检查色带、噪点和云移动。'],
        en: period === 'golden-hour'
          ? ['Expose for sky highlights and retain cloud and foreground tonal separation.', 'A medium telephoto can compress clouds and landscape, but keep the Sun out of frame or use a compliant front filter.']
          : ['Expose for the sky, protect highlights first and lift shadows cautiously.', 'Lock white balance and focus; test a sequence for banding, noise and moving cloud.']
      },
      failureConditions: failures,
      failureConditionsEn: failuresEn,
      approximate: true
    };
  }

  function panoramaResult(context, options) {
    const overlap = options.overlap ?? options.overlapPercent ?? 30;
    const panorama = panoramaPlan({
      overlapPercent: overlap,
      horizontalFovDegrees: context.fov.horizontal,
      verticalFovDegrees: context.fov.vertical,
      targetSpanDegrees: options.targetSpanDegrees ?? 180,
      rows: options.rows ?? 1,
      rotationDegrees: options.rotationDegrees ?? 0,
      verticalOverlapPercent: options.verticalOverlapPercent ?? overlap
    });
    const exposure = untrackedReference(context, 60);
    return {
      ...baseResult(context),
      starting: {
        aperture: context.aperture,
        shutterSeconds: exposure.selectedShutterSeconds,
        iso: skyIso(context),
        ...panorama.starting,
        intervalSeconds: 2,
        format: 'RAW'
      },
      calculations: { ...exposure, panorama: panorama.calculations },
      panorama,
      why: [
        '每排保持相同曝光、白平衡、对焦和转动方向；30% 重叠给匹配与近景视差留出余量。',
        '默认按 180° 单排银河拱桥估算；实际跨度应由日期、纬度、银心高度和地景决定。',
        '跟踪可用约 60 s 单帧，但地景需单独拍摄；无跟踪仍受 500/NPF 限制。'
      ],
      failureConditions: [...new Set([...panorama.failureConditions, ...skyFailures(context, exposure)])]
    };
  }

  function deepSkyResult(context, options) {
    const subExposure = options.subExposure ?? options.subExposureSeconds ?? (context.tracking ? 120 : 30);
    const totalIntegration = options.totalIntegration ?? options.totalIntegrationSeconds ?? 3600;
    const integration = deepSkyPlan(totalIntegration, subExposure);
    const iso = context.tracking
      ? (context.bortle <= 4 ? 800 : 1600)
      : (context.bortle <= 4 ? 1600 : 3200);
    return {
      ...baseResult(context),
      starting: {
        aperture: context.aperture,
        shutterSeconds: integration.starting.subExposureSeconds,
        iso,
        frameCount: integration.starting.frameCount,
        totalIntegrationSeconds: integration.starting.actualIntegrationSeconds,
        format: 'RAW'
      },
      integration,
      why: [
        '默认目标为 1 小时积分；有跟踪从 120 s 单帧开始，无跟踪保守取 30 s，后续按直方图与导星调整。',
        '目标亮度、角尺寸、焦距、滤镜和相机噪声差异很大，因此不把某个固定总积分说成足够。'
      ],
      failureConditions: [
        ...integration.failureConditions,
        ...(context.tracking ? ['对极轴、导星或平衡失败会让长曝光星点拉长。'] : ['无跟踪时星点与目标会漂移；30 s 只是保守起点，长焦或高像素仍需更短。']),
        ...(context.bortle >= 6 ? ['强光害会迅速抬高深空背景，应优先换暗 sky 点位。'] : []),
        ...(context.moon >= 0.5 ? ['月光会削弱暗弱星云和星系对比，应避开月亮所在天区或改期。'] : [])
      ]
    };
  }

  function moonResult(context) {
    const aperture = Math.min(11, Math.max(5.6, context.aperture));
    const iso = 100;
    const shutterSeconds = finiteResult(11 / (iso * aperture * aperture), '月面起始快门');
    const referenceShutter = 1 / 1100;
    const failures = [];
    if (context.focal < 150) failures.push('焦距不足约 150 mm 时更适合月面与地景，难以分辨环形山细节。');
    if (context.moon < 0.05) failures.push('接近朔时月面受光极少，可能无法执行这套月面起始参数。');
    if (shutterSeconds > 1 / 30) failures.push('起始快门慢于约 1/30 s，需三脚架并警惕大气抖动与云移动。');
    failures.push('Looney 11 只是中等月光的经验起点；月相、高度、透明度、云和传感器响应会改变曝光。');
    failures.push('长焦对震动和视宁度敏感；务必包围曝光并保留月面高光层次。');
    return {
      ...baseResult(context),
      starting: {
        aperture,
        shutterSeconds,
        iso,
        frameCount: 3,
        bracketStops: [-1, 0, 1],
        format: 'RAW'
      },
      calculations: {
        looney11Reference: { aperture: 11, shutterSeconds: referenceShutter, iso: 100 },
        exposure: exposureTriangle(aperture, shutterSeconds, iso),
        formula: '由 Looney 11 等比换算：t(s)=11/(ISO×N²)'
      },
      why: [
        '从 f/5.6–f/11、ISO 100 起步，兼顾细节与景深；以 ±1 档包围曝光寻找高光未裁切的帧。',
        '月面是亮天体，通常不需要星空的高 ISO；参数应按月面边缘和环形山试拍，不按满月一刀切。'
      ],
      failureConditions: failures
    };
  }

  function dayToNightResult(context, options) {
    const dayAperture = Math.min(11, Math.max(8, context.aperture));
    const blueAperture = Math.min(8, Math.max(5.6, context.aperture));
    const exposure = untrackedReference(context, 30);
    const phases = [
      { phase: 'day', label: '白昼', aperture: dayAperture, shutterSeconds: 1 / 125, iso: 100 },
      { phase: 'golden-hour', label: '黄金时刻', aperture: dayAperture, shutterSeconds: 1 / 60, iso: 100 },
      { phase: 'blue-hour', label: '蓝调时刻', aperture: blueAperture, shutterSeconds: 2, iso: 200 },
      { phase: 'night', label: '入夜', aperture: context.aperture, shutterSeconds: exposure.selectedShutterSeconds, iso: skyIso(context) }
    ].map(item => ({ ...item, ev100: exposureTriangle(item.aperture, item.shutterSeconds, item.iso).ev }));
    const startPhase = phases.find(item => item.phase === options.startPhase) || phases[0];
    return {
      ...baseResult(context),
      starting: { ...startPhase, intervalSeconds: 2, format: 'RAW' },
      phases,
      calculations: {
        ...exposure,
        rampStops: phases.slice(1).map((item, index) => finiteResult(phases[index].ev100 - item.ev100, '转场曝光档数')),
        formula: '相邻阶段 EV100 差值为需平滑 ramp 的档数',
        formulaEn: 'Adjacent EV100 differences give the stops needed for a smooth exposure ramp'
      },
      why: [
        '白昼到黑夜往往跨越十多档，使用分段起始参数再平滑 ramp，比全程固定曝光更可控。',
        '锁定机位、对焦和白平衡；先试拍一段检查亮度跳变，再决定手动 ramp 或自动曝光补偿。'
      ],
      failureConditions: [
        '自动曝光或白平衡反复跳动会造成延时闪烁；曝光变化过快会死黑或裁切。',
        '云、月出、城市灯光和暮光速度会改变实际亮度，固定时间表不能替代现场试拍。',
        '入夜阶段仍受拖线限制；若画面包含太阳，必须使用认证前端太阳滤光，不能裸眼或经光学取景器观察。'
      ]
    };
  }

  function auroraResult(context, options) {
    const shutterSeconds = context.tracking ? 4 : 2;
    const durationMinutes = positive(options.durationMinutes ?? 5, 'durationMinutes');
    const intervalSeconds = shutterSeconds + 1;
    const frameCount = safeFrameCount(durationMinutes * 60 / intervalSeconds, '极光张数');
    return {
      ...baseResult(context),
      starting: {
        aperture: context.aperture,
        shutterSeconds,
        iso: skyIso(context, 'aurora'),
        frameCount,
        intervalSeconds,
        durationMinutes,
        format: 'RAW'
      },
      calculations: {
        maximumSuggestedShutterSeconds: 5,
        formula: '短曝保留极光结构；变暗时再逐步延长，但通常避免超过约 5 s'
      },
      why: [
        '从 2–4 s 短曝开始，优先保留极光帘幕形态与高光；亮度变化时按直方图平滑调整。',
        '预测只给概率，云图、磁纬、月光和现场天空必须交叉核对。'
      ],
      failureConditions: [
        '预测不保证极光出现；云层、光害和月亮可能让画面只剩星点。',
        '快门超过约 5 s 时极光运动会拖影；ISO 过高也会放大噪声并裁切明亮帘幕。',
        '不要为追光进入结冰路面、封闭道路或危险水边；低温、强风和失温是实际风险。'
      ]
    };
  }

  function recommend(options) {
    const context = makeContext(options);
    switch (context.target) {
      case 'single-sky': return singleSkyResult(context);
      case 'star-trails': {
        const arcPlan = options.targetArcDegrees === undefined ? null : starTrailArcPlan({
          targetArcDegrees: options.targetArcDegrees,
          subExposureSeconds: options.subExposure ?? options.subExposureSeconds ?? 20,
          gapSeconds: options.gapSeconds ?? 2
        });
        return starTrailResult(
          context,
          arcPlan?.starting.totalDurationMinutes ?? options.durationMinutes ?? 60,
          options.subExposure ?? options.subExposureSeconds ?? 20,
          options.gapSeconds ?? 2
        );
      }
      case 'milky-way-panorama': return panoramaResult(context, options);
      case 'deep-sky': return deepSkyResult(context, options);
      case 'moon': return moonResult(context);
      case 'day-to-night': return dayToNightResult(context, options);
      case 'aurora': return auroraResult(context, options);
      default: throw new RangeError(`target 不支持：${context.target}`);
    }
  }

  function starTrailPlan(options = {}) {
    const input = plainObject(options, 'options');
    const arcPlan = input.targetArcDegrees === undefined ? null : starTrailArcPlan(input);
    return starTrailResult(
      makeContext({
        sensor: 'full-frame', focal: 24, aperture: 2.8, tracking: false, bortle: 4, moon: 0,
        ...input, target: 'star-trails'
      }),
      arcPlan?.starting.totalDurationMinutes ?? input.durationMinutes ?? 60,
      input.subExposure ?? input.subExposureSeconds ?? 20,
      input.gapSeconds ?? 2
    );
  }

  const api = Object.freeze({
    fieldOfView, exposureTriangle, recommend, starTrailPlan, starTrailArcPlan,
    panoramaPlan, deepSkyPlan, stackingPlan, frameSelectionPlan,
    lightPollutionFilter, captureStrategy, twilightPhotoPlan
  });

  function runSelfTests(photo) {
    const assert = require('assert').strict;
    let passed = 0;
    const failures = [];
    const test = (name, fn) => {
      try { fn(); passed += 1; } catch (error) { failures.push(`${name}: ${error.message}`); }
    };
    const near = (actual, expected, tolerance, label) => {
      assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: ${actual} ≠ ${expected}`);
    };
    const noNaN = value => {
      if (typeof value === 'number') assert.ok(Number.isFinite(value), `结果含非有限数：${value}`);
      else if (Array.isArray(value)) value.forEach(noNaN);
      else if (value && typeof value === 'object') Object.values(value).forEach(noNaN);
    };
    const hasPlan = value => {
      assert.ok(value.starting && Object.keys(value.starting).length, '缺少 starting');
      assert.ok(Array.isArray(value.why) && value.why.length, '缺少 why');
      assert.ok(Array.isArray(value.failureConditions) && value.failureConditions.length, '缺少 failureConditions');
      noNaN(value);
    };

    test('公开 API 完整', () => {
      ['fieldOfView', 'exposureTriangle', 'recommend', 'starTrailPlan', 'starTrailArcPlan', 'panoramaPlan', 'deepSkyPlan', 'stackingPlan', 'frameSelectionPlan', 'lightPollutionFilter', 'captureStrategy', 'twilightPhotoPlan'].forEach(name => {
        assert.equal(typeof photo[name], 'function', name);
      });
    });
    test('全画幅 36×24 mm / 50 mm 视场约 39.6×27.0°', () => {
      const fov = photo.fieldOfView(36, 24, 50);
      near(fov.horizontal, 39.6, 0.05, '水平视场');
      near(fov.vertical, 27.0, 0.05, '垂直视场');
      noNaN(fov);
    });
    test('APS-C 50 mm 无跟踪银河 500 值约 10 s', () => {
      const plan = photo.recommend({ sensor: 'aps-c', focal: 50, aperture: 2.8, tracking: false, target: 'milky-way', bortle: 4, moon: 0 });
      near(plan.calculations.rule500Seconds, 10, 1e-9, '500 法则');
      near(plan.starting.shutterSeconds, 10, 1e-9, '无像元时的起始快门');
      hasPlan(plan);
    });
    test('NPF 使用 mm、f 值、μm、s', () => {
      const plan = photo.recommend({ sensor: { width: 23.5, height: 15.6, pixelPitchUm: 3.8 }, focal: 50, aperture: 2.8, tracking: false, target: 'stars', bortle: 4, moon: 0 });
      near(plan.calculations.npfSeconds, (35 * 2.8 + 30 * 3.8) / 50, 1e-9, 'NPF');
      near(plan.starting.shutterSeconds, plan.calculations.npfSeconds, 1e-9, 'NPF 主推荐');
      assert.equal(plan.calculations.selectionSource, 'npf');
    });
    test('曝光三角 EV 与相对亮度', () => {
      const base = photo.exposureTriangle(2, 1 / 125, 100);
      near(base.ev, Math.log2(4 * 125), 1e-9, 'EV100');
      const doubled = photo.exposureTriangle(2, 2 / 125, 100);
      near(doubled.ev - base.ev, -1, 1e-9, '快门加倍 -1 EV');
      near(doubled.brightnessRelativeToReference / base.brightnessRelativeToReference, 0.5, 1e-9, '亮度减半');
    });
    test('星轨按总时长与帧间隔计算', () => {
      const plan = photo.starTrailPlan({ durationMinutes: 120, subExposureSeconds: 20, gapSeconds: 2 });
      near(plan.calculations.plannedArcDegrees, 30, 1e-9, '星轨弧度');
      assert.equal(plan.starting.frameCount, Math.ceil(7200 / 22));
      hasPlan(plan);
    });
    test('全景重叠换算步进角与张数', () => {
      const plan = photo.panoramaPlan({ overlapPercent: 30, horizontalFovDegrees: 39.6, targetSpanDegrees: 180 });
      near(plan.starting.horizontalStepDegrees, 27.72, 1e-9, '步进角');
      assert.equal(plan.starting.framesPerRow, 7);
      hasPlan(plan);
    });
    test('深空积分向上取整', () => {
      const plan = photo.deepSkyPlan(3600, 120);
      assert.equal(plan.starting.frameCount, 30);
      near(plan.starting.actualIntegrationSeconds, 3600, 1e-9, '实际积分');
      near(plan.calculations.shotNoiseSnrGainUpperBound, Math.sqrt(30), 1e-9, 'SNR 上限');
      hasPlan(plan);
    });
    test('目标星轨弧度反算时长与帧数', () => {
      const plan = photo.starTrailArcPlan({ targetArcDegrees: 30, subExposureSeconds: 20, gapSeconds: 2 });
      near(plan.starting.totalDurationMinutes, 120, 1e-9, '目标时长');
      assert.equal(plan.starting.frameCount, Math.ceil(7200 / 22));
      hasPlan(plan);
    });
    test('全景旋转与多排垂直跨度', () => {
      const plan = photo.panoramaPlan({ overlapPercent: 30, horizontalFovDegrees: 60, verticalFovDegrees: 40, targetSpanDegrees: 180, rows: 2, rotationDegrees: 30 });
      near(plan.starting.rotatedHorizontalFovDegrees, 60 * Math.cos(Math.PI / 6) + 40 * Math.sin(Math.PI / 6), 1e-9, '旋转水平包络');
      assert.equal(plan.starting.rows, 2);
      assert.ok(plan.starting.verticalSpanDegrees > plan.starting.rotatedVerticalFovDegrees);
      hasPlan(plan);
    });
    test('堆栈与选帧给出散粒噪声上限及限制', () => {
      const stack = photo.stackingPlan({ frameCount: 100, subExposureSeconds: 20, rejectedFrames: 10 });
      near(stack.calculations.shotNoiseSnrGainUpperBound, Math.sqrt(90), 1e-9, '堆栈 SNR 上限');
      assert.ok(stack.failureConditions.length >= 2);
      const selected = photo.frameSelectionPlan({ totalFrames: 1000, bestPercent: 15, rejectedFrames: 20 });
      assert.equal(selected.starting.selectedFrames, 150);
      assert.equal(selected.starting.effectiveFrames, 130);
      hasPlan(selected);
    });
    test('滤镜、拍摄策略与晨昏参数卡包含边界', () => {
      const filter = photo.lightPollutionFilter({ target: 'moon', bortle: 8, moonPercent: 70, filterType: 'uhc' });
      assert.equal(filter.recommendation, 'avoid');
      assert.ok(filter.reasons.en.length >= 2);
      const strategy = photo.captureStrategy({ target: 'deep-sky', tracking: true, cloudRisk: 'high', seeing: 'poor' });
      assert.equal(strategy.recommendation, 'stack');
      assert.ok(strategy.limitations.en.length >= 2);
      const twilight = photo.twilightPhotoPlan({ period: 'golden-hour', aperture: 8, shutterSeconds: 1 / 60, iso: 100 });
      assert.equal(twilight.period, 'golden-hour');
      hasPlan(twilight);
    });
    test('七类 recommend 均含起点、原因和失效条件', () => {
      ['single-sky', 'star-trails', 'milky-way-panorama', 'deep-sky', 'moon', 'day-to-night', 'aurora'].forEach(target => {
        hasPlan(photo.recommend({ sensor: 'full-frame', focal: 50, aperture: 2.8, tracking: false, target, bortle: 4, moon: 0.2 }));
      });
    });
    test('非法输入抛错且不返回 NaN', () => {
      assert.throws(() => photo.fieldOfView(0, 24, 50));
      assert.throws(() => photo.fieldOfView('36', 24, 50));
      assert.throws(() => photo.fieldOfView(36, 24, NaN));
      assert.throws(() => photo.fieldOfView(36, 24, Infinity));
      assert.throws(() => photo.exposureTriangle(2.8, 0, 100));
      assert.throws(() => photo.exposureTriangle(2.8, 10, -1));
      assert.throws(() => photo.recommend({ sensor: 'aps-c', focal: 50, aperture: 2.8, target: 'unknown' }));
      assert.throws(() => photo.recommend({ sensor: 'aps-c', focal: 50, aperture: 2.8, target: 'stars', bortle: 10 }));
      assert.throws(() => photo.recommend({ sensor: 'aps-c', focal: 50, aperture: 2.8, target: 'stars', moon: NaN }));
      assert.throws(() => photo.starTrailPlan({ durationMinutes: 0 }));
      assert.throws(() => photo.panoramaPlan(0));
      assert.throws(() => photo.panoramaPlan(100));
      assert.throws(() => photo.deepSkyPlan(60, 0));
      assert.throws(() => photo.deepSkyPlan(Infinity, 10));
    });

    if (failures.length) {
      console.error(`photo-planner 自测失败 ${failures.length} 项：\n${failures.join('\n')}`);
      process.exitCode = 1;
      return;
    }
    console.log(`photo-planner 自测通过：${passed} 项；全画幅 50 mm 视场 ${photo.fieldOfView(36, 24, 50).horizontal.toFixed(1)}×${photo.fieldOfView(36, 24, 50).vertical.toFixed(1)}°；APS-C 50 mm 500 值 10.0 s。`);
  }

  if (typeof window !== 'undefined') window.LIZZSTAR_PHOTO = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof require === 'function' && require.main === module) runSelfTests(api);
})();
