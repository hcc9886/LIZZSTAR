(() => {
  'use strict';
  const DATA = Object.assign({ stars: [], constellations: [], cultures: [], seasons: {}, lessons: [], lessonLevels: [], glossary: [], articles: [], quotes: [], photographyGuides: [], photographyBasics: { checklist: [] }, deepSky: [], starNames: [], mnemonics: [], starWishes: [], topics: [], learningMap: { lessonAbilities: [], labAbilities: [], passportSkills: [] } }, window.LIZZSTAR_DATA || {});
  const { $, $$, escapeHTML, pick, choose, formatNumber, readStore, writeStore, toast } = LIZZ;
  const A = LIZZ_ASTRO;
  const state = {
    constellation: 'all', mapPage: 0, mapStar: null, mapCursor: -1, constellationQuery: '', constellationLimit: 24,
    season: 'spring', culture: 'china', path: readStore('preferences', {}).selectedPath || 'beginner', lab: 'spectrum', photo: 'milky-way',
    selectedLesson: null, lessonDepth: readStore('preferences', {}).lessonDepth || 'intuitive', quizAnswers: {},
    favorites: new Set(readStore('lizzstar-favorites', [])),
    progress: new Set(readStore('lizzstar-progress', [])),
    glossaryQuery: '', glossaryCategory: 'all', glossaryLimit: 24,
    mnemonicIndex: 0, mnemonicFlipped: false, wishOffset: 0, topicQuery: '',
    currentSection: 'home', searchResults: [], searchCursor: -1
  };
  let lastDialogFocus = null;

  function section(id) { document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  function byId(list, id) { return list.find(item => item.id === id); }
  function listPair(object, key, ordered = false) {
    const values = LIZZ.language === 'en' && object[`${key}En`] ? object[`${key}En`] : object[key] || [];
    return values.length ? `<${ordered ? 'ol' : 'ul'}>${values.map(value => `<li>${escapeHTML(value)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>` : '';
  }
  function emptyContent(message) { return `<div class="empty-state">${escapeHTML(message || choose('此部分内容未能载入，请检查本地数据文件。', 'This content could not be loaded. Check the local data files.'))}</div>`; }

  /* 通用档案对话框与可返回的 Hash 地址 */
  function showDialog(html, wide = false) {
    const dialog = $('#star-dialog');
    dialog.classList.toggle('topic-dialog', wide);
    if (!dialog.open) lastDialogFocus = document.activeElement;
    $('#dialog-content').innerHTML = html;
    dialog.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
    LIZZ_A11Y.nameDialog(dialog);
    const heading = $('h2', dialog);
    if (heading) { heading.tabIndex = -1; heading.focus(); } else $('#dialog-close').focus();
  }
  function restoreDialogFocus() {
    const triggerId = lastDialogFocus?.dataset?.openTopic;
    const target = triggerId ? $$('[data-open-topic]').find(node => node.dataset.openTopic === triggerId) : lastDialogFocus;
    if (target?.isConnected) target.focus({ preventScroll: true });
  }
  function clearDialogRoute() {
    if (/^#(star|constellation|term|article|topic|deepsky)\//.test(location.hash)) history.replaceState(null, '', `#${state.currentSection}`);
  }
  function closeDialog() {
    clearDialogRoute();
    $('#star-dialog').close();
    restoreDialogFocus();
  }
  function dialogHeader(kicker, title, subtitle) {
    return `<header class="dialog-header"><p class="mini-label">${escapeHTML(kicker)}</p><h2>${escapeHTML(title)}</h2><div class="latin-name">${escapeHTML(subtitle || '')}</div></header>`;
  }
  function dialogSection(title, content) { return content ? `<section class="dialog-section"><h3>${escapeHTML(title)}</h3>${content}</section>` : ''; }
  function navigate(type, id) {
    const hash = type ? `#${type}/${encodeURIComponent(id)}` : '#home';
    if (location.hash === hash) handleRoute(); else location.hash = hash;
  }
  function handleRoute(focus = false) {
    let raw;
    try { raw = decodeURIComponent(location.hash.slice(1)); } catch (error) { history.replaceState(null, '', '#home'); raw = 'home'; }
    const [type, id] = raw.split('/');
    const routes = {
      star: id => openStarDialog(id), constellation: id => openConstellationDialog(id),
      term: id => openTermDialog(id), article: id => openArticleDialog(id), deepsky: id => openDeepSkyDialog(id), lesson: id => openLesson(id),
      topic: id => { state.currentSection = 'library'; openTopicDialog(id); },
      mnemonic: id => openMnemonic(Number(id), true),
      quote: id => openQuote(id), wish: id => openStarWish(id),
      photo: id => { state.photo = id; renderPhotography(); section('photography'); },
      lab: id => { selectLab(id); section('physics'); }
    };
    if (type && id && routes[type]) { routes[type](id); return; }
    if ($('#star-dialog').open) $('#star-dialog').close();
    const target = document.getElementById(type || 'home');
    if (target) {
      state.currentSection = type || 'home';
      if (focus) { section(target.id); LIZZ_A11Y.focusSection(target.id); }
    }
  }

  /* 星座与亮星 */
  function miniConstellationSVG(constellation) {
    if (!constellation.stars?.length) return `<svg viewBox="0 0 200 115" aria-hidden="true"><circle cx="100" cy="54" r="3" fill="#ffe7c6"/><circle cx="100" cy="54" r="22" fill="none" stroke="#b9ade8" stroke-opacity=".35"/><path d="M20 82Q100 25 180 76M36 92Q100 54 166 88" fill="none" stroke="#b4945f" stroke-width=".5" opacity=".45"/><circle cx="55" cy="56" r="1.3" fill="#d7e5f7"/><circle cx="146" cy="39" r="1.6" fill="#d7e5f7"/></svg>`;
    const point = id => constellation.stars.find(star => star.id === id);
    const lines = (constellation.lines || []).map(pair => {
      const a = point(pair[0]); const b = point(pair[1]);
      return a && b ? `<line x1="${a.x * 2}" y1="${a.y * 1.15}" x2="${b.x * 2}" y2="${b.y * 1.15}" stroke="#788ba8" stroke-width=".65" opacity=".65"/>` : '';
    }).join('');
    const stars = constellation.stars.map(star => `<circle cx="${star.x * 2}" cy="${star.y * 1.15}" r="${star.starId ? 2.2 : 1.25}" fill="${star.starId ? '#ffe3aa' : '#d7e5f7'}"/>`).join('');
    return `<svg viewBox="0 0 200 115" aria-hidden="true">${lines}${stars}</svg>`;
  }

  function renderFacts() {
    $('#fact-constellations').textContent = DATA.constellations.length;
    $('#fact-lessons').textContent = DATA.lessons.length;
    $('#fact-terms').textContent = DATA.glossary.length;
    $('#fact-guides').textContent = DATA.photographyGuides.length;
    $('#star-archive-title').textContent = choose(
      `${DATA.stars.length} 颗精选亮星深档案`,
      `${DATA.stars.length} featured bright-star profiles`
    );
  }

  function renderDaily() {
    const container = $('#daily-card');
    if (!DATA.constellations.length) { container.innerHTML = emptyContent(); return; }
    const now = new Date();
    const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const item = DATA.constellations[day % DATA.constellations.length];
    container.innerHTML = `<span class="daily-date">${choose('每日一星座', 'CONSTELLATION OF THE DAY')} · ${new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-US' : 'zh-CN', { month: 'long', day: 'numeric' }).format(now)}</span><h2>${escapeHTML(pick(item, 'name'))}</h2><div class="daily-latin">${escapeHTML(item.latin)}</div><div class="daily-figure">${miniConstellationSVG(item)}</div><p>${escapeHTML(pick(item, 'feature'))}</p><button class="daily-link text-button" type="button" data-open-constellation="${item.id}">${choose('打开完整星座档案', 'Open constellation profile')}</button>`;
  }

  const canvas = $('#sky-map');
  const context = canvas?.getContext('2d');
  let hitPoints = [];
  const diagramConstellations = () => DATA.constellations.filter(item => item.stars?.length);
  function drawBackgroundStars(width, height) {
    if (!context) return;
    for (let i = 0; i < 125; i++) {
      const x = (Math.sin(i * 91.17) * .5 + .5) * width;
      const y = (Math.sin(i * 47.31 + 2) * .5 + .5) * height;
      context.fillStyle = `rgba(205,220,241,${.1 + (i % 5) * .045})`;
      context.beginPath(); context.arc(x, y, i % 13 === 0 ? 1.25 : .65, 0, Math.PI * 2); context.fill();
    }
  }
  function constellationPosition(index, star, layout) {
    if (state.constellation !== 'all') return { x: layout.margin + star.x / 100 * layout.innerWidth, y: layout.top + star.y / 57 * layout.innerHeight };
    const cellWidth = layout.width / layout.columns;
    const column = index % layout.columns;
    const row = Math.floor(index / layout.columns);
    return { x: column * cellWidth + 16 + star.x / 100 * (cellWidth - 32), y: row * layout.cellHeight + 22 + star.y / 57 * (layout.cellHeight - 64) };
  }
  function renderMapPagination(totalPages) {
    const pager = $('#map-pagination');
    if (!pager) return;
    if (state.constellation !== 'all' || totalPages <= 1) { pager.hidden = true; pager.innerHTML = ''; return; }
    pager.hidden = false;
    pager.innerHTML = `<button class="button button-ghost" type="button" data-map-page="${state.mapPage - 1}" ${state.mapPage === 0 ? 'disabled' : ''}>← ${choose('上一页', 'Previous')}</button><span>${choose(`示意图 ${state.mapPage + 1} / ${totalPages} 页`, `Diagram page ${state.mapPage + 1} of ${totalPages}`)}</span><button class="button button-ghost" type="button" data-map-page="${state.mapPage + 1}" ${state.mapPage >= totalPages - 1 ? 'disabled' : ''}>${choose('下一页', 'Next')} →</button>`;
  }
  function renderMap() {
    if (!context || !canvas) return;
    const width = Math.max(300, Math.round(canvas.clientWidth || 1000));
    const columns = width < 560 ? 2 : width < 820 ? 3 : 4;
    const pageSize = columns * 2;
    const diagrams = diagramConstellations();
    const totalPages = Math.max(1, Math.ceil(diagrams.length / pageSize));
    state.mapPage = Math.min(Math.max(0, state.mapPage), totalPages - 1);
    const selected = state.constellation !== 'all';
    const visible = selected ? diagrams.filter(item => item.id === state.constellation) : diagrams.slice(state.mapPage * pageSize, (state.mapPage + 1) * pageSize);
    const rows = selected ? 1 : Math.max(1, Math.ceil(visible.length / columns));
    const cellHeight = width < 560 ? 205 : 220;
    const height = selected ? Math.max(380, Math.min(620, width * .66)) : rows * cellHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const gradient = context.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, Math.max(width, height) * .7);
    gradient.addColorStop(0, '#1c1831'); gradient.addColorStop(1, '#090816');
    context.fillStyle = gradient; context.fillRect(0, 0, width, height);
    drawBackgroundStars(width, height); hitPoints = [];
    const layout = { width, height, columns, cellHeight, margin: width * .08, top: 70, innerWidth: width * .84, innerHeight: height - 132 };
    const occupied = [];
    const overlaps = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    visible.forEach((item, visibleIndex) => {
      const positions = {};
      item.stars.forEach(star => { positions[star.id] = constellationPosition(visibleIndex, star, layout); });
      context.strokeStyle = selected ? 'rgba(185,173,232,.72)' : 'rgba(147,135,181,.42)';
      context.lineWidth = selected ? 1.4 : .9;
      item.lines.forEach(pair => { const a = positions[pair[0]]; const b = positions[pair[1]]; if (!a || !b) return; context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(b.x, b.y); context.stroke(); });
      item.stars.forEach(star => {
        const p = positions[star.id]; const major = Boolean(star.starId);
        const radius = selected ? (major ? 5.5 : 3) : (major ? 3.2 : 1.7);
        context.fillStyle = major ? '#fff0c8' : '#d5e4f7'; context.beginPath(); context.arc(p.x, p.y, radius, 0, Math.PI * 2); context.fill();
        hitPoints.push({ x: p.x, y: p.y, star, constellation: item });
      });
      const cellWidth = width / columns;
      const centerX = selected ? width / 2 : (visibleIndex % columns) * cellWidth + cellWidth / 2;
      const labelY = selected ? height - 24 : Math.floor(visibleIndex / columns) * cellHeight + cellHeight - 14;
      context.textAlign = 'center'; context.fillStyle = '#edc59c'; context.font = `${selected ? 17 : 14}px "Songti SC",serif`;
      const title = selected ? `${pick(item, 'name')} · ${item.latin}` : `${pick(item, 'name')} · ${item.abbr}`;
      context.fillText(title, centerX, labelY);
      const titleWidth = context.measureText(title).width;
      occupied.push({ x: centerX - titleWidth / 2 - 4, y: labelY - 17, w: titleWidth + 8, h: 23 });
      if (!selected) return;
      const candidates = [[12, -10, 'left'], [-12, -10, 'right'], [12, 16, 'left'], [-12, 16, 'right'], [0, -25, 'middle'], [0, 27, 'middle']];
      context.font = '12px sans-serif';
      item.stars.filter(star => star.starId).forEach(star => {
        const p = positions[star.id]; const profile = byId(DATA.stars, star.starId); const text = profile ? pick(profile, 'name') : pick(star, 'name');
        const textWidth = context.measureText(text).width; let chosen = null;
        for (const [dx, dy, anchor] of candidates) {
          const box = { x: anchor === 'left' ? p.x + dx : anchor === 'right' ? p.x + dx - textWidth : p.x + dx - textWidth / 2, y: p.y + dy - 12, w: textWidth + 4, h: 18 };
          if (box.x < 4 || box.x + box.w > width - 4 || box.y < 4 || box.y + box.h > height - 4 || occupied.some(item => overlaps(box, item))) continue;
          chosen = { dx, dy, anchor, box }; break;
        }
        if (!chosen) return;
        occupied.push(chosen.box);
        const tx = chosen.anchor === 'left' ? p.x + chosen.dx : chosen.anchor === 'right' ? p.x + chosen.dx : p.x + chosen.dx;
        const ty = p.y + chosen.dy;
        context.strokeStyle = 'rgba(185,173,232,.55)'; context.lineWidth = .8; context.beginPath(); context.moveTo(p.x, p.y); context.lineTo(tx, ty - 4); context.stroke();
        context.fillStyle = 'rgba(237,226,202,.94)'; context.textAlign = chosen.anchor; context.fillText(text, tx, ty);
      });
      context.textAlign = 'left';
    });
    if (state.mapCursor >= hitPoints.length) state.mapCursor = -1;
    const cursor = hitPoints[state.mapCursor];
    if (cursor) {
      context.beginPath(); context.arc(cursor.x, cursor.y, 11, 0, Math.PI * 2);
      context.strokeStyle = '#f4d9a6'; context.lineWidth = 2; context.stroke();
    }
    renderMapPagination(totalPages);
    updateMapAccessibility();
  }
  function mapPointLabel(point) {
    if (!point) return '';
    const star = byId(DATA.stars, point.star.starId);
    return star ? `${pick(star, 'name')} · ${star.latin}` : `${pick(point.star, 'name') || pick(point.constellation, 'name')} · ${point.constellation.latin}`;
  }
  function updateMapAccessibility() {
    if (!canvas) return;
    const point = hitPoints[state.mapCursor];
    canvas.setAttribute('aria-label', point
      ? choose(`已选择 ${mapPointLabel(point)}。第 ${state.mapCursor + 1} 个，共 ${hitPoints.length} 个星点；按回车打开档案。`, `Selected ${mapPointLabel(point)}. Point ${state.mapCursor + 1} of ${hitPoints.length}; press Enter to open its profile.`)
      : choose(`星座认星图，共 ${hitPoints.length} 个可选择星点。按方向键逐个选择，按回车打开；也可使用下方恒星档案。`, `Constellation atlas with ${hitPoints.length} selectable points. Use arrow keys to choose and Enter to open; text profiles are also available below.`));
  }
  function moveMapCursor(delta) {
    if (!hitPoints.length) return;
    state.mapCursor = state.mapCursor < 0 ? (delta > 0 ? 0 : hitPoints.length - 1)
      : (state.mapCursor + delta + hitPoints.length) % hitPoints.length;
    renderMap();
    $('#map-keyboard-status').textContent = choose(`已选择 ${mapPointLabel(hitPoints[state.mapCursor])}`, `Selected ${mapPointLabel(hitPoints[state.mapCursor])}`);
  }
  function activateMapCursor() {
    const point = hitPoints[state.mapCursor];
    if (!point) return;
    if (point.star.starId) navigate('star', point.star.starId);
    else selectConstellation(point.constellation.id);
  }
  function nearestPoint(event) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    let nearest = null; let distance = 22;
    hitPoints.forEach(point => { const current = Math.hypot(point.x - x, point.y - y); if (current < distance) { nearest = point; distance = current; } });
    return nearest;
  }
  function renderConstellationFilters() {
    $('#constellation-filters').innerHTML = [`<button class="filter-chip ${state.constellation === 'all' ? 'active' : ''}" data-id="all" type="button">${choose('认星图总览', 'All diagrams')}</button>`, ...diagramConstellations().map(item => `<button class="filter-chip ${state.constellation === item.id ? 'active' : ''}" data-id="${item.id}" type="button">${escapeHTML(pick(item, 'name'))}</button>`)].join('');
  }
  function renderMapDetail() {
    const container = $('#map-detail');
    if (state.constellation === 'all') {
      container.innerHTML = `<p class="mini-label">HOW TO READ THE SKY</p><h3>${choose('先寻找最亮的星', 'Begin with an anchor star')}</h3><p class="latin-name">Begin with an anchor star</p><p>${choose(`星座是现代天球区域，连线只是帮助辨认的图案。这里提供 ${diagramConstellations().length} 个认星示意图；全部 ${DATA.constellations.length} 个星座可在下方完整目录阅读。`, `Constellations are celestial regions; lines are recognition aids. This atlas includes ${diagramConstellations().length} diagrams, while all ${DATA.constellations.length} profiles are available below.`)}</p><div class="detail-rule"></div><p class="finding-tip">${choose('推荐起点：冬季先找天狼星与猎户座，夏季先找织女星、牛郎星和天津四。', 'Start with Sirius and Orion in winter, or Vega, Altair and Deneb in summer.')}</p><button class="button button-ghost" type="button" data-open-star="sirius">${choose('从天狼星开始', 'Start with Sirius')}</button>`;
      return;
    }
    const item = byId(DATA.constellations, state.constellation);
    if (!item) return;
    container.innerHTML = `<p class="mini-label">CONSTELLATION FILE</p><h3>${escapeHTML(pick(item, 'name'))}</h3><p class="latin-name">${escapeHTML(item.latin)}</p><p>${escapeHTML(pick(item, 'feature'))}</p><div class="map-facts"><div><span>${choose('常见观察季', 'Season')}</span><strong>${escapeHTML(pick(item, 'season'))}</strong></div><div><span>${choose('优先方位', 'Direction')}</span><strong>${escapeHTML(pick(item, 'mainDirection'))}</strong></div><div><span>${choose('国际名称', 'Latin name')}</span><strong>${escapeHTML(item.latin)}</strong></div><div><span>${choose('缩写', 'Abbreviation')}</span><strong>${escapeHTML(item.abbr)}</strong></div></div><p class="finding-tip">${escapeHTML(pick(item, 'finding'))}</p><button class="button button-primary" type="button" data-open-constellation="${item.id}">${choose('阅读完整星座档案', 'Read full constellation profile')}</button>`;
  }
  function selectConstellation(id, scroll = false) {
    if (id !== 'all' && !byId(diagramConstellations(), id)) { navigate('constellation', id); return; }
    state.constellation = id; state.mapPage = 0; state.mapStar = null; state.mapCursor = -1;
    renderConstellationFilters(); renderMap(); renderMapDetail();
    if (scroll) section('atlas');
  }
  function renderConstellationGrid() {
    const q = state.constellationQuery.toLowerCase();
    const matches = DATA.constellations.filter(item => `${item.name}${item.nameEn}${item.latin}${item.abbr}${pick(item, 'feature')}`.toLowerCase().includes(q));
    const visible = matches.slice(0, state.constellationLimit);
    $('#constellation-grid').innerHTML = visible.length ? visible.map(item => `<button class="constellation-card" type="button" data-open-constellation="${item.id}"><span class="constellation-abbr">${escapeHTML(item.abbr)}</span><h4>${escapeHTML(pick(item, 'name'))}</h4><span class="star-latin">${escapeHTML(item.latin)}</span><p>${escapeHTML(pick(item, 'feature'))}</p><small>${escapeHTML(pick(item, 'season'))} · ${formatNumber(item.area)} ${choose('平方度', 'sq. deg.')}</small></button>`).join('') : emptyContent(choose('没有匹配的星座。试试拉丁名、缩写或中文名。', 'No constellation matches. Try a Chinese or Latin name, or an abbreviation.'));
    $('#constellation-count').textContent = choose(`${matches.length} / ${DATA.constellations.length} 个星座`, `${matches.length} / ${DATA.constellations.length} constellations`);
    $('#constellation-more').hidden = state.constellationLimit >= matches.length;
  }
  function renderStarGrid(filter = $('#star-filter').value || '') {
    const query = filter.trim().toLowerCase();
    const stars = DATA.stars.filter(star => `${star.name}${star.nameEn}${star.latin}${star.constellation}${star.constellationEn}${pick(star, 'feature')}`.toLowerCase().includes(query));
    $('#star-grid').innerHTML = stars.length ? stars.map(star => `<button class="star-card" type="button" data-open-star="${star.id}"><span class="star-card-top"><span>${escapeHTML(pick(star, 'constellation'))}</span><span>${choose('视星等', 'Mag.')} ${escapeHTML(star.magnitudeText || star.magnitude)}</span></span><h4>${escapeHTML(pick(star, 'name'))}</h4><span class="star-latin">${escapeHTML(star.latin)}</span><p>${escapeHTML(pick(star, 'feature'))}</p><span class="star-arrow" aria-hidden="true">↗</span></button>`).join('') : emptyContent(choose('没有找到匹配的恒星。', 'No matching stars found.'));
  }
  function renderStarNames() {
    const stars = DATA.stars.filter(star => star.nameOrigin).slice(0, 16);
    $('#star-names-body').innerHTML = stars.map(star => `<tr><td>${escapeHTML(pick(star, 'name'))}</td><td>${escapeHTML(star.latin)}</td><td colspan="2">${escapeHTML(pick(star, 'nameOrigin'))}</td></tr>`).join('');
  }

  function openConstellationDialog(id) {
    const item = byId(DATA.constellations, id);
    if (!item) { toast(choose('未找到这个星座。', 'Constellation not found.')); return; }
    const index = DATA.constellations.indexOf(item);
    const previous = DATA.constellations[(index - 1 + DATA.constellations.length) % DATA.constellations.length];
    const next = DATA.constellations[(index + 1) % DATA.constellations.length];
    showDialog(`${dialogHeader(`CONSTELLATION ${String(index + 1).padStart(2, '0')} / ${DATA.constellations.length}`, pick(item, 'name'), `${item.latin} · ${item.genitive}`)}<div class="dialog-stats"><div><span>${choose('IAU 缩写', 'IAU abbreviation')}</span><strong>${escapeHTML(item.abbr)}</strong></div><div><span>${choose('面积', 'Area')}</span><strong>${formatNumber(item.area)} ${choose('平方度', 'sq. deg.')}</strong></div><div><span>${choose('天区与观察季', 'Region and season')}</span><strong>${escapeHTML(pick(item, 'hemisphere'))} · ${escapeHTML(pick(item, 'season'))}</strong></div></div>${dialogSection(choose('形态与辨认', 'Pattern and recognition'), `<p>${escapeHTML(pick(item, 'feature'))}</p><p>${escapeHTML(pick(item, 'finding'))}</p>`)}${dialogSection(choose('科学档案', 'Scientific profile'), `<p>${escapeHTML(pick(item, 'science'))}</p>`)}${dialogSection(choose('历史与文化', 'History and culture'), `<p>${escapeHTML(pick(item, 'story'))}</p>`)}<p class="fine-print">${choose('资料线索', 'Sources')}：${escapeHTML((item.sources || []).join(' · '))}</p><div class="dialog-actions">${item.stars?.length ? `<button class="button button-primary" data-show-diagram="${item.id}" type="button">${choose('查看认星示意', 'View recognition diagram')}</button>` : ''}<button class="button button-ghost" data-open-constellation="${previous.id}" type="button">← ${escapeHTML(pick(previous, 'name'))}</button><button class="button button-ghost" data-open-constellation="${next.id}" type="button">${escapeHTML(pick(next, 'name'))} →</button></div>`);
  }

  function openStarDialog(id) {
    const star = byId(DATA.stars, id);
    if (!star) { toast(choose('未找到这颗恒星。', 'Star not found.')); return; }
    const favorite = state.favorites.has(id);
    const terms = (star.termIds || []).map(byId.bind(null, DATA.glossary)).filter(Boolean);
    const lessons = (star.lessonIds || []).map(byId.bind(null, DATA.lessons)).filter(Boolean).slice(0, 4);
    showDialog(`${dialogHeader(`STELLAR ARCHIVE · ${pick(star, 'constellation')}`, pick(star, 'name'), star.latin)}<div class="dialog-stats"><div><span>${choose('视星等', 'Apparent magnitude')}</span><strong>${escapeHTML(pick(star, 'magnitudeText') || star.magnitude)}</strong></div><div><span>${choose('距离', 'Distance')}</span><strong>${escapeHTML(pick(star, 'distance'))}</strong></div><div><span>${choose('光谱 / 类型', 'Spectrum / type')}</span><strong>${escapeHTML(star.spectral)} · ${escapeHTML(pick(star, 'type'))}</strong></div></div><div class="coordinate-line">J2000 · RA ${Number(star.ra).toFixed(4)} h · Dec ${Number(star.dec).toFixed(4)}°</div>${dialogSection(choose('如何辨认', 'How to find it'), `<p>${escapeHTML(pick(star, 'feature'))}</p>`)}${dialogSection(choose('名称的旅行', 'Journey of the name'), `<p>${escapeHTML(pick(star, 'nameOrigin'))}</p>`)}${dialogSection(choose('文化故事', 'Cultural stories'), `<p>${escapeHTML(pick(star, 'culture'))}</p>`)}${dialogSection(choose('物理档案', 'Physical profile'), `<p>${escapeHTML(pick(star, 'physics'))}</p>`)}${dialogSection(choose('演化与归宿', 'Evolution and future'), `<p>${escapeHTML(pick(star, 'evolution'))}</p>`)}${dialogSection(choose('常见误区', 'Common misconception'), `<p>${escapeHTML(pick(star, 'misconception'))}</p>`)}${terms.length ? dialogSection(choose('读懂相关术语', 'Related terminology'), `<div class="related-chips">${terms.map(term => `<button data-open-term="${term.id}" type="button">${escapeHTML(LIZZ.language === 'en' ? term.en : term.term)}</button>`).join('')}</div>`) : ''}${lessons.length ? dialogSection(choose('继续系统学习', 'Continue learning'), `<div class="related-chips">${lessons.map(lesson => `<button data-open-lesson="${lesson.id}" type="button">${escapeHTML(pick(lesson, 'title'))}</button>`).join('')}</div>`) : ''}<p class="fine-print">${choose('资料线索', 'Sources')}：${escapeHTML((star.sources || []).join(' · '))}</p><div class="dialog-actions"><button class="button button-primary" type="button" data-favorite="${star.id}">${favorite ? choose('已收藏 · 点击移除', 'Saved · remove') : choose('收藏这颗恒星', 'Save this star')}</button><button class="button button-ghost" type="button" data-open-constellation="${star.constellationId}">${choose('阅读所属星座', 'Open constellation')}</button></div>`);
  }

  /* 四季与文化 */
  function renderSeason() {
    const season = DATA.seasons[state.season];
    if (!season) { $('#season-info').innerHTML = emptyContent(); return; }
    const time = $('#season-time').value;
    $$('#season-tabs button').forEach(button => button.classList.toggle('active', button.dataset.season === state.season));
    $('#season-chart-title').textContent = `${pick(season, 'name')} · ${pick(season, 'months')}`;
    const points = Object.fromEntries(season.diagram.stars.map(star => [star.id, star]));
    const lines = season.diagram.lines.map(pair => { const a = points[pair[0]]; const b = points[pair[1]]; return a && b ? `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#8c7da8" stroke-width=".22" opacity=".75"/>` : ''; }).join('');
    const stars = season.diagram.stars.map(star => `<g><circle cx="${star.x}" cy="${star.y}" r="${star.major ? 1.05 : .52}" fill="${star.major ? '#ffe4ae' : '#d6e4f6'}"/>${star.major ? `<text x="${star.x + 1.8}" y="${star.y - 1.5}" fill="#dce6f2" font-size="2.25">${escapeHTML(pick(star, 'name'))}</text>` : ''}</g>`).join('');
    $('#season-chart').innerHTML = `${lines}${stars}<path d="M5 84Q50 58 95 84" fill="none" stroke="#b08f5c" stroke-width=".2" stroke-dasharray="1 1" opacity=".5"/>`;
    $('#season-info').innerHTML = `<p class="mini-label">${escapeHTML(pick(season, 'months'))} · NORTHERN MID-LATITUDES</p><h3>${escapeHTML(pick(season, 'name'))}</h3><div class="season-subtitle">${escapeHTML(pick(season, 'subtitle'))}</div><p>${escapeHTML(pick(season, 'description'))}</p><div class="time-guide"><strong>${time === '24' ? '00:00' : time + ':00'}:</strong> ${escapeHTML((LIZZ.language === 'en' ? season.timeGuidesEn : season.timeGuides)?.[time] || season.timeGuides[time])}</div><div class="target-list">${season.targets.map(target => `<article class="target-item"><div><h4>${escapeHTML(pick(target, 'name'))}</h4><span class="direction">${escapeHTML(pick(target, 'direction'))}</span></div><p>${escapeHTML(pick(target, 'feature'))}</p><small>${escapeHTML(pick(target, 'anchor'))}</small></article>`).join('')}</div>${listPair(season, 'tips')}`;
  }
  function renderSeasonTable() {
    $('#season-table').innerHTML = Object.values(DATA.seasons).map(season => `<tr><td>${escapeHTML(pick(season, 'name'))}<br><small>${escapeHTML(pick(season, 'months'))}</small></td><td>${season.targets.slice(0, 2).map(target => escapeHTML(pick(target, 'direction'))).join('；')}</td><td>${season.targets.slice(0, 2).map(target => escapeHTML(pick(target, 'anchor'))).join('；')}</td><td>${escapeHTML(pick(season, 'subtitle'))}</td></tr>`).join('');
  }
  /* 星语助记：可翻面的记忆卡与每日星愿 */
  function renderMnemonicDeck() {
    const list = DATA.mnemonics || [];
    if (!list.length) { $('#mnemonic-title').textContent = choose('助记卡未能载入', 'Memory cards could not load'); $('#mnemonic-phrase').textContent = ''; return; }
    state.mnemonicIndex = ((state.mnemonicIndex % list.length) + list.length) % list.length;
    const item = list[state.mnemonicIndex];
    $('#mnemonic-progress').textContent = `${state.mnemonicIndex + 1} / ${list.length}`;
    $('#mnemonic-topic').textContent = pick(item, 'topic');
    $('#mnemonic-title').textContent = pick(item, 'title');
    $('#mnemonic-phrase').textContent = pick(item, 'phrase');
    $('#mnemonic-explain').textContent = pick(item, 'explain');
    $('#mnemonic-card').classList.toggle('flipped', state.mnemonicFlipped);
    $('.mnemonic-front').setAttribute('aria-hidden', String(state.mnemonicFlipped));
    $('.mnemonic-back').setAttribute('aria-hidden', String(!state.mnemonicFlipped));
    $('#mnemonic-card').setAttribute('aria-label', state.mnemonicFlipped
      ? choose(`翻回正面：${pick(item, 'title')}`, `Flip back: ${pick(item, 'title')}`)
      : choose(`点击查看“${pick(item, 'title')}”的解释`, `Read the explanation for “${pick(item, 'title')}”`));
    $('#mnemonic-card').setAttribute('aria-pressed', String(state.mnemonicFlipped));
    $('#mnemonic-flip').textContent = state.mnemonicFlipped ? choose('翻回正面', 'Flip back') : choose('翻面看解释', 'Flip for explanation');
    $('#mnemonic-open').hidden = !(item.linkType && item.linkId);
    $('#mnemonic-open').textContent = `${choose('打开对应档案', 'Open linked profile')} ↗`;
  }
  function renderMnemonicGrid() {
    const list = DATA.mnemonics || [];
    $('#mnemonic-grid').innerHTML = list.length ? list.map((item, index) => `<button class="mnemonic-chip ${index === state.mnemonicIndex ? 'active' : ''}" type="button" data-open-mnemonic="${index}"><span>${escapeHTML(pick(item, 'topic'))}</span><h4>${escapeHTML(pick(item, 'title'))}</h4><p>${escapeHTML(pick(item, 'phrase'))}</p></button>`).join('') : emptyContent(choose('助记卡没有载入。', 'Memory cards did not load.'));
  }
  function wishDay() {
    return Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  }
  function renderStarWish() {
    const wishes = DATA.starWishes || [];
    if (!wishes.length) { $('#wish-text').textContent = choose('今日星愿未能载入。', 'Today’s wish could not load.'); $('#wish-source').textContent = ''; return; }
    const index = ((wishDay() + state.wishOffset) % wishes.length + wishes.length) % wishes.length;
    const wish = wishes[index];
    $('#wish-text').textContent = pick(wish, 'text');
    $('#wish-source').textContent = pick(wish, 'source');
    $('#wish-title').textContent = choose('今日星愿', 'Today’s star wish');
  }
  function openStarWish(id) {
    const wishes = DATA.starWishes || [];
    const index = wishes.findIndex(item => item.id === id);
    if (index >= 0) state.wishOffset = index - wishDay();
    renderStarWish();
    section('mnemonics');
  }
  function renderMnemonics() { renderMnemonicDeck(); renderMnemonicGrid(); renderStarWish(); }
  function openMnemonic(index, scroll = true) {
    state.mnemonicIndex = Number.isFinite(index) ? index : 0;
    state.mnemonicFlipped = false;
    renderMnemonicDeck();
    renderMnemonicGrid();
    if (scroll) section('mnemonics');
  }
  function openMnemonicLink() {
    const item = (DATA.mnemonics || [])[state.mnemonicIndex];
    if (!item?.linkType || !item?.linkId) { toast(choose('这张卡片没有关联档案。', 'This card has no linked profile.')); return; }
    if (item.linkType === 'photo') { navigate('photo', item.linkId); return; }
    navigate(item.linkType, item.linkId);
  }
  async function copyStarWish() {
    const text = $('#wish-text').textContent || '';
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); toast(choose('今日星愿已复制。', 'Today’s wish copied.')); }
      else throw new Error('clipboard');
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.appendChild(area); area.select();
      try { document.execCommand('copy'); toast(choose('今日星愿已复制。', 'Today’s wish copied.')); }
      catch (fallbackError) { toast(choose('复制失败，请手动选择文字。', 'Copy failed; please select the text manually.')); }
      area.remove();
    }
  }

  function renderCulture() {
    if (!DATA.cultures.length) { $('#culture-panel').innerHTML = emptyContent(); return; }
    const culture = byId(DATA.cultures, state.culture) || DATA.cultures[0];
    state.culture = culture.id;
    $('#culture-tabs').innerHTML = DATA.cultures.map(item => `<button type="button" role="tab" aria-selected="${item.id === state.culture}" class="${item.id === state.culture ? 'active' : ''}" data-culture="${item.id}">${escapeHTML(pick(item, 'name'))}</button>`).join('');
    const counterparts = LIZZ.language === 'en' && culture.counterpartsEn ? culture.counterpartsEn : culture.counterparts;
    $('#culture-panel').innerHTML = `<div class="culture-visual"><span class="culture-region">${escapeHTML(pick(culture, 'region'))}</span><h3>${escapeHTML(pick(culture, 'name'))}</h3><p>${escapeHTML(pick(culture, 'subtitle'))}</p></div><article class="culture-story"><p class="mini-label">A CULTURAL PERSPECTIVE</p><h4>${escapeHTML(pick(culture, 'title'))}</h4><p>${escapeHTML(pick(culture, 'story'))}</p><div class="culture-meaning"><strong>${choose('文化寓意', 'Cultural meaning')}</strong><br>${escapeHTML(pick(culture, 'meaning'))}</div><div class="counterpart-list">${counterparts.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</div><p class="fine-print">${escapeHTML(pick(culture, 'note'))}</p></article>`;
    LIZZ_A11Y.enhanceTabs($('#culture-tabs'), 'culture-panel');
  }

  /* 物理实验 */
  const labRenderers = {
    spectrum: updateSpectrum,
    evolution: updateEvolution,
    distance: updateDistance,
    gravity: updateGravity,
    hr: updateHR,
    kepler: updateKepler,
    magnitude: updateMagnitude,
    telescope: updateTelescope
  };
  function selectLab(id) {
    if (!$(`#lab-${id}`)) return;
    state.lab = id;
    $$('#lab-tabs button').forEach(button => {
      const active = button.dataset.lab === id;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    $$('.lab-panel').forEach(panel => { const active = panel.id === `lab-${id}`; panel.hidden = !active; panel.classList.toggle('active', active); });
    LIZZ_A11Y.enhanceTabs($('#lab-tabs'));
    labRenderers[id]?.();
    LIZZ_LABS.refresh(id);
    renderLabConnections(id);
  }
  function wavelengthRGB(wavelength) {
    let r = 0, g = 0, b = 0;
    if (wavelength >= 380 && wavelength < 440) { r = -(wavelength - 440) / 60; b = 1; }
    else if (wavelength < 490) { g = (wavelength - 440) / 50; b = 1; }
    else if (wavelength < 510) { g = 1; b = -(wavelength - 510) / 20; }
    else if (wavelength < 580) { r = (wavelength - 510) / 70; g = 1; }
    else if (wavelength < 645) { r = 1; g = -(wavelength - 645) / 65; }
    else if (wavelength <= 750) { r = 1; }
    return [r, g, b].map(value => Math.round(Math.pow(Math.max(0, value), .8) * 255));
  }
  function updateSpectrum() {
    const temperature = Number($('#temperature').value); const velocity = Number($('#radial-velocity').value);
    $('#temperature-value').textContent = `${temperature} K`; $('#velocity-value').textContent = `${velocity > 0 ? '+' : ''}${velocity} km/s`;
    $('#wien-peak').textContent = `${Math.round(A.wienPeak(temperature))} nm`;
    $('#h-alpha-shift').textContent = `${A.dopplerWavelength(656.3, velocity).toFixed(2)} nm`;
    $('#spectrum-class').textContent = LIZZ.language === 'en' ? (temperature < 3700 ? 'Orange-red' : temperature < 5200 ? 'Orange-yellow' : temperature < 6100 ? 'Yellow-white' : temperature < 7600 ? 'White' : 'Blue-white') : (temperature < 3700 ? '橙红色' : temperature < 5200 ? '橙黄色' : temperature < 6100 ? '黄白色' : temperature < 7600 ? '黄白至白色' : '蓝白色');
    const c = $('#spectrum-canvas'); const ctx = c.getContext('2d'); if (!ctx) return;
    ctx.fillStyle = '#05080e'; ctx.fillRect(0, 0, c.width, c.height);
    for (let x = 0; x < c.width; x += 2) { const wavelength = 380 + x / c.width * 370; const rgb = wavelengthRGB(wavelength); const exponent = 1.4388e7 / (wavelength * temperature); const intensity = Math.min(1, 5 / Math.max(1, exponent)); const factor = .38 + .62 * intensity; ctx.fillStyle = `rgb(${rgb.map(value => Math.round(value * factor)).join(',')})`; ctx.fillRect(x, 42, 2, 175); }
    [{ wave: 393.4, label: 'Ca II K' }, { wave: 396.8, label: 'Ca II H' }, { wave: 430.4, label: 'G band' }, { wave: 486.1, label: 'Hβ' }, { wave: 517.3, label: 'Mg I' }, { wave: 589.3, label: 'Na I' }, { wave: 656.3, label: 'Hα' }].forEach(line => { const observed = A.dopplerWavelength(line.wave, velocity); const x = (observed - 380) / 370 * c.width; if (x < 0 || x > c.width) return; ctx.fillStyle = 'rgba(0,0,0,.84)'; ctx.fillRect(x - 1.4, 42, 2.8, 175); ctx.fillStyle = '#d1d9e5'; ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(line.label, x, 246); });
    ctx.textAlign = 'left';
  }
  function updateEvolution() {
    const mass = Number($('#stellar-mass').value); const lifetime = A.mainSequenceLifetime(mass);
    $('#mass-value').textContent = `${mass.toFixed(1)} M☉`; $('#lifetime-value').textContent = lifetime >= 1 ? choose(`约 ${formatNumber(lifetime)} 十亿年`, `≈ ${formatNumber(lifetime)} billion years`) : choose(`约 ${formatNumber(lifetime * 1000)} 百万年`, `≈ ${formatNumber(lifetime * 1000)} million years`);
    const massive = mass >= 8;
    const nodes = massive ? (LIZZ.language === 'en' ? ['Molecular cloud', 'Protostar', 'Massive main sequence', 'Red supergiant', 'Core-collapse supernova', mass >= 20 ? 'Neutron star or black hole' : 'Neutron star'] : ['分子云', '原恒星', '大质量主序星', '红超巨星', '核心坍缩超新星', mass >= 20 ? '中子星或黑洞' : '中子星']) : (LIZZ.language === 'en' ? ['Molecular cloud', 'Protostar', 'Main sequence', 'Red giant', 'Planetary nebula', 'White dwarf'] : ['分子云', '原恒星', '主序星', '红巨星', '行星状星云', '白矮星']);
    $('#evolution-path').textContent = massive ? choose('大质量恒星典型路径', 'Typical massive-star path') : choose('低至中等质量恒星典型路径', 'Typical low- to intermediate-mass path');
    $('#evolution-description').textContent = massive ? choose('大质量恒星燃烧迅速，最终核心坍缩；残骸取决于初始质量、质量损失和双星相互作用等因素。', 'Massive stars evolve rapidly and collapse at the core. The remnant depends on mass loss, initial mass and possible binary interaction.') : choose('这类恒星较慢消耗氢，抛射外层后留下逐渐冷却的白矮星。此模型不考虑特殊双星演化。', 'These stars consume hydrogen slowly, shed their envelopes and leave cooling white dwarfs. Exotic binary evolution is not modelled.');
    $('#evolution-track').innerHTML = nodes.map((node, index) => `<div class="evolution-node"><span class="evolution-orb"></span><span>${node}</span></div>`).join('');
  }
  function updateDistance() {
    const parallax = Number($('#parallax').value); const distance = A.parallaxDistance(parallax); const lightYears = distance * 3.26156;
    $('#parallax-value').textContent = `${parallax} mas`; $('#distance-pc').textContent = `${formatNumber(distance)} pc`; $('#distance-ly').textContent = `${formatNumber(lightYears)} ${choose('光年', 'ly')}`; $('#light-time').textContent = `${formatNumber(lightYears)} ${choose('年', 'years')}`;
  }
  function updateGravity() {
    const ratio = Number($('#mass-ratio').value); const eccentricity = Number($('#eccentricity').value); const radiusTwo = 1.55; const radiusOne = radiusTwo / ratio; const stage = $('#binary-stage');
    stage.style.setProperty('--radius-one', radiusOne.toFixed(2)); stage.style.setProperty('--radius-two', radiusTwo.toFixed(2)); stage.style.setProperty('--orbit-y', (1 - eccentricity * .65).toFixed(2));
    $('.orbit-one', stage).style.width = `${150 * radiusOne}px`; $('.orbit-two', stage).style.width = `${150 * radiusTwo}px`; $('#mass-ratio-value').textContent = `${ratio.toFixed(1)} : 1`; $('#eccentricity-value').textContent = eccentricity.toFixed(1);
    $('#gravity-description').textContent = ratio === 1 ? choose('两星质量相同，示意轨道半径相同；它们始终位于共同质心两侧。', 'Equal masses produce equal schematic orbital radii; both stars remain opposite the barycentre.') : choose(`主星质量为伴星的 ${ratio.toFixed(1)} 倍，因此主星轨道半径约为伴星的 ${(1 / ratio).toFixed(2)} 倍。`, `The primary is ${ratio.toFixed(1)} times as massive, so its orbital radius is ${(1 / ratio).toFixed(2)} times the secondary’s.`);
  }
  function updateKepler() {
    const a = Number($('#orbit-distance').value); const mass = Number($('#orbit-mass').value); const period = A.keplerPeriod(a, mass);
    $('#orbit-distance-value').textContent = `${a.toFixed(1)} AU`; $('#orbit-mass-value').textContent = `${mass.toFixed(1)} M☉`; $('#kepler-period').textContent = `${formatNumber(period)} ${choose('年', 'years')}`; $('#kepler-days').textContent = `${formatNumber(period * 365.25, 1)} ${choose('天', 'days')}`;
    const orbitScale = Math.max(.35, Math.min(1, a / 10));
    $('#orbit-demo-planet').style.setProperty('--orbit-scale', orbitScale);
    $('#orbit-demo-planet').parentElement.style.setProperty('--orbit-scale', orbitScale);
  }
  function updateMagnitude() {
    const m = Number($('#apparent-mag').value); const mAbs = Number($('#absolute-mag').value); const d = A.distanceFromModulus(m, mAbs);
    $('#apparent-mag-value').textContent = m.toFixed(1); $('#absolute-mag-value').textContent = mAbs.toFixed(1); $('#modulus-value').textContent = (m - mAbs).toFixed(1); $('#modulus-pc').textContent = `${formatNumber(d)} pc`; $('#modulus-ly').textContent = `${formatNumber(d * 3.26156)} ${choose('光年', 'ly')}`;
    $('#distance-modulus-visual').style.setProperty('--distance-scale', Math.min(1, Math.max(.1, (m - mAbs + 2) / 25)));
  }
  function updateTelescope() {
    const aperture = Number($('#telescope-aperture').value);
    $('#telescope-aperture-value').textContent = `${aperture} mm`; $('#light-grasp-value').textContent = `${formatNumber(A.lightGrasp(aperture))}×`; $('#resolution-value').textContent = `${A.dawesResolution(aperture).toFixed(2)}″`;
    $('#telescope-visual').style.setProperty('--aperture-scale', aperture / 100);
  }
  function updateHR() {
    const temperature = Number($('#hr-temperature').value);
    const logLuminosity = Number($('#hr-luminosity').value);
    const luminosity = 10 ** logLuminosity;
    $('#hr-temperature-value').textContent = `${formatNumber(temperature, 0)} K`;
    $('#hr-luminosity-value').textContent = `${formatNumber(luminosity)} L☉`;
    renderHRDiagram(true);
  }
  const hrStars = [
    { id: 'rigel', name: '参宿七', nameEn: 'Rigel', temp: 12100, luminosity: 120000 }, { id: 'spica', name: '角宿一', nameEn: 'Spica', temp: 25300, luminosity: 20500 },
    { id: 'deneb', name: '天津四', nameEn: 'Deneb', temp: 8525, luminosity: 196000 }, { id: 'betelgeuse', name: '参宿四', nameEn: 'Betelgeuse', temp: 3500, luminosity: 90000 },
    { id: 'antares', name: '心宿二', nameEn: 'Antares', temp: 3660, luminosity: 75000 }, { id: 'polaris', name: '勾陈一', nameEn: 'Polaris', temp: 6015, luminosity: 1260 },
    { id: 'aldebaran', name: '毕宿五', nameEn: 'Aldebaran', temp: 3910, luminosity: 439 }, { id: 'arcturus', name: '大角星', nameEn: 'Arcturus', temp: 4286, luminosity: 170 },
    { id: 'pollux', name: '北河三', nameEn: 'Pollux', temp: 4665, luminosity: 43 }, { id: 'vega', name: '织女星', nameEn: 'Vega', temp: 9600, luminosity: 40 },
    { id: 'sirius', name: '天狼星', nameEn: 'Sirius', temp: 9940, luminosity: 25 }, { id: 'sirius-b', name: '天狼星 B', nameEn: 'Sirius B', temp: 25000, luminosity: .026 },
    { id: 'altair', name: '牛郎星', nameEn: 'Altair', temp: 7550, luminosity: 10.6 }
  ];
  function renderHRDiagram(showProbeDetail = false) {
    const svg = $('#hr-diagram');
    const left = 92; const right = 836; const top = 40; const bottom = 486;
    const xFor = temp => left + (Math.log10(40000) - Math.log10(temp)) / (Math.log10(40000) - Math.log10(2500)) * (right - left);
    const yFor = lum => bottom - (Math.log10(lum) + 3) / 9 * (bottom - top);
    const grid = [-2, 0, 2, 4, 6].map(exponent => { const y = yFor(10 ** exponent); return `<g><line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#332940" stroke-width="1"/><text x="${left - 14}" y="${y + 4}" text-anchor="end" fill="#9b90aa" font-size="12">10^${exponent}</text></g>`; }).join('');
    const verticals = [30000, 10000, 6000, 4000, 3000].map(temp => `<g><line x1="${xFor(temp)}" y1="${top}" x2="${xFor(temp)}" y2="${bottom}" stroke="#2b2238"/><text x="${xFor(temp)}" y="${bottom + 26}" text-anchor="middle" fill="#8d8299" font-size="11">${temp >= 10000 ? `${temp / 1000}k` : temp}</text></g>`).join('');
    const sequence = `<path d="M${xFor(28000)},${yFor(60000)} L${xFor(10000)},${yFor(100)} L${xFor(6000)},${yFor(1.2)} L${xFor(3200)},${yFor(.02)}" fill="none" stroke="#6f5f8c" stroke-opacity=".35" stroke-width="14"/>`;
    const occupied = [{ x: xFor(9000) - 30, y: yFor(30000) - 30, w: 120, h: 40 }, { x: left, y: bottom + 40, w: right - left, h: 48 }];
    const overlaps = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    const candidates = [[16, -12, 'start'], [-16, -12, 'end'], [0, -24, 'middle'], [0, 24, 'middle'], [18, 20, 'start'], [-18, 20, 'end'], [22, 0, 'start'], [-22, 0, 'end']];
    const labels = [];
    const ordered = [...hrStars].sort((a, b) => yFor(a.luminosity) - yFor(b.luminosity));
    const marks = ordered.map(star => {
      const x = xFor(star.temp); const y = yFor(star.luminosity); const text = pick(star, 'name'); const width = Math.max(34, text.length * 14 + 8); const height = 20;
      let chosen = null;
      for (const [dx, dy, anchor] of candidates) {
        const box = { x: anchor === 'start' ? x + dx : anchor === 'end' ? x + dx - width : x + dx - width / 2, y: y + dy - 15, w: width, h: height };
        if (box.x < left + 2 || box.x + box.w > right - 2 || box.y < top + 2 || box.y + box.h > bottom - 2) continue;
        if (occupied.some(item => overlaps(box, item))) continue;
        chosen = { dx, dy, anchor, box }; break;
      }
      if (!chosen) return { star, x, y, text, label: '' };
      occupied.push(chosen.box);
      const tx = chosen.anchor === 'start' ? x + chosen.dx + 4 : chosen.anchor === 'end' ? x + chosen.dx - 4 : x + chosen.dx;
      labels.push(`<line x1="${x}" y1="${y}" x2="${chosen.anchor === 'start' ? tx - 4 : chosen.anchor === 'end' ? tx + 4 : tx}" y2="${y + chosen.dy}" stroke="#7a6b90" stroke-opacity=".7" stroke-width=".8"/><text x="${tx}" y="${y + chosen.dy + 4}" text-anchor="${chosen.anchor}" fill="#ddd3e5" font-size="13" stroke="#0d0a18" stroke-width="3" paint-order="stroke">${escapeHTML(text)}</text>`);
      return { star, x, y, text, label: '' };
    });
    const dots = marks.map(({ star, x, y }) => `<g class="hr-star" data-hr-star="${star.id}" tabindex="0" role="button" aria-label="${escapeHTML(pick(star, 'name'))}，${formatNumber(star.temp)} K"><circle cx="${x}" cy="${y}" r="3.5" fill="#0d0a18"/><circle cx="${x}" cy="${y}" r="6.5" fill="${star.temp > 10000 ? '#b4d0ff' : star.temp > 7000 ? '#edf3ff' : star.temp > 5500 ? '#ffe5b0' : '#e79a67'}"/><title>${escapeHTML(pick(star, 'name'))} · ${formatNumber(star.temp)} K</title></g>`).join('');
    const probeTemperature = Number($('#hr-temperature').value);
    const probeLogLuminosity = Number($('#hr-luminosity').value);
    const probeLuminosity = 10 ** probeLogLuminosity;
    const probeX = xFor(probeTemperature); const probeY = yFor(probeLuminosity);
    const baseline = LIZZ_LABS.baselineValues('hr');
    const baselineX = xFor(baseline['hr-temperature']); const baselineY = yFor(10 ** baseline['hr-luminosity']);
    const probeMarker = `<g class="hr-probe-marker" aria-hidden="true"><circle cx="${baselineX}" cy="${baselineY}" r="8" fill="none" stroke="#8d8299" stroke-width="1.2" stroke-dasharray="2 2"/><path d="M${probeX} ${probeY - 8} L${probeX + 8} ${probeY} L${probeX} ${probeY + 8} L${probeX - 8} ${probeY} Z" fill="#78d6ca" stroke="#061016" stroke-width="1.5"/><title>${choose('教学探针', 'Teaching probe')} · ${formatNumber(probeTemperature, 0)} K · ${formatNumber(probeLuminosity)} L☉</title></g>`;
    svg.innerHTML = `${grid}${verticals}${sequence}<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="#675b78"/><line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="#675b78"/><text x="${xFor(22000)}" y="${yFor(140000)}" fill="#7d6e94" font-size="12" transform="rotate(18 ${xFor(22000)} ${yFor(140000)})">${choose('主序带', 'Main sequence')}</text>${dots}${probeMarker}${labels.join('')}<text x="${(left + right) / 2}" y="${bottom + 50}" text-anchor="middle" fill="#9b90aa" font-size="13">${choose('表面温度（K）· 左热右冷', 'Surface temperature (K) · hot left, cool right')}</text><text x="26" y="${(top + bottom) / 2}" text-anchor="middle" fill="#9b90aa" font-size="12" transform="rotate(-90 26 ${(top + bottom) / 2})">${choose('光度（太阳 = 1）', 'Luminosity (Sun = 1)')}</text>`;
    $$('.hr-star', svg).forEach(node => { const activate = () => { const star = byId(hrStars, node.dataset.hrStar); const linked = byId(DATA.stars, star.id); $('#hr-detail').innerHTML = `<p class="mini-label">SELECTED STAR</p><h4>${pick(star, 'name')}</h4><strong>${formatNumber(star.temp)} K</strong><p>${choose(`光度约为太阳的 ${formatNumber(star.luminosity)} 倍。`, `Luminosity is about ${formatNumber(star.luminosity)} times the Sun’s.`)}</p>${linked ? `<button class="text-button" data-open-star="${star.id}">${choose('打开恒星档案', 'Open star profile')}</button>` : `<p class="fine-print">${choose('代表值用于分区示意，未收录独立恒星档案。', 'Representative values illustrate this region; no separate star profile is included.')}</p>`}`; }; node.addEventListener('click', activate); node.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); } }); });
    if (showProbeDetail) {
      $('#hr-detail').innerHTML = `<p class="mini-label">TEACHING PROBE</p><h4>${choose('当前教学探针', 'Current teaching probe')}</h4><strong>${formatNumber(probeTemperature, 0)} K · ${formatNumber(probeLuminosity)} L☉</strong><p>${choose(`光度对数值 log₁₀(L/L☉) = ${probeLogLuminosity.toFixed(1)}。此点由输入生成，不是真实恒星档案。`, `log₁₀(L/L☉) = ${probeLogLuminosity.toFixed(1)}. This point is generated from the inputs; it is not a real star profile.`)}</p>`;
    } else {
      $('.hr-star', svg)?.dispatchEvent(new Event('click'));
    }
  }

  /* 五级课程：分层正文、先修、练习与逐课测验 */
  const abilityDimensions = [
    ['recognize', '识别', 'Recognize'], ['locate', '定位', 'Locate'],
    ['explain', '解释', 'Explain'], ['transfer', '迁移', 'Transfer']
  ];
  function lessonAbility(lessonId) { return DATA.learningMap.lessonAbilities.find(item => item.lessonId === lessonId); }
  function renderLessonAbilities(lesson) {
    const map = lessonAbility(lesson.id);
    if (!map) return '';
    return `<section class="ability-ladder" aria-labelledby="lesson-ability-title"><div class="ability-section-heading"><p class="mini-label">FOUR-STEP ABILITY LADDER</p><h4 id="lesson-ability-title">${choose('本课能力阶梯', 'This lesson’s ability ladder')}</h4><p>${choose('等级表示课程训练强度，不等于个人已掌握。请用实践任务与测验留下证据。', 'Ratings describe lesson training intensity, not personal mastery. Use the practical task and quiz to gather evidence.')}</p></div><div class="ability-step-grid">${abilityDimensions.map(([key, zh, en], index) => `<article style="--ability-strength:${map[key] / 4 * 100}%"><span>0${index + 1} · ${choose(zh, en)}</span><strong>${choose('训练', 'Training')} ${map[key]} / 4</strong><p>${escapeHTML(LIZZ.language === 'en' ? map.evidence[`${key}En`] : map.evidence[key])}</p></article>`).join('')}</div></section>`;
  }
  function renderLearningRecommendation() {
    const lessons = DATA.lessons.filter(item => item.level === state.path).sort((a, b) => a.order - b.order);
    const history = readStore('quizHistory', []);
    const incomplete = lessons.filter(item => !state.progress.has(item.id));
    const review = incomplete.find(lesson => history.some(item => item.lessonId === lesson.id && item.wrongQuestionIds?.length));
    const next = review || incomplete[0];
    const attempts = history.filter(item => lessons.some(lesson => lesson.id === item.lessonId));
    const correct = attempts.reduce((sum, item) => sum + item.score, 0);
    const total = attempts.reduce((sum, item) => sum + item.total, 0);
    $('#learning-metrics').innerHTML = `<span>${choose('课程完成', 'Lessons complete')} <strong>${lessons.length - incomplete.length} / ${lessons.length}</strong></span><span>${choose('测验正确率', 'Quiz accuracy')} <strong>${total ? Math.round(correct / total * 100) : '—'}${total ? '%' : ''}</strong></span><span>${choose('待复习课次', 'Lessons to review')} <strong>${new Set(history.filter(item => item.wrongQuestionIds?.length).map(item => item.lessonId)).size}</strong></span>`;
    $('#learning-recommendation').innerHTML = next
      ? `<p class="mini-label">${review ? 'REVIEW FIRST' : 'NEXT SMALL STEP'}</p><h4>${review ? choose('先回到错题所在的课', 'Return to the lesson with missed questions') : choose('从下一小节继续', 'Continue with the next small step')}</h4><p>${escapeHTML(`${next.id} · ${pick(next, 'title')}`)}</p><button class="button button-primary" type="button" data-open-lesson="${next.id}">${review ? choose('复习并重做测验', 'Review and retry the quiz') : choose('打开这一课', 'Open this lesson')}</button>`
      : `<p class="mini-label">PATH COMPLETE</p><h4>${choose('本路线课程已全部完成', 'All lessons in this path are complete')}</h4><p>${choose('用观测护照记录独立应用，或切换到另一条路线。', 'Record independent application in your observing passport or choose another path.')}</p>`;
  }
  function renderPassport() {
    const records = readStore('abilities', []);
    const observations = readStore('observations', []);
    const skills = DATA.learningMap.passportSkills || [];
    $('#passport-summary').textContent = choose(`${records.filter(item => item.level > 0).length} / ${skills.length} 项已自评`, `${records.filter(item => item.level > 0).length} / ${skills.length} self-assessed`);
    $('#passport-grid').innerHTML = skills.length ? skills.map(skill => {
      const record = byId(records, skill.id);
      const level = record?.level || 0;
      const descriptor = skill.levels.find(item => item.level === level);
      const descriptorId = `passport-${skill.id}-descriptor`;
      const linked = observations.filter(item => item.abilityIds?.includes(skill.id) || record?.evidenceIds?.includes(String(item.id))).slice(0, 3);
      return `<article class="passport-skill"><div class="passport-skill-heading"><span>${choose('能力护照', 'Passport')} · ${level} / 4</span><h4>${escapeHTML(pick(skill, 'name'))}</h4><p>${escapeHTML(pick(skill, 'description'))}</p></div><div class="ability-levels" role="group" aria-label="${escapeHTML(pick(skill, 'name'))} ${choose('自评等级', 'self-assessment level')}" aria-describedby="${descriptorId}">${[0, 1, 2, 3, 4].map(value => `<button type="button" class="${level === value ? 'active' : ''}" aria-pressed="${level === value}" data-ability-skill="${skill.id}" data-ability-level="${value}" aria-label="${choose('等级', 'Level')} ${value}">${value}</button>`).join('')}</div><p class="passport-descriptor" id="${descriptorId}" aria-live="polite">${descriptor ? `<strong>${escapeHTML(pick(descriptor, 'name'))}</strong> · ${escapeHTML(pick(descriptor, 'description'))}` : choose('尚未自评。选择等级后会显示对应的行为描述。', 'Not self-assessed. Choose a level to see its behavioural description.')}</p><label class="passport-evidence">${choose('证据编号（观测或计划 ID，可留空）', 'Evidence IDs (observation or plan IDs; optional)')}<input type="text" value="${escapeHTML((record?.evidenceIds || []).join(', '))}" data-ability-evidence="${skill.id}" placeholder="observation-1, plan-2" maxlength="500" autocomplete="off" spellcheck="false"></label>${linked.length ? `<div class="passport-linked-evidence"><span>${choose('关联观测记录', 'Linked observations')}</span>${linked.map(item => `<button class="text-button" type="button" data-review-observation="${escapeHTML(item.id)}">${escapeHTML(item.date)} · ${escapeHTML(item.target)}</button>`).join('')}</div>` : ''}<p class="fine-print">${choose('自评不是能力认证；只有可复核的记录才应列为证据。', 'Self-assessment is not certification; list only evidence that can be checked.')}</p></article>`;
    }).join('') : emptyContent();
  }
  function setAbilityLevel(skillId, level) {
    if (!byId(DATA.learningMap.passportSkills, skillId) || !Number.isInteger(level) || level < 0 || level > 4) return;
    const records = readStore('abilities', []);
    const existing = byId(records, skillId);
    const next = { id: skillId, level, evidenceIds: existing?.evidenceIds || [], updatedAt: new Date().toISOString() };
    const updated = existing ? records.map(item => item.id === skillId ? next : item) : [...records, next];
    if (writeStore('abilities', updated)) {
      renderPassport();
      $(`[data-ability-skill="${skillId}"][data-ability-level="${level}"]`)?.focus();
      toast(choose('能力自评已保存在本机。', 'Ability self-assessment saved on this device.'));
    }
  }
  function saveAbilityEvidence(skillId, value) {
    const records = readStore('abilities', []);
    const existing = byId(records, skillId);
    if (!existing) { toast(choose('请先选择自评等级，再添加证据。', 'Choose a self-assessment level before adding evidence.')); renderPassport(); return; }
    const evidenceIds = [...new Set(value.split(/[,，\s]+/).map(item => item.trim()).filter(Boolean))].slice(0, 50);
    const updated = records.map(item => item.id === skillId ? { ...item, evidenceIds, updatedAt: new Date().toISOString() } : item);
    if (writeStore('abilities', updated)) toast(choose('证据编号已更新。', 'Evidence IDs updated.'));
  }
  function renderLabConnections(id) {
    const copy = $(`#lab-${id} .lab-copy`);
    const map = DATA.learningMap.labAbilities.find(item => item.labId === id);
    if (!copy || !map) return;
    let node = $('.lab-connections', copy);
    if (!node) { node = document.createElement('div'); node.className = 'lab-connections'; copy.appendChild(node); }
    const lessons = map.lessonIds.map(lessonId => byId(DATA.lessons, lessonId)).filter(Boolean);
    const abilities = map.abilityIds.map(abilityId => byId(DATA.learningMap.passportSkills, abilityId)).filter(Boolean);
    node.innerHTML = `<p class="mini-label">LESSON ↔ LAB</p><h4>${choose('从实验回到课程', 'From lab back to lessons')}</h4><p>${choose('训练能力', 'Abilities practised')}：${abilities.map(item => escapeHTML(pick(item, 'name'))).join('、') || '—'}</p><div class="related-chips">${lessons.map(item => `<button type="button" data-open-lesson="${item.id}">${item.id} · ${escapeHTML(pick(item, 'title'))}</button>`).join('') || `<span>${choose('暂无直接关联课程。', 'No directly linked lessons.')}</span>`}</div>`;
  }
  function renderPathTabs() {
    $('#path-tabs').innerHTML = DATA.lessonLevels.map(level => `<button class="${state.path === level.id ? 'active' : ''}" data-path="${level.id}" type="button" role="tab" aria-selected="${state.path === level.id}">${escapeHTML(pick(level, 'name'))}</button>`).join('');
    LIZZ_A11Y.enhanceTabs($('#path-tabs'), 'lesson-detail');
  }
  function renderLessons() {
    const lessons = DATA.lessons.filter(item => item.level === state.path).sort((a, b) => a.order - b.order);
    const level = byId(DATA.lessonLevels, state.path) || DATA.lessonLevels[0];
    if (level) $('#level-intro').innerHTML = `<h3>${escapeHTML(pick(level, 'subtitle'))}</h3><p>${escapeHTML(pick(level, 'description'))}</p>`;
    const complete = lessons.filter(item => state.progress.has(item.id)).length;
    $('#learning-progress-text').textContent = `${complete} / ${lessons.length}`;
    $('#learning-progress-bar').style.width = `${lessons.length ? complete / lessons.length * 100 : 0}%`;
    $('#learning-progress').setAttribute('aria-valuemax', String(lessons.length));
    $('#learning-progress').setAttribute('aria-valuenow', String(complete));
    $('#learning-progress').setAttribute('aria-valuetext', `${complete} / ${lessons.length}`);
    renderPathTabs();
    $('#lesson-list').innerHTML = lessons.length ? lessons.map(lesson => {
      const done = state.progress.has(lesson.id);
      const locked = (lesson.prerequisites || []).filter(id => !state.progress.has(id));
      return `<article class="lesson-item ${done ? 'completed' : ''}"><button class="lesson-check" type="button" data-complete-lesson="${lesson.id}" aria-label="${done ? choose('标记未完成', 'Mark incomplete') : choose('标记完成', 'Mark complete')}">${done ? '✓' : ''}</button><button class="lesson-open" type="button" data-open-lesson="${lesson.id}"><h4>${lesson.id} · ${escapeHTML(pick(lesson, 'title'))}</h4><p>${escapeHTML(pick(lesson, 'summary'))}</p>${locked.length ? `<small>${choose(`建议先完成 ${locked.join('、')}`, `Recommended first: ${locked.join(', ')}`)}</small>` : ''}</button><span>${escapeHTML(pick(lesson, 'duration'))}</span></article>`;
    }).join('') : emptyContent();
    renderLearningRecommendation();
  }
  function currentQuiz(lesson) { return LIZZ.language === 'en' && lesson.quizEn?.length ? lesson.quizEn : lesson.quiz || []; }
  function renderLessonQuiz(lesson) {
    const quiz = currentQuiz(lesson);
    return `<section class="lesson-quiz"><p class="mini-label">KNOWLEDGE CHECK</p><h3>${choose('用问题检查是否真正理解', 'Check your understanding')}</h3>${quiz.map((item, qIndex) => `<fieldset class="lesson-question" data-question="${qIndex}"><legend>${qIndex + 1}. ${escapeHTML(item.question)}</legend><div class="quiz-options">${item.options.map((option, index) => `<button class="quiz-option" type="button" data-quiz-answer="${index}" data-question-index="${qIndex}">${String.fromCharCode(65 + index)}. ${escapeHTML(option)}</button>`).join('')}</div><div class="question-feedback" aria-live="polite"></div></fieldset>`).join('')}<button class="button button-primary" id="submit-lesson-quiz" type="button">${choose('提交本次测验', 'Finish this knowledge check')}</button><div id="lesson-quiz-result" aria-live="polite"></div></section>`;
  }
  function openLesson(id) {
    const lesson = byId(DATA.lessons, id);
    if (!lesson) { toast(choose('未找到这节课。', 'Lesson not found.')); return; }
    if ($('#star-dialog').open) $('#star-dialog').close();
    if (state.selectedLesson !== id) { state.quizAnswers = {}; state.lessonDepth = document.body.classList.contains('family-mode') ? 'intuitive' : state.lessonDepth; }
    state.selectedLesson = id;
    const level = byId(DATA.lessonLevels, lesson.level);
    const prerequisites = (lesson.prerequisites || []).map(byId.bind(null, DATA.lessons)).filter(Boolean);
    const terms = (lesson.termIds || []).map(byId.bind(null, DATA.glossary)).filter(Boolean);
    const labs = (lesson.labIds || []).filter(lab => $(`#lab-${lab}`));
    const sections = LIZZ.language === 'en' && lesson.sectionsEn ? lesson.sectionsEn : lesson.sections;
    const example = LIZZ.language === 'en' && lesson.exampleEn ? lesson.exampleEn : lesson.example;
    const depthLabels = { intuitive: choose('直觉理解', 'Intuition'), standard: choose('标准学习', 'Standard'), advanced: choose('大学拓展', 'University extension') };
    const body = (sections?.[state.lessonDepth] || []).map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('');
    const next = DATA.lessons[DATA.lessons.indexOf(lesson) + 1];
    $('#lesson-detail').innerHTML = `<header class="lesson-detail-header"><div><p class="mini-label">${lesson.id} · ${escapeHTML(pick(level || {}, 'name'))} · ${escapeHTML(pick(lesson, 'duration'))}</p><h3>${escapeHTML(pick(lesson, 'title'))}</h3><p>${escapeHTML(pick(lesson, 'summary'))}</p></div><button class="button ${state.progress.has(id) ? 'button-ghost' : 'button-primary'}" data-complete-lesson="${id}" type="button">${state.progress.has(id) ? choose('已完成 · 点击撤销', 'Completed · undo') : choose('标记本课完成', 'Mark lesson complete')}</button></header>${renderLessonAbilities(lesson)}<div class="lesson-objectives"><div><h4>${choose('学习目标', 'Learning objectives')}</h4>${listPair(lesson, 'objectives')}</div><div><h4>${choose('先修与继续学习', 'Prerequisites and next steps')}</h4>${prerequisites.length ? `<div class="related-chips">${prerequisites.map(item => `<button data-open-lesson="${item.id}" type="button">${item.id} · ${escapeHTML(pick(item, 'title'))}</button>`).join('')}</div>` : `<p>${choose('无需先修，可以从这里开始。', 'No prerequisites; this is a good place to start.')}</p>`}</div></div><div class="depth-tabs" role="tablist">${Object.entries(depthLabels).map(([key, label]) => `<button class="${state.lessonDepth === key ? 'active' : ''}" data-depth="${key}" type="button" role="tab" aria-selected="${state.lessonDepth === key}">${label}</button>`).join('')}</div><div class="lesson-reading" id="lesson-reading" role="tabpanel">${body}${terms.length ? `<aside class="inline-glossary"><strong>${choose('本课术语 · 点击即可读懂', 'Lesson terms · select to learn')}</strong><div class="related-chips">${terms.map(term => `<button data-open-term="${term.id}" type="button">${escapeHTML(LIZZ.language === 'en' ? term.en : term.term)}</button>`).join('')}</div></aside>` : ''}</div><div class="lesson-practice"><section><p class="mini-label">WORKED EXAMPLE</p><h4>${escapeHTML(example?.question || '')}</h4><p>${escapeHTML(example?.solution || '')}</p></section><section><p class="mini-label">OBSERVE & PRACTISE</p><h4>${choose('把知识带出页面', 'Take knowledge beyond the page')}</h4><p>${escapeHTML(pick(lesson, 'task'))}</p>${labs.length ? `<div class="related-chips">${labs.map(lab => `<button data-open-lab="${lab}" type="button">${choose('打开关联实验', 'Open related lab')} · ${lab}</button>`).join('')}</div>` : ''}</section></div>${renderLessonQuiz(lesson)}<footer class="lesson-footer"><p class="fine-print">${choose('资料线索', 'Sources')}：${escapeHTML((lesson.sources || []).join(' · '))}</p>${next ? `<button class="button button-ghost" data-open-lesson="${next.id}" type="button">${choose('下一课', 'Next lesson')} · ${next.id} ${escapeHTML(pick(next, 'title'))} →</button>` : ''}</footer>`;
    $('#lesson-detail').hidden = false;
    LIZZ_A11Y.enhanceTabs($('.depth-tabs'), 'lesson-reading');
    renderLessons();
    section('lesson-detail');
  }
  function toggleLessonComplete(id) {
    const next = new Set(state.progress);
    if (next.has(id)) next.delete(id); else next.add(id);
    if (!writeStore('lizzstar-progress', [...next])) return;
    state.progress = next;
    toast(state.progress.has(id) ? choose('本课已标记完成。', 'Lesson marked complete.') : choose('已撤销完成标记。', 'Completion removed.'));
    renderLessons(); renderPersonal();
    if (state.selectedLesson === id) {
      const button = $(`#lesson-detail [data-complete-lesson="${id}"]`);
      if (button) { button.textContent = state.progress.has(id) ? choose('已完成 · 点击撤销', 'Completed · undo') : choose('标记本课完成', 'Mark lesson complete'); button.classList.toggle('button-primary', !state.progress.has(id)); button.classList.toggle('button-ghost', state.progress.has(id)); }
    }
  }
  function answerLessonQuestion(button) {
    const lesson = byId(DATA.lessons, state.selectedLesson); if (!lesson) return;
    const qIndex = Number(button.dataset.questionIndex); const answer = Number(button.dataset.quizAnswer);
    if (state.quizAnswers[qIndex] !== undefined) return;
    state.quizAnswers[qIndex] = answer;
    const item = currentQuiz(lesson)[qIndex]; const fieldset = button.closest('fieldset');
    $$('.quiz-option', fieldset).forEach((option, index) => { option.disabled = true; if (index === item.answer) option.classList.add('correct'); if (index === answer && answer !== item.answer) option.classList.add('wrong'); });
    $('.question-feedback', fieldset).innerHTML = `<div class="quiz-explanation"><strong>${answer === item.answer ? choose('回答正确', 'Correct') : choose('再想一想', 'Review this concept')}</strong><br>${escapeHTML(item.explanation)}</div>`;
  }
  function submitLessonQuiz() {
    const lesson = byId(DATA.lessons, state.selectedLesson); if (!lesson) return;
    const quiz = currentQuiz(lesson); const answered = Object.keys(state.quizAnswers).length;
    if (answered < quiz.length) { toast(choose(`还有 ${quiz.length - answered} 题未作答。`, `${quiz.length - answered} questions remain unanswered.`)); return; }
    const score = quiz.reduce((sum, item, index) => sum + (state.quizAnswers[index] === item.answer ? 1 : 0), 0);
    const history = readStore('lizzstar-quiz-history', []);
    const wrongQuestionIds = quiz.map((item, index) => state.quizAnswers[index] === item.answer ? -1 : index).filter(index => index >= 0);
    history.unshift({ id: Date.now(), lessonId: lesson.id, score, total: quiz.length, date: new Date().toISOString(), wrongQuestionIds, answers: { ...state.quizAnswers } });
    if (writeStore('lizzstar-quiz-history', history.slice(0, 100))) {
      $('#lesson-quiz-result').innerHTML = `<div class="quiz-result"><strong>${score} / ${quiz.length}</strong><p>${score === quiz.length ? choose('全部正确。试着完成实践任务，让知识真正变成自己的能力。', 'Perfect. Complete the practical task to make the knowledge your own.') : choose('已保存成绩。重读解析和对应术语，再尝试一次会比只记答案更有效。', 'Score saved. Review the explanations and linked terms, then try again.')}</p></div>`;
      renderPersonal();
    }
  }

  /* 可搜索、可双向跳转的双语术语词典 */
  function renderGlossaryCategories() {
    const select = $('#glossary-category'); const current = state.glossaryCategory;
    const categories = [...new Map(DATA.glossary.map(item => [item.category, pick(item, 'category')])).entries()];
    select.innerHTML = `<option value="all">${choose('全部术语', 'All terms')}</option>${categories.map(([id, label]) => `<option value="${escapeHTML(id)}">${escapeHTML(label)}</option>`).join('')}`;
    select.value = current;
  }
  function renderGlossary() {
    const q = state.glossaryQuery.toLowerCase();
    const matches = DATA.glossary.filter(item => (state.glossaryCategory === 'all' || item.category === state.glossaryCategory) && `${item.term}${item.en}${item.abbr}${pick(item, 'simple')}${pick(item, 'definition')}`.toLowerCase().includes(q));
    const visible = matches.slice(0, state.glossaryLimit);
    $('#glossary-count').textContent = choose(`${matches.length} 个术语`, `${matches.length} terms`);
    $('#glossary-grid').innerHTML = visible.length ? visible.map(item => `<button class="term-card" type="button" data-open-term="${item.id}"><span class="term-category">${escapeHTML(pick(item, 'category'))}</span><h4>${escapeHTML(LIZZ.language === 'en' ? item.en : item.term)}</h4><div class="star-latin">${escapeHTML(LIZZ.language === 'en' ? item.term : item.en)} ${item.abbr ? `· ${escapeHTML(item.abbr)}` : ''}</div><p>${escapeHTML(pick(item, 'simple'))}</p><span class="text-button">${choose('完整解释与误区', 'Definition and misconceptions')} ↗</span></button>`).join('') : emptyContent(choose('没有找到术语。试试英文、缩写或更短的关键词。', 'No terms found. Try English, an abbreviation or a shorter query.'));
    $('#glossary-more').hidden = state.glossaryLimit >= matches.length;
  }
  function openTermDialog(id) {
    const item = byId(DATA.glossary, id); if (!item) { toast(choose('未找到这个术语。', 'Term not found.')); return; }
    const related = (item.related || []).map(byId.bind(null, DATA.glossary)).filter(Boolean);
    showDialog(`${dialogHeader(`${pick(item, 'category')} · ${item.abbr || 'LIZZSTAR GLOSSARY'}`, LIZZ.language === 'en' ? item.en : item.term, LIZZ.language === 'en' ? item.term : item.en)}<div class="term-simple">${escapeHTML(pick(item, 'simple'))}</div>${dialogSection(choose('直观类比', 'Intuitive analogy'), `<p>${escapeHTML(pick(item, 'analogy'))}</p>`)}${dialogSection(choose('严格定义', 'Precise definition'), `<p>${escapeHTML(pick(item, 'definition'))}</p>`)}${item.formula || item.unit ? `<div class="formula">${escapeHTML(pick(item, 'formula') || item.formula || '')}<span>${escapeHTML(pick(item, 'unit') || item.unit || '')}</span></div>` : ''}${dialogSection(choose('常见误区', 'Common misconception'), `<p>${escapeHTML(pick(item, 'misconception'))}</p>`)}${related.length ? dialogSection(choose('继续理解相关术语', 'Related terms'), `<div class="related-chips">${related.map(term => `<button data-open-term="${term.id}" type="button">${escapeHTML(LIZZ.language === 'en' ? term.en : term.term)}</button>`).join('')}</div>`) : ''}`);
  }

  /* 名言、浪漫阅读与深空阅读 */
  function renderLibrary() {
    $('#quote-grid').innerHTML = DATA.quotes.length ? DATA.quotes.map(item => `<blockquote class="quote-card" data-quote="${escapeHTML(item.id)}"><p>“${escapeHTML(pick(item, 'text'))}”</p><footer><strong>${escapeHTML(item.author)}</strong><span>${escapeHTML(item.source)}</span></footer><small>${escapeHTML(pick(item, 'note'))}</small></blockquote>`).join('') : emptyContent();
    $('#article-grid').innerHTML = DATA.articles.length ? DATA.articles.map((item, index) => { const paragraphs = LIZZ.language === 'en' && item.paragraphsEn ? item.paragraphsEn : item.paragraphs || []; return `<button class="article-card" type="button" data-open-article="${item.id}"><span class="article-number">${String(index + 1).padStart(2, '0')}</span><p class="mini-label">${escapeHTML(pick(item, 'kicker'))}</p><h4>${escapeHTML(pick(item, 'title'))}</h4><p>${escapeHTML((paragraphs[0] || '').slice(0, 150))}…</p><small>${escapeHTML(pick(item, 'readingTime'))}</small></button>`; }).join('') : emptyContent();
  }
  function openQuote(id) {
    const card = $$('.quote-card', $('#quote-grid')).find(item => item.dataset.quote === id);
    section('library');
    if (!card) return;
    card.tabIndex = -1;
    card.focus({ preventScroll: true });
    card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  }
  function openArticleDialog(id) {
    const item = byId(DATA.articles, id); if (!item) { toast(choose('未找到这篇文章。', 'Article not found.')); return; }
    const paragraphs = LIZZ.language === 'en' && item.paragraphsEn ? item.paragraphsEn : item.paragraphs;
    const stars = (item.relatedStarIds || []).map(byId.bind(null, DATA.stars)).filter(Boolean);
    showDialog(`${dialogHeader(`${pick(item, 'kicker')} · ${pick(item, 'readingTime')}`, pick(item, 'title'), 'LIZZSTAR · STORIES WRITTEN IN STARLIGHT')}<article class="article-reading">${paragraphs.map(text => `<p>${escapeHTML(text)}</p>`).join('')}</article><div class="reading-notes"><section><h3>${choose('科学事实边界', 'Scientific context')}</h3><p>${escapeHTML(pick(item, 'factNote'))}</p></section><section><h3>${choose('文化与文学说明', 'Cultural and literary note')}</h3><p>${escapeHTML(pick(item, 'cultureNote'))}</p></section></div>${stars.length ? dialogSection(choose('继续阅读文中恒星', 'Stars in this story'), `<div class="related-chips">${stars.map(star => `<button data-open-star="${star.id}" type="button">${escapeHTML(pick(star, 'name'))}</button>`).join('')}</div>`) : ''}<p class="fine-print">${choose('资料线索', 'Sources')}：${escapeHTML((item.sources || []).join(' · '))}</p>`);
  }

  function topicSearchText(item) {
    return [item.id, item.title, item.titleEn, item.kicker, item.kickerEn, item.summary, item.summaryEn,
      ...(item.sections || []).flatMap(section => [section.heading, section.headingEn, section.body, section.bodyEn]),
      ...(item.takeaways || []), ...(item.takeawaysEn || []), ...(item.sources || []), item.limitations, item.limitationsEn
    ].join(' ').toLowerCase();
  }
  function renderInterdisciplinaryTopics() {
    const query = state.topicQuery.toLowerCase();
    const matches = DATA.topics.filter(item => topicSearchText(item).includes(query));
    $('#topic-filter-status').textContent = choose(`显示 ${matches.length} / ${DATA.topics.length} 个专题`, `Showing ${matches.length} of ${DATA.topics.length} topics`);
    $('#topic-reader-grid').innerHTML = matches.length ? matches.map(item => {
      const index = DATA.topics.indexOf(item);
      const sections = item.sections || [];
      return `<button class="topic-reader-card topic-tone-${index % 4}" type="button" data-open-topic="${escapeHTML(item.id)}"><span class="topic-card-top"><span class="article-number">${String(index + 1).padStart(2, '0')}</span><span class="mini-label">${escapeHTML(pick(item, 'kicker'))}</span></span><strong class="topic-card-title">${escapeHTML(pick(item, 'title'))}</strong><span class="topic-card-summary">${escapeHTML(pick(item, 'summary'))}</span><span class="topic-card-meta"><span>${sections.length} ${choose('个章节', 'sections')} · ${choose('含要点与来源', 'takeaways and sources')}</span><span>${choose('阅读全文', 'Read topic')} ↗</span></span></button>`;
    }).join('') : emptyContent(choose('没有找到匹配专题。试试“历法”“生态”“摄影”或英文关键词。', 'No matching topics. Try calendars, ecology, photography or an English keyword.'));
  }
  function openTopicDialog(id) {
    const item = byId(DATA.topics, id);
    if (!item) { toast(choose('未找到这个专题。', 'Topic not found.')); return; }
    const sections = (item.sections || []).map((section, index) => `<section class="topic-reading-section"><span>${String(index + 1).padStart(2, '0')}</span><div><h3>${escapeHTML(pick(section, 'heading'))}</h3><p>${escapeHTML(pick(section, 'body'))}</p></div></section>`).join('');
    showDialog(`${dialogHeader(pick(item, 'kicker'), pick(item, 'title'), choose('跨学科专题 · LIZZSTAR', 'INTERDISCIPLINARY FIELD NOTES · LIZZSTAR'))}<p class="topic-reading-lead">${escapeHTML(pick(item, 'summary'))}</p><article class="topic-reading">${sections}</article>${dialogSection(choose('核心要点', 'Key takeaways'), `<ol class="topic-takeaways">${(LIZZ.language === 'en' && item.takeawaysEn ? item.takeawaysEn : item.takeaways || []).map(value => `<li>${escapeHTML(value)}</li>`).join('')}</ol>`)}${dialogSection(choose('适用边界与未覆盖内容', 'Scope and limitations'), `<p class="topic-limitations">${escapeHTML(pick(item, 'limitations'))}</p>`)}${dialogSection(choose('资料来源', 'Sources for further reading'), `<ul class="topic-sources">${(item.sources || []).map(source => `<li>${escapeHTML(source)}</li>`).join('')}</ul>`)}<p class="fine-print">${choose('来源用于继续阅读，不代表实时数据；本文不替代原始研究、专业测量或现场安全判断。', 'Sources support further reading, not live data. This topic does not replace original research, professional measurement or on-site safety judgement.')}</p>`, true);
  }

  function openDeepSkyDialog(id) {
    const item = byId(DATA.deepSky, id); if (!item) return;
    showDialog(`${dialogHeader(pick(item, 'type'), pick(item, 'name'), 'DEEP-SKY FIELD NOTES')}<div class="term-simple">${escapeHTML(pick(item, 'summary'))}</div>${dialogSection(choose('它是什么', 'What it is'), `<p>${escapeHTML(pick(item, 'detail'))}</p>`)}${dialogSection(choose('如何观察', 'How to observe'), `<p>${escapeHTML(pick(item, 'observing'))}</p>`)}${dialogSection(choose('亲手拍摄', 'Photograph it yourself'), `<p>${choose('打开天文摄影学院，查看对应的选点、器材、曝光、叠加与后期教程。', 'Open the Astrophotography Academy for location, equipment, exposure, stacking and processing guidance.')}</p><button class="button button-ghost" data-photo="${id === 'M31' || id === 'M42' ? 'deep-sky' : 'milky-way'}" type="button">${choose('进入摄影学院', 'Open photography academy')}</button>`)}<p class="fine-print">${escapeHTML((item.sources || []).join(' · '))}</p>`);
  }

  /* 天文摄影学院：完整教程、选点、参数、流程、方法与检查清单 */
  function renderPhotoTabs() {
    $('#photo-tabs').innerHTML = DATA.photographyGuides.map(item => `<button class="${state.photo === item.id ? 'active' : ''}" data-photo="${item.id}" type="button" role="tab" aria-selected="${state.photo === item.id}">${escapeHTML(pick(item, 'title'))}</button>`).join('');
    LIZZ_A11Y.enhanceTabs($('#photo-tabs'), 'photo-guide');
  }
  function photoSection(title, content, className = '') { return `<section class="photo-guide-section ${className}"><h3>${escapeHTML(title)}</h3>${content}</section>`; }
  function renderPhotography() {
    const guide = byId(DATA.photographyGuides, state.photo) || DATA.photographyGuides[0];
    renderPhotoTabs();
    if (!guide) { $('#photo-guide').innerHTML = emptyContent(); return; }
    state.photo = guide.id;
    const sites = (guide.recommendedSites || []).map(site => `<article class="site-card"><h4>${escapeHTML(pick(site, 'name'))}</h4><span>${escapeHTML(pick(site, 'region'))}</span><p>${escapeHTML(pick(site, 'why'))}</p><small>${choose('现场注意', 'On-site cautions')}：${escapeHTML(pick(site, 'cautions'))}</small></article>`).join('');
    const equipment = (guide.equipment || []).map(item => `<article class="equipment-item"><h4>${escapeHTML(pick(item, 'item'))}</h4><p><strong>${choose('必要性', 'Purpose')}</strong> ${escapeHTML(pick(item, 'essential'))}</p><p><strong>${choose('推荐配置', 'Recommended')}</strong> ${escapeHTML(pick(item, 'recommended'))}</p><p><strong>${choose('入门替代', 'Alternative')}</strong> ${escapeHTML(pick(item, 'alternative'))}</p></article>`).join('');
    const settings = (guide.settings || []).map(row => `<tr><td>${escapeHTML(pick(row, 'scenario'))}</td><td>${escapeHTML(row.aperture)}</td><td>${escapeHTML(row.shutter)}</td><td>${escapeHTML(row.iso)}</td><td>${escapeHTML(row.focus)}</td><td>${escapeHTML(row.whiteBalance)}</td><td>${escapeHTML(row.format)}</td><td>${escapeHTML(pick(row, 'notes'))}</td></tr>`).join('');
    const steps = (guide.steps || []).map((step, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><div><h4>${escapeHTML(pick(step, 'title'))}</h4><p>${escapeHTML(pick(step, 'detail'))}</p></div></li>`).join('');
    const methods = (guide.methods || []).map(method => `<article class="method-card"><h4>${escapeHTML(pick(method, 'name'))}</h4><p><strong>${choose('画面效果', 'Visual result')}</strong> ${escapeHTML(pick(method, 'effect'))}</p><p><strong>${choose('代价与取舍', 'Trade-offs')}</strong> ${escapeHTML(pick(method, 'tradeoff'))}</p></article>`).join('');
    $('#photo-guide').innerHTML = `<header class="photo-guide-header"><p class="mini-label">${escapeHTML(pick(guide, 'difficulty'))} · ASTROPHOTOGRAPHY FIELD GUIDE</p><h2>${escapeHTML(pick(guide, 'title'))}</h2><p class="photo-subtitle">${escapeHTML(pick(guide, 'subtitle'))}</p><div class="photo-planning"><div><span>${choose('时间与天象', 'Timing')}</span><p>${escapeHTML(pick(guide, 'bestTime'))}</p></div><div><span>${choose('怎样选点位', 'Choosing a location')}</span><p>${escapeHTML(pick(guide, 'location'))}</p></div></div></header>${photoSection(choose('推荐点位类型与真实注意事项', 'Location types and practical cautions'), `<div class="site-grid">${sites}</div>`)}${photoSection(choose('所需器材与替代方案', 'Equipment and alternatives'), `<div class="equipment-grid">${equipment}</div>`)}${photoSection(choose('出发前准备', 'Preparation'), listPair(guide, 'preparation'))}${photoSection(choose('推荐起始参数', 'Starting camera settings'), `<p class="section-note">${choose('这些不是绝对答案：焦距、传感器、光害、海拔、天气与跟踪都会改变最佳值。先拍测试帧，再放大检查星点与直方图。', 'These are starting points, not absolutes. Focal length, sensor, skyglow, altitude, weather and tracking all matter. Take test frames and inspect stars and the histogram at high magnification.')}</p><div class="table-scroll"><table class="photo-settings-table"><thead><tr><th>${choose('场景', 'Scenario')}</th><th>${choose('光圈', 'Aperture')}</th><th>${choose('快门', 'Shutter')}</th><th>ISO</th><th>${choose('对焦', 'Focus')}</th><th>${choose('白平衡', 'WB')}</th><th>${choose('格式', 'Format')}</th><th>${choose('调整依据', 'Notes')}</th></tr></thead><tbody>${settings}</tbody></table></div>`)}${photoSection(choose('现场完整操作流程', 'Complete field workflow'), `<ol class="photo-steps">${steps}</ol>`)}${photoSection(choose('不同拍法带来的不同效果', 'How each method changes the image'), `<div class="method-grid">${methods}</div>`)}${photoSection(choose('后期处理顺序', 'Post-processing workflow'), listPair(guide, 'post', true))}<div class="photo-two-columns">${photoSection(choose('常见失败与修正', 'Common failures and fixes'), listPair(guide, 'mistakes'))}${photoSection(choose('安全与观测礼仪', 'Safety and observing etiquette'), listPair(guide, 'safety'), 'photo-safety')}</div><p class="fine-print">${choose('资料与方法线索', 'Sources and methods')}：${escapeHTML((guide.sources || []).join(' · '))}</p>`;
  }
  function renderPhotoChecklist() {
    const checked = new Set(readStore('lizzstar-photo-checklist', []));
    const items = DATA.photographyBasics?.checklist || [];
    $('#photo-checklist').innerHTML = items.length ? items.map(item => `<label class="checklist-item"><input type="checkbox" data-photo-check="${item.id}" ${checked.has(item.id) ? 'checked' : ''}><span>${escapeHTML(pick(item, 'text'))}</span></label>`).join('') : emptyContent();
  }
  function calculatePhotoExposure() {
    const focal = Number($('#photo-focal').value); const aperture = Number($('#photo-aperture').value); const pixel = Number($('#photo-pixel').value);
    if (!(focal > 0 && aperture > 0 && pixel > 0)) { toast(choose('请输入有效的焦距、光圈和像元尺寸。', 'Enter valid focal length, aperture and pixel pitch.')); return; }
    const npf = A.npfShutter(focal, aperture, pixel); const fiveHundred = 500 / focal;
    $('#photo-result').innerHTML = `<div><span>${choose('简化 NPF 起始值', 'Simplified NPF start')}</span><strong>${npf.toFixed(1)} s</strong></div><div><span>${choose('500 法则对照', '500-rule comparison')}</span><strong>${fiveHundred.toFixed(1)} s</strong></div><p>${choose('NPF 使用焦距、光圈和像元估算，比 500 法则更考虑高像素传感器，但仍非精密拖线模型。APS-C 等效焦距不能简单替代所有参数；请按相机实际像元与镜头焦距计算，并试拍放大检查。', 'NPF accounts for focal length, aperture and pixel pitch, but is not a precision trailing model. Do not treat crop-factor equivalence as a universal substitute; use the actual lens and pixel pitch, then inspect test frames.')}</p>`;
  }

  /* 个人数据、观测与故事 */
  function toggleFavorite(id) {
    const next = new Set(state.favorites);
    if (next.has(id)) next.delete(id); else next.add(id);
    if (!writeStore('lizzstar-favorites', [...next])) return;
    state.favorites = next;
    toast(state.favorites.has(id) ? choose('已加入我的恒星收藏。', 'Star saved to favourites.') : choose('已移出恒星收藏。', 'Star removed from favourites.'));
    renderPersonal();
    if ($('#star-dialog').open && $(`#dialog-content [data-favorite="${id}"]`)) openStarDialog(id);
  }
  function renderPersonal() {
    const stars = DATA.stars.filter(star => state.favorites.has(star.id));
    $('#favorite-count').textContent = choose(`${stars.length} 颗`, `${stars.length} stars`);
    $('#favorites-list').innerHTML = stars.length ? stars.map(star => `<div class="favorite-item"><button type="button" data-open-star="${star.id}"><strong>${escapeHTML(pick(star, 'name'))}</strong><small>${escapeHTML(star.latin)}</small></button><button type="button" data-remove-favorite="${star.id}" aria-label="${choose('移除', 'Remove')} ${escapeHTML(pick(star, 'name'))}">×</button></div>`).join('') : `<div class="empty-state">${choose('还没有收藏。打开任一恒星档案，点击“收藏这颗恒星”。', 'No favourites yet. Open a star profile and choose “Save this star”.')}</div>`;
    const history = readStore('lizzstar-quiz-history', []);
    $('#quiz-history-count').textContent = choose(`${history.length} 次`, `${history.length} attempts`);
    $('#quiz-history').innerHTML = history.length ? history.slice(0, 12).map(item => { const lesson = byId(DATA.lessons, item.lessonId); return `<button class="history-item" data-open-lesson="${item.lessonId}" type="button"><span><strong>${item.lessonId} · ${escapeHTML(lesson ? pick(lesson, 'title') : '')}</strong><small>${new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(item.date))}</small></span><b>${item.score} / ${item.total}</b></button>`; }).join('') : `<div class="empty-state">${choose('完成任意课程测验后，成绩会显示在这里。', 'Finish a lesson quiz and your result will appear here.')}</div>`;
    $('#personal-progress-summary').textContent = choose(`已完成 ${state.progress.size} / ${DATA.lessons.length} 课 · ${stars.length} 颗收藏 · ${history.length} 次测验`, `${state.progress.size} / ${DATA.lessons.length} lessons · ${stars.length} favourites · ${history.length} quiz attempts`);
    renderObservations(); renderStories(); renderStorageStatus();
  }
  function renderObservationAbilities() {
    const node = $('#observation-ability-options');
    if (!node) return;
    const selected = new Set($$('input', node).filter(input => input.checked).map(input => input.value));
    const skills = DATA.learningMap.passportSkills || [];
    node.innerHTML = skills.map(skill => `<label><input type="checkbox" value="${escapeHTML(skill.id)}" ${selected.has(skill.id) ? 'checked' : ''}><span>${escapeHTML(pick(skill, 'name'))}</span></label>`).join('');
  }
  function renderObservations() {
    const items = readStore('lizzstar-observations', []);
    $('#observation-list').innerHTML = items.length ? items.map(item => {
      const meta = [
        item.seeing,
        item.bortle ? `Bortle ${item.bortle}` : '',
        Number.isFinite(item.limitingMagnitude) ? `${choose('极限星等', 'Limiting magnitude')} ${formatNumber(item.limitingMagnitude, 1)}` : '',
        item.durationMinutes ? `${formatNumber(item.durationMinutes, 0)} ${choose('分钟', 'min')}` : '',
        item.equipment,
        Number.isFinite(item.latitude) ? `${formatNumber(item.latitude, 4)}°` : '',
        Number.isFinite(item.longitude) ? `${formatNumber(item.longitude, 4)}°` : '',
        item.targetId ? `${choose('计划', 'Plan')} ${item.targetId}` : ''
      ].filter(Boolean).map(escapeHTML).join(' · ');
      const abilities = (item.abilityIds || []).map(id => byId(DATA.learningMap.passportSkills, id)).filter(Boolean).map(skill => escapeHTML(pick(skill, 'name'))).join('、');
      return `<article class="saved-item observation-record" data-observation-id="${escapeHTML(item.id)}" tabindex="-1"><button class="delete-item" type="button" data-delete-observation="${escapeHTML(item.id)}" aria-label="${choose('删除这条记录', 'Delete observation')}">×</button><small>${escapeHTML(item.date)} · ${escapeHTML(item.location)}${meta ? ` · ${meta}` : ''}</small><h4>${escapeHTML(item.target)}</h4>${item.evidence ? `<p><strong>${choose('证据', 'Evidence')}</strong> ${escapeHTML(item.evidence)}</p>` : ''}<p>${escapeHTML(item.notes || choose('这次没有补充文字笔记。', 'No additional notes.'))}</p>${abilities ? `<small>${choose('相关护照能力', 'Related passport abilities')}：${abilities}</small>` : ''}</article>`;
    }).join('') : `<div class="empty-state">${choose('还没有观测记录。第一次记录可以从目标、方位和辨认过程开始。', 'No observations yet. Start with the target, direction and how you identified it.')}</div>`;
  }
  function saveObservation(event) {
    event.preventDefault();
    const optionalNumber = id => {
      const value = $(`#${id}`).value.trim();
      return value === '' ? undefined : Number(value);
    };
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? `observation-${crypto.randomUUID()}` : `observation-${Date.now()}`;
    const abilityIds = $$('#observation-ability-options input:checked').map(input => input.value);
    const record = {
      id, date: $('#observation-date').value, location: $('#observation-location').value.trim(),
      target: $('#observation-target').value.trim(), seeing: $('#observation-seeing').value,
      notes: $('#observation-notes').value.trim(), evidence: $('#observation-evidence').value.trim(),
      latitude: optionalNumber('observation-latitude'), longitude: optionalNumber('observation-longitude'),
      bortle: $('#observation-bortle').value || undefined,
      limitingMagnitude: optionalNumber('observation-limiting-magnitude'),
      durationMinutes: optionalNumber('observation-duration') ?? 0,
      equipment: $('#observation-equipment').value.trim(), targetId: $('#observation-target-id').value.trim(), abilityIds
    };
    const items = readStore('observations', []);
    if (!writeStore('observations', [record, ...items].slice(0, 500))) return;
    const abilities = readStore('abilities', []);
    let changed = false;
    const updated = abilities.map(item => {
      if (!abilityIds.includes(item.id) || item.evidenceIds?.includes(id)) return item;
      changed = true;
      return { ...item, evidenceIds: [...(item.evidenceIds || []), id].slice(-50), updatedAt: new Date().toISOString() };
    });
    const evidenceSaved = !changed || writeStore('abilities', updated);
    event.target.reset();
    $('#observation-date').value = LIZZ.getLocalDate();
    renderObservationAbilities(); renderPersonal(); renderPassport();
    toast(evidenceSaved
      ? choose('观测记录与可用护照证据关联已保存在本机。', 'Observation and available passport evidence links saved on this device.')
      : choose('观测已保存，但护照证据关联未写入；请检查存储空间。', 'Observation saved, but passport evidence links were not written. Check storage space.'));
  }
  function setupStoryMaker() {
    $('#story-star').innerHTML = DATA.stars.map(star => `<option value="${star.id}">${escapeHTML(pick(star, 'name'))} · ${escapeHTML(star.latin)}</option>`).join('');
    $('#story-culture').innerHTML = DATA.cultures.map(culture => `<option value="${culture.id}">${escapeHTML(pick(culture, 'name'))}</option>`).join('');
  }
  function renderStories() {
    const items = readStore('lizzstar-stories', []);
    $('#story-list').innerHTML = items.length ? items.map(item => `<article class="saved-item"><button class="delete-item" type="button" data-delete-story="${escapeHTML(item.id)}" aria-label="${choose('删除故事', 'Delete story')}">×</button><small>${escapeHTML(item.star)} · ${escapeHTML(item.culture)}</small><h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(item.text)}</p></article>`).join('') : '';
  }
  function storedDate(value) {
    const date = new Date(value);
    return Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(date) : choose('未知', 'Unknown');
  }
  function renderStorageStatus() {
    const usage = LIZZSTORE.usage();
    const size = new Intl.NumberFormat(LIZZ.language === 'en' ? 'en-US' : 'zh-CN', { maximumFractionDigits: 1 }).format(usage.bytes / 1024);
    $('#storage-status').textContent = choose(`本机数据约 ${size} KiB · 最后保存 ${storedDate(LIZZSTORE.updatedAt)} · 版本 UserV4`, `About ${size} KiB stored locally · Last saved ${storedDate(LIZZSTORE.updatedAt)} · UserV4`);
    const issues = LIZZSTORE.issues;
    $('#storage-issues').hidden = !issues.length;
    $('#storage-issues').textContent = issues.length ? choose(`状态提示：${issues.join('；')}`, `Storage notice: ${issues.join('; ')}`) : '';
  }
  function applyFamilyMode(active) {
    document.body.classList.toggle('family-mode', active);
    const button = $('#family-mode');
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', active ? choose('退出亲子阅读', 'Exit family reading') : choose('亲子阅读', 'Family reading'));
    button.lastChild.textContent = active ? choose(' 退出亲子阅读', ' Exit family reading') : choose(' 亲子阅读', ' Family reading');
  }
  function applySkySettings(settings) {
    $('#sky-city').value = settings ? 'custom' : 'beijing';
    $('#sky-latitude').value = settings?.latitude ?? 39.9042;
    $('#sky-longitude').value = settings?.longitude ?? 116.4074;
    $('#sky-min-alt').value = String(settings?.minimumAltitude ?? 20);
  }
  function exportPersonalData() {
    const payload = LIZZSTORE.exportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `LIZZSTAR-${LIZZ.getLocalDate()}.json`; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(choose('UserV4 备份文件已生成，请妥善保存。', 'UserV4 backup created. Keep it somewhere safe.'));
  }
  async function importPersonalData(file) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast(choose('文件超过 2 MiB，未导入。', 'File exceeds 2 MiB; nothing was imported.')); return; }
    let payload;
    try { payload = JSON.parse(await file.text()); } catch (error) { toast(choose('文件不是有效 JSON，未覆盖任何数据。', 'The file is not valid JSON; no data was replaced.')); return; }
    const preview = window.LIZZ_SCHEMA.validateBackup(payload);
    if (!preview.state) { toast(choose(`备份校验失败，未覆盖任何数据：${preview.errors.join('；')}`, `Backup validation failed; no data was replaced: ${preview.errors.join('; ')}`)); return; }
    if (!confirm(choose('导入将替换当前浏览器中的全部 LIZZSTAR 数据。建议先导出备份。是否继续？', 'Importing will replace all LIZZSTAR data in this browser. Export a backup first if needed. Continue?'))) return;
    const result = LIZZSTORE.importBackup(payload);
    if (!result.ok) { toast(choose(`导入未完成，原状态未改变：${result.errors.join('；')}`, `Import did not complete; the previous state is unchanged: ${result.errors.join('; ')}`)); return; }
    const imported = LIZZSTORE.state;
    state.favorites = new Set(imported.favorites); state.progress = new Set(imported.progress);
    state.path = imported.preferences.selectedPath; state.lessonDepth = imported.preferences.lessonDepth;
    applyFamilyMode(imported.familyMode); applySkySettings(imported.skySettings);
    LIZZ.setLanguage(imported.language, false); renderAll(); refreshIntegratedTools(); LIZZ_SKY.render();
    toast(choose('备份导入成功，全部状态已同步。', 'Backup imported; all state is now synchronized.'));
  }
  function clearPersonalData() {
    if (!confirm(choose('将删除本机所有收藏、进度、测验、观测、故事、计划与偏好。此操作无法撤销，建议先导出备份。确定清除全部？', 'This deletes all local favourites, progress, quizzes, observations, stories, plans and preferences. It cannot be undone; export a backup first. Clear everything?'))) return;
    if (!LIZZSTORE.clear()) { toast(choose('清除失败，已尝试恢复原状态。请先导出备份。', 'Clearing failed and restoration was attempted. Export a backup first.')); return; }
    state.favorites = new Set(); state.progress = new Set(); state.path = 'beginner'; state.lessonDepth = 'intuitive';
    applyFamilyMode(false); applySkySettings(null); LIZZ.setLanguage('zh', false); renderAll(); refreshIntegratedTools(); LIZZ_SKY.render();
    toast(choose('本机 LIZZSTAR 数据已清除。', 'Local LIZZSTAR data cleared.'));
  }

  /* 全站搜索与24个真实探索入口 */
  function searchIndex() {
    const labs = [['spectrum', '光谱与多普勒', 'Spectra and Doppler'], ['evolution', '恒星演化', 'Stellar evolution'], ['distance', '视差与测距', 'Parallax and distance'], ['gravity', '双星与引力', 'Binaries and gravity'], ['hr', '赫罗图', 'H–R diagram'], ['kepler', '开普勒轨道', 'Kepler orbits'], ['magnitude', '星等距离模数', 'Distance modulus'], ['telescope', '望远镜口径', 'Telescope aperture']];
    return [
      ...DATA.stars.map(item => ({ type: 'star', id: item.id, title: pick(item, 'name'), subtitle: `${item.latin} · ${pick(item, 'feature')}`, category: choose('恒星', 'Stars') })),
      ...DATA.constellations.map(item => ({ type: 'constellation', id: item.id, title: pick(item, 'name'), subtitle: `${item.latin} · ${item.abbr} · ${pick(item, 'feature')}`, category: choose('星座', 'Constellations') })),
      ...DATA.lessons.map(item => ({ type: 'lesson', id: item.id, title: `${item.id} · ${pick(item, 'title')}`, subtitle: pick(item, 'summary'), category: choose('课程', 'Lessons') })),
      ...DATA.glossary.map(item => ({ type: 'term', id: item.id, title: LIZZ.language === 'en' ? item.en : item.term, subtitle: `${LIZZ.language === 'en' ? item.term : item.en} · ${pick(item, 'simple')}`, category: choose('术语', 'Glossary') })),
      ...DATA.articles.map(item => ({ type: 'article', id: item.id, title: pick(item, 'title'), subtitle: pick(item, 'kicker'), category: choose('浪漫阅读', 'Library') })),
      ...DATA.topics.map(item => ({ type: 'topic', id: item.id, title: pick(item, 'title'), subtitle: pick(item, 'kicker'), category: choose('跨学科专题', 'Interdisciplinary topics'), keywords: topicSearchText(item) })),
      ...DATA.deepSky.map(item => ({ type: 'deepsky', id: item.id, title: pick(item, 'name'), subtitle: pick(item, 'summary'), category: choose('深空天体', 'Deep sky') })),
      ...DATA.photographyGuides.map(item => ({ type: 'photo', id: item.id, title: pick(item, 'title'), subtitle: pick(item, 'subtitle'), category: choose('摄影教程', 'Photography') })),
      ...labs.map(item => ({ type: 'lab', id: item[0], title: choose(item[1], item[2]), subtitle: choose('交互计算实验', 'Interactive physics lab'), category: choose('实验', 'Labs') })),
      ...(DATA.mnemonics || []).map((item, index) => ({ type: 'mnemonic', id: String(index), title: pick(item, 'title'), subtitle: `${pick(item, 'topic')} · ${pick(item, 'phrase')}`, category: choose('星语助记', 'Mnemonics') })),
      ...DATA.quotes.map(item => ({ type: 'quote', id: item.id, title: pick(item, 'text'), subtitle: `${item.author} · ${item.source}`, category: choose('群星名言', 'Quotations') })),
      ...(DATA.starWishes || []).map(item => ({ type: 'wish', id: item.id, title: pick(item, 'text'), subtitle: pick(item, 'source'), category: choose('今日星愿', 'Star wishes') })),
      ...DATA.cultures.map(item => ({ type: 'culture', id: item.id, title: pick(item, 'name'), subtitle: pick(item, 'title'), category: choose('文化', 'Cultures') }))
    ];
  }
  function syncSearchCursor() {
    const options = $$('.search-result', $('#search-results'));
    options.forEach((option, index) => option.setAttribute('aria-selected', String(index === state.searchCursor)));
    const active = options[state.searchCursor];
    if (active) $('#global-search').setAttribute('aria-activedescendant', active.id);
    else $('#global-search').removeAttribute('aria-activedescendant');
  }
  function closeSearch() {
    $('#search-results').hidden = true;
    $('#global-search').setAttribute('aria-expanded', 'false');
    $('#global-search').removeAttribute('aria-activedescendant');
    state.searchCursor = -1;
  }
  function performSearch(query) {
    const box = $('#search-results'); const q = query.trim().toLowerCase(); state.searchCursor = -1;
    if (!q) { closeSearch(); state.searchResults = []; return; }
    state.searchResults = searchIndex().filter(item => `${item.title}${item.subtitle}${item.category}${item.keywords || ''}`.toLowerCase().includes(q)).slice(0, 10);
    box.innerHTML = state.searchResults.length ? state.searchResults.map((item, index) => `<button class="search-result" id="search-result-${index}" type="button" role="option" aria-selected="false" data-result="${index}"><span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.subtitle).slice(0, 90)}</small></span><span>${escapeHTML(item.category)}</span></button>`).join('') : `<div class="search-empty">${choose('没有找到匹配内容。试试英文名、课程编号或更短的关键词。', 'No results. Try an English name, lesson ID or shorter query.')}</div>`;
    box.hidden = false; $('#global-search').setAttribute('aria-expanded', 'true');
    syncSearchCursor();
  }
  function openSearchResult(item) {
    closeSearch(); $('#global-search').value = '';
    if (['star', 'constellation', 'term', 'article', 'topic', 'deepsky', 'lesson', 'photo', 'lab', 'mnemonic', 'quote', 'wish'].includes(item.type)) navigate(item.type, item.id);
    if (item.type === 'culture') { state.culture = item.id; renderCulture(); section('cultures'); }
  }
  function renderTopics() {
    const topics = [
      ['今夜亮星', 'Tonight’s bright stars', '#tonight'], [`${DATA.constellations.length}星座目录`, `${DATA.constellations.length} constellations`, '#constellation-grid'], [`${DATA.stars.length}颗亮星`, `${DATA.stars.length} bright stars`, '#star-grid'], ['每日一星座', 'Daily constellation', '#home'],
      ['三垣四象', 'Chinese asterisms', '#cultures'], ['世界星空文化', 'World sky cultures', '#cultures'], ['四季认星', 'Seasonal stars', '#seasons'], ['星名辞典', 'Star names', '#star-names-body'],
      ['观星入门', 'Beginner course', '#learning'], ['大学专业路线', 'University route', '#learning'], ['术语词典', 'Glossary', '#glossary'], ['浪漫文库', 'Starlit library', '#library'],
      ['群星名言', 'Voices under stars', '#quote-grid'], ['银河摄影', 'Milky Way photography', '#photo/milky-way'], ['星轨摄影', 'Star-trail photography', '#photo/star-trails'], ['深空摄影', 'Deep-sky photography', '#photo/deep-sky'],
      ['流星雨摄影', 'Meteor photography', '#photo/meteor-shower'], ['日月食摄影', 'Eclipse photography', '#photo/lunar-eclipse'], ['光谱密码', 'Spectral lab', '#lab/spectrum'], ['恒星演化', 'Stellar evolution', '#lab/evolution'],
      ['宇宙测距', 'Cosmic distance', '#lab/distance'], ['开普勒轨道', 'Kepler orbits', '#lab/kepler'], ['观测手账', 'Observation journal', '#observatory'], ['导出我的宇宙', 'Export my data', '#observatory']
    ];
    $('#topic-grid').innerHTML = topics.map((item, index) => `<a class="topic-link" href="${item[2]}"><span>${String(index + 1).padStart(2, '0')}</span>${choose(item[0], item[1])}</a>`).join('');
  }

  /* 鼠标星辰：保留浪漫轨迹，减少动画与触屏自动停用 */
  function initStarCursor() {
    const cursorCanvas = $('#star-cursor');
    if (!cursorCanvas || !matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cursorCanvas.getContext('2d'); if (!ctx) return;
    const particles = []; const colors = ['#ffe7c6', '#edc59c', '#d8c6ff', '#fff7e8']; let previous = null; let frame = 0;
    function resize() { const ratio = Math.min(devicePixelRatio || 1, 2); cursorCanvas.width = Math.round(innerWidth * ratio); cursorCanvas.height = Math.round(innerHeight * ratio); ctx.setTransform(ratio, 0, 0, ratio, 0, 0); }
    function sparkle(size) { ctx.beginPath(); ctx.moveTo(0, -size); ctx.quadraticCurveTo(0, 0, size, 0); ctx.quadraticCurveTo(0, 0, 0, size); ctx.quadraticCurveTo(0, 0, -size, 0); ctx.quadraticCurveTo(0, 0, 0, -size); ctx.fill(); }
    function animate() {
      if (document.hidden) { frame = 0; return; }
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (let index = particles.length - 1; index >= 0; index--) {
        const p = particles[index]; p.x += p.vx; p.y += p.vy; p.vy += .004; p.rotation += p.spin; p.life -= p.decay;
        if (p.life <= 0) { particles.splice(index, 1); continue; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation); ctx.globalAlpha = p.life * .82; ctx.fillStyle = p.color; ctx.shadowColor = p.color; ctx.shadowBlur = p.sparkle ? 10 : 5;
        if (p.sparkle) sparkle(p.size * (1.1 + p.life)); else { ctx.beginPath(); ctx.arc(0, 0, p.size * p.life, 0, Math.PI * 2); ctx.fill(); } ctx.restore();
      }
      frame = particles.length ? requestAnimationFrame(animate) : 0;
    }
    addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      if (previous && Math.hypot(event.clientX - previous.x, event.clientY - previous.y) < 6) return;
      previous = { x: event.clientX, y: event.clientY };
      for (let index = 0; index < 2; index++) particles.push({ x: event.clientX + (Math.random() - .5) * 12, y: event.clientY + (Math.random() - .5) * 10, vx: (Math.random() - .5) * .65, vy: -.15 - Math.random() * .45, life: 1, decay: .018 + Math.random() * .018, size: 1.5 + Math.random() * 2.2, spin: (Math.random() - .5) * .08, rotation: Math.random() * Math.PI, color: colors[Math.floor(Math.random() * colors.length)], sparkle: Math.random() > .42 });
      if (particles.length > 100) particles.splice(0, particles.length - 100); if (!frame) frame = requestAnimationFrame(animate);
    }, { passive: true });
    addEventListener('resize', resize, { passive: true }); document.addEventListener('mouseleave', () => { previous = null; });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && particles.length && !frame) frame = requestAnimationFrame(animate); }); resize();
  }

  function refreshIntegratedTools() {
    LIZZ_RECOGNITION?.refresh?.();
    LIZZ_FIELD_TOOLS?.refresh?.();
    LIZZ_OBSERVING_KIT?.refresh?.();
  }

  function renderAll() {
    renderFacts(); renderDaily(); renderConstellationFilters(); renderMap(); renderMapDetail(); renderConstellationGrid(); renderStarGrid(); renderStarNames();
    renderSeason(); renderSeasonTable(); renderCulture(); renderMnemonics(); renderLessons(); renderGlossaryCategories(); renderGlossary(); renderLibrary(); renderInterdisciplinaryTopics(); renderPhotography(); renderPhotoChecklist(); renderTopics();
    LIZZ_PHOTO_WORKFLOW.render();
    setupStoryMaker(); renderObservationAbilities(); renderPersonal(); renderPassport(); updateSpectrum(); updateEvolution(); updateDistance(); updateGravity(); updateKepler(); updateMagnitude(); updateTelescope();
    LIZZ_LABS.refreshAll();
    $('#language-toggle').textContent = LIZZ.language === 'en' ? '中' : 'EN';
    $('#language-toggle').setAttribute('aria-label', LIZZ.language === 'en' ? '切换到中文' : 'Switch to English');
    $('#family-mode').setAttribute('aria-label', document.body.classList.contains('family-mode')
      ? choose('退出亲子阅读', 'Exit family reading')
      : choose('亲子阅读', 'Family reading'));
    document.title = LIZZ.language === 'en' ? 'LIZZSTAR | Every star has an origin' : 'LIZZSTAR｜让每一颗星，都有来处';
    selectLab(state.lab);
    LIZZ_A11Y.enhanceAllTabs();
  }

  function setupEvents() {
    const setMenu = open => {
      $('#main-nav').classList.toggle('open', open);
      $('#menu-toggle').setAttribute('aria-expanded', String(open));
      $('#menu-toggle').setAttribute('aria-label', open ? choose('关闭导航', 'Close navigation') : choose('打开导航', 'Open navigation'));
    };
    document.addEventListener('click', event => {
      const target = event.target.closest('button, a'); if (!target) return;
      if (target.dataset.openStar) navigate('star', target.dataset.openStar);
      else if (target.dataset.openConstellation) navigate('constellation', target.dataset.openConstellation);
      else if (target.dataset.openTerm) navigate('term', target.dataset.openTerm);
      else if (target.dataset.openArticle) navigate('article', target.dataset.openArticle);
      else if (target.dataset.openTopic) navigate('topic', target.dataset.openTopic);
      else if (target.dataset.openDeepsky) navigate('deepsky', target.dataset.openDeepsky);
      else if (target.dataset.openLesson) navigate('lesson', target.dataset.openLesson);
      else if (target.dataset.openLab) navigate('lab', target.dataset.openLab);
      else if (target.dataset.openMnemonic !== undefined) openMnemonic(Number(target.dataset.openMnemonic));
      else if (target.dataset.favorite) toggleFavorite(target.dataset.favorite);
      else if (target.dataset.removeFavorite) toggleFavorite(target.dataset.removeFavorite);
      else if (target.dataset.completeLesson) toggleLessonComplete(target.dataset.completeLesson);
      else if (target.dataset.abilitySkill) setAbilityLevel(target.dataset.abilitySkill, Number(target.dataset.abilityLevel));
      else if (target.dataset.quizAnswer !== undefined) answerLessonQuestion(target);
      else if (target.dataset.depth) { state.lessonDepth = target.dataset.depth; openLesson(state.selectedLesson); }
      else if (target.dataset.photo) { if ($('#star-dialog').open) $('#star-dialog').close(); navigate('photo', target.dataset.photo); }
      else if (target.dataset.showDiagram) { $('#star-dialog').close(); selectConstellation(target.dataset.showDiagram, true); }
      else if (target.id === 'submit-lesson-quiz') submitLessonQuiz();
      else if (target.dataset.reviewObservation) { const record = $(`[data-observation-id="${CSS.escape(target.dataset.reviewObservation)}"]`); if (record) { record.scrollIntoView({ block: 'center' }); record.focus({ preventScroll: true }); } }
      else if (target.dataset.deleteObservation) { const items = readStore('lizzstar-observations', []).filter(item => String(item.id) !== target.dataset.deleteObservation); if (writeStore('lizzstar-observations', items)) { renderObservations(); renderPassport(); } }
      else if (target.dataset.deleteStory) { const items = readStore('lizzstar-stories', []).filter(item => String(item.id) !== target.dataset.deleteStory); if (writeStore('lizzstar-stories', items)) renderStories(); }
    });
    document.addEventListener('change', event => {
      if (event.target.dataset.abilityEvidence) saveAbilityEvidence(event.target.dataset.abilityEvidence, event.target.value);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && $('#main-nav').classList.contains('open')) {
        event.preventDefault(); setMenu(false); $('#menu-toggle').focus(); return;
      }
      if (event.target.id !== 'global-search') return;
      if (event.key === 'Escape') { closeSearch(); return; }
      if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(event.key) || !state.searchResults.length) return;
      if (event.key === 'Enter' && state.searchCursor < 0) return;
      event.preventDefault();
      if (event.key === 'Enter') { openSearchResult(state.searchResults[state.searchCursor]); return; }
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      state.searchCursor = state.searchCursor < 0 ? (delta > 0 ? 0 : state.searchResults.length - 1)
        : (state.searchCursor + delta + state.searchResults.length) % state.searchResults.length;
      syncSearchCursor();
      $(`#search-result-${state.searchCursor}`)?.scrollIntoView({ block: 'nearest' });
    });
    $('#dialog-close').addEventListener('click', closeDialog);
    $('#star-dialog').addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });
    $('#star-dialog').addEventListener('click', event => { if (event.target !== event.currentTarget) return; const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(); });
    $('#star-dialog').addEventListener('close', () => { clearDialogRoute(); restoreDialogFocus(); });
    canvas?.addEventListener('pointermove', event => { canvas.style.cursor = nearestPoint(event) ? 'pointer' : 'crosshair'; });
    canvas?.addEventListener('click', event => { const point = nearestPoint(event); if (!point) return; if (point.star.starId) navigate('star', point.star.starId); else selectConstellation(point.constellation.id); });
    canvas?.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activateMapCursor(); return; }
      if (event.key === 'Home') { event.preventDefault(); state.mapCursor = 0; moveMapCursor(0); return; }
      if (event.key === 'End') { event.preventDefault(); state.mapCursor = hitPoints.length - 1; moveMapCursor(0); return; }
      if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) {
        event.preventDefault(); moveMapCursor(['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1);
      }
    });
    $('#constellation-filters').addEventListener('click', event => { const button = event.target.closest('[data-id]'); if (button) selectConstellation(button.dataset.id); });
    $('#map-pagination').addEventListener('click', event => {
      const button = event.target.closest('[data-map-page]');
      if (!button || button.disabled) return;
      const page = Number(button.dataset.mapPage);
      if (Number.isInteger(page)) { state.mapPage = page; state.mapCursor = -1; renderMap(); }
    });
    $('#reset-map').addEventListener('click', () => selectConstellation('all'));
    addEventListener('resize', LIZZ.debounce(renderMap, 140), { passive: true });
    $('#star-filter').addEventListener('input', LIZZ.debounce(event => renderStarGrid(event.target.value)));
    $('#constellation-filter').addEventListener('input', LIZZ.debounce(event => { state.constellationQuery = event.target.value.trim(); state.constellationLimit = 24; renderConstellationGrid(); }));
    $('#constellation-more').addEventListener('click', () => { state.constellationLimit += 24; renderConstellationGrid(); });
    $('#season-tabs').addEventListener('click', event => { const button = event.target.closest('[data-season]'); if (button) { state.season = button.dataset.season; renderSeason(); } });
    $('#season-time').addEventListener('change', renderSeason);
    $('#culture-tabs').addEventListener('click', event => { const button = event.target.closest('[data-culture]'); if (button) { state.culture = button.dataset.culture; renderCulture(); } });
    $('#lab-tabs').addEventListener('click', event => { const button = event.target.closest('[data-lab]'); if (button) selectLab(button.dataset.lab); });
    $('#path-tabs').addEventListener('click', event => { const button = event.target.closest('[data-path]'); if (button) { state.path = button.dataset.path; const preferences = readStore('preferences', {}); writeStore('preferences', { ...preferences, selectedPath: state.path }); renderLessons(); } });
    $('#continue-lesson').addEventListener('click', () => {
      const recommended = $('#learning-recommendation [data-open-lesson]');
      if (recommended) { recommended.click(); return; }
      const next = DATA.lessons.find(item => item.level === state.path && !state.progress.has(item.id)) || DATA.lessons.find(item => item.level === state.path) || DATA.lessons[0];
      if (next) navigate('lesson', next.id);
    });
    $('#glossary-search').addEventListener('input', LIZZ.debounce(event => { state.glossaryQuery = event.target.value.trim(); state.glossaryLimit = 24; renderGlossary(); }));
    $('#glossary-category').addEventListener('change', event => { state.glossaryCategory = event.target.value; state.glossaryLimit = 24; renderGlossary(); });
    $('#glossary-more').addEventListener('click', () => { state.glossaryLimit += 24; renderGlossary(); });
    $('#topic-filter').addEventListener('input', LIZZ.debounce(event => { state.topicQuery = event.target.value.trim(); renderInterdisciplinaryTopics(); }));
    $('#photo-calculate').addEventListener('click', calculatePhotoExposure);
    $('#photo-checklist').addEventListener('change', event => { if (!event.target.dataset.photoCheck) return; const checked = new Set(readStore('lizzstar-photo-checklist', [])); if (event.target.checked) checked.add(event.target.dataset.photoCheck); else checked.delete(event.target.dataset.photoCheck); writeStore('lizzstar-photo-checklist', [...checked]); });
    $('#print-photo-guide').addEventListener('click', () => { document.body.classList.add('print-photo'); print(); });
    addEventListener('afterprint', () => document.body.classList.remove('print-photo', 'print-progress'));
    $('#mnemonic-card').addEventListener('click', () => { state.mnemonicFlipped = !state.mnemonicFlipped; renderMnemonicDeck(); });
    $('#mnemonic-flip').addEventListener('click', () => { state.mnemonicFlipped = !state.mnemonicFlipped; renderMnemonicDeck(); });
    $('#mnemonic-prev').addEventListener('click', () => openMnemonic(state.mnemonicIndex - 1, false));
    $('#mnemonic-next').addEventListener('click', () => openMnemonic(state.mnemonicIndex + 1, false));
    $('#mnemonic-random').addEventListener('click', () => { const total = (DATA.mnemonics || []).length; if (total) openMnemonic(Math.floor(Math.random() * total), false); });
    $('#mnemonic-open').addEventListener('click', openMnemonicLink);
    $('#wish-next').addEventListener('click', () => { state.wishOffset += 1; renderStarWish(); });
    $('#wish-copy').addEventListener('click', copyStarWish);
    $('#global-search').addEventListener('input', LIZZ.debounce(event => performSearch(event.target.value)));
    $('#search-form').addEventListener('submit', event => { event.preventDefault(); if (state.searchResults[0]) openSearchResult(state.searchResults[0]); else performSearch($('#global-search').value); });
    $('#search-results').addEventListener('click', event => { const button = event.target.closest('[data-result]'); if (button) openSearchResult(state.searchResults[Number(button.dataset.result)]); });
    document.addEventListener('click', event => { if (!event.target.closest('#search-form') && !event.target.closest('#search-results')) closeSearch(); });
    $('#observation-form').addEventListener('submit', saveObservation);
    $('#story-form').addEventListener('submit', event => { event.preventDefault(); const star = byId(DATA.stars, $('#story-star').value); const culture = byId(DATA.cultures, $('#story-culture').value); const items = readStore('lizzstar-stories', []); items.unshift({ id: Date.now(), star: star ? pick(star, 'name') : '', culture: culture ? pick(culture, 'name') : '', title: $('#story-title').value.trim(), text: $('#story-text').value.trim() }); if (writeStore('lizzstar-stories', items.slice(0, 50))) { event.target.reset(); renderStories(); toast(choose('你的星空故事已保存。', 'Your star story has been saved.')); } });
    $('#export-data').addEventListener('click', exportPersonalData);
    $('#import-data-button').addEventListener('click', () => $('#import-data').click());
    $('#import-data').addEventListener('change', event => { importPersonalData(event.target.files[0]); event.target.value = ''; });
    $('#clear-data').addEventListener('click', clearPersonalData);
    $('#print-progress').addEventListener('click', () => { document.body.classList.add('print-progress'); print(); });
    $('#print-lesson').addEventListener('click', () => print());
    $('#language-toggle').addEventListener('click', () => LIZZ.setLanguage(LIZZ.language === 'en' ? 'zh' : 'en'));
    document.addEventListener('lizz:language', () => {
      renderAll(); LIZZ_PHOTO_WORKFLOW.refresh(); LIZZ_ALMANAC.refresh(); refreshIntegratedTools(); LIZZ.applyLanguage(LIZZ.language); LIZZ_SKY.render();
      if (state.selectedLesson) openLesson(state.selectedLesson);
      else if (/^#topic\//.test(location.hash)) handleRoute();
    });
    const familyButton = $('#family-mode');
    familyButton.addEventListener('click', () => {
      const active = !document.body.classList.contains('family-mode');
      if (!writeStore('lizzstar-family-mode', active)) return;
      applyFamilyMode(active);
      if (active) state.lessonDepth = 'intuitive';
      if (state.selectedLesson) openLesson(state.selectedLesson);
    });
    applyFamilyMode(readStore('lizzstar-family-mode', false));
    LIZZ_PHOTO_WORKFLOW.init();
    LIZZ_ALMANAC.init();
    $('#menu-toggle').addEventListener('click', () => setMenu(!$('#main-nav').classList.contains('open')));
    $$('.nav-link').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', event => { if ($('#main-nav').classList.contains('open') && !event.target.closest('#main-nav, #menu-toggle')) setMenu(false); });
    matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
    addEventListener('scroll', () => $('#site-header').classList.toggle('scrolled', scrollY > 30), { passive: true });
    addEventListener('hashchange', handleRoute);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { state.currentSection = entry.target.id; $$('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); } }), { rootMargin: '-25% 0px -65% 0px' });
    ['tonight', 'atlas', 'seasons', 'cultures', 'physics', 'learning', 'glossary', 'library', 'photography', 'observatory'].forEach(id => { const node = document.getElementById(id); if (node) observer.observe(node); });
  }

  function initialize() {
    LIZZ.initLanguage(); LIZZ_LABS.init(labRenderers); setupEvents(); renderAll();
    $('#observation-date').value = LIZZ.getLocalDate();
    LIZZ_SKY.init(DATA, id => navigate('star', id));
    LIZZ_FIELD_TOOLS?.init?.();
    LIZZ_RECOGNITION?.init?.();
    LIZZ_OBSERVING_KIT?.init?.();
    initStarCursor(); LIZZ.applyLanguage(LIZZ.language); handleRoute();
    const missing = ['stars', 'constellations', 'lessons', 'glossary', 'photographyGuides'].filter(key => !DATA[key].length);
    if (missing.length) setTimeout(() => toast(choose(`部分内容文件未能载入：${missing.join('、')}。其他板块仍可使用。`, `Some content files did not load: ${missing.join(', ')}. Other sections remain available.`)), 400);
  }
  initialize();
})();
