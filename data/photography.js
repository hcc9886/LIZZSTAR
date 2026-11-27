/* 天文摄影学院：银河总纲与按地貌选点专题。 */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};
  C.photographyBasics = {
    checklist: [
      { id: 'weather', text: '查云量、降水与 transparency；再查月相和月亮升落时间', textEn: 'Check cloud, precipitation and transparency; then moon phase and rise/set times' },
      { id: 'darkness', text: '用光害地图与实拍测试确认天顶亮度，避开路灯直射', textEn: 'Use a light-pollution map and test frames; avoid direct lamp glare' },
      { id: 'battery', text: '电池至少两块并保温；寒冷环境电量会骤降', textEn: 'Carry at least two batteries and keep them warm; cold drains charge' },
      { id: 'card', text: '存储卡格式化并留足空间；星空叠加很占容量', textEn: 'Format cards and leave ample space; stacking consumes storage' },
      { id: 'tripod', text: '三脚架锁紧、挂重物防风，关闭防抖', textEn: 'Lock the tripod, add weight against wind and disable stabilisation' },
      { id: 'focus', text: '用亮星放大实时取景手动对焦，拍后放大复核', textEn: 'Focus manually on a bright star at high magnification; verify after capture' },
      { id: 'format', text: '拍 RAW，保留最大后期空间', textEn: 'Shoot RAW for maximum processing latitude' },
      { id: 'lens', text: '擦净前后镜片，遮光罩就位，防止结露', textEn: 'Clean both lens surfaces, fit the hood and prevent dew' },
      { id: 'redlight', text: '使用红光头灯，保护自己与同伴的暗适应', textEn: 'Use a red headlamp to protect everyone’s dark adaptation' },
      { id: 'safety', text: '结伴、告知行程、带保暖与通讯；不去危险地形', textEn: 'Go with others, share your plan, carry warmth and communication; avoid hazardous terrain' },
      { id: 'permission', text: '确认景区、保护区和私人土地的夜间准入与拍摄许可', textEn: 'Confirm night access and photography permission for parks, reserves and private land' },
      { id: 'backup', text: '拍摄后当场备份或至少不要格式化存储卡', textEn: 'Back up on site, or at minimum do not format the card' }
    ],
    glossary: [
      { term: '光害', en: 'Light pollution', definition: '人造光在大气中散射抬高天空背景亮度，削弱暗弱天体对比。', definitionEn: 'Artificial light scattered in the atmosphere raises sky background and reduces contrast.' },
      { term: '透明度和视宁度', en: 'Transparency and seeing', definition: '透明度描述大气透过率；视宁度描述湍流造成的星点抖动。', definitionEn: 'Transparency concerns transmission; seeing concerns turbulence-induced blur.' },
      { term: '赤道仪', en: 'Equatorial mount', definition: '绕极轴跟踪天体周日运动，抵消地球自转的装置。', definitionEn: 'A mount tracking the sky around the polar axis to cancel Earth’s rotation.' },
      { term: '叠加', en: 'Stacking', definition: '对齐多张照片后取平均或中值，提高信噪比并抑制随机噪声。', definitionEn: 'Aligning and combining frames to raise signal-to-noise and suppress random noise.' },
      { term: '校准帧', en: 'Calibration frames', definition: '暗场、偏置与平场，用于扣除热噪声、读出偏置和光学不均。', definitionEn: 'Darks, biases and flats that remove thermal noise, readout offset and optical unevenness.' }
    ]
  };

  const equipment = (lens = '广角镜头') => [
    { item: '相机', itemEn: 'Camera', essential: '可手动曝光、保存 RAW 的相机或手机专业模式', essentialEn: 'A camera with manual exposure and RAW, or a phone with pro mode', recommended: '全画幅对高感更有利，但 APS-C 与手机同样能完成入门', recommendedEn: 'Full frame helps at high ISO; APS-C and phones still work', alternative: '先用现有设备，不因器材推迟第一次拍摄', alternativeEn: 'Use what you own; do not postpone your first attempt for gear' },
    { item: lens, itemEn: 'Lens', essential: '广角大光圈定焦或变焦，焦距约 14–35 mm', essentialEn: 'A wide, fast prime or zoom around 14–35 mm', recommended: 'f/1.4–f/2.8；收一档常能改善边缘星点', recommendedEn: 'f/1.4–f/2.8; stopping down often improves corner stars', alternative: '套机镜头 f/3.5 也能拍，只是需要更长曝光或更高 ISO', alternative: 'A kit lens at f/3.5 works with longer exposure or higher ISO' },
    { item: '稳定三脚架', itemEn: 'Sturdy tripod', essential: '承重足够、云台锁紧后不漂移', essentialEn: 'Rated for the load and free of drift when locked', recommended: '可挂重物、脚钉适合土地', recommendedEn: 'Weight hook and spikes for soil', alternative: '把相机放在稳固平面上并定时拍摄', alternative: 'Rest the camera on a solid surface with a timer' },
    { item: '快门线或间隔计时器', itemEn: 'Remote release or intervalometer', essential: '避免按快门震动，支持连拍与延时', essentialEn: 'Avoids shutter-induced shake and enables sequences', recommended: '有线比无线更可靠', recommendedEn: 'Wired is more reliable', alternative: '2 秒或 10 秒定时器', alternative: 'Two- or ten-second self-timer' },
    { item: '电池与存储', itemEn: 'Power and storage', essential: '备用电池、足够容量存储卡', essentialEn: 'Spare batteries and sufficient card space', recommended: '外接电源或假电池应对长夜', recommendedEn: 'External power for long nights', alternative: '关闭 Wi-Fi、屏幕亮度和回放以省电', alternative: 'Disable Wi-Fi and reduce screen use to save power' },
    { item: '红光头灯与保暖', itemEn: 'Red headlamp and warm clothing', essential: '红光照明、分层保暖、防潮垫', essentialEn: 'Red light, layered warmth and ground insulation', recommended: '手套可触屏、暖宝宝', recommendedEn: 'Touchscreen gloves and hand warmers', alternative: '至少带足热饮与防风外层', alternative: 'At minimum bring a hot drink and windproof layer' }
  ];

  C.photographyGuides = [
    {
      id: 'milky-way', title: '银河与星空', titleEn: 'Milky Way and night landscapes', subtitle: '用一台相机、一支广角镜头，拍下银河从地平线升起', subtitleEn: 'Capture the Milky Way rising above the horizon with one camera and a wide lens',
      difficulty: '入门至进阶', difficultyEn: 'Beginner to intermediate',
      bestTime: '北半球银河核心约 3—10 月可见；避开满月，选择无月夜或月落之后。银心高度随季节与纬度变化。', bestTimeEn: 'The northern Milky Way core is visible roughly March–October. Avoid the full Moon and use moonless or post-moonset hours; core altitude varies with season and latitude.',
      location: '先看光害与天气，再看前景。理想点位需黑暗天空、低地平线遮挡、可安全抵达，并有与银河方向匹配的地貌。不要只凭网红机位照片判断。', locationEn: 'Assess skyglow and weather first, then foreground. A good site needs dark sky, low horizon obstruction, safe access and terrain that matches the Milky Way’s direction. Do not trust viral location photos alone.',
      recommendedSites: [
        { name: '高原与荒漠（青藏、柴达木、内蒙古西部）', nameEn: 'High plateau and desert (Tibetan Plateau, Qaidam, western Inner Mongolia)', region: '中国西部', regionEn: 'Western China', why: '海拔高、空气干燥、人口稀疏，天顶亮度低，地平线开阔。', whyEn: 'High, dry and sparsely populated with low skyglow and open horizons.', cautions: '海拔与低温、缺氧、强风、道路无人区、保护区许可；禁止独自深入。', cautionsEn: 'Altitude, cold, hypoxia, wind, remote roads and reserve permits; never travel alone.' },
        { name: '山地垭口与高山湖泊', nameEn: 'Mountain passes and alpine lakes', region: '川西、云南、新疆', regionEn: 'Western Sichuan, Yunnan, Xinjiang', why: '山脊可作剪影，湖面可形成倒影，构成层次。', whyEn: 'Ridges provide silhouettes and lakes create reflections and depth.', cautions: '夜间山路、落石、结冰、湖岸湿滑；避免在河道与陡坡下方扎营。', cautionsEn: 'Night driving, rockfall, ice and slippery shores; avoid camping below channels and steep slopes.' },
        { name: '海岸与海岛（远离城市灯光）', nameEn: 'Coast and islands away from cities', region: '福建、广东、海南、浙江外岛', regionEn: 'Fujian, Guangdong, Hainan, offshore Zhejiang', why: '海平线干净，银河升起时可与礁石、灯塔构成前景。', whyEn: 'A clean sea horizon pairs the rising Milky Way with rocks or lighthouses.', cautions: '潮汐、湿气、盐雾、结露与大风；确认潮汐表与撤离路线。', cautionsEn: 'Tides, humidity, salt spray, dew and wind; check tide tables and escape routes.' },
        { name: '草原与沙丘', nameEn: 'Grasslands and dunes', region: '内蒙古、甘肃、宁夏', regionEn: 'Inner Mongolia, Gansu, Ningxia', why: '地面平坦、遮挡少，适合低机位与长焦拼接。', whyEn: 'Flat, unobstructed ground suits low angles and telephoto mosaics.', cautions: '沙尘、昼夜温差、车辆陷沙、保护区禁入；勿破坏植被与沙丘结构。', cautionsEn: 'Dust, temperature swings, vehicles stuck in sand and reserve closures; protect vegetation and dunes.' },
        { name: '喀斯特与石林', nameEn: 'Karst and stone forests', region: '广西、贵州、云南', regionEn: 'Guangxi, Guizhou, Yunnan', why: '峰林剪影独特，可与银河形成强烈几何对比。', whyEn: 'Karst silhouettes create striking geometry against the Milky Way.', cautions: '夜間湿滑、洞穴与陡崖、蛇虫；只在开放游步道活动。', cautionsEn: 'Slippery surfaces, caves, cliffs and wildlife; stay on open trails.' }
      ],
      equipment: equipment(),
      preparation: ['提前 1—2 天确认天气窗口，准备备选夜晚', '白天踩点，记录前景、安全路线与撤退方向', '把相机、镜头、电池、存储卡、三脚架逐项检查', '练习手动对焦与放大回放，避免到现场才摸索', '下载离线星图并确认银河升起方位'],
      preparationEn: ['Confirm a weather window one or two days ahead and keep a backup night', 'Scout foreground, safe route and exit in daylight', 'Check camera, lens, batteries, cards and tripod item by item', 'Practise manual focus and magnified playback before leaving', 'Download an offline sky map and note the Milky Way’s rising direction'],
      settings: [
        { scenario: '广角银河单张（无跟踪）', scenarioEn: 'Single wide-field frame, untracked', aperture: 'f/2.0–f/2.8', shutter: '10–20 s', iso: '1600–6400', focus: '亮星实时取景放大手动对焦', whiteBalance: '3800–4500 K 或日光后调', format: 'RAW', notes: '按焦距与像素用 NPF 估算；高像素机身需更短。', notesEn: 'Estimate with NPF for your focal length and pixel pitch; high-resolution bodies need shorter exposures.' },
        { scenario: '银河全景拼接', scenarioEn: 'Milky Way panorama mosaic', aperture: 'f/2.8', shutter: '10–15 s', iso: '3200', focus: '对焦后锁定并标记', whiteBalance: '固定手动', format: 'RAW', notes: '每幅重叠 25–30%，保持相同参数，后期统一拼接。', notesEn: 'Overlap 25–30%, keep identical settings and stitch consistently.' },
        { scenario: '带地景的蓝调时刻合成', scenarioEn: 'Blue-hour landscape blend', aperture: 'f/5.6–f/8', shutter: '2–30 s', iso: '200–800', focus: '前景超焦距', whiteBalance: '4300–5000 K', format: 'RAW', notes: '地景在暮光时拍，星空在更晚拍，后期分层合成并注明。', notesEn: 'Shoot foreground at dusk and sky later; blend in layers and disclose the composite.' },
        { scenario: '手机专业模式', scenarioEn: 'Phone pro mode', aperture: '固定 f/1.8 左右', shutter: '10–30 s', iso: '1600–3200', focus: '手动拉到无穷远后微调', whiteBalance: '4000 K', format: 'RAW 或最大质量', notes: '用三脚架与定时器；手机高感噪点大，可多张叠加。', notesEn: 'Use a tripod and timer; phone noise is high, so stack multiple frames.' },
        { scenario: '长焦银河细节', scenarioEn: 'Telephoto Milky Way detail', aperture: 'f/2.8–f/4', shutter: '30–60 s（需跟踪）', iso: '800–1600', focus: '实时取景精确对焦', whiteBalance: '固定', format: 'RAW', notes: '无跟踪时长焦会明显拖线，必须用赤道仪或多张短曝叠加。', notesEn: 'Telephoto trails quickly untracked; use a tracker or many short frames.' }
      ],
      steps: [
        { title: '确认银河方位与时间', titleEn: 'Confirm direction and timing', detail: '用星图应用查看银心升起方位、最高时间和月相；把拍摄窗口写在纸上。', detailEn: 'Use a sky app to check core azimuth, culmination and Moon phase; write the shooting window down.' },
        { title: '白天完成踩点', titleEn: 'Scout in daylight', detail: '确定三脚架位置、前景构图、撤离路线和危险边界；夜间不探索陌生地形。', detailEn: 'Choose tripod position, composition, exit route and hazards in daylight; do not explore unfamiliar terrain at night.' },
        { title: '架稳并关闭防抖', titleEn: 'Stabilise and disable IS', detail: '展开三脚架、锁紧云台、挂重物；关闭镜头与机身防抖，关闭长曝光降噪以减少等待。', detailEn: 'Extend and lock the tripod, add weight, disable stabilisation and long-exposure noise reduction to avoid waiting.' },
        { title: '手动对焦到亮星', titleEn: 'Focus manually on a bright star', detail: '实时取景放大 10 倍，把星点调到最小最亮；用胶带固定对焦环。', detailEn: 'Magnify live view tenfold and minimise the star image; tape the focus ring.' },
        { title: '试拍并检查直方图', titleEn: 'Take a test frame and read the histogram', detail: '先按推荐参数拍 1 张，放大检查星点是否拖线、前景是否死黑、高光是否溢出。', detailEn: 'Shoot one frame, then magnify to check trailing, crushed foreground and clipped highlights.' },
        { title: '确定曝光并连续拍摄', titleEn: 'Lock exposure and shoot a sequence', detail: '同一参数连拍 10—20 张用于叠加；如拍延时，使用间隔计时器保持稳定节奏。', detailEn: 'Capture 10–20 identical frames for stacking; use an intervalometer for a timelapse.' },
        { title: '补拍地景与暗场', titleEn: 'Capture foreground and calibration frames', detail: '蓝调时刻补拍地景；收工前盖镜头拍暗场，便于后期降噪。', detailEn: 'Shoot the foreground at blue hour and dark frames with the lens capped for noise reduction.' },
        { title: '现场备份', titleEn: 'Back up on site', detail: '不要把整夜素材只留在一张卡上；能备份就备份，不能则停止格式化。', detailEn: 'Do not leave a whole night on one card; back up when possible and never format in the field.' }
      ],
      methods: [
        { name: '单张高感长曝', nameEn: 'Single high-ISO exposure', effect: '流程最快，适合先确认构图；噪点明显，暗部细节少。', effectEn: 'Fastest workflow for confirming composition, but noisy with limited shadow detail.', tradeoff: '提高 ISO 会放大噪点，延长快门会拖线；需在两者间取舍。', tradeoffEn: 'Higher ISO adds noise; longer shutter causes trailing—balance the two.' },
        { name: '多张叠加', nameEn: 'Multi-frame stacking', effect: '星点更干净、银河尘埃带更清晰，噪点显著下降。', effectEn: 'Cleaner stars and dust lanes with much lower noise.', tradeoff: '需要后期对齐与叠加，云层移动会造成边缘错位。', tradeoffEn: 'Requires alignment and stacking; moving cloud causes edge misalignment.' },
        { name: '赤道仪跟踪', nameEn: 'Equatorial tracking', effect: '可长时间曝光，星点圆、信号强，适合长焦细节。', effectEn: 'Long exposures with round stars and strong signal, ideal for telephoto detail.', tradeoff: '需对极轴、增加重量与成本；地景会拖影，需要单独拍摄合成。', tradeoffEn: 'Polar alignment, weight and cost; the landscape blurs and must be shot separately.' },
        { name: '全景拼接', nameEn: 'Panorama mosaic', effect: '容纳整条银河拱桥，分辨率高，适合大幅输出。', effectEn: 'Fits the full arch with high resolution for large prints.', tradeoff: '拍摄与后期耗时，拼接误差和亮度差需要仔细处理。', tradeoffEn: 'Time-consuming capture and stitching; seams and brightness differences need care.' }
      ],
      post: ['在 RAW 处理器中校正镜头配置文件与色差', '用降噪与叠加软件对齐多帧，避免过度涂抹星点', '分离天空与地景，分别调整曝光、对比与色温', '控制高光与暗部，保留银河尘埃带层次', '输出前检查星点圆形、拼接缝与色彩断层', '导出 sRGB JPEG 并保留原始 RAW'],
      postEn: ['Apply lens profile and chromatic-aberration correction in RAW', 'Align and stack frames without smearing stars', 'Separate sky and foreground for exposure, contrast and colour temperature', 'Protect highlights and shadows while retaining dust-lane structure', 'Check star roundness, seams and banding before export', 'Export sRGB JPEG while retaining original RAW'],
      mistakes: ['只追求高 ISO，导致银河亮但噪点淹没细节', '对焦停在无穷远刻度而非实际星点', '忽视月光与光害方向，拍到灰白天空', '前景全黑，画面失去空间感', '把不同夜晚的天空与地景合成却不说明'],
      mistakesEn: ['Chasing high ISO until noise overwhelms detail', 'Relying on the infinity mark instead of actual star focus', 'Ignoring moonlight and skyglow direction', 'Leaving the foreground completely black', 'Blending sky and landscape from different nights without disclosure'],
      safety: ['夜间不独自进入无人区，告知他人行程', '高原注意缺氧、低温和天气突变', '远离悬崖、河道、潮间带与落石区', '使用红光并遵守保护区与当地规定', '不留垃圾，不打扰野生动物'],
      safetyEn: ['Do not enter remote areas alone at night; share your plan', 'At altitude, watch hypoxia, cold and rapid weather change', 'Stay away from cliffs, channels, tidal zones and rockfall', 'Use red light and follow reserve rules', 'Leave no trace and do not disturb wildlife'],
      sources: ['International Dark-Sky Association', 'NPF rule · astronomical photography practice', 'Lonely Speck tutorials']
    },
    {
      id: 'milky-way-locations', title: '银河机位与地貌图鉴', titleEn: 'Milky Way locations and landform atlas',
      subtitle: '同一片银河，在不同地貌上会讲出完全不同的故事', subtitleEn: 'One Milky Way, a different story on every landform',
      difficulty: '入门至进阶', difficultyEn: 'Beginner to intermediate',
      bestTime: '先确认银心方位与高度，再按地貌选择拍摄时刻：拱桥需要低银心，竖直银河需要较高银心。', bestTimeEn: 'Confirm core azimuth and altitude first: an arch needs a low core, a vertical band a higher core.',
      location: '点位不是固定答案。用光害图、云量、月相、地形图和道路情况自行判断；同一坐标在不同季节、天气与潮汐下完全不同。以下为地貌类型与代表区域，出发前必须重新核实准入与安全。', locationEn: 'Locations are not fixed answers. Judge with light-pollution maps, cloud, Moon, terrain and road conditions; the same coordinate changes with season, weather and tide. These are landform types and representative regions—verify access and safety before travelling.',
      recommendedSites: [
        { name: '沙丘地貌：甘肃敦煌、内蒙古巴丹吉林', nameEn: 'Dunes: Dunhuang, Badain Jaran', region: '中国西北', regionEn: 'Northwest China', why: '沙脊曲线可当前景引导线，低机位能拍出银河从沙丘后升起的层次。', whyEn: 'Dune ridges lead the eye; low angles layer the Milky Way behind the crest.', cautions: '夜间方向感差、流沙与车辆陷沙、保护区禁入、昼夜温差极大；必须结伴并带定位设备。', cautionsEn: 'Poor night navigation, shifting sand, reserve closures and extreme temperature swings; go with others and carry navigation.' },
        { name: '盐湖与镜面：青海茶卡、察尔汗', nameEn: 'Salt flats: Chaka, Qarhan', region: '青海', regionEn: 'Qinghai', why: '薄水层形成倒影，可获得对称银河；盐壳纹理提供前景。', whyEn: 'A thin water layer creates symmetrical reflections and salt textures provide foreground.', cautions: '盐壳脆弱、禁止驶入核心区、卤水腐蚀鞋与器材、夜间迷路风险高。', cautionsEn: 'Fragile crust, no driving in core zones, corrosive brine and high risk of disorientation.' },
        { name: '雅丹与戈壁：新疆乌尔禾、甘肃雅丹', nameEn: 'Yardang and gobi: Urho, Gansu yardangs', region: '新疆、甘肃', regionEn: 'Xinjiang, Gansu', why: '风蚀土丘轮廓奇特，适合剪影与长焦压缩。', whyEn: 'Eroded mounds make distinctive silhouettes and suit telephoto compression.', cautions: '地貌松软易塌、夜间强风、无信号；不要攀爬未开放土丘。', cautionsEn: 'Loose, collapsing ground, strong wind and no signal; do not climb closed formations.' },
        { name: '高山与雪峰：川西、喜马拉雅边缘', nameEn: 'Alpine peaks: western Sichuan, Himalayan margins', region: '西南高原', regionEn: 'Southwest plateau', why: '雪峰反光与银河冷暖对比强，长焦可拍银河悬于峰顶。', whyEn: 'Snow reflects starlight, contrasting with the warm core; telephoto can place the core above a summit.', cautions: '高反、低温、落石、冰川裂缝与天气突变；只在安全观景点活动。', cautionsEn: 'Altitude sickness, cold, rockfall, crevasses and sudden weather; stay at safe viewpoints.' },
        { name: '喀斯特峰林：广西桂林、贵州万峰林', nameEn: 'Karst peaks: Guilin, Wanfenglin', region: '华南、西南', regionEn: 'South and southwest China', why: '峰林层层叠叠，适合中焦段压缩出“银河落在群峰之后”的画面。', whyEn: 'Layered peaks suit medium focal lengths, placing the Milky Way behind ridges.', cautions: '湿气重易结露、山路湿滑、蛇虫与农田边界；尊重村民与作物。', cautionsEn: 'Heavy dew, slippery trails, wildlife and farmland boundaries; respect residents and crops.' },
        { name: '海岸与海蚀柱：福建平潭、广东南澳', nameEn: 'Coast and sea stacks: Pingtan, Nan’ao', region: '东南沿海', regionEn: 'Southeast coast', why: '海平线干净，礁石与灯塔提供孤立前景，银河升起方向直观。', whyEn: 'A clean sea horizon and isolated rocks or lighthouses make the rising direction obvious.', cautions: '潮汐涨落、湿滑礁石、盐雾腐蚀、台风季；必须查潮汐并留撤离时间。', cautionsEn: 'Tides, slippery rocks, salt corrosion and typhoon season; check tides and keep an exit window.' },
        { name: '草原与孤树：内蒙古乌兰布统、锡林郭勒', nameEn: 'Grassland and lone trees: Ulan Butong, Xilingol', region: '内蒙古', regionEn: 'Inner Mongolia', why: '开阔地平线与孤树形成极简构图，适合银河拱桥。', whyEn: 'Open horizons and lone trees make minimal compositions for the arch.', cautions: '夜间放牧与车辆、草场产权、雷雨与低温；不要碾压草场。', cautionsEn: 'Livestock and vehicles at night, land ownership, storms and cold; never drive on grassland.' },
        { name: '古建与天文台：南京紫金山、北京古观象台周边', nameEn: 'Historic sites and observatories', region: '城市边缘', regionEn: 'City fringe', why: '用建筑轮廓连接天文史，适合教学与城市星空创作。', whyEn: 'Architectural silhouettes connect astronomical history, ideal for teaching and urban work.', cautions: '城市光害强，需短曝叠加与低期待；遵守场地夜间管理与拍摄许可。', cautionsEn: 'Strong skyglow demands short stacked frames and realistic expectations; follow night-access rules and permits.' }
      ],
      equipment: equipment('广角至中焦镜头（14–85 mm）'),
      preparation: ['在地图上标出机位、停车点、撤离路线与最近医疗点', '查潮汐、封山、防火期与保护区规定', '用光害图比较天顶亮度，不只看“黑”', '先确定银河方向，再决定用广角拱桥还是中焦压缩', '准备头灯、反光标识与保暖，告知同伴集合时间'],
      preparationEn: ['Mark the exact spot, parking, exit and nearest medical help on a map', 'Check tides, closures, fire bans and reserve rules', 'Compare zenith brightness on light-pollution maps, not just “darkness”', 'Decide wide arch or medium telephoto after checking the core direction', 'Bring headlamp, reflective markers, warmth and a meeting time'],
      settings: [
        { scenario: '沙丘低机位银河', scenarioEn: 'Low-angle Milky Way over dunes', aperture: 'f/2.8', shutter: '15 s', iso: '3200', focus: '亮星手动', whiteBalance: '4000 K', format: 'RAW', notes: '让沙脊占据下三分之一，避免前景全黑。', notesEn: 'Let the crest fill the lower third and avoid a black foreground.' },
        { scenario: '盐湖倒影对称构图', scenarioEn: 'Salt-flat reflection', aperture: 'f/4', shutter: '20 s', iso: '3200', focus: '对焦亮星后保持', whiteBalance: '4000 K', format: 'RAW', notes: '无风时倒影最完整；有风可延长曝光换取柔和反射。', notesEn: 'Calm air gives the clearest reflection; wind allows longer exposure for a softer mirror.' },
        { scenario: '长焦银河悬峰', scenarioEn: 'Telephoto core above a peak', aperture: 'f/2.8–f/4', shutter: '30–60 s（跟踪）', iso: '800–1600', focus: '实时取景', whiteBalance: '固定', format: 'RAW', notes: '必须跟踪或多张短曝叠加，否则星点拖线。', notesEn: 'Tracking or many short frames is essential to avoid trailing.' },
        { scenario: '喀斯特群峰压缩', scenarioEn: 'Compressed karst layers', aperture: 'f/4', shutter: '20 s', iso: '3200', focus: '中景超焦距', whiteBalance: '4200 K', format: 'RAW', notes: '中焦 50–85 mm 可压出层叠山脊，但需更短曝光。', notesEn: '50–85 mm layers ridges but demands shorter exposures.' },
        { scenario: '海岸孤石前景', scenarioEn: 'Coastal sea-stack foreground', aperture: 'f/2.8', shutter: '10–15 s', iso: '3200', focus: '亮星', whiteBalance: '4000 K', format: 'RAW', notes: '留出潮水安全距离，用低机位让礁石与银河错开。', notesEn: 'Keep clear of the tide and offset rock and core at a low angle.' }
      ],
      steps: [
        { title: '先定地貌，再定机位', titleEn: 'Choose landform, then position', detail: '不同地貌决定焦段与构图：沙丘用低机位引导线，盐湖用对称，峰林用压缩，海岸用孤立前景。', detailEn: 'Landform determines focal length and composition: low dunes for leading lines, salt flats for symmetry, karst for compression, coast for isolation.' },
        { title: '白天走完整个机位', titleEn: 'Walk the location in daylight', detail: '确认脚下是否稳固、是否有暗沟与陡坎、潮水能到哪里，并拍一张手机参考图。', detailEn: 'Check footing, hidden channels, ledges and the tide line, and take a phone reference image.' },
        { title: '用星图对齐银河', titleEn: 'Align with a sky app', detail: '站在机位看银心方位与高度，决定是等它升起、还是换构图。', detailEn: 'From the exact spot, check core azimuth and altitude to decide whether to wait or reframe.' },
        { title: '建立前景与天空的分层曝光', titleEn: 'Expose sky and foreground separately', detail: '蓝调时刻先拍地景，天黑后再拍银河；保持机位不动，方便后期对齐。', detailEn: 'Shoot the land at blue hour and the sky after dark from the same position for later alignment.' },
        { title: '连续拍摄并检查边缘', titleEn: 'Shoot a sequence and check corners', detail: '超广角边缘星点容易拉伸，收一档光圈并放大四角检查。', detailEn: 'Ultra-wide corners stretch; stop down and inspect all four corners.' },
        { title: '记录机位与参数', titleEn: 'Record position and settings', detail: '拍一张含地标的参考图并记下坐标，方便复拍与分享真实信息。', detailEn: 'Capture a landmark reference and record coordinates for repeat visits and honest sharing.' }
      ],
      methods: [
        { name: '拱桥全景', nameEn: 'Arch panorama', effect: '银河像桥横跨地貌，空间感最强。', effectEn: 'The Milky Way bridges the landform with maximum spatial impact.', tradeoff: '需要拼接、耗时，低银心季节才成立。', tradeoffEn: 'Requires stitching, time and a season with a low core.' },
        { name: '中焦压缩', nameEn: 'Medium-telephoto compression', effect: '让银河看起来更贴近山峰或建筑，细节更集中。', effectEn: 'Makes the core appear closer to peaks or buildings with concentrated detail.', tradeoff: '视野窄、曝光需更短或跟踪，构图容错低。', tradeoffEn: 'Narrow field, shorter exposure or tracking, and little framing tolerance.' },
        { name: '倒影对称', nameEn: 'Reflection symmetry', effect: '水面复制银河，画面安静、仪式感强。', effectEn: 'Water doubles the core for a calm, ceremonial image.', tradeoff: '依赖无风薄水，盐湖与潮间带风险高。', tradeoffEn: 'Depends on calm shallow water and carries salt-flat or tidal risk.' },
        { name: '剪影极简', nameEn: 'Minimal silhouette', effect: '孤树、孤石或建筑成为唯一前景，画面干净。', effectEn: 'A lone tree, rock or building becomes the sole foreground for a clean image.', tradeoff: '前景过黑会失去细节，需要补光或蓝调合成。', tradeoffEn: 'Too dark a foreground loses detail; use fill light or a blue-hour blend.' }
      ],
      post: ['先统一同一机位各帧的白平衡与曝光', '拼接前校正镜头畸变与暗角', '天空与地景分层处理，避免地景过亮失真', '保留银河尘埃带对比，不要全局提亮', '检查拼接缝、星点重复与地景错位', '在说明中标注合成与拍摄地点，不伪造现场'],
      postEn: ['Normalise white balance and exposure across frames from one position', 'Correct distortion and vignetting before stitching', 'Process sky and land separately to avoid an unrealistically bright foreground', 'Preserve dust-lane contrast instead of global brightening', 'Check seams, duplicated stars and foreground misalignment', 'Disclose composites and locations; never fabricate the scene'],
      mistakes: ['照搬网红机位，却不核实季节与银河方位', '把不同夜晚的天空和地景硬合成且不说明', '盐湖或海岸忽视潮汐与卤水腐蚀', '为前景打强光，破坏夜空氛围', '在保护区或私人土地擅自进入'],
      mistakesEn: ['Copying viral locations without checking season and core direction', 'Blending different nights and hiding the composite', 'Ignoring tides and brine on salt flats or coasts', 'Blasting the foreground with light and killing the night mood', 'Entering reserves or private land without permission'],
      safety: ['任何机位都先确认撤离路线与信号覆盖', '高原、沙漠、海岸必须结伴并告知行程', '不踩踏盐壳、沙丘结皮与农作物', '遵守防火、保护区和夜间封闭规定', '天气突变立即撤离，不为照片冒险'],
      safetyEn: ['Confirm an exit route and signal coverage at every location', 'Use companions and share plans on plateau, desert and coast', 'Do not trample salt crust, dune biofilm or crops', 'Follow fire bans, reserve rules and night closures', 'Leave immediately when weather turns; no photograph is worth the risk'],
      sources: ['International Dark-Sky Association', 'Local park and reserve access notices', 'Dark site planning practice']
    }
  ];
})();
