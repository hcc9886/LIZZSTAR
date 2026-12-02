/* 全站共享的双语、存储、格式与反馈工具。 */
window.LIZZ = (() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = (value = '') => String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const formatNumber = (value, digits = 2) => new Intl.NumberFormat(currentLanguage === 'en' ? 'en-US' : 'zh-CN', { maximumFractionDigits: digits }).format(value);
  const debounce = (fn, wait = 160) => { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), wait); }; };
  let currentLanguage = 'zh';
  let toastTimer;
  const motionQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  const motionListeners = new Set();
  const numberAnimations = new Map();

  function prefersReducedMotion() {
    return Boolean(motionQuery?.matches);
  }
  function scrollBehavior() {
    return prefersReducedMotion() ? 'auto' : 'smooth';
  }
  function onMotionChange(listener) {
    if (typeof listener !== 'function') return () => {};
    motionListeners.add(listener);
    return () => motionListeners.delete(listener);
  }
  function clearMeteors() {
    const layer = typeof document === 'undefined' ? null : document.getElementById('meteor-layer');
    layer?.querySelectorAll?.('.meteor-streak').forEach(node => node.remove());
  }
  function finishNumberAnimation(node, entry) {
    if (entry.frame && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(entry.frame);
    node.textContent = entry.format(entry.to);
    numberAnimations.delete(node);
  }
  function setNumber(node, value, format = String, duration = 360) {
    const target = Number(value);
    if (!node || !Number.isFinite(target)) return;
    const formatter = typeof format === 'function' ? format : String;
    const previous = numberAnimations.get(node);
    if (previous) finishNumberAnimation(node, previous);
    const from = Number(node.dataset?.motionValue ?? target);
    node.dataset.motionValue = String(target);
    if (prefersReducedMotion() || from === target || duration <= 0 || typeof requestAnimationFrame !== 'function') {
      node.textContent = formatter(target);
      return;
    }
    const started = typeof performance === 'undefined' ? Date.now() : performance.now();
    const entry = { frame: 0, to: target, format: formatter };
    const tick = now => {
      if (numberAnimations.get(node) !== entry) return;
      if (prefersReducedMotion()) { finishNumberAnimation(node, entry); return; }
      const progress = Math.min(1, Math.max(0, (now - started) / duration));
      const eased = 1 - (1 - progress) ** 3;
      node.textContent = formatter(from + (target - from) * eased);
      if (progress < 1) entry.frame = requestAnimationFrame(tick);
      else finishNumberAnimation(node, entry);
    };
    node.textContent = formatter(from);
    numberAnimations.set(node, entry);
    entry.frame = requestAnimationFrame(tick);
  }
  function meteor(options = {}) {
    if (prefersReducedMotion() || typeof document === 'undefined') return false;
    const layer = document.getElementById('meteor-layer');
    if (!layer) return false;
    while (layer.children.length >= 4) layer.firstElementChild?.remove();
    const streak = document.createElement('span');
    streak.className = 'meteor-streak';
    streak.style.setProperty('--meteor-x', `${Number.isFinite(options.x) ? options.x : 32 + Math.random() * 42}vw`);
    streak.style.setProperty('--meteor-y', `${Number.isFinite(options.y) ? options.y : 6 + Math.random() * 22}vh`);
    streak.addEventListener('animationend', () => streak.remove(), { once: true });
    layer.appendChild(streak);
    return true;
  }
  function handleMotionChange() {
    if (prefersReducedMotion()) {
      clearMeteors();
      [...numberAnimations].forEach(([node, entry]) => finishNumberAnimation(node, entry));
    }
    motionListeners.forEach(listener => listener(prefersReducedMotion()));
  }
  if (motionQuery?.addEventListener) motionQuery.addEventListener('change', handleMotionChange);
  else motionQuery?.addListener?.(handleMotionChange);

  function toast(message) {
    const node = $('#toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2800);
  }

  const storeFields = {
    'lizzstar-favorites': 'favorites', 'lizzstar-progress': 'progress', 'lizzstar-quiz-history': 'quizHistory',
    'lizzstar-observations': 'observations', 'lizzstar-stories': 'stories', 'lizzstar-photo-checklist': 'photoChecklist',
    'lizzstar-family-mode': 'familyMode', 'lizzstar-language': 'language', 'lizzstar-sky-settings': 'skySettings',
    'lizzstar-games': 'games'
  };
  const storeField = key => storeFields[key] || (window.LIZZ_SCHEMA.FIELDS.includes(key) ? key : null);

  function readStore(key, fallback) {
    const field = storeField(key);
    return field && window.LIZZSTORE ? window.LIZZSTORE.get(field, fallback) : fallback;
  }

  function writeStore(key, value, quiet = false) {
    const field = storeField(key);
    const saved = field && window.LIZZSTORE ? window.LIZZSTORE.set(field, value) : false;
    if (!saved || !window.LIZZSTORE?.available) {
      console.warn(`无法保存本地数据 ${key}`);
      if (!quiet) toast(currentLanguage === 'en' ? 'Local save failed. This change is not persistently stored; export a backup and check browser storage settings.' : '本地保存未成功，更改未写入持久存储；请导出备份并检查浏览器存储设置。');
    }
    return saved;
  }

  const ui = {
    'hero.subtitle': ['每一颗星，都有来处，也都以不同的形式熠熠生辉', 'Every star has an origin, and every star shines in its own way'],
    'hero.lead': ['从第一次认出北斗，到读懂光谱、引力与宇宙学；从一篇星空诗，到亲手拍下银河。LIZZSTAR 用系统课程、真实工具和浪漫故事，陪你走完自己的星光旅程。', 'From recognizing the Big Dipper to reading spectra, gravity and cosmology; from a poem about the sky to photographing the Milky Way—LIZZSTAR guides your journey with structured courses, real tools and romantic stories.'],
    'hero.start': ['从第一课开始 ↗', 'Begin with lesson one ↗'],
    'hero.tonight': ['看看今晚的星空', 'Explore tonight’s sky'],
    'hero.photo': ['学习天文摄影', 'Learn astrophotography'],
    'goal.identify': ['我想认星', 'Identify stars'],
    'goal.identifyNote': ['从亮星与几何形状开始', 'Start with bright anchors and shapes'],
    'goal.learn': ['我想学知识', 'Learn the science'],
    'goal.learnNote': ['沿能力阶梯系统学习', 'Follow the four-step ability ladder'],
    'goal.events': ['我想看天象', 'Plan for sky events'],
    'goal.eventsNote': ['查时间、方向与可见条件', 'Check timing, direction and visibility'],
    'goal.photo': ['我想拍星空', 'Photograph the sky'],
    'goal.photoNote': ['按条件选择器材与参数', 'Match equipment and settings to conditions']
  };

  /* 静态 HTML 文本采用整段映射，动态内容由各渲染函数直接双语输出。 */
  const staticText = {
    '星空探索': 'Celestial atlas', '四季认星': 'Seasonal sky', '文明星图': 'Sky cultures',
    '物理实验室': 'Physics labs', '学习路径': 'Learning paths', '我的星空': 'My observatory',
    '亲子阅读': 'Family reading', '退出亲子阅读': 'Exit family reading', '今晚星图': 'Tonight’s sky',
    '星空百科': 'Star atlas', '学习学院': 'Academy', '术语词典': 'Glossary', '浪漫文库': 'Starlit library',
    '天文摄影': 'Astrophotography', '星语助记': 'Star whispers', '跳到主要内容': 'Skip to main content', '打开导航': 'Open navigation',
    '每日一星座': 'Constellation of the day', '目标类型': 'Target type', '全部目录目标': 'All catalogue targets',
    '仅恒星': 'Stars only', '仅深空': 'Deep sky only', '仅行星': 'Planets only', '仅月球': 'Moon only',
    '视星等上限（数值越小越亮）': 'Magnitude limit (lower is brighter)', '对照纬度（可选，北正南负）': 'Comparison latitude (optional; north positive)',
    '按高度排序，并应用类型、最低高度与视星等筛选。点击恒星、深空或行星读取对应档案。': 'Sorted by altitude and filtered by type, minimum altitude and magnitude. Select a star, deep-sky object or planet to open its profile.',
    '传感器': 'Sensor', '焦距（mm）': 'Focal length (mm)', '半球': 'Hemisphere', '术语卡片列表': 'Term cards',
    '赤纬（°，可选）': 'Declination (°, optional)', '例如 0（天赤道）': 'e.g. 0 (celestial equator)',
    '2026 天象日历': '2026 sky calendar', '日期与来源固定，不依赖网络；月相与可见条件以当地实际为准。': 'Dates and sources are fixed and need no network; Moon phase and visibility depend on local conditions.',
    '观测条件': 'Conditions', '拍摄提示': 'Photo tip', '来源': 'Source', '已过去': 'Past', '今天': 'Today', '即将': 'Upcoming',
    '月食': 'Lunar eclipse', '流星雨': 'Meteor shower', '2026 天象日历尚未载入。': 'The 2026 sky calendar has not loaded.',
    '星空游戏': 'Sky games', '把认星变成可验证的小挑战': 'Turn star recognition into checkable challenges',
    '从地球到可观测宇宙': 'From Earth to the observable universe',
    '宇宙时间线': 'Cosmic timeline',
    '按时间顺序压缩到一屏；间距不代表真实比例，越早的事件越靠近起点。': 'Seven events compressed into one screen in time order; spacing is not to scale and earlier events sit nearer the start.',
    '对数尺度滑动条：每一格约代表 10 倍尺度。视觉与距离均为教学近似，不是按比例的真实模型。': 'A logarithmic slider: each step is about a factor of ten. Visuals and distances are teaching approximations, not a scale model.',
    '尺度（对数，米）': 'Scale (log, metres)', '常见误解卡': 'Misconception cards', '错在哪 + 正确说法': 'What is wrong + the correct statement',
    '钦天监夜值': 'Imperial Observatory night watch',
    '钦天监夜值：紫微星暗，主何吉凶？': 'Imperial Observatory night watch: what did a dim Ziwei star portend?',
    '选一种古代天象，读一折钦天监奏报，再对照现代天文学解释。历史文化模拟，不是占卜。': 'Pick an ancient sky sign, read an observatory memorial, then compare it with modern astronomy. A historical simulation, not divination.',
    '进入夜值 →': 'Enter the night watch →', '历史互动': 'Historical interactive',
    '以历史星占文献为灵感的互动小剧场。它是文化叙事模拟，不是占卜、预测或科学结论。': 'An interactive play inspired by historical astrological texts. It is a cultural narrative simulation, not divination, prediction or science.',
    '选择今夜要奏报的天象；也可以让钦天监按当日轮值自动拟一折。': 'Choose the omen to report tonight, or let the observatory draft one from the day’s rotation.',
    '换一种天象': 'Try another omen',
    '拉伸与降噪：看到什么，失去什么': 'Stretch and denoise: what you gain and lose',
    '程序生成的星场对比：左侧为线性原始，右侧为拉伸与可选降噪后的模拟结果。': 'A program-generated star field: linear on the left, stretched and optionally denoised on the right.',
    '线性原始': 'Linear original', '处理后（模拟）': 'Processed (simulated)', '拉伸强度': 'Stretch strength', '降噪': 'Denoise',
    '同一片天区，四类天体': 'One region, four object types',
    '以猎户座大星云区域为例：亮星、双星、星云与疏散星团可以在同一片天空共存。位置为示意，不是按比例星图。': 'Using the Orion Nebula region: bright stars, multiple stars, nebulae and open clusters can share one patch of sky. Positions are schematic, not a scale chart.',
    '按天体类型筛选': 'Filter by object type',
    '猎户座区域的亮星、多星系统、星云与疏散星团位置示意': 'Schematic positions of bright stars, multiple systems, nebulae and an open cluster in Orion',
    '分类可能重叠：猎户座四边形（Trapezium）既是年轻疏散星团，也包含多星系统；M42 星云与它们位于同一区域。视觉为教学示意，不是真实照片或精确天图。': 'Classifications overlap: the Trapezium is both a young open cluster and a multiple system, and M42 lies in the same region. Visuals are teaching schematics, not photographs or precise charts.',
    '示意模拟，不是真实照片或真实处理结果；拉伸会同时放大星云、噪点与光晕，降噪也会抹去暗弱细节。': 'A simulated demonstration, not a real photograph or processing result. Stretching amplifies nebula, noise and halos together; denoising can erase faint detail.',
    '传统星占把天象与人事相连，是历史政治与礼制的一部分；现代天文学不认为恒星、行星或彗星会预示个人命运。请把这里当作历史想象与科学对照，而不是现实决策依据。': 'Traditional astrology linked sky signs to human affairs as part of historical politics and ritual. Modern astronomy does not hold that stars, planets or comets foretell personal destiny. Treat this as historical imagination and a scientific contrast, not a basis for real decisions.',
    '每日一题与五款小游戏绑定已有课程节点，键盘可完成；结果只保存在本机，不自动升级护照，也不是能力认证。': 'A daily question plus five small games tied to existing course nodes, playable by keyboard. Results stay on this device, never auto-upgrade the passport, and are not certification.',
    '跳过会怎样': 'If skipped', '软件无关工具链': 'Software-agnostic toolchain',
    '同时给出 500 法则、简化 NPF 与赤纬修正 NPF。赤纬越低，星星移动越快，所需曝光越短。': 'Shows the 500 rule, simplified NPF and declination-corrected NPF together. Lower declination means faster apparent motion and a shorter exposure.',
    '星名辞典': 'Star-name lexicon', '四季方位速查': 'Seasonal position quick guide',
    '亮星相对位置卡': 'Relative bright-star position cards',
    '用同一批 J2000 目录坐标比较角距离与当前高度；SVG 为局部天球切平面示意，不是真实星空照片。': 'Compares angular separation and current altitude using the same J2000 catalogue coordinates; the SVG is a local tangent-plane sketch, not a real sky photograph.',
    '全部目标均由本地目录生成；视觉为科学示意，观察窗口为本地近似计算，非精密星历或可见性保证。': 'All targets come from the local catalogue; visuals are scientific schematics and observing windows are local approximations, not precision ephemerides or visibility guarantees.',
    '星轨': 'Star trails', '深空': 'Deep sky', '月面': 'Lunar surface', '太阳': 'Sun',
    '地球 · 1月': 'Earth · January', '地球 · 7月': 'Earth · July',
    '恒星视差原理示意图': 'Diagram of stellar parallax', '银河与山峦构成的程序化浪漫星空插画': 'Procedural romantic night-sky illustration with the Milky Way and mountains',
    '本地近似计算，非精密星历/导航用途。目录 J2000 坐标经本地 astronomy-engine 岁差与章动转换；不是完整天球星表。未建模地形、建筑、天气、云量、光害、个人视力与大气消光，不可用于望远镜自动指向或导航。': 'Local approximate calculation, not a precision ephemeris or for navigation. Catalogue J2000 coordinates are precessed and nutated locally with astronomy-engine; this is not a full star catalogue. Terrain, buildings, weather, cloud, skyglow, eyesight and atmospheric extinction are not modelled, and the result must not be used for automated telescope pointing or navigation.',
    '清除全部本机数据': 'Clear all local data',
    '开启后每分钟按设备当前时间刷新星图；页面隐藏时暂停，手动修改时间会关闭。只更新星图，天历与行星窗口仍需手动重算。': 'When enabled, the sky map refreshes every minute from the device clock. It pauses while the page is hidden and stops when you edit the time. Only the map updates; the almanac and planet windows still need a manual recalculation.',
    '收藏、课程、测验、观测、故事、能力护照与摄影计划都仅保存在当前浏览器。导出 UserV4 JSON 可备份或迁移；导入会先完整校验，再一次性替换。': 'Favourites, lessons, quizzes, observations, stories, the ability passport and photography plans stay in this browser. Export UserV4 JSON to back up or migrate; imports are fully validated before replacing any data.',
    '搜索': 'Search', '开始探索星空': 'Explore the stars', '学习四季认星': 'Learn seasonal stars',
    '向下探索': 'Scroll to explore', '每一颗星，都有来处': 'Every star has an origin',
    '点击星点查看恒星档案，切换星座观察连线和形态。这里的天球示意图用于认星，不代表实时星历。': 'Select a star to read its profile or choose a constellation to study its pattern. These recognition diagrams are not real-time ephemerides.',
    '显示全部星图': 'Show all constellations', '北半球认星图集': 'Northern-sky recognition atlas',
    '交互星图': 'Interactive atlas', '亮星': 'Bright stars', '其他组成星': 'Other pattern stars',
    '认星辅助线': 'Recognition lines', '点击星点或名称查看档案': 'Select a star or label for its profile',
    '主要亮星档案': 'Featured bright-star archive', '按名称或星座筛选': 'Filter by name or constellation',
    '深空天体故事馆': 'Deep-sky stories', '艺术化视觉用于辅助理解，不作为真实观测照片或精确结构图。': 'Illustrations support learning; they are neither photographs nor precise structural maps.',
    '恒星形成区': 'Star-forming region', '猎户座大星云 M42': 'Orion Nebula · M42',
    '在猎户座“腰带”下方寻找模糊光斑，认识大质量恒星如何照亮周围气体。': 'Find the misty patch below Orion’s Belt and learn how massive young stars illuminate surrounding gas.',
    '疏散星团': 'Open cluster', '昴星团 M45': 'Pleiades · M45',
    '肉眼常见六七颗较亮成员，古代中国属于昴宿，多文化都留下了关于这组星的叙事。': 'Six or seven members are commonly visible to the naked eye. Known as Mao in China, this cluster has inspired traditions around the world.',
    '河外星系': 'Galaxy beyond the Milky Way', '仙女星系 M31': 'Andromeda Galaxy · M31',
    '在黑暗环境中，肉眼能看到它朦胧的中央区域；其光抵达我们眼中已旅行约二百多万年。': 'Under dark skies its hazy core is visible unaided; its light has travelled for more than two million years.',
    '星名辞典': 'Star-name lexicon', '传统星名、现代专名与星表编号回答的是不同问题。': 'Traditional names, modern proper names and catalogue identifiers answer different questions.',
    '中文名': 'Chinese name', '国际常用名': 'International name', '名称来源': 'Name origin', '含义与背景': 'Meaning and context',
    '四季轮转，星空自有暗号': 'The seasons turn; the sky leaves clues',
    '选择季节和时间，获得方位、锚点亮星与形态提示。认星不靠背整张星图，而是从最醒目的几何关系开始。': 'Choose a season and time for directions, anchor stars and patterns. Start with striking geometry rather than memorizing an entire map.',
    '观察时间': 'Observing time', '20:00 左右': 'Around 20:00', '22:00 左右': 'Around 22:00', '00:00 左右': 'Around 00:00',
    '春季星空示意': 'Spring-sky diagram', '方位与形态 · 示意': 'Direction and pattern · schematic',
    '星点大小和间距经过示意化处理；星座辅助线并非天上真实存在。': 'Star sizes and spacing are schematic; constellation lines do not physically exist.',
    '先确定方位': 'Find your bearings', '寻找最亮锚点': 'Find the brightest anchor', '用邻近星座复核': 'Confirm with neighbouring patterns',
    '用指南针校准手机或实地东南西北，避开强光。北辰附近适合寻找北天星座，南天则多用季节亮星定位。': 'Check north, east, south and west away from bright lights. Use the pole for northern patterns and seasonal bright stars elsewhere.',
    '先找天狼星、织女星、大角星等醒目标志，再找三角、弧线、四边形等简单结构，不要一开始数所有暗星。': 'Start with Sirius, Vega or Arcturus, then look for triangles, arcs and squares instead of counting every faint star.',
    '结合星等、颜色、相对角度和周边图案交叉确认。单凭“像不像”很容易把不同星群混淆。': 'Cross-check magnitude, colour, angles and nearby patterns; resemblance alone is unreliable.',
    '四季方位速查': 'Seasonal field guide', '季节': 'Season', '优先观察方向': 'Preferred direction', '核心路标': 'Key signposts', '辨认特征': 'Recognition clues',
    '适用范围': 'Scope', '本板块适用于北半球中纬度约 25°–45°N 的一般认星，时间按当地标准时理解。实际位置会随日期、纬度、经度和夏令时变化；山地与建筑也会遮住低空目标。': 'For general observing from roughly 25°–45°N using local standard time. Actual positions vary with date, location and daylight-saving time; terrain can hide low targets.',
    '把星形变成可复核的认星步骤': 'Turn constellation shapes into checkable recognition steps',
    '季节、时间和坐标只用于本地教学估算；图形是形态示意，遮挡是均匀扇区近似，不构成实时可见性或导航保证。': 'Season, time and coordinates support local teaching estimates only. Shapes are schematic and obstruction is a uniform-sector approximation, not a visibility or navigation guarantee.',
    '北半球': 'Northern hemisphere', '南半球': 'Southern hemisphere', '当地观察时刻': 'Local observing time',
    '18:00 至次日 06:00；日期沿用上方星空表单。': '18:00 to 06:00 the next day; the date comes from the sky form above.',
    '遮挡掩膜测试': 'Obstruction-mask test',
    '选择当前季节的锚点，输入障碍物的近似高度、中心方位与扇区宽度。模型不测量地形，也不判断天气。': 'Choose a seasonal anchor and enter an approximate obstacle height, bearing and sector width. The model measures no terrain and forecasts no weather.',
    '目标': 'Target', '障碍高度（°）': 'Obstacle height (°)', '中心方位（°）': 'Sector bearing (°)', '扇区宽度（°）': 'Sector width (°)',
    '方位 0° 为北、90° 为东。宽度 0° 表示中心两侧各 0.5° 的窄扇区；目标不在地平线以上时不评估遮挡。': 'Azimuth is 0° north and 90° east. Width 0° means a narrow sector of ±0.5°; obstruction is not evaluated for targets at or below the horizon.',
    '无标签连线猜测': 'Unlabelled line-guessing practice',
    '先凭形态选择星点，再检查精确率与召回率。字母只标识星点，不提前泄露恒星名称。': 'Choose points by shape, then compare precision and recall. Letters identify points without revealing star names.',
    '检查猜测': 'Check guess', '清空重画': 'Clear and redraw',
    '拖动扇区调整中心方位，拖动两侧手柄调整宽度，拖动顶部手柄调整高度；也可用方向键微调。': 'Drag the sector to change its bearing, drag the side handles to change width, and drag the top handle to change height. Arrow keys also work.',
    '同一片天空，两种连线语法': 'One sky, two line traditions',
    '对照天区': 'Comparison sky area',
    '左侧采用现代星座常见认星线，右侧采用中国星官常见教学分组。星点完全相同，改变的是叙事边界；不对应唯一历史星官界线。': 'The left uses common modern constellation lines; the right uses common Chinese asterism teaching groups. The points are identical, but the narrative boundaries differ. These are not unique historical asterism borders.',
    '无器材南北定向方法复核': 'Review no-equipment north/south methods',
    '只选择你实际能辨认的星群。结果用于比较方法和失效条件，不替代地图、GNSS 或经磁偏角校正的指南针。': 'Select only cues you can actually identify. Results compare methods and failure conditions; they do not replace a map, GNSS or a declination-corrected compass.',
    '能看到北斗斗口两星': 'I can identify both Big Dipper pointer stars', '能看到仙后座 W / M 形': 'I can recognise Cassiopeia’s W / M',
    '能看到南十字': 'I can recognise the Southern Cross', '能看到半人马座 α、β': 'I can recognise Alpha and Beta Centauri', '复核当前方法': 'Review current method',
    '同一束星光，照亮不同的梦': 'One starlight, many dreams',
    '现代星座边界由国际天文学联合会划定；各文化的星群、神话和象征体系则各有历史，不能简单视为同一个故事的不同译名。': 'The IAU defines modern constellation boundaries. Cultural asterisms and traditions have their own histories and are not merely translations of one story.',
    '三垣、四象与二十八宿': 'Three Enclosures, Four Symbols and Twenty-Eight Mansions',
    '这是中国传统星官体系的核心框架，不等同于西方黄道十二宫。': 'A framework of Chinese celestial traditions, not equivalent to the Western zodiac.',
    '黄道、节气与历法': 'Ecliptic, solar terms and calendars', '星盘、浑仪与日晷': 'Astrolabe, armillary sphere and sundial', '星空中的文学与艺术': 'The sky in literature and art',
    '浪漫背后，是宇宙真实的法则': 'Behind the romance are the laws of the universe',
    '调节参数，观察模型如何变化。实验用于建立直觉；简化公式不能替代完整恒星模型或精密星历计算。': 'Adjust parameters and observe each model. These labs build intuition; simplified formulae do not replace full stellar models or precision ephemerides.',
    '光谱密码': 'Spectral code', '恒星演化': 'Stellar evolution', '宇宙测距': 'Cosmic distance', '双星与引力': 'Binaries and gravity', '赫罗图': 'H–R diagram',
    '让好奇心，沿星光缓缓生长': 'Let curiosity grow along the starlight',
    '选择入门、文化或物理路线，完成课程与知识测验。进度仅保存在当前浏览器，不需要注册。': 'Choose a route, finish lessons and knowledge checks. Progress stays in this browser; no account is needed.',
    '观星入门': 'Beginner observing', '文明探索': 'Cultural explorer', '物理进阶': 'Advanced physics',
    '一节 45 分钟的星空课': 'A 45-minute class beneath the stars', '打印课堂提纲': 'Print class outline',
    '恒星与行星，都有可验证的档案': 'Stars and planets, with checkable profiles',
    '从光谱型到双星、变星与行星，把“是什么、今晚怎么看、用什么看、怎么拍”放在同一张卡片里。所有动态结果均来自本地引擎与近似规则。': 'From spectral types to doubles, variables and planets, each card brings together what it is, whether you can see it tonight, what to use and how to photograph it. All dynamic results come from the local engine and approximate rules.',
    '适用边界': 'Scope', '静态坐标用于认星与课程对照；视星等、相位和高度是几何近似。任何测算均非精密星历或导航用途，实际观测仍需现场天空、地形与设备条件。': 'Static coordinates support recognition and course comparison; magnitudes, phases and altitudes are geometric approximations. No calculation is a precision ephemeris or for navigation; actual observing still depends on the sky, terrain and equipment.',
    'OBAFGKM 光谱型速查': 'OBAFGKM spectral-type guide',
    '光谱型主要反映光球温度与吸收线特征，不能单独判断恒星大小、年龄或演化阶段。': 'Spectral type mainly reflects photospheric temperature and absorption-line features; it cannot by itself determine a star’s size, age or evolutionary stage.',
    '双星与聚星：先确认能否分开': 'Double and multiple stars: first check whether they split',
    '角距离、亮度对比与视宁度共同决定分辨率；每一条都给出器材下限、失败条件和拍摄方法。': 'Separation, brightness contrast and seeing jointly determine resolution; every entry includes an equipment minimum, failure conditions and a photographic method.',
    '变星：用参考星记录亮度变化': 'Variable stars: record brightness changes with comparison stars',
    '目视星等与摄影测光不是同一件事；固定参考星、曝光和记录格式比一次“看起来更亮”更可靠。': 'Visual magnitudes and photographic photometry are not the same; fixed comparison stars, exposure and record format are more reliable than a single impression that a star looks brighter.',
    '行星观测窗口计算': 'Planet observing-window calculator',
    '复用“今晚星图”的时间与坐标，对未来 30 天每 6 小时采样；结果是几何概算，不是天气预报或连续可见区间。': 'Reuses the time and coordinates from Tonight’s Sky and samples the next 30 days every 6 hours. The result is a geometric estimate, not a weather forecast or a continuous visibility interval.',
    '选择行星': 'Choose a planet', '重新计算窗口': 'Recalculate window',
    '金星 / 火星：相位与视直径互动': 'Venus / Mars: phase and apparent-diameter explorer',
    '拖动日期偏移，比较同一行星在 ±180 天内的受光比例、几何距离与视直径。圆盘为示意模拟，非真实照片。': 'Move the date offset to compare illumination, geometric distance and apparent diameter for the same planet across ±180 days. The disk is a schematic simulation, not a photograph.',
    '日期偏移': 'Date offset', '回到表单日期': 'Return to form date',
    '八大行星与矮行星档案': 'Eight planets and dwarf-planet profiles',
    '地球是观测平台；谷神星与阋神星未由当前本地引擎建模，因此只给档案与设备边界，不伪造实时位置。': 'Earth is the observing platform. Ceres and Eris are not modelled by the current local engine, so they receive profiles and equipment limits only, with no invented live positions.',
    '木星与四颗伽利略卫星': 'Jupiter and the four Galilean moons',
    '使用本地 astronomy-engine 的木卫位置投影到天球切平面；仅比较相对位置，不预测凌木、食或卫星影子。': 'Local astronomy-engine moon positions are projected onto a sky-plane tangent basis. Only relative positions are compared; transits, eclipses and shadow transits are not predicted.',
    '月面目标与明暗界线': 'Lunar targets and the terminator',
    '月海、环形山与辐射纹需要不同月相和曝光；标记为近似位置，天平动会改变可见比例。': 'Maria, craters and ray systems need different phases and exposures. Markers are approximate, and libration changes the visible fraction.',
    '二十八种探索入口': 'Twenty-eight ways to explore', '选择主题会跳转到网站内相应板块或工具。': 'Each topic opens a real section or tool.',
    '把一次仰望，写成自己的宇宙': 'Turn every look upward into your own universe',
    '收藏感兴趣的恒星，记录观测，也可以基于真实星群写自己的故事。内容保存在本机，不会自动上传。': 'Save favourite stars, record observations and write stories rooted in real patterns. Everything remains on this device.',
    '我的恒星收藏': 'My favourite stars', '观测手账': 'Observation journal', '本地保存': 'Saved locally',
    '日期': 'Date', '地点': 'Location', '观察目标': 'Target', '天空条件': 'Sky conditions', '观察笔记': 'Observing notes',
    '保存这次观测': 'Save observation', '我的星空故事创作室': 'My star-story studio', '科学为骨，想象为翼': 'Science as bones, imagination as wings',
    'Bortle 光害（可选）': 'Bortle skyglow (optional)', '未估计': 'Not estimated', '1 · 极暗': '1 · Extremely dark', '2 · 很暗': '2 · Very dark', '3 · 暗': '3 · Dark', '4 · 郊区过渡': '4 · Rural/suburban transition', '5 · 郊区': '5 · Suburban', '6 · 明亮郊区': '6 · Bright suburban', '7 · 郊区 / 城市边缘': '7 · Suburban/urban edge', '8 · 城市': '8 · City', '9 · 市中心': '9 · Inner city',
    '极限星等（可选）': 'Limiting magnitude (optional)', '例如 5.5': 'e.g. 5.5', '观测时长（分钟）': 'Duration (minutes)', '例如 45': 'e.g. 45', '器材（可选）': 'Equipment (optional)', '肉眼、双筒或望远镜': 'Eyes, binoculars or telescope',
    '纬度（可选，北正南负）': 'Latitude (optional; north positive)', '经度（可选，东正西负）': 'Longitude (optional; east positive)', '关联目标计划 ID（可选）': 'Related target-plan ID (optional)', '例如 target-…': 'e.g. target-…',
    '可复核证据': 'Checkable evidence', '素描、照片文件名、看到的星数、定位步骤或测量结果…': 'Sketch, image filename, star count, locating steps or measurements…', '这次记录可支持哪些护照能力？': 'Which passport abilities can this record support?',
    '勾选只表示这份记录可能相关；能力等级仍需自行评估，不自动升级。': 'Selecting an ability only marks a possible link; levels remain self-assessed and never upgrade automatically.',
    '把想看的星空，变成可复核的计划': 'Turn a sky goal into a checkable plan', '目标与地点均由你手工记录；不使用实时光害地图，也不判断天气、通行权限或野外安全。': 'Targets and sites are recorded manually. No live light-pollution map, weather, access permission or field-safety assessment is used.',
    '选择恒星': 'Choose a star', '文化视角': 'Cultural perspective', '故事标题': 'Story title', '故事正文': 'Story text', '保存我的故事': 'Save my story',
    '从学习者成为真实观测的贡献者': 'From learner to citizen scientist',
    '熟悉认星后，可以参与全球夜空光害监测或浏览天文公众科学项目。参与前请阅读项目方法与安全说明。': 'After learning the sky, consider night-sky monitoring or citizen-science projects. Read each project’s method and safety guidance first.',
    '资料与方法': 'Sources and methods', '阅读说明': 'Reading notes', '回到星空顶部 ↑': 'Back to the stars ↑',
    '距离、星等等数据为科普近似值，可能随测量修订。文化条目是代表性传统的入门摘要，并非该地区所有社群的统一观点。': 'Distances and magnitudes are approximate and may be revised. Cultural entries are representative introductions, not universal views of every community.',
    '首版收录精选亮星与代表性星座，不声称收录每一颗已知恒星。': 'This is a selected catalogue of bright stars and constellations, not every known star.',
    '向星辰学习': 'Learn from the stars', '向宇宙深处生长': 'Grow into the universe',
    '每一颗星，都有来处，也都以不同的形式熠熠生辉': 'Every star has an origin, and every star shines in its own way',
    '现代星座完整目录': 'Complete modern constellation catalogue', '精选亮星深档案': 'Featured bright-star profiles',
    '分层系统课程': 'Layered structured lessons', '双语专业术语': 'Bilingual technical terms', '详细摄影教程': 'Detailed photography guides',
    '此刻，星光正经过你的天空': 'The stars are passing over you, right now',
    '输入时间与地点，本地计算精选亮星的高度和方位。无需上传位置；拒绝浏览器定位也能完整使用。': 'Enter a time and place to calculate catalogue-star altitude and azimuth locally. Location is never uploaded; manual mode works fully without geolocation.',
    '城市预设': 'City preset', '手动经纬度': 'Custom coordinates', '观察日期与时间': 'Observation date and time', '时区': 'Time zone', '设备本地时区': 'Device local time zone',
    '纬度（北正南负）': 'Latitude (north +, south −)', '经度（东正西负）': 'Longitude (east +, west −)', '最低高度': 'Minimum altitude', '地平线 0°': 'Horizon · 0°', '10° 以上': 'Above 10°', '20° 以上': 'Above 20°', '30° 以上': 'Above 30°',
    '更新此刻星图': 'Update sky map', '使用我的位置': 'Use my location', '回到当前时间': 'Use current time', '精选亮星近似星图': 'Approximate selected-star map', '本地计算': 'Calculated locally',
    '外圈：地平线': 'Outer ring: horizon', '中心：天顶': 'Centre: zenith', '北在上、东在左，符合仰视天空方向': 'North up, east left—as seen when looking up', '当前可见目标': 'Currently visible targets',
    '按视星等排序。点击目标阅读完整档案，高度低于设定值的恒星不会显示。': 'Sorted by apparent magnitude. Select a target for its full profile; stars below the chosen altitude are hidden.',
    '计算边界': 'Calculation limits', '星图使用精选亮星 J2000 坐标、岁差与恒星时近似转换，不是完整天球星表或精密星历。未完整处理章动、光行差、地形遮挡、个人视力与大气消光；不可用于望远镜自动指向或导航。': 'This selected-star map uses J2000 coordinates, approximate precession and sidereal time. It is not a full catalogue or precision ephemeris. Nutation, aberration, terrain, eyesight and atmospheric extinction are not fully modelled; do not use it for automated telescope pointing or navigation.',
    '从日落到黎明，把条件算清楚': 'From sunset to dawn, understand the conditions',
    '沿用上方时间与经纬度；点击后再计算，不在页面加载时运行重型星历。': 'Uses the time and coordinates above. Calculations run only after you request them, not during page load.',
    '事件搜索范围': 'Event search range', '未来 30 天': 'Next 30 days', '未来 90 天': 'Next 90 days', '未来 180 天': 'Next 180 days', '未来 365 天': 'Next 365 days',
    '云量（手工输入，%）': 'Cloud cover (manual, %)', '云量（手工，%）': 'Cloud cover (manual, %)', '云层': 'Cloud layer', '无云': 'Clear', '低云': 'Low cloud', '中云': 'Middle cloud', '高云': 'High cloud', '多层混合': 'Mixed layers', '不清楚': 'Unknown',
    '能见度（km）': 'Visibility (km)', '计算本地天历': 'Calculate local almanac', '天气与云况不会由日期推导': 'Weather and cloud conditions are not inferred from the date',
    '结果时刻按设备本地时区显示；上方固定时区只用于确定计算瞬间。': 'Result times use the device time zone; a fixed offset above only selects the calculation instant.',
    '认星图总览': 'All recognition diagrams', '认星图分页': 'Recognition-diagram pagination', '中文、拉丁名或缩写': 'Chinese, Latin name or abbreviation', '展开更多星座': 'Show more constellations',
    '开普勒轨道': 'Kepler orbits', '星等测距': 'Magnitude and distance', '望远镜能力': 'Telescope power', '用轨道称量天体': 'Weigh celestial bodies with orbits',
    '把亮度差翻译成距离': 'Translate brightness differences into distance', '口径决定集光，也影响细节': 'Aperture shapes light grasp and detail', '重置参数': 'Reset parameters',
    '不是收藏课程，而是真正读懂一课': 'Do not merely collect lessons—understand one', '先看学习目标与先修关系': 'Start with objectives and prerequisites', '从直觉层进入，再读标准与大学拓展': 'Begin with intuition, then standard and university-level reading',
    '完成例题、观测任务与课程测验': 'Finish the example, practical task and quiz', '把不懂的术语打开，最后再标记完成': 'Open unfamiliar terms before marking the lesson complete',
    '所有进度和成绩只保存在本机，可随时在“我的星空”导出备份。': 'Progress and scores stay on this device and can be exported from My Observatory.', '继续下一课': 'Continue to the next lesson',
    '不让任何一个术语，挡住你的星光': 'Let no technical term stand between you and the stars',
    '先读一句话，再看直观类比与严格定义。每个术语都包含英文、单位、常见误区和相关知识，并可从课程与档案直接抵达。': 'Start with one sentence, then an analogy and precise definition. Every term includes English, units, misconceptions and related ideas, linked directly from lessons and profiles.',
    '全部术语': 'All terms', '知识分类': 'Knowledge category', '展开更多术语': 'Show more terms',
    '宇宙很深，诗意也很深': 'The universe is deep; so is poetry',
    '科学告诉我们星光如何抵达，文学让我们理解为何仍会抬头。这里把事实、文化与想象分别标注，让浪漫不必牺牲准确。': 'Science explains how starlight reaches us; literature explores why we still look up. Facts, culture and imagination are labelled separately so romance need not sacrifice accuracy.',
    '群星留给我们的句子': 'Voices left beneath the stars', '中外诗文与名人引语均注明作者和出处；英文为辅助理解的译文。': 'Authors and sources accompany every quotation; English renderings aid understanding.',
    '让星光，变成记得住的小句子': 'Turn starlight into phrases worth remembering',
    '翻卡记忆认星口诀、物理概念与拍摄安全要点；再收下一句今日星愿。所有卡片都可点击进入对应档案，助记不是替代知识，而是把你送回知识的路标。': 'Flip through memory cues for observing, physics and photography safety, then collect a star wish. Each card can open its source profile: a mnemonic is a signpost back to knowledge, not a substitute for it.',
    '星语翻卡': 'Star-phrase cards', '点击翻面查看解释': 'Flip to read the explanation',
    '点击翻面 · 看解释': 'Tap to flip · read why', '为什么这样记': 'Why this helps',
    '再点一次翻回': 'Tap again to flip back', '上一张': 'Previous', '下一张': 'Next', '随机一张': 'Random card',
    '今日星愿': 'Today’s star wish', '复制这句星愿': 'Copy this wish', '换一句': 'Another wish',
    '看一颗流星': 'Show a meteor', '流星为装饰动画，不代表真实天象；系统开启“减少动态效果”时不会播放。': 'The meteor is a decorative animation, not a real sky event; it stays off when reduced motion is enabled.',
    '播放轨道示意': 'Play orbit schematic', '暂停轨道示意': 'Pause orbit schematic',
    '动画只表示相对运动，不按真实时间或真实轨道比例。': 'The animation shows relative motion only, not real time or true orbital scale.',
    '系统已开启“减少动态效果”，轨道保持静止；参数与数值仍可正常调整。': 'Reduced motion is enabled, so the orbit stays still; parameters and values remain adjustable.',
    '星愿在本机按日期自动轮换，不采集任何个人信息。': 'Wishes rotate by date on this device; no personal information is collected.',
    '全部助记卡': 'All memory cards', '覆盖认星、季节、物理概念与摄影安全；点击任意卡片进入翻卡。': 'Observing, seasons, physics and photography safety; select any card to open it.',
    '十二次浪漫而准确的宇宙阅读': 'Twelve romantic and accurate readings of the cosmos',
    '从天文学走向更广阔的世界': 'From astronomy into a wider world',
    '筛选跨学科专题': 'Filter interdisciplinary topics', '历法、生态、艺术、生存…': 'Calendars, ecology, art, survival…',
    '每篇专题都区分事实、应用与限制；来源用于继续阅读，不代表实时数据。': 'Each topic separates facts, applications and limitations. Sources support further reading, not live data.',
    '跨学科专题': 'Interdisciplinary topics', '含要点与来源': 'takeaways and sources', '阅读全文': 'Read topic',
    '核心要点': 'Key takeaways', '适用边界与未覆盖内容': 'Scope and limitations', '资料来源': 'Sources for further reading',
    '跨学科专题 · LIZZSTAR': 'INTERDISCIPLINARY FIELD NOTES · LIZZSTAR',
    '来源用于继续阅读，不代表实时数据；本文不替代原始研究、专业测量或现场安全判断。': 'Sources support further reading, not live data. This topic does not replace original research, professional measurement or on-site safety judgement.',
    '把转瞬即逝的天象，认真留下来': 'Preserve fleeting celestial events with care',
    '从手机拍月亮到赤道仪深空摄影：选点、器材、参数、对焦、叠加与后期，一步一步讲清楚，也说明每种方法带来的不同画面。': 'From phone-based lunar photography to tracked deep-sky imaging: locations, equipment, settings, focus, stacking and processing, with the visual trade-offs of every method.',
    '太阳安全警示': 'Solar safety warning', '绝不能透过未滤光的光学设备看太阳。': 'Never look through an unfiltered optical device at the Sun.',
    '先判断能不能拍，再计算怎么拍': 'Decide whether to shoot, then calculate how',
    '云量、月光与光害由你手工填写；计算器不会把它们伪装成天气预报。': 'Cloud cover, moonlight and skyglow are entered manually; the calculator never presents them as a weather forecast.',
    '拍摄目标': 'Imaging target', '单张星空 / 银河': 'Single sky / Milky Way', '银河全景 / 拼接': 'Milky Way panorama', '日转夜': 'Day-to-night', '极光 / 光象': 'Aurora / light phenomenon',
    '全画幅 36×24 mm': 'Full frame · 36×24 mm', 'APS-C 23.5×15.6 mm': 'APS-C · 23.5×15.6 mm', 'M4/3 17.3×13 mm': 'M4/3 · 17.3×13 mm', '1 英寸 13.2×8.8 mm': '1-inch · 13.2×8.8 mm',
    '像元尺寸（μm，可选）': 'Pixel pitch (μm, optional)', '留空则仅用 500 法则': 'Leave blank to use only the 500 rule',
    '把“大概要拍多久”变成可复核的计算': 'Turn “roughly how long?” into checkable calculations',
    '所有计算都在本机完成；结果是试拍与流程决策起点，不是成像保证。': 'Every calculation runs locally; results are starting points for test frames and workflow decisions, not imaging guarantees.',
    '六条后期路线：先决定流程，再打开软件': 'Six post-processing routes: decide the workflow before opening software',
    '每条路线都给出步骤、起始参数、常见错误和可用的本地计算器；不绑定具体软件。': 'Each route provides steps, starting parameters, common errors and a working local calculator, without tying you to specific software.',
    'Bortle 光害等级': 'Bortle skyglow class', '跟踪状态': 'Tracking state', '固定 / 无跟踪': 'Fixed / untracked', '赤道仪 / 星野跟踪': 'Equatorial / star tracking', '月光比例（%）': 'Moon illumination (%)',
    '计划日期与时间（可选）': 'Plan date and time (optional)', '地点备注（可选）': 'Site note (optional)', '例如：郊外山顶，仅本机保存': 'e.g. a hill outside town · stored locally',
    '生成决策与起始参数': 'Generate decision and starting settings', '结果仅为试拍起点': 'Results are test-frame starting points only', '已保存的摄影计划': 'Saved photo plans',
    '星野曝光估算': 'Untracked exposure estimator', '用简化 NPF 法则估算未跟踪星野不明显拖线的起始快门。实际仍需试拍放大检查。': 'Estimate a starting shutter speed for untracked star fields with simplified NPF. Always inspect test frames at high magnification.',
    '镜头焦距（mm）': 'Lens focal length (mm)', '像元（μm）': 'Pixel pitch (μm)', '计算起始快门': 'Calculate starting shutter', '出发前检查': 'Pre-departure checklist', '打印当前教程与清单': 'Print this guide and checklist',
    '你的学习进度': 'Your learning progress', '收藏、课程、测验、观测、故事与摄影清单都仅保存在当前浏览器。导出 JSON 可备份或迁移到另一台设备。': 'Favourites, lessons, quizzes, observations, stories and photography checklists stay in this browser. Export JSON to back up or move to another device.',
    '导出我的数据': 'Export my data', '导入备份': 'Import backup', '打印学习记录': 'Print learning record', '课程完成与测验': 'Lesson progress and quizzes',
    '收录88个现代星座与精选亮星，不声称收录每一颗已知恒星；实时星图和实验均注明计算边界。': 'Includes all 88 modern constellations and selected bright stars, not every known star. Sky-map and laboratory limitations are stated explicitly.',
    '从第一课开始': 'Begin with lesson one', '搜索恒星、星座、文化或物理概念': 'Search stars, constellations, cultures or physics',
    '北京 · 39.90°N': 'Beijing · 39.90°N', '上海 · 31.23°N': 'Shanghai · 31.23°N', '广州 · 23.13°N': 'Guangzhou · 23.13°N', '成都 · 30.57°N': 'Chengdu · 30.57°N', '拉萨 · 29.65°N': 'Lhasa · 29.65°N', '乌鲁木齐 · 43.83°N': 'Urumqi · 43.83°N', '新加坡 · 1.35°N': 'Singapore · 1.35°N', '悉尼 · 33.87°S': 'Sydney · 33.87°S', '伦敦 · 51.51°N': 'London · 51.51°N', '纽约 · 40.71°N': 'New York · 40.71°N',
    '浏览器不支持画布，请使用右侧可见目标列表。': 'Canvas is unavailable; use the visible-target list.', '你的浏览器不支持画布，请使用下方恒星档案。': 'Canvas is unavailable; use the star profiles below.', '筛选星座': 'Filter constellations', '筛选恒星': 'Filter stars',
    '春': 'Spring', '夏': 'Summer', '秋': 'Autumn', '冬': 'Winter', '大曲线与狮子座': 'Spring Arc and Leo', '大三角与天蝎座': 'Triangle and Scorpius', '飞马四边形': 'Great Square of Pegasus', '猎户座与六边形': 'Orion and the Hexagon',
    '三垣': 'Three Enclosures', '紫微垣、太微垣、天市垣，以北天和赤道附近星官组织出具有人间秩序投射的天空。': 'The Purple Forbidden, Supreme Palace and Heavenly Market enclosures organise northern and equatorial stars through a human social order.',
    '东': 'East', '南': 'South', '西': 'West', '北': 'North', '东方青龙': 'Azure Dragon of the East', '南方朱雀': 'Vermilion Bird of the South', '西方白虎': 'White Tiger of the West', '北方玄武': 'Black Tortoise of the North',
    '角、亢、氐、房、心、尾、箕七宿，用来组织周天星区并标记季节变化。': 'The seven mansions Jiao, Kang, Di, Fang, Xin, Wei and Ji organise the celestial circuit and seasonal change.', '井、鬼、柳、星、张、翼、轸七宿，与传统观测和象征系统相联。': 'Jing, Gui, Liu, Xing, Zhang, Yi and Zhen connect observation with a symbolic system.', '奎、娄、胃、昴、毕、觜、参七宿；参宿与猎户座部分亮星区域相近。': 'Kui, Lou, Wei, Mao, Bi, Zi and Shen; Shen overlaps bright parts of Orion.', '斗、牛、女、虚、危、室、壁七宿，其中“牛宿”并不等于牵牛星本身。': 'Dou, Niu, Nü, Xu, Wei, Shi and Bi; the Niu mansion is not Altair itself.',
    '黄道是太阳在天球上的周年视运动轨迹。二十四节气依据太阳周年视位置划分，与季节和农业关系密切；月相则用于阴历月份。现代历法还综合了天文测量与民用规则。': 'The ecliptic is the Sun’s annual apparent path. Twenty-four solar terms divide that motion and connect seasons with agriculture; lunar phases inform lunisolar months. Civil calendars also follow civil rules.',
    '天文学星座有明确边界，占星学的“星座日期”不是本网站的科学分类依据。': 'Astronomical constellations have boundaries; astrological sign dates are not used as scientific classification here.',
    '星盘把天球投影到平面，可用于求天体高度和时间；浑仪以环圈模拟天球坐标；日晷利用日影方向变化计时。它们是古代天文学测量与数学模型的实物体现。': 'Astrolabes project the celestial sphere, armillary spheres model coordinates with rings, and sundials use shadow direction. Each embodies measurement and mathematical models.',
    '迢迢牵牛星，皎皎河汉女。纤纤擢素手，札札弄机杼。': 'Far, far away the Cowherd; bright, bright the Weaver Girl. Slender fingers rise as the shuttle clicks.',
    '《古诗十九首》中的牵牛与织女，把恒星、银河与人间情感连接起来。阅读这类文本时，应同时区分文学想象和天体物理事实。': 'In Nineteen Old Poems, Cowherd and Weaver Girl link stars and the Milky Way with human emotion. Literary imagination and stellar physics remain distinct.',
    '读取恒星的“条形码”': 'Read a star’s barcode', '恒星连续谱的峰值波长与温度相关，吸收线记录外层大气的元素和速度。移动滑块观察变化。': 'A star’s continuum peaks at a temperature-dependent wavelength; absorption lines reveal atmospheric composition and radial motion. Adjust the sliders to explore.',
    '表面温度': 'Surface temperature', '视向速度': 'Radial velocity', '维恩峰值波长': 'Wien peak wavelength', 'Hα 656.3 nm 观测波长': 'Observed Hα 656.3 nm wavelength', '视觉颜色近似': 'Approximate visual colour', '黄白色': 'Yellow-white',
    '质量决定恒星的人生路线': 'Mass shapes a star’s life', '初始质量是恒星演化的关键因素之一。这里展示孤立、近似太阳金属丰度恒星的典型路径，不覆盖所有特殊情况。': 'Initial mass is a key factor. This model shows typical isolated stars of near-solar metallicity, not every special case.', '主序': 'Main sequence', '初始质量': 'Initial mass', '主序寿命粗估': 'Main-sequence lifetime estimate',
    '用地球轨道测量星光距离': 'Measure starlight with Earth’s orbit', '地球绕太阳运动时，近处恒星相对遥远背景会产生微小视差。视差越大，天体越近。': 'Earth’s orbit makes nearby stars shift against distant backgrounds. Larger parallax means a nearer object.', '周年视差': 'Annual parallax', '距离': 'Distance', '折合': 'Equivalent', '光抵达前已旅行': 'Light travel time',
    '两颗星如何围绕共同质心运动': 'How two stars orbit a common barycentre', '双星不是一颗星简单绕着另一颗静止恒星旋转，而是共同围绕质心运动。质量比改变两星轨道大小。': 'Binary stars both orbit their barycentre, rather than one circling a stationary partner. Mass ratio changes orbital radii.', '轨道周期还与半长轴和总质量有关': 'Period also depends on semi-major axis and total mass', '质量比 m₁ / m₂': 'Mass ratio m₁ / m₂', '轨道偏心率示意': 'Orbital eccentricity · schematic',
    '用温度和光度理解恒星分类': 'Classify stars by temperature and luminosity', '赫罗图横轴温度向左升高，纵轴光度向上增大。主序星形成斜带，巨星与白矮星位于不同区域。': 'Temperature rises leftward and luminosity upward on an H–R diagram. The main sequence forms a diagonal band; giants and white dwarfs occupy other regions.', '点击图中代表星查看位置含义；光度采用对数刻度，位置为近似示意。': 'Select representative stars to interpret their positions. Luminosity is logarithmic and positions approximate.', '探针温度': 'Probe temperature', '探针光度对数值': 'Probe log luminosity', '青色菱形是教学探针，空心圆是基准；探针不对应特定恒星。': 'The cyan diamond is the teaching probe and the hollow circle is the baseline; the probe does not represent a specific star.',
    '开普勒第三定律把轨道周期、半长轴与系统总质量联系起来。这里使用太阳系单位下的牛顿形式，假设圆轨道、二体系统。': 'Kepler’s third law links period, semi-major axis and total mass. This Newtonian form uses Solar-System units and assumes a circular two-body orbit.', '轨道半长轴': 'Semi-major axis', '系统总质量': 'Total system mass', '轨道周期': 'Orbital period', '换算天数': 'Period in days', '模型说明': 'Model', '圆轨道 · 二体近似': 'Circular · two-body approximation',
    '绝对星等是把天体假想放在 10 秒差距处的视星等。忽略星际消光时，视星等与绝对星等之差可估算距离。': 'Absolute magnitude is apparent magnitude at 10 parsecs. Neglecting extinction, the difference from apparent magnitude estimates distance.', '本实验不处理星际尘埃消光': 'Interstellar dust extinction is not modelled', '视星等 m': 'Apparent magnitude m', '绝对星等 M': 'Absolute magnitude M', '距离模数': 'Distance modulus', '距离（秒差距）': 'Distance (parsecs)', '距离（光年）': 'Distance (light-years)',
    '以 7 mm 人眼瞳孔作比较，集光能力与口径平方成正比；道斯经验式给出两近距点源的经验分辨估计。': 'Compared with a 7 mm pupil, light grasp scales with aperture squared; Dawes’ rule estimates resolution of close point sources.', '望远镜口径': 'Telescope aperture', '相对人眼集光': 'Light grasp relative to eye', '道斯分辨估计': 'Dawes resolution estimate', '限制': 'Limitation', '大气视宁度': 'Atmospheric seeing',
    '适用于亲子共读或课堂导入。先观察，再提出问题，最后用模型验证，而不是从背诵名词开始。': 'For family reading or classroom introduction: observe, ask questions and test models instead of memorising terminology first.', '从一张星图找出最亮的三颗星': 'Find the three brightest stars on a map', '分享两个文化对同一星区的不同理解': 'Compare two cultural readings of one sky region', '完成光谱或视差实验': 'Complete a spectrum or parallax lab', '小组解释“为什么季节会改变星空”': 'Explain why seasons change the night sky', '完成测验并写下下一次观测问题': 'Finish a quiz and write the next observing question',
    '搜索术语': 'Search glossary', '前端': 'front', '光圈 f/': 'Aperture f/', '本机保存': 'Saved locally', '晴朗，银河清晰': 'Clear, Milky Way visible', '晴朗，可见主要亮星': 'Clear, major bright stars visible', '薄云，间歇可见': 'Thin cloud, intermittent visibility', '光害较强，仅见亮星': 'Strong skyglow, bright stars only',
    '一个连接星空观察、世界文化与物理学习的开放科普首版。': 'An open learning platform connecting observing, world cultures, physics and photography.', 'IAU · 现代星座': 'IAU · Modern constellations', 'NASA · 恒星科学': 'NASA · Stellar science', 'SIMBAD · 天体数据': 'SIMBAD · Astronomical data', 'ESA Gaia · 天体测量': 'ESA Gaia · Astrometry',
    '搜索：天狼星、猎户座、光谱、二十八宿…': 'Search: Sirius, Orion, spectrum, lunar mansions…', '搜索：赤经、光度、多普勒、视宁度…': 'Search: right ascension, luminosity, Doppler, seeing…',
    '按目标开始探索': 'Start with your goal', '搜索结果': 'Search results',
    '本路线课程完成进度': 'Lesson completion for this path', '当前路线学习指标': 'Learning metrics for this path',
    '让每一次抬头，都留下能力的证据': 'Let every look upward leave evidence of growing ability',
    '按实际行为自评 0–4 级：0 表示尚未自评，1–4 分别对应识别、引导练习、独立应用与迁移诊断。等级不是认证；可填写“我的星空”中观测或计划的编号，便于日后复核。': 'Self-assess observable behaviour from 0–4: 0 means not assessed; 1–4 cover recognition, guided practice, independent application, and transfer or diagnosis. This is not certification. Add observation or plan IDs from My Observatory for later review.',
    '键盘：聚焦星图后用方向键选择亮星，按回车打开档案；右侧列表提供等价入口。': 'Keyboard: focus the map, use arrow keys to choose a bright star and Enter to open it; the list beside the map provides an equivalent route.',
    '键盘：方向键逐个选择星点，Home / End 跳到首尾，回车打开；点击或使用下方档案也可浏览。': 'Keyboard: use arrow keys to choose points, Home / End for the first or last, and Enter to open. Pointer and text-profile routes are also available.',
    '例如：郊外山顶': 'e.g. a hill outside town', '例如：夏季大三角': 'e.g. the Summer Triangle', '记录方位、颜色、辨认过程和新问题…': 'Record direction, colour, recognition steps and new questions…',
    '给故事一个名字': 'Give your story a title', '从一个科学事实或传统文化意象出发…': 'Begin with a scientific fact or a traditional cultural image…',
    '阅读深空档案 ↗': 'Read deep-sky profile ↗', '十亿年；L 约为 M': 'billion years; L is approximately M', '的粗略估算': '(rough estimate)',
    'd（秒差距）= 1 / p（角秒）': 'd (parsecs) = 1 / p (arcseconds)', '1 秒差距 ≈ 3.26156 光年': '1 parsec ≈ 3.26156 light-years', '32.6 光年': '32.6 light-years', '32.6 年': '32.6 years',
    'P：年；a：天文单位；M：太阳质量': 'P: years; a: astronomical units; M: solar masses', '集光比 = (D / 7)²　θ ≈ 138 / D': 'Light grasp = (D / 7)²; θ ≈ 138 / D', 'D：mm；θ：角秒；实际还受视宁度与光学质量影响': 'D: mm; θ: arcseconds; seeing and optical quality also matter',
    '5 分钟': '5 min', '10 分钟': '10 min', '15 分钟': '15 min', 'LIZZSTAR · 让每一颗星，都有来处': 'LIZZSTAR · Every star has an origin',
    '拍摄或观察太阳前，必须把经过认证且完好无损的太阳滤光膜安装在望远镜或镜头': 'Before photographing or observing the Sun, place a certified, undamaged solar filter over the front of the telescope or lens',
    '。ND 滤镜、墨镜、烟熏玻璃和曝光过度胶片都不能替代。绝不能透过未滤光的光学设备看太阳。': '. ND filters, sunglasses, smoked glass and overexposed film are not substitutes. Never look through an unfiltered optical device at the Sun.'
  };

  function translateStatic(language) {
    const reverse = Object.fromEntries(Object.entries(staticText).map(([zh, en]) => [en, zh]));
    const dictionary = language === 'en' ? staticText : reverse;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (node.parentElement?.closest('script,style')) return;
      const raw = node.nodeValue;
      const key = raw.trim();
      if (dictionary[key]) node.nodeValue = raw.replace(key, dictionary[key]);
    });
    $$('input[placeholder], textarea[placeholder], [aria-label]').forEach(node => {
      ['placeholder', 'aria-label'].forEach(attribute => {
        const value = node.getAttribute(attribute);
        if (value && dictionary[value]) node.setAttribute(attribute, dictionary[value]);
      });
    });
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
  }

  function applyLanguage(language) {
    $$('[data-i18n]').forEach(node => {
      const pair = ui[node.dataset.i18n];
      if (pair) node.textContent = pair[language === 'en' ? 1 : 0];
    });
    translateStatic(language);
  }

  const pick = (object, field) => object?.[currentLanguage === 'en' && object[`${field}En`] !== undefined ? `${field}En` : field] ?? '';
  const choose = (zh, en) => currentLanguage === 'en' ? en : zh;
  function setLanguage(language, notify = true) {
    currentLanguage = language === 'en' ? 'en' : 'zh';
    applyLanguage(currentLanguage);
    writeStore('lizzstar-language', currentLanguage);
    if (notify) document.dispatchEvent(new CustomEvent('lizz:language', { detail: currentLanguage }));
  }
  function initLanguage() {
    currentLanguage = readStore('lizzstar-language', 'zh') === 'en' ? 'en' : 'zh';
    document.documentElement.lang = currentLanguage === 'en' ? 'en' : 'zh-CN';
  }
  function getLocalDate() {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 10);
  }

  const motion = Object.freeze({ prefersReducedMotion, reduced: prefersReducedMotion, scrollBehavior, onMotionChange, setNumber, meteor });

  return {
    $, $$, escapeHTML, formatNumber, debounce, toast, readStore, writeStore,
    pick, choose, setLanguage, initLanguage, applyLanguage, getLocalDate, motion,
    get language() { return currentLanguage; }
  };
})();
if (typeof module === 'object' && module.exports) module.exports = window.LIZZ;
