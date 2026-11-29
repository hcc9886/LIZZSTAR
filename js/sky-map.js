/* 今晚星图：真实坐标近似计算，画布与等价文本列表同步。 */
window.LIZZ_SKY = (() => {
  'use strict';
  let DATA;
  let openStar;
  let hits = [];
  let keyboardHits = [];
  let latestVisible = [];
  let latestAll = [];
  let latestInput = null;
  let keyboardCursor = -1;
  const cities = {
    beijing: [39.9042, 116.4074, '北京', 'Beijing'], shanghai: [31.2304, 121.4737, '上海', 'Shanghai'],
    guangzhou: [23.1291, 113.2644, '广州', 'Guangzhou'], chengdu: [30.5728, 104.0668, '成都', 'Chengdu'],
    lhasa: [29.652, 91.1721, '拉萨', 'Lhasa'], urumqi: [43.8256, 87.6168, '乌鲁木齐', 'Urumqi'],
    singapore: [1.3521, 103.8198, '新加坡', 'Singapore'], sydney: [-33.8688, 151.2093, '悉尼', 'Sydney'],
    london: [51.5072, -0.1276, '伦敦', 'London'], newyork: [40.7128, -74.006, '纽约', 'New York']
  };
  const $ = (id) => document.getElementById(id);
  const localInputValue = date => {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  };

  function selectedDate() {
    const value = $('sky-time').value;
    const zone = $('sky-timezone').value;
    if (!value) return null;
    const date = zone === 'local' ? new Date(value) : new Date(`${value}${value.length === 16 ? ':00' : ''}${zone}`);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function settings() {
    return {
      latitude: Number($('sky-latitude').value), longitude: Number($('sky-longitude').value),
      minimumAltitude: Number($('sky-min-alt').value), date: selectedDate()
    };
  }

  function validate(input) {
    if (!input.date || !Number.isFinite(input.latitude) || !Number.isFinite(input.longitude) || input.latitude < -90 || input.latitude > 90 || input.longitude < -180 || input.longitude > 180) {
      LIZZ.toast(LIZZ.choose('请输入有效时间、−90 至 90 的纬度和 −180 至 180 的经度。', 'Enter a valid date, latitude from −90 to 90 and longitude from −180 to 180.'));
      return false;
    }
    return true;
  }

  function render() {
    if (!DATA?.stars?.length) return;
    const input = settings();
    if (!validate(input)) return;
    const all = LIZZ_ASTRO.visibleStars(DATA.stars, input.latitude, input.longitude, input.date, 0);
    latestInput = input;
    latestAll = all;
    latestVisible = all.filter(item => item.altitude >= input.minimumAltitude);
    draw(all, input);
    renderList(input);
    const city = cities[$('sky-city').value];
    const place = city ? LIZZ.choose(city[2], city[3]) : LIZZ.choose('手动地点', 'Custom location');
    const time = new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(input.date);
    $('sky-map-caption').textContent = `${place} · ${time}`;
    $('sky-status').textContent = LIZZ.choose(`已按 ${place}（${input.latitude.toFixed(4)}°, ${input.longitude.toFixed(4)}°）计算；所有运算均在本机完成。`, `Calculated for ${place} (${input.latitude.toFixed(4)}°, ${input.longitude.toFixed(4)}°). All processing stays on this device.`);
  }

  function draw(all, input) {
    const canvas = $('tonight-map');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = Math.max(300, Math.round(canvas.clientWidth || 900));
    const h = w;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const centerX = w / 2;
    const centerY = h / 2;
    const radius = w * .4;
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
      const selected = item.altitude >= input.minimumAltitude;
      const r = Math.max(1.5, Math.min(6, 5.4 - item.star.magnitude * .6));
      ctx.globalAlpha = selected ? 1 : .16;
      if (selected && item.star.magnitude < 1.5) {
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
        glow.addColorStop(0, 'rgba(255,231,198,.7)'); glow.addColorStop(1, 'rgba(255,231,198,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = selected ? '#fff0d7' : '#8c879c'; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      hits.push({ x: p.x, y: p.y, item });
    });
    keyboardHits = latestVisible.map(item => hits.find(hit => hit.item === item)).filter(Boolean);
    if (keyboardCursor >= keyboardHits.length) keyboardCursor = -1;
    ctx.globalAlpha = 1; ctx.font = `${fontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
    const candidates = [[9, -8, 'left'], [-9, -8, 'right'], [9, 15, 'left'], [-9, 15, 'right'], [0, -21, 'middle'], [0, 23, 'middle']];
    latestVisible.slice(0, w < 440 ? 8 : 12).forEach(item => {
      const hit = hits.find(point => point.item === item); if (!hit) return;
      const text = LIZZ.pick(item.star, 'name'); const textWidth = ctx.measureText(text).width; let chosen = null;
      for (const [dx, dy, anchor] of candidates) {
        const box = { x: anchor === 'left' ? hit.x + dx : anchor === 'right' ? hit.x + dx - textWidth : hit.x + dx - textWidth / 2, y: hit.y + dy - fontSize, w: textWidth + 3, h: fontSize + 4 };
        if (box.x < 4 || box.x + box.w > w - 4 || box.y < 4 || box.y + box.h > h - 4 || occupied.some(other => overlaps(box, other))) continue;
        chosen = { dx, dy, anchor, box }; break;
      }
      if (!chosen) return;
      occupied.push(chosen.box);
      const tx = chosen.anchor === 'left' ? hit.x + chosen.dx : chosen.anchor === 'right' ? hit.x + chosen.dx : hit.x + chosen.dx;
      const ty = hit.y + chosen.dy;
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
      ? LIZZ.choose(`已选择 ${LIZZ.pick(selected.item.star, 'name')}，高度 ${selected.item.altitude.toFixed(1)} 度，方位 ${selected.item.azimuth.toFixed(0)} 度。第 ${keyboardCursor + 1} 个，共 ${keyboardHits.length} 个；按回车打开档案。`, `Selected ${LIZZ.pick(selected.item.star, 'name')}, altitude ${selected.item.altitude.toFixed(1)} degrees, azimuth ${selected.item.azimuth.toFixed(0)} degrees. Item ${keyboardCursor + 1} of ${keyboardHits.length}; press Enter to open its profile.`)
      : LIZZ.choose(`当前有 ${keyboardHits.length} 颗亮星高于设定高度。按方向键逐个选择，按回车打开档案。`, `${keyboardHits.length} catalogue stars exceed the chosen altitude. Use arrow keys to choose and Enter to open a profile.`));
  }

  function moveKeyboardCursor(delta) {
    if (!keyboardHits.length) return;
    keyboardCursor = keyboardCursor < 0 ? (delta > 0 ? 0 : keyboardHits.length - 1)
      : (keyboardCursor + delta + keyboardHits.length) % keyboardHits.length;
    if (!latestInput) return;
    draw(latestAll, latestInput);
    const hit = keyboardHits[keyboardCursor];
    $('tonight-keyboard-status').textContent = LIZZ.choose(`已选择 ${LIZZ.pick(hit.item.star, 'name')}`, `Selected ${LIZZ.pick(hit.item.star, 'name')}`);
  }

  function renderList(input) {
    $('sky-visible-count').textContent = LIZZ.choose(`${latestVisible.length} 颗`, `${latestVisible.length} stars`);
    $('visible-star-list').innerHTML = latestVisible.length ? latestVisible.map(item => `<button class="visible-star" type="button" data-visible-star="${item.star.id}"><span><strong>${LIZZ.escapeHTML(LIZZ.pick(item.star, 'name'))}</strong><small>${LIZZ.escapeHTML(item.star.latin)}</small></span><span><b>${item.altitude.toFixed(1)}°</b><small>${LIZZ_ASTRO.directionName(item.azimuth, LIZZ.language)} · ${item.azimuth.toFixed(0)}°</small></span></button>`).join('') : `<div class="empty-state">${LIZZ.choose('当前条件下没有目录内亮星高于此高度。可降低最低高度，或换一个时间。', 'No catalogue stars exceed this altitude. Lower the limit or choose another time.')}</div>`;
  }

  function setNow() { $('sky-time').value = localInputValue(new Date()); $('sky-timezone').value = 'local'; render(); }

  function initialize(data, onOpenStar) {
    DATA = data; openStar = onOpenStar;
    if (!$('sky-form')) return;
    const saved = LIZZ.readStore('lizzstar-sky-settings', null);
    if (saved) {
      $('sky-latitude').value = saved.latitude; $('sky-longitude').value = saved.longitude; $('sky-min-alt').value = saved.minimumAltitude ?? 20;
    } else $('sky-city').value = 'beijing';
    $('sky-time').value = localInputValue(new Date());
    $('sky-form').addEventListener('submit', event => {
      event.preventDefault();
      const input = settings();
      if (!validate(input)) return;
      LIZZ.writeStore('lizzstar-sky-settings', { latitude: input.latitude, longitude: input.longitude, minimumAltitude: input.minimumAltitude });
      render();
    });
    $('sky-city').addEventListener('change', event => {
      const city = cities[event.target.value];
      if (city) { $('sky-latitude').value = city[0]; $('sky-longitude').value = city[1]; render(); }
    });
    ['sky-latitude', 'sky-longitude'].forEach(id => $(id).addEventListener('input', () => { $('sky-city').value = 'custom'; }));
    $('sky-min-alt').addEventListener('change', render);
    $('sky-now').addEventListener('click', setNow);
    $('sky-geolocate').addEventListener('click', () => {
      if (!navigator.geolocation) { LIZZ.toast(LIZZ.choose('此浏览器不支持定位，请手动输入经纬度。', 'Geolocation is unavailable; enter coordinates manually.')); return; }
      $('sky-status').textContent = LIZZ.choose('正在等待浏览器定位授权…', 'Waiting for browser location permission…');
      navigator.geolocation.getCurrentPosition(position => {
        $('sky-latitude').value = position.coords.latitude.toFixed(4); $('sky-longitude').value = position.coords.longitude.toFixed(4); $('sky-city').value = 'custom';
        render();
      }, () => {
        $('sky-status').textContent = LIZZ.choose('未能获取位置。你仍可手动输入经纬度，其他功能不受影响。', 'Location unavailable. Enter coordinates manually; all other features remain available.');
      }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
    });
    $('visible-star-list').addEventListener('click', event => { const button = event.target.closest('[data-visible-star]'); if (button) openStar(button.dataset.visibleStar); });
    const canvas = $('tonight-map');
    function nearest(event) {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      let match = null; let distance = 24;
      keyboardHits.forEach(hit => { const d = Math.hypot(hit.x - x, hit.y - y); if (d < distance) { distance = d; match = hit; } });
      return match;
    }
    canvas.addEventListener('pointermove', event => { canvas.style.cursor = nearest(event) ? 'pointer' : 'crosshair'; });
    canvas.addEventListener('click', event => { const hit = nearest(event); if (hit) openStar(hit.item.star.id); });
    canvas.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        const hit = keyboardHits[keyboardCursor];
        if (hit) openStar(hit.item.star.id);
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
    render();
  }

  return { init: initialize, render, getInput: settings };
})();
