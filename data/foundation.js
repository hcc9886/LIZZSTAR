/* 四季认星、世界文化、深空入门与阅读注释。 */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};
  C.cultures = [
    {
      id: 'china', name: '中国', nameEn: 'China', region: '东亚 · 星官与授时传统', regionEn: 'East Asia · Asterisms and timekeeping',
      title: '星官织成的秩序、田园与情感', titleEn: 'Order, agriculture and emotion woven into asterisms',
      subtitle: '三垣、四象、二十八宿，以及不断演变的民间星空叙事', subtitleEn: 'The Three Enclosures, Four Symbols, Twenty-Eight Mansions and evolving folk traditions',
      story: '中国传统天文学以星官组织天空，形成三垣、二十八宿等框架。北斗用于辨向与察时，亮星也进入诗歌、历法与民间故事。牵牛与织女隔银河相望的意象来自真实星空，又在长期文学传播中获得丰富情感。', storyEn: 'Chinese astronomical traditions organised the sky into asterisms, including the Three Enclosures and Twenty-Eight Mansions. The Northern Dipper supported direction and seasonal timekeeping, while bright stars entered poetry, calendars and folk narratives. The Cowherd and Weaver Girl imagery is rooted in the real sky and enriched by centuries of literature.',
      meaning: '星空与农业、时间制度、政治秩序和人间情感相互映照。阅读时应区分天文观测、制度安排与文学想象。', meaningEn: 'The sky connects agriculture, time systems, political order and human emotion. Observation, institutions and literary imagination should be read as related but distinct layers.',
      counterparts: ['牛郎星＝河鼓二', '织女星＝织女一', '参宿与猎户座部分区域重合', '北斗是大熊座内星群'], counterpartsEn: ['Altair = Hegu II', 'Vega = Zhinü I', 'Shen overlaps parts of Orion', 'The Northern Dipper is an asterism in Ursa Major'],
      note: '中国地域辽阔、历史漫长，不同时代与地方传统并不相同。本页是代表性入门摘要。', noteEn: 'China encompasses diverse regions and long historical change. This is a representative introduction, not a single universal account.', sources: ['《史记·天官书》', '《步天歌》', '中国天文学会']
    },
    {
      id: 'greece', name: '古希腊', nameEn: 'Ancient Greece', region: '地中海 · 神话与星座图像', regionEn: 'Mediterranean · Myth and constellation figures',
      title: '英雄、动物与神祇构成的天球剧场', titleEn: 'A celestial theatre of heroes, animals and deities',
      subtitle: '从口头传统到希腊化天文学，再到现代星座名称', subtitleEn: 'From oral traditions and Hellenistic astronomy to modern names',
      story: '许多现代西方星座图像继承希腊、希腊化及后续拉丁传统。猎户、天蝎、双子和天琴被赋予神话角色，但不同作者与时代留下不同版本。托勒密星表影响深远，今日星座边界则属于现代天文学。', storyEn: 'Many modern Western constellation figures descend from Greek, Hellenistic and later Latin traditions. Orion, Scorpius, Gemini and Lyra carry mythological roles, but authors and periods preserve different versions. Ptolemy’s catalogue was influential; modern boundaries belong to contemporary astronomy.',
      meaning: '神话使星群成为易记图像，科学定位则使用坐标、边界与星表。两种阅读可以相互启发，却不互相替代。', meaningEn: 'Myth makes patterns memorable, while scientific location uses coordinates, boundaries and catalogues. The two perspectives can enrich but never replace one another.',
      counterparts: ['猎户＝猎人图像', '双子＝Castor 与 Pollux', '天琴＝里拉琴', '天蝎与猎户神话'], counterpartsEn: ['Orion as a hunter', 'Castor and Pollux in Gemini', 'Lyra as a lyre', 'Scorpius in Orion traditions'],
      note: '“古希腊传统”不是单一口径，具体故事应注明文本与时代。', noteEn: 'There is no single ancient Greek account; individual stories require textual and historical context.', sources: ['Ptolemy, Almagest', 'IAU Constellations']
    },
    {
      id: 'egypt', name: '古埃及', nameEn: 'Ancient Egypt', region: '东北非 · 尼罗河、历法与永恒星空', regionEn: 'Northeast Africa · The Nile, calendars and imperishable stars',
      title: '天狼偕日升与尼罗河的时间节奏', titleEn: 'Sirius, the Nile and the rhythm of time',
      subtitle: 'Sopdet、Sah 和“不朽之星”的宗教与历法意义', subtitleEn: 'Sopdet, Sah and the religious and calendrical meaning of circumpolar stars',
      story: '古埃及将天狼星与女神 Sopdet 相联，其偕日升在特定历史时期接近尼罗河泛滥季，并参与历法安排。猎户区域常与 Sah 相联，北天拱极星则被称为“不朽之星”。这些概念随王朝和文本而变化。', storyEn: 'Ancient Egyptians associated Sirius with Sopdet. Its heliacal rising occurred near the Nile flood season in particular periods and informed calendrical traditions. Parts of Orion were associated with Sah, while northern circumpolar stars were called “imperishable”. Meanings changed across dynasties and texts.',
      meaning: '恒星同时是可观察自然对象、农业时间线索和宗教宇宙观的一部分。', meaningEn: 'Stars were observable natural objects, agricultural temporal markers and parts of a religious cosmos at once.',
      counterparts: ['Sopdet＝天狼星', 'Sah＝猎户区域相关星群', '拱极星＝不朽之星'], counterpartsEn: ['Sopdet = Sirius', 'Sah = stars associated with Orion', 'Circumpolar stars = imperishable stars'],
      note: '偕日升日期随地点和历史时期改变，不能用现代固定日期概括全部古埃及历史。', noteEn: 'Heliacal rising dates vary with place and period; no modern fixed date describes all ancient Egyptian history.', sources: ['Otto Neugebauer, Ancient Egyptian Astronomy', 'British Museum collection']
    },
    {
      id: 'mesopotamia', name: '美索不达米亚', nameEn: 'Mesopotamia', region: '两河流域 · 星表、征兆与历法', regionEn: 'Mesopotamia · Catalogues, omens and calendars',
      title: '把周期写进星表的早期天文学', titleEn: 'Early astronomy written into cycles and catalogues',
      subtitle: 'MUL.APIN、黄道传统与系统的天象记录', subtitleEn: 'MUL.APIN, zodiacal traditions and systematic records',
      story: '巴比伦等地区留下星表、观测日记与数学天文学成果。MUL.APIN 汇编星群、偕日升和季节知识，后续黄道传统影响希腊化天文学。天象用于历法、王权与占卜，不妨碍其中包含精细而持续的观测。', storyEn: 'Babylonian and related traditions left catalogues, diaries and mathematical astronomy. MUL.APIN compiled asterisms, heliacal risings and seasonal knowledge; later zodiacal traditions influenced Hellenistic astronomy. Celestial omens coexisted with precise, sustained observation.',
      meaning: '天空是时间与秩序的尺度，也被赋予政治和宗教意义。现代科学继承部分黄道与星名传统，却不采用占卜作为证据方法。', meaningEn: 'The sky measured time and order while carrying political and religious meanings. Modern science inherited parts of these traditions but not divination as an evidential method.',
      counterparts: ['MUL.APIN＝重要天文汇编', '黄道星群＋后续黄道传统', '数学方法用于周期预测'], counterpartsEn: ['MUL.APIN as a major compilation', 'Zodiacal asterisms and later traditions', 'Mathematical methods for cycles'],
      note: '古代星群与现代星座之间存在继承与变化，不能逐一画上确定等号。', noteEn: 'Ancient asterisms and modern constellations share histories but cannot always be mapped one-to-one.', sources: ['MUL.APIN', 'British Museum, Babylonian astronomy']
    },
    {
      id: 'maya', name: '玛雅', nameEn: 'Maya traditions', region: '中美洲 · 金星周期与多重历法', regionEn: 'Mesoamerica · Venus cycles and interlocking calendars',
      title: '在历法与建筑之间追踪天体周期', titleEn: 'Tracking celestial cycles through calendars and architecture',
      subtitle: '以金星、太阳和历法为代表的中美洲天文传统', subtitleEn: 'Venus, the Sun and calendars in Mesoamerican traditions',
      story: '玛雅天文传统重视太阳、金星、月亮与历法周期。《德累斯顿抄本》等资料保存了金星周期知识，一些建筑与聚落呈现天文方向性。不同玛雅社群拥有各自星群解释，现存材料不足以支持一套统一的“玛雅星座表”。', storyEn: 'Maya astronomical traditions followed the Sun, Venus, Moon and calendrical cycles. Sources such as the Dresden Codex preserve Venus tables, and some settlements display astronomical alignments. Communities held distinct stellar traditions; surviving evidence does not support one universal Maya constellation chart.',
      meaning: '天体周期连接历法、农业、仪式与王权叙事，需要结合抄本、铭文、考古与当代社群来理解。', meaningEn: 'Celestial cycles linked calendars, agriculture, ritual and dynastic narratives. Codices, inscriptions, archaeology and living communities must be read together.',
      counterparts: ['金星周期＝重要观测对象', '昴星团＝部分地区季节标志', '建筑方向＝部分遗址的天文关系'], counterpartsEn: ['Venus cycles as a key subject', 'Pleiades as a seasonal marker in some regions', 'Astronomical alignments at selected sites'],
      note: '玛雅文明包含多地区、多时期与多语言传统，本页避免无来源的精确对应表。', noteEn: 'Maya traditions span regions, periods and languages. Unsupported one-to-one constellation tables are deliberately avoided.', sources: ['Dresden Codex', 'Anthony Aveni, Skywatchers']
    },
    {
      id: 'polynesia', name: '波利尼西亚', nameEn: 'Polynesia', region: '太平洋 · 星罗盘与远洋导航', regionEn: 'Pacific · Star compasses and ocean navigation',
      title: '用升起与落下的星星阅读航路', titleEn: 'Reading ocean routes through rising and setting stars',
      subtitle: '方向、季节、海流与星辰共同构成的导航知识', subtitleEn: 'Navigation through direction, season, swell and stars',
      story: '波利尼西亚导航者综合恒星升落方位、太阳、海流、风和鸟类等线索进行远洋航行。不同岛屿的星罗盘和教学体系并不相同。昴星团在多个太平洋传统中与季节或新年相关，例如毛利文化中的 Matariki。', storyEn: 'Polynesian navigators combine rising and setting stars with the Sun, ocean swells, winds and birds. Star compasses and teaching systems vary among islands. The Pleiades carry seasonal or new-year meanings in several Pacific traditions, including Matariki in Māori culture.',
      meaning: '星星是整体环境与航海知识的一部分，导航强调观察、记忆、经验和师徒传承。', meaningEn: 'Stars belong to a wider body of environmental and navigational knowledge based on observation, memory, experience and teaching.',
      counterparts: ['亮星升落点＝航向参考', 'Matariki＝毛利昴星团传统', '南十字＝部分南方海域定向线索'], counterpartsEn: ['Rising and setting points as course references', 'Matariki and the Pleiades', 'Southern Cross as one southern directional clue'],
      note: '太平洋各岛屿和族群拥有不同知识体系，应以当地传统和传承者叙述为准。', noteEn: 'Pacific peoples hold distinct knowledge systems; local traditions and knowledge holders are the appropriate authorities.', sources: ['Polynesian Voyaging Society', 'Te Ara · Matariki']
    }
  ];

  const makeDiagram = (stars, lines) => ({ stars, lines });
  C.seasons = {
    spring: {
      name: '春季', nameEn: 'Spring', months: '3月—5月', monthsEn: 'March–May', subtitle: '沿北斗斗柄画一条春季大曲线', subtitleEn: 'Follow the Dipper’s handle into the Spring Arc',
      description: '从北斗七星和大角星开始，沿斗柄弧线延伸到大角，再到角宿一；南方用狮子座镰刀与三角形复核。', descriptionEn: 'Begin with the Northern Dipper and follow its handle to Arcturus and then Spica. Confirm with Leo’s Sickle and eastern triangle.',
      targets: [
        { name: '北斗七星', nameEn: 'Northern Dipper', direction: '北天高空', directionEn: 'High in the north', feature: '斗柄弯曲、斗口呈四边形，春季晚上位置较高。', featureEn: 'A curved handle and bowl sit high on spring evenings.', anchor: '天枢、天璇与摇光', anchorEn: 'Dubhe, Merak and Alkaid' },
        { name: '牧夫座与室女座', nameEn: 'Boötes and Virgo', direction: '东南至南方', directionEn: 'Southeast to south', feature: '大角偏橙，角宿一偏蓝白，沿春季大曲线排列。', featureEn: 'Orange Arcturus and blue-white Spica define the Spring Arc.', anchor: '大角星 → 角宿一', anchorEn: 'Arcturus → Spica' },
        { name: '狮子座', nameEn: 'Leo', direction: '南方', directionEn: 'South', feature: '头部像反问号，轩辕十四在底部，东侧有三角形。', featureEn: 'Regulus anchors the Sickle; a triangle marks the hindquarters.', anchor: '轩辕十四、五帝座一', anchorEn: 'Regulus and Denebola' }
      ],
      diagram: makeDiagram([{ id: 'alkaid', name: '摇光', nameEn: 'Alkaid', x: 55, y: 24, major: true }, { id: 'mizar', name: '开阳', nameEn: 'Mizar', x: 48, y: 27 }, { id: 'alioth', name: '玉衡', nameEn: 'Alioth', x: 41, y: 31 }, { id: 'arcturus', name: '大角星', nameEn: 'Arcturus', x: 62, y: 59, major: true }, { id: 'spica', name: '角宿一', nameEn: 'Spica', x: 44, y: 83, major: true }, { id: 'regulus', name: '轩辕十四', nameEn: 'Regulus', x: 79, y: 73, major: true }], [['mizar', 'alioth'], ['alioth', 'arcturus'], ['arcturus', 'spica']]),
      tips: ['先画弧线再找星座，不要直接在大片暗星中寻找狮子。', '大角的橙色与角宿一的蓝白色可作为复核线索。'], tipsEn: ['Trace the arc before seeking Leo among fainter stars.', 'Use Arcturus’s orange hue and Spica’s blue-white light as checks.'],
      timeGuides: { '20': '日落后先从东方至东南寻找大角，北斗位于东北至北天较高处。', '22': '大角与狮子通常更利于在南方观察，北斗位于北天高处。', '24': '星空整体向西移动，狮子和大角偏南至西南。' }, timeGuidesEn: { '20': 'Look east to southeast for Arcturus; the Dipper is high in the northeast.', '22': 'Arcturus and Leo favour the south, with the Dipper high in the north.', '24': 'The sky shifts westward; Leo and Arcturus move south to southwest.' }
    },
    summer: {
      name: '夏季', nameEn: 'Summer', months: '6月—8月', monthsEn: 'June–August', subtitle: '用夏季大三角横跨银河寻找路标', subtitleEn: 'Use the Summer Triangle as a signpost across the Milky Way',
      description: '织女星、牛郎星和天津四组成夏季大三角。确认后寻找天鹅北十字、天琴小四边形与南方低空红色的天蝎座。', descriptionEn: 'Vega, Altair and Deneb form the Summer Triangle. Use it to find the Northern Cross, Lyra’s small parallelogram and red Antares low in the south.',
      targets: [
        { name: '夏季大三角', nameEn: 'Summer Triangle', direction: '东南至天顶附近', directionEn: 'Southeast toward zenith', feature: '织女最亮，牛郎较南，天津四靠近银河，三颗星跨距很大。', featureEn: 'Vega is brightest, Altair farther south and Deneb near the Milky Way.', anchor: '织女星、牛郎星、天津四', anchorEn: 'Vega, Altair and Deneb' },
        { name: '天蝎座', nameEn: 'Scorpius', direction: '南方低空', directionEn: 'Low in the south', feature: '心宿二明显发红，长尾弯成 S 形。', featureEn: 'Red Antares and a curved S-shaped tail stand out.', anchor: '心宿二与弯曲尾钩', anchorEn: 'Antares and the curved tail' },
        { name: '天鹅座与天琴座', nameEn: 'Cygnus and Lyra', direction: '东方高空', directionEn: 'High in the east', feature: '北十字以天津四为顶端，织女星旁有小平行四边形。', featureEn: 'Deneb tops the Northern Cross; Vega sits beside Lyra’s parallelogram.', anchor: '天津四与织女星', anchorEn: 'Deneb and Vega' }
      ],
      diagram: makeDiagram([{ id: 'vega', name: '织女星', nameEn: 'Vega', x: 31, y: 18, major: true }, { id: 'deneb', name: '天津四', nameEn: 'Deneb', x: 72, y: 24, major: true }, { id: 'altair', name: '牛郎星', nameEn: 'Altair', x: 44, y: 78, major: true }, { id: 'antares', name: '心宿二', nameEn: 'Antares', x: 14, y: 66, major: true }], [['vega', 'deneb'], ['deneb', 'altair'], ['altair', 'vega']]),
      tips: ['大三角很大，不要把三颗挤在一起的小星群误认为它。', '银河可见度受光害和月相影响，看不到银河也能用亮星认星座。'], tipsEn: ['The triangle is huge; do not mistake a compact trio for it.', 'Light pollution and moonlight affect the Milky Way, but bright stars still work as guides.'],
      timeGuides: { '20': '日落后大三角位于东方至东南高空，天蝎在南方低空。', '22': '大三角接近南天高空，天鹅座十字更完整。', '24': '大三角逐步偏西，天蝎移向西南低空。' }, timeGuidesEn: { '20': 'The Triangle is high in the east to southeast; Scorpius is low in the south.', '22': 'The Triangle nears the southern meridian and the Northern Cross is prominent.', '24': 'The Triangle moves west while Scorpius sinks toward the southwest.' }
    },
    autumn: {
      name: '秋季', nameEn: 'Autumn', months: '9月—11月', monthsEn: 'September–November', subtitle: '在相对空旷的秋夜先找大四边形', subtitleEn: 'Find the Great Square in the relatively open autumn sky',
      description: '先找飞马四边形，北天用仙后座 W 形定位，南方低空寻找北落师门；夏季大三角逐渐移向西方。', descriptionEn: 'Find the Great Square of Pegasus, Cassiopeia’s W in the north and Fomalhaut low in the south as the Summer Triangle moves west.',
      targets: [
        { name: '飞马四边形', nameEn: 'Great Square of Pegasus', direction: '东南至南方', directionEn: 'Southeast to south', feature: '近似正方形，其中娄宿三在现代划分中属于仙女座。', featureEn: 'A large square; Alpheratz now belongs to Andromeda.', anchor: '室宿一、室宿二、壁宿一、壁宿二', anchorEn: 'Markab, Scheat, Algenib and Alpheratz' },
        { name: '仙后座', nameEn: 'Cassiopeia', direction: '东北至北天', directionEn: 'Northeast to north', feature: '五颗主要星组成 W 或 M，朝向随周日运动改变。', featureEn: 'Five stars form a W or M as the sky rotates.', anchor: '王良四、策与阁道星列', anchorEn: 'Schedar, Navi and Ruchbah' },
        { name: '南鱼座', nameEn: 'Piscis Austrinus', direction: '南方低空', directionEn: 'Low in the south', feature: '北落师门在相对空旷区域中较孤立。', featureEn: 'Fomalhaut is isolated in a comparatively sparse region.', anchor: '北落师门', anchorEn: 'Fomalhaut' }
      ],
      diagram: makeDiagram([{ id: 'algenib', name: '壁宿一', nameEn: 'Algenib', x: 31, y: 35, major: true }, { id: 'alpheratz', name: '壁宿二', nameEn: 'Alpheratz', x: 66, y: 30, major: true }, { id: 'scheat', name: '室宿二', nameEn: 'Scheat', x: 70, y: 65, major: true }, { id: 'markab', name: '室宿一', nameEn: 'Markab', x: 29, y: 70, major: true }, { id: 'fomalhaut', name: '北落师门', nameEn: 'Fomalhaut', x: 55, y: 88, major: true }], [['algenib', 'alpheratz'], ['alpheratz', 'scheat'], ['scheat', 'markab'], ['markab', 'algenib']]),
      tips: ['四边形是一组跨星座的认星星群，不是飞马座全部。', '仙后座呈 M 形时仍是同一星座。'], tipsEn: ['The Square is a cross-constellation asterism, not all of Pegasus.', 'Cassiopeia remains the same constellation when its W looks like an M.'],
      timeGuides: { '20': '飞马四边形从东方至东南升起，仙后座在东北方。', '22': '四边形更适合在南方观察，仙后座位于北天较高处。', '24': '飞马四边形偏向西南，冬季亮星开始从东方出现。' }, timeGuidesEn: { '20': 'The Square rises in the east to southeast; Cassiopeia is northeast.', '22': 'The Square favours the south and Cassiopeia climbs in the north.', '24': 'The Square moves southwest as winter stars rise in the east.' }
    },
    winter: {
      name: '冬季', nameEn: 'Winter', months: '12月—2月', monthsEn: 'December–February', subtitle: '猎户腰带是通往冬季亮星网络的中心', subtitleEn: 'Orion’s Belt is the hub of the winter bright-star network',
      description: '先认猎户座腰带和橙红参宿四，再向东南找天狼星；用天狼、南河三、北河三、五车二、毕宿五和参宿七组成冬季大六边形。', descriptionEn: 'Start with Orion’s Belt and orange Betelgeuse, then find Sirius to the southeast. Sirius, Procyon, Pollux, Capella, Aldebaran and Rigel form the Winter Hexagon.',
      targets: [
        { name: '猎户座', nameEn: 'Orion', direction: '东南至南方', directionEn: 'Southeast to south', feature: '腰带三星居中，参宿四橙红、参宿七蓝白。', featureEn: 'Three Belt stars sit between orange Betelgeuse and blue-white Rigel.', anchor: '腰带三星、参宿四、参宿七', anchorEn: 'Belt stars, Betelgeuse and Rigel' },
        { name: '大犬座与金牛座', nameEn: 'Canis Major and Taurus', direction: '南方至西南', directionEn: 'South to southwest', feature: '天狼星极亮，毕宿五偏橙，昴星团是一小把星。', featureEn: 'Sirius is brilliant, Aldebaran orange and the Pleiades compact.', anchor: '天狼星、毕宿五、昴星团', anchorEn: 'Sirius, Aldebaran and the Pleiades' },
        { name: '双子座与小犬座', nameEn: 'Gemini and Canis Minor', direction: '东方至南方高空', directionEn: 'East to high south', feature: '北河二与北河三相邻，南河三明亮。', featureEn: 'Castor and Pollux form a pair; Procyon is another bright anchor.', anchor: '北河三、南河三', anchorEn: 'Pollux and Procyon' }
      ],
      diagram: makeDiagram([{ id: 'betel', name: '参宿四', nameEn: 'Betelgeuse', x: 45, y: 35, major: true }, { id: 'alnilam', name: '参宿二', nameEn: 'Alnilam', x: 50, y: 48, major: true }, { id: 'rigel', name: '参宿七', nameEn: 'Rigel', x: 52, y: 65, major: true }, { id: 'sirius', name: '天狼星', nameEn: 'Sirius', x: 35, y: 88, major: true }, { id: 'procyon', name: '南河三', nameEn: 'Procyon', x: 70, y: 65, major: true }, { id: 'pollux', name: '北河三', nameEn: 'Pollux', x: 84, y: 36, major: true }], [['betel', 'alnilam'], ['alnilam', 'rigel'], ['sirius', 'procyon'], ['procyon', 'pollux']]),
      tips: ['冬季大六边形很大，光害下先确认最亮的几角。', '天狼星低空闪烁和变色常受大气影响。'], tipsEn: ['The Hexagon spans a vast area; start with its brightest corners.', 'Atmospheric turbulence causes much of Sirius’s low-altitude flashing and colour change.'],
      timeGuides: { '20': '猎户从东方至东南升起，金牛座较高，双子在东方逐渐升起。', '22': '猎户与大犬最适合在南方观察，冬季大六边形较完整。', '24': '猎户逐渐移向西南，双子更靠近南方高空。' }, timeGuidesEn: { '20': 'Orion rises in the east to southeast while Taurus is higher and Gemini rises.', '22': 'Orion and Canis Major favour the south; the Winter Hexagon is prominent.', '24': 'Orion moves southwest as Gemini approaches the southern meridian.' }
    }
  };
  C.deepSky = [
    { id: 'M42', name: '猎户座大星云 M42', nameEn: 'Orion Nebula M42', type: '恒星形成区', typeEn: 'Star-forming region', summary: '大质量年轻恒星照亮周围气体。', summaryEn: 'Massive young stars illuminate surrounding gas.', detail: 'M42 是距太阳较近的大质量恒星形成区，发射光谱包含氢等元素发出的特征光。', detailEn: 'M42 is a nearby massive-star-forming region whose emission spectrum includes hydrogen and other elements.', observing: '在猎户腰带下方寻找朦胧光斑，双筒镜可展现更多结构。', observingEn: 'Find the hazy patch below Orion’s Belt; binoculars reveal more structure.', sources: ['NASA M42'] },
    { id: 'M45', name: '昴星团 M45', nameEn: 'Pleiades M45', type: '疏散星团', typeEn: 'Open cluster', summary: '一小把蓝白年轻恒星，也是多文化的季节标志。', summaryEn: 'A compact group of young blue-white stars and a multicultural seasonal marker.', detail: '昴星团成员具有共同起源，蓝色反射星云是尘埃散射恒星光的结果。', detailEn: 'Pleiades members share an origin; blue reflection nebulosity is starlight scattered by dust.', observing: '肉眼常见六七颗较亮成员，双筒镜特别适合观察。', observingEn: 'Six or seven are commonly visible unaided; binoculars are ideal.', sources: ['NASA Pleiades'] },
    { id: 'M31', name: '仙女星系 M31', nameEn: 'Andromeda Galaxy M31', type: '河外星系', typeEn: 'External galaxy', summary: '肉眼可见的邻近大型旋涡星系。', summaryEn: 'A nearby large spiral galaxy visible to the unaided eye.', detail: 'M31 与银河系同为本星系群大型成员，其光抵达我们已旅行约二百多万年。', detailEn: 'M31 and the Milky Way are major Local Group members; its light has travelled for more than two million years.', observing: '在黑暗无月夜寻找仙女座方向的朦胧中央区域。', observingEn: 'On a dark moonless night, seek its hazy central region in Andromeda.', sources: ['NASA M31'] }
  ];
  C.starNames = [];
})();
