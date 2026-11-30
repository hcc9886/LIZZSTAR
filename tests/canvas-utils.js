/* 画布与触控验收： node tests/canvas-utils.js */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../js/canvas-utils.js'), 'utf8');

function load(dpr) {
  const context = { window: {}, devicePixelRatio: dpr, module: { exports: {} } };
  vm.createContext(context);
  vm.runInContext(source, context, { filename: 'js/canvas-utils.js' });
  return context.module.exports;
}

class FakeCanvas {
  constructor() {
    this.style = {};
    this.clientWidth = 320;
    this.clientHeight = 200;
    this.width = 320;
    this.height = 200;
    this.transform = null;
    this.listeners = new Map();
    this.captured = [];
  }
  getContext() {
    return { setTransform: (...values) => { this.transform = values; } };
  }
  addEventListener(type, handler, options) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push({ handler, options });
  }
  removeEventListener(type, handler) {
    this.listeners.set(type, (this.listeners.get(type) || []).filter(item => item.handler !== handler));
  }
  setPointerCapture(id) { this.captured.push(id); }
  emit(type, event) {
    (this.listeners.get(type) || []).forEach(item => item.handler(event));
  }
}

for (const dpr of [1, 2, 3]) {
  const canvas = new FakeCanvas();
  const fitted = load(dpr).fitCanvas(canvas, 180);
  assert.equal(fitted.width, 320);
  assert.equal(fitted.height, 180);
  assert.equal(fitted.ratio, dpr);
  assert.equal(canvas.width, 320 * dpr);
  assert.equal(canvas.height, 180 * dpr);
  assert.deepEqual(Array.from(canvas.transform), [dpr, 0, 0, dpr, 0, 0]);
}

const canvas = new FakeCanvas();
const guard = load(2).installTouchGuard(canvas);
assert.equal(canvas.style.touchAction, 'none');
assert.equal(canvas.listeners.get('pointermove')[0].options.passive, false);

let prevented = false;
canvas.emit('pointerdown', { pointerId: 7, pointerType: 'touch', clientX: 20, clientY: 20 });
canvas.emit('pointermove', { pointerId: 7, pointerType: 'touch', clientX: 20, clientY: 65, cancelable: true, preventDefault() { prevented = true; } });
assert.equal(prevented, true);
assert.deepEqual(canvas.captured, [7]);
canvas.emit('pointerup', { pointerId: 7, pointerType: 'touch' });
assert.equal(guard.dragged(), true);
assert.equal(guard.dragged(), false);

canvas.emit('pointerdown', { pointerId: 8, pointerType: 'touch', clientX: 30, clientY: 30 });
canvas.emit('pointerdown', { pointerId: 9, pointerType: 'touch', clientX: 80, clientY: 80 });
canvas.emit('pointerup', { pointerId: 8, pointerType: 'touch' });
assert.equal(guard.dragged(), false);

canvas.emit('pointerdown', { pointerId: 10, pointerType: 'mouse', clientX: 20, clientY: 20 });
canvas.emit('pointermove', { pointerId: 10, pointerType: 'mouse', clientX: 80, clientY: 80, cancelable: true, preventDefault() { prevented = true; } });
canvas.emit('pointerup', { pointerId: 10, pointerType: 'mouse' });
assert.equal(guard.dragged(), false);

guard.destroy();
for (const listeners of canvas.listeners.values()) assert.equal(listeners.length, 0);
console.log('画布验收通过：DPR 1/2/3、CSS 坐标、触控轴向锁定、拖拽抑制点击与监听清理。');
