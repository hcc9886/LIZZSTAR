/* 自由星图：本地目录查询、Canvas 星图与双纬度 SVG 对照。 */
window.LIZZ_SKY = (() => {
  'use strict';
  const E = window.LIZZSTAR_EPHEMERIS;
  let DATA;
  let openStar;
  let hits = [];
  let keyboardHits = [];
  let latestVisible = [];
  let latestAll = [];
  let latestInput = null;
  let keyboardCursor = -1;
  let revision = 0;
  let touchGuard = null;
  let live = false;
  let liveTimer = null;
  let liveLast = null;
  const cities = {
    beijing: [39.9042, 116.4074, '北京', 'Beijing'], shanghai: [31.2304, 121.4737, '上海', 'Shanghai'],
    guangzhou: [23.1291, 113.2644, '广州', 'Guangzhou'], chengdu: [30.5728, 104.0668, '成都', 'Chengdu'],
    lhasa: [29.652, 91.1721, '拉萨', 'Lhasa'], urumqi: [43.8256, 87.6168, '乌鲁木齐', 'Urumqi'],
    singapore: [1.3521, 103.8198, '新加坡', 'Singapore'], sydney: [-33.8688, 151.2093, '悉尼', 'Sydney'],
    london: [51.5072, -0.1276, '伦敦', 'London'], newyork: [40.7128, -74.006, '纽约', 'New York']
  };
  const $ = id => document.getElementById(id);
  const localInputValue = date => {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  };
  const choose = (a, b) => LIZZ.choose(a, b);
  const escapeHTML = value => LIZZ.escapeHTML(value);

  function selectedDate() {
    const value = $('sky-time').value;
    const zone = $('sky-timezone').value;
    if (!value) return null;
    const date = zone === 'local' ? new Date(value) : new Date(`${value}${value.length === 16 ? ':00' : ''}${zone}`);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function settings() {
    const comparison = $('sky-compare-lat')?.value;
    return {
      latitude: Number($('sky-latitude').value), longitude: Number($('sky-longitude').value),
      minimumAltitude: Number($('sky-min-alt').value), date: selectedDate(),
      targetTypes: $('sky-target-types')?.value || 'all',
      maxMagnitude: $('sky-max-mag')?.value === undefined || $('sky-max-mag').value === '' ? 12 : Number($('sky-max-mag').value),
      comparisonLatitude: comparison === undefined || comparison === '' ? null : Number(comparison)
    };
  }

  function validate(input) {
    const valid = input.date && !Number.isNaN(input.date.getTime())
      && Number.isFinite(input.latitude) && input.latitude >= -90 && input.latitude <= 90
      && Number.isFinite(input.longitude) && input.longitude >= -180 && input.longitude <= 180
      && Number.isFinite(input.minimumAltitude) && input.minimumAltitude >= -90 && input.minimumAltitude <= 90
      && Number.isFinite(input.maxMagnitude) && input.maxMagnitude >= -30 && input.maxMagnitude <= 30
      && (input.comparisonLatitude === null || (Number.isFinite(input.comparisonLatitude) && input.comparisonLatitude >= -90 && input.comparisonLatitude <= 90));
    if (!valid) LIZZ.toast(choose('请输入有效时间、经纬度、高度、星等与可选对照纬度。', 'Enter a valid time, coordinates, altitude, magnitude and optional comparison latitude.'));
    return Boolean(valid);
  }

  function targetName(target) { return LIZZ.pick(target, 'name'); }
  function targetTypeLabel(type) {
    return { star: choose('恒星', 'Star'), 'deep-sky': choose('深空', 'Deep sky'), planet: choose('行星', 'Planet'), moon: choose('月球', 'Moon') }[type] || type;
  }
  function targetDetail(target) {
    if (target.type === 'star') return target.latin || target.constellation || target.constellationEn || '';
    if (target.type === 'deep-sky') return LIZZ.pick(target, 'objectType') || LIZZ.pick(target, 'equipment');
    if (target.type === 'planet') return LIZZ.language === 'en' ? target.visibility?.labelEn : target.visibility?.label;
    return `${choose('受光', 'Illuminated')} ${Number(target.illuminatedPercent || 0).toFixed(1)}%`;
  }

  function openTarget(target) {
    if (!target) return;
    if (target.type === 'star') openStar(target.id);
    else document.dispatchEvent(new CustomEvent('lizz:open-reference', { detail: { type: target.type, id: target.id } }));
  }

  function render(quiet = false) {
    if (!DATA?.stars?.length) return;
    const input = settings();
    if (!validate(input)) return;
    const result = E.queryTargets(DATA, input, input.date);
    latestInput = input;
    latestAll = result.targets;
    latestVisible = result.targets;
    draw(latestAll, input);
    renderList();
    renderComparison(input);
    keyboardCursor = -1;
    const city = cities[$('sky-city').value];
    const place = city ? LIZZ.choose(city[2], city[3]) : choose('手动地点', 'Custom location');
    const time = new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(input.date);
    $('sky-map-caption').textContent = `${place} · ${time}${live ? ` · ${choose('实时', 'Live')}` : ''}`;
    if (!quiet) {
      const liveSuffix = live ? ` ${choose(`实时更新中（${liveLast}），每分钟刷新。`, `Live update on (${liveLast}), refreshed every minute.`)}` : '';
      $('sky-status').textContent = choose(
        `已按 ${place}（${input.latitude.toFixed(4)}°, ${input.longitude.toFixed(4)}°）筛选 ${result.counts.total} 个目录目标；所有运算均在本机完成。`,
        `Filtered ${result.counts.total} catalogue targets for ${place} (${input.latitude.toFixed(4)}°, ${input.longitude.toFixed(4)}°). All processing stays on this device.`
      ) + liveSuffix;
    }
    updateLiveControls();
  }

  function draw(all, input) {
    const canvas = $('tonight-map');
    const fitted = window.LIZZ_CANVAS?.fitCanvas(canvas, canvas?.clientWidth || 900);
    if (!fitted) return;
    const { context: ctx, width: w, height: h } = fitted;
    const centerX = w / 2;
    const centerY = h / 2;
    const radius = Math.min(w, h) * .4;
    const background = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 1.2);
    background.addColorStop(0, '#182039'); background.addColorStop(.72, '#101426'); background.addColorStop(1, '#080814');
    ctx.fillStyle = background; ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.strokeStyle = 'rgba(185,173,232,.2)'; ctx.lineWidth = 1;
    [1, 2 / 3, 1 / 3].forEach(factor => { ctx.beginPath(); ctx.arc(centerX, centerY, radius * factor, 0, Math.PI * 2); ctx.stroke(); });
    ctx.setLineDash([3, 8]);
    for (let angle = 0; angle < 360; angle += 30) {
      const a = angle * Math.PI / 180;
      ctx.beginPath(); ctx.moveTo(centerX, centerY); ctx.lineTo(centerX - radius * Math.sin(a), centerY - radius * Math.cos(a)); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(237,197,156,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2); ctx.stroke();
    const fontSize = w < 440 ? 10 : 12;
    ctx.font = `${fontSize + 5}px -apple-system, BlinkMacSystemFont, sans-serif`; ctx.fillStyle = '#edc59c'; ctx.textAlign = 'center';
    const labels = LIZZ.language === 'en' ? ['N', 'W', 'S', 'E'] : ['北', '西', '南', '东'];
    const points = [[centerX, centerY - radius - 14], [centerX - radius - 15, centerY + 4], [centerX, centerY + radius + 22], [centerX + radius + 15, centerY + 4]];
    const occupied = labels.map((label, index) => ({ x: points[index][0] - 10, y: points[index][1] - fontSize - 5, w: 20, h: fontSize + 8 }));
    labels.forEach((label, index) => ctx.fillText(label, points[index][0], points[index][1]));
    ctx.font = `${fontSize - 1}px sans-serif`; ctx.fillStyle = 'rgba(180,171,194,.7)';
    ctx.fillText('30°', centerX + 18, centerY - radius / 3 + 4); ctx.fillText('60°', centerX + 18, centerY - radius * 2 / 3 + 4);
    const overlaps = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    hits = [];
    all.forEach(item => {
      const p = LIZZ_ASTRO.projectHorizontal(item.altitude, item.azimuth, w, h);
      p.x = w - p.x;
      const magnitude = Number.isFinite(item.magnitude) ? item.magnitude : 12;
      const r = Math.max(2, Math.min(7, 6.2 - magnitude * .42));
      if (item.type === 'star' && magnitude < 1.5) {
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
        glow.addColorStop(0, 'rgba(255,231,198,.7)'); glow.addColorStop(1, 'rgba(255,231,198,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = item.type === 'deep-sky' ? '#7cd4c9' : item.type === 'planet' ? '#f1c77d' : item.type === 'moon' ? '#d7dbea' : '#fff0d7';
      ctx.beginPath();
      if (item.type === 'deep-sky') {
        ctx.moveTo(p.x, p.y - r - 1); ctx.lineTo(p.x + r + 1, p.y); ctx.lineTo(p.x, p.y + r + 1); ctx.lineTo(p.x - r - 1, p.y); ctx.closePath();
      } else ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      if (item.type === 'planet' || item.type === 'moon') {
        ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; ctx.stroke();
      }
      hits.push({ x: p.x, y: p.y, item });
    });
    keyboardHits = latestVisible.map(item => hits.find(hit => hit.item === item)).filter(Boolean);
    if (keyboardCursor >= keyboardHits.length) keyboardCursor = -1;
    ctx.font = `${fontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
    const candidates = [[9, -8, 'left'], [-9, -8, 'right'], [9, 15, 'left'], [-9, 15, 'right'], [0, -21, 'middle'], [0, 23, 'middle']];
    latestVisible.slice(0, w < 440 ? 8 : 12).forEach(item => {
      const hit = hits.find(point => point.item === item); if (!hit) return;
      const text = targetName(item); const textWidth = ctx.measureText(text).width; let chosen = null;
      for (const [dx, dy, anchor] of candidates) {
        const box = { x: anchor === 'left' ? hit.x + dx : anchor === 'right' ? hit.x + dx - textWidth : hit.x + dx - textWidth / 2, y: hit.y + dy - fontSize, w: textWidth + 3, h: fontSize + 4 };
        if (box.x < 4 || box.x + box.w > w - 4 || box.y < 4 || box.y + box.h > h - 4 || occupied.some(other => overlaps(box, other))) continue;
        chosen = { dx, dy, anchor, box }; break;
      }
      if (!chosen) return;
      occupied.push(chosen.box);
      const tx = hit.x + chosen.dx; const ty = hit.y + chosen.dy;
      ctx.strokeStyle = 'rgba(185,173,232,.45)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(hit.x, hit.y); ctx.lineTo(tx, ty - 3); ctx.stroke();
      ctx.fillStyle = 'rgba(232,225,239,.9)'; ctx.textAlign = chosen.anchor === 'middle' ? 'center' : chosen.anchor; ctx.fillText(text, tx, ty);
    });
    const selected = keyboardHits[keyboardCursor];
    if (selected) {
      ctx.beginPath(); ctx.arc(selected.x, selected.y, 11, 0, Math.PI * 2);
      ctx.strokeStyle = '#f4d9a6'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.textAlign = 'left';
    canvas.setAttribute('aria-label', selected
      ? choose(`已选择 ${targetName(selected.item)}，高度 ${selected.item.altitude.toFixed(1)} 度，方位 ${selected.item.azimuth.toFixed(0)} 度。第 ${keyboardCursor + 1} 个，共 ${keyboardHits.length} 个；按回车打开档案。`, `Selected ${targetName(selected.item)}, altitude ${selected.item.altitude.toFixed(1)} degrees, azimuth ${selected.item.azimuth.toFixed(0)} degrees. Item ${keyboardCursor + 1} of ${keyboardHits.length}; press Enter to open its profile.`)
      : choose(`当前有 ${keyboardHits.length} 个目录目标高于设定高度且亮于星等上限。按方向键逐个选择，按回车打开档案。`, `${keyboardHits.length} catalogue targets exceed the altitude and magnitude limits. Use arrow keys to choose and Enter to open a profile.`));
  }

  function moveKeyboardCursor(delta) {
    if (!keyboardHits.length) return;
    keyboardCursor = keyboardCursor < 0 ? (delta > 0 ? 0 : keyboardHits.length - 1)
      : (keyboardCursor + delta + keyboardHits.length) % keyboardHits.length;
    if (!latestInput) return;
    draw(latestAll, latestInput);
    const hit = keyboardHits[keyboardCursor];
    $('tonight-keyboard-status').textContent = choose(`已选择 ${targetName(hit.item)}`, `Selected ${targetName(hit.item)}`);
  }

  function renderList() {
    $('sky-visible-count').textContent = choose(`${latestVisible.length} 个`, `${latestVisible.length} targets`);
    $('visible-star-list').innerHTML = latestVisible.length ? latestVisible.map(item => {
      const magnitude = Number.isFinite(item.magnitude) ? `${item.magnitude.toFixed(1)} ${choose('等', 'mag')}` : choose('未列星等', 'Magnitude not listed');
      return `<button class="visible-star" type="button" data-target-type="${escapeHTML(item.type)}" data-target-id="${escapeHTML(item.id)}"><span><strong>${escapeHTML(targetName(item))}</strong><small>${escapeHTML(targetTypeLabel(item.type))} · ${escapeHTML(targetDetail(item) || '')}</small></span><span><b>${item.altitude.toFixed(1)}°</b><small>${LIZZ_ASTRO.directionName(item.azimuth, LIZZ.language)} · ${magnitude}</small></span></button>`;
    }).join('') : `<div class="empty-state">${choose('当前类型、高度与星等组合没有匹配目标。可放宽筛选或更换时刻。', 'No target matches the selected type, altitude and magnitude. Widen the filters or choose another time.')}</div>`;
  }

  function polarSvg(result, label) {
    const size = 260;
    const center = size / 2;
    const radius = size * .4;
    const targets = result.targets.slice(0, 28);
    const rings = [1 / 3, 2 / 3, 1].map(factor => `<circle cx="${center}" cy="${center}" r="${radius * factor}" fill="none" stroke="rgba(185,173,232,.18)"/>`).join('');
    const spokes = Array.from({ length: 12 }, (_, index) => {
      const angle = index * Math.PI / 6;
      return `<line x1="${center}" y1="${center}" x2="${center - radius * Math.sin(angle)}" y2="${center - radius * Math.cos(angle)}" stroke="rgba(185,173,232,.12)" stroke-dasharray="2 6"/>`;
    }).join('');
    const points = targets.map((item, index) => {
      const point = LIZZ_ASTRO.projectHorizontal(item.altitude, item.azimuth, size, size);
      const x = size - point.x;
      const y = point.y;
      const color = item.type === 'deep-sky' ? '#7cd4c9' : item.type === 'planet' ? '#f1c77d' : '#fff0d7';
      const marker = item.type === 'deep-sky'
        ? `<path d="M ${x} ${y - 4} L ${x + 4} ${y} L ${x} ${y + 4} L ${x - 4} ${y} Z" fill="${color}"/>`
        : `<circle cx="${x}" cy="${y}" r="${item.type === 'star' ? 2.6 : 3.8}" fill="${color}"/>`;
      return `<g><title>${escapeHTML(targetName(item))} · ${item.altitude.toFixed(1)}° · ${item.azimuth.toFixed(0)}°</title>${marker}${index < 5 ? `<text x="${x + 6}" y="${y - 5}" fill="rgba(232,225,239,.8)" font-size="9">${escapeHTML(targetName(item))}</text>` : ''}</g>`;
    }).join('');
    return `<figure class="latitude-map"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeHTML(label)}"><title>${escapeHTML(label)}</title><circle cx="${center}" cy="${center}" r="${radius}" fill="#101426" stroke="rgba(237,197,156,.5)"/>${rings}${spokes}<text x="${center}" y="15" text-anchor="middle" fill="#edc59c" font-size="11">${LIZZ.language === 'en' ? 'N' : '北'}</text><text x="${center}" y="${center + radius + 17}" text-anchor="middle" fill="#edc59c" font-size="11">${LIZZ.language === 'en' ? 'S' : '南'}</text><text x="12" y="${center + 4}" text-anchor="middle" fill="#edc59c" font-size="11">${LIZZ.language === 'en' ? 'E' : '东'}</text><text x="${size - 12}" y="${center + 4}" text-anchor="middle" fill="#edc59c" font-size="11">${LIZZ.language === 'en' ? 'W' : '西'}</text>${points}</svg><figcaption>${escapeHTML(label)}</figcaption></figure>`;
  }

  function renderComparison(input) {
    const container = $('sky-comparison');
    if (!container) return;
    if (input.comparisonLatitude === null) { container.innerHTML = ''; container.hidden = true; return; }
    try {
      const result = E.compareLatitudes(DATA, input, input.date);
      container.hidden = false;
      const rows = result.comparisons.slice(0, 30).map(row => `<tr><th scope="row">${escapeHTML(targetName(row.target))}<small>${escapeHTML(targetTypeLabel(row.target.type))}</small></th><td>${row.first ? `${row.first.altitude.toFixed(1)}° / ${row.first.azimuth.toFixed(0)}°` : '—'}</td><td>${row.second ? `${row.second.altitude.toFixed(1)}° / ${row.second.azimuth.toFixed(0)}°` : '—'}</td><td>${row.altitudeDifference === null ? '—' : `${row.altitudeDifference > 0 ? '+' : ''}${row.altitudeDifference.toFixed(1)}°`}</td><td>${row.visibilityChanged ? choose('筛选结果改变', 'Filter result changed') : choose('均通过', 'Both pass')}</td></tr>`).join('');
      container.innerHTML = `<div class="comparison-heading"><div><p class="mini-label">SAME INSTANT · TWO LATITUDES</p><h3 id="sky-comparison-title">${choose('同一瞬间，两片天空', 'One instant, two skies')}</h3></div><p>${choose('经度、目录与筛选条件完全相同；只比较纬度造成的几何差异。', 'Longitude, catalogue and filters are identical; only latitude geometry differs.')}</p></div><div class="latitude-maps">${polarSvg(result.first.result, `${input.latitude.toFixed(2)}° · ${choose('主地点', 'Primary')}`)}${polarSvg(result.second.result, `${input.comparisonLatitude.toFixed(2)}° · ${choose('对照地点', 'Comparison')}`)}</div><div class="table-scroll" tabindex="0" role="region" aria-label="${choose('双纬度对照表', 'Two-latitude comparison table')}"><table class="almanac-table"><caption class="sr-only">${choose('双纬度目标高度与方位差异', 'Target altitude and azimuth differences by latitude')}</caption><thead><tr><th>${choose('目标', 'Target')}</th><th>${choose('主地点 高度/方位', 'Primary altitude/azimuth')}</th><th>${choose('对照 高度/方位', 'Comparison altitude/azimuth')}</th><th>${choose('高度差', 'Altitude difference')}</th><th>${choose('结果', 'Outcome')}</th></tr></thead><tbody>${rows || `<tr><td colspan="5">${choose('当前筛选下没有可比较目标。', 'No targets match the current filters.')}</td></tr>`}</tbody></table></div><p class="fine-print">${choose('本地近似计算，非精密星历/导航用途。未计地形、天气、光害和观测者身高。', 'Local approximate calculation, not a precision ephemeris or for navigation. Terrain, weather, skyglow and observer height are excluded.')}</p>`;
    } catch (error) {
      container.hidden = false;
      container.innerHTML = `<div class="empty-state">${escapeHTML(choose(`对照计算未显示：${error.message}`, `Comparison was not shown: ${error.message}`))}</div>`;
    }
  }

  function markChanged(source = 'input') {
    revision += 1;
    document.dispatchEvent(new CustomEvent('lizz:sky-input', { detail: { revision, source } }));
  }

  function setNow() { $('sky-time').value = localInputValue(new Date()); $('sky-timezone').value = 'local'; markChanged('now'); render(); }

  function liveClock(date = new Date()) {
    return new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-GB' : 'zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date);
  }

  function updateLiveControls() {
    const button = $('sky-live');
    if (!button) return;
    button.setAttribute('aria-pressed', String(live));
    button.textContent = live ? choose('暂停实时', 'Pause live') : choose('实时更新', 'Live update');
  }

  function clearLiveCaption() {
    const caption = $('sky-map-caption');
    if (caption) caption.textContent = caption.textContent.replace(/ · (实时|Live)$/, '');
  }

  function stopLive() {
    if (!live) return;
    live = false;
    if (liveTimer) { clearInterval(liveTimer); liveTimer = null; }
    updateLiveControls();
    clearLiveCaption();
    $('sky-status').textContent = choose('实时更新已暂停；修改时间后请重新计算。', 'Live update paused; recalculate after editing the time.');
  }

  function tickLive() {
    if (!live || document.hidden) return;
    const now = new Date();
    $('sky-time').value = localInputValue(now);
    liveLast = liveClock(now);
    markChanged('live');
    render(true);
  }

  function setLive(next) {
    const on = Boolean(next);
    if (on === live) return;
    live = on;
    updateLiveControls();
    if (!on) {
      if (liveTimer) { clearInterval(liveTimer); liveTimer = null; }
      render();
      return;
    }
    const now = new Date();
    $('sky-time').value = localInputValue(now);
    $('sky-timezone').value = 'local';
    liveLast = liveClock(now);
    markChanged('live');
    render();
    liveTimer = setInterval(tickLive, 60000);
  }

  function initialize(data, onOpenStar) {
    DATA = data; openStar = onOpenStar;
    if (!$('sky-form')) return;
    const saved = LIZZ.readStore('lizzstar-sky-settings', null);
    if (saved) {
      $('sky-latitude').value = saved.latitude; $('sky-longitude').value = saved.longitude; $('sky-min-alt').value = saved.minimumAltitude ?? 20;
      if (saved.targetTypes && $('sky-target-types')) $('sky-target-types').value = saved.targetTypes;
      if (Number.isFinite(saved.maxMagnitude) && $('sky-max-mag')) $('sky-max-mag').value = saved.maxMagnitude;
      if (Number.isFinite(saved.comparisonLatitude) && $('sky-compare-lat')) $('sky-compare-lat').value = saved.comparisonLatitude;
    } else $('sky-city').value = 'beijing';
    $('sky-time').value = localInputValue(new Date());
    $('sky-form').addEventListener('submit', event => {
      event.preventDefault();
      const input = settings();
      if (!validate(input)) return;
      markChanged('submit');
      LIZZ.writeStore('lizzstar-sky-settings', {
        latitude: input.latitude, longitude: input.longitude, minimumAltitude: input.minimumAltitude,
        targetTypes: input.targetTypes, maxMagnitude: input.maxMagnitude,
        ...(input.comparisonLatitude === null ? {} : { comparisonLatitude: input.comparisonLatitude })
      });
      render();
    });
    $('sky-time').addEventListener('input', () => { if (live) stopLive(); markChanged('time'); });
    $('sky-timezone').addEventListener('change', () => { if (live) stopLive(); markChanged('timezone'); });
    $('sky-city').addEventListener('change', event => {
      const city = cities[event.target.value];
      if (city) { $('sky-latitude').value = city[0]; $('sky-longitude').value = city[1]; markChanged('city'); render(); }
    });
    ['sky-latitude', 'sky-longitude'].forEach(id => $(id).addEventListener('input', () => { $('sky-city').value = 'custom'; markChanged('coordinates'); }));
    ['sky-min-alt', 'sky-target-types', 'sky-max-mag', 'sky-compare-lat'].forEach(id => {
      $(id)?.addEventListener('change', () => { markChanged(id); render(); });
    });
    $('sky-now').addEventListener('click', setNow);
    $('sky-live')?.addEventListener('click', () => setLive(!live));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && live) tickLive(); });
    $('sky-geolocate').addEventListener('click', () => {
      if (!navigator.geolocation) { LIZZ.toast(choose('此浏览器不支持定位，请手动输入经纬度。', 'Geolocation is unavailable; enter coordinates manually.')); return; }
      $('sky-status').textContent = choose('正在等待浏览器定位授权…', 'Waiting for browser location permission…');
      navigator.geolocation.getCurrentPosition(position => {
        $('sky-latitude').value = position.coords.latitude.toFixed(4); $('sky-longitude').value = position.coords.longitude.toFixed(4); $('sky-city').value = 'custom';
        markChanged('geolocation'); render();
      }, () => {
        $('sky-status').textContent = choose('未能获取位置。你仍可手动输入经纬度，其他功能不受影响。', 'Location unavailable. Enter coordinates manually; all other features remain available.');
      }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
    });
    $('visible-star-list').addEventListener('click', event => {
      const button = event.target.closest('[data-target-type]');
      if (button) openTarget(latestVisible.find(item => item.type === button.dataset.targetType && item.id === button.dataset.targetId));
    });
    const canvas = $('tonight-map');
    touchGuard = window.LIZZ_CANVAS?.installTouchGuard(canvas);
    function nearest(event) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = rect.width ? canvas.clientWidth / rect.width : 1;
      const scaleY = rect.height ? canvas.clientHeight / rect.height : 1;
      const x = (event.clientX - rect.left) * scaleX;
      const y = (event.clientY - rect.top) * scaleY;
      let match = null; let distance = 24;
      keyboardHits.forEach(hit => { const d = Math.hypot(hit.x - x, hit.y - y); if (d < distance) { distance = d; match = hit; } });
      return match;
    }
    canvas.addEventListener('pointermove', event => { canvas.style.cursor = nearest(event) ? 'pointer' : 'crosshair'; });
    canvas.addEventListener('click', event => { if (touchGuard?.dragged()) return; const hit = nearest(event); if (hit) openTarget(hit.item); });
    canvas.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        const hit = keyboardHits[keyboardCursor];
        if (hit) openTarget(hit.item);
        return;
      }
      if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault(); keyboardCursor = event.key === 'Home' ? 0 : keyboardHits.length - 1;
        if (keyboardHits.length) moveKeyboardCursor(0);
        return;
      }
      if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) {
        event.preventDefault(); moveKeyboardCursor(['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1);
      }
    });
    addEventListener('resize', LIZZ.debounce(render, 120), { passive: true });
    updateLiveControls();
    render();
  }

  return { init: initialize, render, getInput: settings, markChanged, setLive, isLive: () => live, getRevision: () => revision };
})();
