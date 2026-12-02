/* 摄影条件、决策与起始参数在本机组合；天气条件只来自手工输入。 */
window.LIZZ_PHOTO_WORKFLOW = (() => {
  'use strict';
  const { $, escapeHTML, choose, formatNumber, readStore, writeStore, toast } = LIZZ;
  const PHOTO = window.LIZZSTAR_PHOTO;
  const TARGETS = {
    'single-sky': ['单张星空 / 银河', 'Single sky / Milky Way'],
    'star-trails': ['星轨', 'Star trails'],
    'milky-way-panorama': ['银河全景 / 拼接', 'Milky Way panorama'],
    'deep-sky': ['深空', 'Deep sky'],
    moon: ['月面', 'Moon'],
    'day-to-night': ['日转夜', 'Day-to-night'],
    aurora: ['极光 / 光象', 'Aurora / light phenomenon']
  };
  const GUIDE_IDS = {
    'single-sky': 'milky-way', 'star-trails': 'star-trails', 'milky-way-panorama': 'milky-way',
    'deep-sky': 'deep-sky', moon: 'moon', 'day-to-night': 'day-to-night', aurora: 'aurora'
  };
  let currentPlan = null;
  let twilightStartPhase = 'day';
  const defaultToolInputs = () => ({
    'stack-snr': { frameCount: '20', subExposureSeconds: '20', rejectedFrames: '0' },
    'star-trails': { targetArcDegrees: '30', subExposureSeconds: '20', gapSeconds: '2' },
    panorama: { sensor: 'full-frame', focal: '24', overlapPercent: '30', targetSpanDegrees: '180', rows: '1', rotationDegrees: '0', verticalOverlapPercent: '30' },
    integration: { totalIntegrationSeconds: '3600', subExposureSeconds: '120' },
    'frame-selection': { totalFrames: '1000', bestPercent: '15', rejectedFrames: '20' },
    'twilight-photo': { period: 'blue-hour', aperture: '5.6', shutterSeconds: '2', iso: '200', cloudCover: '20' },
    filter: { target: 'deep-sky', bortle: '6', moonPercent: '20', filterType: 'uhc' }
  });
  let toolInputs = defaultToolInputs();
  let toolResults = {};
  const defaultStrategyInputs = () => ({ target: 'deep-sky', tracking: 'tracked', cloudRisk: 'medium', seeing: 'average', subExposureSeconds: '120', totalIntegrationSeconds: '3600' });
  let strategyInputs = defaultStrategyInputs();
  let strategyResult = null;

  function number(id) { return Number($(`#${id}`).value); }
  function formatShutter(seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return '—';
    return seconds < 1 ? `1/${Math.round(1 / seconds)} s` : `${Number(seconds.toFixed(2))} s`;
  }
  function formatDate(value) {
    if (!value) return choose('未指定', 'Not specified');
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }
  function formatMoment(value) {
    if (!value) return choose('当地无此时段', 'Unavailable at this location');
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }
  function toDateTimeLocal(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    const pad = number => String(number).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
  function metric(label, value, note = '') {
    return `<article><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong>${note ? `<small>${escapeHTML(note)}</small>` : ''}</article>`;
  }
  function bilingual(value) {
    return LIZZ.language === 'en' ? value.en : value.zh;
  }
  function toolField(name, label, value, options = {}) {
    const attrs = `${options.min !== undefined ? `min="${options.min}"` : ''}${options.max !== undefined ? `max="${options.max}"` : ''}${options.step !== undefined ? `step="${options.step}"` : ''}${options.placeholder ? `placeholder="${escapeHTML(options.placeholder)}"` : ''}`;
    return `<label>${escapeHTML(label)}<input type="number" name="${name}" value="${escapeHTML(value)}" ${attrs} required></label>`;
  }
  function toolSelect(name, label, value, options) {
    return `<label>${escapeHTML(label)}<select name="${name}">${options.map(([optionValue, label]) => `<option value="${escapeHTML(optionValue)}" ${optionValue === value ? 'selected' : ''}>${escapeHTML(label)}</option>`).join('')}</select></label>`;
  }
  function decision(conditions) {
    const reasonsZh = [];
    const reasonsEn = [];
    let score = 100;
    const caution = (zh, en, penalty) => { reasonsZh.push(zh); reasonsEn.push(en); score -= penalty; };
    if (conditions.cloudCover >= 85) caution('云量接近全覆盖，通常没有可用于拍摄的窗口。', 'Near-total cloud cover usually leaves no useful imaging window.', 85);
    else if (conditions.cloudCover >= 55) caution('云量较高，星点、银河或目标可能被反复遮挡。', 'Frequent cloud gaps may interrupt stars, the Milky Way or your target.', 42);
    else if (conditions.cloudCover >= 25) caution('云量中等，需要预留试拍和等待窗口。', 'Moderate cloud leaves limited room for test frames and gaps.', 20);
    else if (conditions.cloudCover > 5) caution('少量云也可能移动入画面或造成拼接接缝。', 'Even scattered cloud can cross the frame or create panorama seams.', 7);
    if (['low', 'mixed'].includes(conditions.cloudLayer)) caution('低云或混合云层更容易完全遮挡目标。', 'Low or mixed cloud is more likely to hide the target completely.', 25);
    else if (conditions.cloudLayer === 'middle') caution('中云会削弱目标并改变背景亮度。', 'Middle cloud can obscure targets and change sky brightness.', 15);
    else if (conditions.cloudLayer === 'high') caution('薄高云可能抬高背景、降低反差；厚度未知。', 'Thin high cloud may raise the background and reduce contrast; thickness is unknown.', 9);
    else if (conditions.cloudLayer === 'unknown') caution('云层高度不清楚，不能判断遮挡是否会快速变化。', 'Unknown cloud height prevents assessment of how quickly obscuration may change.', 5);
    if (conditions.target === 'aurora') caution('极光是否出现无法由本工具预测；仍需核对该地区空间天气与云图。', 'This tool cannot forecast auroral occurrence; check regional space weather and cloud maps.', 15);
    if (!['moon', 'day-to-night', 'aurora'].includes(conditions.target) && conditions.moon >= 50) caution('月光比例较高，天空背景可能淹没暗弱结构。', 'Bright moonlight can overwhelm faint structures.', 20);
    else if (!['moon', 'day-to-night'].includes(conditions.target) && conditions.moon >= 20) caution('月光会降低银河或深空反差。', 'Moonlight reduces Milky Way or deep-sky contrast.', 8);
    if (!['moon', 'aurora', 'day-to-night'].includes(conditions.target) && conditions.bortle >= 6) caution('Bortle 6–9 的光害可能压倒暗弱目标。', 'Bortle 6–9 skyglow may overwhelm faint targets.', 22);
    if (conditions.target === 'moon' && conditions.moon < 5) caution('接近朔月时受光面很少，月面细节有限。', 'Near new Moon, little lunar surface is illuminated.', 25);
    if (conditions.target === 'day-to-night') caution('转场需要连续试拍与平滑曝光变化，云和暮光速度不在模型内。', 'A transition needs test frames and smooth exposure changes; cloud and twilight speed are not modelled.', 8);
    if (conditions.target === 'aurora' && !conditions.tracking) caution('无跟踪起始快门较短；是否升级跟踪要按极光结构与地景取舍。', 'Untracked exposure starts short; choose tracking only if structure and foreground justify it.', 6);
    const status = score < 35 ? 'unsuitable' : score < 70 || reasonsZh.length ? 'caution' : 'go';
    const labels = {
      go: [choose('条件概算较好', 'Conditions look workable'), 'Workable'],
      caution: [choose('谨慎试拍或调整目标', 'Test cautiously or adapt'), 'Adapt / test'],
      unsuitable: [choose('建议改期、换点或换目标', 'Change time, site or target'), 'Change plan']
    };
    return {
      status, score: Math.max(0, Math.round(score)), label: labels[status][LIZZ.language === 'en' ? 1 : 0],
      reasons: LIZZ.language === 'en' ? reasonsEn : reasonsZh,
      fallback: LIZZ.language === 'en' ? 'Manual conditions only; no weather forecast or cloud-height measurement.' : '仅依据手工条件概算；不含天气预报或云底高度测量。'
    };
  }

  function conditions() {
    return {
      target: $('#photo-target').value,
      sensor: $('#photo-sensor').value,
      pixelPitchUm: $('#photo-workflow-pixel').value.trim() === '' ? undefined : number('photo-workflow-pixel'),
      focal: number('photo-workflow-focal'),
      aperture: number('photo-workflow-aperture'),
      bortle: number('photo-bortle'),
      tracking: $('#photo-tracking').value === 'tracked',
      moon: number('photo-workflow-moon') / 100,
      moonPercent: number('photo-workflow-moon'),
      cloudCover: number('photo-workflow-cloud'),
      cloudLayer: $('#photo-workflow-layer').value,
      date: $('#photo-plan-date').value,
      site: $('#photo-plan-site').value.trim(),
      startPhase: twilightStartPhase
    };
  }

  function why(plan, input) {
    if (LIZZ.language === 'en') {
      const values = [
        `Start with ${plan.starting.format || 'RAW'} and inspect the histogram and stars at high magnification.`,
        input.tracking ? 'Tracking can lengthen exposure, but polar alignment and guiding still limit star shape.' : 'With pixel pitch available, NPF is the main recommendation and the 500 rule is a quick comparison; without it, only the 500 rule is used.'
      ];
      if (input.bortle >= 6) values.push('A darker site will usually help more than extreme ISO.');
      if (input.target === 'star-trails') values.push('Total trail length depends on elapsed time, not a single exposure.');
      if (input.target === 'milky-way-panorama') values.push('Keep exposure, focus, white balance and pan direction consistent.');
      if (input.target === 'deep-sky') values.push('Split total integration into equal frames so cloudy or trailed frames can be rejected.');
      if (input.target === 'moon') values.push('Use the lunar limb and crater detail, not the whole Moon alone, to judge clipping.');
      if (input.target === 'aurora') values.push('Short exposures preserve moving curtain structure; occurrence is not forecast here.');
      return values;
    }
    return plan.why;
  }

  function failures(plan, input) {
    if (LIZZ.language !== 'en') return plan.failureConditions;
    const values = ['A starting estimate is not an exposure guarantee; inspect test frames before the full sequence.'];
    if (input.tracking) values.push('Polar-alignment or guiding errors stretch stars; foreground may need a separate exposure.');
    else values.push('Untracked stars and targets drift; long focal lengths or large pixels require shorter exposures.');
    if (input.bortle >= 6) values.push('Strong skyglow can overwhelm faint detail even at low ISO.');
    if (input.moon >= .5) values.push('Moonlight raises the background; change the target area or wait for a darker window.');
    if (input.target === 'star-trails') values.push('Long gaps break trails; tripod movement and cloud create ghosts or holes.');
    if (input.target === 'milky-way-panorama') values.push('Parallax, rotation and changing exposure can create seams or duplicate stars.');
    if (input.target === 'deep-sky') values.push('Cloud, focus, guiding and calibration losses reduce effective integration.');
    if (input.target === 'moon') values.push('Looney 11 is only an empirical start; lunar phase, altitude, transparency and sensor response vary.');
    if (input.target === 'aurora') values.push('Aurora forecasts do not guarantee appearance; cloud, moonlight and safety conditions still control the session.');
    if (input.target === 'day-to-night') values.push('Automatic exposure or white-balance jumps cause flicker; a fixed ramp cannot replace test shots.');
    return values;
  }

  function formula(plan, input) {
    if (LIZZ.language === 'zh') return plan.calculations?.formula || '';
    if (input.target === 'day-to-night') return plan.calculations?.formulaEn || 'Adjacent EV100 differences give the stops needed for a smooth exposure ramp';
    if (['single-sky', 'milky-way-panorama'].includes(input.target)) return '500/f; NPF=(35N+30p)/f, with N=f-number, p=pixel pitch in μm and f=focal length in mm';
    if (input.target === 'star-trails') return 'Arc≈duration(min)×0.25°; frames=ceil(total seconds/(exposure+gap))';
    if (input.target === 'deep-sky') return 'Frames=ceil(total integration/sub-exposure); actual integration=frames×sub-exposure';
    if (input.target === 'moon') return 'Looney 11 conversion: t(s)=11/(ISO×N²)';
    if (input.target === 'aurora') return 'Short exposures preserve motion; start around 2–4 s and reassess from test frames';
    return 'EV100=log2(N²/t)−log2(ISO/100); compare adjacent stages for the transition ramp';
  }

  function targetCard(label, value) {
    return `<article><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></article>`;
  }

  function referenceMarkup(plan) {
    const reference = plan.calculations;
    if (!reference || !Number.isFinite(reference.rule500Seconds)) return '';
    const npf = Number.isFinite(reference.npfSeconds) ? formatShutter(reference.npfSeconds) : choose('未计算', 'Not calculated');
    const source = reference.selectionSource === 'npf' ? choose('NPF 主推荐', 'NPF primary')
      : reference.selectionSource === '500-rule' ? choose('500 法则回退', '500-rule fallback')
      : choose('跟踪起始值', 'Tracked start');
    return `<section class="reference-panel"><div><p class="mini-label">NPF → 500 RULE COMPARISON</p><h4>${choose('拖线起始快门：主推荐与快速对照', 'Trailing limit: primary recommendation and quick comparison')}</h4><p>${choose('NPF 使用实际焦距、光圈与像元；500 法则只作快速对照。两者都是经验模型，必须放大检查星点。', 'NPF uses actual focal length, aperture and pixel pitch; the 500 rule is only a quick comparison. Both are empirical models, so inspect stars at high magnification.')}</p></div><div class="calculation-grid">${metric(choose('NPF 起始值', 'NPF start'), npf, reference.inputs?.pixelPitchUm ? `${formatNumber(reference.inputs.pixelPitchUm, 2)} μm` : '')}${metric(choose('500 法则对照', '500-rule comparison'), formatShutter(reference.rule500Seconds))}${metric(choose('本次采用', 'Selected for this plan'), formatShutter(reference.selectedShutterSeconds), source)}</div><p class="formula-line"><strong>${choose('代入', 'Substitution')}</strong> ${escapeHTML(reference.substitutions?.npf || '')}<br>${escapeHTML(reference.substitutions?.rule500 || '')}</p></section>`;
  }

  function integrationMarkup(plan) {
    const integration = plan.integration;
    if (!integration) return '';
    const values = integration.calculations;
    return `<section class="reference-panel"><div><p class="mini-label">STACKING · SHOT-NOISE UPPER BOUND</p><h4>${choose('堆栈信噪比上限，不是承诺', 'Stacking SNR upper bound, not a promise')}</h4><p>${choose('只有在散粒噪声主导、各帧等质且已对齐时，SNR 才近似按 √N 增长；读出噪声、暗电流、云与校准误差都会降低收益。', 'SNR grows roughly as √N only when shot noise dominates, frames are equal quality and alignment is correct. Read noise, dark current, cloud and calibration errors reduce the gain.')}</p></div><div class="calculation-grid">${metric(choose('有效帧数', 'Effective frames'), String(integration.starting.effectiveFrames ?? integration.starting.frameCount))}${metric(choose('相对单帧积分', 'Integration vs one sub'), `${formatNumber(values.integrationGainStops, 2)} EV`)}${metric(choose('SNR 增益上限', 'SNR gain upper bound'), `√N ≈ ${formatNumber(values.shotNoiseSnrGainUpperBound, 2)}×`)}</div></section>`;
  }

  function planToolLink(target) {
    const tools = { 'single-sky': 'stack-snr', 'star-trails': 'star-trails', 'milky-way-panorama': 'panorama', 'deep-sky': 'integration', moon: 'frame-selection', 'day-to-night': 'twilight-photo' };
    const id = tools[target];
    return id ? `<button class="text-button" type="button" data-open-photo-tool="${id}">${choose('打开对应决策计算器', 'Open the matching decision calculator')} ↗</button>` : '';
  }

  function render() {
    const plan = currentPlan;
    const result = $('#photo-workflow-result');
    if (!plan) {
      result.innerHTML = `<div class="empty-state">${choose('填写条件后生成决策。这里不会自动读取位置，也不会把估算说成精确参数。', 'Enter conditions to generate a decision. Location is not read automatically and estimates are never presented as precise settings.')}</div>`;
      return;
    }
    const input = plan.conditions;
    const assessment = decision(input);
    const settings = [
      targetCard(choose('光圈', 'Aperture'), `f/${plan.starting.aperture}`),
      targetCard(choose('快门', 'Shutter'), formatShutter(plan.starting.shutterSeconds)),
      targetCard('ISO', String(plan.starting.iso)),
      targetCard(choose('格式', 'Format'), plan.starting.format || 'RAW')
    ];
    if (plan.starting.frameCount) settings.push(targetCard(choose('张数', 'Frames'), String(plan.starting.frameCount)));
    if (plan.starting.totalIntegrationSeconds) settings.push(targetCard(choose('总积分', 'Integration'), `${Math.round(plan.starting.totalIntegrationSeconds / 60)} min`));
    const fov = plan.fieldOfView;
    const statusClass = `decision-${assessment.status}`;
    result.innerHTML = `<div class="decision-strip ${statusClass}"><div><span>${choose('条件决策', 'Condition decision')}</span><strong>${escapeHTML(assessment.label)}</strong></div><p>${escapeHTML(assessment.fallback)}</p><b>${assessment.score} / 100</b></div>
      <div class="decision-reasons">${assessment.reasons.length ? `<ul>${assessment.reasons.map(reason => `<li>${escapeHTML(reason)}</li>`).join('')}</ul>` : `<p>${choose('没有触发额外降级规则；仍须现场试拍。', 'No additional downgrade rules were triggered; test shots are still required.')}</p>`}</div>
      <div class="calculation-grid">${settings.join('')}</div>
      ${referenceMarkup(plan)}
      ${integrationMarkup(plan)}
      <div class="calculation-meta"><p><strong>${choose('目标', 'Target')}</strong> ${escapeHTML(TARGETS[input.target][LIZZ.language === 'en' ? 1 : 0])}</p><p><strong>${choose('视场（估算）', 'Field of view (estimate)')}</strong> ${fov.horizontal.toFixed(1)}° × ${fov.vertical.toFixed(1)}°</p><p><strong>${choose('计划', 'Plan')}</strong> ${formatDate(input.date)}${input.site ? ` · ${escapeHTML(input.site)}` : ''}</p></div>
      <div class="decision-columns"><section><h4>${choose('为什么这样起步', 'Why this start')}</h4>${list(why(plan, input))}</section><section><h4>${choose('失效条件与风险', 'Failure conditions and risks')}</h4>${list(failures(plan, input))}</section></div>
      <p class="formula-line"><strong>${choose('公式', 'Formula')}</strong> ${escapeHTML(formula(plan, input))}</p>
      <div class="workflow-actions"><button class="button button-primary" type="button" data-save-photo-plan>${choose('保存这份摄影计划', 'Save this photo plan')}</button>${planToolLink(input.target)}<span>${choose('仅保存本机，可随 UserV4 导出', 'Stored locally and included in UserV4 export')}</span></div>`;
  }

  function list(values) { return `<ul>${values.map(value => `<li>${escapeHTML(value)}</li>`).join('')}</ul>`; }

  function localizedRows(value, key) {
    const englishKey = `${key}En`;
    return LIZZ.language === 'en' && Array.isArray(value?.[englishKey]) ? value[englishKey] : value?.[key] || [];
  }

  function localizedFormula(value, nested = false) {
    const target = nested ? value.calculations : value;
    return LIZZ.language === 'en' ? target?.formulaEn || target?.formula || '' : target?.formula || '';
  }

  function calculate(overrides = {}) {
    const input = { ...conditions(), ...overrides };
    twilightStartPhase = input.startPhase || 'day';
    if (![input.focal, input.aperture].every(value => Number.isFinite(value) && value > 0) || (input.pixelPitchUm !== undefined && !(input.pixelPitchUm > 0 && input.pixelPitchUm <= 20)) || !Number.isInteger(input.bortle) || input.bortle < 1 || input.bortle > 9 || input.moon < 0 || input.moon > 1 || input.cloudCover < 0 || input.cloudCover > 100) {
      toast(choose('请检查焦距、光圈、像元、光害、月光与云量输入。', 'Check focal length, aperture, pixel pitch, Bortle, moonlight and cloud cover.'));
      return false;
    }
    try {
      const plan = window.LIZZSTAR_PHOTO.recommend(input);
      currentPlan = { ...plan, conditions: input };
      $('#photo-workflow-status').textContent = choose('已在本机生成条件决策与起始参数；请先试拍。', 'Decision and starting settings calculated locally. Take test frames first.');
      render();
      return true;
    } catch (error) {
      currentPlan = null;
      $('#photo-workflow-status').textContent = choose(`未能计算：${error.message}`, `Calculation failed: ${error.message}`);
      render();
      return false;
    }
  }

  function save() {
    if (!currentPlan) return;
    const plan = currentPlan;
    const assessment = decision(plan.conditions);
    const records = readStore('photoPlans', []);
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `plan-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const record = {
      id, guideId: GUIDE_IDS[plan.conditions.target], conditions: plan.conditions,
      decision: `${assessment.label}: ${assessment.reasons.join('; ') || assessment.fallback}`,
      calculations: {
        starting: plan.starting, fieldOfView: plan.fieldOfView, approximate: true,
        reference: plan.calculations || {}, integration: plan.integration?.calculations || {},
        panorama: plan.panorama?.starting || {}, phases: plan.phases || []
      },
      createdAt: new Date().toISOString()
    };
    if (writeStore('photoPlans', [record, ...records].slice(0, 200))) {
      toast(choose('摄影计划已保存在本机。', 'Photo plan saved on this device.'));
      renderPlans();
    }
  }

  function planText(plan) {
    const input = plan.conditions || {};
    const start = plan.calculations?.starting || {};
    const target = TARGETS[input.target];
    const review = plan.review || {};
    const status = { planned: choose('待执行', 'Planned'), done: choose('已完成', 'Completed'), missed: choose('未完成', 'Missed') }[review.status || 'planned'] || review.status;
    return [
      'LIZZSTAR · ' + choose('摄影计划', 'Photo plan'),
      `${choose('计划 ID', 'Plan ID')}: ${plan.id}`,
      `${choose('目标', 'Target')}: ${target ? target[LIZZ.language === 'en' ? 1 : 0] : plan.guideId}`,
      `${choose('计划日期', 'Planned date')}: ${input.date || '—'}`,
      `${choose('地点', 'Site')}: ${input.site || '—'}`,
      `${choose('传感器 / 焦距 / 光圈', 'Sensor / focal / aperture')}: ${input.sensor || '—'} / ${input.focal ?? '—'} mm / f/${input.aperture ?? '—'}`,
      `${choose('起始参数', 'Starting settings')}: ${start.aperture ? `f/${start.aperture} · ${formatShutter(start.shutterSeconds)} · ISO ${start.iso}` : '—'}`,
      `${choose('决策', 'Decision')}: ${plan.decision || '—'}`,
      '',
      '— ' + choose('复盘', 'Review') + ' —',
      `${choose('状态', 'Status')}: ${status}`,
      `${choose('实际结果', 'Actual result')}: ${review.actualResult || '—'}`,
      `${choose('天气 / 视宁', 'Weather / seeing')}: ${review.weather || '—'}`,
      `${choose('复盘笔记', 'Review notes')}: ${review.notes || '—'}`,
      '',
      choose('本地生成；参数是试拍起点，不是成像保证或天气预报。', 'Generated locally; settings are starting points, not an imaging guarantee or weather forecast.')
    ].join('\n');
  }

  function renderPlans() {
    const plans = readStore('photoPlans', []);
    $('#photo-plan-list').innerHTML = plans.length ? plans.map(plan => {
      const input = plan.conditions || {};
      const target = TARGETS[input.target];
      const start = plan.calculations?.starting || {};
      const review = plan.review || {};
      const status = { planned: choose('待执行', 'Planned'), done: choose('已完成', 'Completed'), missed: choose('未完成', 'Missed') }[review.status || 'planned'];
      return `<article class="saved-item" data-photo-plan-record="${escapeHTML(plan.id)}" tabindex="-1"><button class="delete-item" type="button" data-delete-photo-plan="${escapeHTML(plan.id)}" aria-label="${choose('删除计划', 'Delete plan')}">×</button><small>${escapeHTML(formatDate(plan.createdAt))} · ${escapeHTML(input.site || choose('未指定地点', 'No site specified'))}</small><h4>${escapeHTML(target ? target[LIZZ.language === 'en' ? 1 : 0] : plan.guideId)}</h4><p>${escapeHTML(plan.decision)}</p><small>${start.aperture ? `f/${start.aperture} · ${formatShutter(start.shutterSeconds)} · ISO ${start.iso}` : choose('起始参数未保存', 'Starting settings unavailable')}</small><p class="plan-status">${choose('复盘状态', 'Review status')}：${escapeHTML(status)}</p><details class="plan-review"><summary>${review.updatedAt ? choose('查看或更新复盘', 'View or update review') : choose('填写复盘', 'Add a review')}</summary><form data-plan-review="${escapeHTML(plan.id)}"><label>${choose('状态', 'Status')}<select name="status"><option value="planned"${(review.status || 'planned') === 'planned' ? ' selected' : ''}>${choose('待执行', 'Planned')}</option><option value="done"${review.status === 'done' ? ' selected' : ''}>${choose('已完成', 'Completed')}</option><option value="missed"${review.status === 'missed' ? ' selected' : ''}>${choose('未完成', 'Missed')}</option></select></label><label>${choose('实际结果', 'Actual result')}<textarea name="actualResult" rows="2" maxlength="2000">${escapeHTML(review.actualResult || '')}</textarea></label><label>${choose('天气 / 视宁', 'Weather / seeing')}<input name="weather" type="text" maxlength="500" value="${escapeHTML(review.weather || '')}"></label><label>${choose('复盘笔记', 'Review notes')}<textarea name="notes" rows="2" maxlength="2000">${escapeHTML(review.notes || '')}</textarea></label><button class="button button-ghost" type="submit">${choose('保存复盘', 'Save review')}</button></form></details><div class="plan-actions"><button class="text-button" type="button" data-load-photo-plan="${escapeHTML(plan.id)}">${choose('载入条件并重算', 'Load conditions and recalculate')}</button><button class="text-button" type="button" data-export-photo-plan="${escapeHTML(plan.id)}">${choose('导出计划文本', 'Export plan text')}</button></div></article>`;
    }).join('') : `<div class="empty-state">${choose('还没有摄影计划。生成后可保存，并导出到其他设备。', 'No photo plans yet. Generate and save one, or export it to another device.')}</div>`;
  }

  function load(id) {
    const plan = readStore('photoPlans', []).find(item => String(item.id) === id);
    if (!plan?.conditions) return;
    const input = plan.conditions;
    const values = {
      'photo-target': input.target, 'photo-sensor': input.sensor, 'photo-workflow-pixel': input.pixelPitchUm ?? '', 'photo-workflow-focal': input.focal,
      'photo-workflow-aperture': input.aperture, 'photo-bortle': input.bortle,
      'photo-tracking': input.tracking ? 'tracked' : 'none', 'photo-workflow-moon': input.moonPercent ?? Math.round(input.moon * 100),
      'photo-workflow-cloud': input.cloudCover, 'photo-workflow-layer': input.cloudLayer,
      'photo-plan-date': input.date || '', 'photo-plan-site': input.site || ''
    };
    Object.entries(values).forEach(([key, value]) => { const node = $(`#${key}`); if (node) node.value = value; });
    calculate({ startPhase: input.startPhase || 'day' });
    $('#photo-workflow-result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  function exportPlan(id) {
    const plan = readStore('photoPlans', []).find(item => String(item.id) === id);
    if (!plan) return;
    const blob = new Blob([planText(plan)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `LIZZSTAR-plan-${id}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(choose('计划文本已导出。', 'Plan text exported.'));
  }

  function remove(id) {
    const next = readStore('photoPlans', []).filter(item => String(item.id) !== id);
    if (writeStore('photoPlans', next)) { renderPlans(); toast(choose('摄影计划已删除。', 'Photo plan deleted.')); }
  }

  function toolForm(id) {
    const values = toolInputs[id];
    if (id === 'stack-snr') return `${toolField('frameCount', choose('总帧数', 'Total frames'), values.frameCount, { min: 1, max: 1000000, step: 1 })}${toolField('subExposureSeconds', choose('单帧秒数', 'Sub-exposure seconds'), values.subExposureSeconds, { min: .1, step: .1 })}${toolField('rejectedFrames', choose('剔除帧数', 'Rejected frames'), values.rejectedFrames, { min: 0, step: 1 })}`;
    if (id === 'star-trails') return `${toolField('targetArcDegrees', choose('目标星轨弧度（°）', 'Target trail arc (°)'), values.targetArcDegrees, { min: .1, max: 360, step: .1 })}${toolField('subExposureSeconds', choose('单帧秒数', 'Sub-exposure seconds'), values.subExposureSeconds, { min: .1, step: .1 })}${toolField('gapSeconds', choose('帧间隔（s）', 'Gap between frames (s)'), values.gapSeconds, { min: 0, step: .1 })}`;
    if (id === 'panorama') return `${toolSelect('sensor', choose('传感器', 'Sensor'), values.sensor, [['full-frame', choose('全画幅', 'Full frame')], ['aps-c', 'APS-C'], ['m43', 'M4/3'], ['1-inch', choose('1 英寸', '1-inch')]])}${toolField('focal', choose('焦距（mm）', 'Focal length (mm)'), values.focal, { min: 1, max: 2000, step: .1 })}${toolField('overlapPercent', choose('水平重叠（%）', 'Horizontal overlap (%)'), values.overlapPercent, { min: 1, max: 99, step: 1 })}${toolField('verticalOverlapPercent', choose('垂直重叠（%）', 'Vertical overlap (%)'), values.verticalOverlapPercent, { min: 1, max: 99, step: 1 })}${toolField('targetSpanDegrees', choose('目标水平跨度（°）', 'Target horizontal span (°)'), values.targetSpanDegrees, { min: .1, max: 360, step: .1 })}${toolField('rows', choose('排数', 'Rows'), values.rows, { min: 1, max: 100, step: 1 })}${toolField('rotationDegrees', choose('绕光轴旋转（°）', 'Roll around optical axis (°)'), values.rotationDegrees, { min: -45, max: 45, step: 1 })}`;
    if (id === 'integration') return `${toolField('totalIntegrationSeconds', choose('目标总积分（s）', 'Target integration (s)'), values.totalIntegrationSeconds, { min: 1, step: 1 })}${toolField('subExposureSeconds', choose('单帧秒数', 'Sub-exposure seconds'), values.subExposureSeconds, { min: .1, step: .1 })}`;
    if (id === 'frame-selection') return `${toolField('totalFrames', choose('视频总帧数', 'Total video frames'), values.totalFrames, { min: 1, max: 10000000, step: 1 })}${toolField('bestPercent', choose('最佳帧比例（%）', 'Best-frame percentage (%)'), values.bestPercent, { min: .1, max: 100, step: .1 })}${toolField('rejectedFrames', choose('对齐后剔除帧数', 'Frames rejected after alignment'), values.rejectedFrames, { min: 0, step: 1 })}`;
    if (id === 'twilight-photo') return `${toolSelect('period', choose('时段', 'Period'), values.period, [['golden-hour', choose('黄金时刻', 'Golden hour')], ['blue-hour', choose('蓝调时刻', 'Blue hour')]])}${toolField('aperture', choose('光圈 f/', 'Aperture f/'), values.aperture, { min: 1.2, max: 64, step: .1 })}${toolField('shutterSeconds', choose('快门（s）', 'Shutter (s)'), values.shutterSeconds, { min: .001, step: .001 })}${toolField('iso', 'ISO', values.iso, { min: 1, max: 51200, step: 1 })}${toolField('cloudCover', choose('云量（手工，%）', 'Cloud cover (manual, %)'), values.cloudCover, { min: 0, max: 100, step: 1 })}`;
    return `${toolSelect('target', choose('目标类型', 'Target type'), values.target, [['deep-sky', choose('深空', 'Deep sky')], ['single-sky', choose('银河 / 星野', 'Milky Way / sky')], ['moon', choose('月面', 'Moon')], ['planet', choose('行星', 'Planet')], ['star-trails', choose('星轨', 'Star trails')], ['aurora', choose('极光 / 光象', 'Aurora / light phenomenon')]])}${toolField('bortle', 'Bortle', values.bortle, { min: 1, max: 9, step: 1 })}${toolField('moonPercent', choose('月光比例（%）', 'Moon illumination (%)'), values.moonPercent, { min: 0, max: 100, step: 1 })}${toolSelect('filterType', choose('滤镜类型', 'Filter type'), values.filterType, [['none', choose('未选择', 'Not selected')], ['broadband', choose('宽带光害滤镜', 'Broadband light-pollution filter')], ['cls', 'CLS'], ['uhc', 'UHC'], ['duo', 'Duo']])}`;
  }

  function renderTools() {
    const definitions = {
      'stack-snr': [choose('堆栈信噪比计算器', 'Stacking SNR calculator'), choose('用有效帧数估算散粒噪声主导时的 SNR 上限，并明确它不是成像承诺。', 'Estimate the shot-noise-limited SNR upper bound from effective frames, explicitly not an imaging promise.')],
      'star-trails': [choose('星轨总时长计算器', 'Star-trail duration calculator'), choose('从目标弧度反算拍摄时长，再按单帧与间隔计算张数。', 'Convert a target arc into duration, then calculate frames from exposure and gap.')],
      panorama: [choose('拼接张数与旋转计算器', 'Panorama frame and rotation calculator'), choose('同时计算水平步进、多排垂直跨度与绕光轴旋转后的保守包络。', 'Calculate horizontal step, multi-row vertical span and a conservative envelope after roll.')],
      integration: [choose('积分时间计算器', 'Integration-time calculator'), choose('把目标积分拆成单帧，显示实际积分、档数与 √N 上限。', 'Split target integration into subs and show actual integration, stops and the √N upper bound.')],
      'frame-selection': [choose('选帧比例与 SNR 示意', 'Frame selection and SNR illustration'), choose('按最佳帧比例和对齐剔除估算有效帧数；细节仍受视宁度与对焦限制。', 'Estimate effective frames from best-frame percentage and alignment rejection; detail still depends on seeing and focus.')],
      'twilight-photo': [choose('蓝调 / 黄金时刻参数卡', 'Blue / golden-hour parameter card'), choose('只给试拍起点；保护高光，连续检查云和亮度变化。', 'Starting points only; protect highlights and continuously check cloud and brightness changes.')],
      filter: [choose('光害滤镜决策器', 'Light-pollution filter decision aid'), choose('按目标、Bortle、月光与滤镜类型给出条件性建议，不识别现场光谱。', 'Give conditional advice from target, Bortle, moonlight and filter type without measuring the local spectrum.')]
    };
    $('#photo-decision-tools').innerHTML = Object.entries(definitions).map(([id, [title, description]]) => `<article class="photo-tool-card" id="photo-tool-${id}"><p class="mini-label">LOCAL DECISION TOOL</p><h4>${escapeHTML(title)}</h4><p>${escapeHTML(description)}</p><form data-photo-tool-form="${id}"><div class="workflow-controls photo-tool-controls">${toolForm(id)}<div class="workflow-actions"><button class="button button-ghost" type="submit">${choose('计算', 'Calculate')}</button></div></div></form><div class="photo-tool-result" id="photo-tool-result-${id}" aria-live="polite"></div></article>`).join('');
    Object.keys(definitions).forEach(renderToolResult);
  }

  function renderToolResult(id) {
    const container = $(`#photo-tool-result-${id}`);
    if (!container) return;
    const result = toolResults[id];
    if (!result) {
      container.innerHTML = `<div class="empty-state">${choose('填写参数后计算；结果只用于试拍与流程规划。', 'Enter parameters to calculate; results support test frames and workflow planning only.')}</div>`;
      return;
    }
    if (result.error) {
      container.innerHTML = `<div class="field-course-errors" role="alert">${escapeHTML(result.error)}</div>`;
      return;
    }
    const value = result.value;
    if (id === 'stack-snr') {
      container.innerHTML = `<div class="calculation-grid">${metric(choose('有效帧数', 'Effective frames'), String(value.starting.effectiveFrames))}${metric(choose('有效积分', 'Effective integration'), `${formatNumber(value.starting.actualIntegrationSeconds / 60, 1)} min`)}${metric(choose('SNR 增益上限', 'SNR gain upper bound'), `√N ≈ ${formatNumber(value.calculations.shotNoiseSnrGainUpperBound, 2)}×`)}</div><p class="formula-line">${escapeHTML(localizedFormula(value, true))}</p>${list(localizedRows(value, 'failureConditions'))}`;
    } else if (id === 'star-trails') {
      container.innerHTML = `<div class="calculation-grid">${metric(choose('总时长', 'Total duration'), `${formatNumber(value.starting.totalDurationMinutes, 1)} min`)}${metric(choose('张数', 'Frames'), String(value.starting.frameCount))}${metric(choose('首末帧实际弧度', 'First-to-last arc'), `${formatNumber(value.calculations.firstToLastArcDegrees, 2)}°`)}</div><p class="formula-line">${escapeHTML(localizedFormula(value, true))}</p>${list(localizedRows(value, 'failureConditions'))}`;
    } else if (id === 'panorama') {
      container.innerHTML = `<div class="calculation-grid">${metric(choose('总张数', 'Total frames'), String(value.starting.totalFrames))}${metric(choose('每排张数', 'Frames per row'), String(value.starting.framesPerRow))}${metric(choose('水平步进', 'Horizontal step'), `${formatNumber(value.starting.horizontalStepDegrees, 2)}°`)}${metric(choose('垂直步进', 'Vertical step'), `${formatNumber(value.starting.verticalStepDegrees, 2)}°`)}${metric(choose('垂直跨度', 'Vertical span'), `${formatNumber(value.starting.verticalSpanDegrees, 2)}°`)}${metric(choose('旋转角', 'Roll'), `${formatNumber(value.starting.rotationDegrees, 0)}°`)}</div><p class="formula-line">${escapeHTML(localizedFormula(value, true))}</p>${list(localizedRows(value, 'failureConditions'))}`;
    } else if (id === 'integration') {
      container.innerHTML = `<div class="calculation-grid">${metric(choose('张数', 'Frames'), String(value.starting.frameCount))}${metric(choose('实际积分', 'Actual integration'), `${formatNumber(value.starting.actualIntegrationSeconds / 60, 1)} min`)}${metric(choose('SNR 增益上限', 'SNR gain upper bound'), `√N ≈ ${formatNumber(value.calculations.shotNoiseSnrGainUpperBound, 2)}×`)}</div><p class="formula-line">${escapeHTML(localizedFormula(value))}</p>${list(localizedRows(value, 'failureConditions'))}`;
    } else if (id === 'frame-selection') {
      container.innerHTML = `<div class="calculation-grid">${metric(choose('入选帧', 'Selected frames'), String(value.starting.selectedFrames))}${metric(choose('有效帧', 'Effective frames'), String(value.starting.effectiveFrames))}${metric(choose('SNR 增益上限', 'SNR gain upper bound'), `√N ≈ ${formatNumber(value.calculations.shotNoiseSnrGainUpperBound, 2)}×`)}</div><p class="formula-line">${escapeHTML(localizedFormula(value, true))}</p>${list(localizedRows(value, 'failureConditions'))}`;
    } else if (id === 'twilight-photo') {
      container.innerHTML = `<div class="calculation-grid">${metric(choose('光圈', 'Aperture'), `f/${value.starting.aperture}`)}${metric(choose('快门', 'Shutter'), formatShutter(value.starting.shutterSeconds))}${metric('ISO', String(value.starting.iso))}${metric('EV100', formatNumber(value.calculations.exposure.ev, 2))}</div><p class="formula-line">${escapeHTML(localizedFormula(value, true))}</p>${list(value.guidance[LIZZ.language === 'en' ? 'en' : 'zh'])}${list(localizedRows(value, 'failureConditions'))}`;
    } else {
      container.innerHTML = `<div class="decision-strip decision-caution"><div><span>${choose('条件性建议', 'Conditional advice')}</span><strong>${escapeHTML(bilingual(value.label))}</strong></div><p>${escapeHTML(choose('必须先拍有 / 无滤镜对照；滤镜不会替代暗夜点位。', 'Capture filtered/unfiltered control frames first; a filter does not replace a dark site.'))}</p></div>${list(value.reasons[LIZZ.language === 'en' ? 'en' : 'zh'])}${list(value.limitations[LIZZ.language === 'en' ? 'en' : 'zh'])}`;
    }
  }

  function calculateTool(id) {
    const form = $(`[data-photo-tool-form="${id}"]`);
    if (!form) return;
    const raw = Object.fromEntries(new FormData(form).entries());
    toolInputs[id] = raw;
    const n = key => Number(raw[key]);
    try {
      let value;
      if (id === 'stack-snr') value = PHOTO.stackingPlan({ frameCount: n('frameCount'), subExposureSeconds: n('subExposureSeconds'), rejectedFrames: n('rejectedFrames') });
      else if (id === 'star-trails') value = PHOTO.starTrailArcPlan({ targetArcDegrees: n('targetArcDegrees'), subExposureSeconds: n('subExposureSeconds'), gapSeconds: n('gapSeconds') });
      else if (id === 'panorama') value = PHOTO.recommend({ sensor: raw.sensor, focal: n('focal'), aperture: 2.8, target: 'milky-way-panorama', tracking: false, bortle: 4, moon: 0, overlapPercent: n('overlapPercent'), verticalOverlapPercent: n('verticalOverlapPercent'), targetSpanDegrees: n('targetSpanDegrees'), rows: n('rows'), rotationDegrees: n('rotationDegrees') }).panorama;
      else if (id === 'integration') value = PHOTO.deepSkyPlan(n('totalIntegrationSeconds'), n('subExposureSeconds'));
      else if (id === 'frame-selection') value = PHOTO.frameSelectionPlan({ totalFrames: n('totalFrames'), bestPercent: n('bestPercent'), rejectedFrames: n('rejectedFrames') });
      else if (id === 'twilight-photo') value = PHOTO.twilightPhotoPlan({ period: raw.period, aperture: n('aperture'), shutterSeconds: n('shutterSeconds'), iso: n('iso'), cloudCover: n('cloudCover') });
      else value = PHOTO.lightPollutionFilter({ target: raw.target, bortle: n('bortle'), moonPercent: n('moonPercent'), filterType: raw.filterType });
      toolResults[id] = { value };
    } catch (error) {
      toolResults[id] = { error: choose(`计算失败：${error.message}`, `Calculation failed: ${error.message}`) };
    }
    renderToolResult(id);
  }

  function almanacWindow(label, windowResult, key) {
    if (!windowResult?.available || !windowResult.start?.localTime || !windowResult.end?.localTime) return '';
    return `<li><span>${escapeHTML(label)}<small>${escapeHTML(formatMoment(windowResult.start.localTime))} – ${escapeHTML(formatMoment(windowResult.end.localTime))}</small></span><button class="text-button" type="button" data-use-almanac-window="${key}">${choose('用到摄影计划', 'Use in photo plan')}</button></li>`;
  }

  function renderAlmanacCards() {
    const container = $('#photo-almanac-cards');
    if (!container) return;
    const result = window.LIZZ_ALMANAC?.getResult?.();
    if (!result) {
      container.innerHTML = `<div class="empty-state">${choose('先在“本地天历”计算一次，这里才会显示黄金与蓝调时段；不会自动定位或推断天气。', 'Calculate the local almanac once to show golden and blue-hour windows here. No automatic location or weather inference is used.')}</div>`;
      return;
    }
    const { input, sun } = result;
    const golden = [almanacWindow(choose('晚间', 'Evening'), sun.goldenHour?.evening, 'golden-hour:evening'), almanacWindow(choose('清晨', 'Morning'), sun.goldenHour?.morning, 'golden-hour:morning')].join('');
    const blue = [almanacWindow(choose('晚间', 'Evening'), sun.blueHour?.evening, 'blue-hour:evening'), almanacWindow(choose('清晨', 'Morning'), sun.blueHour?.morning, 'blue-hour:morning')].join('');
    container.innerHTML = `<section class="photo-almanac-card"><div><p class="mini-label">ALMANAC LINK · LOCAL GEOMETRY</p><h4>${choose('把天历时段送入摄影计划', 'Send almanac windows to a photo plan')}</h4><p>${escapeHTML(formatMoment(input.date))} · ${formatNumber(input.latitude, 4)}°, ${formatNumber(input.longitude, 4)}°</p></div><div class="photo-almanac-grid"><article><h5>${choose('黄金时刻', 'Golden hour')}</h5><ul>${golden || `<li>${choose('当地这一天没有可用时段。', 'No usable period at this location on this day.')}</li>`}</ul></article><article><h5>${choose('蓝调时刻', 'Blue hour')}</h5><ul>${blue || `<li>${choose('当地这一天没有可用时段。', 'No usable period at this location on this day.')}</li>`}</ul></article></div><p class="fine-print">${choose('本地近似计算，非精密星历/导航用途。套用只复制时刻、月光与手工云况，不把几何结果当作天气预报。', 'Local approximation, not a precision ephemeris or for navigation. Applying a window copies time, moonlight and manual cloud conditions only; geometry is not a weather forecast.')}</p></section>`;
  }

  function applyAlmanacWindow(key) {
    const result = window.LIZZ_ALMANAC?.getResult?.();
    if (!result) return;
    const [period, part] = key.split(':');
    const sunKey = period === 'golden-hour' ? 'goldenHour' : period === 'blue-hour' ? 'blueHour' : null;
    const windowResult = sunKey ? result.sun[sunKey]?.[part] : null;
    if (!windowResult?.available || !windowResult.start?.localTime) return;
    $('#photo-target').value = 'day-to-night';
    $('#photo-plan-date').value = toDateTimeLocal(windowResult.start.localTime);
    $('#photo-workflow-moon').value = String(Math.round(result.moon.phase.illuminatedPercent));
    $('#photo-workflow-cloud').value = String(result.input.cloudCover);
    $('#photo-workflow-layer').value = result.input.cloudLayer;
    $('#photo-workflow-status').textContent = choose('已套用天历时段与手工云况；请仍按现场试拍调整。', 'Almanac window and manual cloud conditions applied; still adjust from test frames.');
    calculate({ startPhase: period });
    $('#photo-workflow-result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  function renderStrategyTools() {
    const container = $('#photo-strategy-tools');
    if (!container) return;
    const targetOptions = [['deep-sky', choose('深空', 'Deep sky')], ['single-sky', choose('星野 / 银河', 'Sky / Milky Way')], ['moon', choose('月面 / 行星', 'Moon / planet')], ['star-trails', choose('星轨', 'Star trails')], ['day-to-night', choose('日转夜', 'Day-to-night')], ['aurora', choose('极光 / 光象', 'Aurora / light phenomenon')]];
    container.innerHTML = `<section class="photo-strategy-card"><div><p class="mini-label">FOCUS → CAPTURE → STACK</p><h4>${choose('对焦流程与长曝 / 堆栈决策', 'Focus workflow and long-exposure / stacking decision')}</h4><p>${choose('先获得可复核的清晰帧，再讨论总积分；对焦与坏帧比例通常比盲目加长曝光更重要。', 'Obtain verifiably sharp frames before discussing integration; focus and rejection rate usually matter more than blindly lengthening exposure.')}</p></div><div class="photo-strategy-grid"><section><h5>${choose('五步对焦流程', 'Five-step focus workflow')}</h5><ol><li>${choose('用亮星实时取景，关闭自动对焦与激进夜景提亮。', 'Use a bright star in live view; disable autofocus and aggressive night-scene brightening.')}</li><li>${choose('星野 / 深空用 Bahtinov 罩或电子放大，地景用 10× 放大检查近景。', 'For sky/deep-sky use a Bahtinov mask or electronic zoom; for landscapes inspect the near foreground at 10×.')}</li><li>${choose('把星点调到最小对称，检查四角彗差与视场边缘。', 'Minimise and centre the star, then check corners for coma and edge softness.')}</li><li>${choose('锁定焦点，拍一张测试帧并 100% 放大复核。', 'Lock focus, take a test frame and inspect it at 100%.')}</li><li>${choose('温度明显变化、重新构图或更换镜头后再次检查；记录对焦位置。', 'Recheck after temperature changes, reframing or lens changes; record the focus position.')}</li></ol></section><section><h5>${choose('连续堆栈还是一次长曝？', 'Continuous stacking or one long exposure?')}</h5><form data-photo-strategy-form><div class="workflow-controls photo-tool-controls">${toolSelect('target', choose('目标', 'Target'), strategyInputs.target, targetOptions)}${toolSelect('tracking', choose('跟踪', 'Tracking'), strategyInputs.tracking, [['tracked', choose('跟踪', 'Tracked')], ['none', choose('无跟踪', 'Untracked')]])}${toolSelect('cloudRisk', choose('云风险', 'Cloud risk'), strategyInputs.cloudRisk, [['low', choose('低', 'Low')], ['medium', choose('中', 'Medium')], ['high', choose('高', 'High')]])}${toolSelect('seeing', choose('视宁度', 'Seeing'), strategyInputs.seeing, [['good', choose('好', 'Good')], ['average', choose('一般', 'Average')], ['poor', choose('差', 'Poor')]])}${toolField('subExposureSeconds', choose('单帧秒数', 'Sub-exposure seconds'), strategyInputs.subExposureSeconds, { min: .1, step: .1 })}${toolField('totalIntegrationSeconds', choose('目标总积分（s）', 'Target integration (s)'), strategyInputs.totalIntegrationSeconds, { min: 1, step: 1 })}<div class="workflow-actions"><button class="button button-ghost" type="submit">${choose('给出流程建议', 'Recommend a workflow')}</button></div></div></form><div id="photo-strategy-result" aria-live="polite">${strategyResult ? strategyMarkup(strategyResult) : `<div class="empty-state">${choose('填写条件后比较流程；不保证信噪比或目标细节。', 'Enter conditions to compare workflows; no SNR or detail guarantee is made.')}</div>`}</div></section></div></section>`;
  }

  function strategyMarkup(result) {
    return `<div class="decision-strip decision-caution"><div><span>${choose('流程建议', 'Workflow recommendation')}</span><strong>${escapeHTML(bilingual(result.label))}</strong></div><p>${escapeHTML(choose('必须由测试帧、直方图与坏帧比例修正。', 'Revise this from test frames, histograms and rejection rates.'))}</p></div>${list(result.reasons[LIZZ.language === 'en' ? 'en' : 'zh'])}${list(result.limitations[LIZZ.language === 'en' ? 'en' : 'zh'])}`;
  }

  function calculateStrategy(event) {
    event.preventDefault();
    const form = event.target.closest('[data-photo-strategy-form]');
    if (!form) return;
    strategyInputs = Object.fromEntries(new FormData(form).entries());
    try {
      strategyResult = PHOTO.captureStrategy({ ...strategyInputs, tracking: strategyInputs.tracking === 'tracked', subExposureSeconds: Number(strategyInputs.subExposureSeconds), totalIntegrationSeconds: Number(strategyInputs.totalIntegrationSeconds) });
    } catch (error) {
      strategyResult = { label: { zh: '输入无效', en: 'Invalid input' }, reasons: { zh: [error.message], en: [error.message] }, limitations: { zh: [], en: [] } };
    }
    $('#photo-strategy-result').innerHTML = strategyMarkup(strategyResult);
  }

  function renderStackComparison() {
    const container = $('#photo-stack-comparison');
    if (!container) return;
    container.innerHTML = `<figure class="photo-simulation"><figcaption><strong>${choose('示意模拟，非真实处理结果', 'Schematic simulation, not an actual processing result')}</strong><span>${choose('只比较信号累积与坏帧控制，不代表任何相机、镜头或后期的真实输出。', 'This compares signal accumulation and bad-frame control only; it is not output from a real camera, lens or processing workflow.')}</span></figcaption><div class="photo-simulation-grid"><article><h5>${choose('单张长曝', 'One long exposure')}</h5><svg viewBox="0 0 320 150" role="img" aria-label="${escapeHTML(choose('长曝星轨与噪声示意', 'Schematic long-exposure trails and noise'))}"><rect width="320" height="150" fill="#080f1c"/><path d="M40 120 Q160 20 290 105" fill="none" stroke="#9fb9e8" stroke-width="2" opacity=".55"/><path d="M70 130 Q170 55 270 120" fill="none" stroke="#d8bc82" stroke-width="1.5" opacity=".45"/><g fill="#c8d8f5"><circle cx="40" cy="120" r="2"/><circle cx="290" cy="105" r="2"/><circle cx="70" cy="130" r="1.5"/><circle cx="270" cy="120" r="1.5"/></g><g fill="#76839b" opacity=".5"><circle cx="25" cy="30" r="1"/><circle cx="110" cy="45" r="1"/><circle cx="210" cy="25" r="1"/><circle cx="295" cy="55" r="1"/><circle cx="150" cy="100" r="1"/></g></svg><p>${choose('累计信号更多，也同时累积云、导星误差、热噪与偶发轨迹。', 'More signal accumulates, but so do cloud, guiding error, heat noise and occasional trails.')}</p></article><article><h5>${choose('多张短曝堆栈', 'Stacked short exposures')}</h5><svg viewBox="0 0 320 150" role="img" aria-label="${escapeHTML(choose('短曝堆栈星点与坏帧示意', 'Schematic stacked short-exposure stars and rejected frames'))}"><rect width="320" height="150" fill="#080f1c"/><g fill="#dce8ff"><circle cx="55" cy="105" r="2.2"/><circle cx="95" cy="55" r="1.8"/><circle cx="145" cy="90" r="2.4"/><circle cx="205" cy="45" r="1.7"/><circle cx="260" cy="100" r="2.3"/><circle cx="285" cy="35" r="1.4"/></g><g fill="#e7a4a4" opacity=".7"><path d="M105 20l30 20" stroke="#e7a4a4"/><path d="M135 20l-30 20" stroke="#e7a4a4"/><path d="M235 120l24 18" stroke="#e7a4a4"/><path d="M259 120l-24 18" stroke="#e7a4a4"/></g></svg><p>${choose('可剔除坏帧并重新对齐，但需要更多总时间、存储与校准流程。', 'Bad frames can be rejected and realigned, but the workflow needs more total time, storage and calibration.')}</p></article></div></figure>`;
  }

  function openTool(id) {
    const card = document.getElementById(`photo-tool-${id}`);
    if (!card) return;
    card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    const control = card.querySelector('input, select, button');
    control?.focus({ preventScroll: true });
  }

  function refreshAll() {
    renderTools();
    renderAlmanacCards();
    renderStrategyTools();
    renderStackComparison();
    renderPlans();
    render();
  }

  function init() {
    $('#photo-workflow-form').addEventListener('submit', event => { event.preventDefault(); calculate(); });
    $('#photo-target').addEventListener('change', () => { twilightStartPhase = 'day'; });
    $('#photo-workflow-result').addEventListener('click', event => { if (event.target.closest('[data-save-photo-plan]')) save(); });
    $('#photo-plan-list').addEventListener('click', event => {
      const loadButton = event.target.closest('[data-load-photo-plan]');
      const deleteButton = event.target.closest('[data-delete-photo-plan]');
      const exportButton = event.target.closest('[data-export-photo-plan]');
      if (loadButton) load(loadButton.dataset.loadPhotoPlan);
      else if (deleteButton) remove(deleteButton.dataset.deletePhotoPlan);
      else if (exportButton) exportPlan(exportButton.dataset.exportPhotoPlan);
    });
    $('#photo-plan-list').addEventListener('submit', event => {
      const form = event.target.closest('[data-plan-review]');
      if (!form) return;
      event.preventDefault();
      const id = form.dataset.planReview;
      const records = readStore('photoPlans', []);
      const plan = records.find(item => String(item.id) === String(id));
      if (!plan) return;
      const review = {
        status: form.elements.status.value,
        actualResult: form.elements.actualResult.value.trim(),
        weather: form.elements.weather.value.trim(),
        notes: form.elements.notes.value.trim(),
        updatedAt: new Date().toISOString()
      };
      const next = records.map(item => String(item.id) === String(id) ? { ...item, review } : item);
      if (writeStore('photoPlans', next)) {
        toast(choose('复盘已保存。', 'Review saved.'));
        renderPlans();
      }
    });
    $('#photo-decision-tools').addEventListener('submit', event => {
      const form = event.target.closest('[data-photo-tool-form]');
      if (!form) return;
      event.preventDefault();
      calculateTool(form.dataset.photoToolForm);
    });
    $('#photo-decision-tools').addEventListener('input', event => {
      const form = event.target.closest('[data-photo-tool-form]');
      if (form && event.target.name) toolInputs[form.dataset.photoToolForm][event.target.name] = event.target.value;
    });
    $('#photo-decision-tools').addEventListener('change', event => {
      const form = event.target.closest('[data-photo-tool-form]');
      if (form && event.target.name) toolInputs[form.dataset.photoToolForm][event.target.name] = event.target.value;
    });
    $('#photo-strategy-tools').addEventListener('submit', calculateStrategy);
    $('#photo-strategy-tools').addEventListener('input', event => {
      const form = event.target.closest('[data-photo-strategy-form]');
      if (form && event.target.name) strategyInputs[event.target.name] = event.target.value;
    });
    $('#photo-strategy-tools').addEventListener('change', event => {
      const form = event.target.closest('[data-photo-strategy-form]');
      if (form && event.target.name) strategyInputs[event.target.name] = event.target.value;
    });
    $('#photo-almanac-cards').addEventListener('click', event => {
      const button = event.target.closest('[data-use-almanac-window]');
      if (button) applyAlmanacWindow(button.dataset.useAlmanacWindow);
    });
    document.addEventListener('click', event => {
      const button = event.target.closest('[data-open-photo-tool]');
      if (button) openTool(button.dataset.openPhotoTool);
    });
    document.addEventListener('lizz:almanac', renderAlmanacCards);
    document.addEventListener('lizz:almanac-stale', renderAlmanacCards);
    refreshAll();
  }

  const api = { init, render: renderPlans, refresh: refreshAll, planText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  return api;
})();
