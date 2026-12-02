(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LIZZ_CELESTIAL_GUIDE = factory();
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const DAY = 86400000;
  const state = { windowPlanet: 'venus', phasePlanet: 'venus', phaseOffset: 0, bound: false };
  const content = () => (typeof window !== 'undefined' ? window.LIZZSTAR_DATA : null) || {};
  const lizz = () => (typeof window !== 'undefined' ? window.LIZZ : null);
  const ephemeris = () => (typeof window !== 'undefined' ? window.LIZZSTAR_EPHEMERIS : null);
  const language = () => lizz()?.language === 'en' ? 'en' : 'zh';
  const choose = (zh, en) => language() === 'en' ? en : zh;
  const pick = (item, field) => item?.[language() === 'en' && item[`${field}En`] !== undefined ? `${field}En` : field] ?? '';
  const escapeHTML = value => lizz()?.escapeHTML ? lizz().escapeHTML(value) : String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

  function formatNumber(value, digits = 1) {
    if (!Number.isFinite(value)) return '—';
    return new Intl.NumberFormat(language() === 'en' ? 'en-US' : 'zh-CN', { maximumFractionDigits: digits }).format(value);
  }

  function moment(value) {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(language() === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }

  function currentInput() {
    try {
      const input = window.LIZZ_SKY?.getInput?.();
      if (!input || !Number.isFinite(input.latitude) || !Number.isFinite(input.longitude) || !input.date) return null;
      const date = new Date(input.date);
      return Number.isNaN(date.getTime()) ? null : { latitude: input.latitude, longitude: input.longitude, date };
    } catch (_) {
      return null;
    }
  }

  function approximationNote() {
    return choose('本地近似计算，非精密星历/导航用途；不计天气、光害、云量与地形。', 'Local approximation, not a precision ephemeris or for navigation; weather, skyglow, cloud and terrain are excluded.');
  }

  function phaseDiskPath(fraction, waxing, radius = 62) {
    const lit = Math.min(1, Math.max(0, Number.isFinite(fraction) ? fraction : 0));
    const side = waxing ? 1 : -1;
    const points = [];
    const steps = 40;
    for (let index = 0; index <= steps; index += 1) {
      const y = -radius + 2 * radius * index / steps;
      const x = side * radius * Math.sqrt(Math.max(0, 1 - (y / radius) ** 2));
      points.push([x, y]);
    }
    for (let index = steps; index >= 0; index -= 1) {
      const y = -radius + 2 * radius * index / steps;
      const x = side * (1 - 2 * lit) * radius * Math.sqrt(Math.max(0, 1 - (y / radius) ** 2));
      points.push([x, y]);
    }
    return points.map((point, index) => `${index ? 'L' : 'M'}${point[0].toFixed(2)},${point[1].toFixed(2)}`).join(' ') + ' Z';
  }

  function moonMarkerPosition(latitude, longitude) {
    const lat = latitude * Math.PI / 180;
    const lon = longitude * Math.PI / 180;
    return {
      x: 50 + Math.cos(lat) * Math.sin(lon) * 42,
      y: 50 - Math.sin(lat) * 42,
      visible: Math.cos(lat) * Math.cos(lon) >= 0
    };
  }

  function bestPlanetSample(samples) {
    return samples.reduce((best, sample) => {
      if (!best) return sample;
      const score = (sample.visibility?.score || 0) * 100 + sample.altitude;
      const bestScore = (best.visibility?.score || 0) * 100 + best.altitude;
      return score > bestScore ? sample : best;
    }, null);
  }

  function renderSpectralTypes() {
    const target = document.getElementById('spectral-type-grid');
    if (!target) return;
    const items = content().spectralTypes || [];
    target.innerHTML = items.length ? items.map(item => `<article class="celestial-card spectral-type-card" style="--star-color:${escapeHTML(item.color)}"><div class="spectral-type-head"><span class="spectral-type-letter">${escapeHTML(item.id)}</span><span class="spectral-star-swatch" aria-hidden="true"></span></div><h3>${escapeHTML(pick(item, 'name'))}</h3><p class="celestial-card-kicker">${escapeHTML(pick(item, 'temperature'))} · ${escapeHTML(pick(item, 'colorName'))}</p><p><strong>${choose('代表星', 'Representatives')}</strong>${escapeHTML((item.representativesEn && language() === 'en' ? item.representativesEn : item.representatives || []).join(' · '))}</p><p>${escapeHTML(pick(item, 'memory'))}</p></article>`).join('') : `<div class="empty-state">${choose('光谱型内容未能载入。', 'Spectral-type content could not be loaded.')}</div>`;
  }

  function catalogWindowData(input) {
    const api = ephemeris();
    if (!api || !input) return null;
    const items = [...(content().doubleStars || []), ...(content().variableStars || [])];
    const source = { stars: items, deepSky: [] };
    const settings = { latitude: input.latitude, longitude: input.longitude, targetTypes: ['stars'], minimumAltitude: -90, maxMagnitude: 30, targetLimit: 100 };
    try {
      const current = api.queryTargets(source, settings, input.date);
      const tonight = api.tonightTargets(source, { ...settings, minimumAltitude: 10, maxSunAltitude: -6, targetLimit: 20 }, input.date);
      return {
        current: new Map(current.targets.map(item => [item.id, item])),
        tonight: new Map(tonight.brightStars.map(item => [item.id, item]))
      };
    } catch (_) {
      return null;
    }
  }

  function catalogWindowText(id, data) {
    if (!data) return choose('在星空表单设置时间与坐标后计算', 'Set a time and coordinates in the sky form');
    const current = data.current.get(id);
    const tonight = data.tonight.get(id);
    const parts = [];
    if (current) parts.push(current.aboveHorizon
      ? choose(`此刻高度 ${formatNumber(current.altitude)}° · 方位 ${formatNumber(current.azimuth, 0)}°`, `Now ${formatNumber(current.altitude)}° alt · ${formatNumber(current.azimuth, 0)}° az`)
      : choose('此刻在地平线下', 'Below the horizon now'));
    if (tonight) parts.push(choose(`今夜暗窗最佳近似 ${moment(tonight.bestLocalTime)} · 最高 ${formatNumber(tonight.bestAltitude, 0)}°`, `Tonight near ${moment(tonight.bestLocalTime)} · max ${formatNumber(tonight.bestAltitude, 0)}°`));
    else parts.push(choose('今夜暗窗未达到 10°', 'Does not reach 10° in tonight’s dark window'));
    return parts.join(' · ');
  }

  function renderDoubleStars(windows) {
    const target = document.getElementById('double-star-grid');
    if (!target) return;
    const items = content().doubleStars || [];
    target.innerHTML = items.length ? items.map(item => `<article class="celestial-card double-star-card"><div class="celestial-card-top"><span class="tag">${choose('双星 / 聚星', 'DOUBLE / MULTIPLE')}</span><span>${escapeHTML(pick(item, 'season'))}</span></div><h3>${escapeHTML(pick(item, 'name'))}</h3><div class="celestial-facts"><span>${choose('角距离', 'Separation')}<strong>${escapeHTML(pick(item, 'separation'))}</strong></span><span>${choose('器材下限', 'Minimum equipment')}<strong>${escapeHTML(pick(item, 'telescope'))}</strong></span></div><p><strong>${choose('怎么找', 'Find it')}</strong>${escapeHTML(pick(item, 'finding'))}</p><p><strong>${choose('设备边界', 'Equipment limit')}</strong>${escapeHTML(pick(item, 'limitation'))}</p><p><strong>${choose('怎么拍', 'Photograph it')}</strong>${escapeHTML(pick(item, 'photography'))}</p><div class="celestial-window"><span>${choose('今晚能不能看到', 'Can I see it tonight?')}</span><strong>${escapeHTML(catalogWindowText(item.id, windows))}</strong><small>${approximationNote()}</small></div></article>`).join('') : `<div class="empty-state">${choose('双星内容未能载入。', 'Double-star content could not be loaded.')}</div>`;
  }

  function renderVariableStars(windows) {
    const target = document.getElementById('variable-star-grid');
    if (!target) return;
    const items = content().variableStars || [];
    target.innerHTML = items.length ? items.map(item => `<article class="celestial-card variable-star-card"><div class="celestial-card-top"><span class="tag">${choose('变星', 'VARIABLE STAR')}</span><span>${escapeHTML(pick(item, 'period'))}</span></div><h3>${escapeHTML(pick(item, 'name'))}</h3><div class="celestial-facts"><span>${choose('星等范围', 'Magnitude range')}<strong>${escapeHTML(pick(item, 'magnitudeRange'))}</strong></span><span>${choose('器材下限', 'Minimum equipment')}<strong>${escapeHTML(pick(item, 'equipment'))}</strong></span></div><p><strong>${choose('比较方法', 'Comparison method')}</strong>${escapeHTML(pick(item, 'method'))}</p><p><strong>${choose('设备边界', 'Equipment limit')}</strong>${escapeHTML(pick(item, 'limitation'))}</p><p><strong>${choose('怎么拍', 'Photograph it')}</strong>${escapeHTML(pick(item, 'photography'))}</p><div class="celestial-window"><span>${choose('今晚能不能看到', 'Can I see it tonight?')}</span><strong>${escapeHTML(catalogWindowText(item.id, windows))}</strong><small>${approximationNote()}</small></div></article>`).join('') : `<div class="empty-state">${choose('变星内容未能载入。', 'Variable-star content could not be loaded.')}</div>`;
  }

  function planetWindowText(snapshot, tonight, plutoBest) {
    if (!snapshot && !plutoBest) return choose('本地引擎未给此天体提供实时快照；请使用精确星图。', 'The local engine has no live snapshot for this body; use a precise chart.');
    const parts = [];
    if (snapshot) parts.push(snapshot.aboveHorizon
      ? choose(`此刻高度 ${formatNumber(snapshot.altitude)}° · 方位 ${formatNumber(snapshot.azimuth, 0)}°`, `Now ${formatNumber(snapshot.altitude)}° alt · ${formatNumber(snapshot.azimuth, 0)}° az`)
      : choose('此刻在地平线下', 'Below the horizon now'));
    if (tonight) parts.push(choose(`今夜暗窗最佳近似 ${moment(tonight.bestLocalTime)} · 最高 ${formatNumber(tonight.bestAltitude, 0)}°`, `Tonight near ${moment(tonight.bestLocalTime)} · max ${formatNumber(tonight.bestAltitude, 0)}°`));
    else if (plutoBest) parts.push(choose(`未来 24 小时采样最佳 ${moment(plutoBest.localTime)} · 高度 ${formatNumber(plutoBest.altitude)}°`, `Best 24-hour sample near ${moment(plutoBest.localTime)} · ${formatNumber(plutoBest.altitude)}° alt`));
    else parts.push(choose('今夜暗窗未达到 10°', 'Does not reach 10° in tonight’s dark window'));
    return parts.join(' · ');
  }

  function renderPlanetCards(input) {
    const target = document.getElementById('planet-card-grid');
    if (!target) return;
    const items = content().planets || [];
    const api = ephemeris();
    let snapshots = new Map();
    let tonight = new Map();
    let plutoBest = null;
    if (api && input) {
      try {
        snapshots = new Map(api.planets(input.latitude, input.longitude, input.date).planets.map(item => [item.id, item]));
        const result = api.tonightTargets(content(), { latitude: input.latitude, longitude: input.longitude, targetTypes: ['planets'], minimumAltitude: 10, maxMagnitude: 30, targetLimit: 20, maxSunAltitude: -6 }, input.date);
        tonight = new Map(result.planets.map(item => [item.id, item]));
        snapshots.set('pluto', api.planet('pluto', input.latitude, input.longitude, input.date).planet);
        plutoBest = bestPlanetSample(api.planetSeries('pluto', input.latitude, input.longitude, input.date, { startOffsetDays: 0, endOffsetDays: 1, stepDays: .25 }).samples);
      } catch (_) {
        snapshots = new Map();
        tonight = new Map();
      }
    }
    target.innerHTML = items.length ? items.map(item => {
      const snapshot = snapshots.get(item.id);
      const live = snapshot ? `<p><strong>${choose('受光比例', 'Illuminated')}</strong>${formatNumber(snapshot.phaseFraction * 100, 1)}% · ${choose('相位角', 'Phase angle')} ${formatNumber(snapshot.phaseAngleDeg, 1)}°${Number.isFinite(snapshot.ringTiltDeg) ? ` · ${choose('环倾角', 'Ring tilt')} ${formatNumber(snapshot.ringTiltDeg, 1)}°` : ''}</p>` : '';
      return `<article class="celestial-card planet-card"><div class="celestial-card-top"><span class="tag">${choose('行星档案', 'PLANET PROFILE')}</span><span>${escapeHTML(item.body)}</span></div><h3>${escapeHTML(pick(item, 'name'))}</h3><div class="celestial-facts"><span>${choose('直径', 'Diameter')}<strong>${escapeHTML(pick(item, 'diameter'))}</strong></span><span>${choose('公转周期', 'Orbital period')}<strong>${escapeHTML(pick(item, 'orbitalPeriod'))}</strong></span><span>${choose('自转周期', 'Rotation period')}<strong>${escapeHTML(pick(item, 'rotationPeriod'))}</strong></span><span>${choose('已知卫星', 'Known moons')}<strong>${escapeHTML(pick(item, 'moons'))}</strong></span></div>${live}<p><strong>${choose('今晚怎么看', 'How to observe')}</strong>${escapeHTML(pick(item, 'observation'))}</p><p><strong>${choose('望远镜里', 'In a telescope')}</strong>${escapeHTML(pick(item, 'telescope'))}</p><p><strong>${choose('怎么拍', 'Photograph it')}</strong>${escapeHTML(pick(item, 'photography'))}</p><p><strong>${choose('常见失败', 'Common failures')}</strong>${escapeHTML(pick(item, 'failure'))}</p><p class="celestial-memory">${escapeHTML(pick(item, 'memory'))}</p><div class="celestial-window"><span>${choose('今晚能不能看到', 'Can I see it tonight?')}</span><strong>${escapeHTML(planetWindowText(snapshot, tonight.get(item.id), item.id === 'pluto' ? plutoBest : null))}</strong><small>${approximationNote()}</small></div><div class="celestial-actions"><button class="text-button" type="button" data-open-planet="${escapeHTML(item.id)}">${choose('打开完整档案', 'Open full profile')} ↗</button><button class="text-button" type="button" data-photo="${['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'earth'].includes(item.id) ? 'planets' : 'deep-sky'}">${choose('进入摄影学院', 'Photography academy')} ↗</button></div></article>`;
    }).join('') : `<div class="empty-state">${choose('行星内容未能载入。', 'Planet content could not be loaded.')}</div>`;
  }

  function supportedPlanetIds() {
    return (content().planets || []).map(item => item.id).filter(id => !['earth', 'ceres', 'eris'].includes(id));
  }

  function renderPlanetWindow(input) {
    const select = document.getElementById('planet-window-select');
    const target = document.getElementById('planet-window-result');
    if (!select || !target) return;
    const ids = supportedPlanetIds();
    if (!ids.includes(state.windowPlanet)) state.windowPlanet = 'venus';
    select.innerHTML = ids.map(id => `<option value="${escapeHTML(id)}"${id === state.windowPlanet ? ' selected' : ''}>${escapeHTML(pick((content().planets || []).find(item => item.id === id), 'name'))}</option>`).join('');
    const api = ephemeris();
    if (!api || !input) {
      target.innerHTML = `<p>${choose('先在“今晚星图”表单设置时间与坐标，再计算未来 30 天的几何窗口。', 'Set a time and coordinates in the Tonight form before calculating the next 30 days.')}</p>`;
      return;
    }
    try {
      const current = api.planet(state.windowPlanet, input.latitude, input.longitude, input.date).planet;
      const series = api.planetSeries(state.windowPlanet, input.latitude, input.longitude, input.date, { startOffsetDays: 0, endOffsetDays: 30, stepDays: .25 });
      const favorable = series.samples.filter(sample => sample.visibility?.visible && sample.altitude >= 10);
      const best = bestPlanetSample(favorable.length ? favorable : series.samples);
      target.innerHTML = `<div class="celestial-metrics"><article><span>${choose('当前高度 / 方位', 'Current altitude / azimuth')}</span><strong>${formatNumber(current.altitude)}° / ${formatNumber(current.azimuth, 0)}°</strong><small>${escapeHTML(language() === 'en' ? current.visibility.labelEn : current.visibility.label)}</small></article><article><span>${choose('当前视星等', 'Apparent magnitude')}</span><strong>${formatNumber(current.magnitude, 2)}</strong><small>${choose('离日角', 'Elongation')} ${formatNumber(current.elongation)}°</small></article><article><span>${choose('当前视直径', 'Apparent diameter')}</span><strong>${formatNumber(current.apparentDiameterArcsec, 2)}″</strong><small>${choose('受光', 'Illuminated')} ${formatNumber(current.phaseFraction * 100, 1)}%</small></article></div><div class="celestial-window"><span>${favorable.length ? choose('未来 30 天较有利采样', 'Favorable sample in the next 30 days') : choose('未来 30 天未找到同时满足条件的采样', 'No sample met all conditions in the next 30 days')}</span><strong>${moment(best.localTime)} · ${choose('高度', 'altitude')} ${formatNumber(best.altitude)}° · ${choose('方位', 'azimuth')} ${formatNumber(best.azimuth, 0)}°</strong><p>${choose('每 6 小时采样；较有利指太阳高度不高于 −6°、目标高度至少 10° 且通过离日角规则。它不是连续可见窗口或保证。', 'Sampled every 6 hours. Favorable means Sun altitude ≤ −6°, target altitude ≥ 10° and the elongation rule passed. It is not a continuous visibility window or a guarantee.')}</p><small>${approximationNote()}</small></div>`;
    } catch (error) {
      target.innerHTML = `<p class="is-invalid">${escapeHTML(error.message || String(error))}</p>`;
    }
  }

  function phaseSvg(snapshot, waxing) {
    return `<svg class="phase-disk" viewBox="0 0 220 220" role="img" aria-label="${escapeHTML(choose('行星相位示意，非真实照片', 'Schematic planetary phase, not a photograph'))}"><defs><radialGradient id="phase-fill" cx="35%" cy="30%"><stop offset="0" stop-color="#fff7df"/><stop offset=".65" stop-color="#d9c39a"/><stop offset="1" stop-color="#786c5b"/></radialGradient><clipPath id="phase-clip"><circle cx="110" cy="110" r="72"/></clipPath></defs><circle cx="110" cy="110" r="82" fill="none" stroke="rgba(230,188,121,.18)" stroke-dasharray="2 6"/><circle cx="110" cy="110" r="72" fill="#0a101b" stroke="rgba(216,230,247,.22)"/><g transform="translate(110 110)"><path d="${phaseDiskPath(snapshot.phaseFraction, waxing, 72)}" fill="url(#phase-fill)"/><g clip-path="url(#phase-clip)" opacity=".12" fill="#3c4250"><circle cx="-24" cy="-18" r="13"/><circle cx="28" cy="22" r="18"/><circle cx="-34" cy="35" r="8"/><circle cx="18" cy="-40" r="6"/></g></g><text x="110" y="207" text-anchor="middle" fill="#8fa0ba" font-size="10">${escapeHTML(choose('示意模拟，非真实处理结果', 'Schematic simulation, not a real processed image'))}</text></svg>`;
  }

  function renderPhaseLab(input) {
    const select = document.getElementById('phase-planet-select');
    const slider = document.getElementById('phase-offset');
    const output = document.getElementById('phase-offset-value');
    const visual = document.getElementById('phase-visual');
    const metrics = document.getElementById('phase-metrics');
    const summary = document.getElementById('phase-summary');
    if (!select || !slider || !visual || !metrics || !summary) return;
    const items = (content().planets || []).filter(item => ['venus', 'mars'].includes(item.id));
    select.innerHTML = items.map(item => `<option value="${escapeHTML(item.id)}"${item.id === state.phasePlanet ? ' selected' : ''}>${escapeHTML(pick(item, 'name'))}</option>`).join('');
    slider.value = String(state.phaseOffset);
    if (output) output.textContent = choose(`${state.phaseOffset > 0 ? '+' : ''}${state.phaseOffset} 天`, `${state.phaseOffset > 0 ? '+' : ''}${state.phaseOffset} days`);
    const api = ephemeris();
    if (!api || !input) {
      visual.innerHTML = '';
      metrics.innerHTML = '';
      summary.innerHTML = `<p>${choose('设置星空表单的时间与坐标后，可拖动日期偏移比较相位和视直径。', 'Set the sky form time and coordinates, then move the date offset to compare phase and apparent diameter.')}</p>`;
      return;
    }
    try {
      const date = new Date(input.date.getTime() + state.phaseOffset * DAY);
      const snapshot = api.planet(state.phasePlanet, input.latitude, input.longitude, date).planet;
      const next = api.planet(state.phasePlanet, input.latitude, input.longitude, new Date(date.getTime() + DAY)).planet;
      const waxing = next.phaseFraction >= snapshot.phaseFraction;
      visual.innerHTML = phaseSvg(snapshot, waxing);
      metrics.innerHTML = `<div class="celestial-metrics"><article><span>${choose('采样时刻', 'Sample time')}</span><strong>${moment(date)}</strong><small>${choose('相对表单日期', 'Relative to form date')}</small></article><article><span>${choose('受光比例', 'Illuminated')}</span><strong>${formatNumber(snapshot.phaseFraction * 100, 1)}%</strong><small>${choose('相位角', 'Phase angle')} ${formatNumber(snapshot.phaseAngleDeg, 1)}°</small></article><article><span>${choose('视直径', 'Apparent diameter')}</span><strong>${formatNumber(snapshot.apparentDiameterArcsec, 2)}″</strong><small>${choose('地心距离', 'Geocentric distance')} ${formatNumber(snapshot.distanceAu, 3)} AU</small></article><article><span>${choose('高度 / 方位', 'Altitude / azimuth')}</span><strong>${formatNumber(snapshot.altitude)}° / ${formatNumber(snapshot.azimuth, 0)}°</strong><small>${escapeHTML(language() === 'en' ? snapshot.visibility.labelEn : snapshot.visibility.label)}</small></article></div>`;
      summary.innerHTML = `<p>${choose(`当前采样为${waxing ? '盈' : '亏'}相。视直径变大通常意味着几何距离更近，但不等于低空视宁度更好或一定能看到更多表面细节。`, `This sample is ${waxing ? 'waxing' : 'waning'}. A larger apparent diameter usually means a closer geometric distance, not necessarily better low-altitude seeing or more visible surface detail.`)}</p><p class="fine-print">${approximationNote()} ${choose('圆盘明暗由相位角绘制，圆盘大小未与真实焦距画面等比；仅用于比较。', 'The disk lighting is drawn from phase angle and is not scaled to a real focal-length image; it is for comparison only.')}</p>`;
    } catch (error) {
      visual.innerHTML = '';
      metrics.innerHTML = '';
      summary.innerHTML = `<p class="is-invalid">${escapeHTML(error.message || String(error))}</p>`;
    }
  }

  function jupiterMoonSvg(result) {
    const maxX = Math.max(...result.moons.map(moon => Math.abs(moon.xArcsec)), 1);
    const maxY = Math.max(...result.moons.map(moon => Math.abs(moon.yArcsec)), 1);
    const scale = Math.min(4, 1 / Math.max(maxX / 240, maxY / 88));
    const centerX = 340;
    const centerY = 130;
    const guides = `<line x1="70" y1="${centerY}" x2="610" y2="${centerY}" stroke="rgba(143,160,186,.14)"/><line x1="${centerX}" y1="24" x2="${centerX}" y2="236" stroke="rgba(143,160,186,.14)"/><text x="604" y="${centerY - 8}" fill="#8fa0ba" font-size="10">E</text><text x="76" y="${centerY - 8}" fill="#8fa0ba" font-size="10">W</text><text x="${centerX + 8}" y="30" fill="#8fa0ba" font-size="10">N</text>`;
    const bodies = result.moons.map(moon => {
      const x = centerX + moon.xArcsec * scale;
      const y = centerY - moon.yArcsec * scale;
      return `<g opacity="${moon.nearSide ? 1 : .48}"><line x1="${centerX}" y1="${centerY}" x2="${x.toFixed(2)}" y2="${y.toFixed(2)}" stroke="${moon.color}" stroke-opacity=".22" stroke-dasharray="${moon.nearSide ? '' : '3 4'}"/><circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="5" fill="${moon.color}"/><text x="${(x + 8).toFixed(2)}" y="${(y + 4).toFixed(2)}" fill="#dce7f6" font-size="10">${escapeHTML(moon.nameEn)}</text><title>${escapeHTML(language() === 'en' ? moon.nameEn : moon.name)} · ${formatNumber(moon.separationArcsec, 1)}″ · ${moon.nearSide ? choose('近侧', 'near side') : choose('远侧', 'far side')}</title></g>`;
    }).join('');
    return `<svg class="jupiter-moon-diagram" viewBox="0 0 680 260" role="img" aria-label="${escapeHTML(choose('四颗伽利略卫星相对位置示意', 'Schematic relative positions of the four Galilean moons'))}">${guides}<circle cx="${centerX}" cy="${centerY}" r="24" fill="url(#jupiter-fill)"/><defs><radialGradient id="jupiter-fill"><stop stop-color="#f3e4c8"/><stop offset=".55" stop-color="#b99b78"/><stop offset="1" stop-color="#5b4a3d"/></radialGradient></defs>${bodies}<text x="340" y="252" text-anchor="middle" fill="#8fa0ba" font-size="10">${escapeHTML(choose('示意模拟，非真实照片；不预测凌木、食或影子', 'Schematic simulation, not a photograph; no transit, eclipse or shadow prediction'))}</text></svg>`;
  }

  function renderJupiterMoons(input) {
    const diagram = document.getElementById('jupiter-moon-diagram');
    const list = document.getElementById('jupiter-moon-list');
    if (!diagram || !list) return;
    const api = ephemeris();
    if (!api || !input) {
      diagram.innerHTML = '';
      list.innerHTML = `<p>${choose('设置时间与坐标后显示当前木卫相对位置。', 'Set a time and coordinates to show the current Galilean-moon arrangement.')}</p>`;
      return;
    }
    try {
      const result = api.jupiterMoons(input.latitude, input.longitude, input.date);
      diagram.innerHTML = jupiterMoonSvg(result);
      list.innerHTML = `<div class="celestial-metrics"><article><span>${choose('木星高度 / 方位', 'Jupiter altitude / azimuth')}</span><strong>${formatNumber(result.jupiter.altitude)}° / ${formatNumber(result.jupiter.azimuth, 0)}°</strong><small>${escapeHTML(language() === 'en' ? result.jupiter.visibility.labelEn : result.jupiter.visibility.label)}</small></article>${result.moons.map(moon => `<article><span>${escapeHTML(language() === 'en' ? moon.nameEn : moon.name)}</span><strong>${formatNumber(moon.separationArcsec, 1)}″</strong><small>${choose('周期', 'Period')} ${formatNumber(moon.periodDays, 3)} ${choose('天', 'd')} · ${moon.nearSide ? choose('近侧', 'near side') : choose('远侧', 'far side')}</small></article>`).join('')}</div><p class="fine-print">${approximationNote()} ${choose('近/远侧只由投影深度区分，不代表正在发生凌木或食。', 'Near/far side comes only from projected depth and does not mean a transit or eclipse is occurring.')}</p>`;
    } catch (error) {
      diagram.innerHTML = '';
      list.innerHTML = `<p class="is-invalid">${escapeHTML(error.message || String(error))}</p>`;
    }
  }

  function lunarFeatureSvg(items) {
    const markers = items.map((item, index) => {
      const point = moonMarkerPosition(item.latitude, item.longitude);
      if (!point.visible) return '';
      return `<g><circle cx="${(point.x * 3.6).toFixed(2)}" cy="${(point.y * 3.6).toFixed(2)}" r="9" fill="#111a2a" stroke="#f4d889" stroke-width="1"/><text x="${(point.x * 3.6).toFixed(2)}" y="${(point.y * 3.6 + 3.5).toFixed(2)}" text-anchor="middle" fill="#ffe7b0" font-size="9">${index + 1}</text><title>${escapeHTML(pick(item, 'name'))}</title></g>`;
    }).join('');
    return `<svg class="lunar-feature-diagram" viewBox="0 0 360 360" role="img" aria-label="${escapeHTML(choose('月面目标位置示意', 'Schematic lunar target positions'))}"><defs><radialGradient id="moon-fill" cx="38%" cy="32%"><stop stop-color="#e8e5dc"/><stop offset=".7" stop-color="#a9aaa8"/><stop offset="1" stop-color="#565b63"/></radialGradient><clipPath id="moon-clip"><circle cx="180" cy="180" r="150"/></clipPath></defs><circle cx="180" cy="180" r="158" fill="none" stroke="rgba(230,188,121,.16)" stroke-dasharray="2 7"/><circle cx="180" cy="180" r="150" fill="url(#moon-fill)"/><g clip-path="url(#moon-clip)" fill="#6f747b" opacity=".48"><ellipse cx="138" cy="125" rx="42" ry="31" transform="rotate(-18 138 125)"/><ellipse cx="212" cy="135" rx="31" ry="28"/><ellipse cx="226" cy="190" rx="38" ry="25" transform="rotate(12 226 190)"/><ellipse cx="104" cy="198" rx="48" ry="42"/><circle cx="122" cy="263" r="9" fill="#d8d6cf"/><circle cx="170" cy="108" r="7" fill="#d8d6cf"/><circle cx="202" cy="229" r="6" fill="#d8d6cf"/></g>${markers}<text x="180" y="352" text-anchor="middle" fill="#8fa0ba" font-size="10">${escapeHTML(choose('位置示意，非精确月面地图；天平动会改变可见比例', 'Position schematic, not a precise lunar map; libration changes the visible fraction'))}</text></svg>`;
  }

  function renderLunarFeatures(input) {
    const diagram = document.getElementById('lunar-feature-diagram');
    const grid = document.getElementById('lunar-feature-grid');
    const libration = document.getElementById('lunar-libration');
    if (!diagram || !grid) return;
    const items = content().lunarFeatures || [];
    diagram.innerHTML = lunarFeatureSvg(items);
    grid.innerHTML = items.length ? items.map((item, index) => `<article class="celestial-card lunar-feature-card"><div class="celestial-card-top"><span class="tag">${escapeHTML(pick(item, 'kind'))}</span><span>${String(index + 1).padStart(2, '0')}</span></div><h3>${escapeHTML(pick(item, 'name'))}</h3><p><strong>${choose('推荐月相', 'Best phase')}</strong>${escapeHTML(pick(item, 'bestPhase'))}</p><p><strong>${choose('器材下限', 'Minimum equipment')}</strong>${escapeHTML(pick(item, 'equipment'))}</p><p><strong>${choose('怎么找', 'Find it')}</strong>${escapeHTML(pick(item, 'finding'))}</p><p><strong>${choose('怎么拍', 'Photograph it')}</strong>${escapeHTML(pick(item, 'photography'))}</p><p><strong>${choose('设备边界', 'Equipment limit')}</strong>${escapeHTML(pick(item, 'limitation'))}</p></article>`).join('') : `<div class="empty-state">${choose('月面目标内容未能载入。', 'Lunar-feature content could not be loaded.')}</div>`;
    if (!libration) return;
    const api = ephemeris();
    if (!api || !input) {
      libration.innerHTML = `<p>${choose('设置时间后可显示当前光学天平动与月面视直径。', 'Set a time to show current optical libration and apparent lunar diameter.')}</p>`;
      return;
    }
    try {
      const result = api.moonLibration(input.date);
      libration.innerHTML = `<div class="celestial-metrics"><article><span>${choose('光学天平动 · 东经', 'Optical libration · east longitude')}</span><strong>${formatNumber(result.opticalLibration.eastLongitudeDeg, 2)}°</strong></article><article><span>${choose('光学天平动 · 北纬', 'Optical libration · north latitude')}</span><strong>${formatNumber(result.opticalLibration.northLatitudeDeg, 2)}°</strong></article><article><span>${choose('月面视直径', 'Apparent lunar diameter')}</span><strong>${formatNumber(result.apparentDiameterArcsec, 1)}″</strong><small>${formatNumber(result.distanceKm, 0)} km</small></article></div><p class="fine-print">${approximationNote()}</p>`;
    } catch (error) {
      libration.innerHTML = `<p class="is-invalid">${escapeHTML(error.message || String(error))}</p>`;
    }
  }

  function render() {
    renderSpectralTypes();
    const input = currentInput();
    const windows = catalogWindowData(input);
    renderDoubleStars(windows);
    renderVariableStars(windows);
    renderPlanetCards(input);
    renderPlanetWindow(input);
    renderPhaseLab(input);
    renderJupiterMoons(input);
    renderLunarFeatures(input);
  }

  function init() {
    if (state.bound) return;
    const section = document.getElementById('celestial');
    if (!section) return;
    state.bound = true;
    section.addEventListener('change', event => {
      if (event.target.id === 'planet-window-select') {
        state.windowPlanet = event.target.value;
        renderPlanetWindow(currentInput());
      } else if (event.target.id === 'phase-planet-select') {
        state.phasePlanet = event.target.value;
        renderPhaseLab(currentInput());
      }
    });
    section.addEventListener('input', event => {
      if (event.target.id !== 'phase-offset') return;
      state.phaseOffset = Number(event.target.value);
      renderPhaseLab(currentInput());
    });
    section.addEventListener('click', event => {
      const button = event.target.closest('[data-celestial-action]');
      if (!button) return;
      if (button.dataset.celestialAction === 'refresh-planet-window') renderPlanetWindow(currentInput());
      if (button.dataset.celestialAction === 'reset-phase') {
        state.phaseOffset = 0;
        renderPhaseLab(currentInput());
      }
    });
  }

  return { render, refresh: render, init, phaseDiskPath, moonMarkerPosition, bestPlanetSample };
});
