/* 本地星历 API 回归测试：node tests/ephemeris.js */
'use strict';

const assert = require('node:assert/strict');
const ephemeris = require('../js/ephemeris.js');
const Astronomy = require('../vendor/astronomy-engine.js');

const DAY = 86400000;
const START = new Date('2026-01-01T00:00:00.000Z');
const SHANGHAI = { latitude: 31.23, longitude: 121.47 };
const CLEAR = { cloudCover: 0, cloudLayer: 'none', visibilityKm: 50 };
const BODY_IDS = new Set(['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn']);
let passed = 0;

function test(name, run) {
  try {
    run();
    passed += 1;
    console.log(`ok ${passed} - ${name}`);
  } catch (error) {
    console.error(`not ok - ${name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

function assertFiniteNumbers(value, path = 'result') {
  if (typeof value === 'number') {
    assert.ok(Number.isFinite(value), `${path} must be finite`);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => assertFiniteNumbers(item, `${path}[${index}]`));
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => assertFiniteNumbers(item, `${path}.${key}`));
  }
}

function assertBilingual(chinese, english) {
  assert.match(chinese, /[\u4e00-\u9fff]/);
  assert.match(english, /[A-Za-z]/);
}

function assertBilingualExplanations(result) {
  assertBilingual(result.method, result.method);
  assert.ok(result.limitations.length > 0);
  result.limitations.forEach(text => assertBilingual(text, text));
}

function longitudeGap(first, second) {
  return ((second - first + 540) % 360) - 180;
}

function assertConjunctionEvent(event, startTime, days) {
  const time = Date.parse(event.time);
  assert.ok(Number.isFinite(time));
  assert.ok(time > startTime && time <= startTime + days * DAY);
  assert.match(event.localTime, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}$/);
  assert.ok(BODY_IDS.has(event.first.id));
  assert.ok(BODY_IDS.has(event.second.id));
  assert.ok(event.first.name && event.first.nameEn && event.second.name && event.second.nameEn);
  assert.ok(!(event.first.id === 'sun' && event.second.id === 'moon'));
  for (const body of [event.first, event.second]) {
    assert.ok(body.eclipticLongitudeDegrees >= 0 && body.eclipticLongitudeDegrees < 360);
  }
  assert.ok(Math.abs(longitudeGap(event.first.eclipticLongitudeDegrees, event.second.eclipticLongitudeDegrees)) < 0.01);
  assert.ok(Number.isFinite(event.latitudeSeparationDegrees));
  assert.ok(event.latitudeSeparationDegrees >= 0 && event.latitudeSeparationDegrees <= 180);
  assert.ok(event.angularSeparationDegrees >= 0 && event.angularSeparationDegrees <= 180);
  assert.ok(event.angularSeparationDegrees + 0.00001 >= Math.abs(event.latitudeSeparationDegrees));
  assert.ok(['east', 'west'].includes(event.direction));
  assert.ok(event.daysUntil >= 0 && event.daysUntil <= days);
  assert.ok(Math.abs(event.daysUntil * DAY - (time - startTime)) <= 120000);
  assertFiniteNumbers(event, 'conjunction');
}

test('exports new APIs without removing existing APIs', () => {
  assert.equal(typeof ephemeris.conjunctions, 'function');
  assert.equal(typeof ephemeris.sunsetConditions, 'function');
  ['sunEvents', 'moonPhase', 'moonEvents', 'planets', 'meteorShowers', 'tonightTargets'].forEach(name => {
    assert.equal(typeof ephemeris[name], 'function', `${name} export changed`);
  });
  assert.equal(ephemeris.engine.version, '2.1.19');
});

test('conjunctions defaults, schema, ordering, finite fields and root accuracy', () => {
  const result = ephemeris.conjunctions(START);
  assert.deepEqual(Object.keys(result), ['date', 'options', 'conjunctions', 'method', 'limitations']);
  assert.equal(result.date, START.toISOString());
  assert.deepEqual(result.options, { days: 120, stepHours: 6, limit: 20 });
  assert.ok(Array.isArray(result.conjunctions));
  assert.ok(result.conjunctions.length > 0 && result.conjunctions.length <= 20);
  let previous = START.getTime();
  result.conjunctions.forEach(event => {
    assertConjunctionEvent(event, START.getTime(), 120);
    assert.ok(Date.parse(event.time) >= previous);
    previous = Date.parse(event.time);
    assert.equal(event.visibility, undefined);
  });
  assertBilingualExplanations(result);
  assert.match(result.method, /地心|geocentric/i);
  assert.match(result.method, /east|west/);
  assert.ok(result.limitations.some(text => /不保证|not guarantee/i.test(text)));
});

test('conjunctions accepts date strings, milliseconds and range boundaries', () => {
  const minimum = ephemeris.conjunctions(START.toISOString(), { days: 7, stepHours: 0.1, limit: 1 });
  assert.deepEqual(minimum.options, { days: 7, stepHours: 0.1, limit: 1 });
  assert.ok(minimum.conjunctions.length <= 1);
  minimum.conjunctions.forEach(event => assertConjunctionEvent(event, START.getTime(), 7));

  const maximum = ephemeris.conjunctions(START.getTime(), { days: 366, stepHours: 48, limit: 100 });
  assert.deepEqual(maximum.options, { days: 366, stepHours: 48, limit: 100 });
  maximum.conjunctions.forEach(event => assertConjunctionEvent(event, START.getTime(), 366));
});

test('conjunctions limit and optional location visibility schema', () => {
  const result = ephemeris.conjunctions(START, {
    days: 14, stepHours: 3, limit: 100, latitude: SHANGHAI.latitude, longitude: SHANGHAI.longitude
  });
  assert.deepEqual(result.options, { days: 14, stepHours: 3, limit: 100, ...SHANGHAI });
  assert.ok(result.conjunctions.length > 0);
  result.conjunctions.forEach(event => {
    assertConjunctionEvent(event, START.getTime(), 14);
    const visibility = event.visibility;
    assert.ok(visibility);
    assert.ok(['solar-glare', 'below-horizon', 'twilight', 'low', 'potentially-visible'].includes(visibility.status));
    assert.ok(visibility.label && visibility.labelEn);
    assert.ok(visibility.atConjunction.first.id === event.first.id);
    assert.ok(visibility.atConjunction.second.id === event.second.id);
    const sunId = event.first.id === 'sun' ? 'sun' : event.second.id === 'sun' ? event.second.id : 'sun';
    const sunBody = Astronomy.Body[sunId[0].toUpperCase() + sunId.slice(1)];
    const observer = new Astronomy.Observer(SHANGHAI.latitude, SHANGHAI.longitude, 0);
    const equator = Astronomy.Equator(sunBody, new Date(event.time), observer, true, true);
    const expectedSunAltitude = Number(Astronomy.Horizon(new Date(event.time), observer, equator.ra, equator.dec, 'normal').altitude.toFixed(4));
    assert.equal(visibility.atConjunction.sunAltitude, expectedSunAltitude);
    for (const highest of [visibility.highestPoints.first, visibility.highestPoints.second, visibility.bestHighestPoint]) {
      assert.ok(Number.isFinite(Date.parse(highest.time)));
      assert.ok(Number.isFinite(Date.parse(highest.localTime)));
      assert.ok(highest.altitude >= -90 && highest.altitude <= 90);
      assert.ok(highest.azimuth >= 0 && highest.azimuth < 360);
      assert.ok(Math.abs(highest.hoursFromConjunction) <= 13);
    }
    assert.ok([event.first.id, event.second.id].includes(visibility.bestHighestPoint.bodyId));
    assert.equal(visibility.reasons.length, visibility.reasonsEn.length);
    visibility.reasons.forEach((reason, index) => assertBilingual(reason, visibility.reasonsEn[index]));
    assertFiniteNumbers(visibility, 'visibility');
  });
  const limited = ephemeris.conjunctions(START, { days: 120, stepHours: 6, limit: 1 });
  assert.equal(limited.conjunctions.length, 1);
});

test('conjunctions rejects illegal dates, options, ranges and partial locations', () => {
  assert.throws(() => ephemeris.conjunctions('not-a-date'));
  assert.throws(() => ephemeris.conjunctions(null));
  assert.throws(() => ephemeris.conjunctions(START, null));
  assert.throws(() => ephemeris.conjunctions(START, []));
  [6, 367, NaN, Infinity, '120'].forEach(days => assert.throws(() => ephemeris.conjunctions(START, { days })));
  [0, -1, 0.000001, Number.MAX_VALUE, NaN, Infinity, '6'].forEach(stepHours => assert.throws(() => ephemeris.conjunctions(START, { stepHours })));
  [0, 101, 1.5, NaN, '20'].forEach(limit => assert.throws(() => ephemeris.conjunctions(START, { limit })));
  assert.throws(() => ephemeris.conjunctions(START, { latitude: 31 }));
  assert.throws(() => ephemeris.conjunctions(START, { longitude: 121 }));
  assert.throws(() => ephemeris.conjunctions(START, { latitude: 91, longitude: 121 }));
  assert.throws(() => ephemeris.conjunctions(START, { latitude: 31, longitude: 181 }));
});

test('sunsetConditions clear manual input and valid evening intervals', () => {
  const result = ephemeris.sunsetConditions(SHANGHAI.latitude, SHANGHAI.longitude, START, CLEAR);
  assert.equal(result.date, START.toISOString());
  assert.equal(result.latitude, SHANGHAI.latitude);
  assert.equal(result.longitude, SHANGHAI.longitude);
  assert.deepEqual(
    { cloudCover: result.conditions.cloudCover, cloudLayer: result.conditions.cloudLayer, visibilityKm: result.conditions.visibilityKm },
    CLEAR
  );
  assert.equal(result.conditions.source, 'manual');
  assert.deepEqual(result.conditions.defaultsApplied, []);
  assertBilingual(result.conditions.note, result.conditions.noteEn);
  assertBilingual(result.timeBasis, result.timeBasis);
  assert.ok(result.sunset);
  for (const section of [result.goldenHour, result.blueHour]) {
    const evening = section.evening;
    assert.equal(evening.available, true);
    assert.ok(Date.parse(evening.start.time) < Date.parse(evening.end.time));
    assert.equal(evening.score, 100);
    assert.equal(evening.status, 'favorable');
    assert.match(evening.labelEn, /not guaranteed/i);
    assert.equal(evening.reasons.length, evening.reasonsEn.length);
    evening.reasons.forEach((reason, index) => assertBilingual(reason, evening.reasonsEn[index]));
  }
  assert.equal(result.goldenHour.evening.start.time, result.sunset.time);
  assert.equal(result.goldenHour.evening.end.targetAltitude, -4);
  assert.equal(result.blueHour.evening.start.targetAltitude, -4);
  assert.equal(result.blueHour.evening.end.targetAltitude, -6);
  assert.equal(result.overall.score, 100);
  assert.equal(result.overall.bestWindow, 'goldenHour');
  assert.deepEqual(result.overall.availableWindows, ['goldenHour', 'blueHour']);
  assertBilingualExplanations(result);
  assert.match(result.method, /不是天气预报|not a weather forecast/i);
  assertFiniteNumbers(result);
});

test('sunset cloud rules penalize low cloud more than middle and high cloud', () => {
  const scoreFor = cloudLayer => ephemeris.sunsetConditions(
    SHANGHAI.latitude, SHANGHAI.longitude, START, { cloudCover: 40, cloudLayer, visibilityKm: 20 }
  );
  const low = scoreFor('low');
  const middle = scoreFor('middle');
  const high = scoreFor('high');
  for (const section of ['goldenHour', 'blueHour']) {
    assert.ok(low[section].evening.score < middle[section].evening.score);
    assert.ok(middle[section].evening.score < high[section].evening.score);
  }
  assert.ok(scoreFor('mixed').overall.score < low.overall.score);
  assert.ok(scoreFor('unknown').overall.score < high.overall.score);
});

test('sunset full cover, near-full cover and low visibility are conservative', () => {
  for (const cloudLayer of ['none', 'low', 'middle', 'high', 'mixed', 'unknown']) {
    const overcast = ephemeris.sunsetConditions(
      SHANGHAI.latitude, SHANGHAI.longitude, START, { cloudCover: 100, cloudLayer, visibilityKm: 50 }
    );
    for (const section of [overcast.goldenHour.evening, overcast.blueHour.evening, overcast.overall]) {
      assert.equal(section.score, 0);
      assert.equal(section.status, 'no-useful-window');
    }
  }
  const nearFull = ephemeris.sunsetConditions(
    SHANGHAI.latitude, SHANGHAI.longitude, START, { cloudCover: 98, cloudLayer: 'none', visibilityKm: 50 }
  );
  assert.ok(nearFull.goldenHour.evening.score <= 5);
  assert.equal(nearFull.goldenHour.evening.status, 'no-useful-window');

  const poorVisibility = ephemeris.sunsetConditions(
    SHANGHAI.latitude, SHANGHAI.longitude, START, { cloudCover: 0, cloudLayer: 'none', visibilityKm: 0.5 }
  );
  const goodVisibility = ephemeris.sunsetConditions(SHANGHAI.latitude, SHANGHAI.longitude, START, CLEAR);
  assert.ok(poorVisibility.goldenHour.evening.score < goodVisibility.goldenHour.evening.score);
  assert.ok(poorVisibility.blueHour.evening.score < goodVisibility.blueHour.evening.score);
  assert.equal(poorVisibility.goldenHour.evening.status, 'fair');
  assert.equal(poorVisibility.blueHour.evening.status, 'fair');
});

test('sunsetConditions marks polar null intervals unavailable without inventing times', () => {
  const cases = [
    { latitude: 89, longitude: 0, value: new Date('2026-06-21T12:00:00Z') },
    { latitude: -89, longitude: 0, value: new Date('2026-12-21T12:00:00Z') }
  ];
  cases.forEach(({ latitude, longitude, value }) => {
    const result = ephemeris.sunsetConditions(latitude, longitude, value, CLEAR);
    assert.equal(result.sunset, null);
    assert.equal(result.civilTwilight.dusk.start, null);
    assert.equal(result.civilTwilight.dusk.end, null);
    for (const section of [result.goldenHour, result.blueHour]) {
      assert.equal(section.evening.start, null);
      assert.equal(section.evening.end, null);
      assert.equal(section.evening.available, false);
      assert.equal(section.evening.score, 0);
      assert.equal(section.evening.status, 'unavailable');
      assert.ok(section.evening.label && section.evening.labelEn);
    }
    assert.equal(result.overall.status, 'unavailable');
    assert.equal(result.overall.score, 0);
    assert.equal(result.overall.bestWindow, null);
    assert.deepEqual(result.overall.availableWindows, []);
  });
});

test('sunsetConditions labels conservative defaults instead of implying weather observations', () => {
  const defaults = ephemeris.sunsetConditions(SHANGHAI.latitude, SHANGHAI.longitude, START);
  assert.equal(defaults.conditions.source, 'default-assumptions');
  assert.equal(defaults.conditions.cloudCover, 100);
  assert.equal(defaults.conditions.cloudLayer, 'unknown');
  assert.equal(defaults.conditions.visibilityKm, 0.1);
  assert.deepEqual(defaults.conditions.defaultsApplied, ['cloudCover', 'cloudLayer', 'visibilityKm']);
  assert.equal(defaults.overall.status, 'no-useful-window');
  assert.match(defaults.conditions.noteEn, /not weather observations/i);

  const partial = ephemeris.sunsetConditions(SHANGHAI.latitude, SHANGHAI.longitude, START, { cloudCover: 0 });
  assert.equal(partial.conditions.source, 'manual-with-defaults');
  assert.deepEqual(partial.conditions.defaultsApplied, ['cloudLayer', 'visibilityKm']);
});

test('sunsetConditions rejects illegal coordinates, dates and cloud inputs', () => {
  assert.throws(() => ephemeris.sunsetConditions(91, 121, START, CLEAR));
  assert.throws(() => ephemeris.sunsetConditions(31, 181, START, CLEAR));
  assert.throws(() => ephemeris.sunsetConditions(31, 121, 'not-a-date', CLEAR));
  assert.throws(() => ephemeris.sunsetConditions(31, 121, START, null));
  assert.throws(() => ephemeris.sunsetConditions(31, 121, START, []));
  [-1, 101, NaN, Infinity, '0'].forEach(cloudCover => {
    assert.throws(() => ephemeris.sunsetConditions(31, 121, START, { ...CLEAR, cloudCover }));
  });
  ['stratus', '', null, 1].forEach(cloudLayer => {
    assert.throws(() => ephemeris.sunsetConditions(31, 121, START, { ...CLEAR, cloudLayer }));
  });
  [0, 0.09, 1000.1, NaN, Infinity, '10'].forEach(visibilityKm => {
    assert.throws(() => ephemeris.sunsetConditions(31, 121, START, { ...CLEAR, visibilityKm }));
  });
});

test('new APIs are deterministic and do not mutate frozen inputs', () => {
  const options = Object.freeze({ days: 7, stepHours: 6, limit: 2, latitude: 31.23, longitude: 121.47 });
  const conditions = Object.freeze({ ...CLEAR });
  assert.deepEqual(ephemeris.conjunctions(START, options), ephemeris.conjunctions(START, options));
  assert.deepEqual(
    ephemeris.sunsetConditions(31.23, 121.47, START, conditions),
    ephemeris.sunsetConditions(31.23, 121.47, START, conditions)
  );
});

test('vendor cross-check confirms returned conjunctions are longitude crossings', () => {
  const result = ephemeris.conjunctions(START, { days: 7, stepHours: 6, limit: 100 });
  assert.ok(result.conjunctions.length > 0);
  result.conjunctions.forEach(event => {
    const definitions = {
      sun: Astronomy.Body.Sun, moon: Astronomy.Body.Moon, mercury: Astronomy.Body.Mercury,
      venus: Astronomy.Body.Venus, mars: Astronomy.Body.Mars, jupiter: Astronomy.Body.Jupiter, saturn: Astronomy.Body.Saturn
    };
    const time = new Date(event.time);
    const longitude = id => Astronomy.Ecliptic(Astronomy.GeoVector(definitions[id], time, true)).elon;
    const gap = longitude(event.second.id) - longitude(event.first.id);
    assert.ok(Math.abs(((gap + 540) % 360) - 180) < 0.01);
    const gapAt = offset => {
      const shifted = new Date(time.getTime() + offset);
      const shiftedLongitude = id => Astronomy.Ecliptic(Astronomy.GeoVector(definitions[id], shifted, true)).elon;
      return ((shiftedLongitude(event.second.id) - shiftedLongitude(event.first.id) + 540) % 360) - 180;
    };
    const before = gapAt(-120000);
    const after = gapAt(120000);
    assert.ok(before * after <= 0, 'root should be bracketed within two minutes');
    assert.equal(event.direction, after >= before ? 'east' : 'west');
  });
});

if (!process.exitCode) console.log(`ephemeris: ${passed} tests passed`);
