/* 发布前静态验收： node tests/validate.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');
const context = { window: {}, console };
vm.createContext(context);
const dataFiles = [
  'constellations-1', 'constellations-2', 'constellations-3', 'constellations-4',
  'constellation-diagrams', 'constellation-diagrams-extra', 'constellation-diagrams-remaining',
  'stars-1', 'stars-2', 'stars-3', 'lessons', 'lessons-advanced', 'glossary',
  'library-1', 'library-2', 'foundation', 'topics', 'learning-map', 'mnemonics',
  'photography', 'photography-extra', 'photography-pro', 'astronomy-expansion'
];
const errors = [];
for (const name of dataFiles) {
  const file = path.join(root, 'data', `${name}.js`);
  if (!fs.existsSync(file)) { errors.push(`缺少 data/${name}.js`); continue; }
  try { vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file }); } catch (error) { errors.push(`data/${name}.js：${error.message}`); }
}
const D = context.window.LIZZSTAR_CONTENT || {};
const unique = (items, label) => {
  if (!Array.isArray(items)) { errors.push(`${label} 不是数组`); return; }
  const ids = items.map(item => item.id);
  if (new Set(ids).size !== ids.length) errors.push(`${label} 存在重复 ID`);
  ids.forEach(id => { if (!id) errors.push(`${label} 存在空 ID`); });
};
const count = (items, minimum, label) => { if (!Array.isArray(items) || items.length < minimum) errors.push(`${label} 数量 ${items?.length ?? '缺失'}，应至少为 ${minimum}`); };
const bilingual = (items, fields, label) => (items || []).forEach(item => fields.forEach(field => {
  if (item[field] === undefined || item[field] === '') errors.push(`${label}/${item.id} 缺少 ${field}`);
  if (item[`${field}En`] === undefined || item[`${field}En`] === '') errors.push(`${label}/${item.id} 缺少 ${field}En`);
}));
const noPlaceholders = (items, fields, label) => (items || []).forEach(item => fields.forEach(field => {
  const value = `${item[field] || ''}`;
  if (/TODO|待补充|待完善|Lorem ipsum|placeholder|示例正文|模板文本/i.test(value)) errors.push(`${label}/${item.id} 疑似占位：${field}`);
}));
count(D.constellations, 88, '星座'); count(D.stars, 68, '恒星'); count(D.lessons, 52, '课程'); count(D.glossary, 120, '术语'); count(D.photographyGuides, 13, '摄影指南'); count(D.articles, 12, '文章');
count(D.quotes, 17, '名言'); count(D.starWishes, 12, '星愿');
count((D.constellations || []).filter(item => item.stars?.length), 88, '认星示意图');
count(D.topics, 13, '跨学科专题'); count(D.skyEvents2026, 4, '2026天象');
(D.postprocessingRoutes || []).forEach(route => {
  if (!Array.isArray(route.steps) || route.steps.length < 6) errors.push(`后期路线/${route.id} 步骤少于 6`);
  const guidance = D.postprocessingGuidance?.[route.id];
  if (!guidance) { errors.push(`后期路线/${route.id} 缺少跳过说明`); return; }
  if (!Array.isArray(guidance.skip) || guidance.skip.length !== route.steps.length) errors.push(`后期路线/${route.id} 跳过说明数量不匹配`);
  if (!Array.isArray(guidance.skipEn) || guidance.skipEn.length !== route.steps.length) errors.push(`后期路线/${route.id} 英文跳过说明数量不匹配`);
  if (!guidance.tools || !guidance.toolsEn) errors.push(`后期路线/${route.id} 缺少工具链说明`);
});
count(D.spectralTypes, 7, '光谱型'); count(D.doubleStars, 8, '双星'); count(D.variableStars, 5, '变星');
count(D.deepSkyObjects, 15, '深空速查'); count(D.planets, 11, '行星与矮行星'); count(D.postprocessingRoutes, 6, '后期路线'); count(D.fieldCourses, 3, '实测课程');
count(D.lunarFeatures, 8, '月面目标'); count(D.galileanMoons, 4, '伽利略卫星');
['constellations', 'stars', 'lessons', 'glossary', 'photographyGuides', 'articles', 'quotes', 'starWishes', 'cultures', 'topics', 'spectralTypes', 'doubleStars', 'variableStars', 'deepSkyObjects', 'planets', 'postprocessingRoutes', 'fieldCourses', 'lunarFeatures', 'galileanMoons', 'skyEvents2026'].forEach(key => unique(D[key] || [], key));
bilingual(D.constellations, ['name', 'feature', 'finding', 'science', 'story'], '星座');
bilingual(D.stars, ['name', 'feature', 'culture', 'physics', 'evolution', 'misconception', 'nameOrigin'], '恒星');
bilingual(D.lessons, ['title', 'summary', 'task'], '课程');
bilingual(D.glossary, ['simple', 'analogy', 'definition', 'misconception'], '术语');
bilingual(D.articles, ['title', 'factNote', 'cultureNote'], '文章');
bilingual(D.photographyGuides, ['title', 'subtitle', 'bestTime', 'location'], '摄影');
bilingual(D.quotes, ['text', 'note'], '名言');
bilingual(D.starWishes, ['text', 'source'], '星愿');
bilingual(D.mnemonics, ['topic', 'title', 'phrase', 'explain'], '助记卡');
bilingual(D.topics, ['title', 'kicker', 'summary', 'limitations'], '跨学科专题');
bilingual(D.skyEvents2026, ['title', 'dateLabel', 'window', 'detail', 'moon', 'tip', 'source'], '2026天象');
bilingual(D.spectralTypes, ['name', 'temperature', 'colorName', 'memory'], '光谱型');
bilingual(D.doubleStars, ['name', 'separation', 'telescope', 'finding', 'limitation', 'photography'], '双星');
bilingual(D.variableStars, ['name', 'period', 'magnitudeRange', 'equipment', 'method', 'limitation', 'photography'], '变星');
bilingual(D.deepSkyObjects, ['name', 'type', 'apparentSize', 'nakedEye', 'equipment', 'season', 'finding'], '深空速查');
bilingual(D.planets, ['name', 'observation', 'telescope', 'photography', 'failure', 'memory'], '行星');
bilingual(D.lunarFeatures, ['name', 'kind', 'bestPhase', 'equipment', 'finding', 'photography', 'limitation'], '月面目标');
bilingual(D.galileanMoons, ['name', 'diameterKm', 'observation', 'limitation'], '伽利略卫星');
(D.doubleStars || []).forEach(item => { if (typeof item.binocular !== 'boolean') errors.push(`双星/${item.id} 缺少双筒适用性`); });
(D.doubleStars || []).concat(D.variableStars || []).forEach(item => {
  if (!(Number.isFinite(item.ra) && item.ra >= 0 && item.ra < 24)) errors.push(`双变星/${item.id} 赤经无效`);
  if (!(Number.isFinite(item.dec) && item.dec >= -90 && item.dec <= 90)) errors.push(`双变星/${item.id} 赤纬无效`);
  if (!Number.isFinite(item.magnitude)) errors.push(`双变星/${item.id} 星等不是数值`);
});
(D.lunarFeatures || []).forEach(item => {
  if (!(Number.isFinite(item.latitude) && item.latitude >= -90 && item.latitude <= 90)) errors.push(`月面目标/${item.id} 纬度无效`);
  if (!(Number.isFinite(item.longitude) && item.longitude >= -180 && item.longitude <= 180)) errors.push(`月面目标/${item.id} 经度无效`);
});
(D.galileanMoons || []).forEach(item => {
  if (!(Number.isFinite(item.periodDays) && item.periodDays > 0)) errors.push(`伽利略卫星/${item.id} 周期无效`);
  if (!/^#[0-9a-f]{6}$/i.test(item.color || '')) errors.push(`伽利略卫星/${item.id} 颜色无效`);
});
const expansionConstellationIds = new Set((D.constellations || []).map(item => item.id));
(D.deepSkyObjects || []).forEach(item => { if (!expansionConstellationIds.has(item.constellationId)) errors.push(`深空/${item.id} 星座无效`); });
(D.doubleStars || []).concat(D.variableStars || []).forEach(item => { if (!expansionConstellationIds.has(item.constellationId)) errors.push(`双变星/${item.id} 星座无效`); });
(D.postprocessingRoutes || []).forEach(route => {
  ['steps', 'parameters', 'errors'].forEach(field => {
    if (!Array.isArray(route[field]) || route[field].length < 3 || !Array.isArray(route[`${field}En`]) || route[field].length !== route[`${field}En`].length) errors.push(`后期路线/${route.id}/${field} 双语条目不足`);
  });
  bilingual([route], ['name', 'toolLabel'], '后期路线');
  if (!route.target || !route.tool) errors.push(`后期路线/${route.id} 缺少工具链接`);
});
(D.fieldCourses || []).forEach(course => {
  bilingual([course], ['name', 'duration', 'equipment', 'validation', 'discussion'], '实测课程');
  if (!Array.isArray(course.steps) || course.steps.length < 5 || !Array.isArray(course.stepsEn) || course.steps.length !== course.stepsEn.length) errors.push(`实测课程/${course.id} 步骤双语不足`);
  if (!Array.isArray(course.fields) || course.fields.length < 4) errors.push(`实测课程/${course.id} 记录字段不足`);
  course.fields.forEach(field => bilingual([field], ['label', 'description'], `实测课程/${course.id} 字段`));
});
(D.topics || []).forEach(topic => {
  if (!Array.isArray(topic.sections) || topic.sections.length < 4 || topic.sections.some(section => !section.heading || !section.headingEn || !section.body || !section.bodyEn)) errors.push(`专题/${topic.id} 章节双语不完整`);
  if (!Array.isArray(topic.takeaways) || !Array.isArray(topic.takeawaysEn) || topic.takeaways.length !== topic.takeawaysEn.length) errors.push(`专题/${topic.id} 要点双语不完整`);
  if (!(topic.sources || []).length) errors.push(`专题/${topic.id} 缺少来源`);
});
noPlaceholders(D.constellations, ['feature', 'science', 'story'], '星座');
noPlaceholders(D.stars, ['feature', 'physics', 'culture'], '恒星');
noPlaceholders(D.articles, ['factNote'], '文章');
const constellationIds = new Set((D.constellations || []).map(item => item.id));
const starIds = new Set((D.stars || []).map(item => item.id));
(D.constellations || []).filter(item => item.stars?.length).forEach(diagram => {
  const pointIds = new Set(diagram.stars.map(star => star.id));
  if (pointIds.size !== diagram.stars.length) errors.push(`示意图/${diagram.id} 存在重复星点 ID`);
  diagram.stars.forEach(star => {
    if (!(Number.isFinite(star.x) && star.x >= 0 && star.x <= 100)) errors.push(`示意图/${diagram.id}/${star.id} x 坐标无效`);
    if (!(Number.isFinite(star.y) && star.y >= 0 && star.y <= 57)) errors.push(`示意图/${diagram.id}/${star.id} y 坐标无效`);
    if (star.starId && !starIds.has(star.starId)) errors.push(`示意图/${diagram.id}/${star.id} 恒星档案无效：${star.starId}`);
  });
  if (!Array.isArray(diagram.lines) || !diagram.lines.length) errors.push(`示意图/${diagram.id} 缺少连线`);
  (diagram.lines || []).forEach(pair => {
    if (!Array.isArray(pair) || pair.length !== 2) errors.push(`示意图/${diagram.id} 连线格式无效`);
    else pair.forEach(id => { if (!pointIds.has(id)) errors.push(`示意图/${diagram.id} 连线引用无效：${id}`); });
  });
});
(D.stars || []).forEach(star => {
  if (!constellationIds.has(star.constellationId)) errors.push(`恒星/${star.id} constellationId 无效：${star.constellationId}`);
  if (!(Number.isFinite(star.ra) && star.ra >= 0 && star.ra < 24)) errors.push(`恒星/${star.id} 赤经无效`);
  if (!(Number.isFinite(star.dec) && star.dec >= -90 && star.dec <= 90)) errors.push(`恒星/${star.id} 赤纬无效`);
  if (!(Number.isFinite(star.magnitude))) errors.push(`恒星/${star.id} 星等不是数值`);
});
const lessonIds = new Set((D.lessons || []).map(item => item.id));
const termIds = new Set((D.glossary || []).map(item => item.id));
const validLabs = new Set(['spectrum', 'evolution', 'distance', 'gravity', 'hr', 'kepler', 'magnitude', 'telescope']);
(D.stars || []).forEach(star => {
  (star.termIds || []).forEach(id => { if (!termIds.has(id)) errors.push(`恒星/${star.id} 术语链接无效：${id}`); });
  (star.lessonIds || []).forEach(id => { if (!lessonIds.has(id)) errors.push(`恒星/${star.id} 课程链接无效：${id}`); });
});
(D.glossary || []).forEach(term => (term.related || []).forEach(id => { if (!termIds.has(id)) errors.push(`术语/${term.id} related 无效：${id}`); }));
(D.lessons || []).forEach(lesson => {
  (lesson.prerequisites || []).forEach(id => { if (!lessonIds.has(id)) errors.push(`课程/${lesson.id} 先修无效：${id}`); });
  (lesson.termIds || []).forEach(id => { if (!termIds.has(id)) errors.push(`课程/${lesson.id} 术语无效：${id}`); });
  (lesson.labIds || []).forEach(id => { if (!validLabs.has(id)) errors.push(`课程/${lesson.id} 实验无效：${id}`); });
  ['intuitive', 'standard', 'advanced'].forEach(depth => {
    if (!Array.isArray(lesson.sections?.[depth]) || !lesson.sections[depth].length) errors.push(`课程/${lesson.id} 缺少 ${depth}`);
    if (!Array.isArray(lesson.sectionsEn?.[depth]) || !lesson.sectionsEn[depth].length) errors.push(`课程/${lesson.id} 缺少英文 ${depth}`);
  });
  if (!Array.isArray(lesson.quiz) || lesson.quiz.length < 2 || !Array.isArray(lesson.quizEn) || lesson.quizEn.length !== lesson.quiz.length) errors.push(`课程/${lesson.id} 测验不足或英译不全`);
});
const learningMap = D.learningMap;
if (!learningMap || !Array.isArray(learningMap.lessonAbilities) || !Array.isArray(learningMap.labAbilities) || !Array.isArray(learningMap.passportSkills)) errors.push('能力映射结构不完整');
else {
  const lessonMaps = learningMap.lessonAbilities;
  const labMaps = learningMap.labAbilities;
  const skills = learningMap.passportSkills;
  count(lessonMaps, D.lessons.length, '课程能力映射');
  count(labMaps, validLabs.size, '实验能力映射');
  count(skills, 9, '护照技能');
  const mappedLessonIds = lessonMaps.map(item => item.lessonId);
  if (new Set(mappedLessonIds).size !== mappedLessonIds.length) errors.push('课程能力映射存在重复 lessonId');
  if (lessonMaps.length !== lessonIds.size || mappedLessonIds.some(id => !lessonIds.has(id))) errors.push('课程能力映射未与课程一一对应');
  const dimensions = ['recognize', 'locate', 'explain', 'transfer'];
  lessonMaps.forEach(map => {
    dimensions.forEach(key => {
      if (!Number.isInteger(map[key]) || map[key] < 0 || map[key] > 4) errors.push(`课程能力/${map.lessonId}/${key} 等级无效`);
      if (!map.evidence?.[key] || !map.evidence?.[`${key}En`]) errors.push(`课程能力/${map.lessonId}/${key} 缺少双语证据`);
    });
  });
  const skillIds = new Set(skills.map(item => item.id));
  if (skillIds.size !== skills.length) errors.push('护照技能存在重复 ID');
  const labIds = labMaps.map(item => item.labId);
  if (new Set(labIds).size !== labIds.length || labIds.some(id => !validLabs.has(id))) errors.push('实验能力映射 ID 无效或重复');
  labMaps.forEach(map => {
    const expected = D.lessons.filter(lesson => (lesson.labIds || []).includes(map.labId)).map(lesson => lesson.id).sort();
    const actual = [...(map.lessonIds || [])].sort();
    if (JSON.stringify(actual) !== JSON.stringify(expected)) errors.push(`实验/${map.labId} 与课程 labIds 不是双向一致`);
    if (!Array.isArray(map.abilityIds) || !map.abilityIds.length || map.abilityIds.some(id => !skillIds.has(id))) errors.push(`实验/${map.labId} 护照技能引用无效`);
  });
  skills.forEach(skill => {
    bilingual([skill], ['name', 'description'], '护照技能');
    const levels = skill.levels || [];
    if (levels.length !== 4 || JSON.stringify(levels.map(item => item.level)) !== '[1,2,3,4]') errors.push(`护照/${skill.id} 必须具有 1–4 级`);
    levels.forEach(level => {
      if (!level.name || !level.nameEn || !level.description || !level.descriptionEn) errors.push(`护照/${skill.id}/${level.level} 行为描述双语不完整`);
    });
  });
}
function visitLesson(id, stack = []) {
  if (stack.includes(id)) { errors.push(`课程先修循环：${[...stack, id].join(' → ')}`); return; }
  const lesson = (D.lessons || []).find(item => item.id === id);
  (lesson?.prerequisites || []).forEach(next => visitLesson(next, [...stack, id]));
}
(D.lessons || []).forEach(lesson => visitLesson(lesson.id));
(D.photographyGuides || []).forEach(guide => {
  if ((guide.recommendedSites || []).length < 3) errors.push(`摄影/${guide.id} 点位不足`);
  if ((guide.equipment || []).length < 5) errors.push(`摄影/${guide.id} 器材不足`);
  if ((guide.settings || []).length < 4) errors.push(`摄影/${guide.id} 参数不足`);
  if ((guide.steps || []).length < 6) errors.push(`摄影/${guide.id} 步骤不足`);
  if ((guide.methods || []).length < 3) errors.push(`摄影/${guide.id} 拍法比较不足`);
  if (!Array.isArray(guide.post) || !Array.isArray(guide.postEn)) errors.push(`摄影/${guide.id} 后期不是双语数组`);
});
['solar-eclipse', 'solar-surface'].forEach(id => {
  const guide = (D.photographyGuides || []).find(item => item.id === id);
  if (!guide) { errors.push(`缺少太阳摄影指南：${id}`); return; }
  const text = JSON.stringify(guide);
  if (!(/滤光|filter/i.test(text) && /ND/.test(text) && /前端|front/i.test(text))) errors.push(`摄影/${id} 缺少前端滤光或 ND 替代警示`);
  if (!(/认证|certif/i.test(text) && /ISO 12312-2/i.test(text))) errors.push(`摄影/${id} 缺少认证太阳滤光标准`);
  if (!/不可裸眼|绝不能|never|must not|do not/i.test(text)) errors.push(`摄影/${id} 缺少裸眼与光学观察禁令`);
});
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const htmlIds = [...index.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
if (new Set(htmlIds).size !== htmlIds.length) errors.push('index.html 存在重复元素 ID');
const celestialIds = ['celestial', 'spectral-type-grid', 'double-star-grid', 'variable-star-grid', 'planet-window-select', 'planet-window-result', 'phase-planet-select', 'phase-offset', 'phase-offset-value', 'phase-visual', 'phase-metrics', 'phase-summary', 'planet-card-grid', 'jupiter-moon-diagram', 'jupiter-moon-list', 'lunar-feature-diagram', 'lunar-libration', 'lunar-feature-grid'];
celestialIds.forEach(id => { if (!htmlIds.includes(id)) errors.push(`天体导览缺少元素 #${id}`); });
if (!index.includes('<script src="js/celestial-guide.js" defer></script>')) errors.push('天体导览脚本未接入 index.html');
if (!index.includes('<script src="js/games.js" defer></script>')) errors.push('星空游戏脚本未接入 index.html');
if (!index.includes('<script src="js/cosmos.js" defer></script>')) errors.push('尺度模块脚本未接入 index.html');
if (!index.includes('<script src="js/ancient-observatory.js" defer></script>')) errors.push('钦天监模块脚本未接入 index.html');
if (!index.includes('<script src="js/postprocess-demo.js" defer></script>')) errors.push('后期示意脚本未接入 index.html');
if (!index.includes('<script src="js/orion-atlas.js" defer></script>')) errors.push('猎户座对照脚本未接入 index.html');
if (!index.includes('id="orion-atlas"')) errors.push('猎户座对照容器缺失');
if (!index.includes('id="postprocess-canvas"')) errors.push('后期示意画布缺失');
if (!index.includes('id="ancient-observatory"')) errors.push('钦天监容器缺失');
if (!index.includes('id="games-grid"')) errors.push('星空游戏容器缺失');
if (!index.includes('二十八种探索入口') || index.includes('二十四种探索入口')) errors.push('主题入口数量文案未更新为 28');
const celestialSource = fs.readFileSync(path.join(root, 'js/celestial-guide.js'), 'utf8');
for (const match of celestialSource.matchAll(/getElementById\('([^']+)'\)/g)) {
  if (!htmlIds.includes(match[1])) errors.push(`天体导览引用不存在的元素 #${match[1]}`);
}
const swSource = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
if (!swSource.includes("'./js/celestial-guide.js'")) errors.push('Service Worker 未预缓存天体导览模块');
if (!swSource.includes('lizzstar-v1.10.0') || /lizzstar-v1\.[0-9]\./.test(swSource)) errors.push('Service Worker 缓存版本未提升至 1.10.0');
const motionIds = ['meteor-layer', 'wish-meteor', 'wish-motion-note', 'binary-motion-toggle', 'binary-motion-note', 'kepler-motion-toggle', 'kepler-motion-note'];
motionIds.forEach(id => { if (!htmlIds.includes(id)) errors.push(`动效控制缺少元素 #${id}`); });
const coreSource = fs.readFileSync(path.join(root, 'js/core.js'), 'utf8');
const styleSource = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
if (!coreSource.includes('prefersReducedMotion') || !coreSource.includes('onMotionChange')) errors.push('共享核心缺少减少动态效果 API');
if (!appSource.includes("kind === 'gravity' ? 'binaryMotion' : 'keplerMotion'")) errors.push('轨道播放状态未正确映射');
if (!styleSource.includes('@media (prefers-reduced-motion: no-preference)') || !styleSource.includes('@media (prefers-reduced-motion: reduce)')) errors.push('连线生长或持续动画缺少减少动态效果规则');
const dynamicIds = new Set(['lesson-quiz-result']);
for (const match of appSource.matchAll(/\$\('#([A-Za-z][\w-]*)'\)/g)) {
  if (!htmlIds.includes(match[1]) && !dynamicIds.has(match[1])) errors.push(`app.js 引用了不存在的元素 #${match[1]}`);
}
vm.runInContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8'), context, { filename: path.join(root, 'data.js') });
const mergedData = context.window.LIZZSTAR_DATA || {};
const mergedDeepSky = mergedData.deepSky || [];
if (mergedDeepSky.length < 15) errors.push('合并后深空目录少于 15 个目标');
const coordinateDeepSky = mergedDeepSky.filter(item => Number.isFinite(item.ra) && Number.isFinite(item.dec));
if (coordinateDeepSky.length < 15) errors.push('合并后深空目录少于 15 个带坐标目标');
const pleiades = mergedDeepSky.find(item => item.id === 'M45');
if (!pleiades || pleiades.dec !== 24.117 || !pleiades.summary || !pleiades.equipment) errors.push('M45 坐标或叙事/器材字段合并不完整');
if (!['M13', 'M57', 'NGC869-884'].every(id => mergedDeepSky.some(item => item.id === id))) errors.push('深空目录缺少 M13、M57 或双星团');
const skySource = fs.readFileSync(path.join(root, 'js/sky-map.js'), 'utf8');
if (!skySource.includes('id="sky-comparison-title"')) errors.push('双纬度对照缺少可访问标题 ID');
if (!appSource.includes("document.addEventListener('lizz:open-reference'")) errors.push('星图深空/行星目标缺少档案入口');
const meta = context.window.LIZZSTAR_DATA?.meta || {};
if (meta.name !== 'LIZZSTAR') errors.push('数据品牌不是 LIZZSTAR');
if (meta.subtitle !== '每一颗星，都有来处，也都以不同的形式熠熠生辉') errors.push('指定浪漫副标题被改动');
if (!(meta.version >= 3)) errors.push('数据版本未更新');
const publicSources = ['index.html', 'app.js', 'styles.css', 'data.js', 'js/core.js', 'js/astro.js', 'js/schema.js', 'js/store.js', 'js/canvas-utils.js', 'js/ephemeris.js', 'js/celestial-guide.js', 'js/photo-planner.js', 'js/photo-workflow.js', 'js/almanac.js', 'js/sky-tools.js', 'js/sky-map.js', 'js/recognition-lab.js', 'js/field-tools.js', 'js/field-courses.js', 'js/observing-kit.js', 'js/labs.js', 'js/games.js', 'js/cosmos.js', 'js/ancient-observatory.js', 'js/postprocess-demo.js', 'js/orion-atlas.js', ...dataFiles.map(name => `data/${name}.js`)];
publicSources.forEach(file => {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  if (/trae-api-cn|text_to_image/i.test(source)) errors.push(`${file} 仍含远程生成图`);
  if (/星海文明馆/.test(source)) errors.push(`${file} 仍含旧品牌`);
});
for (const match of index.matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+)"/g)) {
  const resource = match[1];
  if (/^(https?:|data:|#)/.test(resource)) continue;
  if (!fs.existsSync(path.join(root, resource))) errors.push(`HTML 资源不存在：${resource}`);
}
const astroFile = path.join(root, 'js/astro.js');
const astroContext = { window: {} }; vm.createContext(astroContext);
vm.runInContext(fs.readFileSync(astroFile, 'utf8'), astroContext);
const A = astroContext.window.LIZZ_ASTRO;
const near = (value, expected, tolerance, label) => { if (Math.abs(value - expected) > tolerance) errors.push(`公式/${label}：${value} ≠ ${expected}`); };
near(A.parallaxDistance(100), 10, 1e-9, '视差'); near(A.wienPeak(5800), 2898000 / 5800, 1e-9, '维恩'); near(A.dopplerWavelength(656.3, 0), 656.3, 1e-9, '多普勒');
near(A.keplerPeriod(1, 1), 1, 1e-9, '开普勒'); near(A.absoluteMagnitude(5, 10), 5, 1e-9, '绝对星等'); near(A.distanceFromModulus(5, 5), 10, 1e-9, '距离模数');
near(A.lightGrasp(70), 100, 1e-9, '集光'); near(A.dawesResolution(138), 1, 1e-9, '分辨率');
near(A.npfShutter(24, 2.8, 4.3), (35 * 2.8 + 30 * 4.3) / 24, 1e-9, '简化NPF');
near(A.npfShutterDeclination(24, 2.8, 4.3, 0), (16.856 * 2.8 + 0.0997 * 24 + 13.713 * 4.3) / 24, 1e-9, '赤纬NPF');
near(A.npfShutterDeclination(24, 2.8, 4.3, 60), (16.856 * 2.8 + 0.0997 * 24 + 13.713 * 4.3) / (24 * 0.5), 1e-9, '赤纬NPF/60度');
if (A.npfShutterDeclination(24, 2.8, 4.3, 90) !== null) errors.push('公式/赤纬90度应返回不可用');
const pole = A.equatorialToHorizontal(2.53, 89.26, 90, 0, new Date('2026-01-01T00:00:00Z'));
near(pole.altitude, 89.26, .2, '北极星高度');
const TOOLS = require('../js/sky-tools.js');
near(TOOLS.parallaxDistance(100).parsecs, .01, 1e-9, '角秒视差');
near(TOOLS.parallaxDistanceMas(100).parsecs, 10, 1e-9, '毫角秒视差');
near(TOOLS.magnitudeRatio(1, 6).ratio, 100, 1e-9, '星等流量比');
near(TOOLS.pointerExtension({ x: 0, y: 0 }, { x: 1, y: 0 }, 5, 'polaris').point.x, 6, 1e-9, '指极尺延长');
if (TOOLS.navigationDecision({ hemisphere: 'north', hasBigDipper: true }).direction !== 'north') errors.push('导航决策/北失败');
if (TOOLS.navigationDecision({ hemisphere: 'south', hasSouthernCross: true }).direction !== 'south') errors.push('导航决策/南失败');
const PHOTO = require('../js/photo-planner.js');
near(PHOTO.fieldOfView(36, 24, 50).horizontal, 39.6, .05, '摄影视场');
const photoPlan = PHOTO.recommend({ sensor: 'aps-c', focal: 50, aperture: 2.8, target: 'milky-way', bortle: 4, moon: 0 });
if (!photoPlan.starting || !photoPlan.why?.length || !photoPlan.failureConditions?.length) errors.push('摄影决策缺少起点、原因或失效条件');
if (errors.length) { console.error(`\n验收失败，共 ${errors.length} 项：\n${[...new Set(errors)].map((error, index) => `${index + 1}. ${error}`).join('\n')}`); process.exit(1); }
console.log(`验收通过：${D.constellations.length}星座 / ${D.stars.length}恒星 / ${D.lessons.length}课程 / ${D.glossary.length}术语 / ${D.photographyGuides.length}摄影指南 / ${D.articles.length}文章 / ${D.quotes.length}名言。`);
