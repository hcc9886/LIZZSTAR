/* 拉伸与降噪示意：程序生成星场，仅演示对比度与噪声取舍，不是真实处理结果。 */
window.LIZZ_POSTPROCESS_DEMO = (() => {
  'use strict';
  const choose = (zh, en) => LIZZ.choose(zh, en);
  let stars = [];
  let noise = [];
  let seeded = false;

  function randomFactory(seed) {
    let value = seed >>> 0;
    return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; };
  }

  function generate() {
    const random = randomFactory(20261202);
    stars = Array.from({ length: 340 }, () => {
      const brightness = 0.08 + Math.pow(random(), 3.2) * 0.92;
      return {
        x: random(), y: random(), r: 0.4 + Math.pow(random(), 2) * 1.8,
        brightness, warm: random() > 0.72
      };
    });
    noise = Array.from({ length: 900 }, () => ({ x: random(), y: random(), a: 0.03 + random() * 0.14 }));
  }

  function gammaFor(strength) {
    const value = Math.max(0, Math.min(1, strength));
    return 1.9 - value * 1.4;
  }

  function nebula(ctx, width, height, alpha) {
    const blobs = [
      [0.36, 0.42, 0.34, 'rgba(120, 92, 150, ' + alpha + ')'],
      [0.58, 0.55, 0.28, 'rgba(180, 120, 120, ' + alpha * 0.8 + ')'],
      [0.49, 0.36, 0.2, 'rgba(90, 140, 165, ' + alpha * 0.7 + ')']
    ];
    blobs.forEach(([x, y, r, color]) => {
      const gradient = ctx.createRadialGradient(x * width, y * height, 0, x * width, y * height, r * width);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    });
  }

  function draw() {
    const canvas = document.getElementById('postprocess-canvas');
    const slider = document.getElementById('postprocess-stretch');
    const denoise = document.getElementById('postprocess-denoise');
    const output = document.getElementById('postprocess-stretch-value');
    if (!canvas) return;
    if (!seeded) { generate(); seeded = true; }
    const fitted = window.LIZZ_CANVAS?.fitCanvas(canvas, 360);
    if (!fitted) return;
    const { context: ctx, width, height } = fitted;
    const half = width / 2;
    const strength = Number(slider?.value ?? 45) / 100;
    const gamma = gammaFor(strength);
    if (output) output.textContent = `${Math.round(strength * 100)}%`;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#05070d';
    ctx.fillRect(0, 0, width, height);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, half, height); ctx.clip();
    nebula(ctx, width, height, 0.05);
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    ctx.fillRect(0, 0, half, height);
    stars.forEach(star => {
      ctx.globalAlpha = 0.12 + star.brightness * 0.38;
      ctx.fillStyle = star.warm ? '#ffd9b0' : '#dbe7ff';
      ctx.beginPath(); ctx.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2); ctx.fill();
    });
    noise.forEach(dot => { ctx.globalAlpha = dot.a; ctx.fillStyle = '#8c96a8'; ctx.fillRect(dot.x * width, dot.y * height, 1, 1); });
    ctx.restore();

    ctx.save(); ctx.beginPath(); ctx.rect(half, 0, width - half, height); ctx.clip();
    nebula(ctx, width, height, 0.16);
    stars.forEach(star => {
      const value = Math.pow(star.brightness, gamma);
      const x = star.x * width;
      if (x < half) return;
      ctx.globalAlpha = 0.18 + value * 0.82;
      ctx.fillStyle = star.warm ? '#ffd9b0' : '#e4edff';
      ctx.beginPath(); ctx.arc(x, star.y * height, star.r * (1 + value * 0.7), 0, Math.PI * 2); ctx.fill();
      if (value > 0.82) {
        const glow = ctx.createRadialGradient(x, star.y * height, 0, x, star.y * height, star.r * 7);
        glow.addColorStop(0, 'rgba(255,244,220,.45)');
        glow.addColorStop(1, 'rgba(255,244,220,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, star.y * height, star.r * 7, 0, Math.PI * 2); ctx.fill();
      }
    });
    const noiseAlpha = denoise?.checked ? 0.02 : 0.11;
    noise.forEach(dot => { const x = dot.x * width; if (x < half) return; ctx.globalAlpha = noiseAlpha; ctx.fillStyle = '#8c96a8'; ctx.fillRect(x, dot.y * height, 1, 1); });
    ctx.restore();

    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(237,197,156,.55)';
    ctx.beginPath(); ctx.moveTo(half, 0); ctx.lineTo(half, height); ctx.stroke();
  }

  function init() {
    generate();
    seeded = true;
    const slider = document.getElementById('postprocess-stretch');
    const denoise = document.getElementById('postprocess-denoise');
    slider?.addEventListener('input', draw);
    denoise?.addEventListener('change', draw);
    draw();
    addEventListener('resize', LIZZ.debounce(draw, 120), { passive: true });
  }

  function render() {
    const label = document.getElementById('postprocess-demo-title');
    if (label) label.textContent = choose('拉伸与降噪：看到什么，失去什么', 'Stretch and denoise: what you gain and lose');
    draw();
  }

  const api = { init, render, draw, gammaFor };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  return api;
})();
