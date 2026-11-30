(() => {
  'use strict';
  function fitCanvas(canvas, height) {
    if (!canvas) return null;
    const context = canvas.getContext('2d');
    if (!context) return null;
    const width = Math.max(300, Math.round(canvas.clientWidth || canvas.width || 300));
    const cssHeight = Math.max(1, Math.round(height || canvas.clientHeight || canvas.height || width));
    const ratio = Math.max(1, Math.min(3, globalThis.devicePixelRatio || 1));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(cssHeight * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { context, width, height: cssHeight, ratio };
  }

  function installTouchGuard(canvas) {
    if (!canvas) return { dragged: () => false, destroy() {} };
    let gesture = null;
    let suppressClick = false;
    canvas.style.touchAction = 'none';
    const finish = event => {
      if (!gesture || (event && event.pointerId !== gesture.pointerId)) return;
      if (gesture.moved) suppressClick = true;
      gesture = null;
    };
    const down = event => {
      if (event.pointerType === 'mouse') { suppressClick = false; gesture = null; return; }
      if (gesture) return;
      suppressClick = false;
      gesture = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, axis: null, moved: false };
      canvas.setPointerCapture?.(event.pointerId);
    };
    const move = event => {
      if (!gesture || event.pointerId !== gesture.pointerId) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!gesture.axis && Math.hypot(dx, dy) > 8) gesture.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (gesture.axis) {
        gesture.moved = true;
        if (event.cancelable) event.preventDefault();
      }
    };
    canvas.addEventListener('pointerdown', down, { passive: true });
    canvas.addEventListener('pointermove', move, { passive: false });
    canvas.addEventListener('pointerup', finish, { passive: true });
    canvas.addEventListener('pointercancel', finish, { passive: true });
    canvas.addEventListener('lostpointercapture', finish, { passive: true });
    return {
      dragged() { const value = suppressClick; suppressClick = false; return value; },
      destroy() {
        canvas.removeEventListener('pointerdown', down);
        canvas.removeEventListener('pointermove', move);
        canvas.removeEventListener('pointerup', finish);
        canvas.removeEventListener('pointercancel', finish);
        canvas.removeEventListener('lostpointercapture', finish);
      }
    };
  }

  const api = { fitCanvas, installTouchGuard };
  window.LIZZ_CANVAS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
