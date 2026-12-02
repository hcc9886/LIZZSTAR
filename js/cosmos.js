/* 尺度可视化与常见误解卡：纯前端、无外部依赖；视觉为教学近似。 */
window.LIZZ_COSMOS = (() => {
  'use strict';
  const C = 299792458;
  const OBJECTS = [
    { log: 7.1, label: ['地球直径', 'Earth diameter'] },
    { log: 8.59, label: ['地月距离', 'Earth–Moon distance'] },
    { log: 11.18, label: ['日地距离（1 AU）', 'Sun–Earth distance (1 AU)'] },
    { log: 12.65, label: ['海王星轨道', 'Neptune orbit'] },
    { log: 15.98, label: ['1 光年', '1 light-year'] },
    { log: 16.6, label: ['比邻星', 'Proxima Centauri'] },
    { log: 20.99, label: ['银河系直径', 'Milky Way diameter'] },
    { log: 22.5, label: ['本星系群', 'Local Group'] },
    { log: 26.94, label: ['可观测宇宙', 'Observable universe'] }
  ];
  const TIMELINE = [
    { id: 'big-bang', age: ['138 亿年前', '13.8 billion years ago'], label: ['大爆炸', 'Big Bang'], detail: ['宇宙从极热极密状态开始膨胀；它不是“在已有空间里炸开”，而是空间本身在膨胀。', 'The universe expanded from a hot, dense state; it did not explode into existing space—space itself expanded.'] },
    { id: 'first-stars', age: ['136 亿年前', '13.6 billion years ago'], label: ['第一代恒星', 'First stars'], detail: ['最早的大质量恒星点燃，开始把氢和氦合成更重元素；它们为后来的行星与生命准备材料。', 'The first massive stars ignited and began forging heavier elements from hydrogen and helium, preparing material for later planets and life.'] },
    { id: 'solar-system', age: ['46 亿年前', '4.6 billion years ago'], label: ['太阳系形成', 'Solar System forms'], detail: ['太阳与行星从分子云坍缩形成；太阳只是银河系中数千亿颗恒星之一。', 'The Sun and planets formed from a collapsing molecular cloud; the Sun is one of hundreds of billions of stars in the Milky Way.'] },
    { id: 'earth', age: ['45.4 亿年前', '4.54 billion years ago'], label: ['地球形成', 'Earth forms'], detail: ['地球在年轻太阳周围吸积成形，随后经历撞击、熔融与冷却，逐渐出现海洋与大气。', 'Earth accreted around the young Sun, then underwent impacts, melting and cooling before oceans and an atmosphere emerged.'] },
    { id: 'life', age: ['38 亿年前', '3.8 billion years ago'], label: ['最早生命证据', 'Earliest life evidence'], detail: ['古老岩石与同位素记录提示，至少约 35–38 亿年前已有生命活动；早期生命如何起源仍是研究前沿。', 'Ancient rocks and isotopic records suggest life was active by at least 3.5–3.8 billion years ago; how it originated remains a research frontier.'] },
    { id: 'cambrian', age: ['5.4 亿年前', '540 million years ago'], label: ['寒武纪生命大爆发', 'Cambrian explosion'], detail: ['动物体型与生态位迅速多样化，化石记录中出现了大量现代动物门类的早期代表。', 'Animal body plans and ecological roles diversified rapidly, with early representatives of many modern phyla appearing in the fossil record.'] },
    { id: 'humans', age: ['30 万年前', '300,000 years ago'], label: ['智人出现', 'Homo sapiens appears'], detail: ['现代人类在非洲演化出现；与 138 亿年的宇宙史相比，这只是最后一瞬。', 'Modern humans evolved in Africa—merely the last instant of a 13.8-billion-year cosmic history.'] }
  ];

  function renderTimeline() {
    const list = document.getElementById('cosmic-timeline-list');
    if (!list) return;
    list.innerHTML = TIMELINE.map(item => `<li><span class="timeline-age">${esc(choose(...item.age))}</span><span class="timeline-dot" aria-hidden="true"></span><div><strong>${esc(choose(...item.label))}</strong><p>${esc(choose(...item.detail))}</p></div></li>`).join('');
  }

  const MISCONCEPTIONS = [
    {
      wrong: ['北极星是夜空中最亮的星。', 'Polaris is the brightest star in the night sky.'],
      right: ['天狼星更亮；北极星约 2 等，重要性来自靠近北天极。', 'Sirius is brighter; Polaris is about magnitude 2 and matters because it lies near the pole.'],
      why: ['亮度和位置是两件事。用“最亮”记北极星会掩盖它真正的指北作用。', 'Brightness and position are different. Calling Polaris the brightest hides its real role as a north indicator.']
    },
    {
      wrong: ['星座就是星群。', 'A constellation is the same as an asterism.'],
      right: ['星座是 IAU 划定的天区；北斗七星这类星群是 asterism，可位于一个星座内。', 'A constellation is an IAU sky region; the Big Dipper is an asterism inside one constellation.'],
      why: ['把两者混同会让“星座边界”和“几颗星组成的图案”无法区分。', 'Mixing them makes it impossible to distinguish official boundaries from a pattern of a few stars.']
    },
    {
      wrong: ['月相变化是地球影子造成的。', 'Moon phases are caused by Earth’s shadow.'],
      right: ['月相来自日—月—地几何与可见受光半球；地球影子落到月面时才发生月食。', 'Phases come from Sun–Moon–Earth geometry and the visible lit hemisphere; Earth’s shadow on the Moon is a lunar eclipse.'],
      why: ['月食是少数事件，月相每月循环；两者机制不同。', 'Eclipses are rare events, while phases repeat monthly; the mechanisms differ.']
    },
    {
      wrong: ['冬季地球离太阳更近，所以更冷。', 'Earth is closer to the Sun in winter, so winter is colder.'],
      right: ['季节主要由地轴倾角造成的太阳高度与日照时长变化决定，不是日地距离。', 'Seasons are driven mainly by solar altitude and daylight length from axial tilt, not by Earth–Sun distance.'],
      why: ['北半球冬季时地球反而接近近日点；距离无法解释南北半球季节相反。', 'Earth is near perihelion during northern winter; distance cannot explain opposite seasons in the two hemispheres.']
    }
  ];
  const choose = (zh, en) => LIZZ.choose(zh, en);
  const esc = value => LIZZ.escapeHTML(value);

  function nearest(log) {
    return OBJECTS.reduce((best, item) => Math.abs(item.log - log) < Math.abs(best.log - log) ? item : best, OBJECTS[0]);
  }

  function formatLength(meters) {
    if (meters >= 9.4607e24) return `${(meters / 9.4607e24).toFixed(1)} ${choose('十亿光年', 'billion ly')}`;
    if (meters >= 9.4607e15) return `${(meters / 9.4607e15).toFixed(2)} ${choose('光年', 'ly')}`;
    if (meters >= 1.495978707e11) return `${(meters / 1.495978707e11).toFixed(2)} AU`;
    if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
    return `${meters.toFixed(0)} m`;
  }

  function formatDuration(seconds) {
    if (seconds < 1) return `${seconds.toFixed(3)} ${choose('秒', 's')}`;
    if (seconds < 60) return `${seconds.toFixed(1)} ${choose('秒', 's')}`;
    if (seconds < 3600) return `${(seconds / 60).toFixed(1)} ${choose('分钟', 'min')}`;
    if (seconds < 86400) return `${(seconds / 3600).toFixed(1)} ${choose('小时', 'h')}`;
    if (seconds < 31557600) return `${(seconds / 86400).toFixed(1)} ${choose('天', 'days')}`;
    const years = seconds / 31557600;
    if (years >= 1e6) return `${(years / 1e9).toFixed(1)} ${choose('十亿年', 'billion years')}`;
    return `${years.toFixed(1)} ${choose('年', 'years')}`;
  }

  function scaleAt(log) {
    const meters = Math.pow(10, log);
    return { meters, nearest: nearest(log), length: formatLength(meters), light: formatDuration(meters / C) };
  }

  function render() {
    const slider = document.getElementById('cosmos-slider');
    const output = document.getElementById('cosmos-output');
    if (slider && output) {
      const log = Number(slider.value);
      const info = scaleAt(log);
      const aria = choose(`十的 ${log.toFixed(1)} 次方米`, `10 to the power ${log.toFixed(1)} metres`);
      output.innerHTML = `<strong aria-label="${esc(aria)}">10<sup>${log.toFixed(1)}</sup> m</strong><span>${esc(info.length)} · ${esc(choose(...info.nearest.label))}</span><small>${esc(choose('光穿过这段距离约需', 'Light takes about'))} ${esc(info.light)}</small>`;
    }
    renderTimeline();
    const grid = document.getElementById('misconception-grid');
    if (grid) {
      grid.innerHTML = MISCONCEPTIONS.map(item => `<article class="misconception-card"><p class="mini-label">${choose('常见误解', 'MISCONCEPTION')}</p><p class="misconception-wrong">${esc(choose(...item.wrong))}</p><p class="misconception-right"><strong>${choose('正确说法', 'Correct')}</strong> ${esc(choose(...item.right))}</p><p class="fine-print">${esc(choose(...item.why))}</p></article>`).join('');
    }
  }

  function init() {
    const slider = document.getElementById('cosmos-slider');
    slider?.addEventListener('input', render);
    render();
  }

  const api = { scaleAt, formatLength, formatDuration, timeline: TIMELINE, render, init };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  return api;
})();
