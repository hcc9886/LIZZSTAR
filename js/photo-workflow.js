/* 摄影条件、决策与起始参数在本机组合；天气条件只来自手工输入。 */
window.LIZZ_PHOTO_WORKFLOW = (() => {
  'use strict';
  const { $, escapeHTML, choose, readStore, writeStore, toast } = LIZZ;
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
      focal: number('photo-workflow-focal'),
      aperture: number('photo-workflow-aperture'),
      bortle: number('photo-bortle'),
      tracking: $('#photo-tracking').value === 'tracked',
      moon: number('photo-workflow-moon') / 100,
      moonPercent: number('photo-workflow-moon'),
      cloudCover: number('photo-workflow-cloud'),
      cloudLayer: $('#photo-workflow-layer').value,
      date: $('#photo-plan-date').value,
      site: $('#photo-plan-site').value.trim()
    };
  }

  function why(plan, input) {
    if (LIZZ.language === 'en') {
      const values = [
        `Start with ${plan.starting.format || 'RAW'} and inspect the histogram and stars at high magnification.`,
        input.tracking ? 'Tracking can lengthen exposure, but polar alignment and guiding still limit star shape.' : 'Without tracking, the shorter of the 500 rule and available NPF estimate sets the start.'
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
      <div class="calculation-meta"><p><strong>${choose('目标', 'Target')}</strong> ${escapeHTML(TARGETS[input.target][LIZZ.language === 'en' ? 1 : 0])}</p><p><strong>${choose('视场（估算）', 'Field of view (estimate)')}</strong> ${fov.horizontal.toFixed(1)}° × ${fov.vertical.toFixed(1)}°</p><p><strong>${choose('计划', 'Plan')}</strong> ${formatDate(input.date)}${input.site ? ` · ${escapeHTML(input.site)}` : ''}</p></div>
      <div class="decision-columns"><section><h4>${choose('为什么这样起步', 'Why this start')}</h4>${list(why(plan, input))}</section><section><h4>${choose('失效条件与风险', 'Failure conditions and risks')}</h4>${list(failures(plan, input))}</section></div>
      <p class="formula-line"><strong>${choose('公式', 'Formula')}</strong> ${escapeHTML(formula(plan, input))}</p>
      <div class="workflow-actions"><button class="button button-primary" type="button" data-save-photo-plan>${choose('保存这份摄影计划', 'Save this photo plan')}</button><span>${choose('仅保存本机，可随 UserV4 导出', 'Stored locally and included in UserV4 export')}</span></div>`;
  }

  function list(values) { return `<ul>${values.map(value => `<li>${escapeHTML(value)}</li>`).join('')}</ul>`; }

  function calculate() {
    const input = conditions();
    if (![input.focal, input.aperture].every(value => Number.isFinite(value) && value > 0) || !Number.isInteger(input.bortle) || input.bortle < 1 || input.bortle > 9 || input.moon < 0 || input.moon > 1 || input.cloudCover < 0 || input.cloudCover > 100) {
      toast(choose('请检查焦距、光圈、光害、月光与云量输入。', 'Check focal length, aperture, Bortle, moonlight and cloud cover.'));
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
      calculations: { starting: plan.starting, fieldOfView: plan.fieldOfView, approximate: true },
      createdAt: new Date().toISOString()
    };
    if (writeStore('photoPlans', [record, ...records].slice(0, 200))) {
      toast(choose('摄影计划已保存在本机。', 'Photo plan saved on this device.'));
      renderPlans();
    }
  }

  function renderPlans() {
    const plans = readStore('photoPlans', []);
    $('#photo-plan-list').innerHTML = plans.length ? plans.map(plan => {
      const input = plan.conditions || {};
      const target = TARGETS[input.target];
      const start = plan.calculations?.starting || {};
      return `<article class="saved-item"><button class="delete-item" type="button" data-delete-photo-plan="${escapeHTML(plan.id)}" aria-label="${choose('删除计划', 'Delete plan')}">×</button><small>${escapeHTML(formatDate(plan.createdAt))} · ${escapeHTML(input.site || choose('未指定地点', 'No site specified'))}</small><h4>${escapeHTML(target ? target[LIZZ.language === 'en' ? 1 : 0] : plan.guideId)}</h4><p>${escapeHTML(plan.decision)}</p><small>${start.aperture ? `f/${start.aperture} · ${formatShutter(start.shutterSeconds)} · ISO ${start.iso}` : choose('起始参数未保存', 'Starting settings unavailable')}</small><button class="text-button" type="button" data-load-photo-plan="${escapeHTML(plan.id)}">${choose('载入条件并重算', 'Load conditions and recalculate')}</button></article>`;
    }).join('') : `<div class="empty-state">${choose('还没有摄影计划。生成后可保存，并导出到其他设备。', 'No photo plans yet. Generate and save one, or export it to another device.')}</div>`;
  }

  function load(id) {
    const plan = readStore('photoPlans', []).find(item => String(item.id) === id);
    if (!plan?.conditions) return;
    const input = plan.conditions;
    const values = {
      'photo-target': input.target, 'photo-sensor': input.sensor, 'photo-workflow-focal': input.focal,
      'photo-workflow-aperture': input.aperture, 'photo-bortle': input.bortle,
      'photo-tracking': input.tracking ? 'tracked' : 'none', 'photo-workflow-moon': input.moonPercent ?? Math.round(input.moon * 100),
      'photo-workflow-cloud': input.cloudCover, 'photo-workflow-layer': input.cloudLayer,
      'photo-plan-date': input.date || '', 'photo-plan-site': input.site || ''
    };
    Object.entries(values).forEach(([key, value]) => { const node = $(`#${key}`); if (node) node.value = value; });
    calculate();
    $('#photo-workflow-result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  function remove(id) {
    const next = readStore('photoPlans', []).filter(item => String(item.id) !== id);
    if (writeStore('photoPlans', next)) { renderPlans(); toast(choose('摄影计划已删除。', 'Photo plan deleted.')); }
  }

  function init() {
    $('#photo-workflow-form').addEventListener('submit', event => { event.preventDefault(); calculate(); });
    $('#photo-workflow-result').addEventListener('click', event => { if (event.target.closest('[data-save-photo-plan]')) save(); });
    $('#photo-plan-list').addEventListener('click', event => {
      const loadButton = event.target.closest('[data-load-photo-plan]');
      const deleteButton = event.target.closest('[data-delete-photo-plan]');
      if (loadButton) load(loadButton.dataset.loadPhotoPlan);
      else if (deleteButton) remove(deleteButton.dataset.deletePhotoPlan);
    });
    renderPlans();
    render();
  }

  return { init, render: renderPlans, refresh: render };
})();
