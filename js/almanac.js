window.LIZZ_ALMANAC = (() => {
  'use strict';
  const { $, escapeHTML, choose, formatNumber, pick } = LIZZ;
  const E = window.LIZZSTAR_EPHEMERIS;
  const DATA = window.LIZZSTAR_DATA || {};
  const CLOUD_LAYERS = new Set(['none', 'low', 'middle', 'high', 'mixed', 'unknown']);
  const CLOUD_LABELS = {
    none: ['无云', 'Clear'], low: ['低云', 'Low cloud'], middle: ['中云', 'Middle cloud'],
    high: ['高云', 'High cloud'], mixed: ['多层混合', 'Mixed layers'], unknown: ['不清楚', 'Unknown']
  };
  const SEARCH_DAYS = new Set([30, 90, 180, 365]);
  let current = null;
  let inputRevision = 0;

  const number = id => Number($(`#${id}`).value);
  const local = value => LIZZ.language === 'en' ? 'en-GB' : 'zh-CN';
  function formatMoment(value, utc = false, dateOnly = false) {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(local(), {
      ...(dateOnly ? { dateStyle: 'medium' } : { dateStyle: 'medium', timeStyle: 'short' }),
      ...(utc ? { timeZone: 'UTC' } : {})
    }).format(date);
  }
  function metric(label, value, note = '') {
    return `<article><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong>${note ? `<small>${escapeHTML(note)}</small>` : ''}</article>`;
  }
  function scoreClass(score, status) {
    if (status === 'unavailable' || score < 40) return 'score-poor';
    return score < 65 ? 'score-caution' : 'score-good';
  }
  function list(values) {
    return `<ul>${values.map(value => `<li>${escapeHTML(value)}</li>`).join('')}</ul>`;
  }
  function timeRange(start, end) {
    return `${formatMoment(start)} – ${formatMoment(end)}`;
  }
  function cloudWindow(id, title, result) {
    const reasons = LIZZ.language === 'en' ? result.reasonsEn : result.reasons;
    const label = LIZZ.language === 'en' ? result.labelEn : result.label;
    return `<section class="cloud-window" id="${id}"><div><strong>${escapeHTML(title)}</strong><b class="${scoreClass(result.score, result.status)}">${result.score} / 100</b></div><p><strong>${escapeHTML(label)}</strong><br>${result.available ? escapeHTML(timeRange(result.start?.localTime, result.end?.localTime)) : escapeHTML(choose('当地缺少这一几何时段，不补造时刻。', 'This geometric period is unavailable here; no times have been invented.'))}</p><details><summary>${choose('查看评分理由', 'Why this score')}</summary>${list(reasons)}</details></section>`;
  }
  function bodyName(body) {
    return LIZZ.language === 'en' ? body.nameEn : body.name;
  }
  function cloudLabel(id) {
    return CLOUD_LABELS[id][LIZZ.language === 'en' ? 1 : 0];
  }
  function conjunctionRow(event) {
    const first = event.first;
    const second = event.second;
    const visibility = event.visibility;
    const highest = visibility?.bestHighestPoint;
    const highestBody = highest ? [first, second].find(body => body.id === highest.bodyId) : null;
    const involvesSun = first.id === 'sun' || second.id === 'sun';
    return `<article class="event-row"><time datetime="${escapeHTML(event.time)}">${escapeHTML(formatMoment(event.localTime))}<small>${escapeHTML(`${formatNumber(event.daysUntil, 1)} ${choose('天后', 'days')}`)}</small></time><div><strong>${escapeHTML(bodyName(first))} × ${escapeHTML(bodyName(second))}</strong><p>${choose('角距离', 'Angular separation')} ${formatNumber(event.angularSeparationDegrees, 2)}° · ${choose('黄纬度间距', 'Ecliptic latitude separation')} ${formatNumber(event.latitudeSeparationDegrees, 2)}° · ${choose('第二星体相对第一星体', 'Second relative to first')}：${event.direction === 'east' ? choose('黄经增加', 'increasing longitude') : choose('黄经减少', 'decreasing longitude')}</p>${visibility ? `<p><span class="visibility-pill ${scoreClass(visibility.status === 'potentially-visible' ? 70 : 20, visibility.status)}">${escapeHTML(LIZZ.language === 'en' ? visibility.labelEn : visibility.label)}</span></p><p>${choose('合相时刻高度', 'Altitude at conjunction')}：${escapeHTML(bodyName(first))} ${formatNumber(visibility.atConjunction.first.altitude, 1)}° / ${escapeHTML(bodyName(second))} ${formatNumber(visibility.atConjunction.second.altitude, 1)}°。${highest && highestBody ? `${choose('各自最近最高点中较高者', 'Higher of the separate nearest culminations')}：${escapeHTML(bodyName(highestBody))} ${formatNumber(highest.altitude, 1)}°（${escapeHTML(formatMoment(highest.localTime))}）。` : ''}</p>` : ''}${involvesSun ? `<p class="solar-event-note"><strong>${choose('太阳安全', 'Solar safety')}</strong> ${choose('这是几何合相，不是观测许可。绝不能裸眼或通过未滤光光学设备看太阳；太阳观察须使用安装在前端、完好且经过认证的太阳滤光。', 'This is a geometric conjunction, not permission to observe. Never look at the Sun unaided or through unfiltered optics; solar observing requires an undamaged, certified filter mounted at the front.')}</p>` : ''}</div></article>`;
  }
  function planetRows(result) {
    return result.planets.map(planet => `<tr><th scope="row">${escapeHTML(LIZZ.language === 'en' ? planet.nameEn : planet.name)}</th><td>${formatNumber(planet.altitude, 1)}° / ${formatNumber(planet.azimuth, 1)}°</td><td>${formatNumber(planet.magnitude, 2)}</td><td>${formatNumber(planet.elongation, 1)}°</td><td>${escapeHTML(LIZZ.language === 'en' ? planet.bestPeriodEn : planet.bestPeriod)}</td><td>${escapeHTML(LIZZ.language === 'en' ? planet.visibility.labelEn : planet.visibility.label)}</td></tr>`).join('');
  }
  function meteorRows(result, days) {
    const upcoming = result.upcoming.filter(shower => shower.daysUntil <= days);
    if (!upcoming.length) return `<tr><td colspan="5">${choose(`未来 ${days} 天内没有内置表中的流星雨极大。`, `No meteor-shower maximum from the built-in table falls within the next ${days} days.`)}</td></tr>`;
    return upcoming.map(shower => `<tr><th scope="row">${escapeHTML(LIZZ.language === 'en' ? shower.nameEn : shower.name)}<small>${escapeHTML(shower.code)}</small></th><td>${escapeHTML(formatMoment(shower.peak, true))}<small>UTC</small></td><td>${formatNumber(shower.daysUntil, 1)} ${choose('天', 'days')}</td><td>${shower.zhr}</td><td>${escapeHTML(shower.activityWindow.start)} – ${escapeHTML(shower.activityWindow.end)}${shower.activityWindow.crossesYear ? choose('（跨年）', ' (cross-year)') : ''}</td></tr>`).join('');
  }
  function targetName(target) {
    return LIZZ.language === 'en' ? target.nameEn || target.name : target.name || target.nameEn;
  }
  function twilightTimeline(sun) {
    if (!sun.timeline?.length) return `<div class="empty-state">${choose('当地这一天缺少可排序的日界交点；不补造时刻。', 'No orderable solar-boundary crossings exist for this local day; no times have been invented.')}</div>`;
    return `<ol class="twilight-timeline">${sun.timeline.map(event => `<li><time datetime="${escapeHTML(event.time)}">${escapeHTML(formatMoment(event.localTime))}<small>${event.targetAltitude === null ? choose('上边缘 0°', 'Upper limb 0°') : `${event.targetAltitude}°`}</small></time><div><strong>${escapeHTML(LIZZ.language === 'en' ? event.labelEn : event.label)}</strong><p>${escapeHTML(LIZZ.language === 'en' ? event.activityEn : event.activity)}</p></div></li>`).join('')}</ol>`;
  }
  function tonightTargetCards(title, items) {
    const content = items.length ? items.map(target => {
      const link = target.type === 'star' ? `data-open-star="${escapeHTML(target.id)}"`
        : target.type === 'deep-sky' ? `data-open-deepsky="${escapeHTML(target.id)}"`
        : target.type === 'planet' ? `data-open-planet="${escapeHTML(target.id)}"` : `data-open-moon`;
      const name = link
        ? `<button class="text-button" type="button" ${link}>${escapeHTML(targetName(target))} ↗</button>`
        : escapeHTML(targetName(target));
      const detail = target.type === 'planet'
        ? escapeHTML(LIZZ.language === 'en' ? target.visibility.labelEn : target.visibility.label)
        : `${choose('月光干扰扣分', 'Moonlight penalty')} ${formatNumber(target.moonInterference, 1)}`;
      return `<article class="tonight-target"><div><strong>${name}</strong><span>${formatNumber(target.score, 1)} / 100</span></div><p>${choose('最佳采样', 'Best sample')} ${escapeHTML(formatMoment(target.bestLocalTime))}<br>${choose('高度', 'Altitude')} ${formatNumber(target.bestAltitude, 1)}° · ${choose('方位', 'Azimuth')} ${formatNumber(target.bestAzimuth, 1)}°</p><small>${detail}</small><button class="text-button target-save" type="button" data-save-target data-target-id="${escapeHTML(target.id)}" data-target-name="${escapeHTML(targetName(target))}" data-target-type="${escapeHTML(target.type)}" data-target-date="${escapeHTML(target.bestLocalTime || '')}">${choose('保存到目标计划', 'Save to target plan')}</button></article>`;
    }).join('') : `<div class="empty-state">${choose('当前门槛或暗夜窗口内没有合适目标。', 'No target meets the current altitude threshold or dark window.')}</div>`;
    return `<section class="almanac-card"><h4>${escapeHTML(title)}</h4><div class="tonight-targets">${content}</div></section>`;
  }
  function methodDetails() {
    return `<details class="method-details"><summary>${choose('计算方法、来源与限制', 'Methods, sources and limitations')}</summary><div>${list([
      choose(`本地 astronomy-engine ${E.engine.version}（MIT）计算；不发起网络请求，不读取浏览器定位。`, `Calculated locally with astronomy-engine ${E.engine.version} (MIT); no network requests or browser geolocation.`),
      choose('日出、日落与月升月落使用上边缘和标准大气折射；太阳中心 −4°、−6°、−12°、−18° 交点划分黄金、蓝调、民用、航海与天文晨暮光。极区缺失时段保持不可用。', 'Rise and set use the upper limb and standard refraction. Solar-centre crossings at −4°, −6°, −12° and −18° delimit golden hour, blue hour, civil, nautical and astronomical twilight. Missing polar periods remain unavailable.'),
      choose('云况分只使用你手工输入的云量、云层和能见度，是保守规则评分，不是概率、天气预报或云底高度测量。', 'Cloud scores use only your manual cloud cover, layer and visibility. They are conservative rules, not probabilities, forecasts or cloud-base measurements.'),
      choose('今晚目标组在民用暗夜窗口内每 30 分钟采样，按高度、亮度与月光启发式排序；分数不是可见概率，最佳时刻也不是精确升落预报。', 'Tonight’s target groups sample the civil-dark window every 30 minutes and rank by altitude, brightness and moonlight heuristics. Scores are not visibility probabilities and best samples are not precise rise/set forecasts.'),
      choose('合相是地心视黄经相等：每 6 小时采样，过零区间二分至约 1 分钟。它不是三维接触、掩食或精确天象预报；角距离另由三维方向向量计算。', 'Conjunctions match geocentric apparent ecliptic longitudes using 6-hour sampling and bisection to about 1 minute. They are not 3D contacts, occultations or precision forecasts; angular separation comes from 3D direction vectors.'),
      choose('合相可见性只比较地平高度、太阳高度与各自独立最高点；最高点并不同时，也不保证天气、天空或目标可见。', 'Conjunction visibility considers altitude, solar altitude and separate culminations only. Culminations are not simultaneous and do not guarantee weather, sky or target visibility.'),
      choose('流星雨极大来自内置 IMO 2026 Table 5 的太阳黄经，ZHR 是理想条件参考值。活动窗口为名义日期；跨年结果沿用同一黄经表推算，不是新年度更新预报。', 'Meteor maxima use solar longitudes from the built-in IMO 2026 Table 5. ZHR is an ideal-condition reference and activity windows are nominal. Cross-year results reuse those longitudes and are not an updated annual forecast.'),
      choose('未建模地形、建筑、云的光学厚度、光害、视力与设备；不可用于导航、望远镜自动指向或安全关键决策。', 'Terrain, buildings, cloud optical depth, skyglow, eyesight and equipment are not modelled. Do not use these results for navigation, automated telescope pointing or safety-critical decisions.')
    ])}</div></details>`;
  }

  function renderSkyEvents() {
    const container = $('#sky-event-grid');
    if (!container) return;
    const events = Array.isArray(DATA.skyEvents2026) ? [...DATA.skyEvents2026] : [];
    if (!events.length) {
      container.innerHTML = `<div class="empty-state">${choose('2026 天象日历尚未载入。', 'The 2026 sky calendar has not loaded.')}</div>`;
      return;
    }
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const status = event => {
      const date = new Date(`${event.date}T00:00:00`);
      if (Number.isNaN(date.getTime())) return { label: '', className: '' };
      const days = Math.round((date - today) / 86400000);
      if (days < 0) return { label: choose('已过去', 'Past'), className: 'is-past' };
      if (days === 0) return { label: choose('今天', 'Today'), className: 'is-today' };
      return { label: choose('即将', 'Upcoming'), className: 'is-upcoming' };
    };
    container.innerHTML = events.sort((a, b) => Date.parse(a.date) - Date.parse(b.date)).map(event => {
      const state = status(event);
      const kind = event.kind === 'eclipse' ? choose('月食', 'Lunar eclipse') : choose('流星雨', 'Meteor shower');
      return `<article class="sky-event-card ${escapeHTML(event.kind || '')} ${state.className}">
        <div class="sky-event-head"><time datetime="${escapeHTML(event.date)}">${escapeHTML(pick(event, 'dateLabel'))}</time><span class="sky-event-status">${escapeHTML(state.label)}</span></div>
        <div class="sky-event-tags"><span>${escapeHTML(kind)}</span><span>${escapeHTML(pick(event, 'window'))}</span></div>
        <h4>${escapeHTML(pick(event, 'title'))}</h4>
        <dl class="sky-event-facts">
          <div><dt>${choose('观测条件', 'Conditions')}</dt><dd>${escapeHTML(pick(event, 'moon'))}</dd></div>
          <div><dt>${choose('拍摄提示', 'Photo tip')}</dt><dd>${escapeHTML(pick(event, 'tip'))}</dd></div>
        </dl>
        <p class="fine-print">${escapeHTML(pick(event, 'detail'))}</p>
        <p class="fine-print">${choose('来源', 'Source')}：${escapeHTML(pick(event, 'source'))}</p>
      </article>`;
    }).join('');
  }

  function render() {
    renderSkyEvents();
    const container = $('#almanac-results');
    if (!current) {
      container.innerHTML = `<div class="empty-state">${choose('点击“计算本地天历”后，才会运行星历。这里不会自动定位，也不会用日期猜测天气。', 'The ephemeris runs only after you choose “Calculate local almanac”. Location is not read automatically and weather is never inferred from the date.')}</div>`;
      return;
    }
    const { input, sun, moon, planetData, meteor, conjunctions, tonight } = current;
    const overall = sun.overall;
    const phase = moon.phase;
    const moonPosition = moon.position;
    const active = meteor.activeEstimate || [];
    const hasSunConjunction = conjunctions.conjunctions.some(event => event.first.id === 'sun' || event.second.id === 'sun');
    const tonightCards = [
      ...(tonight.query.targetTypes.includes('stars') ? [tonightTargetCards(choose('亮星', 'Bright stars'), tonight.brightStars)] : []),
      ...(tonight.query.targetTypes.includes('deep-sky') ? [tonightTargetCards(choose('深空', 'Deep sky'), tonight.deepSky)] : []),
      ...(tonight.query.targetTypes.includes('planets') ? [tonightTargetCards(choose('行星', 'Planets'), tonight.planets)] : []),
      ...(tonight.query.targetTypes.includes('moon') ? [tonightTargetCards(choose('月球', 'Moon'), tonight.moonTargets)] : [])
    ].join('');
    container.innerHTML = `<p class="fine-print almanac-approximation">${choose('本地近似计算，非精密星历/导航用途。所有时刻按设备本地时区显示，天气与云况不由日期推导。', 'Local approximate calculation, not a precision ephemeris or for navigation. Times use the device time zone; weather and cloud conditions are not inferred from dates.')}</p><div class="decision-strip ${scoreClass(overall.score, overall.status)}"><div><span>${choose('手工云况规则评分 · 非概率', 'Manual cloud-rule score · not a probability')}</span><strong>${escapeHTML(LIZZ.language === 'en' ? overall.labelEn : overall.label)}</strong></div><p>${escapeHTML(formatMoment(input.date))} · ${formatNumber(input.latitude, 4)}°, ${formatNumber(input.longitude, 4)}°<br>${choose('结果时刻按设备本地时区显示；上方固定时区只确定计算瞬间。', 'Result times use the device time zone; a fixed offset above only selects the calculation instant.')}</p><b>${overall.score} / 100</b></div>
      <div class="almanac-metrics">${metric(choose('日出', 'Sunrise'), formatMoment(sun.sunrise?.localTime), sun.sunrise ? `${choose('方位', 'Azimuth')} ${formatNumber(sun.sunrise.azimuth, 1)}°` : choose('当地无事件', 'No event here'))}${metric(choose('日落', 'Sunset'), formatMoment(sun.sunset?.localTime), sun.sunset ? `${choose('方位', 'Azimuth')} ${formatNumber(sun.sunset.azimuth, 1)}°` : choose('当地无事件', 'No event here'))}${metric(choose('月出', 'Moonrise'), formatMoment(moon.rise?.localTime), moon.rise ? `${choose('方位', 'Azimuth')} ${formatNumber(moon.rise.azimuth, 1)}°` : choose('当地无事件', 'No event here'))}${metric(choose('月落', 'Moonset'), formatMoment(moon.set?.localTime), moon.set ? `${choose('方位', 'Azimuth')} ${formatNumber(moon.set.azimuth, 1)}°` : choose('当地无事件', 'No event here'))}</div>
      <section class="almanac-card twilight-card"><h4>${choose('完整光象时间线', 'Complete light-phenomenon timeline')}</h4><p>${choose('天文、航海、民用晨暮光与日出日落按当地时间排序；黄金时刻和蓝调分别对应 0° 至 −4°、−6° 至 −4°。活动建议只作准备参考。', 'Astronomical, nautical and civil twilight plus sunrise and sunset are ordered by local time. Golden hour is 0° to −4° and blue hour −6° to −4°; activity notes are preparation guidance only.')}</p>${twilightTimeline(sun)}</section>
      <section class="tonight-recommendations" aria-labelledby="tonight-recommendation-title"><div class="personal-card-heading"><h4 id="tonight-recommendation-title">${choose('今晚目标组', 'Tonight’s target groups')}</h4><span>${choose('30 分钟采样 · 启发式排序', '30-minute samples · heuristic ranking')}</span></div><p>${choose('民用暗夜窗口', 'Civil-dark window')} ${escapeHTML(timeRange(tonight.observingWindow.start.localTime, tonight.observingWindow.end.localTime))}。${tonight.observingWindow.hasDarkSamples ? '' : escapeHTML(choose('当前没有满足太阳高度门槛的暗夜采样，目标列表保持为空。', 'No samples meet the solar-altitude darkness threshold, so target lists remain empty.'))}</p><div class="tonight-target-groups">${tonightCards}</div></section>
      <div class="almanac-grid"><section class="almanac-card"><h4>${choose('日落、黄金时刻与蓝调', 'Sunset, golden hour and blue hour')}</h4><p>${escapeHTML(choose(`手工云况：云量 ${input.cloudCover}% · 云层 ${cloudLabel(input.cloudLayer)} · 能见度 ${input.visibilityKm} km。`, `Manual conditions: cloud cover ${input.cloudCover}% · layer ${cloudLabel(input.cloudLayer)} · visibility ${input.visibilityKm} km.`))}</p>${cloudWindow('golden-hour-window', choose('黄金时刻', 'Golden hour'), sun.goldenHour.evening)}${cloudWindow('blue-hour-window', choose('蓝调时刻', 'Blue hour'), sun.blueHour.evening)}<p class="fine-print">${choose('民用暮光结束', 'Civil dusk ends')}：${escapeHTML(formatMoment(sun.civilTwilight.dusk?.end?.localTime))}。${choose('评分取可用晚间时段的较高分；满覆盖通常没有可用窗口。', 'The overall score uses the higher available evening period; overcast usually leaves no useful window.')}</p></section>
      <section class="almanac-card"><h4>${choose('月相与月球位置', 'Moon phase and position')}</h4><div class="almanac-metrics">${metric(choose('月相', 'Phase'), LIZZ.language === 'en' ? phase.nameEn : phase.name, phase.waxing ? choose('渐盈', 'Waxing') : choose('渐亏', 'Waning'))}${metric(choose('受光比例', 'Illuminated'), `${formatNumber(phase.illuminatedPercent, 1)}%`, `${choose('近似月龄', 'Approximate age')} ${formatNumber(phase.ageDays, 1)} ${choose('天', 'days')}`)}${metric(choose('月球高度', 'Moon altitude'), `${formatNumber(moonPosition.altitude, 1)}°`, moonPosition.aboveHorizon ? choose('地平线以上', 'Above horizon') : choose('地平线以下', 'Below horizon'))}${metric(choose('月球方位', 'Moon azimuth'), `${formatNumber(moonPosition.azimuth, 1)}°`, `${choose('视星等', 'Apparent magnitude')} ${formatNumber(phase.magnitude, 2)}`)}</div><p>${choose('月相是地心几何结果，月龄按平均朔望月近似；月升月落和位置取决于地点与设备本地日历日。', 'The phase is geocentric and age uses a mean synodic month. Moonrise, moonset and position depend on location and the device-local calendar day.')}</p></section></div>
      <section class="almanac-card"><h4>${choose('行星位置快照', 'Planet position snapshot')}</h4><p>${choose('计算水星、金星、火星、木星、土星、天王星和海王星；“较有利”只代表高度、太阳高度与离日角规则，不保证可见或成像效果。', 'Mercury, Venus, Mars, Jupiter, Saturn, Uranus and Neptune are calculated. “Favorable” describes altitude, solar altitude and elongation rules, not guaranteed visibility or imaging.')}</p><div class="table-scroll" tabindex="0" role="region" aria-label="${choose('本地天历数据表', 'Local almanac data table')}"><table class="almanac-table"><caption class="sr-only">${choose('行星高度方位与几何可见性', 'Planet altitude, azimuth and geometric visibility')}</caption><thead><tr><th>${choose('天体', 'Body')}</th><th>${choose('高度 / 方位', 'Altitude / azimuth')}</th><th>${choose('星等', 'Magnitude')}</th><th>${choose('离日角', 'Elongation')}</th><th>${choose('常用时段', 'Usual period')}</th><th>${choose('几何概算', 'Geometry estimate')}</th></tr></thead><tbody>${planetRows(planetData)}</tbody></table></div></section>
      <section class="almanac-card"><h4>${choose(`未来 ${input.days} 天地心合相`, `Geocentric conjunctions in the next ${input.days} days`)}</h4><p>${choose(`显示前 ${conjunctions.conjunctions.length} 个事件。合相不等于同方向、同高度或肉眼接近；请同时看角距离与当地几何。`, `Showing the first ${conjunctions.conjunctions.length} events. Conjunction does not mean the bodies share a direction, altitude or apparent closeness; check angular separation and local geometry.`)}</p>${hasSunConjunction ? `<p class="solar-event-note"><strong>${choose('太阳安全警示', 'Solar safety warning')}</strong> ${choose('列表含涉及太阳的几何合相。绝不能裸眼或通过未滤光光学设备看太阳；任何太阳观察都须使用前端认证且完好的太阳滤光。', 'The list includes geometric conjunctions involving the Sun. Never look at the Sun unaided or through unfiltered optics; any solar observation requires a certified, undamaged front-mounted solar filter.')}</p>` : ''}<div class="event-list">${conjunctions.conjunctions.length ? conjunctions.conjunctions.map(conjunctionRow).join('') : `<div class="empty-state">${choose('该范围内没有检测到黄经过零合相。', 'No longitude-crossing conjunction was detected in this range.')}</div>`}</div></section>
      <section class="almanac-card"><h4>${choose('流星雨活动与极大', 'Meteor activity and maxima')}</h4><p>${choose('极大时刻以 UTC 列出；ZHR 假设辐射点在天顶、无云且极限星等约 6.5 的理想条件，不是实际每小时可见数量。', 'Maxima are listed in UTC. ZHR assumes the radiant at the zenith, clear skies and a limiting magnitude near 6.5; it is not an actual hourly count.')}</p><div class="table-scroll" tabindex="0" role="region" aria-label="${choose('本地天历数据表', 'Local almanac data table')}"><table class="almanac-table"><caption class="sr-only">${choose('内置表中的流星雨极大', 'Meteor maxima from the built-in table')}</caption><thead><tr><th>${choose('流星雨', 'Shower')}</th><th>${choose('极大（UTC）', 'Maximum (UTC)')}</th><th>${choose('距今', 'Time away')}</th><th>ZHR</th><th>${choose('名义活动窗口', 'Nominal activity window')}</th></tr></thead><tbody>${meteorRows(meteor, input.days)}</tbody></table></div><p class="fine-print">${active.length ? `${choose('当前名义活动窗口', 'Current nominal activity window')}：${escapeHTML(active.map(shower => LIZZ.language === 'en' ? shower.nameEn : shower.name).join('、'))}。` : ''}${choose('来源为内置 IMO 2026 Table 5；实际极大可能年际变化，未计算当地辐射点高度、月光或天气。', 'Source: built-in IMO 2026 Table 5. Actual maxima can vary by year; local radiant altitude, moonlight and weather are not calculated.')}</p></section>
      ${methodDetails()}`;
  }

  function readInput() {
    const settings = window.LIZZ_SKY.getInput();
    return {
      ...settings,
      days: number('almanac-days'),
      cloudCover: number('almanac-cloud-cover'),
      cloudLayer: $('#almanac-cloud-layer').value,
      visibilityKm: number('almanac-visibility')
    };
  }
  function validate(input) {
    return input.date instanceof Date && !Number.isNaN(input.date.getTime())
      && Number.isFinite(input.latitude) && input.latitude >= -90 && input.latitude <= 90
      && Number.isFinite(input.longitude) && input.longitude >= -180 && input.longitude <= 180
      && SEARCH_DAYS.has(input.days)
      && Number.isFinite(input.cloudCover) && input.cloudCover >= 0 && input.cloudCover <= 100
      && CLOUD_LAYERS.has(input.cloudLayer)
      && Number.isFinite(input.visibilityKm) && input.visibilityKm >= .1 && input.visibilityKm <= 1000;
  }
  async function calculate() {
    const requestRevision = ++inputRevision;
    const skyRevision = window.LIZZ_SKY.getRevision();
    const input = readInput();
    const form = $('#almanac-form');
    if (!validate(input)) {
      $('#almanac-status').textContent = choose('请检查上方时间、经纬度，以及云量、云层和能见度输入。', 'Check the time and coordinates above, plus cloud cover, cloud layer and visibility.');
      form.reportValidity();
      return;
    }
    const button = $('button[type="submit"]', form);
    const container = $('#almanac-results');
    button.disabled = true;
    container.setAttribute('aria-busy', 'true');
    $('#almanac-status').textContent = choose('正在本机计算；较重的事件搜索只在点击后运行。', 'Calculating locally; the heavier event search runs only after you request it.');
    await new Promise(resolve => setTimeout(resolve, 20));
    if (requestRevision !== inputRevision || skyRevision !== window.LIZZ_SKY.getRevision()) {
      $('#almanac-status').textContent = choose('输入已变化，已取消本次结果显示；请按新条件重新计算。', 'Inputs changed, so this result was discarded. Recalculate with the new conditions.');
      return;
    }
    try {
      const location = { latitude: input.latitude, longitude: input.longitude };
      const conditions = { cloudCover: input.cloudCover, cloudLayer: input.cloudLayer, visibilityKm: input.visibilityKm };
      const result = {
        input,
        sun: E.sunsetConditions(input.latitude, input.longitude, input.date, conditions),
        moon: E.moonEvents(input.latitude, input.longitude, input.date),
        planetData: E.planets(input.latitude, input.longitude, input.date),
        tonight: E.tonightTargets(DATA, {
          latitude: input.latitude, longitude: input.longitude,
          minimumAltitude: input.minimumAltitude, targetTypes: input.targetTypes,
          maxMagnitude: input.maxMagnitude, targetLimit: 5, maxSunAltitude: -6
        }, input.date),
        meteor: E.meteorShowers(input.date),
        conjunctions: E.conjunctions(input.date, { days: input.days, limit: 20, ...location })
      };
      if (requestRevision !== inputRevision || skyRevision !== window.LIZZ_SKY.getRevision()) {
        $('#almanac-status').textContent = choose('输入已变化，已取消本次结果显示；请按新条件重新计算。', 'Inputs changed, so this result was discarded. Recalculate with the new conditions.');
        return;
      }
      current = result;
      render();
      document.dispatchEvent(new CustomEvent('lizz:almanac'));
      $('#almanac-status').textContent = choose(`已完成未来 ${input.days} 天的本地几何与手工云况概算；这不是天气预报。`, `Calculated ${input.days} days of local geometry and manual cloud conditions. This is not a weather forecast.`);
    } catch (error) {
      if (requestRevision !== inputRevision || skyRevision !== window.LIZZ_SKY.getRevision()) {
        $('#almanac-status').textContent = choose('输入已变化，本次计算未显示；请按新条件重新计算。', 'Inputs changed and this calculation was not displayed. Recalculate with the new conditions.');
        return;
      }
      current = null;
      render();
      $('#almanac-status').textContent = choose(`计算失败，未显示不完整结果：${error.message}`, `Calculation failed; no partial result is shown: ${error.message}`);
    } finally {
      container.setAttribute('aria-busy', 'false');
      button.disabled = false;
    }
  }
  function markStale() {
    inputRevision += 1;
    current = null;
    render();
    document.dispatchEvent(new CustomEvent('lizz:almanac-stale'));
    $('#almanac-status').textContent = choose('输入已变化，旧结果已清除；请重新生成本地天历。', 'Inputs changed and the previous result was cleared. Recalculate the local almanac.');
  }
  function init() {
    renderSkyEvents();
    $('#almanac-form').addEventListener('submit', event => { event.preventDefault(); calculate(); });
    $('#almanac-form').addEventListener('input', markStale);
    $('#almanac-form').addEventListener('change', markStale);
    $('#sky-form').addEventListener('input', markStale);
    $('#sky-form').addEventListener('change', markStale);
    document.addEventListener('lizz:sky-input', markStale);
    render();
  }
  return { init, refresh: render, getResult: () => current };
})();
