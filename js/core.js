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

  function toast(message) {
    const node = $('#toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2800);
  }

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      const value = JSON.parse(raw);
      return value ?? fallback;
    } catch (error) {
      console.warn(`无法读取本地数据 ${key}`, error);
      return fallback;
    }
  }

  function writeStore(key, value, quiet = false) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(`无法保存本地数据 ${key}`, error);
      if (!quiet) toast(currentLanguage === 'en' ? 'Browser storage is unavailable. Your change was not saved.' : '浏览器存储不可用，本次更改尚未保存。请导出数据后检查浏览器设置。');
      return false;
    }
  }

  function migrateStorage() {
    if (readStore('lizzstar-migration-v2', false)) return;
    const copies = {
      'alioth-favorites': 'lizzstar-favorites',
      'alioth-observations': 'lizzstar-observations',
      'alioth-stories': 'lizzstar-stories',
      'alioth-family-mode': 'lizzstar-family-mode'
    };
    Object.entries(copies).forEach(([oldKey, newKey]) => {
      if (readStore(newKey, null) !== null) return;
      const value = readStore(oldKey, null);
      if (value !== null) writeStore(newKey, value, true);
    });
    if (readStore('lizzstar-progress', null) === null) {
      const old = readStore('alioth-progress', null);
      if (old) {
        const maps = {
          beginner: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06'],
          culture: ['L33', 'L34', 'L35', 'L36', 'L37', 'L38'],
          physics: ['L17', 'L18', 'L19', 'L20', 'L21', 'L22']
        };
        const completed = [];
        Object.entries(maps).forEach(([path, ids]) => (old[path] || []).forEach(index => { if (ids[index]) completed.push(ids[index]); }));
        writeStore('lizzstar-progress', completed, true);
      }
    }
    writeStore('lizzstar-migration-v2', true, true);
  }

  const ui = {
    'hero.subtitle': ['每一颗星，都有来处，也都以不同的形式熠熠生辉', 'Every star has an origin, and every star shines in its own way'],
    'hero.lead': ['从第一次认出北斗，到读懂光谱、引力与宇宙学；从一篇星空诗，到亲手拍下银河。LIZZSTAR 用系统课程、真实工具和浪漫故事，陪你走完自己的星光旅程。', 'From recognizing the Big Dipper to reading spectra, gravity and cosmology; from a poem about the sky to photographing the Milky Way—LIZZSTAR guides your journey with structured courses, real tools and romantic stories.'],
    'hero.start': ['从第一课开始 ↗', 'Begin with lesson one ↗'],
    'hero.tonight': ['看看今晚的星空', 'Explore tonight’s sky'],
    'hero.photo': ['学习天文摄影', 'Learn astrophotography']
  };

  /* 静态 HTML 文本采用整段映射，动态内容由各渲染函数直接双语输出。 */
  const staticText = {
    '星空探索': 'Celestial atlas', '四季认星': 'Seasonal sky', '文明星图': 'Sky cultures',
    '物理实验室': 'Physics labs', '学习路径': 'Learning paths', '我的星空': 'My observatory',
    '亲子阅读': 'Family reading', '退出亲子阅读': 'Exit family reading', '今晚星图': 'Tonight’s sky',
    '星空百科': 'Star atlas', '学习学院': 'Academy', '术语词典': 'Glossary', '浪漫文库': 'Starlit library',
    '天文摄影': 'Astrophotography', '跳到主要内容': 'Skip to main content', '打开导航': 'Open navigation',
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
    '二十四种探索入口': 'Twenty-four ways to explore', '选择主题会跳转到网站内相应板块或工具。': 'Each topic opens a real section or tool.',
    '把一次仰望，写成自己的宇宙': 'Turn every look upward into your own universe',
    '收藏感兴趣的恒星，记录观测，也可以基于真实星群写自己的故事。内容保存在本机，不会自动上传。': 'Save favourite stars, record observations and write stories rooted in real patterns. Everything remains on this device.',
    '我的恒星收藏': 'My favourite stars', '观测手账': 'Observation journal', '本地保存': 'Saved locally',
    '日期': 'Date', '地点': 'Location', '观察目标': 'Target', '天空条件': 'Sky conditions', '观察笔记': 'Observing notes',
    '保存这次观测': 'Save observation', '我的星空故事创作室': 'My star-story studio', '科学为骨，想象为翼': 'Science as bones, imagination as wings',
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
    '星愿在本机按日期自动轮换，不采集任何个人信息。': 'Wishes rotate by date on this device; no personal information is collected.',
    '全部助记卡': 'All memory cards', '覆盖认星、季节、物理概念与摄影安全；点击任意卡片进入翻卡。': 'Observing, seasons, physics and photography safety; select any card to open it.',
    '十二次浪漫而准确的宇宙阅读': 'Twelve romantic and accurate readings of the cosmos',
    '把转瞬即逝的天象，认真留下来': 'Preserve fleeting celestial events with care',
    '从手机拍月亮到赤道仪深空摄影：选点、器材、参数、对焦、叠加与后期，一步一步讲清楚，也说明每种方法带来的不同画面。': 'From phone-based lunar photography to tracked deep-sky imaging: locations, equipment, settings, focus, stacking and processing, with the visual trade-offs of every method.',
    '太阳安全警示': 'Solar safety warning', '绝不能透过未滤光的光学设备看太阳。': 'Never look through an unfiltered optical device at the Sun.',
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
    '用温度和光度理解恒星分类': 'Classify stars by temperature and luminosity', '赫罗图横轴温度向左升高，纵轴光度向上增大。主序星形成斜带，巨星与白矮星位于不同区域。': 'Temperature rises leftward and luminosity upward on an H–R diagram. The main sequence forms a diagonal band; giants and white dwarfs occupy other regions.', '点击图中代表星查看位置含义；光度采用对数刻度，位置为近似示意。': 'Select representative stars to interpret their positions. Luminosity is logarithmic and positions approximate.',
    '开普勒第三定律把轨道周期、半长轴与系统总质量联系起来。这里使用太阳系单位下的牛顿形式，假设圆轨道、二体系统。': 'Kepler’s third law links period, semi-major axis and total mass. This Newtonian form uses Solar-System units and assumes a circular two-body orbit.', '轨道半长轴': 'Semi-major axis', '系统总质量': 'Total system mass', '轨道周期': 'Orbital period', '换算天数': 'Period in days', '模型说明': 'Model', '圆轨道 · 二体近似': 'Circular · two-body approximation',
    '绝对星等是把天体假想放在 10 秒差距处的视星等。忽略星际消光时，视星等与绝对星等之差可估算距离。': 'Absolute magnitude is apparent magnitude at 10 parsecs. Neglecting extinction, the difference from apparent magnitude estimates distance.', '本实验不处理星际尘埃消光': 'Interstellar dust extinction is not modelled', '视星等 m': 'Apparent magnitude m', '绝对星等 M': 'Absolute magnitude M', '距离模数': 'Distance modulus', '距离（秒差距）': 'Distance (parsecs)', '距离（光年）': 'Distance (light-years)',
    '以 7 mm 人眼瞳孔作比较，集光能力与口径平方成正比；道斯经验式给出两近距点源的经验分辨估计。': 'Compared with a 7 mm pupil, light grasp scales with aperture squared; Dawes’ rule estimates resolution of close point sources.', '望远镜口径': 'Telescope aperture', '相对人眼集光': 'Light grasp relative to eye', '道斯分辨估计': 'Dawes resolution estimate', '限制': 'Limitation', '大气视宁度': 'Atmospheric seeing',
    '适用于亲子共读或课堂导入。先观察，再提出问题，最后用模型验证，而不是从背诵名词开始。': 'For family reading or classroom introduction: observe, ask questions and test models instead of memorising terminology first.', '从一张星图找出最亮的三颗星': 'Find the three brightest stars on a map', '分享两个文化对同一星区的不同理解': 'Compare two cultural readings of one sky region', '完成光谱或视差实验': 'Complete a spectrum or parallax lab', '小组解释“为什么季节会改变星空”': 'Explain why seasons change the night sky', '完成测验并写下下一次观测问题': 'Finish a quiz and write the next observing question',
    '搜索术语': 'Search glossary', '前端': 'front', '光圈 f/': 'Aperture f/', '本机保存': 'Saved locally', '晴朗，银河清晰': 'Clear, Milky Way visible', '晴朗，可见主要亮星': 'Clear, major bright stars visible', '薄云，间歇可见': 'Thin cloud, intermittent visibility', '光害较强，仅见亮星': 'Strong skyglow, bright stars only',
    '一个连接星空观察、世界文化与物理学习的开放科普首版。': 'An open learning platform connecting observing, world cultures, physics and photography.', 'IAU · 现代星座': 'IAU · Modern constellations', 'NASA · 恒星科学': 'NASA · Stellar science', 'SIMBAD · 天体数据': 'SIMBAD · Astronomical data', 'ESA Gaia · 天体测量': 'ESA Gaia · Astrometry',
    '搜索：天狼星、猎户座、光谱、二十八宿…': 'Search: Sirius, Orion, spectrum, lunar mansions…', '搜索：赤经、光度、多普勒、视宁度…': 'Search: right ascension, luminosity, Doppler, seeing…',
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
    writeStore('lizzstar-language', currentLanguage, true);
    applyLanguage(currentLanguage);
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

  migrateStorage();
  return {
    $, $$, escapeHTML, formatNumber, debounce, toast, readStore, writeStore,
    pick, choose, setLanguage, initLanguage, applyLanguage, getLocalDate,
    get language() { return currentLanguage; }
  };
})();
