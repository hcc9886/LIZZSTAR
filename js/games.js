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
    culture: { index: 0, score: 0, answered: null },
    plan: { scenarioIndex: 0, answers: {}, submitted: false, score: 0 },
    daily: { answered: null }
  };

  const DAILY = [
    {
      q: ['北极星是夜空中最亮的星。', 'Polaris is the brightest star in the night sky.'],
      options: [['正确', 'True'], ['错误', 'False'], ['只有冬天正确', 'Only in winter']],
      answer: 1,
      explain: ['天狼星更亮；北极星约 2 等，重要性来自靠近北天极。', 'Sirius is brighter; Polaris is about magnitude 2 and matters because it lies near the pole.']
    },
    {
      q: ['月相变化的主要原因是？', 'What mainly causes Moon phases?'],
      options: [['地球影子落在月面', 'Earth’s shadow on the Moon'], ['太阳照亮月球可见半球的角度变化', 'The changing angle of the Sun-lit hemisphere'], ['月球自转速度变化', 'Changes in the Moon’s rotation']],
      answer: 1,
      explain: ['月相来自日—月—地几何；地球影子造成的是月食。', 'Phases come from Sun–Moon–Earth geometry; Earth’s shadow causes lunar eclipses.']
    },
    {
      q: ['猎户座腰带通常有几颗醒目亮星？', 'How many bright stars usually form Orion’s Belt?'],
      options: [['2 颗', '2'], ['3 颗', '3'], ['5 颗', '5']],
      answer: 1,
      explain: ['参宿一、参宿二、参宿三三颗星排成腰带。', 'Alnitak, Alnilam and Mintaka form the Belt.']
    },
    {
      q: ['1 AU 表示什么？', 'What does 1 AU mean?'],
      options: [['日地平均距离', 'Average Earth–Sun distance'], ['光一年走的距离', 'Distance light travels in a year'], ['地月平均距离', 'Average Earth–Moon distance']],
      answer: 0,
      explain: ['1 AU 约 1.496 亿公里；光年约 9.46 万亿公里。', '1 AU is about 149.6 million km; a light-year is about 9.46 trillion km.']
    },
    {
      q: ['OBAFGKM 光谱型中，表面温度最高的是？', 'In OBAFGKM, which spectral type is hottest?'],
      options: [['O 型', 'Type O'], ['G 型', 'Type G'], ['M 型', 'Type M']],
      answer: 0,
      explain: ['O 型温度最高、偏蓝；M 型温度较低、偏红。', 'Type O is hottest and blue; type M is cooler and red.']
    },
    {
      q: ['北斗七星属于哪个星座？', 'The Big Dipper belongs to which constellation?'],
      options: [['大熊座', 'Ursa Major'], ['小熊座', 'Ursa Minor'], ['天龙座', 'Draco']],
      answer: 0,
      explain: ['北斗是大熊座内的星群（asterism），并非独立星座。', 'The Dipper is an asterism inside Ursa Major, not a separate constellation.']
    },
    {
      q: ['英仙座流星雨的母体通常是？', 'What is the usual parent body of the Perseids?'],
      options: [['斯威夫特—塔特尔彗星', 'Comet Swift–Tuttle'], ['哈雷彗星', 'Comet Halley'], ['小行星带', 'The asteroid belt']],
      answer: 0,
      explain: ['地球穿过斯威夫特—塔特尔彗星留下的尘埃带，形成英仙座流星雨。', 'Earth crosses dust left by Comet Swift–Tuttle, producing the Perseids.']
    },
    {
      q: ['月全食发生时，正确的几何关系是？', 'Which geometry produces a total lunar eclipse?'],
      options: [['日—地—月接近共线，地球影子落到月面', 'Sun–Earth–Moon near alignment, with Earth’s shadow on the Moon'], ['日—月—地共线，月球影子落到地球', 'Sun–Moon–Earth alignment, with the Moon’s shadow on Earth'], ['太阳被云遮住', 'Clouds covering the Sun']],
      answer: 0,
      explain: ['月全食是地球影子落到月面；日—月—地共线且月影落地则是日食。', 'A lunar eclipse puts Earth’s shadow on the Moon; Sun–Moon–Earth alignment with the Moon’s shadow on Earth is a solar eclipse.']
    }
  ];

  function todayKey() {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 10);
  }

  function dailyIndex(dateKey = todayKey()) {
    let hash = 0;
    for (const char of String(dateKey)) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    return hash % DAILY.length;
  }

  function dailyStreak(records, dateKey = todayKey()) {
    const dates = new Set((records || []).filter(item => item.game === 'daily').map(item => String(item.id).replace('daily-', '')));
    let streak = 0;
    const cursor = new Date(`${dateKey}T00:00:00Z`);
    while (dates.has(cursor.toISOString().slice(0, 10))) {
      streak += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    return streak;
  }

  function renderDaily() {
    const key = todayKey();
    const item = DAILY[dailyIndex(key)];
    const answered = state.daily.answered;
    const records = LIZZ.readStore('lizzstar-games', []);
    const completed = records.some(record => record.id === `daily-${key}`);
    const streak = dailyStreak(records, key);
    const options = item.options.map((option, index) => {
      const chosen = answered === index;
      const cls = completed || answered !== null ? index === item.answer ? 'is-correct' : chosen ? 'is-wrong' : '' : '';
      return `<button class="game-option ${cls}" type="button" data-game-act="daily-option" data-value="${index}" ${completed || answered !== null ? 'disabled' : ''}>${esc(choose(...option))}</button>`;
    }).join('');
    const feedback = completed || answered !== null
      ? `<div class="game-feedback ${(completed || answered === item.answer) ? 'is-good' : 'is-bad'}"><strong>${(completed || answered === item.answer) ? choose('答对了', 'Correct') : choose('再看看', 'Not quite')}</strong><p>${esc(choose(...item.explain))}</p>${completed ? `<p class="fine-print">${choose('今天已经完成，明天再来。', 'Completed for today; come back tomorrow.')}</p>` : ''}</div>`
      : '';
    return `<div class="game-stage"><div class="game-question">${esc(choose(...item.q))}</div><div class="game-options">${options}</div>${feedback}</div><p class="game-progress">${choose('连续完成', 'Streak')} ${streak} ${choose('天', 'days')}`;
  }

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

  const PLAN = [
    {
      id: 'perseids',
      title: ['英仙座流星雨拍摄计划', 'Perseids shooting plan'],
      context: ['2026-08-12 夜间 · 郊外 Bortle 4 · 新月约 0% 受光', 'Night of 2026-08-12 · rural Bortle 4 · new Moon, about 0% illuminated'],
      questions: [
        {
          q: ['最合适的拍摄时段？', 'Best shooting window?'],
          options: [
            ['整夜守候，辐射点升高后更佳', 'All night; better once the radiant climbs'],
            ['只在日落后 10 分钟内', 'Only within 10 minutes after sunset'],
            ['正午前后', 'Around local noon'],
            ['等月亮升起后再拍', 'Wait until the Moon rises']
          ],
          answer: 0,
          explain: ['英仙座辐射点后半夜升高，新月无月光干扰；整夜守候能覆盖更多流星。', 'The Perseid radiant climbs after midnight and the new Moon leaves dark skies; a full night covers more meteors.']
        },
        {
          q: ['器材与拍摄方式？', 'Equipment and capture method?'],
          options: [
            ['广角大光圈 + 三脚架 + 间隔快门', 'Wide fast lens + tripod + interval shutter'],
            ['长焦只拍一颗流星特写', 'Telephoto for a single meteor close-up'],
            ['手持手机不固定', 'Handheld phone without support'],
            ['高倍望远镜目视', 'High-power telescope visual only']
          ],
          answer: 0,
          explain: ['流星随机出现，广角能覆盖更大天区；三脚架与间隔快门保证连续记录。', 'Meteors appear randomly; a wide field covers more sky, while a tripod and interval shutter keep recording continuously.']
        },
        {
          q: ['起始参数的合理方向？', 'Reasonable starting settings?'],
          options: [
            ['f/2.8、ISO 3200、15–20 秒连拍后筛选', 'f/2.8, ISO 3200, 15–20 s frames, then select'],
            ['f/16、ISO 100、1/1000 秒', 'f/16, ISO 100, 1/1000 s'],
            ['f/1.4、ISO 100、1 秒', 'f/1.4, ISO 100, 1 s'],
            ['自动模式 + 闪光灯', 'Auto mode with flash']
          ],
          answer: 0,
          explain: ['大光圈与较高 ISO 提高捕捉暗弱流星的机会；15–20 秒兼顾星点与流星，实际需试拍调整。', 'A fast aperture and higher ISO improve the chance of catching faint meteors; 15–20 s balances stars and meteors and needs test frames.']
        },
        {
          q: ['对月相与条件的判断？', 'Assessment of Moon and conditions?'],
          options: [
            ['新月约 0% 受光，是近年很好的条件', 'New Moon at about 0%, an excellent year'],
            ['满月最有利', 'Full Moon is best'],
            ['月光很强，必须缩短曝光', 'Strong moonlight requires shorter exposures'],
            ['月相无关，可以忽略', 'Moon phase is irrelevant']
          ],
          answer: 0,
          explain: ['2026 年英仙座极大接近新月，月光干扰很小；仍需现场天气、云量与光害判断。', 'The 2026 Perseid maximum is near new Moon, so moonlight interference is small; local weather, cloud and skyglow still matter.']
        }
      ]
    },
    {
      id: 'lunar-eclipse',
      title: ['月全食记录计划', 'Total lunar eclipse plan'],
      context: ['2026-03-03 傍晚 · 中国东部 · 月出后可见', 'Evening of 2026-03-03 · eastern China · visible after moonrise'],
      questions: [
        {
          q: ['何时到场更稳妥？', 'When should you be set up?'],
          options: [
            ['初亏前到位，覆盖食既到复圆', 'Before first contact, covering totality through last contact'],
            ['食甚前 5 分钟才到', 'Five minutes before greatest eclipse'],
            ['正午', 'Local noon'],
            ['月落之后', 'After moonset']
          ],
          answer: 0,
          explain: ['北京时间初亏约 17:50、食既 19:04、食甚 19:33、复圆 21:17；提前到场可校准构图与曝光。', 'China Standard Time: partial begins about 17:50, totality 19:04, greatest 19:33, last contact 21:17. Arrive early to frame and test exposures.']
        },
        {
          q: ['器材选择？', 'Equipment choice?'],
          options: [
            ['长焦 200–600 mm + 三脚架 + 间隔拍摄', '200–600 mm telephoto + tripod + interval shooting'],
            ['超广角手持', 'Ultra-wide handheld'],
            ['显微镜', 'Microscope'],
            ['不用镜头', 'No lens']
          ],
          answer: 0,
          explain: ['月面细节需要较长焦距和稳定支撑；间隔拍摄能记录食分变化。', 'Lunar detail needs a longer focal length and stable support; interval shooting records the changing umbra.']
        },
        {
          q: ['全食阶段曝光怎么处理？', 'How should exposure change during totality?'],
          options: [
            ['按亮度分支试拍并适当延长', 'Bracket by brightness and lengthen exposures'],
            ['始终用白天参数', 'Keep daytime settings'],
            ['最大光圈 + 闪光灯', 'Maximum aperture with flash'],
            ['完全不调整', 'Never adjust']
          ],
          answer: 0,
          explain: ['全食阶段月亮明显变暗，需要更长曝光或更高 ISO；应以直方图与高光保护为准试拍。', 'Totality is much darker and needs longer exposures or higher ISO; bracket using the histogram while protecting highlights.']
        },
        {
          q: ['可见性边界怎么理解？', 'How should visibility be understood?'],
          options: [
            ['中国大部分地区月出后可见，西部可能错过初亏，以当地月出为准', 'Most of China can see it after moonrise; western regions may miss first contact'],
            ['全国同时可见全过程', 'All China sees the whole eclipse simultaneously'],
            ['不需要考虑月出', 'Moonrise does not matter'],
            ['月食不能用相机拍', 'Lunar eclipses cannot be photographed']
          ],
          answer: 0,
          explain: ['月食可见性取决于当地月出时间与天气；西部月出较晚，可能错过初亏，不能一概而论。', 'Visibility depends on local moonrise and weather; western regions may miss first contact, so no single claim fits everywhere.']
        }
      ]
    }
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

  function renderPlan() {
    const game = state.plan;
    const scenario = PLAN[game.scenarioIndex];
    const submitted = game.submitted;
    const questions = scenario.questions.map((question, questionIndex) => {
      const selected = game.answers[questionIndex];
      const correct = question.answer;
      const options = question.options.map((option, optionIndex) => {
        const chosen = selected === optionIndex;
        const cls = submitted ? (optionIndex === correct ? 'is-correct' : chosen ? 'is-wrong' : '') : chosen ? 'is-selected' : '';
        return `<button class="game-option ${cls}" type="button" data-game-act="plan-answer" data-q="${questionIndex}" data-value="${optionIndex}" ${submitted ? 'disabled' : ''}>${esc(choose(...option))}</button>`;
      }).join('');
      const feedback = submitted
        ? `<p class="game-explain ${selected === correct ? 'is-good' : 'is-bad'}">${selected === correct ? choose('正确', 'Correct') : `${choose('应选', 'Correct answer')}：${esc(choose(...question.options[correct]))}`} · ${esc(choose(...question.explain))}</p>`
        : '';
      return `<fieldset class="game-quiz"><legend>${questionIndex + 1}. ${esc(choose(...question.q))}</legend><div class="game-options">${options}</div>${feedback}</fieldset>`;
    }).join('');
    const answered = Object.keys(game.answers).length === scenario.questions.length;
    return `<div class="game-stage"><p class="game-instruction">${esc(choose(...scenario.context))}</p>${questions}<div class="game-toolbar"><button class="button button-ghost" type="button" data-game-act="plan-reset">${choose('重新作答', 'Reset answers')}</button><button class="button button-primary" type="button" data-game-act="plan-submit" ${answered && !submitted ? '' : 'disabled'}>${choose('提交计划', 'Submit plan')}</button><button class="button button-ghost" type="button" data-game-act="plan-switch">${choose('换个场景', 'Switch scenario')}</button></div>${submitted ? `<div class="game-feedback ${game.score === scenario.questions.length ? 'is-good' : 'is-bad'}"><strong>${choose(`得分 ${game.score} / ${scenario.questions.length}`, `Score ${game.score} / ${scenario.questions.length}`)}</strong><p>${choose('计划的每一环都需要现场复核：天气、月出、光害、器材与安全。这里只检查决策顺序。', 'Every step still needs on-site checking: weather, moonrise, skyglow, equipment and safety. This only checks the decision order.')}</p></div>` : ''}</div>`;
  }

  function render() {
    const container = $('games-grid');
    if (!container || !DATA) return;
    if (!state.constellation.questions.length) state.constellation.questions = constellationQuestions();
    container.innerHTML = `<article class="game-card" aria-labelledby="game-daily-title"><header><span>G21 · ${choose('每日', 'Daily')}</span><h3 id="game-daily-title">${choose('每日一题', 'Daily question')}</h3><p>${choose('绑定全部课程节点 · 按本地日期轮换，同一天题目相同；连续完成记录本机。', 'Bound to all course nodes: one question per local day, with a local streak.')}</p></header>${renderDaily()}${gameFooter('daily')}</article>
    <article class="game-card" aria-labelledby="game-constellation-title"><header><span>G1 · ${choose('识别', 'Identify')}</span><h3 id="game-constellation-title">${choose('猜星座', 'Guess the constellation')}</h3><p>${choose('绑定 88 星座目录 · 只看星点，选出星座；答题后显示辅助连线。', 'Bound to the 88-constellation catalogue: read the unlabelled stars, choose a name, then reveal the aid lines.')}</p></header>${renderConstellation()}${gameFooter('constellation')}</article>
    <article class="game-card" aria-labelledby="game-bridge-title"><header><span>G5 · ${choose('定位', 'Locate')}</span><h3 id="game-bridge-title">${choose('星桥计时', 'Star-bridge timer')}</h3><p>${choose('绑定四季认星 · 按顺序排列寻北步骤，计时自测。', 'Bound to seasonal recognition: order the steps for finding north and time yourself.')}</p></header>${renderBridge()}${gameFooter('bridge')}</article>
    <article class="game-card" aria-labelledby="game-evolution-title"><header><span>G11 · ${choose('解释', 'Explain')}</span><h3 id="game-evolution-title">${choose('恒星演化排序', 'Stellar evolution order')}</h3><p>${choose('绑定恒星演化实验 · 区分太阳质量与大质量恒星的结局。', 'Bound to the stellar-evolution lab: separate Sun-like and massive-star outcomes.')}</p></header>${renderEvolution()}${gameFooter('evolution')}</article>
    <article class="game-card" aria-labelledby="game-culture-title"><header><span>G14 · ${choose('科学标注', 'Science literacy')}</span><h3 id="game-culture-title">${choose('科学还是文化', 'Science or culture?')}</h3><p>${choose('绑定中国星官与科学标注 · 判断一句话属于科学事实、文化叙事还是常见误解。', 'Bound to Chinese asterisms and science labelling: classify a statement as scientific fact, cultural narrative or misconception.')}</p></header>${renderCulture()}${gameFooter('culture')}</article>
    <article class="game-card" aria-labelledby="game-plan-title"><header><span>G17 · ${choose('迁移', 'Transfer')}</span><h3 id="game-plan-title">${choose('观测计划挑战', 'Observing-plan challenge')}</h3><p>${choose('绑定摄影学院与天历 · 为真实场景选择时间、器材、参数与可见性判断。', 'Bound to the photography academy and almanac: choose timing, equipment, settings and visibility for real scenarios.')}</p></header>${renderPlan()}${gameFooter('plan')}</article>`;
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
      if (act === 'daily-option') {
        const key = todayKey();
        if (state.daily.answered !== null) return;
        const item = DAILY[dailyIndex(key)];
        const value = Number(button.dataset.value);
        state.daily.answered = value;
        if (value === item.answer) {
          const records = LIZZ.readStore('lizzstar-games', []);
          if (!records.some(record => record.id === `daily-${key}`)) {
            LIZZ.writeStore('lizzstar-games', [{ id: `daily-${key}`, game: 'daily', score: 1, total: 1, date: new Date().toISOString(), detail: key }, ...records].slice(0, 200));
          }
        }
        render();
      } else if (act === 'const-option') {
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
      } else if (act === 'plan-answer') {
        if (state.plan.submitted) return;
        state.plan.answers[Number(button.dataset.q)] = Number(button.dataset.value);
        render();
      } else if (act === 'plan-submit') {
        const scenario = PLAN[state.plan.scenarioIndex];
        if (state.plan.submitted || Object.keys(state.plan.answers).length !== scenario.questions.length) return;
        const score = scenario.questions.filter((question, index) => state.plan.answers[index] === question.answer).length;
        state.plan.score = score;
        state.plan.submitted = true;
        saveResult('plan', score, scenario.questions.length, scenario.title[0]);
        render();
      } else if (act === 'plan-reset') {
        state.plan.answers = {};
        state.plan.submitted = false;
        state.plan.score = 0;
        render();
      } else if (act === 'plan-switch') {
        state.plan = { scenarioIndex: (state.plan.scenarioIndex + 1) % PLAN.length, answers: {}, submitted: false, score: 0 };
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

  const api = { init, render, dailyIndex, dailyStreak, daily: DAILY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  return api;
})();
