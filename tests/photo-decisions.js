/* 摄影决策验收： node tests/photo-decisions.js */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');

global.window = global;
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'data/astronomy-expansion.js'), 'utf8'), { filename: 'data/astronomy-expansion.js' });
const PHOTO = require('../js/photo-planner.js');
let passed = 0;

function test(name, run) {
  run();
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
}

function near(actual, expected, tolerance = 1e-9) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} ≠ ${expected}`);
}

function noNaN(value) {
  if (typeof value === 'number') assert.ok(Number.isFinite(value), `结果含非有限数：${value}`);
  else if (Array.isArray(value)) value.forEach(noNaN);
  else if (value && typeof value === 'object') Object.values(value).forEach(noNaN);
}

function bilingualPlan(value) {
  assert.ok(Array.isArray(value.why) && value.why.length);
  assert.ok(Array.isArray(value.whyEn) && value.whyEn.length);
  assert.ok(Array.isArray(value.failureConditions) && value.failureConditions.length);
  assert.ok(Array.isArray(value.failureConditionsEn) && value.failureConditionsEn.length);
  assert.equal(value.approximate, true);
  noNaN(value);
}

function skyOptions(extra = {}) {
  return { sensor: 'aps-c', focal: 50, aperture: 2.8, tracking: false, target: 'single-sky', bortle: 4, moon: 0, ...extra };
}

test('CommonJS 与浏览器全局 API 一致', () => {
  assert.equal(global.LIZZSTAR_PHOTO, PHOTO);
  ['fieldOfView', 'exposureTriangle', 'recommend', 'starTrailPlan', 'starTrailArcPlan', 'panoramaPlan', 'deepSkyPlan', 'stackingPlan', 'frameSelectionPlan', 'lightPollutionFilter', 'captureStrategy', 'twilightPhotoPlan'].forEach(name => {
    assert.equal(typeof PHOTO[name], 'function', name);
  });
});

test('NPF 是主推荐，500 法则在缺少像元时回退', () => {
  const fallback = PHOTO.recommend(skyOptions());
  near(fallback.calculations.rule500Seconds, 10);
  assert.equal(fallback.calculations.npfSeconds, null);
  assert.equal(fallback.calculations.selectionSource, '500-rule');
  near(fallback.starting.shutterSeconds, 10);

  const npf = PHOTO.recommend(skyOptions({ pixelPitchUm: 3.8 }));
  near(npf.calculations.npfSeconds, (35 * 2.8 + 30 * 3.8) / 50);
  assert.equal(npf.calculations.selectionSource, 'npf');
  near(npf.starting.shutterSeconds, npf.calculations.npfSeconds);
  assert.match(npf.calculations.substitutions.npf, /3\.8/);
});

test('目标星轨弧度反算时长、张数与首末帧真实弧度', () => {
  const plan = PHOTO.starTrailArcPlan({ targetArcDegrees: 30, subExposureSeconds: 20, gapSeconds: 2 });
  near(plan.starting.totalDurationMinutes, 120);
  assert.equal(plan.starting.frameCount, Math.ceil(7200 / 22));
  near(plan.calculations.firstToLastArcDegrees, (plan.starting.frameCount - 1) * 22 / 240);
  assert.ok(Math.abs(plan.calculations.arcDifferenceDegrees) <= 22 / 240);
  assert.match(plan.calculations.formulaEn, /Duration/);
  bilingualPlan(plan);

  const recommended = PHOTO.recommend(skyOptions({ target: 'star-trails', targetArcDegrees: 30 }));
  near(recommended.starting.totalDurationMinutes, 120);
});

test('全景支持旋转、多排与独立垂直重叠', () => {
  const simple = PHOTO.panoramaPlan({ overlapPercent: 30, horizontalFovDegrees: 39.6, targetSpanDegrees: 180 });
  near(simple.starting.horizontalStepDegrees, 27.72);
  assert.equal(simple.starting.framesPerRow, 7);
  assert.equal(simple.starting.verticalSpanDegrees, null);

  const rotated = PHOTO.panoramaPlan({
    overlapPercent: 30,
    verticalOverlapPercent: 40,
    horizontalFovDegrees: 60,
    verticalFovDegrees: 40,
    targetSpanDegrees: 180,
    rows: 3,
    rotationDegrees: 30
  });
  near(rotated.starting.rotatedHorizontalFovDegrees, 60 * Math.cos(Math.PI / 6) + 40 * Math.sin(Math.PI / 6));
  near(rotated.starting.rotatedVerticalFovDegrees, 40 * Math.cos(Math.PI / 6) + 60 * Math.sin(Math.PI / 6));
  near(rotated.starting.verticalStepDegrees, rotated.starting.rotatedVerticalFovDegrees * 0.6);
  assert.equal(rotated.starting.totalFrames, rotated.starting.framesPerRow * 3);
  assert.ok(rotated.starting.verticalSpanDegrees > rotated.starting.rotatedVerticalFovDegrees);
  bilingualPlan(rotated);
});

test('旋转拼接缺少任一视场尺寸时拒绝给出保守张数', () => {
  const plan = PHOTO.panoramaPlan({ overlapPercent: 30, horizontalFovDegrees: 60, targetSpanDegrees: 180, rotationDegrees: 30 });
  assert.equal(plan.starting.rotatedHorizontalFovDegrees, null);
  assert.equal(plan.starting.rotatedVerticalFovDegrees, null);
  assert.equal(plan.starting.framesPerRow, null);
  assert.equal(plan.starting.totalFrames, null);
  assert.ok(plan.failureConditionsEn.some(text => /needs both horizontal and vertical FOV/.test(text)));
});

test('深空积分向上取整并统一使用 SNR 上限字段', () => {
  const plan = PHOTO.deepSkyPlan(3600, 120);
  assert.equal(plan.starting.frameCount, 30);
  near(plan.starting.actualIntegrationSeconds, 3600);
  near(plan.calculations.shotNoiseSnrGainUpperBound, Math.sqrt(30));
  assert.equal(plan.calculations.shotNoiseSnrGainApprox, undefined);
  assert.match(plan.formulaEn, /shot noise dominates/);
  bilingualPlan(plan);
});

test('堆栈按有效帧数计算积分与 √N 上限', () => {
  const plan = PHOTO.stackingPlan({ frameCount: 100, subExposureSeconds: 20, rejectedFrames: 10 });
  assert.equal(plan.starting.effectiveFrames, 90);
  near(plan.starting.actualIntegrationSeconds, 1800);
  near(plan.calculations.shotNoiseSnrGainUpperBound, Math.sqrt(90));
  near(plan.calculations.integrationGainStops, Math.log2(90));
  bilingualPlan(plan);
});

test('堆栈拒绝零有效帧与非整数剔除数', () => {
  assert.throws(() => PHOTO.stackingPlan({ frameCount: 20, rejectedFrames: 20 }), /至少保留一帧/);
  assert.throws(() => PHOTO.stackingPlan({ frameCount: 20, rejectedFrames: 1.5 }), /整数/);
  assert.throws(() => PHOTO.stackingPlan({ frameCount: 20.5 }), /整数/);
});

test('幸运成像按最佳帧比例选帧并计算有效帧数', () => {
  const plan = PHOTO.frameSelectionPlan({ totalFrames: 1000, bestPercent: 15, rejectedFrames: 20 });
  assert.equal(plan.starting.selectedFrames, 150);
  assert.equal(plan.starting.effectiveFrames, 130);
  near(plan.calculations.shotNoiseSnrGainUpperBound, Math.sqrt(130));
  bilingualPlan(plan);
});

test('幸运成像拒绝全部入选帧被剔除', () => {
  assert.throws(() => PHOTO.frameSelectionPlan({ totalFrames: 1000, bestPercent: 15, rejectedFrames: 150 }), /至少需要保留一帧/);
  assert.throws(() => PHOTO.frameSelectionPlan({ totalFrames: 1000, bestPercent: 15, rejectedFrames: 2.5 }), /整数/);
});

test('光害滤镜按目标、暗夜与月光给出条件性建议', () => {
  assert.equal(PHOTO.lightPollutionFilter({ target: 'moon', bortle: 8, moonPercent: 70, filterType: 'uhc' }).recommendation, 'avoid');
  assert.equal(PHOTO.lightPollutionFilter({ target: 'deep-sky', bortle: 2, filterType: 'uhc' }).recommendation, 'not-needed');
  const filter = PHOTO.lightPollutionFilter({ target: 'deep-sky', bortle: 7, moonPercent: 70, filterType: 'uhc' });
  assert.equal(filter.recommendation, 'use');
  assert.ok(filter.reasons.en.some(text => /Moonlight is not removed/.test(text)));
  assert.ok(filter.limitations.en.length >= 2);
  assert.equal(filter.approximate, true);
});

test('拍摄策略区分视频选帧、连续序列、单张试拍与堆栈', () => {
  assert.equal(PHOTO.captureStrategy({ target: 'moon', tracking: true }).recommendation, 'video-stack');
  assert.equal(PHOTO.captureStrategy({ target: 'star-trails', tracking: false }).recommendation, 'sequence');
  assert.equal(PHOTO.captureStrategy({ target: 'single-sky', tracking: false, subExposureSeconds: 20, totalIntegrationSeconds: 20 }).recommendation, 'single');
  const stack = PHOTO.captureStrategy({ target: 'deep-sky', tracking: true, cloudRisk: 'high', seeing: 'poor' });
  assert.equal(stack.recommendation, 'stack');
  assert.ok(stack.limitations.en.length >= 2);
  assert.equal(stack.approximate, true);
});

test('黄金与蓝调参数卡包含公式、云况边界和太阳安全', () => {
  const golden = PHOTO.twilightPhotoPlan({ period: 'golden-hour' });
  assert.equal(golden.starting.aperture, 8);
  near(golden.starting.shutterSeconds, 1 / 125);
  assert.equal(golden.starting.iso, 100);
  assert.match(golden.calculations.formulaEn, /EV100/);
  bilingualPlan(golden);

  const blue = PHOTO.twilightPhotoPlan({ period: 'blue-hour', shutterSeconds: 12, cloudCover: 70 });
  assert.ok(blue.failureConditionsEn.some(text => /10 s/.test(text)));
  assert.ok(blue.failureConditionsEn.some(text => /high cloud cover/.test(text)));
  assert.ok(blue.failureConditions.some(text => /太阳滤光/.test(text)));
});

test('日转夜包含黄金阶段并可从指定阶段起步', () => {
  const plan = PHOTO.recommend(skyOptions({ target: 'day-to-night', startPhase: 'golden-hour' }));
  assert.deepEqual(plan.phases.map(item => item.phase), ['day', 'golden-hour', 'blue-hour', 'night']);
  assert.equal(plan.starting.phase, 'golden-hour');
  near(plan.starting.shutterSeconds, 1 / 60);
  assert.ok(plan.calculations.rampStops.every(Number.isFinite));
  assert.match(plan.calculations.formulaEn, /EV100/);
});

test('六条后期路线均含双语步骤、参数、错误与可用计算器', () => {
  const routes = global.LIZZSTAR_CONTENT.postprocessingRoutes;
  assert.equal(routes.length, 6);
  assert.deepEqual(routes.map(route => route.tool), ['stack-snr', 'star-trails', 'panorama', 'integration', 'frame-selection', 'twilight-photo']);
  routes.forEach(route => {
    assert.ok(route.id && route.name && route.nameEn && route.target);
    assert.ok(route.steps.length >= 5 && route.stepsEn.length === route.steps.length);
    assert.ok(route.parameters.length >= 3 && route.parametersEn.length === route.parameters.length);
    assert.ok(route.errors.length >= 3 && route.errorsEn.length === route.errors.length);
    assert.ok(route.toolLabel && route.toolLabelEn);
  });
});

test('页面接线包含七个计算器、天历联动与模拟标注', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const workflow = fs.readFileSync(path.join(ROOT, 'js/photo-workflow.js'), 'utf8');
  const app = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
  ['photo-workflow-pixel', 'photo-almanac-cards', 'photo-decision-tools', 'photo-strategy-tools', 'photo-stack-comparison', 'postprocessing-routes'].forEach(id => {
    assert.ok(html.includes(`id="${id}"`), id);
  });
  ['stack-snr', 'star-trails', 'panorama', 'integration', 'frame-selection', 'twilight-photo', 'filter'].forEach(id => {
    assert.ok(workflow.includes(`'${id}':`) || workflow.includes(`${id}:`), id);
  });
  assert.ok(workflow.includes("document.addEventListener('lizz:almanac', renderAlmanacCards)"));
  assert.ok(workflow.includes("document.addEventListener('lizz:almanac-stale', renderAlmanacCards)"));
  assert.ok(workflow.includes("period === 'golden-hour' ? 'goldenHour'"));
  assert.ok(workflow.includes("period === 'blue-hour' ? 'blueHour'"));
  assert.ok(workflow.includes('示意模拟，非真实处理结果'));
  assert.ok(workflow.includes('Schematic simulation, not an actual processing result'));
  assert.ok(app.includes('DATA.postprocessingRoutes'));
  assert.ok(app.includes('data-open-photo-tool'));
});

console.log(`photo-decisions 验收通过：${passed} 项。`);
