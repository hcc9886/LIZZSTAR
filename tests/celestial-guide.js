/* 天体导览验收： node tests/celestial-guide.js */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');

global.window = global;
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'data/astronomy-expansion.js'), 'utf8'), { filename: 'data/astronomy-expansion.js' });
const GUIDE = require('../js/celestial-guide.js');
const EPHEMERIS = require('../js/ephemeris.js');
let passed = 0;

function test(name, run) {
  run();
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
}

function fakeEnvironment(language = 'zh') {
  const ids = [
    'celestial', 'spectral-type-grid', 'double-star-grid', 'variable-star-grid',
    'planet-window-select', 'planet-window-result', 'phase-planet-select', 'phase-offset',
    'phase-offset-value', 'phase-visual', 'phase-metrics', 'phase-summary', 'planet-card-grid',
    'jupiter-moon-diagram', 'jupiter-moon-list', 'lunar-feature-diagram', 'lunar-libration', 'lunar-feature-grid'
  ];
  const nodes = new Map(ids.map(id => [id, { id, innerHTML: '', value: '', textContent: '' }]));
  const listeners = new Map();
  nodes.get('celestial').addEventListener = (type, handler) => {
    if (!listeners.has(type)) listeners.set(type, []);
    listeners.get(type).push(handler);
  };
  global.document = { getElementById: id => nodes.get(id) || null };
  global.LIZZ = {
    language,
    escapeHTML: value => String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]))
  };
  global.LIZZSTAR_DATA = global.LIZZSTAR_CONTENT;
  global.LIZZ_SKY = { getInput: () => ({ latitude: 31.23, longitude: 121.47, date: new Date('2026-11-30T12:00:00Z') }) };
  global.LIZZSTAR_EPHEMERIS = EPHEMERIS;
  return { nodes, listeners };
}

test('CommonJS API exposes render controls and pure geometry helpers', () => {
  ['render', 'refresh', 'init', 'phaseDiskPath', 'moonMarkerPosition', 'bestPlanetSample'].forEach(name => {
    assert.equal(typeof GUIDE[name], 'function', name);
  });
  assert.equal(GUIDE.render, GUIDE.refresh);
});

test('phase paths handle new, full and intermediate phases with waxing direction', () => {
  const full = GUIDE.phaseDiskPath(1, true, 10);
  const newMoon = GUIDE.phaseDiskPath(0, true, 10);
  const quarter = GUIDE.phaseDiskPath(.5, true, 10);
  const waningQuarter = GUIDE.phaseDiskPath(.5, false, 10);
  assert.match(full, /L-10\.00,0\.00/);
  assert.notEqual(full, newMoon);
  assert.notEqual(quarter, waningQuarter);
  assert.match(quarter, /L10\.00,0\.00/);
  assert.match(waningQuarter, /L-10\.00,0\.00/);
  assert.equal(GUIDE.phaseDiskPath(2, true, 10), full);
  assert.equal(GUIDE.phaseDiskPath(-1, true, 10), newMoon);
});

test('lunar markers stay in the disk and hide far-side coordinates', () => {
  const center = GUIDE.moonMarkerPosition(0, 0);
  assert.deepEqual(center, { x: 50, y: 50, visible: true });
  assert.deepEqual(GUIDE.moonMarkerPosition(0, 90), { x: 92, y: 50, visible: true });
  assert.deepEqual(GUIDE.moonMarkerPosition(0, -90), { x: 8, y: 50, visible: true });
  assert.equal(GUIDE.moonMarkerPosition(0, 180).visible, false);
  assert.equal(GUIDE.moonMarkerPosition(90, 0).y, 8);
  assert.equal(GUIDE.moonMarkerPosition(-90, 0).y, 92);
  for (let latitude = -90; latitude <= 90; latitude += 15) {
    for (let longitude = -180; longitude <= 180; longitude += 30) {
      const point = GUIDE.moonMarkerPosition(latitude, longitude);
      assert.ok(point.x >= 8 - 1e-9 && point.x <= 92 + 1e-9);
      assert.ok(point.y >= 8 - 1e-9 && point.y <= 92 + 1e-9);
      assert.equal(typeof point.visible, 'boolean');
    }
  }
});

test('best planet sample prefers visibility score, then altitude', () => {
  const favorableLow = { altitude: 12, visibility: { score: 3 } };
  const poorHigh = { altitude: 80, visibility: { score: 2 } };
  const favorableHigh = { altitude: 35, visibility: { score: 3 } };
  assert.equal(GUIDE.bestPlanetSample([poorHigh, favorableLow]), favorableLow);
  assert.equal(GUIDE.bestPlanetSample([favorableLow, favorableHigh]), favorableHigh);
  assert.equal(GUIDE.bestPlanetSample([]), null);
});

test('full render produces bilingual observing content without calculation errors', () => {
  const { nodes, listeners } = fakeEnvironment('zh');
  GUIDE.init();
  GUIDE.render();
  assert.equal(listeners.get('change').length, 1);
  assert.equal(listeners.get('input').length, 1);
  assert.equal(listeners.get('click').length, 1);
  assert.match(nodes.get('spectral-type-grid').innerHTML, /O 型/);
  assert.match(nodes.get('double-star-grid').innerHTML, /天狼星/);
  assert.match(nodes.get('double-star-grid').innerHTML, /本地近似计算/);
  assert.match(nodes.get('variable-star-grid').innerHTML, /比较方法/);
  assert.match(nodes.get('planet-card-grid').innerHTML, /八大行星|行星档案/);
  assert.match(nodes.get('planet-card-grid').innerHTML, /冥王星/);
  assert.match(nodes.get('phase-visual').innerHTML, /示意模拟/);
  assert.match(nodes.get('jupiter-moon-diagram').innerHTML, /伽利略卫星/);
  assert.match(nodes.get('lunar-feature-diagram').innerHTML, /非精确月面地图/);
  for (const node of nodes.values()) assert.doesNotMatch(node.innerHTML, /is-invalid/);

  global.LIZZ.language = 'en';
  GUIDE.render();
  assert.match(nodes.get('spectral-type-grid').innerHTML, /O-type/);
  assert.match(nodes.get('double-star-grid').innerHTML, /Minimum equipment/);
  assert.match(nodes.get('variable-star-grid').innerHTML, /Comparison method/);
  assert.match(nodes.get('planet-card-grid').innerHTML, /How to observe/);
  assert.match(nodes.get('phase-summary').innerHTML, /Local approximation/);
  assert.match(nodes.get('jupiter-moon-diagram').innerHTML, /Schematic simulation/);
  assert.match(nodes.get('lunar-feature-diagram').innerHTML, /not a precise lunar map/);

  listeners.get('input')[0]({ target: { id: 'phase-offset', value: '45' } });
  assert.equal(nodes.get('phase-offset-value').textContent, '+45 days');
  listeners.get('click')[0]({ target: { closest: () => ({ dataset: { celestialAction: 'reset-phase' } }) } });
  assert.equal(nodes.get('phase-offset-value').textContent, '0 days');
  listeners.get('change')[0]({ target: { id: 'planet-window-select', value: 'mars' } });
  assert.doesNotMatch(nodes.get('planet-window-result').innerHTML, /is-invalid/);
});

test('page, offline cache and static translations include the celestial guide', () => {
  const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const core = fs.readFileSync(path.join(ROOT, 'js/core.js'), 'utf8');
  const styles = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
  const source = fs.readFileSync(path.join(ROOT, 'js/celestial-guide.js'), 'utf8');
  const htmlIds = new Set([...index.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const match of source.matchAll(/getElementById\('([^']+)'\)/g)) assert.ok(htmlIds.has(match[1]), `missing #${match[1]}`);
  assert.match(index, /<script src="js\/celestial-guide\.js" defer><\/script>/);
  assert.match(index, /二十八种探索入口/);
  assert.doesNotMatch(index, /二十四种探索入口/);
  assert.match(sw, /lizzstar-v1\.10\.0/);
  assert.match(sw, /'\.\/js\/celestial-guide\.js'/);
  assert.match(core, /'二十八种探索入口': 'Twenty-eight ways to explore'/);
  assert.match(core, /'恒星与行星，都有可验证的档案'/);
  assert.match(styles, /\.spectral-type-grid/);
  assert.match(styles, /\.phase-layout/);
  assert.match(styles, /\.lunar-workbench/);
  assert.match(styles, /input\[type="range"\] \{[^}]*height: 28px/);
  assert.match(styles, /::-webkit-slider-runnable-track \{ height: 3px/);
  assert.match(styles, /::-moz-range-track \{ height: 3px/);
});

console.log(`celestial-guide: ${passed} tests passed`);
