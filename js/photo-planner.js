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

  function normalizeSensor(sensor) {
    if (typeof sensor === 'string') {
      const preset = SENSOR_PRESETS[sensor.trim().toLowerCase()];
      if (!preset) throw new RangeError(`sensor 不支持预设：${sensor}`);
      return { label: preset.label, widthMm: preset.width, heightMm: preset.height, cropFactor: preset.cropFactor, pixelPitchUm: null };
    }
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
    return { label: input.label || '自定义传感器', widthMm, heightMm, cropFactor, pixelPitchUm };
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
    const sensor = normalizeSensor(input.sensor);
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
      : Math.min(rule500Seconds, npfSeconds ?? rule500Seconds);
    return {
      rule500Seconds,
      npfSeconds,
      selectedShutterSeconds,
      npfAvailable: npfSeconds !== null,
      formula: '500/f；NPF=(35N+30p)/f，其中 N 为 f 值、p 为像元 μm、f 为焦距 mm'
    };
  }

  function skyFailures(context, reference) {
    const failures = [];
    if (context.bortle >= 6) failures.push('Bortle 6–9 的天空背景可能淹没银河暗部，需要更暗点位或降低预期。');
    if (context.moon >= 0.5) failures.push('月光较亮会抬高天空背景、削弱银河对比；改等月落或月后窗口。');
    if (!reference.npfAvailable) failures.push('缺少像元尺寸，只有 500 法则可用；高像素机身应补入像元并计算 NPF。');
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
        '无跟踪时取 500 法则与可用 NPF 的较短值；有跟踪时从 30 s 开始以兼顾星点和地景。',
        'ISO 仅按 Bortle 等级给粗分档；光圈保持输入值，四角星点差时可收半档到一档。',
        '单张用于确认构图；噪声高时可用相同参数连拍约 10 张叠加，但云移动会产生接缝。'
      ],
      failureConditions: skyFailures(context, calculations)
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
    if (typeof overlap === 'number') {
      overlapPercent = overlap;
    } else {
      const input = plainObject(overlap, 'overlap');
      overlapPercent = input.overlapPercent ?? input.overlap ?? 30;
      if (input.horizontalFovDegrees !== undefined) horizontalFovDegrees = bounded(input.horizontalFovDegrees, 'horizontalFovDegrees', 0.001, 360);
      if (input.verticalFovDegrees !== undefined) verticalFovDegrees = bounded(input.verticalFovDegrees, 'verticalFovDegrees', 0.001, 360);
      if (input.targetSpanDegrees !== undefined) targetSpanDegrees = bounded(input.targetSpanDegrees, 'targetSpanDegrees', 0.001, 360);
      if (input.rows !== undefined) {
        rows = bounded(input.rows, 'rows', 1, 100);
        if (!Number.isInteger(rows)) throw new RangeError('rows 必须为整数');
      }
    }
    bounded(overlapPercent, 'overlap', 0.001, 99.999);
    const fraction = overlapPercent / 100;
    const advanceFraction = 1 - fraction;
    const stepDegrees = horizontalFovDegrees === null ? null : finiteResult(horizontalFovDegrees * advanceFraction, '水平步进角');
    let framesPerRow = null;
    if (horizontalFovDegrees !== null) {
      const span = targetSpanDegrees ?? 180;
      framesPerRow = span <= horizontalFovDegrees ? 1 : safeFrameCount((span - horizontalFovDegrees) / stepDegrees + 1, '每排张数');
      targetSpanDegrees = span;
    }
    const totalFrames = framesPerRow === null ? null : finiteResult(framesPerRow * rows, '全景总张数');
    const failures = [];
    if (overlapPercent < 20) failures.push('重叠低于约 20% 时，特征匹配和近景视差容错明显下降。');
    if (overlapPercent > 60) failures.push('重叠过高会显著增加张数、云移动机会和边缘畸变，收益通常有限。');
    failures.push('近景视差、水平偏差、曝光/白平衡变化和移动星空都可能造成拼接缝或重复星点。');
    return {
      starting: {
        overlapPercent,
        horizontalStepDegrees: stepDegrees,
        targetSpanDegrees,
        framesPerRow,
        rows,
        totalFrames
      },
      calculations: {
        overlapFraction: fraction,
        advanceFraction,
        coverageMultiplier: finiteResult(1 / advanceFraction, '覆盖效率'),
        formula: '步进角=水平视场×(1-重叠比例)；覆盖帧数按目标跨度向上取整'
      },
      why: ['30% 左右重叠是常见起点；提供水平视场后才能把重叠比例换算成步进角和张数。'],
      failureConditions: failures,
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
        shotNoiseSnrGainApprox: finiteResult(Math.sqrt(frameCount), '散粒噪声近似信噪比增益')
      },
      formula: '张数=ceil(总积分 s / 单帧 s)；实际积分=张数×单帧；散粒噪声主导时 SNR≈√张数',
      why: ['单帧过长容易过曝、拖线或受云影响；把总积分拆成等长帧便于筛选坏帧和校准叠加。'],
      failureConditions: [
        '总积分不等于有效积分：失焦、导星失败、云、卫星轨迹和校准不当都会丢弃信号。',
        '√张数只在散粒噪声主导且各帧等质时近似成立；高背景、读出噪声和暗电流会降低收益。',
        '单帧超过总目标时仍会拍 1 帧并产生超额积分；核心高光溢出不能靠叠加修复。'
      ],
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
      rows: options.rows ?? 1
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

  function dayToNightResult(context) {
    const dayAperture = Math.min(11, Math.max(8, context.aperture));
    const blueAperture = Math.min(8, Math.max(5.6, context.aperture));
    const exposure = untrackedReference(context, 30);
    const phases = [
      { phase: 'day', label: '白昼', aperture: dayAperture, shutterSeconds: 1 / 125, iso: 100 },
      { phase: 'blue-hour', label: '蓝调时刻', aperture: blueAperture, shutterSeconds: 2, iso: 200 },
      { phase: 'night', label: '入夜', aperture: context.aperture, shutterSeconds: exposure.selectedShutterSeconds, iso: skyIso(context) }
    ].map(item => ({ ...item, ev100: exposureTriangle(item.aperture, item.shutterSeconds, item.iso).ev }));
    return {
      ...baseResult(context),
      starting: { ...phases[0], intervalSeconds: 2, format: 'RAW' },
      phases,
      calculations: {
        ...exposure,
        rampStops: phases.slice(1).map((item, index) => finiteResult(phases[index].ev100 - item.ev100, '转场曝光档数')),
        formula: '相邻阶段 EV100 差值为需平滑 ramp 的档数'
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
      case 'star-trails': return starTrailResult(
        context,
        options.durationMinutes ?? 60,
        options.subExposure ?? options.subExposureSeconds ?? 20,
        options.gapSeconds ?? 2
      );
      case 'milky-way-panorama': return panoramaResult(context, options);
      case 'deep-sky': return deepSkyResult(context, options);
      case 'moon': return moonResult(context);
      case 'day-to-night': return dayToNightResult(context);
      case 'aurora': return auroraResult(context, options);
      default: throw new RangeError(`target 不支持：${context.target}`);
    }
  }

  function starTrailPlan(options = {}) {
    const input = plainObject(options, 'options');
    return starTrailResult(
      makeContext({
        sensor: 'full-frame', focal: 24, aperture: 2.8, tracking: false, bortle: 4, moon: 0,
        ...input, target: 'star-trails'
      }),
      input.durationMinutes ?? 60,
      input.subExposure ?? input.subExposureSeconds ?? 20,
      input.gapSeconds ?? 2
    );
  }

  const api = Object.freeze({ fieldOfView, exposureTriangle, recommend, starTrailPlan, panoramaPlan, deepSkyPlan });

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
      ['fieldOfView', 'exposureTriangle', 'recommend', 'starTrailPlan', 'panoramaPlan', 'deepSkyPlan'].forEach(name => {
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
      near(plan.starting.shutterSeconds, Math.min(10, plan.calculations.npfSeconds), 1e-9, '较短起始值');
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
      near(plan.calculations.shotNoiseSnrGainApprox, Math.sqrt(30), 1e-9, 'SNR 近似');
      hasPlan(plan);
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
