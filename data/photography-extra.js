/* 天文摄影学院：星轨、深空、流星雨、月亮、月食、日食与行星专题。 */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};
  const gear = (lens) => [
    { item: '相机与镜头', itemEn: 'Camera and lens', essential: '可手动曝光、RAW 记录；' + lens, essentialEn: 'Manual exposure and RAW; ' + lens, recommended: '全画幅或 APS-C 均可，关键是稳定与对焦', recommendedEn: 'Full frame or APS-C both work; stability and focus matter most', alternative: '手机专业模式 + 三脚架也能完成入门拍摄', alternativeEn: 'A phone in pro mode on a tripod can handle introductory work' },
    { item: '稳固三脚架', itemEn: 'Sturdy tripod', essential: '锁紧后不漂移，能承受相机与镜头', essentialEn: 'Holds the camera and lens without drifting when locked', recommended: '带挂钩可挂重物，脚钉适合土地', recommendedEn: 'Weight hook and spikes for soil', alternative: '稳固桌面或石台 + 定时器', alternativeEn: 'A solid wall or rock plus self-timer' },
    { item: '快门线与间隔计时器', itemEn: 'Remote release and intervalometer', essential: '避免手按快门震动，支持连续曝光', essentialEn: 'Avoids hand shake and enables sequences', recommended: '有线定时器最可靠', recommendedEn: 'A wired intervalometer is most reliable', alternative: '2 秒延时 + 机内间隔拍摄', alternativeEn: 'Two-second delay plus built-in interval shooting' },
    { item: '电池与存储卡', itemEn: 'Batteries and memory cards', essential: '至少两块电池、足够容量', essentialEn: 'At least two batteries and ample capacity', recommended: '寒冷环境把备用电池放内袋保温', recommendedEn: 'Keep spares warm in cold weather', alternative: '关闭 Wi-Fi、降低屏幕亮度', alternativeEn: 'Disable Wi-Fi and dim the screen' },
    { item: '红光头灯与保暖', itemEn: 'Red headlamp and warm clothing', essential: '红光照明、分层保暖、防潮', essentialEn: 'Red light, layered warmth and moisture protection', recommended: '手套、热饮、防潮垫', recommendedEn: 'Gloves, a hot drink and ground insulation', alternative: '至少带防风外套与备用光源', alternativeEn: 'At minimum a windproof layer and spare light' }
  ];
  const base = (id, title, titleEn, subtitle, subtitleEn, difficulty, difficultyEn) => ({
    id, title, titleEn, subtitle, subtitleEn, difficulty, difficultyEn,
    recommendedSites: [], equipment: gear('合适焦段镜头'), preparation: [], preparationEn: [],
    settings: [], steps: [], methods: [], post: [], postEn: [],
    mistakes: [], mistakesEn: [], safety: [], safetyEn: [], sources: []
  });

  const guides = [];

  guides.push(Object.assign(base('star-trails', '星轨摄影', 'Star-trail photography', '把地球自转写成一条条光的弧线', 'Turn Earth’s rotation into arcs of light', '入门', 'Beginner'), {
    bestTime: '无月夜或月光较弱时；单张可短曝，最终靠多张叠加形成长弧。北天极附近星轨呈同心圆，赤道附近呈近似直线。',
    bestTimeEn: 'Moonless or low-moon nights; use many short frames rather than one very long exposure. Trails circle the pole and appear nearly straight near the celestial equator.',
    location: '需要黑暗天空与稳定前景。北天极方向的星轨最圆，若想拍同心圆，应把北极星放在画面中心附近；若想拍斜线星轨，可朝东或朝西。',
    locationEn: 'A dark sky and stable foreground. Point near Polaris for concentric circles, or east/west for slanted trails.',
    recommendedSites: [
      { name: '北方草原与高平原', nameEn: 'Northern grassland and high plains', region: '内蒙古、河北坝上', regionEn: 'Inner Mongolia, Hebei plateau', why: '地平线开阔，北极星方向无遮挡，适合同心圆星轨。', whyEn: 'Open horizon and a clear view toward Polaris suit concentric trails.', cautions: '夜间低温、风大、牧场边界；不要驾车碾压草地。', cautionsEn: 'Cold, wind and pasture boundaries; never drive on grassland.' },
      { name: '山地观景台与垭口', nameEn: 'Mountain viewpoints and passes', region: '川西、云南、新疆', regionEn: 'Western Sichuan, Yunnan, Xinjiang', why: '山脊剪影可当前景，星轨从山后升起，层次丰富。', whyEn: 'Ridge silhouettes give layered foregrounds as trails rise behind them.', cautions: '夜间山路、落石、结冰与高反；只在安全平台活动。', cautionsEn: 'Night roads, rockfall, ice and altitude; stay on safe platforms.' },
      { name: '古建与地标', nameEn: 'Historic architecture and landmarks', region: '城市边缘或景区', regionEn: 'City fringe or heritage sites', why: '固定建筑与转动星空形成时间对比，适合教学。', whyEn: 'Fixed architecture contrasts with the moving sky, ideal for teaching.', cautions: '城市光害强，需缩短单张并多张叠加；遵守夜间拍摄许可。', cautionsEn: 'Strong skyglow requires shorter frames and stacking; follow night permits.' }
    ],
    equipment: gear('广角至标准镜头（14–50 mm）'),
    preparation: ['白天确定北极星方位与前景构图', '关闭防抖与长曝光降噪', '准备间隔计时器与备用电池', '计算总曝光时间与存储空间', '带红光头灯与保暖衣物'],
    preparationEn: ['Find Polaris and compose the foreground in daylight', 'Disable stabilisation and long-exposure noise reduction', 'Prepare an intervalometer and spare batteries', 'Estimate total exposure time and storage', 'Bring a red headlamp and warm clothing'],
    settings: [
      { scenario: '广角同心圆星轨', scenarioEn: 'Wide concentric star trails', aperture: 'f/2.8–f/4', shutter: '20–30 s 单张，连续 120–300 张', iso: '400–800', focus: '亮星手动对焦后锁定', whiteBalance: '3800–4200 K', format: 'RAW', notes: '单张不宜过长，避免热噪与高光溢出；后期叠加。', notesEn: 'Keep frames short to limit heat noise and clipping; stack later.' },
      { scenario: '长曝光单张星轨', scenarioEn: 'Single long-exposure trail', aperture: 'f/5.6–f/8', shutter: '10–30 min', iso: '100–200', focus: '手动锁定', whiteBalance: '固定', format: 'RAW', notes: '需要稳定电源与极低光害；热噪和电池耗尽风险高。', notesEn: 'Needs stable power and very dark sky; heat noise and battery drain are risks.' },
      { scenario: '前景补光星轨', scenarioEn: 'Trails with lit foreground', aperture: 'f/4', shutter: '20 s × 多张', iso: '800', focus: '前景与星空分别对焦', whiteBalance: '4000 K', format: 'RAW', notes: '在开始或结束时用弱光短暂照亮前景，避免过曝。', notesEn: 'Briefly light the foreground at the start or end with low intensity.' },
      { scenario: '手机星轨', scenarioEn: 'Phone star trails', aperture: '固定 f/1.8 左右', shutter: '10–30 s × 多张或手机长曝模式', iso: '800–1600', focus: '手动无穷远', whiteBalance: '4000 K', format: '最大质量', notes: '必须固定手机；部分手机可直接生成星轨，注意算法涂抹。', notesEn: 'Secure the phone; some models generate trails internally, so watch for smearing.' }
    ],
    steps: [
      { title: '确定星轨圆心', titleEn: 'Choose the trail centre', detail: '想拍同心圆就把北极星放在画面中央附近；想拍斜线就朝东或朝西。', detailEn: 'Place Polaris near the centre for circles, or face east/west for slanted trails.' },
      { title: '白天完成构图', titleEn: 'Compose in daylight', detail: '选好前景与三脚架位置，夜间不摸黑找路。', detailEn: 'Choose foreground and tripod position in daylight; do not navigate unfamiliar ground at night.' },
      { title: '设置间隔拍摄', titleEn: 'Set the interval', detail: '单张 20–30 秒，间隔 1–2 秒，连续拍 1–3 小时；确认存储空间。', detailEn: 'Use 20–30 s frames with 1–2 s gaps for one to three hours; confirm storage.' },
      { title: '锁定对焦与参数', titleEn: 'Lock focus and settings', detail: '对亮星放大对焦，关闭自动对焦与防抖，锁定曝光。', detailEn: 'Focus on a bright star, disable autofocus and stabilisation, and lock exposure.' },
      { title: '检查首张与末张', titleEn: 'Check first and last frames', detail: '确认星点未拖线过度、前景未过曝、电池仍充足。', detailEn: 'Verify acceptable trailing, foreground exposure and battery level.' },
      { title: '后期叠加', titleEn: 'Stack the sequence', detail: '用星轨叠加软件合成，或手动最大值叠加；可保留一张地景作合成。', detailEn: 'Stack with star-trail software or maximum blending; keep one foreground frame for compositing.' },
      { title: '输出与说明', titleEn: 'Export and disclose', detail: '输出前检查断轨与热点，若合成地景请注明。', detailEn: 'Check gaps and hot pixels; disclose any foreground composite.' }
    ],
    methods: [
      { name: '多张短曝叠加', nameEn: 'Many short frames', effect: '星轨连续、噪点低，可随时中止。', effectEn: 'Continuous trails, low noise and the freedom to stop anytime.', tradeoff: '后期文件多、耗时长；间隔过大会出现断轨。', tradeoffEn: 'Many files and processing time; long gaps create breaks.' },
      { name: '单张超长曝光', nameEn: 'One ultra-long exposure', effect: '流程简单，星轨平滑。', effectEn: 'Simple workflow and smooth trails.', tradeoff: '热噪、电池与光害累积风险高，失败代价大。', tradeoffEn: 'Heat noise, battery drain and skyglow accumulate; failure is costly.' },
      { name: '前景合成', nameEn: 'Foreground composite', effect: '前景细节与星轨兼得。', effectEn: 'Retains foreground detail alongside trails.', tradeoff: '必须同一机位并注明合成，否则失去真实性。', tradeoffEn: 'Must be from the same position and disclosed, or it loses honesty.' }
    ],
    post: ['筛选并删除有云、有灯光的坏帧', '统一白平衡与曝光', '用星轨软件叠加或最大值合成', '单独处理前景，避免过亮', '检查断轨、热点与噪点', '输出 sRGB 并保留原始序列'],
    postEn: ['Remove frames with cloud or stray light', 'Normalise white balance and exposure', 'Stack with star-trail software or maximum blending', 'Process the foreground separately to avoid over-brightening', 'Check gaps, hot pixels and noise', 'Export sRGB and retain the original sequence'],
    mistakes: ['单张曝光过长导致热噪与高光溢出', '间隔太大造成星轨断裂', '前景过曝或完全死黑', '忘记关闭防抖与长曝降噪'],
    mistakesEn: ['Overlong frames causing heat noise and clipping', 'Gaps between frames breaking the trails', 'Overexposed or completely black foreground', 'Forgetting to disable stabilisation and long-exposure NR'],
    safety: ['夜间结伴并告知行程', '远离道路、悬崖与水域', '低温注意保暖与电池', '遵守景区夜间规定'],
    safetyEn: ['Go with others and share your plan', 'Stay away from roads, cliffs and water', 'Manage cold and battery life', 'Follow site night rules'],
    sources: ['Star-trail stacking practice', 'International Dark-Sky Association']
  }));

  guides.push(Object.assign(base('deep-sky', '深空摄影', 'Deep-sky astrophotography', '从星云到星系：用叠加把暗弱信号救出来', 'From nebulae to galaxies: stacking faint signal', '进阶', 'Intermediate'), {
    bestTime: '无月夜、透明度高、视宁度稳定；目标高度越高越好，避免低空大气消光与光害。不同目标有各自最佳季节。',
    bestTimeEn: 'Moonless, transparent and steady nights; observe targets high in the sky to avoid extinction and skyglow. Each object has its best season.',
    location: '深空摄影对光害极敏感，应优先选择暗 sky 站点；同时需要稳定电源、可长时间占用的机位与安全撤离路线。',
    locationEn: 'Deep-sky work is highly sensitive to skyglow; choose dark sites with stable power, long access and safe exit routes.',
    recommendedSites: [
      { name: '高海拔暗夜保护区', nameEn: 'High-altitude dark-sky reserves', region: '青藏高原、川西', regionEn: 'Tibetan Plateau, western Sichuan', why: '空气干燥、天空背景低，适合长时间累积。', whyEn: 'Dry air and low sky background suit long integration.', cautions: '高反、低温、缺氧、天气突变与准入许可。', cautionsEn: 'Altitude, cold, hypoxia, sudden weather and permits.' },
      { name: '沙漠与戈壁', nameEn: 'Desert and gobi', region: '新疆、甘肃、内蒙古西部', regionEn: 'Xinjiang, Gansu, western Inner Mongolia', why: '云量少、地平线开阔，适合整夜拍摄。', whyEn: 'Few clouds and open horizons allow all-night sessions.', cautions: '昼夜温差、风沙、无人区与车辆安全。', cautionsEn: 'Temperature swings, dust, remoteness and vehicle safety.' },
      { name: '郊外固定天文台或农家院', nameEn: 'Rural observatory or guesthouse', region: '城市外围 2–3 小时车程', regionEn: 'Two to three hours from a city', why: '有电源、住宿与固定机位，适合反复积累。', whyEn: 'Power, lodging and a fixed setup support repeat integration.', cautions: '仍需确认天顶亮度与安全；不要占用他人设备。', cautionsEn: 'Check zenith brightness and safety; do not disturb others’ equipment.' }
    ],
    equipment: [
      { item: '赤道仪', itemEn: 'Equatorial mount', essential: '跟踪天体周日运动，支持长时间曝光', essentialEn: 'Tracks the sky for long exposures', recommended: '承重留有余量，带自动导星接口', recommendedEn: 'Headroom for the load and an autoguider port', alternative: '入门星野赤道仪 + 短焦镜头', alternativeEn: 'A small star tracker with a short lens' },
      { item: '主镜或镜头', itemEn: 'Telescope or lens', essential: '焦距与目标匹配，像场平整', essentialEn: 'Focal length matched to the target with a flat field', recommended: 'ED 折射镜或定焦镜头', recommendedEn: 'ED refractor or a prime lens', alternative: '中长焦镜头收缩光圈', alternativeEn: 'A telephoto lens stopped down' },
      { item: '导星系统', itemEn: 'Guiding system', essential: '修正跟踪误差，保证星点圆', essentialEn: 'Corrects tracking errors to keep stars round', recommended: '导星镜 + 导星相机', recommendedEn: 'Guide scope and guide camera', alternative: '短焦广角可先不导星，缩短单张', alternativeEn: 'Skip guiding at short focal lengths and shorten frames' },
      { item: '电源与线材', itemEn: 'Power and cables', essential: '稳定供电整夜，线材不拉扯', essentialEn: 'Stable all-night power and cable management', recommended: '大容量电源站与防结露加热带', recommendedEn: 'Large power station and dew heaters', alternative: '多块电池轮换并记录电量', alternativeEn: 'Rotate multiple batteries and track charge' },
      { item: '笔记本电脑或控制盒', itemEn: 'Laptop or controller', essential: '控制拍摄、对焦与叠加计划', essentialEn: 'Controls capture, focus and sequencing', recommended: '支持序列与自动导星', recommendedEn: 'Supports sequencing and autoguiding', alternative: '机内间隔拍摄 + 手动导星', alternativeEn: 'In-camera interval shooting with manual guiding' }
    ],
    preparation: ['确认目标高度、月相与天气窗口', '白天完成极轴与平衡粗调', '规划校准帧：暗场、偏置、平场', '准备防结露与电源方案', '记录机位与目标坐标'],
    preparationEn: ['Confirm target altitude, Moon and weather window', 'Rough polar alignment and balance in daylight', 'Plan calibration frames: darks, biases and flats', 'Prepare dew control and power', 'Record site and target coordinates'],
    settings: [
      { scenario: '发射星云（如 M42）', scenarioEn: 'Emission nebula (e.g. M42)', aperture: 'f/5.6', shutter: '60–180 s 多张', iso: '800–1600', focus: '实时取景或自动对焦后锁定', whiteBalance: '固定', format: 'RAW', notes: '核心极亮，需短曝保护高光并做 HDR 合成。', notesEn: 'The core is bright; use short frames and HDR blending.' },
      { scenario: '星系（如 M31）', scenarioEn: 'Galaxy (e.g. M31)', aperture: 'f/5.6–f/6.3', shutter: '120–300 s 多张', iso: '800', focus: '星点最小', whiteBalance: '固定', format: 'RAW', notes: '需要较长总积分；注意背景天空梯度。', notesEn: 'Needs long total integration; watch sky gradients.' },
      { scenario: '球状星团', scenarioEn: 'Globular cluster', aperture: 'f/6', shutter: '60–120 s 多张', iso: '800–1600', focus: '星点最小', whiteBalance: '固定', format: 'RAW', notes: '核心易过曝，可短曝叠加保留层次。', notesEn: 'Cores clip easily; short stacked frames retain structure.' },
      { scenario: '窄带拍摄', scenarioEn: 'Narrowband imaging', aperture: 'f/5.6', shutter: '300–600 s 多张', iso: '800', focus: '锁定', whiteBalance: '固定', format: 'RAW/16-bit', notes: '需窄带滤镜与稳定跟踪；可显著压低光害。', notesEn: 'Requires narrowband filters and stable tracking; greatly reduces skyglow.' }
    ],
    steps: [
      { title: '选择目标与构图', titleEn: 'Choose target and framing', detail: '根据季节、焦距与传感器尺寸确定目标是否入画。', detailEn: 'Match season, focal length and sensor size to frame the target.' },
      { title: '极轴校准与平衡', titleEn: 'Polar align and balance', detail: '用极轴镜或软件校准，再做两轴平衡。', detailEn: 'Align with a polar scope or software, then balance both axes.' },
      { title: '对焦与导星', titleEn: 'Focus and guide', detail: '对亮星精确对焦，启动导星并检查误差曲线。', detailEn: 'Focus on a bright star, start guiding and inspect the error graph.' },
      { title: '试拍与直方图', titleEn: 'Test frame and histogram', detail: '确认星点圆、背景不过亮、无拖线。', detailEn: 'Check round stars, a dark background and no trailing.' },
      { title: '整夜序列拍摄', titleEn: 'Run the night sequence', detail: '保持参数一致，记录张数与目标高度变化。', detailEn: 'Keep settings consistent and log frame counts and altitude changes.' },
      { title: '拍校准帧', titleEn: 'Capture calibration frames', detail: '收工前拍暗场与偏置，平场可次日补拍。', detailEn: 'Take darks and biases before packing up; flats can be shot later.' },
      { title: '后期叠加与拉伸', titleEn: 'Stack and stretch', detail: '校准、对齐、叠加后进行非线性拉伸，避免过噪。', detailEn: 'Calibrate, align and stack, then stretch without amplifying noise.' }
    ],
    methods: [
      { name: '单张长曝', nameEn: 'Single long exposure', effect: '流程简单，适合亮目标。', effectEn: 'Simple workflow for bright targets.', tradeoff: '噪点高、动态范围有限，难以展现暗弱结构。', tradeoffEn: 'Noisy with limited dynamic range and faint detail.' },
      { name: '多张叠加', nameEn: 'Multi-frame stacking', effect: '信噪比显著提高，暗部更干净。', effectEn: 'Much better signal-to-noise and cleaner shadows.', tradeoff: '需要校准帧与后期时间，云层会造成废帧。', tradeoffEn: 'Needs calibration and processing time; clouds waste frames.' },
      { name: '窄带/HDR', nameEn: 'Narrowband or HDR', effect: '在光害下提取特定发射线，或同时保留亮核与暗弱外晕。', effectEn: 'Isolates emission lines under skyglow or preserves both bright cores and faint halos.', tradeoff: '成本、时间与后期复杂度明显增加。', tradeoffEn: 'Higher cost, time and processing complexity.' }
    ],
    post: ['用校准帧校正暗电流、偏置与光学不均', '对齐并叠加，剔除卫星与云层坏帧', '做背景提取与色彩校准', '分层拉伸，保护高光与暗部', '降噪时避免涂抹星点', '输出前检查星点形状与背景梯度'],
    postEn: ['Calibrate with darks, biases and flats', 'Align and stack, rejecting satellites and cloudy frames', 'Remove background gradients and colour-calibrate', 'Stretch in stages, protecting highlights and shadows', 'Denoise without smearing stars', 'Check star shape and background gradients before export'],
    mistakes: ['极轴不准导致星点拖线', '总积分不足却过度拉伸', '忽略平场造成暗角与尘点', '在光害下强行拍宽带目标'],
    mistakesEn: ['Poor polar alignment causing trailing', 'Over-stretching insufficient integration', 'Ignoring flats and leaving vignetting or dust', 'Forcing broadband targets under heavy skyglow'],
    safety: ['整夜拍摄需结伴或告知行程', '注意电源与线材防绊倒', '低温环境防止失温', '不独占公共观景平台'],
    safetyEn: ['Use companions or share plans for all-night sessions', 'Manage cables and power to prevent trips', 'Prevent hypothermia in cold conditions', 'Do not monopolise public viewing areas'],
    sources: ['NASA', 'ESO', 'Amateur deep-sky practice']
  }));

  guides.push(Object.assign(base('meteor-shower', '流星雨摄影', 'Meteor-shower photography', '用广角与耐心，等一场宇宙尘埃的烟火', 'Wide lenses and patience for cosmic dust', '入门至进阶', 'Beginner to intermediate'), {
    bestTime: '查辐射点升起时间、月相与极大时刻；后半夜辐射点较高时通常更有利。避开满月与城市光害。',
    bestTimeEn: 'Check radiant rise time, Moon phase and peak time; the radiant is higher after midnight. Avoid full Moon and city glow.',
    location: '需要开阔天空与低地平线遮挡；辐射点附近不一定流星最多，视野越大越容易捕捉。',
    locationEn: 'An open sky and low horizon help; meteors are not concentrated at the radiant, so a wider field captures more.',
    recommendedSites: [
      { name: '高原与草原', nameEn: 'Plateau and grassland', region: '青海、内蒙古', regionEn: 'Qinghai, Inner Mongolia', why: '地平线开阔、天空黑暗，适合整夜守候。', whyEn: 'Open horizons and dark skies suit all-night watching.', cautions: '低温、风大、雷雨与野生动物；结伴并告知行程。', cautionsEn: 'Cold, wind, storms and wildlife; go with others and share plans.' },
      { name: '沙漠与戈壁', nameEn: 'Desert and gobi', region: '新疆、甘肃', regionEn: 'Xinjiang, Gansu', why: '云量少、遮挡少，辐射点升起后视野完整。', whyEn: 'Few clouds and little obstruction give a clear view once the radiant rises.', cautions: '昼夜温差、迷路与车辆陷沙；带定位与足够水。', cautionsEn: 'Temperature swings, disorientation and vehicles stuck in sand; carry navigation and water.' },
      { name: '郊外山顶或湖畔', nameEn: 'Rural hilltop or lakeside', region: '城市外围', regionEn: 'City fringe', why: '交通相对方便，适合短时观测与教学。', whyEn: 'Relatively accessible for short sessions and teaching.', cautions: '仍有光害；湖边湿滑与水位变化。', cautionsEn: 'Still affected by skyglow; slippery shores and water levels.' }
    ],
    equipment: gear('超广角至广角镜头（14–35 mm）'),
    preparation: ['确认流星雨极大时间与辐射点', '查月相、云量与光害', '准备躺椅、防潮垫与保暖', '相机参数预设并锁定对焦', '带红光头灯与备用电池'],
    preparationEn: ['Confirm peak time and radiant', 'Check Moon, cloud and skyglow', 'Bring a reclining chair, insulation and warmth', 'Preset camera settings and lock focus', 'Carry a red headlamp and spare batteries'],
    settings: [
      { scenario: '广角连续拍摄', scenarioEn: 'Wide continuous capture', aperture: 'f/2.0–f/2.8', shutter: '10–20 s', iso: '1600–3200', focus: '亮星手动锁定', whiteBalance: '4000 K', format: 'RAW', notes: '连续拍摄数小时，后期挑选含流星的帧。', notesEn: 'Shoot for hours and select frames containing meteors.' },
      { scenario: '带地景流星', scenarioEn: 'Meteor over landscape', aperture: 'f/2.8', shutter: '10–15 s', iso: '3200', focus: '前景与星空兼顾', whiteBalance: '4000 K', format: 'RAW', notes: '用低机位与剪影前景，避免地景死黑。', notesEn: 'Use a low angle and silhouetted foreground to avoid a black base.' },
      { scenario: '手机流星模式', scenarioEn: 'Phone meteor mode', aperture: '固定 f/1.8', shutter: '10–30 s', iso: '1600–3200', focus: '手动无穷远', whiteBalance: '4000 K', format: '最大质量', notes: '固定手机并连续拍摄，注意算法降噪可能抹掉暗流星。', notesEn: 'Secure the phone and shoot continuously; noise reduction may erase faint meteors.' },
      { scenario: '延时序列', scenarioEn: 'Timelapse sequence', aperture: 'f/2.8', shutter: '10 s', iso: '3200', focus: '锁定', whiteBalance: '固定', format: 'RAW', notes: '间隔 1 s 连续拍摄，可同时得到延时与流星素材。', notesEn: 'Use a 1 s interval to obtain both a timelapse and meteor frames.' }
    ],
    steps: [
      { title: '选定辐射点方向', titleEn: 'Choose the radiant direction', detail: '辐射点升高后视野更好，但不要把镜头只对准辐射点。', detailEn: 'The view improves as the radiant rises, but do not point only at it.' },
      { title: '提前架好三脚架', titleEn: 'Set up early', detail: '天黑前完成构图与对焦，避免错过极大时刻。', detailEn: 'Compose and focus before dark so you do not miss the peak.' },
      { title: '设置连续拍摄', titleEn: 'Start continuous capture', detail: '使用间隔计时器，保持参数不变，持续 2–4 小时。', detailEn: 'Use an intervalometer with fixed settings for two to four hours.' },
      { title: '用肉眼辅助观察', titleEn: 'Watch with your eyes', detail: '相机只覆盖一个方向，肉眼可帮你判断活动强弱。', detailEn: 'The camera covers one direction; your eyes judge overall activity.' },
      { title: '记录时间与方向', titleEn: 'Log time and direction', detail: '记下亮流星出现时刻，方便后期查找对应帧。', detailEn: 'Note bright meteor times to find the matching frames.' },
      { title: '后期筛选与合成', titleEn: 'Select and composite', detail: '挑选含流星的帧，按同一星空对齐合成，不要移动地景。', detailEn: 'Select meteor frames and align on the stars; keep the landscape fixed.' }
    ],
    methods: [
      { name: '单帧捕捉', nameEn: 'Single-frame capture', effect: '真实记录一颗流星的瞬间。', effectEn: 'Honestly records one meteor moment.', tradeoff: '数量少，需要运气与长时间等待。', tradeoffEn: 'Few meteors; requires luck and long waiting.' },
      { name: '多帧合成', nameEn: 'Multi-frame composite', effect: '把多颗流星汇入同一画面，视觉更丰富。', effectEn: 'Combines many meteors into one richer image.', tradeoff: '必须同机位同星空并注明合成，避免误导。', tradeoffEn: 'Must share position and sky alignment and be disclosed to avoid misleading.' },
      { name: '延时视频', nameEn: 'Timelapse', effect: '展现流星出现的时间节奏与天空运动。', effectEn: 'Shows the rhythm of meteors and sky motion.', tradeoff: '单帧曝光较短，暗流星可能缺失。', tradeoffEn: 'Shorter frames may miss faint meteors.' }
    ],
    post: ['筛选含流星与干净星空的帧', '统一白平衡与曝光', '按星空对齐合成，保持地景稳定', '压低光害梯度，保留流星颜色', '检查合成痕迹与重复星点', '输出视频或静态图并注明合成'],
    postEn: ['Select meteor and clean sky frames', 'Normalise white balance and exposure', 'Align on stars while keeping the landscape fixed', 'Reduce skyglow gradients while retaining meteor colour', 'Check composite artefacts and duplicated stars', 'Export video or stills and disclose composites'],
    mistakes: ['只盯辐射点，错过更大范围的流星', '满月夜长时间拍摄导致背景过亮', '合成时移动地景造成错位', '忘记关闭长曝降噪，错过连续帧'],
    mistakesEn: ['Staring only at the radiant and missing wider meteors', 'Shooting under a full Moon and washing out the sky', 'Moving the landscape during compositing', 'Leaving long-exposure NR on and missing frames'],
    safety: ['结伴观测并告知行程', '夜间保暖与防潮', '远离道路与陡坡', '不要为了流星冒险进入危险地形'],
    safetyEn: ['Observe with others and share plans', 'Stay warm and dry at night', 'Stay away from roads and steep ground', 'Do not enter hazardous terrain for a meteor'],
    sources: ['International Meteor Organization', 'NASA meteor science']
  }));

  guides.push(Object.assign(base('moon', '月亮摄影', 'Moon photography', '从手机到长焦，把最近的邻居拍清楚', 'From phone to telephoto: the nearest neighbour in detail', '入门', 'Beginner'), {
    bestTime: '上弦月与下弦月附近最适合拍环形山，因为晨昏线阴影立体；满月适合拍全貌与月海，但细节对比低。',
    bestTimeEn: 'Quarter phases best show craters along the terminator; full Moon suits whole-disk and maria views but has lower contrast.',
    location: '月亮很亮，城市也能拍；关键是避开树木、建筑与电线，选择大气稳定、月亮高度较高的时刻。',
    locationEn: 'The Moon is bright enough even in cities; avoid trees, buildings and wires, and shoot when it is high and the air is steady.',
    recommendedSites: [
      { name: '城市楼顶与阳台', nameEn: 'Rooftop or balcony', region: '任何城市', regionEn: 'Any city', why: '交通方便，适合练习对焦与曝光。', whyEn: 'Convenient for practising focus and exposure.', cautions: '楼顶安全、风大、栏杆遮挡；不要翻越护栏。', cautionsEn: 'Rooftop safety, wind and railings; never climb barriers.' },
      { name: '郊外开阔地', nameEn: 'Open rural ground', region: '城市外围', regionEn: 'City fringe', why: '大气更稳定，长焦成像更锐利。', whyEn: 'Steadier air gives sharper telephoto results.', cautions: '夜间安全、蚊虫与露水。', cautionsEn: 'Night safety, insects and dew.' },
      { name: '湖边与海边', nameEn: 'Lakeside or coast', region: '各地', regionEn: 'Various', why: '可拍月升、月落与倒影，画面更有层次。', whyEn: 'Moonrise, moonset and reflections add depth.', cautions: '湿气、结露、潮汐与湿滑地面。', cautionsEn: 'Humidity, dew, tides and slippery ground.' }
    ],
    equipment: [
      { item: '长焦镜头或望远镜', itemEn: 'Telephoto lens or telescope', essential: '等效焦距 200 mm 以上更容易看清环形山', essentialEn: '200 mm equivalent or longer reveals craters', recommended: '400–1200 mm 或小口径望远镜', recommendedEn: '400–1200 mm or a small telescope', alternative: '手机 + 小型望远镜目镜后拍摄', alternativeEn: 'Phone afocal through a small telescope' },
      { item: '稳固三脚架', itemEn: 'Sturdy tripod', essential: '长焦下任何抖动都会模糊', essentialEn: 'Any shake blurs a telephoto view', recommended: '云台承重足够，锁紧不漂移', recommendedEn: 'A head rated for the load that locks firmly', alternative: '靠墙或栏杆支撑 + 定时器', alternativeEn: 'Brace on a wall or railing with a timer' },
      { item: '快门线', itemEn: 'Remote release', essential: '避免按快门震动', essentialEn: 'Avoids shutter shake', recommended: '有线快门线', recommendedEn: 'Wired release', alternative: '2 秒延时', alternativeEn: 'Two-second timer' },
      { item: '巴德膜或月亮滤镜', itemEn: 'Neutral filter', essential: '满月时可适当减光，保护高光', essentialEn: 'Reduces brightness at full Moon to protect highlights', recommended: '可调减光镜或月光滤镜', recommendedEn: 'Variable ND or lunar filter', alternative: '降低 ISO 与缩短快门', alternativeEn: 'Lower ISO and shorten exposure' },
      { item: '对焦辅助', itemEn: 'Focus aid', essential: '实时取景放大 5–10 倍', essentialEn: 'Live view at 5–10× magnification', recommended: '峰值对焦或放大对焦', recommendedEn: 'Focus peaking or magnified focus', alternative: '多拍几张不同焦点后选优', alternativeEn: 'Bracket focus and select the best frame' }
    ],
    preparation: ['查月相、月升月落与月亮高度', '选择大气稳定、无云的夜晚', '提前架好三脚架并关闭防抖', '用实时取景放大对焦', '拍摄不同曝光做包围'],
    preparationEn: ['Check phase, rise/set and altitude', 'Choose a clear, steady night', 'Set up the tripod and disable stabilisation', 'Focus with magnified live view', 'Bracket exposures'],
    settings: [
      { scenario: '上/下弦月环形山', scenarioEn: 'Quarter Moon craters', aperture: 'f/8–f/11', shutter: '1/125–1/250 s', iso: '100–200', focus: '实时取景放大', whiteBalance: '日光 5500 K', format: 'RAW', notes: '晨昏线附近细节最丰富。', notesEn: 'The terminator carries the richest detail.' },
      { scenario: '满月全貌', scenarioEn: 'Full Moon disk', aperture: 'f/8', shutter: '1/500–1/1000 s', iso: '100', focus: '放大对焦', whiteBalance: '日光', format: 'RAW', notes: '满月很亮，容易过曝；宁可欠曝一点。', notesEn: 'The full Moon is bright and clips easily; err on the dark side.' },
      { scenario: '月升地景', scenarioEn: 'Moonrise over landscape', aperture: 'f/5.6–f/8', shutter: '1/60–1/250 s', iso: '200–400', focus: '月亮与地景分别对焦', whiteBalance: '4300–5500 K', format: 'RAW', notes: '月亮与地景亮度差大，可拍两张后合成。', notesEn: 'Huge brightness difference; shoot two frames and blend.' },
      { scenario: '手机长焦', scenarioEn: 'Phone telephoto', aperture: '固定', shutter: '1/125–1/500 s', iso: '100–400', focus: '点击月亮并锁定', whiteBalance: '自动', format: '最大质量', notes: '关闭夜景增强，避免算法把月面涂成白盘。', notesEn: 'Disable night enhancement so the disk is not smeared white.' }
    ],
    steps: [
      { title: '选择月相与高度', titleEn: 'Choose phase and altitude', detail: '想拍环形山选弦月；想拍全貌选满月但降低曝光。', detailEn: 'Choose quarters for craters and full Moon for the whole disk with lower exposure.' },
      { title: '架稳并关闭防抖', titleEn: 'Stabilise and disable IS', detail: '长焦对震动极敏感，使用三脚架与快门线。', detailEn: 'Telephoto is very sensitive to shake; use a tripod and release.' },
      { title: '放大对焦', titleEn: 'Magnify and focus', detail: '在月面边缘或环形山处放大对焦，直到细节最锐。', detailEn: 'Magnify on the limb or a crater until detail is sharpest.' },
      { title: '包围曝光', titleEn: 'Bracket exposure', detail: '以 1/3 档为步长拍多张，后期选择高光未溢出的帧。', detailEn: 'Bracket in one-third stops and select frames without clipping.' },
      { title: '检查大气抖动', titleEn: 'Check atmospheric steadiness', detail: '若月面边缘起伏明显，等待更稳定的时刻或改日再拍。', detailEn: 'If the limb shimmers, wait for steadier air or try another night.' },
      { title: '后期锐化与合成', titleEn: 'Sharpen and blend', detail: '轻微锐化与对比调整；月升地景可分层合成并注明。', detailEn: 'Apply modest sharpening and contrast; disclose any moonrise composite.' }
    ],
    methods: [
      { name: '单张长焦', nameEn: 'Single telephoto frame', effect: '快速、真实，适合记录月相。', effectEn: 'Fast and honest, good for recording phases.', tradeoff: '大气抖动会降低细节。', tradeoffEn: 'Atmospheric turbulence reduces detail.' },
      { name: '多帧叠加', nameEn: 'Multi-frame stacking', effect: '提高信噪比与锐度，环形山更清晰。', effectEn: 'Better signal-to-noise and sharper craters.', tradeoff: '需要对齐与叠加软件，移动云会造成废帧。', tradeoffEn: 'Needs alignment software; moving cloud wastes frames.' },
      { name: '月升地景合成', nameEn: 'Moonrise composite', effect: '同时保留月亮细节与地景层次。', effectEn: 'Keeps lunar detail and landscape depth together.', tradeoff: '必须同机位、同时间并注明，否则失真。', tradeoffEn: 'Must share position and time and be disclosed, or it misrepresents the scene.' }
    ],
    post: ['选择高光未溢出的帧', '轻微锐化与对比，避免过度处理', '校正色温，保留月面自然灰', '月升合成时对齐地平线', '检查边缘色差与噪点', '输出并保留原始 RAW'],
    postEn: ['Select frames without clipped highlights', 'Apply modest sharpening and contrast', 'Correct colour temperature while keeping natural grey', 'Align the horizon in moonrise composites', 'Check limb chromatic aberration and noise', 'Export and retain the original RAW'],
    mistakes: ['满月直接长曝导致月面全白', '自动对焦在暗天上失败', '忘记关闭防抖造成长焦模糊', '过度锐化产生光晕'],
    mistakesEn: ['Overexposing a full Moon into a white disk', 'Autofocus failing on a dark sky', 'Forgetting to disable stabilisation', 'Over-sharpening and creating halos'],
    safety: ['楼顶与阳台拍摄注意坠落风险', '不要直视太阳，即使月亮 nearby', '夜间结伴并告知行程', '海边注意潮汐与湿滑'],
    safetyEn: ['Mind fall risks on roofs and balconies', 'Never look at the Sun, even near the Moon', 'Go with others and share plans', 'Watch tides and slippery shores'],
    sources: ['NASA Lunar Reconnaissance Orbiter', 'Amateur lunar imaging practice']
  }));

  guides.push(Object.assign(base('lunar-eclipse', '月食摄影', 'Lunar-eclipse photography', '从明亮满月到血色铜红，记录地球的影子', 'From bright full Moon to copper red: Earth’s shadow', '入门至进阶', 'Beginner to intermediate'), {
    bestTime: '查月食各阶段时刻：半影食、初亏、食既、食甚、生光、复圆。全食阶段月亮较暗，需要提高 ISO 或延长曝光。',
    bestTimeEn: 'Check each contact time: penumbral, partial, totality, maximum, and exits. Totality is much darker and needs higher ISO or longer exposure.',
    location: '月亮在食甚时的方位与高度决定机位；选择东南或西南开阔地平线，避开建筑与树木。',
    locationEn: 'The Moon’s azimuth and altitude at maximum determine the site; choose an open horizon and avoid buildings and trees.',
    recommendedSites: [
      { name: '开阔平原与草原', nameEn: 'Open plains and grassland', region: '内蒙古、河北坝上', regionEn: 'Inner Mongolia, Hebei plateau', why: '月食全程可见，地平线无遮挡。', whyEn: 'The whole eclipse is visible with an unobstructed horizon.', cautions: '低温、风大与牧场边界。', cautionsEn: 'Cold, wind and pasture boundaries.' },
      { name: '山顶与高台', nameEn: 'Hilltop or high platform', region: '各地山区', regionEn: 'Various uplands', why: '可同时拍到月食与地景剪影。', whyEn: 'Combines the eclipse with landscape silhouettes.', cautions: '夜间山路、落石与低温。', cautionsEn: 'Night roads, rockfall and cold.' },
      { name: '海边与湖畔', nameEn: 'Coast or lakeside', region: '东南沿海、湖泊', regionEn: 'Southeast coast, lakes', why: '月食倒影与水面反光形成对称构图。', whyEn: 'Reflections create symmetrical compositions.', cautions: '潮汐、湿气与结露。', cautionsEn: 'Tides, humidity and dew.' }
    ],
    equipment: [
      { item: '长焦镜头或望远镜', itemEn: 'Telephoto lens or telescope', essential: '200 mm 以上能看清月面与颜色变化', essentialEn: '200 mm or more shows the disk and colour change', recommended: '400–800 mm', recommendedEn: '400–800 mm', alternative: '广角拍带地景的月食', alternativeEn: 'Wide angle for an eclipse over landscape' },
      { item: '稳固三脚架', itemEn: 'Sturdy tripod', essential: '全程机位不动，便于后期对齐', essentialEn: 'Keeps the framing fixed for later alignment', recommended: '带刻度云台', recommendedEn: 'A head with scales', alternative: '固定平台 + 标记位置', alternativeEn: 'Fixed platform with position marks' },
      { item: '快门线与间隔计时器', itemEn: 'Release and intervalometer', essential: '按阶段自动改变曝光', essentialEn: 'Changes exposure across phases', recommended: '可编程间隔计时器', recommendedEn: 'Programmable intervalometer', alternative: '手动按阶段调整', alternativeEn: 'Adjust manually at each phase' },
      { item: '红光头灯', itemEn: 'Red headlamp', essential: '保护暗适应，方便换电池', essentialEn: 'Preserves dark adaptation while changing batteries', recommended: '可调亮度', recommendedEn: 'Adjustable brightness', alternative: '手机红光模式', alternativeEn: 'Phone red-light mode' },
      { item: '保暖与热饮', itemEn: 'Warm clothing and a hot drink', essential: '月食全程可能持续数小时', essentialEn: 'An eclipse can last hours', recommended: '分层保暖与防潮垫', recommendedEn: 'Layered warmth and insulation', alternative: '至少带防风外套', alternativeEn: 'At minimum a windproof layer' }
    ],
    preparation: ['查月食阶段时刻与月亮方位', '提前 1 小时架好设备并试拍', '设置分阶段曝光计划', '准备备用电池与存储', '确认撤离路线与天气'],
    preparationEn: ['Check contact times and Moon position', 'Set up and test an hour early', 'Plan exposure changes by phase', 'Prepare spare batteries and storage', 'Confirm exit route and weather'],
    settings: [
      { scenario: '初亏前后（明亮）', scenarioEn: 'Before partial (bright)', aperture: 'f/8', shutter: '1/500 s', iso: '100–200', focus: '放大对焦', whiteBalance: '日光', format: 'RAW', notes: '按满月曝光，避免高光溢出。', notesEn: 'Use full-Moon exposure and protect highlights.' },
      { scenario: '偏食阶段', scenarioEn: 'Partial phase', aperture: 'f/8', shutter: '1/125–1/250 s', iso: '200–400', focus: '锁定', whiteBalance: '日光', format: 'RAW', notes: '亮部仍亮，暗部开始显现，可适当包围。', notesEn: 'The bright limb remains; bracket as the shadow grows.' },
      { scenario: '全食（血月）', scenarioEn: 'Totality (blood Moon)', aperture: 'f/5.6–f/8', shutter: '1–4 s', iso: '800–3200', focus: '重新对焦', whiteBalance: '3800–4500 K', format: 'RAW', notes: '全食亮度变化大，按直方图调整，不要死守参数。', notesEn: 'Brightness varies greatly; follow the histogram rather than fixed settings.' },
      { scenario: '带地景月食序列', scenarioEn: 'Eclipse sequence over landscape', aperture: 'f/4–f/5.6', shutter: '按阶段变化', iso: '400–1600', focus: '月亮与地景兼顾', whiteBalance: '固定', format: 'RAW', notes: '机位不动，后期把各阶段月亮合成到同一地景。', notesEn: 'Keep the camera fixed and composite phases onto one landscape.' }
    ],
    steps: [
      { title: '查时刻与方位', titleEn: 'Check times and azimuth', detail: '把初亏、食既、食甚、生光、复圆写下来，规划曝光。', detailEn: 'Write down each contact time and plan exposures.' },
      { title: '提前架设与对焦', titleEn: 'Set up and focus early', detail: '月亮升起前完成三脚架与构图，避免开场手忙脚乱。', detailEn: 'Set up before moonrise to avoid a rushed start.' },
      { title: '按阶段调整曝光', titleEn: 'Adjust exposure by phase', detail: '从满月参数逐步增加曝光，全食时按直方图调整。', detailEn: 'Increase exposure from full-Moon settings and follow the histogram at totality.' },
      { title: '保持机位不动', titleEn: 'Keep the framing fixed', detail: '不要移动三脚架，便于后期把各阶段对齐。', detailEn: 'Do not move the tripod so phases can be aligned later.' },
      { title: '记录时间与参数', titleEn: 'Log times and settings', detail: '每秒阶段拍一张并记录，方便筛选。', detailEn: 'Capture and log frames at each stage for selection.' },
      { title: '后期合成序列', titleEn: 'Composite the sequence', detail: '选取代表性阶段，按月亮位置合成，保留真实时间顺序。', detailEn: 'Select representative phases and composite in true time order.' }
    ],
    methods: [
      { name: '单张记录', nameEn: 'Single-frame record', effect: '真实呈现某一时刻的月食颜色。', effectEn: 'Honestly shows one moment’s eclipse colour.', tradeoff: '无法展现全过程变化。', tradeoffEn: 'Does not show the full progression.' },
      { name: '阶段序列合成', nameEn: 'Phase sequence composite', effect: '一张图呈现从满月到血月的完整过程。', effectEn: 'One image shows the full change from full Moon to blood Moon.', tradeoff: '需要固定机位与说明，否则可能误导。', tradeoffEn: 'Requires a fixed position and disclosure to avoid misleading.' },
      { name: '延时视频', nameEn: 'Timelapse', effect: '动态展现地球影子扫过月面。', effectEn: 'Shows Earth’s shadow moving across the Moon.', tradeoff: '全食阶段曝光变化大，需平滑调整。', tradeoffEn: 'Exposure changes greatly at totality and must be smoothed.' }
    ],
    post: ['按阶段统一白平衡', '全食帧适当提亮但保留铜红色', '序列合成时对齐月面与地景', '检查高光与噪点', '输出前确认时间顺序', '注明合成与拍摄地点'],
    postEn: ['Normalise white balance across phases', 'Brighten totality while retaining copper red', 'Align the disk and landscape in sequences', 'Check highlights and noise', 'Confirm chronological order', 'Disclose composites and location'],
    mistakes: ['全食时仍用满月曝光导致月面全黑', '移动三脚架导致序列无法对齐', '过度提亮失去血月颜色', '忘记记录阶段时间'],
    mistakesEn: ['Using full-Moon exposure at totality and capturing black', 'Moving the tripod and breaking alignment', 'Over-brightening and losing the blood colour', 'Forgetting to log phase times'],
    safety: ['夜间结伴并告知行程', '远离道路、悬崖与水域', '低温注意保暖', '不要用肉眼直视太阳（月食不涉及太阳直视，但白天准备时仍需注意）'],
    safetyEn: ['Go with others and share plans', 'Stay away from roads, cliffs and water', 'Stay warm in cold conditions', 'Never look at the Sun during daytime preparation'],
    sources: ['NASA eclipse resources', 'Timeanddate eclipse tables', 'Amateur lunar imaging practice']
  }));

  guides.push(Object.assign(base('solar-eclipse', '日食摄影', 'Solar-eclipse photography', '安全第一：把太阳滤光放在镜头前端', 'Safety first: a certified solar filter on the front', '进阶（高风险）', 'Advanced (high risk)'), {
    bestTime: '查日食类型、初亏、食既、食甚、生光与复圆时刻；只有全食的“食既到生光”阶段才可短暂裸眼观看，偏食与环食全程必须使用认证滤光。',
    bestTimeEn: 'Check eclipse type and contact times. Only during totality may you briefly view without a filter; partial and annular phases require certified filtration at all times.',
    location: '优先选择全食带内、天气稳定、地平线开阔的地点；提前数月开始规划交通、住宿与备用地点。',
    locationEn: 'Choose a site inside the path of totality with stable weather and open horizon; plan transport, lodging and a backup site months ahead.',
    recommendedSites: [
      { name: '全食带内的高原或荒漠', nameEn: 'Plateau or desert in the path of totality', region: '按每次日食路径选择', regionEn: 'Chosen per eclipse path', why: '云量概率低、地平线开阔，便于完整记录。', whyEn: 'Lower cloud probability and open horizons for a complete record.', cautions: '交通、住宿、无水无电与保护区许可；必须提前踩点。', cautionsEn: 'Transport, lodging, remoteness and permits; scout ahead.' },
      { name: '城市天文馆或观测活动', nameEn: 'Planetarium or public observing event', region: '全食带城市', regionEn: 'Cities in the path', why: '有组织、有安全指导与备用设备。', whyEn: 'Organised safety guidance and backup equipment.', cautions: '人流、设备排队与天气风险。', cautionsEn: 'Crowds, equipment queues and weather risk.' },
      { name: '开阔海岸或平原', nameEn: 'Open coast or plain', region: '按路径选择', regionEn: 'Per path', why: '地平线低，可拍日食与地景。', whyEn: 'Low horizon for eclipse-over-landscape images.', cautions: '潮汐、海风、盐雾与交通堵塞。', cautionsEn: 'Tides, wind, salt spray and traffic.' }
    ],
    equipment: [
      { item: '认证太阳滤光膜', itemEn: 'Certified solar filter', essential: '必须安装在镜头或望远镜前端，完好无损', essentialEn: 'Must be mounted on the front of the lens or telescope and be undamaged', recommended: 'ISO 12312-2 认证的太阳观测滤镜', recommendedEn: 'ISO 12312-2 certified solar filter', alternative: '专业太阳望远镜（前端滤光）', alternativeEn: 'Dedicated solar telescope with front filtration' },
      { item: '稳固三脚架与跟踪', itemEn: 'Sturdy tripod and tracking', essential: '日食全程机位稳定，便于序列合成', essentialEn: 'A fixed setup for the whole eclipse and later sequencing', recommended: '赤道仪或经纬仪跟踪', recommendedEn: 'Equatorial or alt-az tracking', alternative: '广角固定机位，减少对齐难度', alternativeEn: 'Fixed wide-angle framing to simplify alignment' },
      { item: '长焦镜头/望远镜', itemEn: 'Telephoto or telescope', essential: '200–1000 mm 可拍日面细节与日冕', essentialEn: '200–1000 mm for disk detail and corona', recommended: '500–1000 mm 配合跟踪', recommendedEn: '500–1000 mm with tracking', alternative: '广角拍环境与地景变化', alternativeEn: 'Wide angle for environment and landscape changes' },
      { item: '快门线与序列控制', itemEn: 'Release and sequencing', essential: '按阶段自动包围曝光', essentialEn: 'Automated bracketing by phase', recommended: '可编程定时器或电脑控制', recommendedEn: 'Programmable timer or computer control', alternative: '手动按阶段调整并记录', alternativeEn: 'Manual changes logged at each phase' },
      { item: '备用滤光与工具', itemEn: 'Spare filter and tools', essential: '检查滤光是否破损，备用胶带与工具', essentialEn: 'Inspect filters for damage; carry tape and tools', recommended: '提前练习安装与拆卸', recommendedEn: 'Practise mounting and removal ahead of time', alternative: '准备第二套认证滤光', alternativeEn: 'Carry a second certified filter' }
    ],
    preparation: ['提前数月确认日食路径与天气统计', '购买并检查 ISO 12312-2 认证滤光', '练习在滤光下对焦与曝光', '制定食既/生光时刻的滤光拆卸流程', '准备备用地点与交通方案'],
    preparationEn: ['Confirm path and weather statistics months ahead', 'Buy and inspect ISO 12312-2 certified filters', 'Practise focusing and exposure through the filter', 'Plan filter removal at totality and reinstallation at third contact', 'Prepare a backup site and transport'],
    settings: [
      { scenario: '偏食阶段（必须滤光）', scenarioEn: 'Partial phase (filter required)', aperture: 'f/8', shutter: '1/500–1/2000 s', iso: '100–200', focus: '滤光下放大对焦', whiteBalance: '日光', format: 'RAW', notes: '滤光下太阳仍很亮，按直方图调整，切勿取下滤光。', notesEn: 'The filtered Sun is still bright; follow the histogram and never remove the filter.' },
      { scenario: '全食日冕（仅全食阶段）', scenarioEn: 'Totality corona (totality only)', aperture: 'f/5.6–f/8', shutter: '1/1000–2 s 包围', iso: '200–800', focus: '重新对焦', whiteBalance: '日光', format: 'RAW', notes: '日冕亮度跨度大，必须包围曝光；生光前立即装回滤光。', notesEn: 'The corona spans a huge brightness range; bracket and reinstall the filter before third contact.' },
      { scenario: '钻石环/贝利珠（仅全食前后瞬间）', scenarioEn: 'Diamond ring/Baily’s beads (brief totality edges)', aperture: 'f/8', shutter: '1/1000–1/4000 s', iso: '100–400', focus: '锁定', whiteBalance: '日光', format: 'RAW', notes: '只在全食开始/结束的极短瞬间，且必须精确计时。', notesEn: 'Only at the very edges of totality with precise timing.' },
      { scenario: '日食地景序列', scenarioEn: 'Eclipse over landscape', aperture: 'f/8–f/11', shutter: '按阶段', iso: '100–400', focus: '超焦距', whiteBalance: '固定', format: 'RAW', notes: '固定广角机位记录光强变化，后期合成序列。', notesEn: 'Use a fixed wide angle to record light changes and composite later.' }
    ],
    steps: [
      { title: '确认滤光安全', titleEn: 'Verify filter safety', detail: '检查滤光无针孔、无划痕，牢固安装在前端；不确定就不要拍。', detailEn: 'Inspect for pinholes and scratches and mount securely on the front; if unsure, do not shoot.' },
      { title: '提前架设与对焦', titleEn: 'Set up and focus early', detail: '在偏食开始前完成构图、对焦与曝光测试。', detailEn: 'Compose, focus and test exposure before first contact.' },
      { title: '偏食阶段持续滤光', titleEn: 'Keep the filter on during partial phases', detail: '全程不要用肉眼或取景器直视太阳，使用屏幕取景。', detailEn: 'Never look at the Sun directly or through the finder; use the screen.' },
      { title: '全食瞬间拆卸滤光', titleEn: 'Remove the filter only at totality', detail: '严格按食既时刻操作，拍摄日冕与钻石环，生光前装回。', detailEn: 'Remove exactly at second contact for corona and diamond ring, and reinstall before third contact.' },
      { title: '包围曝光', titleEn: 'Bracket exposures', detail: '日冕需要多档曝光，按计划自动或手动包围。', detailEn: 'Bracket several stops for the corona, automatically or manually.' },
      { title: '记录与环境拍摄', titleEn: 'Record and capture context', detail: '记录时刻、温度与天空变化，广角机位同步拍摄。', detailEn: 'Log times, temperature and sky changes; run a wide-angle camera in parallel.' },
      { title: '复圆后停止', titleEn: 'Stop after fourth contact', detail: '复圆后不要再用肉眼直视太阳，整理素材并备份。', detailEn: 'After fourth contact, do not look at the Sun; organise and back up files.' }
    ],
    methods: [
      { name: '固定广角序列', nameEn: 'Fixed wide-angle sequence', effect: '记录天空变暗、地景与日食全过程。', effectEn: 'Records dimming, landscape and the whole eclipse.', tradeoff: '日面细节小，需要后期裁剪或合成。', tradeoffEn: 'Small solar detail; needs cropping or compositing.' },
      { name: '长焦日冕', nameEn: 'Telephoto corona', effect: '展现日冕结构、日珥与钻石环。', effectEn: 'Shows coronal structure, prominences and the diamond ring.', tradeoff: '需要精确跟踪、包围曝光与严格滤光管理。', tradeoffEn: 'Requires precise tracking, bracketing and strict filter discipline.' },
      { name: '地景合成', nameEn: 'Landscape composite', effect: '把日食与地标结合，画面更具叙事性。', effectEn: 'Combines the eclipse with landmarks for narrative impact.', tradeoff: '必须同机位同时间并注明，不能伪造全食范围。', tradeoffEn: 'Must share position and time and be disclosed; never fake totality.' }
    ],
    post: ['筛选各阶段曝光正确的帧', '日冕帧做 HDR 合成', '对齐序列并保留真实时间顺序', '检查滤光造成的色偏', '不要伪造日冕或全食范围', '输出并注明合成与地点'],
    postEn: ['Select correctly exposed frames per phase', 'Blend corona frames into HDR', 'Align sequences in true time order', 'Correct filter-induced colour casts', 'Never fabricate corona or totality extent', 'Export and disclose composites and location'],
    mistakes: ['用 ND 滤镜、墨镜或曝光过度胶片替代认证太阳滤光', '在偏食阶段取下滤光直视太阳', '全食结束忘记装回滤光', '只拍日面忽略地景与光强变化'],
    mistakesEn: ['Using ND filters, sunglasses or exposed film instead of a certified solar filter', 'Removing the filter and looking at the Sun during partial phases', 'Forgetting to reinstall the filter after totality', 'Ignoring landscape and light changes'],
    safety: ['必须使用完好、认证的太阳滤光膜，并安装在镜头或望远镜前端', 'ND 滤镜、墨镜、烟熏玻璃和曝光过度胶片都不能替代', '偏食与环食全程必须滤光；只有全食的食既到生光可短暂裸眼观看', '绝不能用未滤光的光学设备看太阳', '儿童与旁观者需统一管理，防止误取滤光'],
    safetyEn: ['Use an intact, certified solar filter mounted on the front of the lens or telescope', 'ND filters, sunglasses, smoked glass and exposed film are not substitutes', 'Partial and annular phases require filtration throughout; only totality allows brief unaided viewing', 'Never look at the Sun through unfiltered optics', 'Manage children and bystanders so filters are not removed'],
    sources: ['ISO 12312-2', 'NASA eclipse safety', 'American Astronomical Society solar filter guidance']
  }));

  guides.push(Object.assign(base('planets', '行星摄影', 'Planetary photography', '用视频叠加，抓住太阳系邻居的细节', 'Video stacking for Solar System detail', '进阶', 'Intermediate'), {
    bestTime: '行星高度越高、视宁度越稳定越好；木星、土星冲日前后最亮，水星与金星需在晨昏低空抓住窗口。',
    bestTimeEn: 'Higher altitude and steadier seeing are better; Jupiter and Saturn are best near opposition, while Mercury and Venus need twilight windows.',
    location: '城市也能拍行星，但需避开屋顶热气流与路灯直射；选择草地、水面附近或通风稳定的开阔地。',
    locationEn: 'Planets can be imaged from cities, but avoid rooftop heat turbulence and direct lamps; choose grass, waterside or stable open ground.',
    recommendedSites: [
      { name: '城市楼顶与阳台', nameEn: 'Rooftop or balcony', region: '城市', regionEn: 'City', why: '设备搬运方便，适合高频练习。', whyEn: 'Easy equipment access for frequent practice.', cautions: '屋顶热气流、风振与坠落风险。', cautionsEn: 'Rooftop heat plumes, wind shake and fall risk.' },
      { name: '郊外草地与公园', nameEn: 'Rural grass or park', region: '城市外围', regionEn: 'City fringe', why: '地面热辐射较小，视宁度更稳定。', whyEn: 'Less ground heat and steadier seeing.', cautions: '夜间安全、露水与公园规定。', cautionsEn: 'Night safety, dew and park rules.' },
      { name: '高山观测点', nameEn: 'High-altitude site', region: '川西、云南', regionEn: 'Western Sichuan, Yunnan', why: '大气稳定，适合高分辨率行星成像。', whyEn: 'Stable air supports high-resolution planetary work.', cautions: '高反、低温、交通与天气突变。', cautionsEn: 'Altitude, cold, transport and weather changes.' }
    ],
    equipment: [
      { item: '望远镜', itemEn: 'Telescope', essential: '口径 100 mm 以上更容易分辨行星细节', essentialEn: '100 mm or more reveals planetary detail', recommended: '150–300 mm 反射或折返镜', recommendedEn: '150–300 mm reflector or catadioptric', alternative: '小口径折射镜 + 行星相机', alternativeEn: 'Small refractor with a planetary camera' },
      { item: '行星相机', itemEn: 'Planetary camera', essential: '高帧率视频，短曝光冻结视宁度', essentialEn: 'High frame rate and short exposures freeze seeing', recommended: 'USB3 行星相机', recommendedEn: 'USB3 planetary camera', alternative: '手机目镜后视频', alternativeEn: 'Phone afocal video' },
      { item: '巴洛镜', itemEn: 'Barlow lens', essential: '提高有效焦距，放大行星像', essentialEn: 'Increases effective focal length', recommended: '2×–3× 高质量巴洛', recommendedEn: 'Quality 2×–3× Barlow', alternative: '数码变焦（会损失细节）', alternativeEn: 'Digital zoom (loses detail)' },
      { item: '跟踪赤道仪', itemEn: 'Tracking mount', essential: '让行星稳定停留在视场中', essentialEn: 'Keeps the planet in the field', recommended: '电动跟踪经纬仪或赤道仪', recommendedEn: 'Motorised alt-az or equatorial mount', alternative: '手动微调 + 短片段拍摄', alternativeEn: 'Manual adjustment with short clips' },
      { item: '笔记本电脑', itemEn: 'Laptop', essential: '录制视频并运行叠加软件', essentialEn: 'Records video and runs stacking software', recommended: 'SSD 与足够 USB 带宽', recommendedEn: 'SSD and sufficient USB bandwidth', alternative: '相机内录 + 读卡器', alternativeEn: 'In-camera recording and card reader' }
    ],
    preparation: ['查行星高度、冲日与合日时间', '确认视宁度与天气', '白天完成望远镜光轴与跟踪调试', '准备视频录制与叠加软件', '带防结露与电源'],
    preparationEn: ['Check altitude, opposition and conjunction dates', 'Assess seeing and weather', 'Check collimation and tracking in daylight', 'Prepare capture and stacking software', 'Bring dew control and power'],
    settings: [
      { scenario: '木星视频', scenarioEn: 'Jupiter video', aperture: 'f/10–f/20（含巴洛）', shutter: '1/125–1/500 s', iso: '按相机增益', focus: '实时取景精确对焦', whiteBalance: '固定', format: 'SER/视频', notes: '录制 1–3 分钟，选清晰帧叠加。', notesEn: 'Record one to three minutes and stack the sharpest frames.' },
      { scenario: '土星视频', scenarioEn: 'Saturn video', aperture: 'f/15–f/25', shutter: '1/60–1/250 s', iso: '高增益', focus: '环与本体兼顾', whiteBalance: '固定', format: 'SER/视频', notes: '土星较暗，需更长曝光或更高增益。', notesEn: 'Saturn is fainter and needs longer exposure or higher gain.' },
      { scenario: '火星视频', scenarioEn: 'Mars video', aperture: 'f/15–f/20', shutter: '1/125–1/500 s', iso: '按亮度', focus: '极冠或边缘', whiteBalance: '固定', format: 'SER/视频', notes: '火星小，需高分辨率与良好视宁度。', notesEn: 'Mars is small and demands resolution and good seeing.' },
      { scenario: '月球环形山', scenarioEn: 'Lunar craters', aperture: 'f/10–f/15', shutter: '1/250–1/1000 s', iso: '低增益', focus: '晨昏线', whiteBalance: '日光', format: 'SER/视频', notes: '可录制短片段叠加，提升锐度。', notesEn: 'Short clips and stacking improve sharpness.' }
    ],
    steps: [
      { title: '校准与冷却', titleEn: 'Collimate and cool down', detail: '提前 30–60 分钟架设，让镜筒与环境温度平衡。', detailEn: 'Set up 30–60 minutes early to let the optics reach ambient temperature.' },
      { title: '精确对焦', titleEn: 'Focus precisely', detail: '用行星边缘或卫星实时取景放大对焦。', detailEn: 'Focus on the limb or a moon at high magnification.' },
      { title: '录制视频', titleEn: 'Record video', detail: '短曝光、高帧率，录制 1–3 分钟，避免行星自转造成模糊。', detailEn: 'Use short exposures and high frame rates for one to three minutes to limit rotation blur.' },
      { title: '筛选与叠加', titleEn: 'Select and stack', detail: '用叠加软件选取最清晰帧，做 RGB 对齐。', detailEn: 'Stack the sharpest frames and align RGB channels.' },
      { title: '锐化与降噪', titleEn: 'Sharpen and denoise', detail: '轻度反卷积与锐化，避免过度处理产生光晕。', detailEn: 'Apply modest deconvolution and sharpening without halos.' },
      { title: '记录参数', titleEn: 'Log settings', detail: '记录视宁度、增益、帧率与叠加比例，便于复现。', detailEn: 'Record seeing, gain, frame rate and stack percentage for reproducibility.' }
    ],
    methods: [
      { name: '视频叠加', nameEn: 'Video stacking', effect: '冻结视宁度，提取最清晰帧，细节最丰富。', effectEn: 'Freezes seeing and extracts the sharpest frames for maximum detail.', tradeoff: '数据量大、后期耗时，需精确跟踪。', tradeoffEn: 'Large data and processing time; requires accurate tracking.' },
      { name: '单张高倍', nameEn: 'Single high-magnification frame', effect: '快速记录行星位置与相位。', effectEn: 'Quickly records position and phase.', tradeoff: '受视宁度影响大，细节少。', tradeoffEn: 'Strongly limited by seeing and lacks detail.' },
      { name: '手机目镜后', nameEn: 'Phone afocal', effect: '低成本入门，适合分享。', effectEn: 'Low-cost entry and easy sharing.', tradeoff: '光学损失与对焦困难，难以达到高分辨率。', tradeoffEn: 'Optical loss and focusing difficulty limit resolution.' }
    ],
    post: ['裁剪行星区域并居中', 'RGB 对齐与合成', '轻度反卷积与锐化', '控制噪点与光晕', '保持真实颜色，不过度饱和', '输出视频或静态图并记录参数'],
    postEn: ['Crop and centre the planet', 'Align and combine RGB channels', 'Apply modest deconvolution and sharpening', 'Control noise and halos', 'Keep colours realistic without oversaturation', 'Export video or stills and log settings'],
    mistakes: ['在屋顶热气流中拍摄导致画面抖动', '巴洛过度放大超过视宁度允许', '录制过久导致行星自转模糊', '锐化过度产生白边'],
    mistakesEn: ['Shooting through rooftop heat plumes and causing shimmer', 'Over-magnifying beyond the seeing limit', 'Recording too long and blurring rotation', 'Over-sharpening and creating white edges'],
    safety: ['望远镜绝不可无滤光指向太阳', '夜间注意楼顶与陡坡安全', '低温注意保暖与电池', '不要长时间占用公共观测点'],
    safetyEn: ['Never point a telescope at the Sun without a certified filter', 'Mind rooftop and slope safety at night', 'Manage cold and batteries', 'Do not monopolise public observing spots'],
    sources: ['NASA planetary science', 'Amateur planetary imaging practice', 'ISO 12312-2 (solar safety)']
  }));

  C.photographyGuides = (C.photographyGuides || []).concat(guides);
})();
