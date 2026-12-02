/* 猎户座区域多天体类型对照：教学示意，不是精确天图。 */
window.LIZZ_ORION = (() => {
  'use strict';
  const choose = (zh, en) => LIZZ.choose(zh, en);
  const esc = value => LIZZ.escapeHTML(value);
  const STARS = [
    [44, 5], [32, 16], [56, 18], [41, 36], [47, 34], [53, 32], [38, 52], [58, 50]
  ];
  const LINES = [[0, 1], [0, 2], [1, 3], [2, 5], [3, 4], [4, 5], [3, 6], [5, 7], [6, 7]];
  const CATEGORIES = [
    { id: 'bright', label: ['亮星', 'Bright stars'], text: ['参宿四（红超巨星）与参宿七（蓝超巨星）肉眼即可分辨；颜色差异反映表面温度。', 'Betelgeuse (red supergiant) and Rigel (blue supergiant) are visible to the naked eye; their colour difference reflects surface temperature.'] },
    { id: 'multiple', label: ['双星 / 多星系统', 'Double / multiple stars'], text: ['猎户座θ¹（Trapezium）是年轻的多星系统；小口径望远镜即可分解出数颗成员星。', 'Theta Orionis (the Trapezium) is a young multiple system; a small telescope can split several members.'] },
    { id: 'nebula', label: ['星云', 'Nebula'], text: ['M42 猎户座大星云是发光气体与尘埃云；双筒可见模糊光斑，望远镜可看出云气结构。', 'M42, the Orion Nebula, is a glowing cloud of gas and dust; binoculars show a fuzzy patch and a telescope reveals structure.'] },
    { id: 'cluster', label: ['疏散星团', 'Open cluster'], text: ['Trapezium 星团由年轻恒星组成，与 M42 同处一个恒星形成区；分类可与多星系统重叠。', 'The Trapezium cluster consists of young stars in the same star-forming region as M42; its classification overlaps with a multiple system.'] }
  ];
  const OBJECTS = [
    { id: 'betelgeuse', x: 32, y: 16, category: 'bright', label: ['参宿四', 'Betelgeuse'] },
    { id: 'rigel', x: 58, y: 50, category: 'bright', label: ['参宿七', 'Rigel'] },
    { id: 'trapezium', x: 43, y: 37, category: 'multiple', label: ['θ¹ 多星系统', 'Theta¹ multiple'] },
    { id: 'm42', x: 41, y: 41, category: 'nebula', label: ['M42 星云', 'M42 nebula'] },
    { id: 'cluster', x: 47, y: 40, category: 'cluster', label: ['Trapezium 星团', 'Trapezium cluster'] }
  ];
  let active = 'all';

  function svg() {
    const lines = LINES.map(([a, b]) => `<line x1="${STARS[a][0]}" y1="${STARS[a][1]}" x2="${STARS[b][0]}" y2="${STARS[b][1]}"/>`).join('');
    const stars = STARS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1"/>`).join('');
    const markers = OBJECTS.map(item => `<g class="orion-marker ${item.category}" data-category="${item.category}" transform="translate(${item.x} ${item.y})"><circle r="2.6"/><text y="-4">${esc(choose(...item.label))}</text></g>`).join('');
    return `<g class="orion-lines">${lines}</g><g class="orion-stars">${stars}</g>${markers}`;
  }

  function render() {
    const filters = document.getElementById('orion-filters');
    const map = document.getElementById('orion-svg');
    const notes = document.getElementById('orion-notes');
    if (!filters || !map || !notes) return;
    filters.innerHTML = `<button class="orion-filter ${active === 'all' ? 'active' : ''}" type="button" data-orion-filter="all" aria-pressed="${active === 'all'}">${choose('全部', 'All')}</button>` + CATEGORIES.map(item => `<button class="orion-filter ${active === item.id ? 'active' : ''}" type="button" data-orion-filter="${item.id}" aria-pressed="${active === item.id}">${esc(choose(...item.label))}</button>`).join('');
    map.innerHTML = svg();
    map.dataset.active = active;
    const shown = active === 'all' ? CATEGORIES : CATEGORIES.filter(item => item.id === active);
    notes.innerHTML = shown.map(item => `<article class="orion-note"><span>${esc(choose(...item.label))}</span><p>${esc(choose(...item.text))}</p></article>`).join('');
  }

  function init() {
    const filters = document.getElementById('orion-filters');
    if (!filters || filters.dataset.bound) return;
    filters.dataset.bound = 'true';
    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-orion-filter]');
      if (!button) return;
      active = button.dataset.orionFilter;
      render();
    });
    render();
  }

  const api = { init, render, categories: CATEGORIES, objects: OBJECTS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  return api;
})();
