(() => {
  'use strict';
  const content = window.LIZZSTAR_CONTENT || (window.LIZZSTAR_CONTENT = {});

  content.spectralTypes = [
    {
      id: 'O', name: 'O 型', nameEn: 'O-type', temperature: '≥ 30,000 K', temperatureEn: '≥ 30,000 K', color: '#9bb8ff', colorName: '蓝白', colorNameEn: 'Blue-white',
      representatives: ['参宿一', '参宿三', '弧矢增二十二'], representativesEn: ['Alnitak', 'Mintaka', 'S Monocerotis'],
      memory: '极热、极亮、寿命短，多出现在年轻的恒星形成区。', memoryEn: 'Extremely hot, luminous and short-lived, often found in young star-forming regions.'
    },
    {
      id: 'B', name: 'B 型', nameEn: 'B-type', temperature: '10,000–30,000 K', temperatureEn: '10,000–30,000 K', color: '#aecbff', colorName: '蓝白', colorNameEn: 'Blue-white',
      representatives: ['天狼星', '参宿七', '角宿一'], representativesEn: ['Sirius', 'Rigel', 'Spica'],
      memory: '比太阳热得多，亮蓝白色恒星常提示年轻星协。', memoryEn: 'Much hotter than the Sun; bright blue-white stars often trace young associations.'
    },
    {
      id: 'A', name: 'A 型', nameEn: 'A-type', temperature: '7,500–10,000 K', temperatureEn: '7,500–10,000 K', color: '#d8e5ff', colorName: '白', colorNameEn: 'White',
      representatives: ['织女星', '牛郎星', '天津四'], representativesEn: ['Vega', 'Altair', 'Deneb'],
      memory: '白色明亮，氢吸收线显著；织女星是熟悉的参照星。', memoryEn: 'White and bright, with strong hydrogen lines; Vega is a familiar reference star.'
    },
    {
      id: 'F', name: 'F 型', nameEn: 'F-type', temperature: '6,000–7,500 K', temperatureEn: '6,000–7,500 K', color: '#fff4e8', colorName: '黄白', colorNameEn: 'Yellow-white',
      representatives: ['南河三', '老人星', '北极星'], representativesEn: ['Procyon', 'Canopus', 'Polaris'],
      memory: '颜色仍接近白，温度和光谱都比太阳更热。', memoryEn: 'Still nearly white, but hotter than the Sun in both temperature and spectral class.'
    },
    {
      id: 'G', name: 'G 型', nameEn: 'G-type', temperature: '5,200–6,000 K', temperatureEn: '5,200–6,000 K', color: '#fff0bd', colorName: '黄', colorNameEn: 'Yellow',
      representatives: ['太阳', '五车二', '天鹅座 16 A'], representativesEn: ['Sun', 'Capella', '16 Cygni A'],
      memory: '太阳属于 G 型；肉眼颜色受大气、亮度和背景影响，并非温度计。', memoryEn: 'The Sun is G-type; naked-eye color also depends on atmosphere, brightness and background.'
    },
    {
      id: 'K', name: 'K 型', nameEn: 'K-type', temperature: '3,700–5,200 K', temperatureEn: '3,700–5,200 K', color: '#ffd18a', colorName: '橙', colorNameEn: 'Orange',
      representatives: ['大角星', '毕宿五', '北河三'], representativesEn: ['Arcturus', 'Aldebaran', 'Pollux'],
      memory: '比太阳凉，常呈橙色；红巨星也可以落在相近光谱型。', memoryEn: 'Cooler than the Sun and often orange; red giants can occupy similar spectral classes.'
    },
    {
      id: 'M', name: 'M 型', nameEn: 'M-type', temperature: '2,400–3,700 K', temperatureEn: '2,400–3,700 K', color: '#ff9c73', colorName: '红', colorNameEn: 'Red',
      representatives: ['参宿四', '心宿二', '米拉'], representativesEn: ['Betelgeuse', 'Antares', 'Mira'],
      memory: '数量很多但较暗；红矮星与红巨星不能仅靠光谱型区分。', memoryEn: 'Numerous but faint; spectral type alone cannot distinguish a red dwarf from a red giant.'
    }
  ];

  content.doubleStars = [
    {
      id: 'sirius-ab', name: '天狼星 A / B', nameEn: 'Sirius A / B', constellationId: 'canis-major', ra: 6.7525, dec: -16.716, magnitude: -1.46, separation: '约 3–11 角秒，随轨道变化', separationEn: 'About 3–11 arcsec, varying with orbit', binocular: false, telescope: '中大口径，需良好视宁度', telescopeEn: 'Medium-large aperture with steady seeing', season: '冬季', seasonEn: 'Winter',
      finding: '先用冬季大三角找到天狼星，再等待大气稳定、降低倍率后尝试分辨。', findingEn: 'Find Sirius in the Winter Triangle, then use moderate power during steady seeing.',
      limitation: '伴星比主星暗得多；城市光害与抖动常使分离失败。', limitationEn: 'The companion is much fainter; city glare and turbulence often prevent splitting.',
      photography: '用长焦或望远镜短曝光多张叠加，先保护主星高光；不要把伴星附近的振铃当成真实分离。', photographyEn: 'Stack short telephoto or telescope exposures while protecting the primary’s highlights; do not mistake sharpening halos for a real companion.'
    },
    {
      id: 'mizar-alcor', name: '开阳与辅', nameEn: 'Mizar & Alcor', constellationId: 'ursa-major', ra: 13.3987, dec: 54.925, magnitude: 2.23, separation: '约 12 角分', separationEn: 'About 12 arcmin', binocular: true, telescope: '双筒可分辨；小口径可见开阳本身也是双星', telescopeEn: 'Resolvable in binoculars; a small telescope shows Mizar itself is double', season: '春季', seasonEn: 'Spring',
      finding: '沿北斗斗柄弯曲到开阳，其近旁有一颗较暗的辅星。', findingEn: 'Follow the Dipper handle to Mizar and look for nearby fainter Alcor.',
      limitation: '城市中辅星可能被主星光晕淹没。', limitationEn: 'Urban glare may hide the fainter companion.',
      photography: '双筒夹持或短焦摄影较容易把两颗星纳入同一视野；保持中等曝光，避免主星光晕淹没辅星。', photographyEn: 'Binocular mounting or a short focal length easily includes both stars; use moderate exposure so the primary’s glow does not hide the companion.'
    },
    {
      id: 'albireo', name: '辇道增七', nameEn: 'Albireo', constellationId: 'cygnus', ra: 19.512, dec: 27.96, magnitude: 3.05, separation: '约 34 角秒', separationEn: 'About 34 arcsec', binocular: true, telescope: '双筒或小口径，色彩对比醒目', telescopeEn: 'Binoculars or a small telescope; striking color contrast', season: '夏秋季', seasonEn: 'Summer–autumn',
      finding: '天津四东南方，天鹅座长颈末端；一颗金、一颗蓝。', findingEn: 'At the Swan’s neck southeast of Deneb; one component looks gold, the other blue.',
      limitation: '颜色是视觉对比，不应用作精密恒星温度测量。', limitationEn: 'Color is a visual contrast, not a precision temperature measurement.',
      photography: '中长焦固定拍摄即可记录双星；白平衡以参考星为准，不要过度饱和来“制造”颜色。', photographyEn: 'A fixed medium-telephoto exposure records the pair; set white balance with reference stars and avoid oversaturating the colors.'
    },
    {
      id: 'castor', name: '北河二', nameEn: 'Castor', constellationId: 'gemini', ra: 7.5767, dec: 31.888, magnitude: 1.58, separation: '目视主分离约 4–6 角秒', separationEn: 'Visual pair separation about 4–6 arcsec', binocular: false, telescope: '小至中口径，稳定时较易', telescopeEn: 'Small to medium aperture in steady seeing', season: '冬春季', seasonEn: 'Winter–spring',
      finding: '双子座两颗亮星中偏北的一颗；它实际是多星系统。', findingEn: 'The northern of Gemini’s two bright stars; it is a multiple system.',
      limitation: '更高倍率不一定更好，应先用中等倍率确认分离。', limitationEn: 'More magnification is not always better; start at moderate power.',
      photography: '用中等倍率与稳定跟踪拍摄短视频，再叠加清晰帧；分离失败时先检查视宁度和对焦。', photographyEn: 'Capture short video at moderate power with stable tracking, then stack sharp frames; if the pair does not split, check seeing and focus first.'
    },
    {
      id: 'almach', name: '天大将军一', nameEn: 'Almach', constellationId: 'andromeda', ra: 2.065, dec: 42.33, magnitude: 2.05, separation: '约 10 角秒', separationEn: 'About 10 arcsec', binocular: false, telescope: '小口径可尝试，暗伴星较难', telescopeEn: 'Try with a small telescope; the faint companion is challenging', season: '秋季', seasonEn: 'Autumn',
      finding: '从飞马四边形沿仙女座向南找到仙女座 α，再继续向南。', findingEn: 'Trace south from the Great Square through Andromeda to Alpha Andromedae.',
      limitation: '暗伴星受光晕影响，需要暗天空与耐心。', limitationEn: 'The faint companion needs dark skies and patience.',
      photography: '暗空、跟踪与适度叠加更可靠；先确保主星不过曝，再检查暗伴星是否被降噪抹掉。', photographyEn: 'Dark sky, tracking and modest stacking are more reliable; keep the primary unclipped and check that denoising has not erased the faint companion.'
    },
    {
      id: 'polaris-ab', name: '北极星 A / B', nameEn: 'Polaris A / B', constellationId: 'ursa-minor', ra: 2.5303, dec: 89.264, magnitude: 1.98, separation: '约 18 角秒', separationEn: 'About 18 arcsec', binocular: false, telescope: '中口径较稳妥', telescopeEn: 'Medium aperture is more reliable', season: '全年北半球', seasonEn: 'Year-round in the north',
      finding: '用北斗斗口或仙后座定位北极星，再在稳定大气中尝试分离。', findingEn: 'Locate Polaris with the Dipper or Cassiopeia, then try during steady air.',
      limitation: '北极星也是造父变星，亮度有缓慢变化。', limitationEn: 'Polaris is also a Cepheid variable with a slow brightness change.',
      photography: '北极星区适合星轨摄影，但记录双星需改用跟踪短曝光；两者不要混用同一套参数。', photographyEn: 'The Polaris region suits star trails, but imaging the double needs tracked short exposures; do not reuse one parameter set for both.'
    },
    {
      id: 'antares-b', name: '心宿二与伴星', nameEn: 'Antares & companion', constellationId: 'scorpius', ra: 16.4901, dec: -26.432, magnitude: 1.06, separation: '约 2.5 角秒，随轨道变化', separationEn: 'About 2.5 arcsec, varying with orbit', binocular: false, telescope: '较大口径与极好视宁度', telescopeEn: 'Large aperture and excellent seeing', season: '夏季南天', seasonEn: 'Summer southern sky',
      finding: '先辨认心宿二的红色，再使用足够口径与倍率。', findingEn: 'Identify Antares by its reddish color, then use adequate aperture and power.',
      limitation: '小于 3 角秒的分离对业余设备很苛刻，不能保证成功。', limitationEn: 'Separations under 3 arcsec are demanding and success is not guaranteed.',
      photography: '主星极亮时用短曝光与遮光处理保护高光，再叠加；不要把软件光晕误认为伴星。', photographyEn: 'Use short exposures and glare control to protect the bright primary, then stack; do not mistake software halos for the companion.'
    },
    {
      id: 'xi-bootis', name: '右旗五', nameEn: 'Xi Bootis', constellationId: 'bootes', ra: 14.8538, dec: 19.182, magnitude: 4.55, separation: '约 6 角秒', separationEn: 'About 6 arcsec', binocular: false, telescope: '小口径可尝试', telescopeEn: 'Try with a small telescope', season: '春季', seasonEn: 'Spring',
      finding: '大角星东北方，寻找一对偏黄的双星。', findingEn: 'Northeast of Arcturus, look for a yellowish pair.',
      limitation: '颜色会受个人视觉与器材影响。', limitationEn: 'Perceived colors vary with observer and equipment.',
      photography: '小口径跟踪短曝光即可尝试；颜色只作记录，不据此比较两颗星的精密温度。', photographyEn: 'Try short tracked exposures with a small telescope; record color qualitatively rather than deriving precision temperatures.'
    }
  ];

  content.variableStars = [
    {
      id: 'algol', name: '大陵五', nameEn: 'Algol', constellationId: 'perseus', ra: 3.1362, dec: 40.955, magnitude: 2.1, period: '2.867 天', periodEn: '2.867 days', magnitudeRange: '2.1–3.4 等', magnitudeRangeEn: 'Magnitude 2.1–3.4', equipment: '肉眼或双筒', equipmentEn: 'Naked eye or binoculars', method: '与仙王座 ρ 等邻近参考星比较亮度，连续数晚记录。', methodEn: 'Compare with nearby reference stars such as Rho Persei over several nights.', limitation: '食变极小期短，云和月龄会掩盖变化。', limitationEn: 'Eclipses are brief and can be hidden by clouds or moonlight.',
      photography: '固定机位、曝光与白平衡做时间序列，把参考星一起拍入；不要逐张自动提亮。', photographyEn: 'Use a fixed position, exposure and white balance for a time series that includes comparison stars; avoid per-frame auto-brightening.'
    },
    {
      id: 'mira', name: '米拉', nameEn: 'Mira', constellationId: 'cetus', ra: 2.7185, dec: -2.978, magnitude: 6, period: '约 332 天', periodEn: 'About 332 days', magnitudeRange: '约 2–10 等，变化明显', magnitudeRangeEn: 'Roughly magnitude 2–10, highly variable', equipment: '肉眼至双筒；极暗时需小口径', equipmentEn: 'Naked eye to binoculars; small telescope near minimum', method: '用双筒在鲸鱼座范围内按周期寻找，并以邻近星比较。', methodEn: 'Sweep Cetus with binoculars each cycle and compare with adjacent stars.', limitation: '周期和峰值会变化，不能把一次记录当成固定周期。', limitationEn: 'Period and maxima vary; one cycle is not a permanent timetable.',
      photography: '按星等分档试拍，极暗时延长曝光并保留参考星；用同一套标度比较不同日期。', photographyEn: 'Bracket exposures by magnitude and use longer exposures near minimum while retaining comparison stars; compare dates with one consistent scale.'
    },
    {
      id: 'delta-cephei', name: '造父一', nameEn: 'Delta Cephei', constellationId: 'cepheus', ra: 22.6336, dec: 58.415, magnitude: 4, period: '5.366 天', periodEn: '5.366 days', magnitudeRange: '3.5–4.4 等', magnitudeRangeEn: 'Magnitude 3.5–4.4', equipment: '肉眼或双筒', equipmentEn: 'Naked eye or binoculars', method: '与附近恒星做相对亮度估计，至少记录 3 个夜晚。', methodEn: 'Make relative brightness estimates against nearby stars on at least three nights.', limitation: '星等目视估计通常有约 0.2 等或更大的主观误差。', limitationEn: 'Visual estimates often carry 0.2 magnitude or more observer uncertainty.',
      photography: '用固定视场拍摄目标与多颗参考星，保持曝光一致；测光标定前不要单独拉伸目标。', photographyEn: 'Image the target and several reference stars in a fixed field with consistent exposure; do not stretch the target independently before calibration.'
    },
    {
      id: 'beta-lyrae', name: '渐台二', nameEn: 'Beta Lyrae', constellationId: 'lyra', ra: 18.8347, dec: 33.363, magnitude: 3.8, period: '12.94 天', periodEn: '12.94 days', magnitudeRange: '3.2–4.3 等', magnitudeRangeEn: 'Magnitude 3.2–4.3', equipment: '肉眼或双筒', equipmentEn: 'Naked eye or binoculars', method: '与天琴座 ζ 等邻近星比较，连续记录两周效果更清楚。', methodEn: 'Compare with nearby Zeta Lyrae and record over two weeks.', limitation: '连续变星曲线不是简单矩形食，单次比较只能粗略判断。', limitationEn: 'Its continuous light curve is not a simple box eclipse; single comparisons are coarse.',
      photography: '跨多晚固定参数拍摄，并用同一批参考星归一到同一星等系统；单晚照片不能代表完整曲线。', photographyEn: 'Use fixed parameters across nights and normalize with the same reference stars; one night cannot represent the full light curve.'
    },
    {
      id: 'rr-lyrae', name: '天琴座 RR', nameEn: 'RR Lyrae', constellationId: 'lyra', ra: 19.2506, dec: 38.739, magnitude: 7.6, period: '0.567 天', periodEn: '0.567 days', magnitudeRange: '7.1–8.1 等', magnitudeRangeEn: 'Magnitude 7.1–8.1', equipment: '双筒或小口径望远镜', equipmentEn: 'Binoculars or a small telescope', method: '在同一视野中比较参考星，并在同一夜间多次估计。', methodEn: 'Compare reference stars in one field and estimate repeatedly in one night.', limitation: '太暗或视野中缺乏参考星时，不适合初学者。', limitationEn: 'Poor for beginners when faint or lacking comparison stars.',
      photography: '小口径跟踪、固定曝光，在一夜间按短间隔连续拍摄；先确认参考星没有饱和。', photographyEn: 'Use a small tracked telescope, fixed exposure and short intervals over one night; first ensure the comparison stars are not saturated.'
    },
    {
      id: 'betelgeuse', name: '参宿四', nameEn: 'Betelgeuse', constellationId: 'orion', ra: 5.9195, dec: 7.407, magnitude: .5, period: '半规则，约数百天量级', periodEn: 'Semiregular, on a hundreds-of-days timescale', magnitudeRange: '通常约 0.0–1.6 等', magnitudeRangeEn: 'Usually about magnitude 0.0–1.6', equipment: '肉眼', equipmentEn: 'Naked eye', method: '与参宿七、毕宿五等熟悉亮星比较，长期记录趋势。', methodEn: 'Compare with familiar stars such as Rigel and Aldebaran over a long baseline.', limitation: '长期趋势不等于可预测的严格周期，需结合可靠观测项目。', limitationEn: 'A trend is not a strict period; use reliable observing programs for interpretation.',
      photography: '亮星容易饱和，需缩短曝光并固定相机参数；长期比较请使用同一套参考星与标度。', photographyEn: 'The bright star saturates easily, so shorten exposure and keep camera settings fixed; use the same comparison stars and scale for long-term records.'
    }
  ];

  content.lunarFeatures = [
    {
      id: 'mare-imbrium', name: '雨海', nameEn: 'Mare Imbrium', latitude: 32.8, longitude: -15.6, kind: '月海', kindEn: 'Mare', bestPhase: '上弦至盈凸月', bestPhaseEn: 'First quarter to waxing gibbous', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope',
      finding: '月面西北侧的大片暗区，周围山脊在低角度阳光下更明显。', findingEn: 'A broad dark basin in the northwestern Moon; surrounding ridges stand out under low sunlight.',
      photography: '用中长焦与短曝光保护亮部，明暗界线附近可做局部对比。', photographyEn: 'Use a medium telephoto and short exposure to protect highlights; add local contrast near the terminator.',
      limitation: '月海不是水，低空视宁度与过曝都会抹掉边界。', limitationEn: 'A mare is not water; poor seeing and clipping erase its boundaries.'
    },
    {
      id: 'mare-serenitatis', name: '澄海', nameEn: 'Mare Serenitatis', latitude: 28, longitude: 17.5, kind: '月海', kindEn: 'Mare', bestPhase: '上弦前后', bestPhaseEn: 'Around first quarter', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope',
      finding: '雨海东侧的近圆形暗区，常与静海、雨海一起辨认。', findingEn: 'A nearly round dark basin east of Imbrium, often identified with Tranquillitatis and Imbrium.',
      photography: '固定曝光拍摄月面组图，保留环形山边缘的层次。', photographyEn: 'Use fixed exposure for a lunar panel and retain crater-rim tonal detail.',
      limitation: '圆形边界会随月相和天平动改变，不要用单张照片判断精确形状。', limitationEn: 'Its apparent boundary changes with phase and libration; one image cannot define its exact shape.'
    },
    {
      id: 'mare-tranquillitatis', name: '静海', nameEn: 'Mare Tranquillitatis', latitude: 8.5, longitude: 31.4, kind: '月海', kindEn: 'Mare', bestPhase: '上弦至盈凸月', bestPhaseEn: 'First quarter to waxing gibbous', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope',
      finding: '澄海东南侧，边界不规则；阿波罗 11 号着陆区位于其南部。', findingEn: 'Southeast of Serenitatis with an irregular edge; the Apollo 11 site lies in its southern part.',
      photography: '用跟踪或短曝光记录位置，不要把着陆点说成肉眼可见的亮斑。', photographyEn: 'Record the region with tracking or short exposures; do not describe the landing site as a naked-eye bright spot.',
      limitation: '着陆点很小，普通摄影只能定位区域，不能还原遗址细节。', limitationEn: 'The landing site is tiny; ordinary imaging locates the region, not relics.'
    },
    {
      id: 'oceanus-procellarum', name: '风暴洋', nameEn: 'Oceanus Procellarum', latitude: 18.4, longitude: -57.4, kind: '月海', kindEn: 'Mare', bestPhase: '下弦至亏凸月', bestPhaseEn: 'Last quarter to waning gibbous', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope',
      finding: '月面西侧最大的暗区，内部有明亮辐射纹与火山地貌线索。', findingEn: 'The largest dark region on the western Moon, with bright rays and volcanic terrain clues.',
      photography: '广角月面全景更易看出它与暗面边缘的关系。', photographyEn: 'A wide lunar panel better shows its relation to the limb.',
      limitation: '面积与边界是近似描述，天平动会让西侧区域可见比例变化。', limitationEn: 'Area and boundaries are approximate; libration changes how much of the western region is visible.'
    },
    {
      id: 'tycho', name: '第谷环形山', nameEn: 'Tycho', latitude: -43.3, longitude: -11.2, kind: '环形山', kindEn: 'Crater', bestPhase: '满月前后', bestPhaseEn: 'Around full Moon', equipment: '双筒可见亮点，小口径看环壁', equipmentEn: 'Binoculars show the bright patch; a small telescope shows the rim',
      finding: '月面南半球最醒目的亮辐射纹中心，满月附近尤其突出。', findingEn: 'The brightest ray center in the southern Moon, especially conspicuous near full Moon.',
      photography: '满月附近用稍短曝光保护辐射纹高光。', photographyEn: 'Near full Moon, shorten exposure slightly to protect the bright rays.',
      limitation: '辐射纹亮度会随月相剧变，过曝后无法用后期可靠恢复。', limitationEn: 'Ray brightness changes rapidly with phase; clipped highlights cannot be reliably recovered later.'
    },
    {
      id: 'copernicus', name: '哥白尼环形山', nameEn: 'Copernicus', latitude: 9.6, longitude: -20.1, kind: '环形山', kindEn: 'Crater', bestPhase: '盈凸月至满月', bestPhaseEn: 'Waxing gibbous to full Moon', equipment: '小口径较稳妥', equipmentEn: 'Small telescope preferred',
      finding: '风暴洋东侧，中央峰与阶地状内壁在斜射光下清楚。', findingEn: 'East of Oceanus Procellarum; its central peaks and terraced walls show in oblique light.',
      photography: '用局部高分辨率图检查中央峰，不要只展示过亮圆斑。', photographyEn: 'Inspect the central peaks in a detailed crop rather than showing only an overbright spot.',
      limitation: '中央峰很小，低倍率或视宁度差时容易看不见。', limitationEn: 'The central peaks are small and vanish at low power or in poor seeing.'
    },
    {
      id: 'plato', name: '柏拉图环形山', nameEn: 'Plato', latitude: 51.6, longitude: -9.3, kind: '环形山', kindEn: 'Crater', bestPhase: '上弦前后', bestPhaseEn: 'Around first quarter', equipment: '小口径', equipmentEn: 'Small telescope',
      finding: '月面北部，暗色月海中的平底圆环，边缘常有微亮弧线。', findingEn: 'A dark-floored ring in northern maria, often with subtle bright rim arcs.',
      photography: '中等倍率与稳定跟踪有助于分辨平底和环壁。', photographyEn: 'Moderate magnification and stable tracking help separate the dark floor from the rim.',
      limitation: '月海与坑底对比度低，过度拉伸会放大噪点。', limitationEn: 'Low mare-floor contrast makes aggressive stretching amplify noise.'
    },
    {
      id: 'clavius', name: '克拉维环形山', nameEn: 'Clavius', latitude: -58.4, longitude: -14.1, kind: '环形山', kindEn: 'Crater', bestPhase: '下弦前后', bestPhaseEn: 'Around last quarter', equipment: '小口径', equipmentEn: 'Small telescope',
      finding: '月面南侧的大型环形山群，内部有一串弧形小坑。', findingEn: 'A large southern crater group with a curved chain of small pits inside.',
      photography: '南方低空观测时尽早拍摄，避开强烈大气扰动和地平线霾。', photographyEn: 'When low in the southern sky, image early to avoid strong turbulence and horizon haze.',
      limitation: '低空时细节会被大气扰动压平，不能把模糊归因于月面结构。', limitationEn: 'Low-altitude turbulence flattens detail; do not attribute blur to lunar structure.'
    }
  ];

  content.galileanMoons = [
    { id: 'io', name: '木卫一', nameEn: 'Io', periodDays: 1.769, color: '#f4d889', diameterKm: '3,643 km', diameterKmEn: '3,643 km', observation: '四颗中最靠近木星，颜色偏硫黄。', observationEn: 'The innermost of the four, often with a sulfur-yellow tint.', limitation: '贴近木星时容易落入木星眩光。', limitationEn: 'Easily lost in Jupiter’s glare when very close.' },
    { id: 'europa', name: '木卫二', nameEn: 'Europa', periodDays: 3.551, color: '#d8e6ef', diameterKm: '3,122 km', diameterKmEn: '3,122 km', observation: '通常呈淡白小点，位置每夜改变。', observationEn: 'Usually a pale white point whose position changes nightly.', limitation: '颜色很淡，不能只靠颜色确认身份。', limitationEn: 'Its color is subtle; do not identify it by color alone.' },
    { id: 'ganymede', name: '木卫三', nameEn: 'Ganymede', periodDays: 7.155, color: '#c9b79d', diameterKm: '5,268 km', diameterKmEn: '5,268 km', observation: '四颗中最大、最亮，暗空下较易确认。', observationEn: 'The largest and brightest of the four, and the easiest to confirm in dark sky.', limitation: '最大不代表总能与背景恒星区分，需要星图或连续观察。', limitationEn: 'Being brightest does not always separate it from field stars; use a chart or repeated observations.' },
    { id: 'callisto', name: '木卫四', nameEn: 'Callisto', periodDays: 16.689, color: '#9e9388', diameterKm: '4,821 km', diameterKmEn: '4,821 km', observation: '通常离木星最远，暗空与小口径双筒可寻找。', observationEn: 'Usually farthest from Jupiter and a target for binoculars in dark sky.', limitation: '离木星较远时容易与背景恒星混淆。', limitationEn: 'When far from Jupiter it is easily confused with background stars.' }
  ];

  content.deepSkyObjects = [
    { id: 'M42', name: '猎户座大星云', nameEn: 'Orion Nebula', type: '发射星云 / 恒星形成区', typeEn: 'Emission nebula / star-forming region', constellationId: 'orion', ra: 5.588, dec: -5.391, magnitude: 4, apparentSize: '60 × 40 角分', apparentSizeEn: '60 × 40 arcmin', nakedEye: '需暗空', nakedEyeEn: 'Dark sky required', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '冬季', seasonEn: 'Winter', finding: '猎户腰带下方，寻找腰刀状模糊光斑。', findingEn: 'Below Orion’s Belt, look for the sword-like fuzzy patch.' },
    { id: 'M45', name: '昴星团', nameEn: 'Pleiades', type: '疏散星团', typeEn: 'Open cluster', constellationId: 'taurus', ra: 3.79, dec: 24.117, magnitude: 1.6, apparentSize: '约 110 角分', apparentSizeEn: 'About 110 arcmin', nakedEye: '是', nakedEyeEn: 'Yes', equipment: '肉眼或双筒', equipmentEn: 'Naked eye or binoculars', season: '秋冬季', seasonEn: 'Autumn–winter', finding: '先找金牛座亮星毕宿五，再向西北寻找紧密星群。', findingEn: 'Find Aldebaran in Taurus, then look northwest for the compact cluster.' },
    { id: 'M31', name: '仙女星系', nameEn: 'Andromeda Galaxy', type: '旋涡星系', typeEn: 'Spiral galaxy', constellationId: 'andromeda', ra: 0.712, dec: 41.269, magnitude: 3.44, apparentSize: '约 190 × 60 角分', apparentSizeEn: 'About 190 × 60 arcmin', nakedEye: '需暗空', nakedEyeEn: 'Dark sky required', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '秋冬季', seasonEn: 'Autumn–winter', finding: '从飞马四边形沿仙女座向东北延伸，寻找拉长的柔光。', findingEn: 'Extend northeast from the Great Square through Andromeda for an elongated glow.' },
    { id: 'M13', name: '武仙座大球状星团', nameEn: 'Hercules Globular Cluster', type: '球状星团', typeEn: 'Globular cluster', constellationId: 'hercules', ra: 16.695, dec: 36.461, magnitude: 5.8, apparentSize: '约 20 角分', apparentSizeEn: 'About 20 arcmin', nakedEye: '可能仅极暗天空隐约', nakedEyeEn: 'Perhaps only under very dark skies', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '夏季', seasonEn: 'Summer', finding: '武仙座四边形 ζ、η 之间约三分之一处。', findingEn: 'About one-third between Zeta and Eta in the Hercules Keystone.' },
    { id: 'M57', name: '环状星云', nameEn: 'Ring Nebula', type: '行星状星云', typeEn: 'Planetary nebula', constellationId: 'lyra', ra: 18.892, dec: 33.029, magnitude: 8.8, apparentSize: '约 1.4 × 1.0 角分', apparentSizeEn: 'About 1.4 × 1.0 arcmin', nakedEye: '否', nakedEyeEn: 'No', equipment: '中口径较稳妥', equipmentEn: 'Medium aperture preferred', season: '夏季', seasonEn: 'Summer', finding: '织女星与 Sheliak 连线中点附近；低倍寻找，再放大确认圆环。', findingEn: 'Between Vega and Sheliak; find at low power, then increase to reveal the ring.' },
    { id: 'NGC869-884', name: '双星团', nameEn: 'Double Cluster', type: '疏散星团对', typeEn: 'Pair of open clusters', constellationId: 'perseus', ra: 2.333, dec: 57.2, magnitude: 3.7, apparentSize: '两个各约 30 角分', apparentSizeEn: 'Each about 30 arcmin', nakedEye: '暗空可见模糊斑', nakedEyeEn: 'Fuzzy patch in dark sky', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '秋冬季', seasonEn: 'Autumn–winter', finding: '英仙座与仙后座之间，双筒视野中像两簇星尘。', findingEn: 'Between Perseus and Cassiopeia; two stardust clumps in binoculars.' },
    { id: 'M8', name: '礁湖星云', nameEn: 'Lagoon Nebula', type: '发射星云 / 星团', typeEn: 'Emission nebula / cluster', constellationId: 'sagittarius', ra: 18.09, dec: -24.383, magnitude: 6, apparentSize: '约 90 × 40 角分', apparentSizeEn: 'About 90 × 40 arcmin', nakedEye: '需暗空', nakedEyeEn: 'Dark sky required', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '夏季', seasonEn: 'Summer', finding: '人马座茶壶星群上方，低倍宽视野更明显。', findingEn: 'Above the Sagittarius Teapot; best in a wide low-power field.' },
    { id: 'M20', name: '三叶星云', nameEn: 'Trifid Nebula', type: '发射与反射星云', typeEn: 'Emission and reflection nebula', constellationId: 'sagittarius', ra: 18.038, dec: -22.968, magnitude: 6.3, apparentSize: '约 28 角分', apparentSizeEn: 'About 28 arcmin', nakedEye: '否', nakedEyeEn: 'No', equipment: '中口径较稳妥', equipmentEn: 'Medium aperture preferred', season: '夏季', seasonEn: 'Summer', finding: '礁湖星云东北方，寻找三瓣暗带与明亮核心。', findingEn: 'Northeast of the Lagoon; look for three dark lanes around a bright core.' },
    { id: 'M17', name: '天鹅星云', nameEn: 'Swan Nebula', type: '发射星云', typeEn: 'Emission nebula', constellationId: 'sagittarius', ra: 18.346, dec: -16.177, magnitude: 6, apparentSize: '约 40 × 30 角分', apparentSizeEn: 'About 40 × 30 arcmin', nakedEye: '暗空可能可见', nakedEyeEn: 'Possibly in dark sky', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '夏季', seasonEn: 'Summer', finding: '人马座盾牌区域，形状会随设备与滤镜变化。', findingEn: 'In Sagittarius’s shield area; shape depends on equipment and filters.' },
    { id: 'M27', name: '哑铃星云', nameEn: 'Dumbbell Nebula', type: '行星状星云', typeEn: 'Planetary nebula', constellationId: 'vulpecula', ra: 19.993, dec: 22.721, magnitude: 7.4, apparentSize: '约 8 × 6 角分', apparentSizeEn: 'About 8 × 6 arcmin', nakedEye: '通常否', nakedEyeEn: 'Usually no', equipment: '小口径可辨认', equipmentEn: 'Visible with a small telescope', season: '夏季', seasonEn: 'Summer', finding: '天箭座附近，狐狸座头部；低倍宽视野寻找双瓣轮廓。', findingEn: 'Near Sagitta in Vulpecula; use low power for its two-lobed outline.' },
    { id: 'M11', name: '野鸭星团', nameEn: 'Wild Duck Cluster', type: '疏散星团', typeEn: 'Open cluster', constellationId: 'scutum', ra: 18.851, dec: -6.27, magnitude: 6.3, apparentSize: '约 14 角分', apparentSizeEn: 'About 14 arcmin', nakedEye: '否', nakedEyeEn: 'No', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '夏季', seasonEn: 'Summer', finding: '盾牌座，成员排列像展开的雁群。', findingEn: 'In Scutum; members suggest a flock of wild ducks.' },
    { id: 'M5', name: 'M5 球状星团', nameEn: 'M5 Globular Cluster', type: '球状星团', typeEn: 'Globular cluster', constellationId: 'serpens', ra: 15.309, dec: 2.081, magnitude: 6.65, apparentSize: '约 23 角分', apparentSizeEn: 'About 23 arcmin', nakedEye: '极暗天空可能', nakedEyeEn: 'Possibly in very dark sky', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '夏季', seasonEn: 'Summer', finding: '蛇夫座西南，先在宽视野中寻找圆形柔光，再放大分辨边缘星。', findingEn: 'Southwest in Ophiuchus; find round glow wide, then enlarge to resolve edge stars.' },
    { id: 'M104', name: '草帽星系', nameEn: 'Sombrero Galaxy', type: '旋涡星系', typeEn: 'Spiral galaxy', constellationId: 'virgo', ra: 12.667, dec: -11.623, magnitude: 9, apparentSize: '约 9 × 4 角分', apparentSizeEn: 'About 9 × 4 arcmin', nakedEye: '否', nakedEyeEn: 'No', equipment: '小至中口径', equipmentEn: 'Small to medium telescope', season: '春季', seasonEn: 'Spring', finding: '室女座与乌鸦座之间，寻找亮核与横向尘埃带。', findingEn: 'Between Virgo and Corvus; look for a bright core and dark lane.' },
    { id: 'M51', name: '涡状星系', nameEn: 'Whirlpool Galaxy', type: '相互作用旋涡星系', typeEn: 'Interacting spiral galaxy', constellationId: 'canes-venatici', ra: 13.498, dec: 47.195, magnitude: 8.4, apparentSize: '约 11 × 8 角分', apparentSizeEn: 'About 11 × 8 arcmin', nakedEye: '否', nakedEyeEn: 'No', equipment: '中口径较稳妥', equipmentEn: 'Medium aperture preferred', season: '春季', seasonEn: 'Spring', finding: '摇光与文曲附近，猎犬座；暗空中螺旋臂更易察觉。', findingEn: 'Near Alkaid and Cor Caroli in Canes Venatici; spiral arms need dark sky.' },
    { id: 'NGC253', name: '玉夫座星系', nameEn: 'Sculptor Galaxy', type: '旋涡星系', typeEn: 'Spiral galaxy', constellationId: 'sculptor', ra: 0.793, dec: -25.288, magnitude: 7.2, apparentSize: '约 27 × 7 角分', apparentSizeEn: 'About 27 × 7 arcmin', nakedEye: '否', nakedEyeEn: 'No', equipment: '双筒或小口径', equipmentEn: 'Binoculars or small telescope', season: '秋冬季', seasonEn: 'Autumn–winter', finding: '南天低空，双筒可见长条柔光；需无遮挡南方地平线。', findingEn: 'Low in the southern sky; binoculars show an elongated glow with a clear southern horizon.' }
  ];

  content.planets = [
    {
      id: 'mercury', name: '水星', nameEn: 'Mercury', body: 'Mercury', diameter: '4,879 km', diameterEn: '4,879 km', orbitalPeriod: '88 天', orbitalPeriodEn: '88 days', rotationPeriod: '58.6 天', rotationPeriodEn: '58.6 days', moons: '0', moonsEn: '0',
      observation: '只在靠近太阳的短窗口出现，宜在日出前或日落后、东方低空无遮挡处寻找。', observationEn: 'Only near the Sun; look low in a clear eastern or western horizon before sunrise or after sunset.',
      telescope: '小口径可见有相位的亮点，通常不呈现表面细节。', telescopeEn: 'A small telescope shows a phased disk but little surface detail.',
      photography: '低空长焦与短曝光，必须避开太阳并保护器材。', photographyEn: 'Low-altitude telephoto work with short exposures; stay well away from the Sun.',
      failure: '窗口选错、云层、建筑遮挡和大气散射是主要失败原因。', failureEn: 'Wrong timing, clouds, obstructions and atmospheric scatter are the main failures.',
      memory: '离太阳最近，因此最难看到。', memoryEn: 'Closest to the Sun, and therefore often hardest to see.'
    },
    {
      id: 'venus', name: '金星', nameEn: 'Venus', body: 'Venus', diameter: '12,104 km', diameterEn: '12,104 km', orbitalPeriod: '224.7 天', orbitalPeriodEn: '224.7 days', rotationPeriod: '243 天，逆向', rotationPeriodEn: '243 days, retrograde', moons: '0', moonsEn: '0',
      observation: '昏星或晨星都可见；用金星高度追踪实测课程记录其随时间变化。', observationEn: 'Visible as an evening or morning star; the Venus altitude field course tracks its motion.',
      telescope: '相位变化明显，可见白色或淡黄色圆盘。', telescopeEn: 'Strong phase changes; a white or pale-yellow disk.',
      photography: '长焦、低 ISO、短曝光；拍摄视频记录相位。', photographyEn: 'Telephoto, low ISO and short exposures; video is useful for phases.',
      failure: '过度提亮会丢失相位边缘，低空视宁度也会降低细节。', failureEn: 'Excessive brightening erases the terminator; low-altitude seeing reduces detail.',
      memory: '最亮的行星，却不是恒星。', memoryEn: 'The brightest planet, but not a star.'
    },
    {
      id: 'earth', name: '地球', nameEn: 'Earth', body: 'Earth', diameter: '12,742 km', diameterEn: '12,742 km', orbitalPeriod: '365.25 天', orbitalPeriodEn: '365.25 days', rotationPeriod: '23 时 56 分', rotationPeriodEn: '23 h 56 min', moons: '1', moonsEn: '1',
      observation: '从地面观察季节、恒星时和地平线；它是理解星空运动的参考平台。', observationEn: 'Our platform for seasons, sidereal time and the horizon.',
      telescope: '不用于天文望远镜目标；用于解释观测地纬度与时间。', telescopeEn: 'Not a telescope target; it explains observer latitude and time.',
      photography: '把地景作为天空与光象的前景，但不得为构图进入危险区域。', photographyEn: 'Use landscapes as foregrounds without entering unsafe locations for composition.',
      failure: '忽略经度、时区和夏令时会令时间判断偏移。', failureEn: 'Ignoring longitude, time zone or daylight saving shifts conclusions.',
      memory: '我们站的位置决定能看到的天空。', memoryEn: 'Where we stand determines which sky we see.'
    },
    {
      id: 'mars', name: '火星', nameEn: 'Mars', body: 'Mars', diameter: '6,779 km', diameterEn: '6,779 km', orbitalPeriod: '687 天', orbitalPeriodEn: '687 days', rotationPeriod: '24 时 37 分', rotationPeriodEn: '24 h 37 min', moons: '2', moonsEn: '2',
      observation: '红色亮点；接近冲日时更亮、视直径更大，适合记录相位与视直径变化。', observationEn: 'A reddish point; near opposition it is brighter and larger, ideal for phase and apparent-size records.',
      telescope: '小口径可见圆盘，大口径与稳定大气才可能显示暗区。', telescopeEn: 'A small telescope shows a disk; dark markings need larger aperture and steady air.',
      photography: '长焦视频、短曝光与幸运成像；避免大气扰动选帧过少。', photographyEn: 'Telephoto video, short exposures and lucky imaging; do not select too few frames.',
      failure: '火星小时表面细节很有限，过度锐化会产生伪细节。', failureEn: 'Fine surface detail is limited; over-sharpening creates false detail.',
      memory: '视直径小时小、大冲时大，是因为距离改变。', memoryEn: 'Its apparent size changes because its distance changes.'
    },
    {
      id: 'jupiter', name: '木星', nameEn: 'Jupiter', body: 'Jupiter', diameter: '139,820 km', diameterEn: '139,820 km', orbitalPeriod: '11.86 年', orbitalPeriodEn: '11.86 years', rotationPeriod: '9 时 56 分', rotationPeriodEn: '9 h 56 min', moons: '95+，持续发现', moonsEn: '95+, discoveries continue',
      observation: '明亮的非闪烁行星；双筒可见四颗伽利略卫星，小口径可见云带。', observationEn: 'Bright and non-twinkling; binoculars show Galilean moons, small telescopes show cloud belts.',
      telescope: '云带、大红斑有时可见；卫星位置每夜改变。', telescopeEn: 'Cloud belts and sometimes the Great Red Spot; moon positions change nightly.',
      photography: '长焦视频、高帧率、幸运成像；先对焦再拍摄。', photographyEn: 'Telephoto high-frame-rate video and lucky imaging; focus first.',
      failure: '木星低空时大气扰动和彩色边缘会降低视频质量。', failureEn: 'Low altitude turbulence and chromatic edges degrade video.',
      memory: '最大的行星，卫星像一排小灯。', memoryEn: 'Largest planet, with moons like a row of tiny lights.'
    },
    {
      id: 'saturn', name: '土星', nameEn: 'Saturn', body: 'Saturn', diameter: '116,460 km', diameterEn: '116,460 km', orbitalPeriod: '29.45 年', orbitalPeriodEn: '29.45 years', rotationPeriod: '10 时 42 分', rotationPeriodEn: '10 h 42 min', moons: '274+，持续发现', moonsEn: '274+, discoveries continue',
      observation: '小口径即可见光环；环倾角随年份变化，接近侧向时很窄。', observationEn: 'Rings show in small telescopes; their tilt changes yearly and can become edge-on.',
      telescope: '卡西尼缝需较大口径与稳定视宁度；泰坦可用双筒寻找。', telescopeEn: 'Cassini Division needs larger aperture and steady air; Titan is a binocular challenge.',
      photography: '长焦视频幸运成像；高倍时跟踪和冷却同样重要。', photographyEn: 'Telephoto lucky imaging; tracking and cooling matter at high power.',
      failure: '把很窄的环保成镜头污点，或忽略环倾角年份差异。', failureEn: 'Mistaking thin rings for dirt, or ignoring year-to-year ring tilt.',
      memory: '光环主要由冰粒组成，不是实体圆盘。', memoryEn: 'Rings are mainly countless ice particles, not a solid disk.'
    },
    {
      id: 'uranus', name: '天王星', nameEn: 'Uranus', body: 'Uranus', diameter: '50,724 km', diameterEn: '50,724 km', orbitalPeriod: '84.0 年', orbitalPeriodEn: '84.0 years', rotationPeriod: '17 时 14 分，逆向', rotationPeriodEn: '17 h 14 min, retrograde', moons: '28', moonsEn: '28',
      observation: '肉眼不可见；在暗空与精确星图下，双筒可能看到淡青绿小点。', observationEn: 'Not naked-eye; binoculars may show a tiny blue-green point with a precise chart.',
      telescope: '小口径呈现稳定小圆盘，通常无可见表面细节。', telescopeEn: 'A small telescope shows a steady disk, usually without surface detail.',
      photography: '长曝光追踪可记录位置，不意味着能获得行星表面细节。', photographyEn: 'Tracked long exposures record position, not visible surface detail.',
      failure: '与背景恒星混淆，需要连续观察或记录位置。', failureEn: 'Easy to confuse with stars; record position or watch motion.',
      memory: '颜色很淡，定位比“看见颜色”更可靠。', memoryEn: 'Its color is subtle; chart-based identification is more reliable.'
    },
    {
      id: 'neptune', name: '海王星', nameEn: 'Neptune', body: 'Neptune', diameter: '49,244 km', diameterEn: '49,244 km', orbitalPeriod: '164.8 年', orbitalPeriodEn: '164.8 years', rotationPeriod: '16 时 6 分', rotationPeriodEn: '16 h 6 min', moons: '16', moonsEn: '16',
      observation: '肉眼不可见；需要暗空、星图与小口径望远镜。', observationEn: 'Not naked-eye; requires dark sky, a chart and a small telescope.',
      telescope: '呈淡蓝色小圆盘，颜色常因亮度太低而难以察觉。', telescopeEn: 'A tiny blue disk; color is often hard to perceive because it is faint.',
      photography: '需准确指向与追踪，位置记录比表面摄影更现实。', photographyEn: 'Accurate pointing and tracking are needed; position recording is more realistic than surface imaging.',
      failure: '倍率过高使目标变暗，先低倍定位再适度放大。', failureEn: 'Too much magnification makes it fainter; locate low, then increase moderately.',
      memory: '最远的八大行星，蓝色更多来自想象与大气吸收。', memoryEn: 'Farthest major planet; its blue color comes from atmospheric absorption.'
    },
    {
 id: 'pluto', name: '冥王星', nameEn: 'Pluto', body: 'Pluto', diameter: '2,377 km', diameterEn: '2,377 km', orbitalPeriod: '248 年', orbitalPeriodEn: '248 years', rotationPeriod: '6.4 天', rotationPeriodEn: '6.4 days', moons: '5', moonsEn: '5',
      observation: '肉眼不可见，需要较大口径、精确星图与暗空。', observationEn: 'Not naked-eye; needs larger aperture, a precise chart and dark sky.',
      telescope: '只见星点，无法用普通目视辨认表面。', telescopeEn: 'Appears as a star-like point; no surface is visible in ordinary eyepieces.',
      photography: '长时间追踪曝光记录位置，属于进阶目标。', photographyEn: 'Tracked long exposures for position; an advanced target.',
      failure: '与密集星场恒星混淆，需多夜位置或精确寻星。', failureEn: 'Easily confused with dense field stars; use precise finding or multiple-night positions.',
      memory: '矮行星不是“消失了”，而是分类改变。', memoryEn: 'A dwarf planet did not disappear; its classification changed.'
    },
    {
 id: 'ceres', name: '谷神星', nameEn: 'Ceres', body: 'Ceres', diameter: '约 940 km', diameterEn: 'About 940 km', orbitalPeriod: '4.6 年', orbitalPeriodEn: '4.6 years', rotationPeriod: '9 小时', rotationPeriodEn: '9 hours', moons: '0', moonsEn: '0',
      observation: '通常需小至中口径与精确星图，亮度随距离变化。', observationEn: 'Usually needs a small to medium telescope and precise chart; brightness varies with distance.',
      telescope: '只能看到点状目标。', telescopeEn: 'Only a point-like target is visible.',
      photography: '追踪曝光或行星相机记录位置。', photographyEn: 'Tracked exposures or a planetary camera for position.',
      failure: '把亮星误认为目标；必须以星图坐标复核。', failureEn: 'Mistaking a bright star for it; verify chart coordinates.',
      memory: '小行星带中最大的天体，也是矮行星。', memoryEn: 'Largest body in the asteroid belt and a dwarf planet.'
    },
    {
 id: 'eris', name: '阋神星', nameEn: 'Eris', body: 'Eris', diameter: '约 2,326 km', diameterEn: 'About 2,326 km', orbitalPeriod: '558 年', orbitalPeriodEn: '558 years', rotationPeriod: '约 25.9 小时', rotationPeriodEn: 'About 25.9 hours', moons: '1', moonsEn: '1',
      observation: '极暗，需较大口径与非常精确的星图。', observationEn: 'Extremely faint; needs larger aperture and a very precise chart.',
      telescope: '普通目视几乎不可分辨表面。', telescopeEn: 'No surface is resolvable in ordinary visual observing.',
      photography: '深空追踪长曝光定位，属于专家项目。', photographyEn: 'Tracked deep-sky exposures for position; an expert project.',
      failure: '不切实际的亮度预期会导致挫败。', failureEn: 'Unrealistic brightness expectations lead to failure.',
      memory: '发现它推动了矮行星定义的讨论。', memoryEn: 'Its discovery advanced the dwarf-planet definition debate.'
    }
  ];

  content.postprocessingRoutes = [
    {
      id: 'single-sky', name: '星野 / 银河单张与堆栈', nameEn: 'Single-frame sky & Milky Way stacking', target: 'single-sky', tool: 'stack-snr',
      steps: ['RAW 导入并校正镜头暗角、畸变', '以中性天空或目标色温校准白平衡，不盲信自动白平衡', '亮度与色度噪点分开处理', '星点对齐后堆栈，地景单独蒙版处理', '先温和拉伸，再做局部对比', '天空与地景分别降噪、合成', '检查星点颜色和光晕，最后输出锐化与降噪平衡'],
      stepsEn: ['Import RAW and correct vignetting/distortion', 'Set white balance from neutral sky or target color, not blindly auto WB', 'Treat luminance and chroma noise separately', 'Align stars and stack; mask the foreground separately', 'Stretch gently, then add local contrast', 'Denoise sky and foreground separately, then blend', 'Check star colors/halos and balance output sharpening with noise'],
      parameters: ['10–30 张起步；SNR 提升上限约 √N', '天空对齐星点，地景单独对齐或蒙版', '拉伸以不产生明显光晕为界'],
      parametersEn: ['Start with 10–30 frames; SNR gain upper bound is about √N', 'Align sky to stars and foreground separately or by mask', 'Stop stretching before obvious halos appear'],
      errors: ['天空与地景同时猛拉，地景噪点爆炸', '过度降噪抹掉暗弱星点', '色度降噪过强，恒星失去自然颜色'],
      errorsEn: ['Aggressively stretching sky and foreground together', 'Erasing faint stars with excessive denoising', 'Removing natural star colors with strong chroma denoising'],
      toolLabel: '堆栈信噪比计算器', toolLabelEn: 'Stacking SNR calculator'
    },
    {
      id: 'star-trails', name: '星轨连续堆栈', nameEn: 'Stacked star trails', target: 'star-trails', tool: 'star-trails',
      steps: ['逐张完成镜头校正与必要暗场处理', '剔除飞机、卫星轨迹或含云的单张', '用最大值或变亮混合连续堆栈', '单独保护地景高光', '检查轨迹断点与间隔', '统一星轨、地景的影调后输出'],
      stepsEn: ['Correct optics and apply dark frames if available', 'Reject airplane/satellite trails or cloudy frames', 'Stack with maximum or lighten blending', 'Protect foreground highlights separately', 'Check gaps and intervals', 'Unify trail and foreground tones before output'],
      parameters: ['单张 15–30 秒起步', '间隔约 1–2 秒，减少轨迹断裂', '地球自转约 15°/小时，用于估算总时长'],
      parametersEn: ['Start with 15–30 s exposures', 'Use 1–2 s gaps to reduce broken trails', 'Earth rotates about 15°/hour for duration estimates'],
      errors: ['间隔过长形成明显断点', '地景在最大值堆栈中过曝', '含云单张造成轨迹空洞'],
      errorsEn: ['Long gaps break the trails', 'Foreground clips in maximum stacking', 'Cloudy frames create holes'],
      toolLabel: '星轨总时长计算器', toolLabelEn: 'Star-trail duration calculator'
    },
    {
      id: 'milky-way-panorama', name: '银河拱门拼接', nameEn: 'Milky Way panorama', target: 'milky-way-panorama', tool: 'panorama',
      steps: ['逐张校正镜头、统一白平衡', '逐张基础降噪，不单独猛拉', '按 1/3–1/2 重叠率拼接', '拼接后统一拉伸天空', '天空与地景分别处理', '检查接缝亮度与羽化', '输出前检查色彩带和地景变形'],
      stepsEn: ['Correct optics and normalize white balance', 'Denoise lightly without aggressive per-frame stretching', 'Stitch with 1/3–1/2 overlap', 'Stretch the combined sky uniformly', 'Process sky and foreground separately', 'Inspect seam brightness and feathering', 'Check color bands and foreground distortion'],
      parameters: ['重叠率通常 1/3–1/2', '投影方式按场景选择柱面或球面', '逐张单独拉伸会导致拼接亮度不均'],
      parametersEn: ['Overlap usually 1/3–1/2', 'Choose cylindrical or spherical projection for the scene', 'Per-frame aggressive stretching creates uneven brightness'],
      errors: ['逐张独立拉伸导致亮度接缝', '白平衡不统一产生天空色带', '地景在投影拼接中拉扯变形'],
      errorsEn: ['Uneven brightness from independent stretching', 'White-balance mismatch creates sky bands', 'Foreground warping during projection'],
      toolLabel: '拼接张数计算器', toolLabelEn: 'Panorama frame calculator'
    },
    {
      id: 'deep-sky', name: '深空校准与堆栈', nameEn: 'Calibrated deep-sky stacking', target: 'deep-sky', tool: 'integration',
      steps: ['拍摄暗场、平场与偏置校准帧', '统一校准所有亮帧', '按星点对齐并剔除异常帧', '堆栈后去除背景梯度', '先非线性拉伸，再局部对比', '分开考虑星点与星云色彩', '谨慎降噪并输出'],
      stepsEn: ['Capture dark, flat and bias calibration frames', 'Calibrate all light frames consistently', 'Align and reject anomalous frames', 'Remove background gradients after stacking', 'Nonlinear stretch, then local contrast', 'Treat star and nebula colors separately', 'Denoise carefully and export'],
      parameters: ['暗场、平场可各从 20–30 张起步', '总积分时间由目标亮度、背景与读出噪声共同决定', '拉伸过度会同时放大噪声与光晕'],
      parametersEn: ['Start around 20–30 dark and flat frames', 'Integration depends on target brightness, background and read noise', 'Excessive stretch amplifies both noise and halos'],
      errors: ['不拍平场，暗角与尘影残留', '背景未中性化就猛拉', '色彩校准过度使星云失去自然色'],
      errorsEn: ['Residual vignetting and dust shadows without flats', 'Stretching before background neutralization', 'Over-calibrating colors into unnatural nebulae'],
      toolLabel: '积分时间计算器', toolLabelEn: 'Integration-time calculator'
    },
    {
      id: 'planetary', name: '行星 / 月面幸运成像', nameEn: 'Planetary & lunar lucky imaging', target: 'moon', tool: 'frame-selection',
      steps: ['拍摄高帧率视频并分解为帧', '按清晰度指标排序', '选取合适比例的最佳帧', '对齐堆栈', '适度小波或反卷积锐化', '校准 RGB 通道', '检查振铃与彩边后输出'],
      stepsEn: ['Capture high-frame-rate video and split frames', 'Rank frames by a sharpness metric', 'Select a sensible best-frame percentage', 'Align and stack', 'Apply modest wavelet/deconvolution sharpening', 'Align RGB channels', 'Check ringing and color fringes before export'],
      parameters: ['最佳帧比例可从 10%–25% 试起', '锐化强度以不产生明显振铃为限', '彩色相机必须检查 RGB 对齐'],
      parametersEn: ['Start with 10%–25% best frames', 'Sharpen below the point of obvious ringing', 'Check RGB alignment with color cameras'],
      errors: ['选帧比例过高引入模糊帧', '锐化过度产生振铃', 'RGB 未对齐形成边缘彩边'],
      errorsEn: ['Selecting too many blurred frames', 'Over-sharpening creates ringing', 'Misaligned RGB creates color fringes'],
      toolLabel: '选帧比例与 SNR 示意', toolLabelEn: 'Frame-selection SNR illustration'
    },
    {
      id: 'light-phenomena', name: '蓝调 / 火烧云 / 日转夜', nameEn: 'Blue hour, sunset clouds & day-to-night', target: 'day-to-night', tool: 'twilight-photo',
      steps: ['RAW 导入并优先检查高光', '确认高光是否仍有可用信息', '谨慎提亮阴影', '保留暖色但避免过度偏黄', '用渐变滤镜平衡天空与地景', '统一白平衡与局部色彩', '输出前放大检查噪点和色断层'],
      stepsEn: ['Import RAW and inspect highlights first', 'Check whether highlight information remains', 'Lift shadows cautiously', 'Preserve warmth without excessive yellow', 'Balance sky and foreground with gradients', 'Normalize local color and white balance', 'Check noise and banding before export'],
      parameters: ['蓝调时刻 ISO 400–800、f/5.6–f/8、2–10 秒仅作起点', '以天空亮度为曝光基准保护高光', '黄金时刻可用中长焦压缩云层与地景'],
      parametersEn: ['Blue hour ISO 400–800, f/5.6–f/8, 2–10 s are starting points only', 'Expose for the sky to protect highlights', 'Use medium telephoto in golden hour to compress clouds and landscape'],
      errors: ['高光死白后仍期待 RAW 恢复细节', '阴影提亮过度产生噪点', '色温过度偏暖失去真实感'],
      errorsEn: ['Expecting clipped highlights to recover from RAW', 'Noisy shadows from excessive lifting', 'Unrealistic yellow cast from excessive warming'],
      toolLabel: '蓝调 / 黄金时刻参数卡', toolLabelEn: 'Blue/golden hour starting-point card'
    }
  ];

  content.fieldCourses = [
    {
      id: 'venus-altitude', name: '金星高度追踪', nameEn: 'Venus altitude tracking', duration: '连续 3–5 个夜晚，每晚同一地点测 3–4 次', durationEn: '3–5 nights, 3–4 readings at one site each night', equipment: '打印纸质量角器、重锤线、笔、手表；不需要精密仪器。', equipmentEn: 'Printed paper angle scale, plumb line, pen and watch; no precision instrument required.',
      steps: ['选择金星处于昏星或晨星阶段，并确认当夜天气与东方或西方地平线无遮挡', '在固定地点安装纸质量角器，重锤线自然垂直', '从日落或日出起，每 10 分钟测一次，共记录 30 分钟', '每次记录高度角读数、云况与备注；不要猜测或补填', '导出 CSV 或纯文本，画出高度随时间变化曲线'],
      stepsEn: ['Choose an evening or morning Venus window with a clear horizon', 'Set up the paper angle scale at a fixed site with a free-hanging plumb line', 'Measure every 10 minutes for 30 minutes after sunset or before sunrise', 'Record altitude, cloud and notes each time; do not invent missing values', 'Export CSV/text and plot altitude against time'],
      fields: [
        { key: 'date', label: '日期', labelEn: 'Date', unit: 'YYYY-MM-DD', description: '实际测量日期，不是计划日期。', descriptionEn: 'The actual measurement date, not the planned date.' },
        { key: 'time', label: '时间', labelEn: 'Time', unit: 'HH:mm', description: '读取时角器的当地时刻；连续测量尽量保持 10 分钟间隔。', descriptionEn: 'Local clock time at each reading; keep roughly 10-minute intervals.' },
        { key: 'altitude', label: '金星高度角', labelEn: 'Venus altitude', unit: '度', unitEn: 'degrees', description: '从地平线量到金星的角；0° 在地平线，90° 在天顶。', descriptionEn: 'Angle from horizon to Venus; 0° horizon, 90° zenith.' },
        { key: 'cloud', label: '云况', labelEn: 'Cloud', unit: '晴 / 薄云 / 阴', unitEn: 'clear / thin cloud / overcast', description: '只填“晴、薄云、阴”；有云遮挡时仍记录，不用估读代替。', descriptionEn: 'Use clear, thin cloud or overcast; record obstruction rather than guessing.' },
        { key: 'notes', label: '备注', labelEn: 'Notes', unit: '文字', unitEn: 'text', description: '记录金星是否贴近建筑、灯光或树梢。', descriptionEn: 'Note buildings, lights or tree tops near the sightline.' }
      ],
      validation: '至少 3 条同一地点记录，时间与高度角有效；把云层造成的离群点单独标注，不删除原始数据。', validationEn: 'At least three valid readings from one site; flag cloud-related outliers instead of deleting raw data.',
      discussion: '金星运动、纬度、日期与大气折射都会改变高度；直觉常忽略金星正快速接近或远离太阳。', discussionEn: 'Venus motion, latitude, date and refraction all matter; intuition often misses its rapid motion relative to the Sun.'
    },
    {
      id: 'polaris-latitude', name: '北极星高度 ≈ 纬度', nameEn: 'Polaris altitude ≈ latitude', duration: '1 个夜晚，至少 2 次独立读数', durationEn: 'One night, at least two independent readings', equipment: '纸质量角器、重锤线、手表；北半球中高纬度适用。', equipmentEn: 'Paper angle scale, plumb line and watch; suitable for mid-to-high northern latitudes.',
      steps: ['先确认所在纬度，并用北斗斗口或仙后座找到北极星', '在固定地点测北极星高度角 2 次以上，每次重新摆正量角器', '输入纬度与读数，计算“读数 − 纬度”的偏差', '检查偏差是否可由北极星偏离天极约 0.75°、折射与读数误差解释', '把结论写成一句有限定的话，不把近似关系称为导航定位'],
      stepsEn: ['Confirm your latitude and locate Polaris with the Dipper or Cassiopeia', 'Take at least two readings at one site, resetting the angle scale each time', 'Enter latitude and readings to compute reading minus latitude', 'Consider Polaris’s roughly 0.75° offset, refraction and reading error', 'Write a qualified conclusion; never call the approximation precision navigation'],
      fields: [
        { key: 'date', label: '日期', labelEn: 'Date', unit: 'YYYY-MM-DD', description: '实际测量日期。', descriptionEn: 'Actual measurement date.' },
        { key: 'time', label: '时间', labelEn: 'Time', unit: 'HH:mm', description: '每次读数对应的当地时刻。', descriptionEn: 'Local time for each reading.' },
        { key: 'latitude', label: '当地纬度', labelEn: 'Site latitude', unit: '度，北正南负', unitEn: 'degrees, north positive', description: '从可靠地图或坐标来源取得的十进制度数。', descriptionEn: 'Decimal degrees from a reliable map or coordinate source.' },
        { key: 'altitude', label: '北极星高度角', labelEn: 'Polaris altitude', unit: '度', unitEn: 'degrees', description: '独立读数；建议至少两条。', descriptionEn: 'Independent reading; at least two are recommended.' },
        { key: 'notes', label: '误差与遮挡备注', labelEn: 'Error and obstruction notes', unit: '文字', unitEn: 'text', description: '记录北极星是否被树梢遮挡、量角器是否摆正。', descriptionEn: 'Record obstruction and whether the scale was level.' }
      ],
      validation: '至少 2 次读数，纬度与高度在合法范围；偏差绝对值较大时应先检查仪器和找星是否正确。', validationEn: 'At least two readings in valid ranges; large deviations require checking the instrument and star identification first.',
      discussion: '北极星并不正好位于天极，且低空折射会抬高视高度；量角器与重锤线误差通常大于 0.75°。', discussionEn: 'Polaris is not exactly at the pole and low-altitude refraction raises apparent altitude; homemade instrument error often exceeds 0.75°.'
    },
    {
      id: 'lunar-terminator', name: '月面明暗界线与月相', nameEn: 'Lunar terminator and phase', duration: '农历初五至十一，记录 3 个夜晚', durationEn: 'Three nights between lunar days 5 and 11', equipment: '双筒或手机长焦；三脚架更稳定，不要求精密仪器。', equipmentEn: 'Binoculars or phone telephoto; a tripod helps but is not essential.',
      steps: ['从初五到初十一选择天气较好的 3 个夜晚', '用双筒或手机长焦观察并拍摄月面', '记录明暗界线靠近哪个月海或环形山，并注明是左侧还是右侧', '把照片或文字记录写入表格，再输入日期与观察地', '用本地月相计算作对照，理解月相是日照明暗，不是地球影子'],
      stepsEn: ['Choose three clear nights between lunar days 5 and 11', 'Observe and photograph the Moon with binoculars or phone telephoto', 'Note which mare or crater the terminator approaches and whether it is left or right', 'Record the photo or text, date and site, then compare with local phase calculation', 'Understand phase as changing sunlight, not Earth’s shadow'],
      fields: [
        { key: 'date', label: '日期', labelEn: 'Date', unit: 'YYYY-MM-DD', description: '实际观察日期。', descriptionEn: 'Actual observation date.' },
        { key: 'time', label: '时间', labelEn: 'Time', unit: 'HH:mm', description: '拍摄或观察的当地时刻。', descriptionEn: 'Local observation time.' },
        { key: 'terminator', label: '明暗界线位置', labelEn: 'Terminator position', unit: '文字', unitEn: 'text', description: '例如“左侧靠近雨海”；不确定时写“不确定”。', descriptionEn: 'For example “left near Mare Imbrium”; write “uncertain” if unsure.' },
        { key: 'phaseEstimate', label: '自己估计的月龄', labelEn: 'Your phase-age estimate', unit: '天', unitEn: 'days', description: '根据亮面比例与已知日期估算，不需要精确。', descriptionEn: 'Estimate from illuminated fraction and date; precision is not required.' },
        { key: 'notes', label: '设备与备注', labelEn: 'Equipment and notes', unit: '文字', unitEn: 'text', description: '记录设备、月面方向与云况。', descriptionEn: 'Record equipment, lunar orientation and clouds.' }
      ],
      validation: '至少 3 个不同日期，明暗界线描述不为空；农历日期只是选择窗口，真正计算需完整公历日期与时刻。', validationEn: 'At least three different dates with a terminator description; phase calculation needs full Gregorian date and time.',
      discussion: '月相取决于太阳—月球—地球几何，不是地球影子；后者是月食机制。折射与目视方向也可能让亮暗界线判断偏移。', discussionEn: 'Phase depends on Sun–Moon–Earth geometry, not Earth’s shadow, which causes eclipses; refraction and orientation can shift visual judgments.'
    }
  ];

  content.skyEvents2026 = [
    {
      id: 'quadrantids-2026', kind: 'meteor', date: '2026-01-03',
      dateLabel: '1 月 3–4 日夜间', dateLabelEn: 'Night of 3–4 January',
      title: '象限仪座流星雨极大', titleEn: 'Quadrantids maximum',
      window: '整夜可守候，辐射点在后半夜升高', windowEn: 'Watch through the night; the radiant climbs after midnight',
      detail: 'ZHR 约 80。极大以 IMO 太阳黄经估算，不同预报可相差数小时；ZHR 是理想条件下的参考值。', detailEn: 'ZHR about 80. The maximum is estimated from the IMO solar longitude; forecasts can differ by hours, and ZHR is an ideal-condition reference.',
      moon: '接近满月（约 99.8% 受光），月光干扰明显；优先观察亮流星并避开月光方向。', moonEn: 'Nearly full Moon (about 99.8% illuminated), with strong moonlight; favour bright meteors and look away from the Moon.',
      tip: '广角镜头 + 高 ISO + 连续间隔拍摄；满月下先保证天空不过曝，再考虑叠加。', tipEn: 'Wide lens, high ISO and continuous interval shooting; under a full Moon protect the sky highlights before considering stacking.',
      source: 'IMO 2026 Table 5（太阳黄经）；月相由本地 astronomy-engine 计算。', sourceEn: 'IMO 2026 Table 5 (solar longitude); Moon phase calculated locally with astronomy-engine.'
    },
    {
      id: 'lunar-eclipse-2026-03-03', kind: 'eclipse', date: '2026-03-03',
      dateLabel: '3 月 3 日 · 元宵节', dateLabelEn: '3 March · Lantern Festival',
      title: '月全食', titleEn: 'Total lunar eclipse',
      window: '北京时间傍晚至夜间', windowEn: 'Evening to night, China Standard Time',
      detail: '北京时间：初亏 17:50 · 食既 19:04 · 食甚 19:33 · 生光 20:03 · 复圆 21:17。食甚与 NASA 最大食时刻 11:33 UTC 一致。', detailEn: 'China Standard Time: partial begins 17:50 · totality begins 19:04 · greatest 19:33 · totality ends 20:03 · partial ends 21:17. Greatest eclipse matches NASA’s 11:33 UTC maximum.',
      moon: '全食阶段月亮位于东方低空。中国大部分地区月出后可见；西部部分地区可能错过初亏，以当地月出与天气为准。', moonEn: 'During totality the Moon is low in the east. Most of China can see it after moonrise; western regions may miss the start of the partial phase, depending on local moonrise and weather.',
      tip: '长焦 + 三脚架 + 间隔拍摄记录食分变化；按月亮亮度分支试拍，全食阶段适当延长曝光。', tipEn: 'Telephoto lens, tripod and interval shooting to record the changing umbra; bracket exposures by lunar brightness and lengthen them during totality.',
      source: 'NASA GSFC Five Millennium Catalog of Lunar Eclipses（Espenak & Meeus）；北京时间由 UTC 换算。', sourceEn: 'NASA GSFC Five Millennium Catalog of Lunar Eclipses (Espenak & Meeus); China Standard Time converted from UTC.'
    },
    {
      id: 'perseids-2026', kind: 'meteor', date: '2026-08-12',
      dateLabel: '8 月 12–13 日夜间', dateLabelEn: 'Night of 12–13 August',
      title: '英仙座流星雨极大', titleEn: 'Perseids maximum',
      window: '整夜，辐射点升高后更佳', windowEn: 'All night; better once the radiant climbs',
      detail: 'ZHR 约 100。极大以 IMO 太阳黄经估算，实际峰值可年际变化。', detailEn: 'ZHR about 100. The maximum is estimated from the IMO solar longitude; the actual peak varies from year to year.',
      moon: '新月（约 0% 受光），月光干扰很小，是近年条件很好的一次。', moonEn: 'New Moon (about 0% illuminated), so moonlight interference is minimal — an excellent year for this shower.',
      tip: '广角 + 高 ISO + 连续间隔拍摄后叠加；整夜守候，注意辐射点高度与保暖。', tipEn: 'Wide lens, high ISO and continuous interval shooting followed by stacking; watch all night and check radiant altitude and warmth.',
      source: 'IMO 2026 Table 5（太阳黄经）；月相由本地 astronomy-engine 计算。', sourceEn: 'IMO 2026 Table 5 (solar longitude); Moon phase calculated locally with astronomy-engine.'
    },
    {
      id: 'geminids-2026', kind: 'meteor', date: '2026-12-14',
      dateLabel: '12 月 13–14 日夜间', dateLabelEn: 'Night of 13–14 December',
      title: '双子座流星雨极大', titleEn: 'Geminids maximum',
      window: '前半夜至后半夜，辐射点较高', windowEn: 'From evening into the night, with a high radiant',
      detail: 'ZHR 约 150。极大预报可差数小时；以太阳黄经与现场实际为准。', detailEn: 'ZHR about 150. The predicted maximum can differ by hours; rely on the solar longitude and actual sky.',
      moon: '约 25% 受光，前半夜有月光，后半夜更暗；优先拍亮流星。', moonEn: 'About 25% illuminated; some moonlight in the evening and darker after midnight. Favour bright meteors.',
      tip: '广角 + 高 ISO + 连续间隔拍摄；月光下保护天空高光，注意低温电池。', tipEn: 'Wide lens, high ISO and continuous interval shooting; protect sky highlights under moonlight and keep batteries warm.',
      source: 'IMO 2026 Table 5（太阳黄经）；月相由本地 astronomy-engine 计算。', sourceEn: 'IMO 2026 Table 5 (solar longitude); Moon phase calculated locally with astronomy-engine.'
    }
  ];

  content.postprocessingGuidance = {
    'single-sky': {
      skip: [
        '不校正暗角与畸变，堆栈边缘会出现亮度差和星点错位。',
        '白平衡不统一，堆栈后天空出现色偏，后期很难单独校正。',
        '亮度与色度一起降噪，暗弱星点会被抹掉或留下色斑。',
        '不分别对齐天空与地景，地景会随星点对齐而模糊或拉扯。',
        '一次性猛拉会把噪声和光晕一起放大，掩盖真实结构。',
        '天空与地景用同一降噪强度，总有一侧变糊或噪点残留。',
        '不做最终检查，缩图看不出星点色边和光晕，输出后才发现。'
      ],
      skipEn: [
        'Without optical correction, stacking edges show brightness steps and star misalignment.',
        'Inconsistent white balance leaves a colour cast that is hard to correct after stacking.',
        'Joint luminance/chroma denoising erases faint stars or leaves colour blotches.',
        'Without separate sky/foreground alignment, the landscape blurs or warps with star alignment.',
        'One aggressive stretch amplifies noise and halos together, hiding real structure.',
        'The same denoise strength on sky and foreground leaves one side soft or noisy.',
        'Without a final check, star fringes and halos only appear after export.'
      ],
      tools: '你需要能完成星点对齐堆栈、背景提取、拉伸与降噪的工具。参考：Siril（开源）、Sequator（星野堆栈）、GraXpert（背景/降噪）、PixInsight（付费全流程）。',
      toolsEn: 'You need star alignment/stacking, background extraction, stretching and denoising. Examples: Siril (open source), Sequator (star-field stacking), GraXpert (background/denoise), PixInsight (paid, full workflow).'
    },
    'star-trails': {
      skip: [
        '不校正暗角，堆栈后轨迹两端亮度不一致。',
        '不剔除飞机、卫星或含云单张，轨迹会出现断点或亮线。',
        '用平均值而非最大值/变亮混合，星轨会被平均掉。',
        '地景参与最大值堆叠会过曝成白块。',
        '不检查间隔，轨迹断点会被误认为流星或后期失败。',
        '星轨与地景影调割裂，画面像两张照片拼贴。'
      ],
      skipEn: [
        'Uncorrected vignetting makes trail brightness uneven across the frame.',
        'Unrejected aircraft, satellite or cloudy frames leave gaps or bright lines.',
        'Averaging instead of maximum/lighten blending removes the trails.',
        'A foreground included in maximum stacking clips to white.',
        'Unchecked gaps look like meteors or processing failures.',
        'Mismatched trail and foreground tones look like a pasted composite.'
      ],
      tools: '你需要能完成最大值/变亮堆栈与地景保护的工具。参考：Sequator、StarStaX、Siril；地景可用任意 RAW 编辑器单独处理。',
      toolsEn: 'You need maximum/lighten stacking with foreground protection. Examples: Sequator, StarStaX, Siril; process the foreground separately in any RAW editor.'
    },
    'milky-way-panorama': {
      skip: [
        '不统一镜头校正与白平衡，接缝出现亮度或颜色跳变。',
        '逐张猛拉或强降噪，拼接后亮度不均且细节丢失。',
        '重叠不足，拼接软件找不到足够匹配点，出现空洞。',
        '逐张拉伸天空，拼接后亮度呈条带。',
        '天空与地景一起处理，接缝处出现重影。',
        '不检查接缝，缩图看不出，输出大图才见亮带。',
        '不检查色带和地景变形，输出后无法回退。'
      ],
      skipEn: [
        'Inconsistent lens correction or white balance creates brightness/colour jumps at seams.',
        'Per-frame aggressive stretching or denoising produces uneven brightness and lost detail.',
        'Too little overlap leaves too few matching points and creates holes.',
        'Stretching each sky frame separately produces brightness bands.',
        'Processing sky and foreground together creates ghosting at seams.',
        'Unchecked seams look fine in thumbnails but reveal bright bands in the final image.',
        'Unchecked colour banding and foreground warping cannot be undone after export.'
      ],
      tools: '你需要能完成拼接、投影与接缝羽化的工具。参考：Hugin（开源）、PTGui、Affinity Photo、Photoshop、Siril（拼接/校准）。',
      toolsEn: 'You need stitching, projection and seam feathering. Examples: Hugin (open source), PTGui, Affinity Photo, Photoshop, Siril (stitching/calibration).'
    },
    'deep-sky': {
      skip: [
        '没有暗场与平场，热噪点、暗角和尘影会留在最终图。',
        '亮帧校准不一致，堆栈后背景梯度与噪点增加。',
        '不剔除异常帧，卫星线或云帧污染堆栈。',
        '不去背景梯度就拉伸，背景出现大片色块。',
        '过早或过度拉伸，星云与噪声一起爆掉。',
        '星点与星云用同一饱和，星云变色或星点死白。',
        '过度降噪抹掉细节，输出锐化又制造光晕。'
      ],
      skipEn: [
        'Without darks and flats, hot pixels, vignetting and dust shadows remain in the final image.',
        'Inconsistent light-frame calibration adds background gradients and noise after stacking.',
        'Unrejected anomalous frames let satellite trails or clouds contaminate the stack.',
        'Stretching before gradient removal produces large colour patches.',
        'Premature or excessive stretching blows out nebula and noise together.',
        'The same saturation on stars and nebula either shifts nebula colour or clips stars.',
        'Excessive denoising erases detail, and output sharpening then creates halos.'
      ],
      tools: '你需要能完成校准、堆栈、背景提取与色彩校准的工具。参考：Siril（开源全流程）、PixInsight（付费）、GraXpert（背景/降噪）、DeepSkyStacker。',
      toolsEn: 'You need calibration, stacking, background extraction and colour calibration. Examples: Siril (open-source workflow), PixInsight (paid), GraXpert (background/denoise), DeepSkyStacker.'
    },
    planetary: {
      skip: [
        '不拍高帧率视频，选帧没有足够清晰样本。',
        '不排序选帧，堆栈混入模糊帧，锐度反而下降。',
        '选帧比例过高会拖累结果；过低则信噪比不足。',
        '不对齐，边缘细节会被平均掉。',
        '锐化过度产生振铃，看似更清楚其实是伪细节。',
        'RGB 未对齐，月面或行星边缘出现彩边。',
        '不检查振铃与彩边，输出后无法补救。'
      ],
      skipEn: [
        'Without high-frame-rate video there are too few sharp samples to select.',
        'Without ranking, blurred frames enter the stack and reduce sharpness.',
        'Selecting too high a percentage includes blur; too low a percentage lacks signal-to-noise.',
        'Without alignment, edge detail is averaged away.',
        'Over-sharpening creates ringing that looks like detail but is an artefact.',
        'Misaligned RGB channels leave colour fringes on lunar or planetary limbs.',
        'Unchecked ringing and fringes cannot be fixed after export.'
      ],
      tools: '你需要能完成视频分解、选帧、堆栈与小波锐化的工具。参考：AutoStakkert!、RegiStax、Siril、PIPP（预处理）。',
      toolsEn: 'You need video splitting, frame selection, stacking and wavelet sharpening. Examples: AutoStakkert!, RegiStax, Siril, PIPP (pre-processing).'
    },
    'light-phenomena': {
      skip: [
        '先提亮阴影，高光死白后无法恢复。',
        '不确认高光信息，RAW 也救不回纯白。',
        '阴影提亮过度，噪点和色断层出现。',
        '色温过暖，画面失去真实暮色。',
        '天空与地景曝光差太大，单张无法兼顾。',
        '局部色彩不统一，天空出现偏色块。',
        '不放大检查，输出后才发现噪点和色带。'
      ],
      skipEn: [
        'Lifting shadows first can clip highlights beyond recovery.',
        'Without checking highlight information, even RAW cannot recover pure white.',
        'Excessive shadow lifting produces noise and posterization.',
        'Over-warming removes the true twilight colour.',
        'Too great a sky/foreground exposure range cannot be balanced in one frame.',
        'Inconsistent local colour creates patches in the sky.',
        'Without magnification checks, noise and banding only appear after export.'
      ],
      tools: '你需要能完成 RAW 高光恢复、渐变与局部调整的工具。参考：Lightroom、darktable（开源）、RawTherapee（开源）、Affinity Photo。',
      toolsEn: 'You need RAW highlight recovery, gradients and local adjustments. Examples: Lightroom, darktable (open source), RawTherapee (open source), Affinity Photo.'
    }
  };
})();
