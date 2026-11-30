/* 动效与减少动态效果验收： node tests/motion.js */
'use strict';

const assert = require('node:assert/strict');

global.window = globalThis;

let reduced = false;
let motionChangeHandler = null;
global.matchMedia = query => {
  assert.equal(query, '(prefers-reduced-motion: reduce)');
  return {
    get matches() { return reduced; },
    addEventListener(type, handler) {
      assert.equal(type, 'change');
      motionChangeHandler = handler;
    }
  };
};

const nodes = new Map();
function fakeNode(id) {
  return {
    id,
    textContent: '',
    dataset: {},
    children: [],
    style: { setProperty(name, value) { this[name] = value; } },
    addEventListener(type, handler) { this[`on${type}`] = handler; },
    remove() {
      const siblings = this.parent?.children || [];
      const index = siblings.indexOf(this);
      if (index >= 0) siblings.splice(index, 1);
      if (this.parent) this.parent.firstElementChild = siblings[0] || null;
    }
  };
}
const meteorLayer = fakeNode('meteor-layer');
meteorLayer.querySelectorAll = selector => meteorLayer.children.filter(node => selector === `.${node.className}`);
Object.defineProperty(meteorLayer, 'firstElementChild', { value: null, writable: true });
meteorLayer.appendChild = node => {
  node.parent = meteorLayer;
  meteorLayer.children.push(node);
  meteorLayer.firstElementChild = node;
};
global.document = {
  getElementById: id => nodes.get(id) || null,
  createElement: () => fakeNode('span')
};
nodes.set('meteor-layer', meteorLayer);

const frames = new Map();
let frameId = 0;
global.requestAnimationFrame = callback => {
  frameId += 1;
  frames.set(frameId, callback);
  return frameId;
};
global.cancelAnimationFrame = id => frames.delete(id);
global.performance = { now: () => 0 };

delete require.cache[require.resolve('../js/core.js')];
const LIZZ = require('../js/core.js');
const motion = LIZZ.motion;
let passed = 0;

function test(name, run) {
  run();
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
}

function nextFrame(now = 400) {
  const pending = [...frames.values()];
  frames.clear();
  pending.forEach(callback => callback(now));
}

test('motion API exposes preference, scroll, listener, number and meteor helpers', () => {
  ['prefersReducedMotion', 'reduced', 'scrollBehavior', 'onMotionChange', 'setNumber', 'meteor'].forEach(name => {
    assert.equal(typeof motion[name], 'function', name);
  });
  assert.equal(motion.reduced, motion.prefersReducedMotion);
  assert.equal(motion.reduced(), false);
  assert.equal(motion.scrollBehavior(), 'smooth');
});

test('number feedback starts from the prior value and settles exactly once', () => {
  const node = fakeNode('metric');
  node.dataset.motionValue = '0';
  motion.setNumber(node, 10, value => `${value.toFixed(1)}`, 400);
  assert.equal(node.dataset.motionValue, '10');
  assert.equal(node.textContent, '0.0');
  assert.equal(frames.size, 1);
  nextFrame(200);
  assert.equal(node.textContent, '8.8');
  assert.equal(frames.size, 1);
  nextFrame(400);
  assert.equal(node.textContent, '10.0');
  assert.equal(frames.size, 0);
});

test('a newer number update cancels the previous animation', () => {
  const node = fakeNode('metric');
  node.dataset.motionValue = '0';
  motion.setNumber(node, 10, String, 400);
  motion.setNumber(node, 100, String, 400);
  assert.equal(node.textContent, '10');
  assert.equal(frames.size, 1);
  nextFrame(400);
  assert.equal(node.textContent, '100');
  assert.equal(frames.size, 0);
});

test('meteors are event-driven, capped and remove themselves after animation', () => {
  assert.equal(motion.meteor({ x: 20, y: 10 }), true);
  assert.equal(meteorLayer.children.length, 1);
  const first = meteorLayer.children[0];
  assert.equal(first.className, 'meteor-streak');
  assert.equal(first.style['--meteor-x'], '20vw');
  assert.equal(first.style['--meteor-y'], '10vh');
  first.onanimationend();
  assert.equal(meteorLayer.children.length, 0);

  for (let index = 0; index < 6; index += 1) motion.meteor();
  assert.equal(meteorLayer.children.length, 4);
});

test('switching to reduced motion settles values, clears meteors and notifies listeners', () => {
  const node = fakeNode('metric');
  motion.setNumber(node, 20, String, 400);
  let notified = null;
  const unsubscribe = motion.onMotionChange(value => { notified = value; });
  reduced = true;
  motionChangeHandler(true);
  assert.equal(notified, true);
  assert.equal(node.textContent, '20');
  assert.equal(frames.size, 0);
  assert.equal(meteorLayer.children.length, 0);
  assert.equal(motion.reduced(), true);
  assert.equal(motion.scrollBehavior(), 'auto');

  const before = meteorLayer.children.length;
  assert.equal(motion.meteor(), false);
  assert.equal(meteorLayer.children.length, before);
  unsubscribe();
});

test('reduced motion writes final values immediately without scheduling frames', () => {
  const node = fakeNode('metric');
  motion.setNumber(node, 42, value => `${value} units`);
  assert.equal(node.textContent, '42 units');
  assert.equal(frames.size, 0);
});

console.log(`motion: ${passed} tests passed`);
