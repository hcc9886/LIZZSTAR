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

function noaaSolarCrossings(date, latitude, longitude, zoneHours) {
  const radians = Math.PI / 180;
  const degrees = 180 / Math.PI;
  const century = (date.getTime() / 86400000 + 2440587.5 - 2451545) / 36525;
  const meanLongitude = (280.46646 + century * (36000.76983 + century * .0003032)) % 360;
  const anomaly = 357.52911 + century * (35999.05029 - .0001537 * century);
  const eccentricity = .016708634 - century * (.000042037 + .0000001267 * century);
  const center = Math.sin(anomaly * radians) * (1.914602 - century * (.004817 + .000014 * century))
    + Math.sin(2 * anomaly * radians) * (.019993 - .000101 * century)
    + Math.sin(3 * anomaly * radians) * .000289;
  const omega = 125.04 - 1934.136 * century;
  const apparentLongitude = meanLongitude + center - .00569 - .00478 * Math.sin(omega * radians);
  const meanObliquity = 23 + (26 + (21.448 - century * (46.815 + century * (.00059 - century * .001813))) / 60) / 60;
  const obliquity = meanObliquity + .00256 * Math.cos(omega * radians);
  const declination = Math.asin(Math.sin(obliquity * radians) * Math.sin(apparentLongitude * radians)) * degrees;
  const y = Math.tan(obliquity * radians / 2) ** 2;
  const equationOfTime = 4 * degrees * (y * Math.sin(2 * meanLongitude * radians)
    - 2 * eccentricity * Math.sin(anomaly * radians)
    + 4 * eccentricity * y * Math.sin(anomaly * radians) * Math.cos(2 * meanLongitude * radians)
    - .5 * y * y * Math.sin(4 * meanLongitude * radians)
    - 1.25 * eccentricity * eccentricity * Math.sin(2 * anomaly * radians));
  const noon = 720 - 4 * longitude - equationOfTime + zoneHours * 60;
  const crossings = {};
  for (const altitude of [-6, -12, -18]) {
    const cosine = (Math.sin(altitude * radians) - Math.sin(latitude * radians) * Math.sin(declination * radians))
      / (Math.cos(latitude * radians) * Math.cos(declination * radians));
    const hourAngle = Math.acos(Math.min(1, Math.max(-1, cosine))) * degrees;
    crossings[altitude] = { dawn: noon - 4 * hourAngle - zoneHours * 60, dusk: noon + 4 * hourAngle - zoneHours * 60 };
  }
  const sunriseCosine = Math.cos(90.833 * radians) / (Math.cos(latitude * radians) * Math.cos(declination * radians))
    - Math.tan(latitude * radians) * Math.tan(declination * radians);
  const sunriseAngle = Math.acos(Math.min(1, Math.max(-1, sunriseCosine))) * degrees;
  crossings.sunrise = { dawn: noon - 4 * sunriseAngle - zoneHours * 60, dusk: noon + 4 * sunriseAngle - zoneHours * 60 };
  return crossings;
}

function utcMinutes(value) {
  const date = new Date(value);
  return date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
}

function minuteDifference(first, second) {
  return ((first - second + 720) % 1440) - 720;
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
  ['sunEvents', 'moonPhase', 'moonEvents', 'planets', 'planet', 'planetSeries', 'jupiterMoons', 'moonLibration', 'meteorShowers', 'tonightTargets'].forEach(name => {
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

test('queryTargets filters catalog types, altitude, magnitude and exact-time coordinates', () => {
  const data = {
    stars: [{ id: 'test-star', name: '测试恒星', nameEn: 'Test star', ra: 0, dec: 0, magnitude: 0 }],
    deepSky: [{ id: 'TEST-DS', name: '测试深空', nameEn: 'Test deep sky', ra: 1, dec: 10, magnitude: 4, equipment: '双筒' }],
    planets: []
  };
  const result = ephemeris.queryTargets(data, {
    latitude: 0, longitude: 0, minimumAltitude: -90, maxMagnitude: 0, targetTypes: 'all', targetLimit: 300
  }, START);
  assert.equal(result.query.exactTime, true);
  assert.deepEqual(result.query.targetTypes, ['stars', 'deep-sky', 'planets', 'moon']);
  assert.ok(result.targets.some(item => item.type === 'star' && item.id === 'test-star'));
  assert.ok(result.targets.every(item => item.type !== 'deep-sky'));
  assert.ok(result.targets.every(item => item.magnitude === null || item.magnitude <= 0));
  result.targets.forEach(item => {
    assert.ok(item.altitude >= -90 && item.altitude <= 90);
    assert.ok(item.azimuth >= 0 && item.azimuth < 360);
    assert.ok(Number.isFinite(item.altitude) && Number.isFinite(item.azimuth));
  });
  const deepSky = ephemeris.queryTargets(data, { latitude: 0, longitude: 0, minimumAltitude: -90, maxMagnitude: 12, targetTypes: 'deep-sky' }, START);
  assert.equal(deepSky.counts.total, 1);
  assert.equal(deepSky.targets[0].id, 'TEST-DS');
  assert.equal(deepSky.targets[0].equipment, '双筒');
  assert.throws(() => ephemeris.queryTargets(data, { latitude: 0, longitude: 0, targetTypes: 'comet' }, START));
});

test('compareLatitudes uses the same instant and reports geometric differences', () => {
  const data = {
    stars: [{ id: 'test-star', name: '测试恒星', nameEn: 'Test star', ra: 5, dec: 20, magnitude: 1 }],
    deepSky: []
  };
  const settings = { latitude: 0, comparisonLatitude: 40, longitude: 0, minimumAltitude: -90, targetTypes: 'stars', maxMagnitude: 10 };
  const result = ephemeris.compareLatitudes(data, settings, START);
  assert.equal(result.first.result.date, result.second.result.date);
  assert.equal(result.first.result.date, START.toISOString());
  assert.equal(result.first.result.longitude, result.second.result.longitude);
  assert.equal(result.comparisons.length, 1);
  const row = result.comparisons[0];
  assert.ok(row.first && row.second);
  assert.ok(Math.abs(row.altitudeDifference - (row.second.altitude - row.first.altitude)) < .002);
  assert.ok(row.azimuthDifference >= -180 && row.azimuthDifference <= 180);
  assert.equal(row.visibilityChanged, false);
  assert.throws(() => ephemeris.compareLatitudes(data, { latitude: 0, longitude: 0 }, START));
});

test('solar timeline includes all twilight thresholds and activity guidance', () => {
  const result = ephemeris.sunEvents(SHANGHAI.latitude, SHANGHAI.longitude, START);
  assert.equal(result.timeline.length, 10);
  assert.deepEqual(result.missingTimelineEvents, []);
  assert.deepEqual(result.timeline.map(event => event.id), [
    'astronomical-dawn', 'nautical-dawn', 'civil-dawn', 'morning-golden-start', 'sunrise',
    'sunset', 'evening-golden-end', 'civil-dusk', 'nautical-dusk', 'astronomical-dusk'
  ]);
  result.timeline.forEach(event => {
    assert.ok(event.label && event.labelEn && event.activity && event.activityEn);
    assert.ok(Number.isFinite(Date.parse(event.time)));
    assert.ok(Number.isFinite(Date.parse(event.localTime)));
  });
  const crossings = result.timeline.filter(event => event.id !== 'sunrise' && event.id !== 'sunset');
  assert.deepEqual(crossings.map(event => event.targetAltitude), [-18, -12, -6, -4, -4, -6, -12, -18]);
  assert.ok(result.nauticalTwilight.dawn.start && result.nauticalTwilight.dusk.end);
  assert.ok(result.astronomicalTwilight.dawn.start && result.astronomicalTwilight.dusk.end);
});

test('NOAA reference cross-check keeps sunrise and twilight within two minutes', () => {
  const reference = noaaSolarCrossings(START, SHANGHAI.latitude, SHANGHAI.longitude, 8);
  const result = ephemeris.sunEvents(SHANGHAI.latitude, SHANGHAI.longitude, START);
  const event = id => result.timeline.find(item => item.id === id);
  const differences = [
    ['sunrise', 'sunrise', 'dawn'], ['sunset', 'sunrise', 'dusk'],
    ['civil-dawn', -6, 'dawn'], ['civil-dusk', -6, 'dusk'],
    ['nautical-dawn', -12, 'dawn'], ['nautical-dusk', -12, 'dusk'],
    ['astronomical-dawn', -18, 'dawn'], ['astronomical-dusk', -18, 'dusk']
  ];
  differences.forEach(([id, threshold, period]) => {
    const seconds = Math.abs(minuteDifference(utcMinutes(event(id).time), reference[threshold][period]) * 60);
    assert.ok(seconds <= 120, `${id} differs from NOAA reference by ${seconds.toFixed(1)} seconds`);
  });
});

test('planet snapshots include seven observable planets and apparent diameters', () => {
  const result = ephemeris.planets(SHANGHAI.latitude, SHANGHAI.longitude, START);
  assert.deepEqual(result.planets.map(planet => planet.id), ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']);
  result.planets.forEach(planet => {
    assert.ok(Number.isFinite(planet.apparentDiameterArcsec) && planet.apparentDiameterArcsec > 0);
    assert.ok(Number.isFinite(planet.phaseFraction) && planet.phaseFraction >= 0 && planet.phaseFraction <= 1);
    assert.ok(planet.visibility.label && planet.visibility.labelEn);
  });
});

test('single-planet snapshots match the aggregate API and include Pluto', () => {
  const aggregate = ephemeris.planets(SHANGHAI.latitude, SHANGHAI.longitude, START);
  aggregate.planets.forEach(expected => {
    const result = ephemeris.planet(expected.id, SHANGHAI.latitude, SHANGHAI.longitude, START);
    assert.equal(result.date, START.toISOString());
    assert.equal(result.latitude, SHANGHAI.latitude);
    assert.equal(result.longitude, SHANGHAI.longitude);
    assert.deepEqual(result.planet, expected);
    assertFiniteNumbers(result);
    assertBilingualExplanations(result);
  });
  const saturn = ephemeris.planet('saturn', SHANGHAI.latitude, SHANGHAI.longitude, START).planet;
  assert.ok(Number.isFinite(saturn.ringTiltDeg) && Math.abs(saturn.ringTiltDeg) <= 90);
  assert.equal(ephemeris.planet('mars', SHANGHAI.latitude, SHANGHAI.longitude, START).planet.ringTiltDeg, undefined);
  const pluto = ephemeris.planet('pluto', SHANGHAI.latitude, SHANGHAI.longitude, START);
  assert.equal(pluto.planet.id, 'pluto');
  assert.equal(pluto.planet.nameEn, 'Pluto');
  assert.ok(pluto.planet.apparentDiameterArcsec > 0);
  assertFiniteNumbers(pluto);
});

test('single-planet API rejects unsupported bodies and invalid inputs', () => {
  ['earth', 'ceres', 'eris', 'moon', 'sun', 'unknown', '', null].forEach(id => {
    assert.throws(() => ephemeris.planet(id, SHANGHAI.latitude, SHANGHAI.longitude, START));
  });
  assert.throws(() => ephemeris.planet('venus', 91, SHANGHAI.longitude, START));
  assert.throws(() => ephemeris.planet('venus', SHANGHAI.latitude, 181, START));
  assert.throws(() => ephemeris.planet('venus', SHANGHAI.latitude, SHANGHAI.longitude, 'not-a-date'));
});

test('planetSeries samples fixed offsets, extrema and conservative limits', () => {
  const result = ephemeris.planetSeries('venus', SHANGHAI.latitude, SHANGHAI.longitude, START);
  assert.deepEqual(result.query, { startOffsetDays: -180, endOffsetDays: 180, stepDays: 1, sampleCount: 361 });
  assert.equal(result.samples.length, 361);
  assert.equal(result.samples[0].offsetDays, -180);
  assert.equal(result.samples.at(-1).offsetDays, 180);
  assert.equal(Date.parse(result.samples[0].time), START.getTime() - 180 * DAY);
  assert.equal(Date.parse(result.samples.at(-1).time), START.getTime() + 180 * DAY);
  result.samples.forEach((sample, index) => {
    assert.equal(sample.id, 'venus');
    assert.equal(sample.offsetDays, index - 180);
    assert.ok(Number.isFinite(sample.altitude) && sample.altitude >= -90 && sample.altitude <= 90);
    assert.ok(sample.phaseFraction >= 0 && sample.phaseFraction <= 1);
    assert.ok(sample.apparentDiameterArcsec > 0);
  });
  for (const field of ['altitude', 'phaseFraction', 'apparentDiameterArcsec']) {
    const values = result.samples.map(sample => sample[field]);
    assert.equal(result.extrema[field].maximum[field], Math.max(...values));
    assert.equal(result.extrema[field].minimum[field], Math.min(...values));
  }
  assertBilingualExplanations(result);
  assertFiniteNumbers(result);

  const custom = ephemeris.planetSeries('mars', SHANGHAI.latitude, SHANGHAI.longitude, START.toISOString(), { startOffsetDays: -1, endOffsetDays: 1, stepDays: .5 });
  assert.deepEqual(custom.query, { startOffsetDays: -1, endOffsetDays: 1, stepDays: .5, sampleCount: 5 });
  assert.deepEqual(custom.samples.map(sample => sample.offsetDays), [-1, -.5, 0, .5, 1]);
});

test('planetSeries rejects malformed options without silently clipping samples', () => {
  [null, [], 'options'].forEach(options => assert.throws(() => ephemeris.planetSeries('mars', 31, 121, START, options)));
  [
    { startOffsetDays: 2, endOffsetDays: 1 },
    { startOffsetDays: NaN },
    { endOffsetDays: Infinity },
    { stepDays: 0 },
    { stepDays: -1 },
    { stepDays: 31 },
    { stepDays: '1' },
    { startOffsetDays: 0, endOffsetDays: 1001 }
  ].forEach(options => assert.throws(() => ephemeris.planetSeries('mars', 31, 121, START, options)));
  assert.throws(() => ephemeris.planetSeries('earth', 31, 121, START));
});

test('Jupiter moon projection returns four finite relative positions and depth sides', () => {
  const result = ephemeris.jupiterMoons(SHANGHAI.latitude, SHANGHAI.longitude, START);
  assert.deepEqual(result.moons.map(moon => moon.id), ['io', 'europa', 'ganymede', 'callisto']);
  assert.equal(result.jupiter.id, 'jupiter');
  assert.deepEqual(result.orientation, { eastRight: true, northUp: true, basis: 'J2000 赤道天球切平面 / J2000 equatorial sky-plane tangent basis' });
  result.moons.forEach(moon => {
    assert.ok(moon.name && moon.nameEn && moon.color);
    assert.ok(moon.periodDays > 0);
    assert.ok(Number.isFinite(moon.xArcsec) && Number.isFinite(moon.yArcsec));
    assert.ok(Number.isFinite(moon.separationArcsec) && moon.separationArcsec >= 0);
    assert.ok(Number.isFinite(moon.depthAu));
    assert.equal(moon.nearSide, moon.depthAu < 0);
    assert.ok(Math.abs(moon.separationArcsec - Math.hypot(moon.xArcsec, moon.yArcsec)) < .002);
  });
  assert.deepEqual(result, ephemeris.jupiterMoons(SHANGHAI.latitude, SHANGHAI.longitude, START));
  assertBilingualExplanations(result);
  assertFiniteNumbers(result);
  assert.throws(() => ephemeris.jupiterMoons(91, 121, START));
  assert.throws(() => ephemeris.jupiterMoons(31, 121, null));
});

test('moonLibration reports finite optical libration, distance and diameter', () => {
  const result = ephemeris.moonLibration(START);
  assert.equal(result.date, START.toISOString());
  assert.equal(result.latitude, null);
  assert.equal(result.longitude, null);
  assert.ok(Number.isFinite(result.opticalLibration.eastLongitudeDeg) && Math.abs(result.opticalLibration.eastLongitudeDeg) <= 15);
  assert.ok(Number.isFinite(result.opticalLibration.northLatitudeDeg) && Math.abs(result.opticalLibration.northLatitudeDeg) <= 15);
  assert.ok(result.distanceKm > 350000 && result.distanceKm < 410000);
  assert.ok(result.apparentDiameterArcsec > 1700 && result.apparentDiameterArcsec < 2100);
  assertBilingualExplanations(result);
  assertFiniteNumbers(result);
  assert.throws(() => ephemeris.moonLibration('not-a-date'));
});

test('tonight planet rows retain phase, diameter and Saturn ring tilt', () => {
  const result = ephemeris.tonightTargets({ stars: [], deepSky: [] }, {
    latitude: SHANGHAI.latitude, longitude: SHANGHAI.longitude, minimumAltitude: -90,
    targetTypes: 'planets', maxMagnitude: 30, targetLimit: 20
  }, START);
  assert.ok(result.planets.length > 0);
  result.planets.forEach(planet => {
    assert.ok(Number.isFinite(planet.phaseFraction));
    assert.ok(Number.isFinite(planet.phaseAngleDeg));
    assert.ok(Number.isFinite(planet.apparentDiameterArcsec));
  });
  const saturn = result.planets.find(planet => planet.id === 'saturn');
  assert.ok(saturn);
  assert.ok(Number.isFinite(saturn.ringTiltDeg));
});

test('tonightTargets honors moon-only and zero magnitude filters', () => {
  const data = { stars: [{ id: 'test-star', name: '测试恒星', nameEn: 'Test star', ra: 0, dec: 0, magnitude: 0 }], deepSky: [] };
  const result = ephemeris.tonightTargets(data, {
    latitude: SHANGHAI.latitude, longitude: SHANGHAI.longitude, minimumAltitude: -90,
    targetTypes: 'moon', maxMagnitude: 0, targetLimit: 3
  }, START);
  assert.deepEqual(result.query.targetTypes, ['moon']);
  assert.equal(result.query.maxMagnitude, 0);
  assert.deepEqual(result.brightStars, []);
  assert.deepEqual(result.deepSky, []);
  assert.deepEqual(result.planets, []);
  assert.ok(result.moonTargets.length <= 1);
  assertFiniteNumbers(result);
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
