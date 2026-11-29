/* 纯天文学工具与野外界面辅助函数回归测试：node tests/sky-tools.js */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const TOOLS = require('../js/sky-tools.js');
const FIELD = require('../js/field-tools.js');
const ROOT = path.resolve(__dirname, '..');
let passed = 0;
let failed = 0;

function test(name, run) {
  try {
    run();
    passed += 1;
    console.log(`ok ${passed} - ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`not ok - ${name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

function near(actual, expected, tolerance = 1e-9) {
  assert.ok(Number.isFinite(actual), `${actual} must be finite`);
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} ≠ ${expected}`);
}

function diagramContent() {
  const context = {
    window: {
      LIZZSTAR_CONTENT: {
        constellations: [{ id: 'ursa-major' }, { id: 'crux' }]
      }
    }
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/constellation-diagrams.js'), 'utf8'), context);
  return context.window.LIZZSTAR_CONTENT;
}

const CONTENT = diagramContent();
const H = FIELD.helpers;

test('sky-tools exports a frozen, document-independent API', () => {
  assert.ok(Object.isFrozen(TOOLS));
  ['polarisLatitude', 'pointerExtension', 'magnitudeRatio', 'parallaxDistance', 'parallaxDistanceMas',
    'solarNoonAltitude', 'siderealAdvanceMinutes', 'navigationDecision', 'solarDeclinationApprox']
    .forEach(name => assert.equal(typeof TOOLS[name], 'function', name));
  assert.ok(Object.isFrozen(TOOLS.CONSTANTS));
  assert.ok(Object.isFrozen(TOOLS.POINTER_RULES));
  assert.equal(typeof document, 'undefined');
});

test('Polaris latitude uses fist conversion and returns bounded ranges', () => {
  const fists = TOOLS.polarisLatitude(4, 'fists');
  const degrees = TOOLS.polarisLatitude(40, 'degrees');
  assert.equal(fists.latitude, 40);
  assert.deepEqual(fists.latitudeRange, [39.25, 40.75]);
  assert.deepEqual(degrees.latitudeRange, fists.latitudeRange);
  assert.equal(degrees.input.mode, 'angle');
  assert.equal(fists.offsetDegrees, 0.75);
  assert.deepEqual(TOOLS.polarisLatitude(0).latitudeRange, [-0.75, 0.75]);
  assert.deepEqual(TOOLS.polarisLatitude(90, 'degrees').latitudeRange, [89.25, 90]);
  assert.ok(fists.limitations.length >= 3);
});

test('Polaris latitude rejects negative, over-range and invalid inputs', () => {
  [-1, NaN, Infinity, '4', null].forEach(value => assert.throws(() => TOOLS.polarisLatitude(value)));
  assert.throws(() => TOOLS.polarisLatitude(10, 'fists'), RangeError);
  assert.throws(() => TOOLS.polarisLatitude(91, 'degrees'), RangeError);
  assert.throws(() => TOOLS.polarisLatitude(4, 'metres'), TypeError);
});

test('pointer extension applies end-based geometry and preset defaults', () => {
  const dipper = TOOLS.pointerExtension({ x: 0, y: 0 }, { x: 1, y: 0 }, undefined, 'Big Dipper');
  assert.deepEqual(dipper.point, { x: 6, y: 0 });
  assert.equal(dipper.distanceMultiplier, 5);
  assert.equal(dipper.recommendedMultiplier, '5');
  assert.equal(dipper.targetKey, 'bigDipper');
  const cross = TOOLS.pointerExtension([0, 0], [0, 2], undefined, 'Southern Cross');
  assert.deepEqual(cross.point, { x: 0, y: 11 });
  assert.equal(cross.distanceMultiplier, 4.5);
  assert.equal(cross.recommendedMultiplier, '4—4.5');
  assert.equal(cross.extensionLength, 9);
  const custom = TOOLS.pointerExtension({ x: 2, y: 3 }, { x: 4, y: 7 }, 2, 'custom');
  assert.deepEqual(custom.point, { x: 8, y: 15 });
  assert.equal(custom.recommendedMultiplier, null);
});

test('pointer extension validates identical points, multipliers and target aliases', () => {
  assert.throws(() => TOOLS.pointerExtension({ x: 1, y: 2 }, { x: 1, y: 2 }, 5, 'polaris'), /重合/);
  [0, -1, NaN, Infinity].forEach(value => assert.throws(() => TOOLS.pointerExtension({ x: 0, y: 0 }, { x: 1, y: 0 }, value, 'polaris')));
  assert.throws(() => TOOLS.pointerExtension({ x: 0, y: 0 }, { x: 1, y: 0 }, undefined, 'custom'), RangeError);
  assert.throws(() => TOOLS.pointerExtension({ x: NaN, y: 0 }, { x: 1, y: 0 }, 2), TypeError);
  assert.equal(TOOLS.pointerExtension({ x: 0, y: 0 }, { x: 1, y: 0 }, 5, '北斗').targetKey, 'bigDipper');
  assert.equal(TOOLS.pointerExtension({ x: 0, y: 0 }, { x: 1, y: 0 }, 4, '南天极').targetKey, 'southernCross');
  const outside = TOOLS.pointerExtension({ x: 0, y: 0 }, { x: 1, y: 0 }, 3, 'polaris');
  assert.ok(outside.limitations.some(text => text.includes('推荐')));
});

test('magnitude ratio reports flux direction and brighter object', () => {
  const forward = TOOLS.magnitudeRatio(1, 6);
  near(forward.ratio, 100);
  near(forward.fluxRatio, 100);
  assert.equal(forward.brighter, 'm1');
  near(forward.brighterToFainterRatio, 100);
  const reverse = TOOLS.magnitudeRatio(6, 1);
  near(reverse.ratio, 0.01);
  assert.equal(reverse.brighter, 'm2');
  near(reverse.brighterToFainterRatio, 100);
  const equal = TOOLS.magnitudeRatio(-1.5, -1.5);
  assert.equal(equal.brighter, 'same');
  assert.equal(equal.ratio, 1);
});

test('magnitude ratio rejects nonfinite values and overflow', () => {
  [NaN, Infinity, -Infinity, '1', null].forEach(value => assert.throws(() => TOOLS.magnitudeRatio(value, 1)));
  assert.throws(() => TOOLS.magnitudeRatio(1, NaN));
  assert.throws(() => TOOLS.magnitudeRatio(-1000, 1000), RangeError);
});

test('parallax arcseconds and milliarcseconds use distinct distance formulae', () => {
  const arcsec = TOOLS.parallaxDistance(100);
  near(arcsec.parsecs, 0.01);
  near(arcsec.lightYears, 0.0326156);
  assert.equal(arcsec.parallaxMilliarcseconds, 100000);
  const mas = TOOLS.parallaxDistanceMas(100);
  near(mas.parsecs, 10);
  near(mas.lightYears, 32.6156);
  near(mas.parallaxArcseconds, 0.1);
  assert.match(mas.formula, /1000/);
});

test('parallax rejects nonpositive and nonfinite values', () => {
  [0, -1, NaN, Infinity, -Infinity, '100', null].forEach(value => {
    assert.throws(() => TOOLS.parallaxDistance(value));
    assert.throws(() => TOOLS.parallaxDistanceMas(value));
  });
});

test('solar declination approximation follows equinoxes and solstices', () => {
  near(TOOLS.solarDeclinationApprox('2026-03-20').declinationDegrees, 0, 0.8);
  near(TOOLS.solarDeclinationApprox('2026-06-21').declinationDegrees, 23.44, 0.25);
  near(TOOLS.solarDeclinationApprox('2026-09-23').declinationDegrees, 0, 0.8);
  near(TOOLS.solarDeclinationApprox('2026-12-21').declinationDegrees, -23.44, 0.25);
  assert.equal(TOOLS.solarDeclinationApprox('2026-03-20').utcDate, '2026-03-20');
  assert.throws(() => TOOLS.solarDeclinationApprox('not-a-date'), TypeError);
  assert.throws(() => TOOLS.solarDeclinationApprox(''), TypeError);
});

test('solar noon altitude is geometric and handles below-horizon geometry', () => {
  near(TOOLS.solarNoonAltitude(40, 0).altitudeDegrees, 50);
  near(TOOLS.solarNoonAltitude(-40, 20).altitudeDegrees, 30);
  near(TOOLS.solarNoonAltitude(90, 20).altitudeDegrees, 20);
  const below = TOOLS.solarNoonAltitude(-80, 20);
  assert.equal(below.altitudeDegrees, -10);
  assert.equal(below.aboveHorizon, false);
  assert.throws(() => TOOLS.solarNoonAltitude(91, 0), RangeError);
  assert.throws(() => TOOLS.solarNoonAltitude(40, NaN), TypeError);
  assert.ok(TOOLS.solarNoonAltitude(40, 30).limitations.some(text => text.includes('超出真实太阳赤纬')));
});

test('sidereal advance converts RA and reports the mean daily advance', () => {
  const zero = TOOLS.siderealAdvanceMinutes(0);
  assert.equal(zero.raToSiderealTimeMinutes, 0);
  near(zero.dailyAdvanceMinutes, 3.932);
  assert.equal(zero.approximateDailyAdvanceMinutes, 4);
  near(TOOLS.siderealAdvanceMinutes(90).minutes, 360);
  near(TOOLS.siderealAdvanceMinutes(360).minutes, 1440);
  near(TOOLS.siderealAdvanceMinutes(15).hourAngleAdvanceDegrees, 0.983);
  assert.throws(() => TOOLS.siderealAdvanceMinutes(-1), RangeError);
  assert.throws(() => TOOLS.siderealAdvanceMinutes(361), RangeError);
  assert.throws(() => TOOLS.siderealAdvanceMinutes(NaN), TypeError);
});

test('navigationDecision covers every northern branch', () => {
  const dipper = TOOLS.navigationDecision({ hemisphere: 'north', hasBigDipper: true });
  assert.equal(dipper.direction, 'north');
  assert.equal(dipper.method, 'big-dipper-pointers');
  assert.equal(dipper.target, 'Polaris');
  assert.equal(dipper.confidence, 'approximate');
  const cassiopeia = TOOLS.navigationDecision({ hemisphere: 'north', hasCassiopeia: true });
  assert.equal(cassiopeia.method, 'cassiopeia-pointers');
  assert.equal(cassiopeia.target, 'Polaris');
  const fallback = TOOLS.navigationDecision({ hemisphere: 'north' });
  assert.equal(fallback.method, 'compass-map-fallback');
  assert.equal(fallback.target, 'True north');
  assert.equal(fallback.confidence, 'low');
  [dipper, cassiopeia, fallback].forEach(result => {
    assert.ok(result.steps.length >= 3);
    assert.ok(result.limitations.length >= 2);
    assert.ok(result.conclusion);
  });
});

test('navigationDecision covers every southern branch and Alpha/Beta cue', () => {
  const cross = TOOLS.navigationDecision({ hemisphere: 'south', hasSouthernCross: true });
  assert.equal(cross.direction, 'south');
  assert.equal(cross.method, 'southern-cross-pointers');
  assert.equal(cross.target, 'South celestial pole');
  const crossWithPointers = TOOLS.navigationDecision({ hemisphere: 'south', hasSouthernCross: true, hasAlphaBetaCentauri: true });
  assert.equal(crossWithPointers.method, cross.method);
  assert.equal(crossWithPointers.steps.length, cross.steps.length + 1);
  assert.match(crossWithPointers.steps[0], /半人马座α/);
  const centaurus = TOOLS.navigationDecision({ hemisphere: 'south', hasAlphaBetaCentauri: true });
  assert.equal(centaurus.method, 'centaurus-to-cross-fallback');
  assert.match(centaurus.target, /Southern Cross/);
  const fallback = TOOLS.navigationDecision({ hemisphere: 'south' });
  assert.equal(fallback.method, 'compass-map-fallback');
  assert.equal(fallback.target, 'True south');
  assert.equal(fallback.confidence, 'low');
  [cross, crossWithPointers, centaurus, fallback].forEach(result => {
    assert.ok(result.steps.length >= 3);
    assert.ok(result.limitations.length >= 2);
    assert.ok(result.conclusion);
  });
});

test('navigationDecision normalizes hemisphere aliases and rejects invalid options', () => {
  ['north', 'northern', 'N', '北', '北半球'].forEach(hemisphere => {
    assert.equal(TOOLS.navigationDecision({ hemisphere, hasBigDipper: true }).hemisphere, 'north');
  });
  ['south', 'southern', 'S', '南', '南半球'].forEach(hemisphere => {
    assert.equal(TOOLS.navigationDecision({ hemisphere, hasSouthernCross: true }).hemisphere, 'south');
  });
  assert.throws(() => TOOLS.navigationDecision(null), TypeError);
  assert.throws(() => TOOLS.navigationDecision({ hemisphere: 'east' }), TypeError);
  const strictCues = TOOLS.navigationDecision({ hemisphere: 'north', hasBigDipper: 'yes' });
  assert.equal(strictCues.method, 'compass-map-fallback');
  assert.equal(strictCues.cues.hasBigDipper, false);
});

test('season guide and nested records are immutable', () => {
  const before = JSON.stringify(TOOLS.timeSeasonGuide);
  assert.ok(Object.isFrozen(TOOLS.timeSeasonGuide));
  assert.deepEqual(TOOLS.timeSeasonGuide.map(item => item.id), ['spring', 'summer', 'autumn', 'winter']);
  TOOLS.timeSeasonGuide.forEach(item => {
    assert.ok(Object.isFrozen(item));
    assert.ok(Object.isFrozen(item.limitations));
    assert.ok(item.nameEn);
    assert.ok(item.northernSky && item.southernSky);
  });
  assert.throws(() => { TOOLS.timeSeasonGuide[0].anchorDate = '01-01'; }, TypeError);
  assert.throws(() => { TOOLS.timeSeasonGuide.push({}); }, TypeError);
  assert.equal(JSON.stringify(TOOLS.timeSeasonGuide), before);
});

test('field Polaris helper preserves ranges and returns bilingual error codes', () => {
  const result = H.calculatePolaris({ mode: 'fists', value: '4' }, TOOLS);
  assert.equal(result.ok, true);
  assert.deepEqual(result.data.latitudeRange, [39.25, 40.75]);
  assert.deepEqual(H.calculatePolaris({ mode: 'degrees', value: '-1' }, TOOLS), { ok: false, code: 'negative', field: 'value' });
  assert.equal(H.calculatePolaris({ mode: 'fists', value: '' }, TOOLS).code, 'invalid-number');
  assert.equal(H.calculatePolaris({ mode: 'other', value: '4' }, TOOLS).code, 'invalid-mode');
  assert.deepEqual(H.calculatePolaris({ mode: 'degrees', value: '91' }, TOOLS), { ok: false, code: 'polaris-range', field: 'value' });
  assert.deepEqual(H.calculatePolaris({ mode: 'fists', value: '10' }, TOOLS), { ok: false, code: 'polaris-range', field: 'value' });
});

test('field pointer helper validates geometry and uses real diagram point IDs', () => {
  const input = { preset: 'bigDipper', startX: '0', startY: '0', endX: '1', endY: '0', multiplier: '5' };
  const result = H.calculatePointer(input, TOOLS);
  assert.equal(result.ok, true);
  assert.deepEqual(result.data.point, { x: 6, y: 0 });
  assert.equal(H.calculatePointer({ ...input, endX: '0', endY: '0' }, TOOLS).code, 'identical');
  assert.equal(H.calculatePointer({ ...input, multiplier: '0' }, TOOLS).code, 'multiplier');
  assert.equal(H.calculatePointer({ ...input, multiplier: '-2' }, TOOLS).code, 'multiplier');
  assert.equal(H.calculatePointer({ ...input, startX: 'nope' }, TOOLS).code, 'invalid-number');
  const dipper = H.pointerContext('bigDipper', CONTENT);
  const cross = H.pointerContext('southernCross', CONTENT);
  assert.equal(dipper.source, 'diagram');
  assert.equal(dipper.start.id, 'merak');
  assert.equal(dipper.end.id, 'dubhe');
  assert.equal(cross.source, 'diagram');
  assert.equal(cross.start.id, 'acrux');
  assert.equal(cross.end.id, 'gacrux');
  assert.equal(H.pointerContext('bigDipper', null).source, 'fallback');
});

test('field preset helper loads diagram coordinates but preserves custom edits', () => {
  const dipper = H.applyPointerPreset({ preset: 'custom' }, 'bigDipper', CONTENT);
  assert.equal(dipper.startX, '28');
  assert.equal(dipper.startY, '31');
  assert.equal(dipper.endX, '22');
  assert.equal(dipper.endY, '20');
  assert.equal(dipper.multiplier, '5');
  const cross = H.applyPointerPreset(dipper, 'southernCross', CONTENT);
  assert.equal(cross.startX, '49');
  assert.equal(cross.endX, '42');
  assert.equal(cross.multiplier, '4.5');
  const custom = H.applyPointerPreset({ ...cross, startX: '3', multiplier: '2' }, 'custom', CONTENT);
  assert.equal(custom.startX, '3');
  assert.equal(custom.multiplier, '2');
  assert.equal(custom.preset, 'custom');
});

test('field magnitude and parallax helpers validate units and finite outputs', () => {
  const magnitude = H.calculateMagnitude({ m1: '1', m2: '6' }, TOOLS);
  assert.equal(magnitude.ok, true);
  near(magnitude.data.ratio, 100);
  assert.equal(H.calculateMagnitude({ m1: '', m2: '6' }, TOOLS).code, 'invalid-number');
  assert.equal(H.calculateMagnitude({ m1: '-1000', m2: '1000' }, TOOLS).code, 'magnitude-overflow');
  const mas = H.calculateParallax({ value: '100', unit: 'mas' }, TOOLS);
  const arcsec = H.calculateParallax({ value: '100', unit: 'arcsec' }, TOOLS);
  near(mas.data.parsecs, 10);
  near(arcsec.data.parsecs, 0.01);
  assert.equal(H.calculateParallax({ value: '0', unit: 'mas' }, TOOLS).code, 'parallax-positive');
  assert.equal(H.calculateParallax({ value: '-1', unit: 'arcsec' }, TOOLS).code, 'parallax-positive');
  assert.equal(H.calculateParallax({ value: '100', unit: 'degrees' }, TOOLS).code, 'invalid-unit');
  assert.equal(H.calculateParallax({ value: 'Infinity', unit: 'mas' }, TOOLS).code, 'invalid-number');
});

test('field solar helper combines declination, noon altitude and transit advance', () => {
  const result = H.calculateSolar({ latitude: '40', date: '2026-06-21', raHours: '5.5' }, TOOLS);
  assert.equal(result.ok, true);
  near(result.data.declination.declinationDegrees, 23.44, 0.25);
  near(result.data.noon.altitudeDegrees, 73.44, 0.25);
  near(result.data.transit.raToSiderealTimeMinutes, 330);
  near(result.data.transit.dailyAdvanceMinutes, 3.932);
  assert.equal(H.calculateSolar({ latitude: '91', date: '2026-06-21', raHours: '5.5' }, TOOLS).code, 'latitude-range');
  assert.equal(H.calculateSolar({ latitude: '40', date: '2026-02-30', raHours: '5.5' }, TOOLS).code, 'invalid-date');
  assert.equal(H.calculateSolar({ latitude: '40', date: '2026-06-21', raHours: '24' }, TOOLS).code, 'ra-range');
  assert.equal(H.calculateSolar({ latitude: '40', date: '2026-06-21', raHours: '' }, TOOLS).code, 'invalid-number');
});

test('field errors and limitations are genuinely bilingual', () => {
  const codes = ['invalid-number', 'negative', 'invalid-mode', 'polaris-range', 'multiplier', 'identical',
    'result-overflow', 'pointer-failed', 'magnitude-overflow', 'invalid-unit', 'parallax-positive',
    'distance-overflow', 'latitude-range', 'invalid-date', 'ra-range', 'solar-failed', 'tools-missing', 'calculation-failed'];
  codes.forEach(code => {
    const zh = H.errorText(code, 'zh');
    const en = H.errorText(code, 'en');
    assert.match(zh, /[\u4e00-\u9fff]/);
    assert.match(en, /[A-Za-z]/);
    assert.doesNotMatch(en, /[\u4e00-\u9fff]/, `${code} leaked Chinese in English`);
  });
  ['estimation', 'polaris', 'pointer', 'magnitude', 'parallax', 'solar'].forEach(section => {
    const zh = H.limitationText(section, 'zh');
    const en = H.limitationText(section, 'en');
    assert.ok(zh.length > 0 && en.length === zh.length, section);
    zh.forEach(text => assert.match(text, /[\u4e00-\u9fff]/));
    en.forEach(text => {
      assert.match(text, /[A-Za-z]/);
      assert.doesNotMatch(text, /[\u4e00-\u9fff]/, `${section} leaked Chinese in English`);
    });
  });
  assert.match(H.limitationText('solar', 'en').join(' '), /equation of time/i);
  assert.match(H.limitationText('solar', 'en').join(' '), /daylight-saving time/i);
  assert.match(H.limitationText('solar', 'en').join(' '), /local-sidereal-time/i);
});

test('browser API loads without document and renders safe prefixed English markup', () => {
  const source = fs.readFileSync(path.join(ROOT, 'js/field-tools.js'), 'utf8');
  const bareWindow = {};
  vm.runInNewContext(source, { window: bareWindow, console });
  assert.deepEqual(Object.keys(bareWindow.LIZZ_FIELD_TOOLS).sort(), ['init', 'refresh']);
  assert.equal(bareWindow.LIZZ_FIELD_TOOLS.init(), false);

  const listeners = {};
  const container = {
    innerHTML: '',
    addEventListener(type, handler) { listeners[type] = handler; },
    removeEventListener(type, handler) { if (listeners[type] === handler) delete listeners[type]; },
    querySelectorAll() { return []; },
    contains() { return false; }
  };
  const document = {
    activeElement: null,
    getElementById(id) { return id === 'field-tools' ? container : null; }
  };
  const window = {
    document,
    LIZZ: {
      language: 'en',
      choose: (zh, en) => en,
      getLocalDate: () => '2026-11-28'
    },
    LIZZSTAR_CONTENT: CONTENT,
    LIZZSTAR_TOOLS: TOOLS
  };
  vm.runInNewContext(source, { window, console, Intl, Date });
  assert.equal(window.LIZZ_FIELD_TOOLS.init(), true);
  assert.equal(typeof listeners.submit, 'function');
  assert.equal(typeof listeners.input, 'function');
  assert.equal(typeof listeners.change, 'function');
  const markup = container.innerHTML;
  const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.ok(ids.length > 40);
  assert.equal(new Set(ids).size, ids.length, 'duplicate generated IDs');
  ids.forEach(id => assert.match(id, /^field-/));
  assert.doesNotMatch(markup, /\son[a-z]+\s*=/i, 'inline event handler found');
  assert.doesNotMatch(markup, /[\u4e00-\u9fff]/, 'Chinese text leaked into English markup');
  ['Field angle-estimation cards', 'Polaris latitude estimate', 'Big Dipper', 'Southern Cross',
    'Magnitude and flux ratio', 'Annual parallax and distance', 'Solar and stellar transit geometry',
    'emergency survival', 'automated telescope pointing', 'certified solar filter mounted at the front']
    .forEach(text => assert.ok(markup.includes(text), text));
  assert.equal(window.LIZZ_FIELD_TOOLS.refresh(), true);
  assert.ok(container.innerHTML.includes('Fully offline'));
});

if (failed) console.error(`\nSky tools regression tests failed: ${failed}; passed: ${passed}.`);
else test('delegated calculations render every result and refresh preserves inputs/results', () => {
  const source = fs.readFileSync(path.join(ROOT, 'js/field-tools.js'), 'utf8');
  const elements = new Map();
  const forms = [];
  const controlsByKey = {};
  const makeNode = id => {
    const node = {
      id,
      innerHTML: '',
      textContent: '',
      dataset: {},
      attributes: {},
      setAttribute(name, value) { this.attributes[name] = value; },
      removeAttribute(name) { delete this.attributes[name]; },
      focus() {},
      closest() { return null; },
      contains() { return false; }
    };
    elements.set(id, node);
    return node;
  };
  const container = makeNode('field-tools');
  const specs = {
    polaris: { mode: 'fists', value: '4' },
    pointer: { preset: 'bigDipper', startX: '28', startY: '31', endX: '22', endY: '20', multiplier: '5' },
    magnitude: { m1: '1', m2: '6' },
    parallax: { value: '100', unit: 'mas' },
    solar: { latitude: '40', date: '2026-06-21', raHours: '5.5' }
  };
  Object.entries(specs).forEach(([key, values]) => {
    const form = makeNode(`field-${key}-form`);
    form.dataset.fieldForm = key;
    const controls = Object.entries(values).map(([field, value]) => {
      const control = makeNode(`field-${key}-${field}`);
      control.dataset.fieldValue = field;
      control.value = value;
      control.closest = selector => selector.includes('form') ? form : control;
      return control;
    });
    controlsByKey[key] = controls;
    form.querySelectorAll = () => controls;
    form.querySelector = selector => selector === '[aria-invalid="true"]'
      ? controls.find(control => control.attributes['aria-invalid'] === 'true') || null
      : null;
    form.closest = () => form;
    forms.push(form);
    makeNode(`field-${key}-result`);
    makeNode(`field-${key}-error`);
    makeNode(`field-${key}-status`);
  });
  makeNode('field-pointer-source');
  makeNode('field-pointer-recommendation');
  const listeners = {};
  container.querySelectorAll = selector => selector === 'form[data-field-form]' ? forms : [];
  container.contains = node => forms.includes(node) || controlsByKey.polaris.includes(node);
  container.addEventListener = (type, handler) => { listeners[type] = handler; };
  container.removeEventListener = () => {};
  const document = {
    activeElement: null,
    getElementById: id => elements.get(id) || null
  };
  const window = {
    document,
    LIZZ: {
      language: 'en',
      choose: (zh, en) => window.LIZZ.language === 'en' ? en : zh,
      getLocalDate: () => '2026-11-28'
    },
    LIZZSTAR_CONTENT: CONTENT,
    LIZZSTAR_TOOLS: TOOLS
  };
  vm.runInNewContext(source, { window, console, Intl, Date });
  assert.equal(window.LIZZ_FIELD_TOOLS.init(), true);
  forms.forEach(form => listeners.submit({ target: form, preventDefault() {} }));
  assert.match(elements.get('field-polaris-result').innerHTML, /39\.25° – 40\.75°/);
  const pointerMarkup = elements.get('field-pointer-result').innerHTML;
  ['field-pointer-diagram', 'field-pointer-segment', 'field-pointer-extension', 'field-pointer-result-marker']
    .forEach(id => assert.ok(pointerMarkup.includes(`id="${id}"`), id));
  assert.match(pointerMarkup, /2D teaching schematic/);
  assert.match(elements.get('field-magnitude-result').innerHTML, /Object 1 is brighter/);
  assert.match(elements.get('field-parallax-result').innerHTML, /10 pc/);
  assert.match(elements.get('field-parallax-result').innerHTML, /32\.6156 ly/);
  const solarMarkup = elements.get('field-solar-result').innerHTML;
  assert.match(solarMarkup, /3\.932 min/);
  assert.match(solarMarkup, /certified solar filter mounted at the front/);

  controlsByKey.polaris[1].value = '5';
  listeners.input({ target: controlsByKey.polaris[1] });
  assert.match(elements.get('field-polaris-result').innerHTML, /39\.25° – 40\.75°/, 'keystroke must not reset the result');
  assert.match(elements.get('field-polaris-status').textContent, /Inputs changed/);
  window.LIZZ.language = 'zh';
  assert.equal(window.LIZZ_FIELD_TOOLS.refresh(), true);
  assert.ok(container.innerHTML.includes('id="field-polaris-value"'));
  assert.ok(container.innerHTML.includes('value="5"'), 'refresh lost the entered value');
  assert.ok(container.innerHTML.includes('39.25° – 40.75°'), 'refresh lost the prior result');
  assert.ok(container.innerHTML.includes('太阳安全警示'));
});

if (failed) console.error(`\nSky tools regression tests failed: ${failed}; passed: ${passed}.`);
else console.log(`\nSky tools regression tests passed: ${passed}.`);
