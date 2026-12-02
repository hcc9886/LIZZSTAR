(function (root) {
  'use strict';

  const INPUTS = Object.freeze({
    spectrum: Object.freeze({
      temperature: Object.freeze({ min: 3000, max: 40000, step: 100, baseline: 5800, unit: 'K', label: ['表面温度', 'Surface temperature'] }),
      'radial-velocity': Object.freeze({ min: -500, max: 500, step: 10, baseline: 0, unit: 'km/s', label: ['视向速度', 'Radial velocity'] })
    }),
    evolution: Object.freeze({
      'stellar-mass': Object.freeze({ min: .8, max: 30, step: .1, baseline: 1, unit: 'M☉', label: ['初始质量', 'Initial mass'] })
    }),
    distance: Object.freeze({
      parallax: Object.freeze({ min: 1, max: 1000, step: 1, baseline: 100, unit: 'mas', label: ['周年视差', 'Annual parallax'] })
    }),
    gravity: Object.freeze({
      'mass-ratio': Object.freeze({ min: 1, max: 5, step: .1, baseline: 2, unit: ': 1', label: ['质量比 m₁ / m₂', 'Mass ratio m₁ / m₂'] }),
      eccentricity: Object.freeze({ min: 0, max: .8, step: .1, baseline: .2, unit: '', label: ['轨道偏心率示意', 'Schematic eccentricity'] })
    }),
    hr: Object.freeze({
      'hr-temperature': Object.freeze({ min: 2500, max: 40000, step: 100, baseline: 5800, unit: 'K', label: ['探针温度', 'Probe temperature'] }),
      'hr-luminosity': Object.freeze({ min: -3, max: 6, step: .1, baseline: 0, unit: 'log₁₀(L/L☉)', label: ['探针光度对数值', 'Probe log luminosity'] })
    }),
    kepler: Object.freeze({
      'orbit-distance': Object.freeze({ min: .2, max: 30, step: .1, baseline: 1, unit: 'AU', label: ['轨道半长轴', 'Semi-major axis'] }),
      'orbit-mass': Object.freeze({ min: .2, max: 10, step: .1, baseline: 1, unit: 'M☉', label: ['系统总质量', 'Total system mass'] })
    }),
    magnitude: Object.freeze({
      'apparent-mag': Object.freeze({ min: -2, max: 15, step: .1, baseline: 5, unit: 'mag', label: ['视星等 m', 'Apparent magnitude m'] }),
      'absolute-mag': Object.freeze({ min: -10, max: 15, step: .1, baseline: 5, unit: 'mag', label: ['绝对星等 M', 'Absolute magnitude M'] })
    }),
    telescope: Object.freeze({
      'telescope-aperture': Object.freeze({ min: 50, max: 400, step: 10, baseline: 100, unit: 'mm', label: ['望远镜口径', 'Telescope aperture'] })
    })
  });

  const MODELS = Object.freeze({
    spectrum: Object.freeze({
      model: ['维恩位移与低速多普勒近似；颜色仅为视觉分类。', 'Wien displacement and a low-velocity Doppler approximation; colour is only a visual category.'],
      omissions: [
        ['真实大气吸收与地面观测条件', 'Terrestrial atmospheric absorption and observing conditions'],
        ['仪器响应、定标与分辨率', 'Instrument response, calibration and resolution'],
        ['谱线形成、恒星自转与相对论效应', 'Line formation, stellar rotation and relativistic effects']
      ]
    }),
    evolution: Object.freeze({
      model: ['以 t ≈ 10 × M / L、L ≈ M³·⁵ 粗估主序寿命，并按 8 M☉ 划分典型路径。', 'Uses t ≈ 10 × M / L and L ≈ M³·⁵ for a rough lifetime, with a typical-path split at 8 M☉.'],
      omissions: [
        ['质量损失、金属丰度与恒星自转', 'Mass loss, metallicity and stellar rotation'],
        ['双星相互作用与物质转移', 'Binary interaction and mass transfer'],
        ['精确残骸质量、超新星机制与演化年龄', 'Remnant masses, supernova mechanisms and evolutionary age']
      ]
    }),
    distance: Object.freeze({
      model: ['d(pc) = 1000 / p(mas)，光年按 1 pc = 3.26156 ly 换算。', 'd(pc) = 1000 / p(mas); 1 pc = 3.26156 ly.'],
      omissions: [
        ['视差零点与测量系统误差', 'Parallax zero-point and measurement systematics'],
        ['星际消光与红化', 'Interstellar extinction and reddening'],
        ['空间速度、相对论修正与双星分辨', 'Space motion, relativistic corrections and unresolved companions']
      ]
    }),
    gravity: Object.freeze({
      model: ['由 m₁r₁ = m₂r₂ 设置示意半径；偏心率只改变图形压扁程度。', 'm₁r₁ = m₂r₂ sets schematic radii; eccentricity only changes the drawing’s flattening.'],
      omissions: [
        ['真实轨道积分与开普勒椭圆位置', 'Orbit integration and true elliptical positions'],
        ['偏心率对周期和速度的影响', 'Eccentricity effects on period and velocity'],
        ['摄动、质量转移、潮汐与相对论效应', 'Perturbations, mass transfer, tides and relativity']
      ]
    }),
    hr: Object.freeze({
      model: ['温度线性映射到对数横轴，光度以 log₁₀(L/L☉) 表示；探针用于比较，不对应特定恒星。', 'Temperature uses a logarithmic horizontal mapping and luminosity uses log₁₀(L/L☉); the probe is a comparison point, not a named star.'],
      omissions: [
        ['代表星测量误差与系统差异', 'Measurement errors and systematic differences in representative stars'],
        ['恒星年龄、金属丰度与自转', 'Stellar age, metallicity and rotation'],
        ['双星合并光度、星斑与演化轨迹计算', 'Combined binary luminosity, starspots and evolutionary-track calculations']
      ]
    }),
    kepler: Object.freeze({
      model: ['牛顿形式 P² = a³ / M，P 用年、a 用 AU、M 用太阳质量。', 'Newtonian P² = a³ / M with P in years, a in AU and M in solar masses.'],
      omissions: [
        ['轨道偏心率与近日点方向', 'Orbital eccentricity and pericentre orientation'],
        ['多体摄动、质量转移与恒星活动', 'Multi-body perturbations, mass transfer and stellar activity'],
        ['相对论进动与潮汐形变', 'Relativistic precession and tidal deformation']
      ]
    }),
    magnitude: Object.freeze({
      model: ['使用距离模数 m − M = 5 log₁₀(d / 10 pc)，默认同一波段。', 'Uses the distance modulus m − M = 5 log₁₀(d / 10 pc), assuming the same photometric band.'],
      omissions: [
        ['星际消光与红化', 'Interstellar extinction and reddening'],
        ['测光误差、带宽差异与定标', 'Photometric errors, bandpass differences and calibration'],
        ['双星未分辨总星等与变星影响', 'Unresolved companion light and variability']
      ]
    }),
    telescope: Object.freeze({
      model: ['以 7 mm 瞳孔比较集光，θ ≈ 138 / D 给出道斯经验分辨估计。', 'Compares light grasp with a 7 mm pupil; θ ≈ 138 / D gives the empirical Dawes estimate.'],
      omissions: [
        ['透过率、像差与光学加工质量', 'Transmission, aberrations and optical quality'],
        ['大气视宁度、湍流与目标高度', 'Atmospheric seeing, turbulence and target altitude'],
        ['观测者视力、对比度与衍射极限', 'Observer vision, contrast and the diffraction limit']
      ]
    })
  });

  const PREDICTIONS = Object.freeze({
    spectrum: Object.freeze({
      prompt: ['一颗恒星以 +100 km/s 远离我们。若 Hα 静止波长为 656.3 nm，你预测观测波长是多少？', 'A star recedes at +100 km/s. If rest-frame Hα is 656.3 nm, what observed wavelength do you predict?'],
      values: Object.freeze({ temperature: 5800, 'radial-velocity': 100 }),
      expected: 656.5189, unit: 'nm', tolerance: .02, digits: 2,
      explanation: ['低速多普勒式给出 λobs = λ0(1 + v/c)，因此谱线向红端移动。', 'The low-speed Doppler relation gives λobs = λ0(1 + v/c), shifting the line toward the red.']
    }),
    evolution: Object.freeze({
      prompt: ['对 2 M☉ 的近似主序星，用本模型预测主序寿命。', 'For an approximate 2 M☉ main-sequence star, predict the main-sequence lifetime using this model.'],
      values: Object.freeze({ 'stellar-mass': 2 }),
      expected: 1.7678, unit: 'Gyr', tolerance: .03, digits: 2,
      explanation: ['L ≈ M³·⁵，所以 t ≈ 10 / M²·⁵；质量增大时寿命迅速缩短。', 'With L ≈ M³·⁵, t ≈ 10 / M²·⁵; lifetime falls rapidly as mass rises.']
    }),
    distance: Object.freeze({
      prompt: ['若周年视差为 250 mas，预测天体距离。', 'If annual parallax is 250 mas, predict the distance.'],
      values: Object.freeze({ parallax: 250 }),
      expected: 4, unit: 'pc', tolerance: .02, digits: 2,
      explanation: ['d(pc) = 1000 / p(mas)，所以 1000 / 250 = 4 pc。', 'd(pc) = 1000 / p(mas), so 1000 / 250 = 4 pc.']
    }),
    gravity: Object.freeze({
      prompt: ['已知主星轨道半径是伴星的 0.25 倍。由 m₁r₁ = m₂r₂ 预测质量比 m₁ / m₂。', 'The primary’s orbital radius is 0.25 times the secondary’s. Use m₁r₁ = m₂r₂ to predict m₁ / m₂.'],
      values: Object.freeze({ 'mass-ratio': 4, eccentricity: .2 }),
      expected: 4, unit: ': 1', tolerance: .03, digits: 2,
      explanation: ['r₁/r₂ = m₂/m₁ = 0.25，因此 m₁/m₂ = 4。较亮主星在本示意中绕质心走更小轨道。', 'r₁/r₂ = m₂/m₁ = 0.25, so m₁/m₂ = 4. The more massive primary follows the smaller orbit in this schematic.']
    }),
    hr: Object.freeze({
      prompt: ['若探针的 log₁₀(L/L☉) = 2，预测它的线性光度。', 'If a probe has log₁₀(L/L☉) = 2, predict its linear luminosity.'],
      values: Object.freeze({ 'hr-temperature': 5800, 'hr-luminosity': 2 }),
      expected: 100, unit: 'L☉', tolerance: .5, digits: 1,
      explanation: ['L/L☉ = 10² = 100；对数刻度上相差 2，等于线性光度相差 100 倍。', 'L/L☉ = 10² = 100; two units on the logarithmic scale mean a factor of 100 in linear luminosity.']
    }),
    kepler: Object.freeze({
      prompt: ['圆轨道半长轴为 4 AU、系统总质量为 1 M☉。预测轨道周期。', 'A circular orbit has a semi-major axis of 4 AU and total mass 1 M☉. Predict its period.'],
      values: Object.freeze({ 'orbit-distance': 4, 'orbit-mass': 1 }),
      expected: 8, unit: 'yr', tolerance: .03, digits: 2,
      explanation: ['P² = a³/M = 4³/1 = 64，因此 P = 8 年。', 'P² = a³/M = 4³/1 = 64, so P = 8 years.']
    }),
    magnitude: Object.freeze({
      prompt: ['若 m − M = 5 mag，预测忽略消光时的距离。', 'If m − M = 5 mag, predict the distance when extinction is ignored.'],
      values: Object.freeze({ 'apparent-mag': 10, 'absolute-mag': 5 }),
      expected: 100, unit: 'pc', tolerance: .5, digits: 1,
      explanation: ['5 = 5 log₁₀(d/10 pc)，所以 d/10 pc = 10，d = 100 pc。', '5 = 5 log₁₀(d/10 pc), so d/10 pc = 10 and d = 100 pc.']
    }),
    telescope: Object.freeze({
      prompt: ['以 7 mm 人眼瞳孔为基准，预测 200 mm 口径的相对集光能力。', 'Relative to a 7 mm pupil, predict the light grasp of a 200 mm aperture.'],
      values: Object.freeze({ 'telescope-aperture': 200 }),
      expected: 816.3265, unit: '×', tolerance: 5, digits: 1,
      explanation: ['集光比 = (200/7)² ≈ 816.3；集光随口径平方增长。', 'Light grasp = (200/7)² ≈ 816.3; it grows with the square of aperture.']
    })
  });

  const renderers = Object.create(null);
  const feedbackPairs = Object.create(null);
  const comparisonVariables = Object.create(null);
  const predictionState = Object.create(null);
  let initialized = false;

  function lizz() { return root.LIZZ || null; }
  function language() { return lizz()?.language === 'en' ? 'en' : 'zh'; }
  function choose(zh, en) { return language() === 'en' ? en : zh; }
  function spectralClassification(temperature) {
    const value = Number(temperature);
    if (!Number.isFinite(value)) return null;
    if (value >= 30000) return { code: 'O', zh: '蓝色', en: 'Blue', color: '#9db9ff' };
    if (value >= 10000) return { code: 'B', zh: '蓝白色', en: 'Blue-white', color: '#b9d0ff' };
    if (value >= 7500) return { code: 'A', zh: '白色', en: 'White', color: '#eef3ff' };
    if (value >= 6000) return { code: 'F', zh: '黄白色', en: 'Yellow-white', color: '#fff0cf' };
    if (value >= 5200) return { code: 'G', zh: '黄色', en: 'Yellow', color: '#ffe19a' };
    if (value >= 3700) return { code: 'K', zh: '橙色', en: 'Orange', color: '#ffb779' };
    return { code: 'M', zh: '橙红色', en: 'Orange-red', color: '#ef8b6d' };
  }
  function astro() { return root.LIZZ_ASTRO; }
  function documentOrNull() { return typeof document === 'undefined' ? null : document; }
  function number(value, digits = 2) {
    return new Intl.NumberFormat(language() === 'en' ? 'en-US' : 'zh-CN', { maximumFractionDigits: digits }).format(value);
  }
  function escapeHTML(value = '') {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  }
  function normalized(value, spec) {
    if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) return null;
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return null;
    const clamped = Math.min(spec.max, Math.max(spec.min, numeric));
    const stepped = spec.min + Math.round((clamped - spec.min) / spec.step) * spec.step;
    return Number(Math.min(spec.max, Math.max(spec.min, stepped)).toFixed(10));
  }
  function baselineValues(id) {
    return Object.fromEntries(Object.entries(INPUTS[id] || {}).map(([key, spec]) => [key, spec.baseline]));
  }
  function percentDelta(current, baseline, digits = 1) {
    if (!Number.isFinite(current) || !Number.isFinite(baseline) || baseline === 0) return choose('不可比', 'Not comparable');
    const percent = (current - baseline) / Math.abs(baseline) * 100;
    if (Math.abs(percent) < .05) return choose('基准', 'Baseline');
    return `${percent > 0 ? '+' : '−'}${number(Math.abs(percent), digits)}%`;
  }
  function signedDelta(current, baseline, unit, digits = 2) {
    const delta = current - baseline;
    if (Math.abs(delta) < 1e-10) return choose('基准', 'Baseline');
    return `${delta > 0 ? '+' : '−'}${number(Math.abs(delta), digits)}${unit ? ` ${unit}` : ''}`;
  }
  function row(label, baseline, current, delta) { return { label, baseline, current, delta }; }

  function comparisonRows(id, values = baselineValues(id), variable = null) {
    const A = astro();
    const base = baselineValues(id);
    const current = { ...base, ...values };
    if (variable && INPUTS[id]?.[variable]) {
      Object.keys(current).forEach(key => { current[key] = base[key]; });
      current[variable] = values[variable] ?? base[variable];
    }
    if (id === 'spectrum') {
      const peak = A.wienPeak(current.temperature); const basePeak = A.wienPeak(base.temperature);
      const alpha = A.dopplerWavelength(656.3, current['radial-velocity']); const baseAlpha = A.dopplerWavelength(656.3, base['radial-velocity']);
      return [
        row(['维恩峰值', 'Wien peak'], `${number(basePeak, 0)} nm`, `${number(peak, 0)} nm`, signedDelta(peak, basePeak, 'nm', 0)),
        row(['Hα 观测波长', 'Observed Hα wavelength'], `${number(baseAlpha)} nm`, `${number(alpha)} nm`, signedDelta(alpha, baseAlpha, 'nm'))
      ];
    }
    if (id === 'evolution') {
      const life = A.mainSequenceLifetime(current['stellar-mass']); const baseLife = A.mainSequenceLifetime(base['stellar-mass']);
      return [row(['主序寿命粗估', 'Rough main-sequence lifetime'], `${number(baseLife)} Gyr`, `${number(life)} Gyr`, percentDelta(life, baseLife))];
    }
    if (id === 'distance') {
      const distance = A.parallaxDistance(current.parallax); const baseDistance = A.parallaxDistance(base.parallax);
      return [
        row(['距离', 'Distance'], `${number(baseDistance)} pc`, `${number(distance)} pc`, percentDelta(distance, baseDistance)),
        row(['光年', 'Light-years'], `${number(baseDistance * 3.26156)} ly`, `${number(distance * 3.26156)} ly`, percentDelta(distance, baseDistance))
      ];
    }
    if (id === 'gravity') {
      const radius = 1 / current['mass-ratio']; const baseRadius = 1 / base['mass-ratio'];
      return [
        row(['主星 / 伴星轨道半径', 'Primary / secondary orbital radius'], number(baseRadius), number(radius), percentDelta(radius, baseRadius)),
        row(['偏心率（仅图形）', 'Eccentricity (drawing only)'], number(base.eccentricity, 1), number(current.eccentricity, 1), signedDelta(current.eccentricity, base.eccentricity, '', 1))
      ];
    }
    if (id === 'hr') {
      const luminosity = 10 ** current['hr-luminosity'];
      return [
        row(['探针温度', 'Probe temperature'], `${number(base['hr-temperature'], 0)} K`, `${number(current['hr-temperature'], 0)} K`, percentDelta(current['hr-temperature'], base['hr-temperature'])),
        row(['探针光度', 'Probe luminosity'], `${number(1)} L☉`, `${number(luminosity)} L☉`, percentDelta(luminosity, 1))
      ];
    }
    if (id === 'kepler') {
      const period = A.keplerPeriod(current['orbit-distance'], current['orbit-mass']); const basePeriod = A.keplerPeriod(base['orbit-distance'], base['orbit-mass']);
      return [
        row(['轨道周期', 'Orbital period'], `${number(basePeriod)} yr`, `${number(period)} yr`, percentDelta(period, basePeriod)),
        row(['周期天数', 'Period in days'], `${number(basePeriod * 365.25)} d`, `${number(period * 365.25)} d`, percentDelta(period, basePeriod))
      ];
    }
    if (id === 'magnitude') {
      const modulus = current['apparent-mag'] - current['absolute-mag']; const baseModulus = base['apparent-mag'] - base['absolute-mag'];
      const distance = A.distanceFromModulus(current['apparent-mag'], current['absolute-mag']); const baseDistance = A.distanceFromModulus(base['apparent-mag'], base['absolute-mag']);
      return [
        row(['距离模数', 'Distance modulus'], `${number(baseModulus, 1)} mag`, `${number(modulus, 1)} mag`, signedDelta(modulus, baseModulus, 'mag', 1)),
        row(['距离', 'Distance'], `${number(baseDistance)} pc`, `${number(distance)} pc`, percentDelta(distance, baseDistance))
      ];
    }
    if (id === 'telescope') {
      const grasp = A.lightGrasp(current['telescope-aperture']); const baseGrasp = A.lightGrasp(base['telescope-aperture']);
      const resolution = A.dawesResolution(current['telescope-aperture']); const baseResolution = A.dawesResolution(base['telescope-aperture']);
      return [
        row(['相对人眼集光', 'Light grasp relative to eye'], `${number(baseGrasp)}×`, `${number(grasp)}×`, percentDelta(grasp, baseGrasp)),
        row(['道斯分辨估计', 'Dawes resolution estimate'], `${number(baseResolution)}″`, `${number(resolution)}″`, percentDelta(resolution, baseResolution))
      ];
    }
    return [];
  }

  function inputRanges(id) {
    return Object.values(INPUTS[id] || {}).map(spec => `${spec.label[language() === 'en' ? 1 : 0]}：${number(spec.min, 2)}–${number(spec.max, 2)}${spec.unit ? ` ${spec.unit}` : ''}`).join('；');
  }

  function modelBoundaries(id) {
    const model = MODELS[id];
    if (!model) return null;
    return {
      model: model.model,
      omissions: model.omissions.map(item => [...item]),
      ranges: Object.entries(INPUTS[id] || {}).map(([key, spec]) => ({ key, min: spec.min, max: spec.max, step: spec.step, unit: spec.unit, label: [...spec.label] }))
    };
  }

  function predictionScenario(id) {
    const prediction = PREDICTIONS[id];
    if (!prediction) return null;
    return {
      prompt: [...prediction.prompt],
      values: { ...prediction.values },
      expected: prediction.expected,
      unit: prediction.unit,
      tolerance: prediction.tolerance,
      digits: prediction.digits,
      explanation: [...prediction.explanation]
    };
  }

  function verifyPrediction(id, value) {
    const prediction = PREDICTIONS[id];
    if (!prediction) return null;
    if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '') || !Number.isFinite(Number(value))) {
      return { valid: false, correct: false, entered: null, expected: prediction.expected, unit: prediction.unit, tolerance: prediction.tolerance, digits: prediction.digits, explanation: [...prediction.explanation] };
    }
    const entered = Number(value);
    return {
      valid: true,
      correct: Math.abs(entered - prediction.expected) <= prediction.tolerance,
      entered,
      expected: prediction.expected,
      unit: prediction.unit,
      tolerance: prediction.tolerance,
      digits: prediction.digits,
      explanation: [...prediction.explanation]
    };
  }

  function renderAssumptions(id) {
    const doc = documentOrNull();
    const copy = doc?.querySelector(`#lab-${id} .lab-copy`);
    const model = MODELS[id];
    if (!copy || !model) return;
    let node = copy.querySelector('.lab-assumptions');
    if (!node) {
      node = doc.createElement('div');
      node.className = 'lab-assumptions';
      node.setAttribute('role', 'note');
      copy.appendChild(node);
    }
    node.setAttribute('aria-labelledby', `lab-${id}-assumptions-title`);
    const omissions = model.omissions.map(item => `<li>${escapeHTML(item[language() === 'en' ? 1 : 0])}</li>`).join('');
    node.innerHTML = `<p class="mini-label">MODEL BOUNDARIES</p><h4 id="lab-${id}-assumptions-title">${choose('这个模型忽略了什么？', 'What does this model leave out?')}</h4><dl><div><dt>${choose('采用的模型', 'Model used')}</dt><dd>${escapeHTML(model.model[language() === 'en' ? 1 : 0])}</dd></div><div><dt>${choose('单位与输入范围', 'Units and input range')}</dt><dd>${escapeHTML(inputRanges(id))}</dd></div><div><dt>${choose('明确未覆盖', 'Explicitly not covered')}</dt><dd><ul class="lab-omissions">${omissions}</ul></dd></div></dl>`;
  }

  function renderComparison(id) {
    const doc = documentOrNull();
    const workbench = doc?.querySelector(`#lab-${id} .lab-workbench`);
    if (!workbench || !INPUTS[id]) return;
    let node = workbench.querySelector('.lab-comparison');
    if (!node) {
      node = doc.createElement('section');
      node.className = 'lab-comparison';
      workbench.appendChild(node);
    }
    const values = Object.fromEntries(Object.entries(INPUTS[id]).map(([key]) => [key, Number(doc.getElementById(key)?.value)]));
    const selected = comparisonVariables[id] || 'all';
    const variable = selected === 'all' ? null : selected;
    const rows = comparisonRows(id, values, variable);
    const options = [`<option value="all">${choose('当前组合 · 所有参数', 'Current combination · all parameters')}</option>`]
      .concat(Object.entries(INPUTS[id]).map(([key, spec]) => `<option value="${escapeHTML(key)}"${key === selected ? ' selected' : ''}>${escapeHTML(spec.label[language() === 'en' ? 1 : 0])}</option>`));
    node.setAttribute('aria-labelledby', `lab-${id}-comparison-title`);
    node.innerHTML = `<div class="lab-comparison-heading"><p class="mini-label">BASELINE → CURRENT</p><h4 id="lab-${id}-comparison-title">${choose('基准与当前对比', 'Baseline versus current')}</h4><p>${choose(variable ? '单变量模式只改变所选参数，其余参数锁定为基准，便于分离因果关系。' : '基准是本实验的初始参数；变化量相对基准计算。', variable ? 'Single-variable mode changes only the selected parameter and locks the others at baseline, isolating cause and effect.' : 'The baseline is this lab’s initial parameter set; changes are calculated against it.')}</p></div><label class="lab-comparison-control"><span>${choose('对照方式', 'Comparison mode')}</span><select data-lab-comparison="${escapeHTML(id)}">${options.join('')}</select></label><div class="lab-comparison-scroll"><table><caption class="sr-only">${choose('实验基准、当前结果与变化', 'Lab baseline, current result and change')}</caption><thead><tr><th scope="col">${choose('指标', 'Metric')}</th><th scope="col">${choose('基准', 'Baseline')}</th><th scope="col">${choose('当前', 'Current')}</th><th scope="col">${choose('变化', 'Change')}</th></tr></thead><tbody>${rows.map(item => `<tr><th scope="row">${escapeHTML(item.label[language() === 'en' ? 1 : 0])}</th><td>${escapeHTML(item.baseline)}</td><td>${escapeHTML(item.current)}</td><td class="${item.delta.startsWith('+') ? 'is-up' : item.delta.startsWith('−') ? 'is-down' : 'is-same'}">${escapeHTML(item.delta)}</td></tr>`).join('')}</tbody></table></div>`;
  }

  function renderPrediction(id) {
    const doc = documentOrNull();
    const workbench = doc?.querySelector(`#lab-${id} .lab-workbench`);
    const prediction = PREDICTIONS[id];
    if (!workbench || !prediction) return;
    let node = workbench.querySelector('.lab-prediction');
    if (!node) {
      node = doc.createElement('section');
      node.className = 'lab-prediction';
      workbench.appendChild(node);
    }
    const current = predictionState[id] || (predictionState[id] = { value: '', result: null });
    const result = current.result;
    const resultMarkup = !result ? '' : !result.valid
      ? `<p class="is-invalid">${choose('请先输入一个有限数值，再验证预测。', 'Enter a finite number before checking your prediction.')}</p>`
      : `<p class="${result.correct ? 'is-correct' : 'is-review'}"><strong>${result.correct ? choose('预测与模型一致', 'Your prediction matches the model') : choose('预测与模型不一致', 'Your prediction differs from the model')}</strong> · ${choose('模型验证值', 'Model value')} ${number(result.expected, result.digits)} ${escapeHTML(result.unit)}</p><p>${escapeHTML(result.explanation[language() === 'en' ? 1 : 0])}</p><p class="fine-print">${choose(`本次输入 ${number(result.entered, result.digits)} ${result.unit}；判定容差 ±${number(result.tolerance, result.digits)} ${result.unit}。`, `Entered ${number(result.entered, result.digits)} ${result.unit}; acceptance tolerance ±${number(result.tolerance, result.digits)} ${result.unit}.`)}</p>`;
    node.setAttribute('aria-labelledby', `lab-${id}-prediction-title`);
    node.innerHTML = `<div class="lab-prediction-heading"><p class="mini-label">PREDICT → VERIFY</p><h4 id="lab-${id}-prediction-title">${choose('先预测，再让模型验证', 'Predict first, then verify with the model')}</h4><p>${escapeHTML(prediction.prompt[language() === 'en' ? 1 : 0])}</p></div><div class="lab-prediction-controls"><label><span>${choose('你的预测', 'Your prediction')}</span><input type="number" step="any" inputmode="decimal" data-lab-prediction="${escapeHTML(id)}" value="${escapeHTML(current.value)}" aria-label="${choose('输入你的预测数值', 'Enter your predicted value')}"></label><button class="button button-primary" type="button" data-verify-prediction="${escapeHTML(id)}">${choose('验证预测', 'Check prediction')}</button><button class="button button-ghost" type="button" data-load-prediction="${escapeHTML(id)}">${choose('载入情景并对照', 'Load scenario and compare')}</button></div><div class="lab-prediction-result" role="status" aria-live="polite" tabindex="-1">${resultMarkup}</div>`;
  }

  function refresh(id) {
    const doc = documentOrNull();
    Object.entries(INPUTS[id] || {}).forEach(([inputId, spec]) => {
      const numeric = doc?.getElementById(`${inputId}-number`);
      if (numeric) numeric.setAttribute('aria-label', `${spec.label[language() === 'en' ? 1 : 0]} · ${choose('精确数值', 'Exact value')}`);
    });
    const reset = doc?.querySelector(`#lab-${id} [data-reset-lab]`);
    if (reset) reset.textContent = choose('重置为基准参数', 'Reset to baseline');
    updateFeedback(id);
    renderAssumptions(id);
    renderComparison(id);
    renderPrediction(id);
  }
  function refreshAll() { Object.keys(INPUTS).forEach(refresh); }

  function feedback(id) { return documentOrNull()?.getElementById(`lab-${id}-feedback`); }
  function updateFeedback(id) {
    const node = feedback(id);
    const pair = feedbackPairs[id];
    if (!node || !pair) return;
    const message = pair[language() === 'en' ? 1 : 0];
    if (node.textContent !== message) node.textContent = message;
  }
  function setFeedback(id, zh, en) {
    feedbackPairs[id] = [zh, en];
    updateFeedback(id);
  }
  function clearError(numberInput) {
    const error = documentOrNull()?.getElementById(numberInput.getAttribute('aria-describedby'));
    if (error) { error.textContent = ''; error.hidden = true; }
    numberInput.removeAttribute('aria-invalid');
  }
  function showError(numberInput, message) {
    const error = documentOrNull()?.getElementById(numberInput.getAttribute('aria-describedby'));
    if (error) { error.textContent = message; error.hidden = false; }
    numberInput.setAttribute('aria-invalid', 'true');
  }
  function setPair(id, value) {
    const doc = documentOrNull();
    const range = doc?.getElementById(id);
    const numeric = doc?.getElementById(`${id}-number`);
    if (!range || !numeric) return;
    const next = normalized(value, findSpec(id));
    if (next === null) return;
    range.value = String(next);
    numeric.value = String(next);
    clearError(numeric);
  }
  function findSpec(id) {
    for (const inputs of Object.values(INPUTS)) if (inputs[id]) return inputs[id];
    return null;
  }
  function findLab(id) {
    for (const [lab, inputs] of Object.entries(INPUTS)) if (inputs[id]) return lab;
    return null;
  }
  function renderLab(id) {
    if (!id || !renderers[id]) return;
    renderers[id]();
    refresh(id);
  }
  function ensureInput(id, spec) {
    const doc = documentOrNull();
    const range = doc.getElementById(id);
    const row = range?.closest('.control-row');
    if (!range || !row || doc.getElementById(`${id}-number`)) return;
    range.dataset.labRange = id;
    const numeric = doc.createElement('input');
    numeric.type = 'number';
    numeric.id = `${id}-number`;
    numeric.className = 'lab-number-input';
    numeric.min = String(spec.min);
    numeric.max = String(spec.max);
    numeric.step = String(spec.step);
    numeric.inputMode = 'decimal';
    numeric.value = range.value;
    numeric.dataset.labNumber = id;
    numeric.setAttribute('aria-label', `${spec.label[language() === 'en' ? 1 : 0]} · ${choose('精确数值', 'Exact value')}`);
    const errorId = `${id}-number-error`;
    numeric.setAttribute('aria-describedby', errorId);
    const error = doc.createElement('span');
    error.id = errorId;
    error.className = 'lab-number-error';
    error.hidden = true;
    const output = row.querySelector('output');
    row.insertBefore(numeric, output || null);
    row.appendChild(error);
  }
  function ensureLab(id) {
    const doc = documentOrNull();
    const workbench = doc.querySelector(`#lab-${id} .lab-workbench`);
    if (!workbench) return;
    Object.entries(INPUTS[id]).forEach(([inputId, spec]) => ensureInput(inputId, spec));
    let reset = workbench.querySelector('[data-reset-lab]');
    if (!reset) {
      reset = doc.createElement('button');
      reset.type = 'button';
      reset.className = 'text-button lab-reset';
      reset.dataset.resetLab = id;
      reset.textContent = choose('重置为基准参数', 'Reset to baseline');
      workbench.appendChild(reset);
    } else reset.textContent = choose('重置为基准参数', 'Reset to baseline');
    let status = workbench.querySelector('.lab-feedback');
    if (!status) {
      status = doc.createElement('p');
      status.className = 'lab-feedback';
      status.id = `lab-${id}-feedback`;
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      workbench.appendChild(status);
    }
    refresh(id);
  }
  function resetLab(id) {
    if (!INPUTS[id]) return;
    Object.entries(INPUTS[id]).forEach(([inputId, spec]) => setPair(inputId, spec.baseline));
    renderLab(id);
    setFeedback(id, '已恢复本实验的基准参数。', 'This lab’s baseline parameters have been restored.');
  }
  function loadPrediction(id) {
    const prediction = PREDICTIONS[id];
    if (!prediction) return;
    Object.entries(prediction.values).forEach(([inputId, value]) => setPair(inputId, value));
    comparisonVariables[id] = 'all';
    renderLab(id);
    setFeedback(id, '预测情景已载入；现在可以把模型结果与你的预测比较。', 'Scenario loaded. Compare the model result with your prediction.');
  }

  function init(nextRenderers = {}) {
    const doc = documentOrNull();
    if (!doc || initialized) return;
    initialized = true;
    Object.assign(renderers, nextRenderers);
    Object.keys(INPUTS).forEach(ensureLab);
    doc.addEventListener('input', event => {
      const predictionInput = event.target.closest('input[data-lab-prediction]');
      if (predictionInput) {
        const id = predictionInput.dataset.labPrediction;
        const current = predictionState[id] || (predictionState[id] = { value: '', result: null });
        current.value = predictionInput.value;
        current.result = null;
        const result = doc.querySelector(`#lab-${id} .lab-prediction-result`);
        if (result) result.textContent = '';
        return;
      }
      const range = event.target.closest('input[data-lab-range]');
      if (range) {
        const numeric = doc.getElementById(`${range.dataset.labRange}-number`);
        if (numeric) { numeric.value = range.value; clearError(numeric); }
        renderLab(findLab(range.dataset.labRange));
        return;
      }
      const numeric = event.target.closest('input[data-lab-number]');
      if (!numeric) return;
      const id = numeric.dataset.labNumber;
      const spec = findSpec(id);
      const lab = findLab(id);
      if (!spec || !lab) return;
      if (numeric.value === '') { showError(numeric, choose('请输入数值。', 'Enter a number.')); return; }
      const value = Number(numeric.value);
      if (!Number.isFinite(value) || value < spec.min || value > spec.max) {
        showError(numeric, choose(`请输入 ${number(spec.min, 2)} 至 ${number(spec.max, 2)}${spec.unit ? ` ${spec.unit}` : ''}。`, `Enter a value from ${number(spec.min, 2)} to ${number(spec.max, 2)}${spec.unit ? ` ${spec.unit}` : ''}.`));
        return;
      }
      const next = normalized(value, spec);
      doc.getElementById(id).value = String(next);
      clearError(numeric);
      renderLab(lab);
    });
    doc.addEventListener('change', event => {
      const select = event.target.closest('select[data-lab-comparison]');
      if (!select) return;
      const id = select.dataset.labComparison;
      if (!INPUTS[id]) return;
      comparisonVariables[id] = select.value === 'all' || INPUTS[id][select.value] ? select.value : 'all';
      renderComparison(id);
    });
    doc.addEventListener('focusout', event => {
      const numeric = event.target.closest('input[data-lab-number]');
      if (!numeric) return;
      const id = numeric.dataset.labNumber;
      const spec = findSpec(id);
      const lab = findLab(id);
      const range = doc.getElementById(id);
      if (!spec || !lab || !range) return;
      const requested = numeric.value === '' ? Number(range.value) : Number(numeric.value);
      const next = normalized(requested, spec);
      numeric.value = String(next);
      range.value = String(next);
      clearError(numeric);
      renderLab(lab);
      if (!Number.isFinite(requested) || requested < spec.min || requested > spec.max) {
        setFeedback(lab, '输入已调整到有效范围；结果按修正后的数值计算。', 'The input was adjusted to the valid range; results use the corrected value.');
      }
    });
    doc.addEventListener('click', event => {
      const verify = event.target.closest('[data-verify-prediction]');
      if (verify) {
        const id = verify.dataset.verifyPrediction;
        const input = doc.querySelector(`input[data-lab-prediction="${CSS.escape(id)}"]`);
        const current = predictionState[id] || (predictionState[id] = { value: '', result: null });
        current.value = input?.value ?? current.value;
        current.result = verifyPrediction(id, current.value);
        renderPrediction(id);
        doc.querySelector(`#lab-${id} .lab-prediction-result`)?.focus?.();
        return;
      }
      const load = event.target.closest('[data-load-prediction]');
      if (load) { loadPrediction(load.dataset.loadPrediction); return; }
      const reset = event.target.closest('[data-reset-lab]');
      if (reset) resetLab(reset.dataset.resetLab);
    });
  }

  const api = Object.freeze({ init, refresh, refreshAll, resetLab, comparisonRows, normalized, baselineValues, spectralClassification, modelBoundaries, predictionScenario, verifyPrediction });
  root.LIZZ_LABS = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
