(function (root) {
  'use strict';

  const INPUTS = Object.freeze({
    spectrum: Object.freeze({
      temperature: Object.freeze({ min: 3000, max: 15000, step: 100, baseline: 5800, unit: 'K', label: ['表面温度', 'Surface temperature'] }),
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
      limits: ['不模拟真实大气、仪器响应、谱线形成或相对论效应；±500 km/s 已属教学范围。', 'No atmosphere, instrument response, line formation or relativity is modelled; ±500 km/s is already a teaching range.']
    }),
    evolution: Object.freeze({
      model: ['以 t ≈ 10 × M / L、L ≈ M³·⁵ 粗估主序寿命，并按 8 M☉ 划分典型路径。', 'Uses t ≈ 10 × M / L and L ≈ M³·⁵ for a rough lifetime, with a typical-path split at 8 M☉.'],
      limits: ['不是恒星演化网格；不计算质量损失、金属丰度、双星相互作用或精确残骸质量。', 'Not a stellar-evolution grid; mass loss, metallicity, binary interaction and remnant masses are not calculated.']
    }),
    distance: Object.freeze({
      model: ['d(pc) = 1000 / p(mas)，光年按 1 pc = 3.26156 ly 换算。', 'd(pc) = 1000 / p(mas); 1 pc = 3.26156 ly.'],
      limits: ['视差须为正；不包含视差零点、系统误差、消光或相对论修正。', 'Parallax must be positive; zero-point offsets, systematic errors, extinction and relativistic corrections are excluded.']
    }),
    gravity: Object.freeze({
      model: ['由 m₁r₁ = m₂r₂ 设置示意半径；偏心率只改变图形压扁程度。', 'm₁r₁ = m₂r₂ sets schematic radii; eccentricity only changes the drawing’s flattening.'],
      limits: ['不是轨道积分或质心精确解；不由偏心率计算周期、速度或真实位置。', 'Not an orbit integration or exact barycentric solution; eccentricity does not calculate periods, speeds or true positions.']
    }),
    hr: Object.freeze({
      model: ['温度线性映射到对数横轴，光度以 log₁₀(L/L☉) 表示；探针用于比较，不对应特定恒星。', 'Temperature uses a logarithmic horizontal mapping and luminosity uses log₁₀(L/L☉); the probe is a comparison point, not a named star.'],
      limits: ['代表星取近似值；没有误差棒、演化年龄、金属丰度或双星修正。', 'Representative values are approximate; no error bars, ages, metallicities or binary corrections are included.']
    }),
    kepler: Object.freeze({
      model: ['牛顿形式 P² = a³ / M，P 用年、a 用 AU、M 用太阳质量。', 'Newtonian P² = a³ / M with P in years, a in AU and M in solar masses.'],
      limits: ['假设圆轨道与二体系统；不模拟偏心率、摄动、质量转移或相对论效应。', 'Assumes a circular two-body system; no eccentricity, perturbations, mass transfer or relativity.']
    }),
    magnitude: Object.freeze({
      model: ['使用距离模数 m − M = 5 log₁₀(d / 10 pc)，默认同一波段。', 'Uses the distance modulus m − M = 5 log₁₀(d / 10 pc), assuming the same photometric band.'],
      limits: ['忽略星际消光、红化、测光误差与双星总星等；结果是指数外推，不是实测距离。', 'Excludes extinction, reddening, photometric errors and unresolved companions; the exponential result is not a measured distance.']
    }),
    telescope: Object.freeze({
      model: ['以 7 mm 瞳孔比较集光，θ ≈ 138 / D 给出道斯经验分辨估计。', 'Compares light grasp with a 7 mm pupil; θ ≈ 138 / D gives the empirical Dawes estimate.'],
      limits: ['不模拟透过率、视宁度、像差、衍射极限或观测者；实际细节通常更受大气限制。', 'No transmission, seeing, aberrations, diffraction limit or observer is modelled; atmospheric seeing often dominates real detail.']
    })
  });

  const renderers = Object.create(null);
  const feedbackPairs = Object.create(null);
  let initialized = false;

  function lizz() { return root.LIZZ || null; }
  function language() { return lizz()?.language === 'en' ? 'en' : 'zh'; }
  function choose(zh, en) { return language() === 'en' ? en : zh; }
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

  function comparisonRows(id, values = baselineValues(id)) {
    const A = astro();
    const current = { ...baselineValues(id), ...values };
    const base = baselineValues(id);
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

  function renderAssumptions(id) {
    const doc = documentOrNull();
    const copy = doc?.querySelector(`#lab-${id} .lab-copy`);
    const model = MODELS[id];
    if (!copy || !model) return;
    let node = copy.querySelector('.lab-assumptions');
    if (!node) {
      node = doc.createElement('aside');
      node.className = 'lab-assumptions';
      copy.appendChild(node);
    }
    node.setAttribute('aria-labelledby', `lab-${id}-assumptions-title`);
    node.innerHTML = `<p class="mini-label">MODEL BOUNDARIES</p><h4 id="lab-${id}-assumptions-title">${choose('模型假设与有效范围', 'Model assumptions and valid range')}</h4><dl><div><dt>${choose('单位与输入范围', 'Units and input range')}</dt><dd>${escapeHTML(inputRanges(id))}</dd></div><div><dt>${choose('采用的模型', 'Model used')}</dt><dd>${escapeHTML(model.model[language() === 'en' ? 1 : 0])}</dd></div><div><dt>${choose('不覆盖的内容', 'Not covered')}</dt><dd>${escapeHTML(model.limits[language() === 'en' ? 1 : 0])}</dd></div></dl>`;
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
    const rows = comparisonRows(id, values);
    node.setAttribute('aria-labelledby', `lab-${id}-comparison-title`);
    node.innerHTML = `<div class="lab-comparison-heading"><p class="mini-label">BASELINE → CURRENT</p><h4 id="lab-${id}-comparison-title">${choose('基准与当前对比', 'Baseline versus current')}</h4><p>${choose('基准是本实验的初始参数；变化量相对基准计算。', 'The baseline is this lab’s initial parameter set; changes are calculated against it.')}</p></div><div class="lab-comparison-scroll"><table><caption class="sr-only">${choose('实验基准、当前结果与变化', 'Lab baseline, current result and change')}</caption><thead><tr><th scope="col">${choose('指标', 'Metric')}</th><th scope="col">${choose('基准', 'Baseline')}</th><th scope="col">${choose('当前', 'Current')}</th><th scope="col">${choose('变化', 'Change')}</th></tr></thead><tbody>${rows.map(item => `<tr><th scope="row">${escapeHTML(item.label[language() === 'en' ? 1 : 0])}</th><td>${escapeHTML(item.baseline)}</td><td>${escapeHTML(item.current)}</td><td class="${item.delta.startsWith('+') ? 'is-up' : item.delta.startsWith('−') ? 'is-down' : 'is-same'}">${escapeHTML(item.delta)}</td></tr>`).join('')}</tbody></table></div>`;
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

  function init(nextRenderers = {}) {
    const doc = documentOrNull();
    if (!doc || initialized) return;
    initialized = true;
    Object.assign(renderers, nextRenderers);
    Object.keys(INPUTS).forEach(ensureLab);
    doc.addEventListener('input', event => {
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
      const reset = event.target.closest('[data-reset-lab]');
      if (reset) resetLab(reset.dataset.resetLab);
    });
  }

  const api = Object.freeze({ init, refresh, refreshAll, resetLab, comparisonRows, normalized, baselineValues });
  root.LIZZ_LABS = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
