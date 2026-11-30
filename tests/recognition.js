const test = require('node:test');
const assert = require('node:assert/strict');
const recognition = require('../js/recognition-lab.js');

test('recognition module exports the browser API and loads without a document', () => {
  assert.deepEqual(Object.keys(recognition).sort(), ['compareGuessedLines', 'init', 'obstructionDecision', 'refresh', 'scoreGuessedLines']);
  assert.equal(recognition.init(), false);
  assert.equal(recognition.refresh(), false);
});

test('obstacle sectors wrap through north and accept negative bearings', () => {
  const boundary = recognition.obstructionDecision({ altitude: 20, azimuth: 0, height: 30, bearing: 350, width: 20 });
  assert.equal(boundary.status, 'blocked');
  assert.equal(boundary.angularOffset, 10);

  const outside = recognition.obstructionDecision({ altitude: 20, azimuth: 0.5, height: 30, bearing: 350, width: 20 });
  assert.equal(outside.status, 'clear');

  const negative = recognition.obstructionDecision({ altitude: 20, azimuth: 350, height: 30, bearing: -10, width: 20 });
  assert.equal(negative.status, 'blocked');
  assert.equal(negative.bearing, 350);

  const dateline = recognition.obstructionDecision({ altitude: 20, azimuth: -180, height: 30, bearing: 180, width: 20 });
  assert.equal(dateline.status, 'blocked');
  assert.equal(dateline.azimuth, 180);
});

test('width zero is a documented 2 degree sector and width 360 covers every azimuth', () => {
  const narrow = recognition.obstructionDecision({ altitude: 10, azimuth: 0.5, height: 20, bearing: 0, width: 0 });
  assert.equal(narrow.width, 2);
  assert.equal(narrow.status, 'blocked');
  assert.match(narrow.explanation.en, /totalling 2°/);
  assert.match(narrow.explanation.zh, /总宽 2°/);

  const outsideNarrow = recognition.obstructionDecision({ altitude: 10, azimuth: 2, height: 20, bearing: 0, width: 0 });
  assert.equal(outsideNarrow.status, 'clear');

  const fullCircle = recognition.obstructionDecision({ altitude: 10, azimuth: 123, height: 20, bearing: -47, width: 360 });
  assert.equal(fullCircle.inSector, true);
  assert.equal(fullCircle.status, 'blocked');
});

test('height boundaries do not block above-horizon targets at zero and can block the zenith at 90', () => {
  const flat = recognition.obstructionDecision({ altitude: 0.1, azimuth: 0, height: 0, bearing: 0, width: 360 });
  assert.equal(flat.status, 'clear');

  const zenith = recognition.obstructionDecision({ altitude: 90, azimuth: 270, height: 90, bearing: 270, width: 0 });
  assert.equal(zenith.status, 'blocked');
});

test('the geometric horizon takes precedence over obstacle geometry', () => {
  for (const altitude of [0, -0.1, -45]) {
    const result = recognition.obstructionDecision({ altitude, azimuth: 0, height: 90, bearing: 0, width: 360 });
    assert.equal(result.status, 'below-horizon');
    assert.equal(result.blocked, false);
    assert.ok(result.explanation.zh);
    assert.ok(result.explanation.en);
  }
});

test('line scoring ignores reversed edges, duplicates, self-pairs and malformed pairs', () => {
  const expected = [['a', 'b'], ['b', 'c'], ['c', 'd'], ['a', 'b']];
  const guessed = [['b', 'a'], ['a', 'b'], ['b', 'c'], ['c', 'a'], ['a', 'c'], ['a', 'a'], ['broken']];
  const score = recognition.scoreGuessedLines(expected, guessed);
  assert.deepEqual(score, {
    matched: 2,
    expectedCount: 3,
    guessedCount: 3,
    precision: 2 / 3,
    recall: 2 / 3
  });
});

test('line comparison separates matched, extra and missed edges', () => {
  const expected = [['a', 'b'], ['b', 'c'], ['c', 'd'], ['a', 'b']];
  const guessed = [['b', 'a'], ['a', 'b'], ['b', 'c'], ['c', 'a'], ['a', 'c'], ['a', 'a'], ['broken']];
  assert.deepEqual(recognition.compareGuessedLines(expected, guessed), {
    matched: [['a', 'b'], ['b', 'c']],
    extra: [['a', 'c']],
    missed: [['c', 'd']]
  });
});

test('line precision penalises extras while recall measures expected coverage', () => {
  const perfectWithExtra = recognition.scoreGuessedLines([['a', 'b'], ['b', 'c']], [['a', 'b'], ['b', 'c'], ['c', 'd']]);
  assert.equal(perfectWithExtra.matched, 2);
  assert.equal(perfectWithExtra.precision, 2 / 3);
  assert.equal(perfectWithExtra.recall, 1);

  const partial = recognition.scoreGuessedLines([['a', 'b'], ['b', 'c'], ['c', 'd']], [['a', 'b']]);
  assert.equal(partial.precision, 1);
  assert.equal(partial.recall, 1 / 3);
});

test('line scoring defines empty precision and recall as zero', () => {
  assert.deepEqual(recognition.scoreGuessedLines([], []), {
    matched: 0,
    expectedCount: 0,
    guessedCount: 0,
    precision: 0,
    recall: 0
  });
  assert.deepEqual(recognition.scoreGuessedLines([['a', 'b']], []), {
    matched: 0,
    expectedCount: 1,
    guessedCount: 0,
    precision: 0,
    recall: 0
  });
});
