/* UI/双语/无障碍静态回归： node tests/ui-regressions.js */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const index = read('index.html');
const styles = read('styles.css');
const app = read('app.js');
const core = read('js/core.js');

let passed = 0;
const test = (name, fn) => {
  fn();
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
};

const dictionary = (() => {
  const start = core.indexOf('const staticText = {');
  const end = core.indexOf('\n  };', start);
  assert.ok(start > -1 && end > start, 'core.js 中的 staticText 词典应可被定位');
  const literal = core.slice(start + 'const staticText = '.length, end + 4);
  return vm.runInNewContext(`(${literal})`);
})();

const contrast = (hexA, hexB) => {
  const channel = (hex, offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255;
  const linear = (value) => value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  const luminance = (hex) => {
    const [r, g, b] = [1, 3, 5].map((offset) => linear(channel(hex, offset)));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [lighter, darker] = [luminance(hexA), luminance(hexB)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

test('Hero 允许内容撑高，避免英文模式被固定页头遮挡', () => {
  const base = styles.match(/(?:^|\n)\.hero \{([^}]*)\}/);
  assert.ok(base, '缺少基础 .hero 规则');
  assert.match(base[1], /height:\s*auto/);
  assert.match(base[1], /padding:\s*120px 0 80px/);
  assert.match(base[1], /min-height:\s*max\(840px, 100svh\)/);
  assert.doesNotMatch(styles, /\n\.hero \{ min-height: 840px; \}/, '旧的固定高度覆盖仍存在');
});

test('示例断点下英文 Hero 不越过页头（几何由浏览器复验，这里锁定规则）', () => {
  assert.match(styles, /@media \(max-width: 900px\)[\s\S]*?\.hero \{ min-height: 880px; height: auto; padding: 125px 0 80px; \}/);
});

test('次要文字 --faint 在默认深色底上达到 4.5:1', () => {
  const matches = [...styles.matchAll(/--faint:\s*(#[0-9a-f]{6})/gi)];
  assert.ok(matches.length, '缺少 --faint 变量');
  const active = matches[matches.length - 1][1];
  for (const background of ['#141a27', '#151a25', '#191329']) {
    assert.ok(contrast(active, background) >= 4.5, `${active} 在 ${background} 上未达 4.5:1`);
  }
});

test('索引内所有横向滚动表格可用键盘聚焦并有名称', () => {
  const blocks = [...index.matchAll(/<div class="table-scroll"([^>]*)>/g)];
  assert.ok(blocks.length > 0);
  blocks.forEach(([, attributes]) => {
    assert.match(attributes, /tabindex="0"/);
    assert.match(attributes, /role="region"/);
    assert.match(attributes, /aria-label="[^"]+"/);
  });
});

test('动态生成的横向滚动表格同样可聚焦', () => {
  const sources = [app, read('js/almanac.js'), read('js/sky-map.js')].join('\n');
  const total = (sources.match(/<div class="table-scroll"/g) || []).length;
  const focusable = (sources.match(/<div class="table-scroll" tabindex="0"/g) || []).length;
  assert.equal(total, focusable);
});

test('不再用 aside 在 main 内制造嵌套 complementary 地标', () => {
  for (const file of ['index.html', 'app.js', 'js/labs.js', 'js/observing-kit.js']) {
    assert.doesNotMatch(read(file), /<aside|createElement\('aside'\)/, `${file} 仍含 aside`);
  }
});

test('tabpanel 不挂在 article 上', () => {
  for (const file of ['index.html', 'app.js', 'js/field-courses.js']) {
    assert.doesNotMatch(read(file), /<article[^>]*role="tabpanel"/, `${file} 仍含 article[role=tabpanel]`);
  }
});

test('英文导航与关键筛选控件均有静态翻译', () => {
  const nav = index.match(/<nav class="main-nav"[\s\S]*?<\/nav>/);
  assert.ok(nav, '缺少主导航');
  const labels = [...nav[0].matchAll(/<a [^>]*>([^<]+)<\/a>/g)].map((match) => match[1].trim());
  assert.ok(labels.length >= 9);
  labels.forEach((label) => assert.ok(dictionary[label], `导航缺少翻译：${label}`));
  for (const id of ['sky-target-types', 'photo-target']) {
    const select = index.match(new RegExp(`<select id="${id}"[\\s\\S]*?</select>`));
    assert.ok(select, `缺少 #${id}`);
    const options = [...select[0].matchAll(/<option[^>]*>([^<]+)<\/option>/g)].map((match) => match[1].trim());
    assert.ok(options.length > 0);
    options.forEach((text) => assert.ok(dictionary[text], `#${id} 缺少翻译：${text}`));
  }
});

test('术语卡片标题层级由隐藏 h3 引导', () => {
  assert.match(index, /<h3 class="sr-only">术语卡片列表<\/h3>\s*<div class="glossary-grid"/);
});

test('曝光计算器提供赤纬修正输入与公式输出', () => {
  assert.match(index, /id="photo-declination"/);
  const app = read('app.js');
  assert.match(app, /npfShutterDeclination/);
  assert.match(app, /失效条件/);
  assert.match(read('js/astro.js'), /npfShutterDeclination/);
});

test('2026 天象日历已接入并包含月全食与流星雨', () => {
  assert.match(index, /id="sky-event-grid"/);
  const almanac = read('js/almanac.js');
  assert.match(almanac, /skyEvents2026/);
  const data = read('data/astronomy-expansion.js');
  assert.match(data, /lunar-eclipse-2026-03-03/);
  assert.match(data, /perseids-2026/);
  assert.match(data, /geminids-2026/);
});

test('后期流程清单可勾选且移动端参数表使用容器查询', () => {
  const app = read('app.js');
  assert.match(app, /data-post-step/);
  assert.match(app, /postprocessing-step/);
  assert.match(app, /lizzstar-photo-checklist/);
  assert.match(index, /id="postprocessing-routes"/);
  assert.match(styles, /@container \(max-width: 720px\)/);
  assert.match(styles, /content: attr\(data-label\)/);
});

test('星座卡使用 64×64 内联缩略图', () => {
  const app = read('app.js');
  assert.match(app, /constellationThumb/);
  assert.match(app, /class="constellation-thumb/);
  assert.match(styles, /\.constellation-thumb \{/);
  const data = ['constellations-1.js', 'constellations-2.js', 'constellations-3.js', 'constellations-4.js', 'constellation-diagrams.js', 'constellation-diagrams-extra.js', 'constellation-diagrams-remaining.js']
    .map(file => read(`data/${file}`)).join('\n');
  assert.match(data, /stars:\s*\[/);
});

test('动效可降级且仅在用户交互时触发', () => {
  assert.match(read('app.js'), /initValuePulse/);
  assert.match(styles, /lab-value-pulse/);
  assert.match(styles, /constellation-line-grow/);
  assert.match(styles, /prefers-reduced-motion: reduce/);
});

test('摄影计划支持复盘与文本导出', () => {
  const workflow = read('js/photo-workflow.js');
  assert.match(workflow, /data-plan-review/);
  assert.match(workflow, /data-export-photo-plan/);
  assert.match(workflow, /planText/);
  assert.match(read('js/schema.js'), /actualResult/);
});

test('猎户座同一星区多天体对照已接线', () => {
  assert.match(index, /id="orion-atlas"/);
  assert.match(index, /id="orion-svg"/);
  assert.match(index, /<script src="js\/orion-atlas.js" defer><\/script>/);
  assert.match(read('app.js'), /LIZZ_ORION/);
  assert.match(read('js/orion-atlas.js'), /Trapezium/);
});

test('后期拉伸/降噪示意已接线并标注模拟', () => {
  assert.match(index, /id="postprocess-canvas"/);
  assert.match(index, /id="postprocess-stretch"/);
  assert.match(index, /<script src="js\/postprocess-demo.js" defer><\/script>/);
  assert.match(index, /示意模拟，不是真实照片或真实处理结果/);
  assert.match(read('app.js'), /LIZZ_POSTPROCESS_DEMO/);
});

test('钦天监夜值已接线且明确区分历史叙事与科学解释', () => {
  assert.match(index, /id="ancient-observatory"/);
  assert.match(index, /class="ancient-teaser" href="#ancient-observatory"/);
  assert.match(index, /id="ancient-memorial"/);
  assert.match(index, /<script src="js\/ancient-observatory.js" defer><\/script>/);
  assert.match(index, /不是占卜、预测或科学结论/);
  assert.match(read('js/ancient-observatory.js'), /modern:/);
  assert.match(read('app.js'), /LIZZ_ANCIENT/);
});

test('尺度可视化与常见误解卡已接线', () => {
  assert.match(index, /id="cosmos-slider"/);
  assert.match(index, /id="misconception-grid"/);
  assert.match(index, /id="cosmic-timeline-list"/);
  assert.match(index, /<script src="js\/cosmos.js" defer><\/script>/);
  assert.match(read('js/cosmos.js'), /MISCONCEPTIONS/);
  assert.match(read('app.js'), /LIZZ_COSMOS/);
});

test('星空游戏专区包含每日一题与五款游戏', () => {
  assert.match(index, /id="games-grid"/);
  assert.match(index, /<script src="js\/games.js" defer><\/script>/);
  const games = read('js/games.js');
  ['daily-option', 'const-option', 'bridge-step', 'evo-step', 'culture-option', 'plan-answer'].forEach(action => assert.match(games, new RegExp(action)));
  assert.match(games, /lizzstar-games/);
  assert.match(games, /不是能力认证/);
  assert.match(read('js/schema.js'), /games: 200/);
});

test('实时星图模式具备暂停、隐藏页保护与手动编辑退出', () => {
  const button = index.match(/<button[^>]*id="sky-live"[^>]*>/);
  assert.ok(button, '缺少 #sky-live 控件');
  assert.match(button[0], /aria-pressed="false"/);
  assert.match(button[0], /aria-describedby="sky-live-help"/);
  assert.match(index, /id="sky-live-help"/);
  const sky = read('js/sky-map.js');
  assert.match(sky, /setInterval\(tickLive, 60000\)/);
  assert.match(sky, /document\.hidden/);
  assert.match(sky, /if \(live\) stopLive\(\)/);
  assert.match(sky, /visibilitychange/);
  assert.ok(dictionary['开启后每分钟按设备当前时间刷新星图；页面隐藏时暂停，手动修改时间会关闭。只更新星图，天历与行星窗口仍需手动重算。']);
});

console.log(`UI 回归验收通过：${passed} 项。`);
