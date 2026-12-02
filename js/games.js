/* 星空游戏：本地运行、可复现、键盘可完成；结果只保存本机，不自动升级护照。 */
window.LIZZ_GAMES = (() => {
  'use strict';
  const choose = (zh, en) => LIZZ.choose(zh, en);
  const pick = (item, field) => LIZZ.pick(item, field);
  const esc = value => LIZZ.escapeHTML(value);
  const $ = id => document.getElementById(id);

  let DATA = null;
  let bridgeTimer = null;
  const state = {
    constellation: { questions: [], index: 0, score: 0, answered: null, optionOrder: [] },
    bridge: { started: false, startedAt: 0, selected: [], result: null, elapsed: 0 },
    evolution: { round: 0, selected: [], result: null },
    culture: { index: 0, score: 0, answered: null }
  };

  const BRIDGE = {
    steps: [
      ['先在北方天空找到北斗七星', 'Find the Big Dipper in the northern sky'],
      ['确认斗口的天枢与天璇两颗指极星', 'Identify Dubhe and Merak at the bowl'],
      ['把斗口连线向斗柄相反方向延长约 5 倍', 'Extend the bowl line about five times away from the handle'],
      ['找到靠近北天极的北极星，再用仙后座复核', 'Locate Polaris near the pole, then verify with Cassiopeia']
    ],
    order: [2, 0, 3, 1],
    explanation: ['斗口两星连线指向北极星；延长距离约为斗口间距的 5 倍。仙后座 W 形可用于阴天或北斗被遮挡时复核。', 'The bowl line points to Polaris at about five times the bowl separation. Cassiopeia’s W shape is a useful cross-check when the Dipper is obscured.']
  };

  const EVOLUTION = [
    {
      label: ['太阳质量恒星', 'Sun-like star'],
      stages: ['分子云', '原恒星', '主序星', '红巨星', '行星状星云', '白矮星'],
      stagesEn: ['Molecular cloud', 'Protostar', 'Main sequence', 'Red giant', 'Planetary nebula', 'White dwarf'],
      order: [3, 0, 5, 1, 4, 2],
      note: ['质量决定演化路径；这里展示孤立、近似太阳金属丰度恒星的典型路径。', 'Mass sets the path; this is a typical isolated, near-solar-metallicity sequence.']
    },
    {
      label: ['大质量恒星', 'Massive star'],
      stages: ['分子云', '原恒星', '大质量主序星', '红超巨星', '核心坍缩超新星', '中子星或黑洞'],
      stagesEn: ['Molecular cloud', 'Protostar', 'Massive main sequence', 'Red supergiant', 'Core-collapse supernova', 'Neutron star or black hole'],
      order: [4, 1, 5, 0, 3, 2],
      note: ['大质量恒星寿命短、结局剧烈；超新星后遗物取决于初始质量与金属丰度。', 'Massive stars are short-lived and end violently; the remnant depends on initial mass and metallicity.']
    }
  ];

  const CULTURE = [
    { id: 'betelgeuse-science', zh: '参宿四是猎户座的一颗红超巨星。', en: 'Betelgeuse is a red supergiant in Orion.', type: 'science', explain: ['这是可检验的天体物理描述，指明星座归属与恒星类型。', 'This is a testable astrophysical description of constellation membership and stellar type.'], link: '#atlas', linkLabel: ['查看恒星档案', 'Open star profiles'] },
    { id: 'betelgeuse-culture', zh: '参宿四是猎人的肩膀。', en: 'Betelgeuse is the hunter’s shoulder.', type: 'culture', explain: ['这是希腊—拉丁星座图像中的文化叙事，不是恒星本身的物理分类。', 'This is a cultural reading from Greco-Latin constellation imagery, not a physical classification of the star.'], link: '#cultures', linkLabel: ['查看星空文化', 'Open sky cultures'] },
    { id: 'polaris-brightest', zh: '北极星是夜空中最亮的星。', en: 'Polaris is the brightest star in the night sky.', type: 'misconception', explain: ['北极星视星等约 2 等，远不如天狼星（约 −1.46 等）。它因靠近北天极而重要，不是因为最亮。', 'Polaris is about magnitude 2, far fainter than Sirius (about −1.46). Its importance comes from proximity to the pole, not brightness.'], link: '#atlas', linkLabel: ['比较亮星档案', 'Compare bright stars'] },
    { id: 'phase-shadow', zh: '月相变化是地球影子造成的。', en: 'Moon phases are caused by Earth’s shadow.', type: 'misconception', explain: ['月相来自日—月—地几何与可见受光半球；地球影子落到月面时才发生月食。', 'Phases come from Sun–Moon–Earth geometry and the visible lit hemisphere; Earth’s shadow on the Moon is a lunar eclipse.'], link: '#physics', linkLabel: ['打开天体实验', 'Open physics labs'] },
    { id: 'dipper-ursa', zh: '北斗七星属于大熊座。', en: 'The Big Dipper is part of Ursa Major.', type: 'science', explain: ['北斗是 Ursa Major 的亮星组成，是星座内的星群（asterism），并非独立星座。', 'The Dipper is an asterism made of bright stars in Ursa Major; it is not a separate constellation.'], link: '#atlas', linkLabel: ['查看星座目录', 'Open constellation catalogue'] },
    { id: 'dipper-fate', zh: '北斗主死，南斗主生。', en: 'The Northern Dipper governs death, the Southern Dipper life.', type: 'culture', explain: ['这是中国传统星官与信仰中的文化表达，不是天文测量结论。', 'This is a cultural expression from Chinese asterism traditions, not an astronomical measurement.'], link: '#cultures', linkLabel: ['查看中国星官', 'Open Chinese asterisms'] }
  ];

  const CULTURE_TYPES = [
    ['science', ['科学事实', 'Scientific fact']],
    ['culture', ['文化叙事', 'Cultural narrative']],
    ['misconception', ['常见误解', 'Common misconception']]
  ];

  function bestFor(game) {
    const items = LIZZ.readStore('lizzstar-games', []).filter(item => item.game === game);
    if (!items.length) return null;
    return items.slice().sort((a, b) => b.score - a.score || String(b.date).localeCompare(String(a.date)))[0];
  }

  function saveResult(game, score, total, detail = '') {
    const items = LIZZ.readStore('lizzstar-games', []);
    const record = { id: `${game}-${Date.now()}`, game, score, total, date: new Date().toISOString(), detail: String(detail).slice(0, 160) };
    LIZZ.writeStore('lizzstar-games', [record, ...items].slice(0, 200));
  }

  function gameFooter(game) {
    const best = bestFor(game);
    return `<footer class="game-footer"><span>${best ? `${choose('本机最佳', 'Local best')}：${best.score} / ${best.total}${best.detail ? ` · ${esc(best.detail)}` : ''}` : choose('还没有本机记录', 'No local record yet')}</span><small>${choose('用于学习自测，不是能力认证；结果仅保存在你的浏览器。', 'For self-checking, not certification; results stay in your browser.')}</small></footer>`;
  }

  function constellationQuestions() {
    const candidates = (DATA.constellations || []).filter(item => Array.isArray(item.stars) && item.stars.length >= 3 && Array.isArray(item.lines) && item.lines.length);
    const indices = [0, 2, 4, 6, 8, 10].filter(index => candidates[index]).slice(0, 6);
    return indices.map((candidateIndex, questionIndex) => {
      const item = candidates[candidateIndex];
      const options = [item];
      for (const offset of [3, 6, 9]) {
        const candidate = candidates[(candidateIndex + offset) % candidates.length];
        if (candidate && !options.includes(candidate)) options.push(candidate);
      }
      for (let cursor = 0; options.length < 4 && cursor < candidates.length; cursor += 1) {
        const candidate = candidates[cursor];
        if (candidate && !options.includes(candidate)) options.push(candidate);
      }
      const shift = questionIndex % options.length;
      return { item, options: [...options.slice(shift), ...options.slice(0, shift)] };
    });
  }

  function constellationSVG(item, reveal) {
    const stars = item.stars || [];
    const points = stars.map(star => `<circle cx="${Number(star.x).toFixed(2)}" cy="${Number(star.y).toFixed(2)}" r="1.1"/>`).join('');
    const lines = reveal ? (item.lines || []).map(([a, b]) => {
      const first = stars.find(star => star.id === a); const second = stars.find(star => star.id === b);
      return first && second ? `<line x1="${first.x}" y1="${first.y}" x2="${second.x}" y2="${second.y}"/>` : '';
    }).join('') : '';
    return `<svg class="game-constellation-svg" viewBox="0 0 100 57" role="img" aria-label="${esc(choose('未标注的星座星点示意，仅用于辨认形态', 'Unlabelled constellation star pattern for shape recognition'))}"><g class="game-lines">${lines}</g><g class="game-stars">${points}</g></svg>`;
  }

  function renderConstellation() {
    const game = state.constellation;
    if (!game.questions.length) game.questions = constellationQuestions();
    if (!game.questions.length) return `<div class="empty-state">${choose('星座示意图未载入。', 'Constellation diagrams did not load.')}</div>`;
    const current = game.questions[game.index];
    const answered = game.answered;
    const options = current.options.map((option, index) => {
      const correct = option.id === current.item.id;
      const chosen = answered === option.id;
      const cls = answered ? correct ? 'is-correct' : chosen ? 'is-wrong' : '' : '';
      return `<button class="game-option ${cls}" type="button" data-game-act="const-option" data-value="${esc(option.id)}" ${answered ? 'disabled' : ''}>${esc(pick(option, 'name'))}</button>`;
    }).join('');
    return `<div class="game-stage">${constellationSVG(current.item, Boolean(answered))}<div class="game-question">${choose('这是哪个星座？', 'Which constellation is this?')}</div><div class="game-options">${options}</div>${answered ? `<div class="game-feedback ${answered === current.item.id ? 'is-good' : 'is-bad'}"><strong>${answered === current.item.id ? choose('答对了', 'Correct') : choose('再看看', 'Not quite')}</strong><p>${choose(`正确答案是 ${pick(current.item, 'name')}。`, `The answer is ${pick(current.item, 'name')}.`)} ${esc(pick(current.item, 'finding'))}</p><p class="fine-print">${choose('连线只用于辨认形态，不是真实星空照片或 IAU 边界。', 'Lines are a shape aid, not a photograph or IAU boundary.')}</p><button class="button button-ghost" type="button" data-game-act="const-next">${game.index + 1 >= game.questions.length ? choose('重新开始', 'Start over') : choose('下一题', 'Next question')}</button></div>` : ''}</div><p class="game-progress">${choose('进度', 'Progress')} ${game.index + 1} / ${game.questions.length} · ${choose('得分', 'Score')} ${game.score}`;
  }

  function renderBridge() {
    const bridge = state.bridge;
    const selected = bridge.selected;
    const clock = bridge.started ? (bridge.result ? bridge.elapsed : (performance.now() - bridge.startedAt) / 1000) : 0;
    const steps = BRIDGE.order.map((stepIndex, position) => {
      const used = selected.includes(stepIndex);
      return `<button class="game-step ${used ? 'is-used' : ''}" type="button" data-game-act="bridge-step" data-value="${stepIndex}" ${!bridge.started || used || bridge.result ? 'disabled' : ''}><span>${String(position + 1).padStart(2, '0')}</span>${esc(choose(...BRIDGE.steps[stepIndex]))}</button>`;
    }).join('');
    return `<div class="game-stage"><div class="game-toolbar"><button class="button button-primary" type="button" data-game-act="bridge-start">${bridge.started ? choose('重新计时', 'Restart timer') : choose('开始计时', 'Start timer')}</button><span id="game-bridge-clock" class="game-clock" role="timer" aria-live="off">${clock.toFixed(1)} s</span></div><p class="game-instruction">${choose('按找到北极星的正确顺序点击步骤；计时只用于自测，不代表实地导航。', 'Click the steps in the correct order for finding Polaris; the timer is for self-testing, not field navigation.')}</p><div class="game-step-list">${steps}</div>${bridge.result ? `<div class="game-feedback ${bridge.result.correct === 4 ? 'is-good' : 'is-bad'}"><strong>${choose(`正确位置 ${bridge.result.correct} / 4`, `Correct positions ${bridge.result.correct} / 4`)} · ${bridge.result.elapsed.toFixed(1)} s</strong><p>${esc(choose(...BRIDGE.explanation))}</p><p class="fine-print">${choose('没有地图、GNSS 或磁偏角校正时，这套方法只适用于北半球中纬度的大致定向。', 'Without a map, GNSS or magnetic-declination correction, this method gives only rough orientation at mid-northern latitudes.')}</p><button class="button button-ghost" type="button" data-game-act="bridge-reset">${choose('再来一次', 'Try again')}</button></div>` : ''}</div>`;
  }

  function renderEvolution() {
    const game = state.evolution;
    const round = EVOLUTION[game.round];
    const stages = (LIZZ.language === 'en' ? round.stagesEn : round.stages);
    const buttons = round.order.map((stageIndex) => {
      const used = game.selected.includes(stageIndex);
      return `<button class="game-step ${used ? 'is-used' : ''}" type="button" data-game-act="evo-step" data-value="${stageIndex}" ${used || game.result ? 'disabled' : ''}><span>${used ? String(game.selected.indexOf(stageIndex) + 1).padStart(2, '0') : '＋'}</span>${esc(stages[stageIndex])}</button>`;
    }).join('');
    const result = game.result;
    return `<div class="game-stage"><p class="game-instruction">${choose(`把「${round.label[0]}」的演化阶段按时间顺序点击排列。`, `Click the stages of a ${round.label[1].toLowerCase()} in time order.`)}</p><div class="game-step-list">${buttons}</div><div class="game-toolbar"><button class="button button-ghost" type="button" data-game-act="evo-reset">${choose('清空重选', 'Clear')}</button><button class="button button-primary" type="button" data-game-act="evo-check" ${game.selected.length === stages.length && !result ? '' : 'disabled'}>${choose('检查顺序', 'Check order')}</button></div>${result ? `<div class="game-feedback ${result.correct === stages.length ? 'is-good' : 'is-bad'}"><strong>${choose(`正确位置 ${result.correct} / ${stages.length}`, `Correct positions ${result.correct} / ${stages.length}`)}</strong><p>${choose('正确顺序', 'Correct order')}：${stages.map((stage, index) => `${index + 1}. ${esc(stage)}`).join(' → ')}</p><p class="fine-print">${esc(choose(...round.note))}</p>${game.round + 1 < EVOLUTION.length ? `<button class="button button-ghost" type="button" data-game-act="evo-next">${choose('下一组', 'Next set')}</button>` : `<button class="button button-ghost" type="button" data-game-act="evo-next">${choose('从第一组重来', 'Restart')}</button>`}</div>` : ''}</div>`;
  }

  function renderCulture() {
    const game = state.culture;
    const item = CULTURE[game.index];
    const answered = game.answered;
    const options = CULTURE_TYPES.map(([type, label]) => {
      const chosen = answered === type;
      const cls = answered ? type === item.type ? 'is-correct' : chosen ? 'is-wrong' : '' : '';
      return `<button class="game-option ${cls}" type="button" data-game-act="culture-option" data-value="${type}" ${answered ? 'disabled' : ''}>${esc(choose(...label))}</button>`;
    }).join('');
    return `<div class="game-stage"><p class="game-question">${esc(choose(item.zh, item.en))}</p><div class="game-options">${options}</div>${answered ? `<div class="game-feedback ${answered === item.type ? 'is-good' : 'is-bad'}"><strong>${answered === item.type ? choose('判断正确', 'Correct') : choose('判断有误', 'Not quite')}</strong><p>${esc(choose(...item.explain))}</p><a class="text-button" href="${item.link}">${esc(choose(...item.linkLabel))} ↗</a><button class="button button-ghost" type="button" data-game-act="culture-next">${game.index + 1 >= CULTURE.length ? choose('重新开始', 'Start over') : choose('下一题', 'Next statement')}</button></div>` : ''}</div><p class="game-progress">${choose('进度', 'Progress')} ${game.index + 1} / ${CULTURE.length} · ${choose('得分', 'Score')} ${game.score}`;
  }

  function render() {
    const container = $('games-grid');
    if (!container || !DATA) return;
    if (!state.constellation.questions.length) state.constellation.questions = constellationQuestions();
    container.innerHTML = `<article class="game-card" aria-labelledby="game-constellation-title"><header><span>G1 · ${choose('识别', 'Identify')}</span><h3 id="game-constellation-title">${choose('猜星座', 'Guess the constellation')}</h3><p>${choose('绑定 88 星座目录 · 只看星点，选出星座；答题后显示辅助连线。', 'Bound to the 88-constellation catalogue: read the unlabelled stars, choose a name, then reveal the aid lines.')}</p></header>${renderConstellation()}${gameFooter('constellation')}</article>
    <article class="game-card" aria-labelledby="game-bridge-title"><header><span>G5 · ${choose('定位', 'Locate')}</span><h3 id="game-bridge-title">${choose('星桥计时', 'Star-bridge timer')}</h3><p>${choose('绑定四季认星 · 按顺序排列寻北步骤，计时自测。', 'Bound to seasonal recognition: order the steps for finding north and time yourself.')}</p></header>${renderBridge()}${gameFooter('bridge')}</article>
    <article class="game-card" aria-labelledby="game-evolution-title"><header><span>G11 · ${choose('解释', 'Explain')}</span><h3 id="game-evolution-title">${choose('恒星演化排序', 'Stellar evolution order')}</h3><p>${choose('绑定恒星演化实验 · 区分太阳质量与大质量恒星的结局。', 'Bound to the stellar-evolution lab: separate Sun-like and massive-star outcomes.')}</p></header>${renderEvolution()}${gameFooter('evolution')}</article>
    <article class="game-card" aria-labelledby="game-culture-title"><header><span>G14 · ${choose('科学标注', 'Science literacy')}</span><h3 id="game-culture-title">${choose('科学还是文化', 'Science or culture?')}</h3><p>${choose('绑定中国星官与科学标注 · 判断一句话属于科学事实、文化叙事还是常见误解。', 'Bound to Chinese asterisms and science labelling: classify a statement as scientific fact, cultural narrative or misconception.')}</p></header>${renderCulture()}${gameFooter('culture')}</article>`;
    updateBridgeClock();
  }

  function updateBridgeClock() {
    const node = $('game-bridge-clock');
    if (!node || !state.bridge.started || state.bridge.result) return;
    node.textContent = `${((performance.now() - state.bridge.startedAt) / 1000).toFixed(1)} s`;
  }

  function startBridge() {
    if (bridgeTimer) clearInterval(bridgeTimer);
    state.bridge = { started: true, startedAt: performance.now(), selected: [], result: null, elapsed: 0 };
    bridgeTimer = setInterval(updateBridgeClock, 100);
    render();
  }

  function finishBridge() {
    if (bridgeTimer) { clearInterval(bridgeTimer); bridgeTimer = null; }
    const elapsed = (performance.now() - state.bridge.startedAt) / 1000;
    const correct = state.bridge.selected.filter((value, index) => value === [0, 1, 2, 3][index]).length;
    state.bridge.result = { correct, elapsed };
    if (correct === 4) saveResult('bridge', 4, 4, `${elapsed.toFixed(1)} s`);
    render();
  }

  function bind() {
    const container = $('games-grid');
    if (!container || container.dataset.bound) return;
    container.dataset.bound = 'true';
    container.addEventListener('click', event => {
      const button = event.target.closest('[data-game-act]');
      if (!button) return;
      const act = button.dataset.gameAct;
      if (act === 'const-option') {
        const game = state.constellation;
        game.answered = button.dataset.value;
        if (game.answered === game.questions[game.index].item.id) game.score += 1;
        render();
      } else if (act === 'const-next') {
        const game = state.constellation;
        if (game.index + 1 >= game.questions.length) {
          saveResult('constellation', game.score, game.questions.length);
          state.constellation = { questions: constellationQuestions(), index: 0, score: 0, answered: null };
        } else {
          game.index += 1;
          game.answered = null;
        }
        render();
      } else if (act === 'bridge-start') {
        startBridge();
      } else if (act === 'bridge-step') {
        if (!state.bridge.started || state.bridge.result) return;
        state.bridge.selected.push(Number(button.dataset.value));
        if (state.bridge.selected.length === 4) finishBridge(); else render();
      } else if (act === 'bridge-reset') {
        if (bridgeTimer) { clearInterval(bridgeTimer); bridgeTimer = null; }
        state.bridge = { started: false, startedAt: 0, selected: [], result: null, elapsed: 0 };
        render();
      } else if (act === 'evo-step') {
        if (state.evolution.result) return;
        state.evolution.selected.push(Number(button.dataset.value));
        render();
      } else if (act === 'evo-reset') {
        state.evolution.selected = [];
        state.evolution.result = null;
        render();
      } else if (act === 'evo-check') {
        const round = EVOLUTION[state.evolution.round];
        const score = state.evolution.selected.filter((value, index) => value === index).length;
        state.evolution.result = { correct: score };
        saveResult('evolution', score, round.stages.length, round.label[0]);
        render();
      } else if (act === 'evo-next') {
        state.evolution.round = (state.evolution.round + 1) % EVOLUTION.length;
        state.evolution.selected = [];
        state.evolution.result = null;
        render();
      } else if (act === 'culture-option') {
        const game = state.culture;
        game.answered = button.dataset.value;
        if (game.answered === CULTURE[game.index].type) game.score += 1;
        render();
      } else if (act === 'culture-next') {
        const game = state.culture;
        if (game.index + 1 >= CULTURE.length) {
          saveResult('culture', game.score, CULTURE.length);
          state.culture = { index: 0, score: 0, answered: null };
        } else {
          game.index += 1;
          game.answered = null;
        }
        render();
      }
    });
  }

  function init(data) {
    DATA = data;
    bind();
    render();
  }

  return { init, render };
})();
