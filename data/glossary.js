(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};

  // 术语均提供通俗解释、类比、严格定义与误区；无公式时保留空字符串。
  C.glossary = [
    // 坐标与球面天文（14）
    {
      id: "celestial-sphere", term: "天球", en: "celestial sphere", abbr: "", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "天球是把所有天体方向画在一个假想球面上的定位模型。", simpleEn: "The celestial sphere is an imaginary sphere used to map every astronomical direction.",
      analogy: "像站在全景影院中央，只记录画面方位，不管景物实际远近。", analogyEn: "It is like standing inside a panoramic theater and recording directions without the scenery's true distances.",
      definition: "以观测者或指定中心为原点、半径任意的几何球面，用球面坐标表示方向，不要求天体位于同一距离。", definitionEn: "A geometric sphere of arbitrary radius centered on an observer or reference point, representing directions by spherical coordinates without placing objects at equal distances.",
      formula: "", formulaEn: "", unit: "角度单位", unitEn: "angular units",
      misconception: "天球不是包裹宇宙且有实体边界的壳。", misconceptionEn: "The celestial sphere is neither a physical shell nor the boundary of the universe.", related: ["celestial-coordinates", "right-ascension"]
    },
    {
      id: "celestial-coordinates", term: "天球坐标", en: "celestial coordinates", abbr: "", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "天球坐标用两个角明确一个天体在天空中的方向。", simpleEn: "Celestial coordinates specify an object's sky direction with two angles.",
      analogy: "像地图上的经纬度，但定位的是视线方向而非地面地址。", analogyEn: "They resemble longitude and latitude, except that they locate a sight line rather than a ground address.",
      definition: "相对于选定天球参考架、基准大圆和原点定义的有序角度组，常见系统包括赤道、地平、黄道与银道坐标，精密使用须注明历元与参考架。", definitionEn: "Ordered angles defined relative to a chosen celestial frame, reference great circle, and origin, including equatorial, horizontal, ecliptic, and galactic systems; precise use requires a frame and epoch.",
      formula: "n = (cosδ cosα, cosδ sinα, sinδ)", formulaEn: "n = (cosδ cosα, cosδ sinα, sinδ) for equatorial coordinates", unit: "度、角分、角秒或小时", unitEn: "degrees, arcminutes, arcseconds, or hours",
      misconception: "同一数值在不同坐标系或历元中不一定指向同一天空方向。", misconceptionEn: "Identical numbers need not indicate the same direction in different systems or epochs.", related: ["right-ascension", "declination", "celestial-sphere"]
    },
    {
      id: "right-ascension", term: "赤经", en: "right ascension", abbr: "RA, α", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "赤经沿天赤道从春分点向东量，是赤道坐标中的经向角。", simpleEn: "Right ascension is the equatorial longitude-like angle measured eastward from the vernal equinox.",
      analogy: "像天空经度，但常用时间单位书写，因为周日转动便于换算。", analogyEn: "It is like celestial longitude written in time units because rotation makes time conversions convenient.",
      definition: "在指定天球参考架中，从春分点沿天赤道向东至目标时圈的角距离，常记为 α，范围为 0h 至 24h。", definitionEn: "In a specified celestial frame, the angular distance eastward along the celestial equator from the vernal equinox to the object's hour circle, denoted α and ranging from 0h to 24h.",
      formula: "1h = 15°；1m = 15′；1s = 15″", formulaEn: "1h = 15°; 1m = 15′; 1s = 15″", unit: "时、分、秒", unitEn: "hours, minutes, seconds",
      misconception: "赤经的时分秒是角度单位，不是目标升起的钟表时刻。", misconceptionEn: "Right-ascension time units encode angle, not the civil time at which an object rises.", related: ["declination", "sidereal-time", "precession"]
    },
    {
      id: "declination", term: "赤纬", en: "declination", abbr: "Dec, δ", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "赤纬表示目标在天赤道以北或以南多少角度。", simpleEn: "Declination gives an object's angular position north or south of the celestial equator.",
      analogy: "像天球纬度，赤道为零，北天极为正九十度。", analogyEn: "It resembles celestial latitude, with zero at the equator and +90° at the north celestial pole.",
      definition: "目标方向与天赤道所在平面之间的带符号角距，北正南负，常记为 δ，范围 −90° 至 +90°。", definitionEn: "The signed angular distance of a direction from the celestial-equatorial plane, positive north and negative south, denoted δ and bounded by −90° and +90°.",
      formula: "", formulaEn: "", unit: "度、角分、角秒", unitEn: "degrees, arcminutes, arcseconds",
      misconception: "赤纬为负不等于天体位于地平线以下。", misconceptionEn: "Negative declination does not mean an object is below the local horizon.", related: ["right-ascension", "celestial-equator", "altitude"]
    },
    {
      id: "altitude", term: "地平高度", en: "altitude", abbr: "h", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "地平高度是目标高出理想地平线多少度。", simpleEn: "Altitude is the angle of an object above the ideal horizon.",
      analogy: "像抬头看飞机时，视线相对水平面抬起的角度。", analogyEn: "It is like the upward tilt of your sight line to an aircraft above level ground.",
      definition: "在地平坐标系中，目标方向相对天文地平的仰角，天顶为 +90°，理想地平为 0°，地下为负。", definitionEn: "In horizontal coordinates, the elevation angle above the astronomical horizon, reaching +90° at the zenith, 0° on the ideal horizon, and negative values below it.",
      formula: "h = 90° − z", formulaEn: "h = 90° − z, where z is zenith angle", unit: "度", unitEn: "degrees",
      misconception: "地平高度不是天体离观测者的海拔或线性距离。", misconceptionEn: "Altitude is not an object's physical elevation or distance from the observer.", related: ["zenith", "horizon", "azimuth"]
    },
    {
      id: "azimuth", term: "方位角", en: "azimuth", abbr: "A", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "方位角告诉你沿地平线朝哪个方向寻找目标。", simpleEn: "Azimuth tells you which direction along the horizon faces a target.",
      analogy: "像罗盘读数，只回答朝哪边，不回答抬多高。", analogyEn: "It resembles a compass bearing, specifying direction but not elevation.",
      definition: "地平坐标中沿地平线从约定基准方向量至目标垂直圈的角，天文常用北起向东，但其他领域可能采用南起，须声明约定。", definitionEn: "The horizontal-coordinate angle along the horizon from a stated reference to the target's vertical circle; astronomy often uses north through east, but conventions vary and must be declared.",
      formula: "", formulaEn: "", unit: "度", unitEn: "degrees",
      misconception: "方位角并不全球统一从正北起算，使用前必须核对定义。", misconceptionEn: "Azimuth does not have a universally shared zero direction; its convention must be checked.", related: ["altitude", "horizon", "celestial-coordinates"]
    },
    {
      id: "horizon", term: "地平", en: "astronomical horizon", abbr: "", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "天文地平是经过观测者并垂直于当地铅垂线的理想平面。", simpleEn: "The astronomical horizon is the ideal plane through the observer perpendicular to local vertical.",
      analogy: "像绝对水平桌面的边界，不必等同眼前山海轮廓。", analogyEn: "It resembles the edge of a perfectly level tabletop rather than the visible skyline of hills and buildings.",
      definition: "与观测点天顶方向垂直的大圆所界定的理想参考，地平高度为零；自然地平还受地形遮挡，视地平另受观测高度和折射影响。", definitionEn: "An ideal reference great circle perpendicular to the observer's zenith direction at altitude zero; natural horizons include terrain and apparent horizons also depend on height and refraction.",
      formula: "h = 0°（理想天文地平）", formulaEn: "h = 0° for the ideal astronomical horizon", unit: "度", unitEn: "degrees",
      misconception: "看到远处山脊不代表那就是天文上高度为零的地平。", misconceptionEn: "A distant ridge is not necessarily the zero-altitude astronomical horizon.", related: ["altitude", "zenith", "atmospheric-extinction"]
    },
    {
      id: "zenith", term: "天顶", en: "zenith", abbr: "", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "天顶是观测者正上方的天空点。", simpleEn: "The zenith is the point directly above an observer.",
      analogy: "像竖直向上延长一支笔，笔尖所指的无限远方向。", analogyEn: "It is the infinitely distant direction obtained by extending a vertical pen straight upward.",
      definition: "当地铅垂线向上与天球相交的方向，地平高度 +90°、天顶距 0°；不同地点天顶一般不同。", definitionEn: "The upward intersection of local vertical with the celestial sphere, at altitude +90° and zenith distance zero; it generally differs among sites.",
      formula: "h = +90°；z = 0°", formulaEn: "h = +90°; z = 0°", unit: "度", unitEn: "degrees",
      misconception: "天顶不是北天极，也不会随恒星一起固定在赤道上空。", misconceptionEn: "The zenith is not the north celestial pole and is not fixed to a star.", related: ["altitude", "horizon", "celestial-pole"]
    },
    {
      id: "celestial-pole", term: "天极", en: "celestial pole", abbr: "", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "天极是地球自转轴延长与天球相交的南北两个方向。", simpleEn: "Celestial poles are the north and south directions where Earth's rotation axis meets the celestial sphere.",
      analogy: "像旋转雨伞的中轴指向，伞面星点仿佛绕它打转。", analogyEn: "They resemble the axis of a spinning umbrella around which star patterns appear to rotate.",
      definition: "在指定历元地球自转轴方向与天球的交点，赤纬约为 ±90°；岁差、章动和极移使其精确方向需要参考架定义。", definitionEn: "Intersections of Earth's rotation-axis direction with the celestial sphere at a stated epoch, near declination ±90°; precession, nutation, and polar motion require precise frame definitions.",
      formula: "", formulaEn: "", unit: "赤纬约 ±90°", unitEn: "declination approximately ±90°",
      misconception: "北极星很接近北天极，但并非永久精确停在天极上。", misconceptionEn: "Polaris is close to, but not permanently and exactly at, the north celestial pole.", related: ["declination", "precession", "equatorial-mount"]
    },
    {
      id: "ecliptic", term: "黄道", en: "ecliptic", abbr: "", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "黄道是太阳一年中相对恒星视运动所经过的大圆。", simpleEn: "The ecliptic is the great circle followed by the Sun's annual apparent path against the stars.",
      analogy: "像地球公转轨道平面投向天球的一道环形轨迹。", analogyEn: "It is like projecting Earth's orbital plane onto the celestial sphere as a great circle.",
      definition: "地球绕日轨道平面与指定天球参考架的交线，也对应太阳周年视运动轨迹；黄赤交角在 J2000.0 附近约 23.44°。", definitionEn: "The intersection of Earth's orbital plane with a specified celestial frame, also the Sun's annual apparent path; its obliquity to the equator is about 23.44° near J2000.0.",
      formula: "", formulaEn: "", unit: "黄赤交角约 23.44°", unitEn: "obliquity approximately 23.44°",
      misconception: "黄道不是太阳每日东升西落的周日轨迹。", misconceptionEn: "The ecliptic is not the Sun's daily east-to-west diurnal path.", related: ["celestial-equator", "zodiac", "solstice"]
    },
    {
      id: "celestial-equator", term: "天赤道", en: "celestial equator", abbr: "", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "天赤道是地球赤道平面延伸到天球的大圆。", simpleEn: "The celestial equator is the great circle formed by extending Earth's equatorial plane onto the celestial sphere.",
      analogy: "像把地球腰间的一圈线无限向外投影。", analogyEn: "It is like projecting Earth's waistline outward onto the sky.",
      definition: "与地球赤道共面且垂直于天轴的参考大圆，是赤道坐标赤纬零点，随所用参考架与历元定义。", definitionEn: "The reference great circle coplanar with Earth's equator and perpendicular to the celestial axis, defining zero declination in a stated frame and epoch.",
      formula: "δ = 0°", formulaEn: "δ = 0°", unit: "度", unitEn: "degrees",
      misconception: "天赤道不等于黄道，两者相交并有约二十三度多倾角。", misconceptionEn: "The celestial equator differs from the ecliptic; they intersect with an obliquity of over twenty-three degrees.", related: ["declination", "ecliptic", "celestial-pole"]
    },
    {
      id: "sidereal-time", term: "恒星时", en: "sidereal time", abbr: "ST", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "恒星时以遥远恒星方向为参考跟踪地球自转。", simpleEn: "Sidereal time tracks Earth's rotation relative to distant stellar directions.",
      analogy: "像以窗外远山而非太阳为参照判断转盘转过多少。", analogyEn: "It is like timing a rotating platform against distant mountains rather than the Sun.",
      definition: "以春分点相对参考子午圈的时角定义的时间系统；地方恒星时近似等于正在上中天的赤经，平恒星日约 23h56m04s。", definitionEn: "A time system defined by the hour angle of the vernal equinox relative to a reference meridian; local sidereal time approximates transiting right ascension, with a mean sidereal day near 23h56m04s.",
      formula: "H = LST − α", formulaEn: "H = LST − α for local hour angle H", unit: "时、分、秒", unitEn: "hours, minutes, seconds",
      misconception: "恒星时不是恒星自身携带的钟，也不等于民用时间。", misconceptionEn: "Sidereal time is neither a clock carried by stars nor identical to civil time.", related: ["right-ascension", "precession", "celestial-coordinates"]
    },
    {
      id: "precession", term: "岁差", en: "precession", abbr: "", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "岁差是地球自转轴方向缓慢摆动造成的坐标基准长期变化。", simpleEn: "Precession is the slow change of Earth's rotation-axis direction and coordinate references.",
      analogy: "像旋转陀螺的轴线缓慢画圆锥，而不是陀螺立刻倒下。", analogyEn: "It resembles the axis of a spinning top slowly tracing a cone rather than toppling immediately.",
      definition: "主要由日月对地球赤道隆起力矩引起、叠加行星效应的自转轴长期进动，使春分点沿黄道移动并改变赤道坐标，周期约 25800 年。", definitionEn: "Long-term axial motion driven mainly by lunar and solar torques on Earth's equatorial bulge with planetary contributions, moving the equinox along the ecliptic and changing equatorial coordinates over roughly 25800 years.",
      formula: "", formulaEn: "", unit: "常用角秒/年描述速率", unitEn: "often expressed in arcsec/yr",
      misconception: "岁差不等于地轴倾角在一年内消失，也不是地球公转轨道每年换面。", misconceptionEn: "Precession does not erase axial tilt within a year or replace Earth's orbital plane annually.", related: ["celestial-pole", "celestial-coordinates", "right-ascension"]
    },
    {
      id: "proper-motion", term: "自行", en: "proper motion", abbr: "μ", category: "坐标与球面天文", categoryEn: "Coordinates and Spherical Astronomy",
      simple: "自行是恒星方向在天球上逐年的缓慢改变。", simpleEn: "Proper motion is the gradual annual change of a star's direction on the celestial sphere.",
      analogy: "像远处飞机相对背景缓慢挪动，既可能横向飞行也可能斜向远离。", analogyEn: "It resembles an aircraft drifting against a background through transverse or oblique motion.",
      definition: "扣除视差等表观效应后，天体位置角随时间的变化率，常分解为赤经和赤纬分量，实际测量还需考虑太阳系运动与参考架。", definitionEn: "The time rate of angular position change after accounting for effects such as parallax, usually decomposed into right-ascension and declination components and measured relative to a defined frame.",
      formula: "μα* = μα cosδ；μ = √(μα*² + μδ²)", formulaEn: "μα* = μα cosδ; μ = √(μα*² + μδ²)", unit: "角秒/年或毫角秒/年", unitEn: "arcsec/yr or mas/yr",
      misconception: "自行大不一定恒星空间速度大，也可能只是距离很近。", misconceptionEn: "Large proper motion need not mean large space velocity; the star may simply be nearby.", related: ["parallax", "right-ascension", "declination"]
    },
    // 观测与仪器（15）
    {
      id: "apparent-magnitude", term: "视星等", en: "apparent magnitude", abbr: "m", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "视星等用对数数字表示天体在观测者看来有多亮，数值越小越亮。", simpleEn: "Apparent magnitude logarithmically expresses how bright an object appears, with smaller numbers indicating greater brightness.",
      analogy: "像按对数排亮度的路灯标尺，近灯和强灯都可能读数小。", analogyEn: "It is like a logarithmic streetlight scale on which both nearby and powerful lamps can score brightly.",
      definition: "在指定测光系统与波段内，由观测流量相对标准零点定义的量，未扣除距离影响；视星等也可指大气外或特定改正后的约定量，须注明。", definitionEn: "A quantity defined from observed flux relative to a standard zero point in a specified photometric system and band, before removing distance effects; atmospheric and other conventions must be stated.",
      formula: "m₁−m₂ = −2.5 log₁₀(F₁/F₂)", formulaEn: "m₁−m₂ = −2.5 log₁₀(F₁/F₂) in the same band", unit: "星等，无量纲对数标度", unitEn: "magnitude, a dimensionless logarithmic scale",
      misconception: "视星等越小越亮，而且亮并不必然表示光度大或距离近。", misconceptionEn: "Smaller apparent magnitude is brighter, but brightness alone proves neither high luminosity nor small distance.", related: ["absolute-magnitude", "luminosity", "atmospheric-extinction"]
    },
    {
      id: "absolute-magnitude", term: "绝对星等", en: "absolute magnitude", abbr: "M", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "绝对星等把天体统一放到十秒差距处，以便比较固有亮度。", simpleEn: "Absolute magnitude places objects at a common ten-parsec distance for intrinsic-brightness comparison.",
      analogy: "像把不同路灯移到同一距离再比较谁更强。", analogyEn: "It is like moving every streetlight to the same distance before comparing output.",
      definition: "天体在 10 pc 标准距离、同一波段和规定消光约定下的视星等；太阳等天体另有全波段绝对星等定义，不能混用波段。", definitionEn: "The apparent magnitude an object would have at 10 pc in the same band under a stated extinction convention; bolometric and band-specific absolute magnitudes must not be conflated.",
      formula: "m−M = 5 log₁₀(d/10 pc)（无消光）", formulaEn: "m−M = 5 log₁₀(d/10 pc) without extinction", unit: "星等", unitEn: "magnitudes",
      misconception: "绝对星等不是把天体实际移动，也不等于质量、大小或年龄。", misconceptionEn: "Absolute magnitude does not physically move an object or directly give its mass, size, or age.", related: ["apparent-magnitude", "parsec", "luminosity"]
    },
    {
      id: "telescope-aperture", term: "望远镜口径", en: "telescope aperture", abbr: "D", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "口径是主镜或物镜有效集光直径，影响集光力和衍射极限。", simpleEn: "Aperture is the effective light-collecting diameter of an objective, affecting light grasp and diffraction.",
      analogy: "像水桶接雨的开口，面积越大，单位时间接到越多。", analogyEn: "It resembles a rain bucket's opening: greater area collects more in a given time.",
      definition: "望远镜入瞳的有效直径；无中心遮挡圆口径集光面积比例于 D²，衍射角尺度比例于 λ/D，实际性能还受遮挡和像差影响。", definitionEn: "The effective entrance-pupil diameter of a telescope; an unobstructed circular aperture has collecting area proportional to D² and diffraction scale proportional to λ/D, with obstructions and aberrations affecting performance.",
      formula: "A = πD²/4；θ ≈ 1.22λ/D", formulaEn: "A = πD²/4; θ ≈ 1.22λ/D for an unobstructed circular aperture", unit: "毫米、厘米或米", unitEn: "millimeters, centimeters, or meters",
      misconception: "口径不是焦距，也不是放大倍率；大口径并不自动消除大气模糊。", misconceptionEn: "Aperture is neither focal length nor magnification, and a larger aperture does not remove atmospheric blur.", related: ["angular-resolution", "focal-length", "focal-ratio"]
    },
    {
      id: "focal-length", term: "焦距", en: "focal length", abbr: "f", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "焦距描述光学系统把平行光聚焦的位置尺度，并影响成像比例。", simpleEn: "Focal length describes where collimated light focuses and sets image scale.",
      analogy: "像放大镜聚光时，镜片到清晰亮斑的特征距离。", analogyEn: "It resembles the characteristic distance from a magnifier to its sharp focused spot.",
      definition: "光学系统近轴模型中主平面与相应焦点之间的距离；望远镜物镜焦距与目镜焦距之比给角放大率，等效焦距会随附加镜改变。", definitionEn: "In the paraxial model, the distance between a principal plane and its corresponding focal point; objective-to-eyepiece focal-length ratio gives visual magnification, while accessories alter effective focal length.",
      formula: "N = f/D", formulaEn: "N = f/D for focal ratio N and aperture D", unit: "毫米或米", unitEn: "millimeters or meters",
      misconception: "焦距更长不表示口径更大，也不必然表示集光力更强。", misconceptionEn: "Longer focal length does not imply larger aperture or greater light grasp.", related: ["focal-ratio", "eyepiece", "telescope-aperture"]
    },
    {
      id: "focal-ratio", term: "焦比", en: "focal ratio", abbr: "N, f/#", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "焦比是焦距除以口径，常用于描述系统成像比例与曝光特性。", simpleEn: "Focal ratio is focal length divided by aperture and characterizes image scale and exposure behavior.",
      analogy: "像同一水桶配不同长度的导流管，但不能只看管子判断接水量。", analogyEn: "It is like pairing one bucket with different tubes; tube length alone does not set collection area.",
      definition: "光学系统有效焦距 f 与入瞳直径 D 的无量纲比值 N=f/D；摄影中常写 f/N，延展源像面照度与多因素相关，不仅由焦比决定。", definitionEn: "The dimensionless ratio N=f/D of effective focal length to entrance-pupil diameter, written f/N in photography; extended-source irradiance also depends on transmission and other factors.",
      formula: "N = f/D", formulaEn: "N = f/D", unit: "无量纲", unitEn: "dimensionless",
      misconception: "同焦比不等于同口径、同分辨率或同真实视场。", misconceptionEn: "Equal focal ratios do not guarantee equal apertures, resolutions, or true fields.", related: ["focal-length", "telescope-aperture", "exposure-time"]
    },
    {
      id: "angular-resolution", term: "角分辨率", en: "angular resolution", abbr: "θ", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "角分辨率描述把靠得很近的两个方向区分开的能力。", simpleEn: "Angular resolution describes the ability to distinguish closely spaced directions.",
      analogy: "像远处两车灯的间距，眼神或仪器不足时并成一个亮点。", analogyEn: "It resembles two distant headlights merging into one point when the eye or instrument cannot separate them.",
      definition: "成像系统分辨角结构的特征尺度，可用瑞利判据、点扩散函数 FWHM 等约定表示，实际由衍射、像差、视宁和采样共同限制。", definitionEn: "A characteristic angular scale for resolving structure, defined by conventions such as Rayleigh's criterion or PSF FWHM and limited in practice by diffraction, aberration, seeing, and sampling.",
      formula: "θ ≈ 1.22λ/D", formulaEn: "θ ≈ 1.22λ/D in radians for Rayleigh's circular-aperture criterion", unit: "弧度、角秒", unitEn: "radians, arcseconds",
      misconception: "提高放大率不能改变物镜本身的衍射角分辨率。", misconceptionEn: "Increasing magnification does not improve the objective's intrinsic diffraction-limited angular resolution.", related: ["telescope-aperture", "seeing", "eyepiece"]
    },
    {
      id: "seeing", term: "视宁度", en: "astronomical seeing", abbr: "", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "视宁度描述大气湍流让星像模糊、晃动的程度。", simpleEn: "Seeing describes atmospheric turbulence-induced blurring and motion of star images.",
      analogy: "像隔着热水上方的气流看物体，轮廓不断抖动。", analogyEn: "It resembles viewing an object through shimmering air above hot water or pavement.",
      definition: "天文观测中由光路大气折射率湍流造成的图像质量条件，常以长曝光星像 FWHM 角宽表示，数值越小通常越好。", definitionEn: "Observing-image quality caused by refractive-index turbulence along the light path, often quantified by the FWHM of a long-exposure stellar image, with smaller angles generally better.",
      formula: "", formulaEn: "", unit: "角秒", unitEn: "arcseconds",
      misconception: "视宁度不是透明度；晴空很透时仍可能有很差的星像抖动。", misconceptionEn: "Seeing is not transparency; a very clear sky can still produce strongly blurred or moving images.", related: ["angular-resolution", "atmospheric-extinction", "signal-to-noise"]
    },
    {
      id: "limiting-magnitude", term: "极限星等", en: "limiting magnitude", abbr: "", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "极限星等是在特定条件下能可靠探测的最暗星等阈值。", simpleEn: "Limiting magnitude is the faintest magnitude detectable reliably under specified conditions.",
      analogy: "像嘈杂房间里刚好还能听见的最轻声音，房间与耳朵都影响阈值。", analogyEn: "It resembles the quietest sound audible in a noisy room, depending on both the room and listener.",
      definition: "给定观测系统、曝光、天空背景、目标和检测判据下的星等探测限，可指目视或仪器极限，报告时应说明信噪比或成功率。", definitionEn: "A magnitude detection threshold for a stated system, exposure, sky background, target type, and detection criterion, visual or instrumental, ideally accompanied by SNR or completeness.",
      formula: "", formulaEn: "", unit: "星等", unitEn: "magnitudes",
      misconception: "极限星等不是望远镜永远固定的参数，数值越大代表能测越暗。", misconceptionEn: "Limiting magnitude is not a fixed telescope constant; larger values indicate fainter detectable objects.", related: ["apparent-magnitude", "light-pollution", "signal-to-noise"]
    },
    {
      id: "field-of-view", term: "视场", en: "field of view", abbr: "FOV", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "视场是仪器一次能看到或拍到的天空角范围。", simpleEn: "Field of view is the angular sky region visible or recorded at once.",
      analogy: "像窗户框住的景色，窗框越大不代表远处物体被放得越大。", analogyEn: "It resembles scenery framed by a window; a wider frame does not itself magnify distant objects.",
      definition: "由光学系统、光阑与探测器共同确定的角覆盖，目视可用真实视场角描述，摄影常用传感器尺寸和等效焦距计算两方向视场。", definitionEn: "Angular coverage set by optics, stops, and detector; visual observing uses true angular field, while imaging fields along sensor axes depend on sensor dimensions and effective focal length.",
      formula: "TFOV ≈ AFOV/M（目镜近似）", formulaEn: "TFOV ≈ AFOV/M as an eyepiece approximation", unit: "度、角分", unitEn: "degrees, arcminutes",
      misconception: "表观视场是目镜参数，不能直接当作望远镜在天空的真实视场。", misconceptionEn: "Eyepiece apparent field is not automatically the telescope's true field on the sky.", related: ["eyepiece", "focal-length", "angular-resolution"]
    },
    {
      id: "eyepiece", term: "目镜", en: "eyepiece", abbr: "", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "目镜放大物镜形成的实像，并影响倍率、出瞳和视场。", simpleEn: "An eyepiece magnifies the objective's real image and affects magnification, exit pupil, and field.",
      analogy: "像用放大镜查看投影仪已经在屏上形成的细节。", analogyEn: "It resembles using a magnifier to inspect an image already formed by a projector.",
      definition: "位于望远镜焦平面附近、供眼睛观察中间像的多元光学组件，其焦距、视场光阑、畸变和出瞳距离决定使用性能。", definitionEn: "A multi-element optical assembly near the telescope focal plane for viewing an intermediate image, characterized by focal length, field stop, distortion, and eye relief.",
      formula: "M = f物/f目；d出瞳 = D/M", formulaEn: "M = f_objective/f_eyepiece; exit pupil d = D/M", unit: "焦距用毫米，倍率无量纲", unitEn: "focal length in mm; magnification dimensionless",
      misconception: "目镜不能独立决定集光力，短焦距目镜也不保证更清晰。", misconceptionEn: "An eyepiece does not independently set light grasp, and shorter focal length does not guarantee sharper views.", related: ["focal-length", "field-of-view", "telescope-aperture"]
    },
    {
      id: "equatorial-mount", term: "赤道仪", en: "equatorial mount", abbr: "", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "赤道仪用对准天极的轴，以单轴转动补偿恒星周日运动。", simpleEn: "An equatorial mount compensates diurnal stellar motion by rotating about a pole-aligned axis.",
      analogy: "像把旋转云台的一根轴与地球自转轴平行。", analogyEn: "It resembles aligning one axis of a rotating camera head parallel to Earth's rotation axis.",
      definition: "具有极轴与赤纬轴的望远镜支架，理想极轴平行地轴并以恒星速率反向跟踪；实际指向还受对极轴、弯曲与周期误差影响。", definitionEn: "A telescope mount with polar and declination axes, ideally aligning the polar axis with Earth's axis and tracking at sidereal rate; alignment, flexure, and periodic error affect actual tracking.",
      formula: "恒星跟踪角速率约 15.041″/平太阳秒", formulaEn: "sidereal tracking rate ≈ 15.041 arcsec per mean solar second", unit: "角秒/秒", unitEn: "arcsec/s",
      misconception: "装上赤道仪不会自动对准目标，GoTo 校准也不等于精确对极轴。", misconceptionEn: "An equatorial mount does not automatically find targets, and GoTo alignment is not the same as polar alignment.", related: ["sidereal-time", "celestial-pole", "star-trailing"]
    },
    {
      id: "atmospheric-extinction", term: "大气消光", en: "atmospheric extinction", abbr: "A", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "大气消光是星光穿过地球大气时被吸收和散射而变暗。", simpleEn: "Atmospheric extinction is dimming by absorption and scattering in Earth's atmosphere.",
      analogy: "像穿过薄雾看灯，路越长、雾越浓，光损失通常越多。", analogyEn: "It resembles viewing a lamp through haze, with greater loss over longer or denser paths.",
      definition: "地球大气对特定波长辐射通量的衰减，常以星等表示并随天顶距、气团、波长和大气成分变化；星际消光是另一物理路径。", definitionEn: "Wavelength-dependent attenuation of flux by Earth's atmosphere, often in magnitudes and varying with zenith distance, airmass, and atmospheric composition; it is distinct from interstellar extinction.",
      formula: "m = m₀ + kX（均匀平面大气一阶近似）", formulaEn: "m = m₀ + kX as a first-order uniform plane-atmosphere approximation", unit: "星等", unitEn: "magnitudes",
      misconception: "消光不只发生在多云天，晴朗大气也会让低高度星变暗。", misconceptionEn: "Extinction occurs even in clear air and dims low-altitude objects; clouds are not required.", related: ["altitude", "apparent-magnitude", "seeing"]
    },
    {
      id: "light-pollution", term: "光污染", en: "light pollution", abbr: "", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "光污染是人造光造成的天空变亮和其他不良照明影响。", simpleEn: "Light pollution is adverse artificial lighting, including brightening of the night sky.",
      analogy: "像在手电筒旁看萤火虫，背景太亮会淹没微弱信号。", analogyEn: "It resembles watching fireflies beside a flashlight, whose background overwhelms faint signals.",
      definition: "不当或过量人工照明造成的眩光、光侵入、杂散光和天空辉光，天文学中重点影响目标与背景对比、极限星等及测光定标。", definitionEn: "Glare, light trespass, clutter, and skyglow from inappropriate or excessive artificial light, affecting astronomical contrast, limiting magnitude, and photometric calibration.",
      formula: "", formulaEn: "", unit: "天空亮度可用 mag/arcsec²", unitEn: "sky brightness may use mag/arcsec²",
      misconception: "使用滤光片不能消除所有光污染，尤其不能恢复原被淹没的光子信息。", misconceptionEn: "Filters cannot remove all light pollution or recover information already overwhelmed by background photons.", related: ["limiting-magnitude", "signal-to-noise", "apparent-magnitude"]
    },
    {
      id: "signal-to-noise", term: "信噪比", en: "signal-to-noise ratio", abbr: "SNR, S/N", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "信噪比比较想测的信号强度与随机起伏大小。", simpleEn: "Signal-to-noise ratio compares desired signal strength with random fluctuations.",
      analogy: "像在雨声中听人说话，既取决于说话声也取决于背景起伏。", analogyEn: "It resembles hearing speech in rain, depending on both the voice and background fluctuations.",
      definition: "按明确估计量定义的信号与噪声标准差或功率之比，数字探测器中需包括源光子、天空、暗电流、读出与定标噪声，系统偏差不等同随机噪声。", definitionEn: "A defined ratio of signal to noise standard deviation or power, including source, sky, dark, readout, and calibration terms for detectors; systematic bias is distinct from random noise.",
      formula: "SNR = S/σ（采用标准差定义时）", formulaEn: "SNR = S/σ when σ is the noise standard deviation", unit: "无量纲", unitEn: "dimensionless",
      misconception: "高信噪比不保证模型正确，也不自动排除系统误差。", misconceptionEn: "High SNR does not prove a model correct or eliminate systematic errors.", related: ["measurement-uncertainty", "image-stacking", "dynamic-range"]
    },
    {
      id: "measurement-uncertainty", term: "测量不确定度", en: "measurement uncertainty", abbr: "σ", category: "观测与仪器", categoryEn: "Observing and Instrumentation",
      simple: "测量不确定度定量描述所得数值因认识有限而不确定的程度。", simpleEn: "Measurement uncertainty quantifies limited knowledge about a measured value.",
      analogy: "像报身高时同时给刻度与姿势范围，而不是假装最后一位绝对准确。", analogyEn: "It resembles reporting height with scale and posture limitations instead of treating the last digit as exact.",
      definition: "表征合理归属于被测量的值之分散性的非负参数，可由统计或模型评定，常以标准不确定度、区间和协方差报告；误差是未知真值差，两者概念不同。", definitionEn: "A nonnegative parameter characterizing dispersion of values reasonably attributable to a measurand, evaluated statistically or by models and reported with intervals or covariance; it differs from unknown true error.",
      formula: "u_y² = Σ(∂f/∂x_i)²u_i²（独立小误差一阶传播）", formulaEn: "u_y² = Σ(∂f/∂x_i)²u_i² for first-order propagation of independent small uncertainties", unit: "与被测量或标准差一致", unitEn: "same as the measurand or standard deviation",
      misconception: "多写几位数字不能降低不确定度，小误差棒也可能漏掉系统项。", misconceptionEn: "Extra digits do not reduce uncertainty, and small error bars can still omit systematics.", related: ["signal-to-noise", "apparent-magnitude", "parallax"]
    },
    // 恒星与光谱（18）
    {
      id: "spectral-type", term: "光谱型", en: "spectral type", abbr: "", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "光谱型用一组谱线特征把恒星按大气温度和光度级分类。", simpleEn: "Spectral type classifies stars by atmospheric temperature and luminosity through spectral features.",
      analogy: "像按多种体温和体检指标分型，而不是只看一张照片的颜色。", analogyEn: "It resembles medical typing from several measurements rather than judging color in one photograph.",
      definition: "依据标准光谱中谱线比、分子带和连续谱确定的分类，MK 系统温度序列主要为 O、B、A、F、G、K、M，可再分子类及 I、V 等光度级。", definitionEn: "A classification from line ratios, molecular bands, and continua in standard spectra; the MK sequence runs mainly O, B, A, F, G, K, M with subclasses and luminosity classes such as I and V.",
      formula: "", formulaEn: "", unit: "光谱型与光度级符号", unitEn: "spectral and luminosity-class notation",
      misconception: "字母不是元素含量排名，谱线强也不直接等于该元素更丰富。", misconceptionEn: "The letters are not an abundance ranking, and a stronger line does not directly mean greater abundance.", related: ["main-sequence", "blackbody", "quantum-energy-level"]
    },
    {
      id: "main-sequence", term: "主序", en: "main sequence", abbr: "MS", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "主序是核心稳定氢燃烧恒星在赫罗图上形成的集中序列。", simpleEn: "The main sequence is the HR-diagram locus of stars stably burning hydrogen in their cores.",
      analogy: "像人群成年阶段的健康分布，而非一条恒星在空间里行走的路。", analogyEn: "It resembles a broad adult-life distribution, not a road through space traveled by stars.",
      definition: "以核心氢聚变、总体流体静力学与热平衡为特征的恒星演化阶段，在不同质量和成分下占据温度—光度图带状区域，光度级通常为 V。", definitionEn: "An evolutionary phase of core hydrogen fusion with approximate hydrostatic and thermal equilibrium, occupying a mass- and composition-dependent band in temperature–luminosity space, usually luminosity class V.",
      formula: "", formulaEn: "", unit: "", unitEn: "",
      misconception: "主序星并非质量、年龄都相同，也不代表恒星永远不变。", misconceptionEn: "Main-sequence stars do not share one mass or age, and they still evolve slowly.", related: ["hr-diagram", "nuclear-fusion", "stellar-evolution"]
    },
    {
      id: "red-giant", term: "红巨星", en: "red giant", abbr: "RG", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "红巨星是外层大幅膨胀、表面较冷而光度较高的演化恒星。", simpleEn: "A red giant is an evolved star with an expanded envelope, cool surface, and high luminosity.",
      analogy: "像把同样发光区域铺成巨大薄幕，每平方米较凉，总面积却很大。", analogyEn: "It resembles spreading emission over an enormous curtain: each area is cooler, but total area is vast.",
      definition: "核心氢耗尽后的一类演化状态，具有收缩核心或核心燃烧区与膨胀富氢包层，有效温度较低且半径远大于原主序阶段，具体路径随质量而异。", definitionEn: "An evolved state after core hydrogen exhaustion with a contracting or burning core and expanded hydrogen-rich envelope, combining lower effective temperature and much larger radius than its main-sequence phase.",
      formula: "L = 4πR²σT_eff⁴（近似）", formulaEn: "L = 4πR²σT_eff⁴ approximately", unit: "有效温度用 K，半径用 m 或 R☉", unitEn: "temperature in K; radius in m or R☉",
      misconception: "红巨星表面较冷不表示核心也冷，核心反而可以极热。", misconceptionEn: "A cool red-giant surface does not imply a cool core; its core can be extremely hot.", related: ["supergiant", "stellar-evolution", "hr-diagram"]
    },
    {
      id: "supergiant", term: "超巨星", en: "supergiant", abbr: "", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "超巨星是光度级很高、半径和质量通常很大的演化恒星。", simpleEn: "A supergiant is a very high-luminosity evolved star, usually with large radius and mass.",
      analogy: "像恒星中的大型灯塔，耗能快、亮度高，但不一定都呈红色。", analogyEn: "It resembles a giant lighthouse with rapid energy use and high output, not necessarily red.",
      definition: "光度级通常为 I 的高光度恒星，包括蓝、黄、红超巨星，多由较大质量恒星演化而来，也可出现不同形成与演化情形。", definitionEn: "Very luminous stars generally of luminosity class I, including blue, yellow, and red supergiants, commonly but not exclusively produced by massive-star evolution.",
      formula: "", formulaEn: "", unit: "光度级 I", unitEn: "luminosity class I",
      misconception: "超巨星不是单纯体积最大的星，也不保证最终爆发方式完全相同。", misconceptionEn: "Supergiant does not mean merely the largest star or guarantee one universal explosive outcome.", related: ["red-giant", "supernova", "spectral-type"]
    },
    {
      id: "white-dwarf", term: "白矮星", en: "white dwarf", abbr: "WD", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "白矮星是类太阳等恒星留下的致密高温遗迹，主要靠冷却发光。", simpleEn: "A white dwarf is a compact hot stellar remnant that shines mainly by cooling.",
      analogy: "像熄炉后仍炙热的致密炭块，不靠继续大规模燃烧维持亮度。", analogyEn: "It resembles a dense ember remaining hot after the furnace, without sustained large-scale burning.",
      definition: "通常由低至中质量恒星演化形成的电子简并核心遗迹，典型半径接近地球、质量低于约 1.4 M☉ 的适用极限，成分与质量多样。", definitionEn: "Typically the electron-degenerate remnant core of a low- or intermediate-mass star, with roughly Earth-sized radius and masses below an applicable limit near 1.4 M☉, with diverse masses and compositions.",
      formula: "", formulaEn: "", unit: "质量常用 M☉", unitEn: "mass often in M☉",
      misconception: "白矮星不是行星状星云本身，也通常不靠稳定氢聚变发光。", misconceptionEn: "A white dwarf is not its surrounding planetary nebula and usually does not shine through stable hydrogen fusion.", related: ["degeneracy-pressure", "planetary-nebula", "stellar-evolution"]
    },
    {
      id: "neutron-star", term: "中子星", en: "neutron star", abbr: "NS", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "中子星是大质量恒星坍缩后可能留下的城市尺度致密天体。", simpleEn: "A neutron star is a city-sized compact object that can remain after massive-star collapse.",
      analogy: "像把超过太阳的质量压进约二十千米直径的极端实验室。", analogyEn: "It is like compressing more than a solar mass into an extreme laboratory roughly twenty kilometers across.",
      definition: "主要由简并中子及其他致密物质构成、由核物态方程和引力共同决定结构的致密遗迹，部分表现为脉冲星或磁星，最大质量仍依赖物态方程。", definitionEn: "A compact remnant composed mainly of degenerate neutrons and other dense matter, structured by nuclear physics and gravity; some appear as pulsars or magnetars, and maximum mass depends on the equation of state.",
      formula: "", formulaEn: "", unit: "质量常用 M☉，半径用 km", unitEn: "mass in M☉; radius in km",
      misconception: "中子星并非由纯中子均匀构成，也不是所有大质量星的必然结局。", misconceptionEn: "Neutron stars are not perfectly uniform pure neutrons and are not the inevitable remnant of every massive star.", related: ["supernova", "gravitational-wave", "degeneracy-pressure"]
    },
    {
      id: "black-hole", term: "黑洞", en: "black hole", abbr: "BH", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "黑洞是具有事件视界、光也无法从其内部逃逸到远方的时空区域。", simpleEn: "A black hole is a spacetime region with an event horizon from which light cannot escape to distant observers.",
      analogy: "像一条因果单向边界，不是远处会主动吞掉一切的宇宙吸尘器。", analogyEn: "It resembles a one-way causal boundary, not a cosmic vacuum actively swallowing everything at large distance.",
      definition: "广义相对论中由事件视界界定的时空区域，经典非旋转不带电情形用 Schwarzschild 解描述，天体物理黑洞可由引力坍缩形成并旋转。", definitionEn: "A spacetime region bounded by an event horizon in general relativity, described classically by Schwarzschild geometry when static and uncharged and formed astrophysically through collapse, often with rotation.",
      formula: "r_S = 2GM/c²（非旋转不带电）", formulaEn: "r_S = 2GM/c² for a nonrotating uncharged black hole", unit: "r_S 用米", unitEn: "r_S in meters",
      misconception: "事件视界不是固体表面，同质量黑洞在远场不比原恒星额外吸引。", misconceptionEn: "An event horizon is not solid, and an equal-mass black hole exerts no extra remote attraction compared with the original star.", related: ["general-relativity", "neutron-star", "gravitational-wave"]
    },
    {
      id: "binary-star", term: "双星", en: "binary star", abbr: "", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "双星是两颗受共同引力束缚并绕质心运动的恒星系统。", simpleEn: "A binary star is two gravitationally bound stars orbiting their common barycenter.",
      analogy: "像绕共同支点转动的哑铃，质量较大者离支点更近。", analogyEn: "It resembles a dumbbell rotating about a balance point, with the heavier star closer to that point.",
      definition: "由两颗具有物理引力联系的恒星组成的系统，可通过分辨成像、光谱速度、食或天体测量识别；仅视线接近的光学双星不属物理双星。", definitionEn: "A physically gravitationally associated pair of stars identified through resolved imaging, spectroscopy, eclipses, or astrometry; an optical line-of-sight pair is not a physical binary.",
      formula: "P² = 4π²a³/[G(m₁+m₂)]", formulaEn: "P² = 4π²a³/[G(m₁+m₂)] for the relative two-body orbit", unit: "P 用 s，a 用 m，质量用 kg", unitEn: "P in s, a in m, masses in kg",
      misconception: "图上靠得近的两颗星不一定是双星，双星也不一定都能望远镜分开。", misconceptionEn: "Apparently close stars need not be binary, and real binaries need not be visually resolvable.", related: ["keplers-laws", "doppler-effect", "proper-motion"]
    },
    {
      id: "parallax", term: "视差", en: "parallax", abbr: "p", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "视差是观测位置改变造成天体相对背景方向的表观变化。", simpleEn: "Parallax is an apparent direction change caused by a change in observer position.",
      analogy: "像交替左右眼看近手指，它相对远墙的位置会跳动。", analogyEn: "It resembles a nearby finger shifting against a far wall when viewed alternately with each eye.",
      definition: "由有限基线产生的几何角位移，天文周年视差以 1 au 基线定义；近星视差较大，精密测量需同时拟合位置、自行和仪器系统项。", definitionEn: "A geometric angular displacement across a finite baseline; annual astronomical parallax uses a 1 au baseline, is larger for nearer stars, and requires joint fitting with position, motion, and systematics.",
      formula: "d(pc) = 1/p(″)", formulaEn: "d(pc) = 1/p(arcsec)", unit: "角秒或毫角秒", unitEn: "arcseconds or milliarcseconds",
      misconception: "视差不是恒星真实绕小圆运动，低信噪比视差也不能机械倒数。", misconceptionEn: "Parallax is not physical circular stellar motion, and low-SNR measurements cannot safely be inverted mechanically.", related: ["parsec", "astronomical-unit", "proper-motion"]
    },
    {
      id: "doppler-effect", term: "多普勒效应", en: "Doppler effect", abbr: "", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "多普勒效应让波源与观测者的相对运动改变所测波长和频率。", simpleEn: "The Doppler effect changes measured wavelength and frequency through relative source–observer motion.",
      analogy: "像救护车接近时音调较高、远离时音调较低，但星光用谱线测。", analogyEn: "It resembles an ambulance siren's pitch rising on approach and falling on recession, measured in starlight through spectral lines.",
      definition: "由波源、介质或观测者相对运动造成的观测频移，天文低速径向情形可由谱线静止与观测波长估计径向速度，只测视线分量。", definitionEn: "Observed frequency shifts caused by relative source, medium, or observer motion; astronomical low-speed radial velocities can be inferred from rest and observed wavelengths and measure only line-of-sight motion.",
      formula: "Δλ/λ₀ ≈ vᵣ/c（|vᵣ|≪c）", formulaEn: "Δλ/λ₀ ≈ vᵣ/c for |vᵣ|≪c", unit: "径向速度用 m/s 或 km/s", unitEn: "radial velocity in m/s or km/s",
      misconception: "红移不总是普通远离运动，还可能是宇宙膨胀或引力红移。", misconceptionEn: "Redshift is not always ordinary recession; cosmological expansion and gravity can also produce it.", related: ["redshift", "binary-star", "exoplanet"]
    },
    {
      id: "hr-diagram", term: "赫罗图", en: "Hertzsprung–Russell diagram", abbr: "HRD", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "赫罗图把恒星按温度或颜色和光度或绝对星等排列。", simpleEn: "The HR diagram plots stars by temperature or color against luminosity or absolute magnitude.",
      analogy: "像把体检对象按体表温度和总输出功率放到一张分布图上。", analogyEn: "It resembles a population chart of surface temperature against total power output.",
      definition: "恒星有效温度、光谱型或颜色与光度、绝对星等之间的关系图，理论图与观测颜色—星等图需模型转换，可揭示主序、巨星和白矮星区域。", definitionEn: "A relation of stellar effective temperature, spectral type, or color to luminosity or absolute magnitude; theoretical and observational versions require model conversion and reveal main-sequence, giant, and white-dwarf loci.",
      formula: "L = 4πR²σT_eff⁴（球形近似）", formulaEn: "L = 4πR²σT_eff⁴ for a spherical approximation", unit: "温度 K，光度 W 或 L☉", unitEn: "temperature in K; luminosity in W or L☉",
      misconception: "图上相邻不表示空间相邻，单张图也不是恒星年龄的直接录像。", misconceptionEn: "Adjacent plotted stars need not be spatial neighbors, and one diagram is not a direct movie of age.", related: ["main-sequence", "luminosity", "stellar-evolution"]
    },
    {
      id: "luminosity", term: "光度", en: "luminosity", abbr: "L", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "光度是天体单位时间向各方向辐射的总能量。", simpleEn: "Luminosity is an object's total radiated energy per unit time in all directions.",
      analogy: "像灯泡的总功率，不是站在某处觉得它有多刺眼。", analogyEn: "It resembles a bulb's total power rather than how glaring it seems from one location.",
      definition: "天体在所有方向、指定波段或全波段的辐射功率，必须区分带光度与热光度；观测流量需距离和消光改正才能推断光度。", definitionEn: "Radiated power over all directions within a stated band or bolometrically; band and bolometric luminosities differ, and observed flux requires distance and extinction treatment for inference.",
      formula: "F = L/(4πd²)；L = 4πR²σT_eff⁴", formulaEn: "F = L/(4πd²) for isotropic flux; L = 4πR²σT_eff⁴ for a spherical approximation", unit: "瓦特或太阳光度 L☉", unitEn: "watts or solar luminosities L☉",
      misconception: "光度大不等于看起来必亮，视亮度还取决于距离与消光。", misconceptionEn: "High luminosity does not guarantee high apparent brightness because distance and extinction matter.", related: ["apparent-magnitude", "absolute-magnitude", "blackbody"]
    },
    {
      id: "blackbody", term: "黑体", en: "blackbody", abbr: "", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "黑体是理想吸收全部入射辐射、并按温度发射特定谱的物体。", simpleEn: "A blackbody ideally absorbs all incident radiation and emits a temperature-determined spectrum.",
      analogy: "像只凭炉温决定完整颜色分布的理想炉膛，而非外表漆黑的物体。", analogyEn: "It resembles an ideal furnace whose full spectrum depends on temperature, not an object painted black.",
      definition: "对任何方向和波长入射辐射吸收率为一的理想热辐射体，其平衡谱由普朗克函数给出；恒星和 CMB 可在不同精度上近似。", definitionEn: "An ideal thermal radiator with unit absorptivity at every direction and wavelength, whose equilibrium spectrum follows Planck's function; stars and the CMB approximate it to different degrees.",
      formula: "λ_max T = 2.898×10⁻³ m·K（Bλ）", formulaEn: "λ_max T = 2.898×10⁻³ m·K for the wavelength form Bλ", unit: "温度 K，辐射功率 W", unitEn: "temperature in K; radiated power in W",
      misconception: "黑体不一定是黑色或冷物体，也不表示只能发一个波长。", misconceptionEn: "A blackbody need not be black or cold and emits a broad spectrum rather than one wavelength.", related: ["luminosity", "planck-constant", "cmb"]
    },
    {
      id: "stellar-evolution", term: "恒星演化", en: "stellar evolution", abbr: "", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "恒星演化是恒星结构、成分和外观随时间变化的过程。", simpleEn: "Stellar evolution is the change of stellar structure, composition, and appearance over time.",
      analogy: "像由燃料、内部支撑和外部损失共同决定的一生，而非只按年龄换名字。", analogyEn: "It resembles a life shaped by fuel, internal support, and external losses rather than names assigned by age alone.",
      definition: "从分子云坍缩、主序、后期燃烧到致密遗迹或完全散失的物理过程，主要受初始质量、成分、自转、磁场和双星相互作用控制。", definitionEn: "The physical sequence from cloud collapse and main sequence through late burning to remnants or dispersal, governed mainly by initial mass, composition, rotation, magnetism, and binary interaction.",
      formula: "", formulaEn: "", unit: "时标常用 yr 或 Gyr", unitEn: "timescales often in yr or Gyr",
      misconception: "并非每颗恒星都会成为超新星，初始质量也不是唯一决定因素。", misconceptionEn: "Not every star becomes a supernova, and initial mass is not the sole determining factor.", related: ["main-sequence", "red-giant", "white-dwarf"]
    },
    {
      id: "supernova", term: "超新星", en: "supernova", abbr: "SN", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "超新星是某些恒星在演化末期或热核失稳时发生的极亮爆发。", simpleEn: "A supernova is an extremely luminous explosion from certain evolved stars or thermonuclear disruptions.",
      analogy: "像不同电路都可能造成巨大闪光，核心坍缩与热核爆发并非同一机制。", analogyEn: "It resembles huge flashes produced by different circuits: core collapse and thermonuclear explosion are not one mechanism.",
      definition: "具有高峰光度和高速抛射物的恒星爆发现象，主要包含大质量星核心坍缩与白矮星相关热核等类型，各亚型由光谱和光变进一步区分。", definitionEn: "High-luminosity stellar explosions with fast ejecta, principally including massive-star core collapse and white-dwarf-related thermonuclear channels, with subtypes distinguished spectrally and photometrically.",
      formula: "", formulaEn: "", unit: "光度常用 W 或 L☉", unitEn: "luminosity often in W or L☉",
      misconception: "超新星不是新恒星正常诞生，Ia 型也不是大质量星铁核坍缩。", misconceptionEn: "A supernova is not ordinary star birth, and Type Ia is not massive-star iron-core collapse.", related: ["neutron-star", "black-hole", "stellar-evolution"]
    },
    {
      id: "planetary-nebula", term: "行星状星云", en: "planetary nebula", abbr: "PN", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "行星状星云是演化晚期恒星抛出的发光气体壳。", simpleEn: "A planetary nebula is a glowing shell of gas ejected by an evolved star.",
      analogy: "像炽热中心星照亮自己脱下的多层外衣，与行星形成无关。", analogyEn: "It resembles a hot central star illuminating layers of clothing it shed, unrelated to planet formation.",
      definition: "低至中质量恒星在渐近巨星支等阶段抛出的包层，被炽热核心紫外辐射电离而发光，中央遗迹通常演化为白矮星。", definitionEn: "An envelope ejected by a low- or intermediate-mass star during stages such as the asymptotic giant branch and ionized by its hot core, whose remnant usually becomes a white dwarf.",
      formula: "", formulaEn: "", unit: "角大小常用角分", unitEn: "angular size often in arcminutes",
      misconception: "名称来自历史上的圆面外观，不表示里面有行星或正在形成行星。", misconceptionEn: "The historical name comes from a disk-like appearance and implies neither planets nor planet formation.", related: ["white-dwarf", "emission-nebula", "stellar-evolution"]
    },
    {
      id: "degeneracy-pressure", term: "简并压", en: "degeneracy pressure", abbr: "", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "简并压来自费米子量子状态不可任意重叠，在高密度下支撑物质。", simpleEn: "Degeneracy pressure arises because fermionic quantum states cannot be arbitrarily shared and supports dense matter.",
      analogy: "像每个座位只能坐一人的剧场，人越多只能占据更高能量座位。", analogyEn: "It resembles a one-person-per-seat theater in which more occupants must occupy higher-energy seats.",
      definition: "由泡利不相容原理与费米—狄拉克统计产生的量子压力，可在温度降低时仍保持显著，是白矮星和中子星支撑的重要成分。", definitionEn: "Quantum pressure arising from the Pauli exclusion principle and Fermi–Dirac statistics, remaining significant at low temperature and supporting objects such as white dwarfs and neutron stars.",
      formula: "P ∝ n_e^(5/3)（非相对论理想简并电子气）", formulaEn: "P ∝ n_e^(5/3) for a nonrelativistic ideal degenerate electron gas", unit: "帕斯卡", unitEn: "pascals",
      misconception: "简并压不是普通热压，也不意味着所有致密天体都有无限支撑力。", misconceptionEn: "Degeneracy pressure is not ordinary thermal pressure and does not provide unlimited support for every compact object.", related: ["pauli-exclusion", "white-dwarf", "neutron-star"]
    },
    {
      id: "nuclear-fusion", term: "核聚变", en: "nuclear fusion", abbr: "", category: "恒星与光谱", categoryEn: "Stars and Spectra",
      simple: "核聚变是轻原子核结合成较重核并因结合能变化释放能量的过程。", simpleEn: "Nuclear fusion combines light nuclei into heavier nuclei and can release energy through binding-energy changes.",
      analogy: "像组装更稳固的核素结构，稳固程度差转化为能量而非烧掉整份物质。", analogyEn: "It resembles assembling a more tightly bound nucleus, with the binding difference released rather than all matter being burned away.",
      definition: "原子核克服库仑排斥并发生强相互作用反应的过程，恒星中经量子隧穿和高温高密度维持，氢转氦等路径可产生净能量。", definitionEn: "Nuclear reactions overcoming Coulomb repulsion through the strong interaction, sustained in stars by temperature, density, and quantum tunneling; paths such as hydrogen-to-helium release net energy.",
      formula: "E = Δmc²", formulaEn: "E = Δmc² for energy associated with reactant–product mass defect", unit: "焦耳或电子伏", unitEn: "joules or electronvolts",
      misconception: "聚变不是把全部反应物质量都转成能量，铁以上继续聚变通常不释放净能。", misconceptionEn: "Fusion does not convert all reactant mass to energy, and fusion beyond iron generally does not yield net energy.", related: ["main-sequence", "stellar-evolution", "photon"]
    },
    // 太阳系（12）
    {
      id: "solar-system", term: "太阳系", en: "Solar System", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "太阳系由太阳及受其引力约束的行星、小天体、尘埃和粒子环境组成。", simpleEn: "The Solar System comprises the Sun and gravitationally bound planets, small bodies, dust, and particle environments.",
      analogy: "像一个质量高度集中的引力家族，但成员轨道会相互摄动。", analogyEn: "It resembles a gravitationally bound family dominated by one mass, with members perturbing one another.",
      definition: "以太阳为中心、包含八大行星及其卫星、矮行星、小行星、彗星和向外延伸区域的引力束缚系统，外部边界依采用的物理判据而异。", definitionEn: "The Sun-centered bound system containing eight planets and satellites, dwarf planets, asteroids, comets, and extended populations, whose outer boundary depends on the physical criterion used.",
      formula: "", formulaEn: "", unit: "尺度常用 au", unitEn: "scales often in au",
      misconception: "太阳系不只有八颗行星，常见示意图也不能同时真实表示直径与距离。", misconceptionEn: "The Solar System contains more than eight planets, and typical diagrams cannot faithfully show both sizes and distances.", related: ["astronomical-unit", "terrestrial-planet", "giant-planet"]
    },
    {
      id: "astronomical-unit", term: "天文单位", en: "astronomical unit", abbr: "au", category: "太阳系", categoryEn: "Solar System",
      simple: "天文单位是太阳系测距的固定长度单位，约等于日地平均距离。", simpleEn: "The astronomical unit is a fixed Solar System length unit approximately equal to the mean Earth–Sun distance.",
      analogy: "像测量城市间距离用公里而非毫米，但它是精确定义的标尺。", analogyEn: "It is like using kilometers rather than millimeters between cities, but with an exact definition.",
      definition: "国际天文学联合会 2012 年规定的天文长度单位，1 au 精确等于 149597870700 m，不再由某一时刻日地瞬时距离定义。", definitionEn: "An IAU astronomical length unit fixed in 2012 so that 1 au is exactly 149597870700 m, no longer defined by an instantaneous Earth–Sun separation.",
      formula: "1 au = 149597870700 m（精确）", formulaEn: "1 au = 149597870700 m exactly", unit: "au，可换算为米", unitEn: "au, convertible to meters",
      misconception: "一天文单位不是任意时刻日地距离，也不是一光年。", misconceptionEn: "One au is neither the Earth–Sun distance at every instant nor a light-year.", related: ["parallax", "light-year", "solar-system"]
    },
    {
      id: "terrestrial-planet", term: "类地行星", en: "terrestrial planet", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "类地行星是以岩石和金属为主要固体组成的行星类型。", simpleEn: "A terrestrial planet is a planet composed mainly of rocky and metallic solids.",
      analogy: "像有坚硬地表和分层内部的岩石世界，不等于一定像地球宜居。", analogyEn: "It resembles a rocky world with a solid surface and differentiated interior, not necessarily an Earth-like habitat.",
      definition: "太阳系内通常指水星、金星、地球和火星，其较高密度硅酸盐与金属物质占主导；系外语境中组成常只能由质量半径和模型限制。", definitionEn: "In the Solar System, usually Mercury, Venus, Earth, and Mars, dominated by dense silicate and metal material; exoplanet compositions are often only constrained by mass, radius, and models.",
      formula: "ρ = 3M/(4πR³)（球形平均密度）", formulaEn: "ρ = 3M/(4πR³) for spherical mean density", unit: "平均密度 kg/m³", unitEn: "mean density in kg/m³",
      misconception: "类地不表示温度、空气、水或生命一定与地球相同。", misconceptionEn: "Terrestrial does not guarantee Earth-like temperature, air, water, or life.", related: ["giant-planet", "exoplanet", "solar-system"]
    },
    {
      id: "giant-planet", term: "巨行星", en: "giant planet", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "巨行星是质量和半径远大于类地行星、包层丰富的行星类型。", simpleEn: "A giant planet is much larger and more massive than terrestrial planets and has a substantial envelope.",
      analogy: "像深厚气体或冰质流体包住较小核心，而不是一个可站立的大石球。", analogyEn: "It resembles deep gaseous or icy fluid layers around a smaller core rather than a standable oversized rock ball.",
      definition: "太阳系包括木星、土星、天王星和海王星，其中木土常称气态巨行星，天海常称冰巨行星，内部均非简单均匀气体球。", definitionEn: "In the Solar System, Jupiter, Saturn, Uranus, and Neptune; Jupiter and Saturn are gas giants, Uranus and Neptune ice giants, and none is a simple uniform gas ball.",
      formula: "", formulaEn: "", unit: "质量常用 M⊕ 或 M♃", unitEn: "mass often in Earth or Jupiter masses",
      misconception: "巨行星不是没有固体或液体内部，也不等于存在可降落的气体表面。", misconceptionEn: "Giant planets are not entirely gaseous and generally lack a simple solid surface on which to land.", related: ["terrestrial-planet", "solar-system", "exoplanet"]
    },
    {
      id: "comet", term: "彗星", en: "comet", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "彗星是富含挥发物的太阳系小天体，接近太阳时可形成彗发和尾。", simpleEn: "A comet is a volatile-rich Solar System small body that can develop a coma and tails near the Sun.",
      analogy: "像受热的脏雪球释放气体与尘埃，并不是始终拖着长尾巴飞行。", analogyEn: "It resembles a warming dirty snowball releasing gas and dust, not an object always dragging a long tail.",
      definition: "以冰、尘埃和岩石物质组成的太阳系小天体，受太阳加热发生升华形成彗发，太阳风和辐射压等塑造离子尾与尘埃尾。", definitionEn: "A Solar System body of ice, dust, and rock whose solar heating drives sublimation and a coma, with solar wind and radiation pressure shaping ion and dust tails.",
      formula: "", formulaEn: "", unit: "轨道半长轴常用 au", unitEn: "orbital semimajor axis often in au",
      misconception: "彗星尾主要背向太阳，不必始终沿轨道运动反方向。", misconceptionEn: "Comet tails generally point away from the Sun and need not trail opposite orbital motion.", related: ["oort-cloud", "kuiper-belt", "asteroid"]
    },
    {
      id: "asteroid", term: "小行星", en: "asteroid", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "小行星是绕太阳运行、通常比行星小且以岩石或金属为主的天体。", simpleEn: "An asteroid is a generally small, rocky or metallic body orbiting the Sun.",
      analogy: "像太阳系形成后留下的多种岩质碎块，但并非全挤在一个密集带里。", analogyEn: "They resemble diverse rocky remnants of Solar System formation, not a single densely packed belt everywhere.",
      definition: "无普遍活动彗发、尺寸和成分跨度很大的太阳系小天体类别，分布于主带、近地、特洛伊等多个动力学群体，与矮行星边界按具体分类处理。", definitionEn: "A broad class of generally inactive Solar System small bodies spanning sizes and compositions in main-belt, near-Earth, Trojan, and other populations, with dwarf-planet distinctions handled by classification.",
      formula: "", formulaEn: "", unit: "直径常用 km", unitEn: "diameter often in km",
      misconception: "小行星带并非电影里随处相撞的密集石阵，小行星也不都只在主带。", misconceptionEn: "The asteroid belt is not a densely packed movie obstacle course, and asteroids occur beyond the main belt.", related: ["comet", "kuiper-belt", "solar-system"]
    },
    {
      id: "meteor", term: "流星", en: "meteor", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "流星是流星体进入大气后产生的发光现象，而非掉下来的一颗恒星。", simpleEn: "A meteor is the luminous phenomenon produced when a meteoroid enters an atmosphere, not a falling star.",
      analogy: "像微小沙粒高速冲入空气，因能量沉积照亮周围路径。", analogyEn: "It resembles a tiny high-speed grain depositing energy in air and illuminating its path.",
      definition: "流星体与行星大气相互作用产生的光、电离和轨迹现象；进入前物体称流星体，若残骸到达地面则称陨石。", definitionEn: "Light, ionization, and trails produced by a meteoroid interacting with a planetary atmosphere; the incoming object is a meteoroid and surviving ground material is a meteorite.",
      formula: "", formulaEn: "", unit: "速度常用 km/s", unitEn: "speed often in km/s",
      misconception: "流星、流星体和陨石不是同义词，肉眼亮点也不表示体积巨大。", misconceptionEn: "Meteor, meteoroid, and meteorite are not synonyms, and a bright meteor need not be physically large.", related: ["asteroid", "comet", "solar-system"]
    },
    {
      id: "kuiper-belt", term: "柯伊伯带", en: "Kuiper belt", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "柯伊伯带是海王星轨道外富含冰质小天体的环带状区域。", simpleEn: "The Kuiper belt is an outer Solar System region rich in icy small bodies beyond Neptune.",
      analogy: "像围绕太阳系外围的宽阔居民带，不同成员轨道并不完全一致。", analogyEn: "It resembles a broad outer residential zone whose members follow diverse rather than identical orbits.",
      definition: "大致位于海王星外、含经典柯伊伯带与共振等群体的冰质小天体区域，是部分短周期彗星来源并包含冥王星等矮行星。", definitionEn: "An icy small-body region broadly beyond Neptune containing classical and resonant populations, a source of some short-period comets and dwarf planets including Pluto.",
      formula: "", formulaEn: "", unit: "日心距离常用 au", unitEn: "heliocentric distance often in au",
      misconception: "柯伊伯带不等于奥尔特云，也不是所有彗星的唯一来源。", misconceptionEn: "The Kuiper belt is not the Oort cloud and is not the sole source of every comet.", related: ["oort-cloud", "comet", "asteroid"]
    },
    {
      id: "oort-cloud", term: "奥尔特云", en: "Oort cloud", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "奥尔特云是推测包围遥远太阳系的近似球形冰质小天体库。", simpleEn: "The Oort cloud is an inferred roughly spherical reservoir of icy bodies surrounding the distant Solar System.",
      analogy: "像极远处包围中心城市的球形人口库，只有少量成员偶尔进入内城。", analogyEn: "It resembles a remote spherical population around a city, with only occasional members entering its center.",
      definition: "依据长周期彗星轨道与动力学模型推断的远日心冰质天体储库，可能延伸至数万 au，尚未像内太阳系天体那样被直接逐颗普查。", definitionEn: "A distant icy-body reservoir inferred from long-period comet orbits and dynamics, potentially extending tens of thousands of au and not yet directly censused object by object like inner populations.",
      formula: "", formulaEn: "", unit: "尺度常用 au", unitEn: "scales often in au",
      misconception: "奥尔特云不是已拍成完整照片的实体壳，也不等同太阳系日球层边界。", misconceptionEn: "The Oort cloud is neither a directly photographed complete shell nor identical to the heliospheric boundary.", related: ["kuiper-belt", "comet", "solar-system"]
    },
    {
      id: "eclipse", term: "食（日食与月食）", en: "eclipse", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "食是一个天体进入另一个天体阴影或遮掩另一个天体的几何事件。", simpleEn: "An eclipse is a geometric event involving one body entering shadow or occulting another.",
      analogy: "像灯、遮挡物和屏幕三者排成线，谁在中间决定影子落在何处。", analogyEn: "It resembles aligning a lamp, blocker, and screen, with the middle body determining where the shadow falls.",
      definition: "日食是月球阴影投射到地球局部区域，月食是月球进入地球阴影；发生还要求月球接近轨道交点，并有本影、半影等类型。", definitionEn: "A solar eclipse projects the Moon's shadow onto part of Earth, while a lunar eclipse carries the Moon into Earth's shadow; both require nodal alignment and include umbral and penumbral types.",
      formula: "", formulaEn: "", unit: "食分等通常无量纲", unitEn: "eclipse magnitude is usually dimensionless",
      misconception: "普通月相不是地球阴影造成，日食也不能用肉眼无保护观看。", misconceptionEn: "Ordinary lunar phases are not caused by Earth's shadow, and solar eclipses require proper eye protection.", related: ["lunar-phases", "ecliptic", "solar-system"]
    },
    {
      id: "lunar-phases", term: "月相", en: "lunar phases", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "月相是从地球看月球被太阳照亮部分随轨道位置变化的形状。", simpleEn: "Lunar phases are the changing visible shapes of the Moon's sunlit portion as seen from Earth.",
      analogy: "像绕着半亮球走动，看到亮面的比例随视角改变。", analogyEn: "It resembles walking around a half-lit ball and seeing different fractions of its illuminated side.",
      definition: "由太阳、地球、月球相对方位决定的可照亮半球比例与形状，朔望月平均约 29.53 天，与月球相对恒星的恒星月不同。", definitionEn: "The visible illuminated fraction and shape determined by Sun–Earth–Moon geometry over an average synodic month of about 29.53 days, distinct from the sidereal month.",
      formula: "k = (1+cos i)/2（i 为相角的定义约定需说明）", formulaEn: "k = (1+cos i)/2 when phase angle i is defined consistently with this convention", unit: "照亮比例无量纲", unitEn: "illuminated fraction dimensionless",
      misconception: "月相不是地球影子周期扫过月球，月亮白天也可能出现。", misconceptionEn: "Phases are not Earth's shadow sweeping the Moon, and the Moon can appear during daytime.", related: ["eclipse", "tidal-force", "ecliptic"]
    },
    {
      id: "tidal-force", term: "引潮力", en: "tidal force", abbr: "", category: "太阳系", categoryEn: "Solar System",
      simple: "引潮力是外部引力在天体不同位置的差异造成的拉伸效应。", simpleEn: "Tidal force is the stretching effect of unequal external gravity across a body.",
      analogy: "像拉面两端受到不同拉力，近端和远端受力差比平均拉力更关键。", analogyEn: "It resembles stretching dough, where unequal pulls at the ends matter more than their common average pull.",
      definition: "非均匀引力场相对质心加速度的差分项，月球引潮势近似随距离三次方变化；真实潮汐还受自转、海洋几何和物质响应影响。", definitionEn: "Differential acceleration relative to a body's center in a nonuniform gravitational field; lunar tidal forcing scales approximately as distance cubed, while actual tides also involve rotation, geometry, and material response.",
      formula: "a_tide ∼ 2GMR/r³（近远侧量级估计）", formulaEn: "a_tide ∼ 2GMR/r³ as an order-of-magnitude near/far-side estimate", unit: "m/s²", unitEn: "m/s²",
      misconception: "引潮力不是只在面对月球一侧拉海水，背向一侧也可形成隆起。", misconceptionEn: "Tidal forcing does not pull only the Moon-facing ocean; a bulge can also occur on the opposite side.", related: ["newtons-law-gravitation", "lunar-phases", "keplers-laws"]
    },
    // 银河与深空（11）
    {
      id: "milky-way", term: "银河系", en: "Milky Way", abbr: "MW", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "银河系是包含太阳系的棒旋星系，夜空银河带是其盘面的内视景象。", simpleEn: "The Milky Way is the barred spiral galaxy containing the Solar System, and the sky's Milky Way band is our view into its disk.",
      analogy: "像身处城市内部眺望密集街区，无法不借模型就拍到整座城的全貌。", analogyEn: "It resembles viewing dense streets from inside a city rather than photographing the entire city from outside.",
      definition: "由恒星、星际介质、暗物质晕和中央黑洞等组成的棒旋星系，太阳位于距银心约 8 kpc 的盘中区域，具体结构与参数仍由观测精化。", definitionEn: "A barred spiral galaxy of stars, interstellar medium, dark halo, and central black hole, with the Sun in its disk roughly 8 kpc from the center and parameters continually refined by observations.",
      formula: "", formulaEn: "", unit: "尺度常用 kpc", unitEn: "scales often in kpc",
      misconception: "银河带不是银河系外另一条星河，太阳系也不位于银河系中心。", misconceptionEn: "The Milky Way band is not a separate galaxy, and the Solar System is not at the Galactic center.", related: ["galaxy", "spiral-galaxy", "interstellar-medium"]
    },
    {
      id: "galaxy", term: "星系", en: "galaxy", abbr: "", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "星系是由引力组织的大量恒星、气体、尘埃和暗物质系统。", simpleEn: "A galaxy is a gravitationally organized system of stars, gas, dust, and often substantial dark matter.",
      analogy: "像规模巨大的引力城市，成员分布和形态各不相同。", analogyEn: "It resembles an immense gravitational city whose populations and structures vary greatly.",
      definition: "具有自引力束缚结构、恒星族群和星际成分的深空系统，尺度跨度从矮星系到巨型星系，并非所有成员星之间都两两近距离束缚。", definitionEn: "A self-gravitating deep-sky system containing stellar populations and interstellar components, ranging from dwarfs to giants without requiring every pair of member stars to be tightly bound.",
      formula: "", formulaEn: "", unit: "尺度常用 pc 或 kpc", unitEn: "scales often in pc or kpc",
      misconception: "星系不是恒星形成的单个云，也不等同包含行星绕星的太阳系。", misconceptionEn: "A galaxy is neither one star-forming cloud nor a planetary system like the Solar System.", related: ["milky-way", "spiral-galaxy", "dark-matter"]
    },
    {
      id: "spiral-galaxy", term: "旋涡星系", en: "spiral galaxy", abbr: "", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "旋涡星系具有扁平旋转盘和由密度结构形成的旋臂。", simpleEn: "A spiral galaxy has a flattened rotating disk and spiral arms formed by density structure.",
      analogy: "像车流在环形道路某些区段聚集，车并非永远固定在同一堵车队里。", analogyEn: "It resembles traffic bunching along road segments without every car remaining permanently in one bunch.",
      definition: "具有显著盘、旋臂和通常中央核球的星系形态类别，可有棒结构；旋臂常与密度波、恒星形成和瞬态结构有关。", definitionEn: "A morphological class with a prominent disk, spiral arms, and usually a central bulge, sometimes barred; arms can involve density waves, star formation, and transient structures.",
      formula: "", formulaEn: "", unit: "", unitEn: "",
      misconception: "旋臂不是固定不变的物质辐条，星系旋转也不等于像刚体一样同角速。", misconceptionEn: "Spiral arms are not fixed material spokes, and galactic disks do not generally rotate as rigid bodies.", related: ["galaxy", "milky-way", "elliptical-galaxy"]
    },
    {
      id: "elliptical-galaxy", term: "椭圆星系", en: "elliptical galaxy", abbr: "E", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "椭圆星系通常呈平滑椭球状光分布，冷气体和年轻恒星相对少。", simpleEn: "An elliptical galaxy usually has smooth ellipsoidal light and relatively little cold gas or young stellar population.",
      analogy: "像三维立体的人群云，投影轮廓椭圆不代表内部只是平面椭圆。", analogyEn: "It resembles a three-dimensional stellar cloud whose projected ellipse does not imply a flat interior.",
      definition: "按投影椭圆度分类的星系形态类型，动力学可由随机轨道与转动共同支持，形成常与并合和长期恒星演化有关。", definitionEn: "A morphological class defined by projected ellipticity, dynamically supported by combinations of random and ordered motion and often associated with mergers and extended stellar evolution.",
      formula: "", formulaEn: "", unit: "椭圆度无量纲", unitEn: "ellipticity dimensionless",
      misconception: "椭圆星系不必然静止无转动，也不是所有成员都古老且无气体。", misconceptionEn: "Elliptical galaxies need not be rotation-free or entirely old and gas-free.", related: ["galaxy", "spiral-galaxy", "stellar-evolution"]
    },
    {
      id: "nebula", term: "星云", en: "nebula", abbr: "", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "星云是星际气体和尘埃形成的延展天体统称，包含多种物理类型。", simpleEn: "A nebula is a broad term for extended interstellar gas and dust with several physical types.",
      analogy: "像‘云’这个总称，既有自己发光的，也有反光或挡光的。", analogyEn: "It is like the general word cloud, covering objects that emit, reflect, or obscure light.",
      definition: "历史上用于模糊延展天体的名称，现主要指发射星云、反射星云、暗星云及行星状星云等，部分旧称星云的对象今已知为星系。", definitionEn: "Historically a label for diffuse extended objects, now mainly emission, reflection, dark, and planetary nebulae, while some former nebulae are now known to be galaxies.",
      formula: "", formulaEn: "", unit: "角大小常用角分", unitEn: "angular size often in arcminutes",
      misconception: "星云不都是恒星诞生地，也不会在肉眼目视时自动呈现摄影的鲜艳颜色。", misconceptionEn: "Not every nebula forms stars, and visual eyepiece views need not show vivid photographic colors.", related: ["emission-nebula", "molecular-cloud", "interstellar-medium"]
    },
    {
      id: "emission-nebula", term: "发射星云", en: "emission nebula", abbr: "", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "发射星云的气体被激发或电离后，以特征谱线和连续辐射发光。", simpleEn: "An emission nebula glows through characteristic lines and continua from excited or ionized gas.",
      analogy: "像霓虹灯中的稀薄气体受能量激发后自己发光。", analogyEn: "It resembles tenuous gas in a neon sign emitting light after excitation.",
      definition: "由热星紫外光子、激波或其他能源激发星际气体形成的发光区域，H II 区常见氢复合线与氧等禁戒线。", definitionEn: "A luminous region of interstellar gas excited by hot-star ultraviolet radiation, shocks, or other energy sources; H II regions commonly show hydrogen recombination and forbidden lines.",
      formula: "hν = |E_i−E_f|（谱线光子）", formulaEn: "hν = |E_i−E_f| for line photons", unit: "表面亮度可用能量/面积/时间/立体角", unitEn: "surface brightness in energy/area/time/solid angle",
      misconception: "发射星云不是简单反射附近星光，禁戒线也不表示绝对不可能发生。", misconceptionEn: "Emission nebulae are not merely reflected starlight, and forbidden lines are not absolutely impossible.", related: ["nebula", "quantum-energy-level", "interstellar-medium"]
    },
    {
      id: "molecular-cloud", term: "分子云", en: "molecular cloud", abbr: "", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "分子云是冷而致密、以分子氢为主并可能孕育恒星的星际云。", simpleEn: "A molecular cloud is a cold, dense, mainly molecular-hydrogen cloud that may form stars.",
      analogy: "像被尘埃遮挡外界紫外线的冷仓库，内部致密核可逐渐失稳。", analogyEn: "It resembles a cold warehouse shielded by dust, whose dense cores can become unstable.",
      definition: "星际介质中温度低、密度较高且 H₂ 占重要成分的云，常用 CO 等分子谱线示踪，因 H₂ 本身在典型冷条件下不易直接观测。", definitionEn: "A cold, relatively dense interstellar cloud rich in H₂, commonly traced through molecules such as CO because cold H₂ itself is difficult to observe directly.",
      formula: "", formulaEn: "", unit: "温度常用 K，数密度用 cm⁻³", unitEn: "temperature in K; number density in cm⁻³",
      misconception: "分子云并非均匀静止球体，CO 示踪也不能不经模型直接给出全部氢质量。", misconceptionEn: "Molecular clouds are neither uniform static spheres nor convertible from CO emission to total hydrogen mass without models.", related: ["interstellar-medium", "nebula", "stellar-evolution"]
    },
    {
      id: "interstellar-medium", term: "星际介质", en: "interstellar medium", abbr: "ISM", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "星际介质是恒星之间的气体、尘埃、辐射、磁场和宇宙线环境。", simpleEn: "The interstellar medium is the gas, dust, radiation, magnetic fields, and cosmic rays between stars.",
      analogy: "像城市之间不同温度与密度的空气网络，而不是空无一物的真空。", analogyEn: "It resembles a network of air at varied temperatures and densities between cities rather than empty vacuum.",
      definition: "星系内恒星间的多相物质与能量场，包含分子、原子、离子和热气体及尘埃，并参与恒星形成、演化反馈与元素循环。", definitionEn: "The multiphase material and energy fields between stars in a galaxy, including molecular, atomic, ionized, and hot gas plus dust, driving star formation, feedback, and element cycling.",
      formula: "", formulaEn: "", unit: "数密度常用 cm⁻³", unitEn: "number density often in cm⁻³",
      misconception: "星际空间不是绝对真空，低密度也不等于所有成分温度相同。", misconceptionEn: "Interstellar space is not a perfect vacuum, and low density does not imply one common temperature for every component.", related: ["molecular-cloud", "nebula", "milky-way"]
    },
    {
      id: "open-cluster", term: "疏散星团", en: "open cluster", abbr: "OC", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "疏散星团是由同一分子云形成、结构较松散的恒星群体。", simpleEn: "An open cluster is a relatively loose stellar group formed from the same molecular cloud.",
      analogy: "像同班出生的一群恒星，随时间可能逐渐各奔东西。", analogyEn: "It resembles a cohort of stars born together that gradually disperses over time.",
      definition: "主要位于星系盘中、几十至数千颗恒星的自引力星团，成员年龄和初始成分近似，可用于恒星演化和距离研究，最终会受动力学蒸发。", definitionEn: "A self-gravitating cluster of roughly tens to thousands mainly disk stars with approximately common age and initial composition, useful for evolution and distance studies and subject to dynamical evaporation.",
      formula: "", formulaEn: "", unit: "年龄常用 Myr 或 Gyr", unitEn: "age often in Myr or Gyr",
      misconception: "疏散星团不是随意视线聚集的星群，也不一定永久保持束缚。", misconceptionEn: "An open cluster is not a chance line-of-sight asterism and need not remain bound forever.", related: ["globular-cluster", "molecular-cloud", "stellar-evolution"]
    },
    {
      id: "globular-cluster", term: "球状星团", en: "globular cluster", abbr: "GC", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "球状星团是包含大量恒星、近似球对称且通常较年老的致密星团。", simpleEn: "A globular cluster is a dense, roughly spherical, generally old cluster containing many stars.",
      analogy: "像由引力维系的古老三维球星城市，中心通常更拥挤。", analogyEn: "It resembles an ancient three-dimensional spherical stellar city held by gravity, usually more crowded centrally.",
      definition: "通常含数万至数百万恒星、分布多在星系晕和核球的高密度自引力系统，多具有古老族群但也可能含多代或化学异常成员。", definitionEn: "A dense self-gravitating system of typically tens of thousands to millions of stars mainly in halos and bulges, often old but potentially hosting multiple populations and chemical anomalies.",
      formula: "", formulaEn: "", unit: "年龄常用 Gyr", unitEn: "age often in Gyr",
      misconception: "球状星团并非每颗星都同龄同成分到完全相同，也不是黑洞球。", misconceptionEn: "Globular-cluster stars are not all perfectly identical in age and composition, and the cluster is not a black-hole sphere.", related: ["open-cluster", "galaxy", "stellar-evolution"]
    },
    {
      id: "exoplanet", term: "系外行星", en: "exoplanet", abbr: "", category: "银河与深空", categoryEn: "Milky Way and Deep Sky",
      simple: "系外行星是太阳系之外的行星或具有相应行星特征的天体。", simpleEn: "An exoplanet is a planet outside the Solar System or an object meeting applicable planetary criteria.",
      analogy: "像在其他恒星周围寻找地球家园的同类，但种类远超太阳系经验。", analogyEn: "It resembles finding counterparts to our planetary home around other stars, with varieties beyond Solar System experience.",
      definition: "围绕恒星、褐矮星、恒星遗迹或游离存在的行星候选或证认天体，具体质量与伴星判据依采用定义，常由凌星、径向速度、成像或微透镜发现。", definitionEn: "A confirmed or candidate planetary object orbiting a star, brown dwarf, remnant, or free-floating under applicable definitions, discovered by transits, radial velocity, imaging, microlensing, and other methods.",
      formula: "δF/F ≈ (R_p/R_*)²（小凌星近似）", formulaEn: "δF/F ≈ (R_p/R_*)² for a small-planet transit approximation", unit: "半径常用 R⊕ 或 R♃", unitEn: "radius often in R⊕ or R♃",
      misconception: "发现系外行星不等于发现生命，宜居带位置也不是生命证据。", misconceptionEn: "Detecting an exoplanet does not detect life, and habitable-zone location is not evidence of life.", related: ["doppler-effect", "terrestrial-planet", "keplers-laws"]
    },
    // 宇宙学（12）
    {
      id: "light-year", term: "光年", en: "light-year", abbr: "ly", category: "宇宙学", categoryEn: "Cosmology",
      simple: "光年是光在真空中一儒略年走过的距离，是长度而非时间。", simpleEn: "A light-year is the distance light travels in vacuum during one Julian year, a length rather than a time.",
      analogy: "像用‘走一年的路’命名路程，名字里的年仍不把它变成时长。", analogyEn: "It resembles naming a route by a year of travel; the word year still does not make the route a duration.",
      definition: "采用真空光速 c=299792458 m/s 和 365.25 天儒略年定义的距离单位，一光年约 9.4607×10¹⁵ m，常用于公众天文尺度表达。", definitionEn: "A distance unit based on c=299792458 m/s and the 365.25-day Julian year, approximately 9.4607×10¹⁵ m and commonly used for public astronomical scales.",
      formula: "1 ly = c×365.25×86400 s ≈ 9.4607×10¹⁵ m", formulaEn: "1 ly = c×365.25×86400 s ≈ 9.4607×10¹⁵ m", unit: "光年或米", unitEn: "light-years or meters",
      misconception: "看到十光年外的天体是看它约十年前，但光年本身不是时间单位。", misconceptionEn: "An object ten light-years away is seen roughly ten years in the past, but a light-year itself is not time.", related: ["astronomical-unit", "parsec", "lookback-time"]
    },
    {
      id: "parsec", term: "秒差距", en: "parsec", abbr: "pc", category: "宇宙学", categoryEn: "Cosmology",
      simple: "秒差距是与一角秒周年视差对应的距离单位。", simpleEn: "A parsec is the distance unit corresponding to one arcsecond of annual parallax.",
      analogy: "像把固定基线测得的极小视角换成一把天文距离尺。", analogyEn: "It resembles turning a tiny angle across a fixed baseline into an astronomical ruler.",
      definition: "国际天文学联合会规定的距离单位，1 pc 精确等于 648000/π au，约 3.0857×10¹⁶ m 或 3.26156 ly，使 d(pc)=1/p(″)。", definitionEn: "An IAU distance unit with 1 pc exactly 648000/π au, approximately 3.0857×10¹⁶ m or 3.26156 ly, yielding d(pc)=1/p(arcsec).",
      formula: "1 pc = 648000/π au；d(pc)=1/p(″)", formulaEn: "1 pc = 648000/π au; d(pc)=1/p(arcsec)", unit: "pc、kpc、Mpc", unitEn: "pc, kpc, Mpc",
      misconception: "秒差距不是时间单位，名字里的秒来自角秒而非秒钟。", misconceptionEn: "A parsec is not a time unit; its second refers to arcseconds, not seconds of time.", related: ["parallax", "light-year", "astronomical-unit"]
    },
    {
      id: "redshift", term: "红移", en: "redshift", abbr: "z", category: "宇宙学", categoryEn: "Cosmology",
      simple: "红移是谱线或辐射波长相对发射时变长的无量纲量。", simpleEn: "Redshift is the dimensionless increase of measured radiation wavelength relative to emission.",
      analogy: "像同一条标尺被不同机制拉长，运动、膨胀和引力需分别判断。", analogyEn: "It resembles a ruler stretched by different mechanisms, requiring motion, expansion, and gravity to be distinguished.",
      definition: "z=(λobs−λemit)/λemit，可由多普勒运动、宇宙尺度因子增长或引力势造成，正值为红移、负值通常称蓝移。", definitionEn: "z=(λobs−λemit)/λemit, caused by Doppler motion, cosmic scale-factor growth, or gravitational potential, with positive values called redshift and negative values blueshift.",
      formula: "1+z = a₀/a_emit（宇宙学红移）", formulaEn: "1+z = a₀/a_emit for cosmological redshift", unit: "无量纲", unitEn: "dimensionless",
      misconception: "高红移不能一律用 v=zc 换速度，红移也不表示天体颜色肉眼必红。", misconceptionEn: "High redshift cannot universally become v=zc, and redshift does not make an object visually red in every case.", related: ["doppler-effect", "cosmic-expansion", "lookback-time"]
    },
    {
      id: "cosmic-expansion", term: "宇宙膨胀", en: "cosmic expansion", abbr: "", category: "宇宙学", categoryEn: "Cosmology",
      simple: "宇宙膨胀是大尺度空间尺度因子随时间增长，使遥远星系平均远离。", simpleEn: "Cosmic expansion is growth of the large-scale spatial scale factor, producing average recession of distant galaxies.",
      analogy: "像地图上各点间距离随整张坐标网格放大，并非从某个中心向外炸开。", analogyEn: "It resembles an expanding coordinate grid increasing separations rather than an explosion from one central point.",
      definition: "FLRW 模型中尺度因子 a(t) 随时间变化的现象，光子波长和大尺度未束缚系统间距随之演化，受引力束缚的星系内部不随此简单拉伸。", definitionEn: "Time evolution of scale factor a(t) in FLRW models, stretching photon wavelengths and separations of unbound large-scale systems while bound galaxy interiors do not simply expand with it.",
      formula: "1+z = a₀/a_emit", formulaEn: "1+z = a₀/a_emit", unit: "尺度因子无量纲", unitEn: "scale factor dimensionless",
      misconception: "膨胀不需要宇宙外有容器或中心，也不表示原子、太阳系同步变大。", misconceptionEn: "Expansion requires no external container or center and does not make atoms or the Solar System expand equally.", related: ["redshift", "hubble-constant", "big-bang"]
    },
    {
      id: "hubble-constant", term: "哈勃常数", en: "Hubble constant", abbr: "H₀", category: "宇宙学", categoryEn: "Cosmology",
      simple: "哈勃常数是当前宇宙膨胀率的参数，低红移时连接距离与退行速度。", simpleEn: "The Hubble constant parametrizes the current cosmic expansion rate and links distance with recession at low redshift.",
      analogy: "像此刻地图放大速率的比例尺，不代表所有时代速率恒定。", analogyEn: "It resembles the map's current expansion-rate scale, not a guarantee of constant expansion over all time.",
      definition: "哈勃参数 H=a˙/a 在当前时刻的值 H₀，常以 km s⁻¹ Mpc⁻¹ 或 H₀=100h km s⁻¹ Mpc⁻¹ 表示，测量依定标和宇宙学模型。", definitionEn: "The present value H₀ of H=a˙/a, expressed in km s⁻¹ Mpc⁻¹ or H₀=100h km s⁻¹ Mpc⁻¹, with measurements dependent on calibration and cosmological model.",
      formula: "v ≈ H₀d（低红移哈勃流）", formulaEn: "v ≈ H₀d for low-redshift Hubble flow", unit: "km s⁻¹ Mpc⁻¹", unitEn: "km s⁻¹ Mpc⁻¹",
      misconception: "‘常数’指当前空间中的统一参数，不表示 H(t) 在宇宙历史中不变。", misconceptionEn: "Constant refers to the present spatially uniform parameter, not an unchanging H(t) throughout cosmic history.", related: ["cosmic-expansion", "redshift", "critical-density"]
    },
    {
      id: "big-bang", term: "大爆炸", en: "Big Bang", abbr: "", category: "宇宙学", categoryEn: "Cosmology",
      simple: "大爆炸是宇宙从早期热密状态膨胀冷却的成功物理模型。", simpleEn: "The Big Bang is the successful model of a universe expanding and cooling from an early hot, dense state.",
      analogy: "像把热宇宙历史向前追溯，不是在已有空房间某处引爆炸弹。", analogyEn: "It resembles reconstructing a hot cosmic history, not detonating a bomb inside a pre-existing empty room.",
      definition: "由膨胀、CMB、原初轻元素和结构形成等证据支持的热宇宙演化框架，描述可观测宇宙早期状态，不单独宣称解答全部初始奇点问题。", definitionEn: "A hot-universe framework supported by expansion, the CMB, primordial light elements, and structure formation, describing the early observable universe without alone resolving every initial-singularity question.",
      formula: "", formulaEn: "", unit: "宇宙时标常用 s、yr 或 Gyr", unitEn: "cosmic timescales in s, yr, or Gyr",
      misconception: "大爆炸不是空间中的一次普通爆炸，也不等于‘一切都从无中已被证明诞生’。", misconceptionEn: "The Big Bang is not an ordinary explosion in space or proof of a complete account of creation from nothing.", related: ["cmb", "cosmic-expansion", "nuclear-fusion"]
    },
    {
      id: "cmb", term: "宇宙微波背景", en: "cosmic microwave background", abbr: "CMB", category: "宇宙学", categoryEn: "Cosmology",
      simple: "CMB 是早期宇宙透明化后自由传播并红移到微波波段的余辉。", simpleEn: "The CMB is relic radiation freed when the early universe became transparent and subsequently redshifted into microwaves.",
      analogy: "像整个天空保存的一张远古热照片，但需先去掉银河前景。", analogyEn: "It resembles an ancient thermal photograph across the whole sky, requiring Galactic foreground removal.",
      definition: "主要来自最后散射时期的近各向同性黑体辐射，现温约 2.725 K，其微小各向异性和偏振记录早期宇宙与后期传播信息。", definitionEn: "Nearly isotropic blackbody radiation mainly from the last-scattering era, now about 2.725 K, whose small anisotropies and polarization encode early-universe and propagation information.",
      formula: "T_CMB ≈ 2.725 K（当前近似）", formulaEn: "T_CMB ≈ 2.725 K at present, approximately", unit: "开尔文", unitEn: "kelvin",
      misconception: "CMB 不是来自银河系中心的微波，也不是绝对均匀毫无起伏。", misconceptionEn: "The CMB is not microwave emission from the Galactic center and is not perfectly uniform.", related: ["big-bang", "blackbody", "redshift"]
    },
    {
      id: "dark-matter", term: "暗物质", en: "dark matter", abbr: "DM", category: "宇宙学", categoryEn: "Cosmology",
      simple: "暗物质是由引力效应推断、尚未明确电磁发光成分的物质类别。", simpleEn: "Dark matter is an inferred matter component without clearly identified electromagnetic emission, detected through gravity.",
      analogy: "像由物体运动轨迹推断未见配重存在，但配重材料仍需独立识别。", analogyEn: "It resembles inferring unseen ballast from motion while its material still requires independent identification.",
      definition: "用于解释旋转曲线、引力透镜、星系团和宇宙结构形成等现象的引力成分模型，冷暗物质是主要候选，微观本质尚未确定。", definitionEn: "A gravitating component invoked for rotation curves, lensing, clusters, and structure formation, with cold dark matter a leading model and its microscopic nature still undetermined.",
      formula: "M(<r) = rv_c²/G（球对称近似）", formulaEn: "M(<r) = rv_c²/G in spherical approximation", unit: "质量常用 M☉", unitEn: "mass often in M☉",
      misconception: "暗物质不是普通尘埃云的同义词，也尚未被天文图像直接识别为某种粒子。", misconceptionEn: "Dark matter is not simply ordinary dust and has not been visually identified as a specific particle by astronomical images.", related: ["galaxy", "general-relativity", "cosmological-principle"]
    },
    {
      id: "dark-energy", term: "暗能量", en: "dark energy", abbr: "DE", category: "宇宙学", categoryEn: "Cosmology",
      simple: "暗能量是推动当前宇宙加速膨胀的有效成分名称。", simpleEn: "Dark energy names the effective component responsible for the universe's current accelerated expansion.",
      analogy: "像从膨胀记录推断有一项反减速贡献，但其微观身份仍未知。", analogyEn: "It resembles inferring an anti-deceleration contribution from expansion records without knowing its microscopic identity.",
      definition: "宇宙学中用于解释晚期加速膨胀的能量密度或等效修改，宇宙常数对应 w=−1 的最简模型，观测同时约束其状态方程与演化。", definitionEn: "An energy density or effective modification explaining late-time acceleration, with a cosmological constant as the simplest w=−1 model and observations constraining its equation of state and evolution.",
      formula: "p = wρc²；Λ 对应 w = −1", formulaEn: "p = wρc²; a cosmological constant has w = −1", unit: "密度参数 Ω 无量纲", unitEn: "density parameter Ω dimensionless",
      misconception: "暗能量不是已被实验室瓶装的普通能量，也不等同暗物质。", misconceptionEn: "Dark energy is neither an ordinary laboratory energy substance nor the same thing as dark matter.", related: ["critical-density", "hubble-constant", "cosmic-expansion"]
    },
    {
      id: "cosmological-principle", term: "宇宙学原理", en: "cosmological principle", abbr: "", category: "宇宙学", categoryEn: "Cosmology",
      simple: "宇宙学原理认为在足够大尺度上宇宙统计均匀且各向同性。", simpleEn: "The cosmological principle states that the universe is statistically homogeneous and isotropic on sufficiently large scales.",
      analogy: "像远森林整体密度均匀，近看每棵树和空地却显然不同。", analogyEn: "It resembles a forest with uniform large-scale density despite visibly distinct nearby trees and clearings.",
      definition: "FLRW 宇宙学采用的大尺度对称假设，不适用于太阳系或单个星系等小尺度，并由 CMB 和大尺度巡天统计检验。", definitionEn: "The large-scale symmetry assumption underlying FLRW cosmology, inapplicable to small systems such as the Solar System and tested statistically with the CMB and large surveys.",
      formula: "", formulaEn: "", unit: "", unitEn: "",
      misconception: "均匀各向同性不表示每立方米物质相同，也不等于宇宙必须有边界中心。", misconceptionEn: "Homogeneity and isotropy do not mean identical cubic meters or require a central cosmic boundary.", related: ["cosmic-expansion", "cmb", "big-bang"]
    },
    {
      id: "lookback-time", term: "回溯时间", en: "lookback time", abbr: "", category: "宇宙学", categoryEn: "Cosmology",
      simple: "回溯时间是遥远天体发出的光传播到我们今天所经历的宇宙时间。", simpleEn: "Lookback time is the cosmic time elapsed between emission by a distant object and our reception of its light.",
      analogy: "像收到一封慢慢寄到的旧信，信里记录的是寄出时而非今天的景象。", analogyEn: "It resembles receiving an old letter describing its sending time rather than the present day.",
      definition: "当前宇宙时与发射时宇宙时之差，需在指定宇宙学模型中积分膨胀历史，不等于简单把每种宇宙学距离都除以 c。", definitionEn: "The difference between present and emission cosmic time, calculated by integrating expansion history in a specified model rather than simply dividing every cosmological distance by c.",
      formula: "t_L = ∫₀^z dz′/[(1+z′)H(z′)]", formulaEn: "t_L = ∫₀^z dz′/[(1+z′)H(z′)] for present-day observation", unit: "年或 Gyr", unitEn: "years or Gyr",
      misconception: "回溯时间与光年相关但不是同一概念，高红移时不能只做线性换算。", misconceptionEn: "Lookback time relates to light-travel distance but is not linearly interchangeable at high redshift.", related: ["light-year", "redshift", "hubble-constant"]
    },
    {
      id: "critical-density", term: "临界密度", en: "critical density", abbr: "ρc", category: "宇宙学", categoryEn: "Cosmology",
      simple: "临界密度是给定膨胀率下用于归一化宇宙各成分密度的尺度。", simpleEn: "Critical density is the density scale used to normalize cosmic components at a given expansion rate.",
      analogy: "像把各种成分占预算的份额相加，分母是随 H 改变的预算总量。", analogyEn: "It resembles expressing components as shares of a budget whose denominator changes with H.",
      definition: "在广义相对论 FLRW 框架中 ρc=3H²/(8πG)，用于定义 Ωi=ρi/ρc；总密度与空间曲率相关，当前数值依 H₀。", definitionEn: "In general-relativistic FLRW cosmology, ρc=3H²/(8πG), defining Ωi=ρi/ρc; total density relates to spatial curvature and present values depend on H₀.",
      formula: "ρc = 3H²/(8πG)", formulaEn: "ρc = 3H²/(8πG)", unit: "kg/m³", unitEn: "kg/m³",
      misconception: "临界密度不是让宇宙必然坍缩的开关，物质超过它也不是唯一决定命运的指标。", misconceptionEn: "Critical density is not a simple collapse switch, and exceeding it in matter alone does not uniquely determine cosmic fate.", related: ["hubble-constant", "dark-energy", "cosmic-expansion"]
    },
    // 数学与经典物理（10）
    {
      id: "newtons-law-gravitation", term: "牛顿万有引力定律", en: "Newton's law of universal gravitation", abbr: "", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "任意两个有质量物体相互吸引，力随质量增大而增大、随距离平方减小。", simpleEn: "Masses attract with force increasing with mass and decreasing with the square of separation.",
      analogy: "像同一引力影响散布到越来越大的球面上，但力本身不是光。", analogyEn: "It resembles influence spreading over larger spheres, although gravity itself is not light.",
      definition: "经典点质量或球对称外部近似中，两质量 m₁、m₂ 间距 r 的引力大小为 Gm₁m₂/r²，方向沿连线相互吸引，强场需广义相对论。", definitionEn: "For classical point masses or spherical exteriors, masses m₁ and m₂ separated by r attract with magnitude Gm₁m₂/r² along their joining line; strong fields require general relativity.",
      formula: "F = Gm₁m₂/r²", formulaEn: "F = Gm₁m₂/r²", unit: "力 N，G 为 m³ kg⁻¹ s⁻²", unitEn: "force in N; G in m³ kg⁻¹ s⁻²",
      misconception: "引力不会因进入太空立即消失，轨道失重来自持续自由落体。", misconceptionEn: "Gravity does not vanish in space; orbital weightlessness comes from continuous free fall.", related: ["keplers-laws", "general-relativity", "tidal-force"]
    },
    {
      id: "keplers-laws", term: "开普勒定律", en: "Kepler's laws", abbr: "", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "开普勒三定律描述行星椭圆轨道、面积速度和周期与轨道尺寸的关系。", simpleEn: "Kepler's laws describe elliptical orbits, equal areas, and the period–size relation.",
      analogy: "像沿椭圆跑步时靠近焦点会加快，使相同时间扫过相同扇形面积。", analogyEn: "It resembles moving faster near one focus so equal times sweep equal areas.",
      definition: "二体中心平方反比引力下的轨道规律：相对轨道为以质心相关焦点描述的圆锥曲线，面积速度恒定，P²=4π²a³/[G(m₁+m₂)]。", definitionEn: "Orbital laws for two-body inverse-square gravity: relative motion follows a conic with the appropriate focus, areal velocity is constant, and P²=4π²a³/[G(m₁+m₂)].",
      formula: "P²/a³ = 4π²/[G(m₁+m₂)]", formulaEn: "P²/a³ = 4π²/[G(m₁+m₂)] for the relative orbit", unit: "P 用 s，a 用 m", unitEn: "P in s and a in m",
      misconception: "行星并不做匀速圆周运动，第三定律中的 a 是半长轴而非瞬时距离。", misconceptionEn: "Planets do not move in uniform circles, and a in the third law is semimajor axis, not instantaneous distance.", related: ["newtons-law-gravitation", "binary-star", "orbital-velocity"]
    },
    {
      id: "conservation-angular-momentum", term: "角动量守恒", en: "conservation of angular momentum", abbr: "", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "系统合外力矩为零时，总角动量保持不变。", simpleEn: "Total angular momentum stays constant when net external torque is zero.",
      analogy: "像花样滑冰者收臂后转快，用转动惯量变化补偿角速度。", analogyEn: "It resembles a skater spinning faster with arms drawn in as moment of inertia decreases.",
      definition: "对固定惯性参考点，系统总角动量 L 的时间导数等于合外力矩 τ；τ=0 时 L 守恒，中心力轨道面积速度因此恒定。", definitionEn: "About a fixed inertial point, total angular momentum L changes at the rate of net external torque τ; when τ=0, L is conserved, giving constant areal velocity under central forces.",
      formula: "L = r×p；dL/dt = τ_ext", formulaEn: "L = r×p; dL/dt = τ_ext", unit: "kg m²/s", unitEn: "kg m²/s",
      misconception: "角速度本身不必恒定，外力为零也不保证相对任取点角动量都守恒。", misconceptionEn: "Angular speed need not be constant, and zero net force does not guarantee conservation about every arbitrary point.", related: ["keplers-laws", "vector", "orbital-velocity"]
    },
    {
      id: "orbital-velocity", term: "轨道速度", en: "orbital velocity", abbr: "v", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "轨道速度是天体相对轨道参考系运动的速率，随位置和轨道形状变化。", simpleEn: "Orbital velocity is an object's speed in its orbital reference frame and varies with position and orbit shape.",
      analogy: "像近焦点处必须更快才能维持弯曲轨迹，不是全程同一挡速度。", analogyEn: "It resembles needing greater speed near a focus to maintain the curved path rather than using one fixed speed.",
      definition: "轨道位置矢量的时间导数大小，圆轨道 vc=√(GM/r)，一般二体轨道满足 vis-viva 方程 v²=GM(2/r−1/a)，M 为适当总质量。", definitionEn: "The magnitude of the time derivative of orbital position, with circular speed vc=√(GM/r) and general two-body vis-viva relation v²=GM(2/r−1/a) for appropriate total mass M.",
      formula: "v² = GM(2/r−1/a)", formulaEn: "v² = GM(2/r−1/a) for a two-body relative orbit", unit: "m/s 或 km/s", unitEn: "m/s or km/s",
      misconception: "轨道越高圆速度通常越小，但转移加速与最终轨道速度不能混为一谈。", misconceptionEn: "Higher circular orbits are generally slower, but transfer burns and final orbital speed are distinct concepts.", related: ["escape-velocity", "keplers-laws", "conservation-angular-momentum"]
    },
    {
      id: "escape-velocity", term: "逃逸速度", en: "escape velocity", abbr: "vesc", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "逃逸速度是无动力物体从某点恰好能远离中心天体的理想初速。", simpleEn: "Escape velocity is the ideal unpowered initial speed needed just to escape a central body from a point.",
      analogy: "像把球抛到刚好不再落下，后续没有发动机持续推也不考虑空气。", analogyEn: "It resembles throwing a ball just hard enough not to return, without later propulsion or air resistance.",
      definition: "牛顿点质量场中从零初能抛物线轨道导出的速度 √（2GM/r)，方向不影响理想逃逸结果，但不保证避开大气、自转或其他天体。", definitionEn: "The Newtonian point-mass speed √(2GM/r) for a zero-energy parabolic trajectory, independent of ideal direction but neglecting atmosphere, rotation, and other bodies.",
      formula: "v_esc = √(2GM/r)", formulaEn: "v_esc = √(2GM/r)", unit: "m/s 或 km/s", unitEn: "m/s or km/s",
      misconception: "逃逸速度不是航天器必须全程保持的速度，持续推力可用较低瞬时速度离港。", misconceptionEn: "Escape speed need not be maintained throughout flight; sustained propulsion allows departure with lower instantaneous speeds.", related: ["orbital-velocity", "newtons-law-gravitation", "keplers-laws"]
    },
    {
      id: "vector", term: "矢量", en: "vector", abbr: "", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "矢量是具有大小和方向、并按特定坐标变换规则变化的量。", simpleEn: "A vector has magnitude and direction and follows defined coordinate-transformation rules.",
      analogy: "像不仅说走了十米，还必须说朝哪个方向走。", analogyEn: "It resembles specifying not only ten meters traveled but also the direction of travel.",
      definition: "向量空间中满足加法和标量乘法的元素，在物理参考系变换下按相应规则转换；力、速度和位置增量是常见例子，温度不是矢量。", definitionEn: "An element of a vector space with addition and scalar multiplication, transforming under physical-frame changes by specified rules; force, velocity, and displacement are examples, while temperature is not a vector.",
      formula: "a·b = |a||b|cosθ；a×b 给垂直方向", formulaEn: "a·b = |a||b|cosθ; a×b gives the perpendicular direction", unit: "依物理量而定", unitEn: "depends on the physical quantity",
      misconception: "有三个数字不一定构成物理矢量，坐标分量变不代表矢量本身改变。", misconceptionEn: "Three numbers do not automatically make a physical vector, and changing components need not change the vector itself.", related: ["derivative", "celestial-coordinates", "conservation-angular-momentum"]
    },
    {
      id: "derivative", term: "导数", en: "derivative", abbr: "", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "导数描述一个量相对另一个量的瞬时变化率。", simpleEn: "A derivative describes the instantaneous rate of change of one quantity with respect to another.",
      analogy: "像车速表显示此刻速度，而不是整段旅程的平均速度。", analogyEn: "It resembles a speedometer showing instantaneous speed rather than trip-average speed.",
      definition: "函数在极限存在时 f′(x)=lim[h→0](f(x+h)−f(x))/h，轨道中 v=dr/dt，多变量情形需偏导、梯度或协变导数。", definitionEn: "When the limit exists, f′(x)=lim[h→0](f(x+h)−f(x))/h; orbital velocity is v=dr/dt, while multivariable and curved-space cases need generalized derivatives.",
      formula: "f′(x) = lim[h→0] (f(x+h)−f(x))/h", formulaEn: "f′(x) = lim[h→0] (f(x+h)−f(x))/h", unit: "函数单位除以自变量单位", unitEn: "function units divided by variable units",
      misconception: "变化率为零只表示该瞬间极值或驻留条件，不保证量本身为零。", misconceptionEn: "Zero derivative means a stationary instantaneous rate, not that the quantity itself is zero.", related: ["integral", "vector", "orbital-velocity"]
    },
    {
      id: "integral", term: "积分", en: "integral", abbr: "", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "积分把连续分布的小贡献累积成总量，也可描述变化量的恢复。", simpleEn: "An integral accumulates continuously distributed contributions and can reconstruct change.",
      analogy: "像把许多极薄切片面积相加得到整体，而不只是随意把单位相乘。", analogyEn: "It resembles summing many thin slices into a whole rather than arbitrarily multiplying units.",
      definition: "在适当可积条件下由 Riemann 和等定义的极限，定积分表示带方向的累积量；天体总光度可对表面、频率和立体角积分。", definitionEn: "Under suitable integrability conditions, a limit of Riemann or related sums; definite integrals encode signed accumulation, while luminosity can integrate over surface, frequency, and solid angle.",
      formula: "∫ₐᵇ f(x)dx = lim Σf(x_i)Δx", formulaEn: "∫ₐᵇ f(x)dx = lim Σf(x_i)Δx for a suitable partition limit", unit: "函数单位乘自变量单位", unitEn: "function units multiplied by variable units",
      misconception: "积分不是总能用简单初等公式算出，结果符号和面积几何含义也不能混同。", misconceptionEn: "Integrals need not have simple elementary forms, and signed values are not always geometric area.", related: ["derivative", "luminosity", "vector"]
    },
    {
      id: "logarithm", term: "对数", en: "logarithm", abbr: "log", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "对数回答底数需要多少次幂才能得到某数，可压缩跨量级数据。", simpleEn: "A logarithm asks which power of a base yields a number and compresses wide-ranging scales.",
      analogy: "像把十倍十倍增长的刻度改写成一层层楼梯，星等就采用这种思路。", analogyEn: "It resembles turning repeated tenfold growth into stair steps, as used by the magnitude scale.",
      definition: "对 a>0、a≠1、x>0，log_a x 是满足 a^y=x 的 y；换底为 log_a x=lnx/lna，星等计算常用十为底。", definitionEn: "For a>0, a≠1, and x>0, log_a x is y satisfying a^y=x; base conversion is log_a x=lnx/lna, and magnitudes use base ten.",
      formula: "log_a x = ln x/ln a", formulaEn: "log_a x = ln x/ln a", unit: "无量纲；真数需按定义处理单位", unitEn: "dimensionless; arguments require consistent normalization",
      misconception: "对数不能直接施加于任意带单位量而不定归一化，也不能取非正实数真数。", misconceptionEn: "Dimensional quantities require normalization before logarithms, and real logarithms do not accept nonpositive arguments.", related: ["apparent-magnitude", "measurement-uncertainty", "dimensional-analysis"]
    },
    {
      id: "dimensional-analysis", term: "量纲分析", en: "dimensional analysis", abbr: "", category: "数学与经典物理", categoryEn: "Mathematics and Classical Physics",
      simple: "量纲分析用物理单位结构检查公式并寻找可能的幂律关系。", simpleEn: "Dimensional analysis uses physical-unit structure to check formulas and infer possible power laws.",
      analogy: "像检查句子语法，能发现长度与时间相加这类错误，却不能保证论点正确。", analogyEn: "It resembles grammar checking: it catches adding length to time but cannot guarantee a correct argument.",
      definition: "依据物理量基本量纲齐次性和无量纲组合研究关系的方法，可推得比例形式与单位，但通常不能确定无量纲系数或物理机制。", definitionEn: "A method using dimensional homogeneity and dimensionless groups to derive scaling and units, generally unable to determine dimensionless constants or establish physical mechanisms.",
      formula: "[GM/a³] = T⁻²", formulaEn: "[GM/a³] = T⁻²", unit: "基本量纲如 L、M、T", unitEn: "base dimensions such as L, M, T",
      misconception: "量纲一致只是必要条件，公式仍可能错符号、系数或适用假设。", misconceptionEn: "Dimensional consistency is necessary but not sufficient; signs, constants, and assumptions may still be wrong.", related: ["derivative", "integral", "newtons-law-gravitation"]
    },
    // 现代物理（9）
    {
      id: "photon", term: "光子", en: "photon", abbr: "γ", category: "现代物理", categoryEn: "Modern Physics",
      simple: "光子是电磁场量子化的激发，携带能量、动量和偏振信息。", simpleEn: "A photon is a quantized excitation of the electromagnetic field carrying energy, momentum, and polarization.",
      analogy: "像光交换能量时的一份量子，但不是沿经典轨道飞行的微型弹珠。", analogyEn: "It resembles a quantum of electromagnetic energy exchange, not a tiny classical marble on a trajectory.",
      definition: "量子电动力学中的无静止质量规范玻色子，真空中以 c 传播，单光子能量 E=hν、动量 p=E/c；其完整描述依赖量子态。", definitionEn: "A massless gauge boson in quantum electrodynamics propagating at c in vacuum, with E=hν and p=E/c for a photon and a full description requiring its quantum state.",
      formula: "E = hν = hc/λ；p = E/c", formulaEn: "E = hν = hc/λ; p = E/c in vacuum", unit: "能量 J 或 eV，动量 kg m/s", unitEn: "energy in J or eV; momentum in kg m/s",
      misconception: "光子不是有静止质量的小球，观测到粒子性也不否定光的波动性。", misconceptionEn: "Photons are not tiny balls with rest mass, and particle-like detection does not eliminate wave behavior.", related: ["planck-constant", "quantum-energy-level", "special-relativity"]
    },
    {
      id: "quantum-energy-level", term: "量子能级", en: "quantum energy level", abbr: "", category: "现代物理", categoryEn: "Modern Physics",
      simple: "量子能级是束缚量子系统允许具有的离散能量本征值。", simpleEn: "Quantum energy levels are discrete allowed energy eigenvalues of bound quantum systems.",
      analogy: "像楼梯只有特定台阶可站，而不是斜坡任意高度都可停。", analogyEn: "It resembles stairs with permitted steps rather than a ramp allowing every height.",
      definition: "哈密顿算符在束缚边界条件下的能量本征值，原子、分子和核的跃迁可产生特定能量光子，实际能级还会受相互作用修正与展宽。", definitionEn: "Hamiltonian energy eigenvalues under bound-state boundary conditions; atomic, molecular, and nuclear transitions produce characteristic photons, with interactions shifting and broadening real levels.",
      formula: "hν = |E_i−E_f|", formulaEn: "hν = |E_i−E_f| for a transition photon", unit: "J 或 eV", unitEn: "J or eV",
      misconception: "能级离散不代表能量只能有一套普适台阶，也不代表谱线绝对零宽。", misconceptionEn: "Discrete levels do not imply one universal staircase or infinitely narrow spectral lines.", related: ["photon", "spectral-type", "emission-nebula"]
    },
    {
      id: "uncertainty-principle", term: "不确定原理", en: "uncertainty principle", abbr: "", category: "现代物理", categoryEn: "Modern Physics",
      simple: "不确定原理限制某些不对易物理量在同一量子态中的联合涨落。", simpleEn: "The uncertainty principle limits joint fluctuations of noncommuting observables in a quantum state.",
      analogy: "像某些量子态无法同时成为两种互补测量的确定本征态，并非仪器太旧。", analogyEn: "It resembles a quantum state unable to be a simultaneous definite eigenstate of complementary measurements, not merely old equipment.",
      definition: "由算符不对易关系导出的统计约束，对位置与动量有 ΔxΔp≥ħ/2，其中 Δ 表示同一量子态大量重复制备测量的标准差。", definitionEn: "A statistical constraint from operator noncommutation, giving ΔxΔp≥ħ/2 for position and momentum, where Δ denotes standard deviations over repeated preparations of one quantum state.",
      formula: "ΔxΔp ≥ ħ/2", formulaEn: "ΔxΔp ≥ ħ/2", unit: "x·p 的量纲为 J·s", unitEn: "position–momentum products have units J·s",
      misconception: "它不是观察者看一眼镜子就改变现实的哲学口号，也不只是测量误差。", misconceptionEn: "It is not merely observer-induced disturbance or an instrument-error statement about reality.", related: ["photon", "quantum-energy-level", "measurement-uncertainty"]
    },
    {
      id: "pauli-exclusion", term: "泡利不相容原理", en: "Pauli exclusion principle", abbr: "", category: "现代物理", categoryEn: "Modern Physics",
      simple: "两个相同费米子不能占据完全相同的单粒子量子态。", simpleEn: "Two identical fermions cannot occupy exactly the same single-particle quantum state.",
      analogy: "像每把带完整编号的安全椅最多坐一人，人多了只能找其他编号。", analogyEn: "It resembles fully numbered seats holding at most one person each, forcing extra occupants elsewhere.",
      definition: "相同费米子多体波函数对粒子交换反对称，因此同一组空间、自旋等量子数不能被两个相同费米子同时占据，导致原子壳层和简并压。", definitionEn: "The many-fermion wavefunction is antisymmetric under exchange, preventing identical fermions from sharing all spatial and spin quantum numbers and producing atomic shells and degeneracy pressure.",
      formula: "Ψ(…,i,…,j,…) = −Ψ(…,j,…,i,…)", formulaEn: "Ψ(…,i,…,j,…) = −Ψ(…,j,…,i,…) for identical fermions", unit: "", unitEn: "",
      misconception: "它不只适用于电子，也不适用于所有粒子；玻色子不受同一排除规则。", misconceptionEn: "It applies beyond electrons but not to every particle; bosons do not obey this exclusion rule.", related: ["degeneracy-pressure", "quantum-energy-level", "white-dwarf"]
    },
    {
      id: "special-relativity", term: "狭义相对论", en: "special relativity", abbr: "SR", category: "现代物理", categoryEn: "Modern Physics",
      simple: "狭义相对论用统一时空描述惯性系中的高速运动与测量。", simpleEn: "Special relativity uses unified spacetime to describe high-speed motion and measurements in inertial frames.",
      analogy: "像不同惯性观察者把时间空间坐标分别读出，但共同保持时空间隔。", analogyEn: "It resembles inertial observers resolving time and space differently while agreeing on spacetime intervals.",
      definition: "以惯性系物理规律相同和真空光速不变为基础的时空理论，给出 Lorentz 变换、时间延缓、长度收缩和质能关系，不含一般引力曲率。", definitionEn: "A spacetime theory based on invariant physical laws across inertial frames and invariant vacuum light speed, yielding Lorentz transformations, time dilation, length contraction, and mass–energy relations without general gravitational curvature.",
      formula: "γ = 1/√(1−v²/c²)；E = γmc²", formulaEn: "γ = 1/√(1−v²/c²); E = γmc² for a massive particle", unit: "速度 m/s，能量 J", unitEn: "speed in m/s; energy in J",
      misconception: "时间延缓不是钟出故障，有质量物体也不能靠有限能量加速到真空光速。", misconceptionEn: "Time dilation is not clock malfunction, and massive objects cannot reach vacuum light speed with finite energy.", related: ["general-relativity", "photon", "doppler-effect"]
    },
    {
      id: "general-relativity", term: "广义相对论", en: "general relativity", abbr: "GR", category: "现代物理", categoryEn: "Modern Physics",
      simple: "广义相对论把引力描述为物质能量影响下的时空几何。", simpleEn: "General relativity describes gravity as spacetime geometry influenced by matter and energy.",
      analogy: "像自由运动沿时空中的测地线，橡胶膜只能作有限二维示意。", analogyEn: "It resembles free motion along spacetime geodesics, for which a rubber sheet is only a limited two-dimensional analogy.",
      definition: "由等效原理和 Einstein 场方程建立的相对论引力理论，可弱场近似回到牛顿引力，并预言引力时间延缓、光线偏折和引力波等。", definitionEn: "A relativistic gravitational theory based on equivalence and Einstein's field equations, reducing to Newtonian gravity in weak fields and predicting time dilation, lensing, and gravitational waves.",
      formula: "G_μν + Λg_μν = 8πGT_μν/c⁴", formulaEn: "G_μν + Λg_μν = 8πGT_μν/c⁴", unit: "曲率与场方程项具一致量纲", unitEn: "curvature and field-equation terms have consistent dimensions",
      misconception: "时空曲率不是空间里的可见薄膜凹陷，黑洞也不是远离就额外吸一切。", misconceptionEn: "Spacetime curvature is not a visible dented sheet, and black holes do not exert extra suction at arbitrary distance.", related: ["special-relativity", "black-hole", "gravitational-wave"]
    },
    {
      id: "gravitational-wave", term: "引力波", en: "gravitational wave", abbr: "GW", category: "现代物理", categoryEn: "Modern Physics",
      simple: "引力波是变化四极矩等源产生的时空度规扰动传播。", simpleEn: "A gravitational wave is a propagating spacetime-metric disturbance generated by sources such as a changing quadrupole.",
      analogy: "像时空相对形变向外传递，干涉仪记录的不是水面高度。", analogyEn: "It resembles propagating relative spacetime deformation rather than a measurable water-surface height.",
      definition: "广义相对论中的辐射自由度，线性弱场下有两种横波偏振并在真空以 c 传播，致密双星旋近是重要可探测源。", definitionEn: "Radiative degrees of freedom in general relativity, with two transverse polarizations in the linear weak field and vacuum speed c; inspiraling compact binaries are important detectable sources.",
      formula: "h = ΔL/L", formulaEn: "h = ΔL/L for detector strain", unit: "应变无量纲", unitEn: "strain dimensionless",
      misconception: "引力波不是普通声波或电磁波，也不是均匀伸缩所有束缚物体而无需测量相对变化。", misconceptionEn: "Gravitational waves are neither sound nor electromagnetic waves and are measured through differential rather than simple uniform stretching.", related: ["general-relativity", "neutron-star", "black-hole"]
    },
    {
      id: "neutrino", term: "中微子", en: "neutrino", abbr: "ν", category: "现代物理", categoryEn: "Modern Physics",
      simple: "中微子是电中性、相互作用极弱且有非零质量的轻子。", simpleEn: "A neutrino is an electrically neutral, extremely weakly interacting lepton with nonzero mass.",
      analogy: "像能穿过厚厚物质的轻量信使，极少数才在探测器留下可测事件。", analogyEn: "It resembles a lightweight messenger crossing thick material with only rare detectable interactions.",
      definition: "标准模型中有电子、缪、陶三种味的费米子，参与弱相互作用，中微子振荡证明味本征态与质量本征态混合且质量非零。", definitionEn: "Standard-model fermions in electron, muon, and tau flavors participating in weak interactions; oscillations demonstrate flavor–mass mixing and nonzero mass.",
      formula: "", formulaEn: "", unit: "能量常用 eV、MeV 或 GeV", unitEn: "energy often in eV, MeV, or GeV",
      misconception: "中微子不是中子，也并非完全无质量或能用来超光速通信。", misconceptionEn: "Neutrinos are not neutrons, are not massless, and do not enable faster-than-light communication.", related: ["nuclear-fusion", "photon", "gravitational-wave"]
    },
    {
      id: "planck-constant", term: "普朗克常数", en: "Planck constant", abbr: "h", category: "现代物理", categoryEn: "Modern Physics",
      simple: "普朗克常数是连接光子能量与频率的基本量子尺度。", simpleEn: "Planck's constant is the fundamental quantum scale linking photon energy and frequency.",
      analogy: "像把频率读数换成能量份额的固定换算率，不是随光源改变的参数。", analogyEn: "It resembles a fixed conversion from frequency to energy quanta, not a parameter varying by source.",
      definition: "量子力学基本常数，SI 中 h 精确为 6.62607015×10⁻³⁴ J·s，约化普朗克常数 ħ=h/(2π)，也是量子化与不确定关系的核心尺度。", definitionEn: "A fundamental quantum constant fixed in SI as h=6.62607015×10⁻³⁴ J·s, with reduced form ħ=h/(2π), central to quantization and uncertainty relations.",
      formula: "E = hν；ħ = h/(2π)", formulaEn: "E = hν; ħ = h/(2π)", unit: "J·s", unitEn: "J·s",
      misconception: "h 不是每个物体各自不同的常数，ħ 与 h 也不能少掉 2π 混用。", misconceptionEn: "Planck's constant does not vary by object, and h and ħ cannot be interchanged without 2π.", related: ["photon", "blackbody", "uncertainty-principle"]
    },
    // 天文摄影（10）
    {
      id: "exposure-time", term: "曝光时间", en: "exposure time", abbr: "t", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "曝光时间是探测器持续积累入射信号的时长。", simpleEn: "Exposure time is the duration over which a detector accumulates incoming signal.",
      analogy: "像打开水桶接水的时间，接得久并不保证水更干净或桶不溢出。", analogyEn: "It resembles leaving a bucket open longer, which does not guarantee clean water or prevent overflow.",
      definition: "单帧快门或探测器有效积分持续时间，影响信号、背景、暗电流、动态模糊和饱和；总积分时间是多帧有效曝光之和，须排除坏帧。", definitionEn: "The effective integration duration of one shutter cycle or detector frame, affecting signal, background, dark current, trailing, and saturation; total integration sums accepted frames only.",
      formula: "t_total = Σt_i（有效接受帧）", formulaEn: "t_total = Σt_i over accepted frames", unit: "秒、分钟", unitEn: "seconds, minutes",
      misconception: "曝光越长并非永远越好，饱和、天空背景和拖线都可能降低有效信息。", misconceptionEn: "Longer exposure is not always better because saturation, sky background, and trailing can reduce useful information.", related: ["iso-gain", "signal-to-noise", "star-trailing"]
    },
    {
      id: "iso-gain", term: "ISO 与增益", en: "ISO and gain", abbr: "", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "ISO 和增益描述信号到数字读数的转换设置，不等于凭空增加入射光子。", simpleEn: "ISO and gain describe conversion from signal to digital values and do not create additional incoming photons.",
      analogy: "像把电压表刻度调得更灵敏，外界声音本身并没有变大。", analogyEn: "It resembles making a meter scale more sensitive without increasing the physical input itself.",
      definition: "ISO 是相机曝光指数体系的一部分，电子增益是电荷到 DN 的转换关系；不同厂商和模式下 ISO 与真实模拟增益、双增益切换的关系需实测或查资料。", definitionEn: "ISO belongs to a camera exposure-index system, while electronic gain relates charge to DN; manufacturer and mode dependence, including dual-gain behavior, requires documentation or measurement.",
      formula: "DN = gN_e（g 以 DN/e⁻ 表示时）", formulaEn: "DN = gN_e when g is expressed in DN/e⁻", unit: "ISO 无量纲；增益 DN/e⁻ 或 e⁻/DN", unitEn: "ISO dimensionless; gain in DN/e⁻ or e⁻/DN",
      misconception: "提高 ISO 不会提高望远镜集光力，也不必然提高最终信噪比。", misconceptionEn: "Raising ISO does not increase telescope light grasp or necessarily improve final SNR.", related: ["exposure-time", "dynamic-range", "signal-to-noise"]
    },
    {
      id: "dynamic-range", term: "动态范围", en: "dynamic range", abbr: "DR", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "动态范围描述系统能同时记录的最大可用信号与最小可辨信号之比。", simpleEn: "Dynamic range is the ratio between the largest useful and smallest discernible signals a system can record.",
      analogy: "像同一张照片既保留灯丝又不让阴影全黑，但亮暗两端都有边界。", analogyEn: "It resembles retaining both filament detail and shadows in one image, with limits at both ends.",
      definition: "由饱和或满阱上限和噪声下限界定的有效测量范围，可用线性比或分贝表示；位深只是量化能力，不单独保证实际动态范围。", definitionEn: "The usable measurement range bounded by saturation or full well and the noise floor, expressed linearly or in decibels; bit depth alone does not guarantee actual dynamic range.",
      formula: "DR = N_full/σ_read；DR(dB)=20log₁₀(N_full/σ_read)", formulaEn: "DR = N_full/σ_read; DR(dB)=20log₁₀(N_full/σ_read) for electron-amplitude ratios", unit: "线性比无量纲或 dB", unitEn: "dimensionless ratio or dB",
      misconception: "更高位深不自动消除读出噪声或提高满阱，拉伸后的图像也不扩展原始信息。", misconceptionEn: "Higher bit depth does not remove read noise or raise full well, and stretching does not add original dynamic information.", related: ["iso-gain", "signal-to-noise", "exposure-time"]
    },
    {
      id: "dark-frame", term: "暗场帧", en: "dark frame", abbr: "", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "暗场帧是在无光入射时按匹配条件拍摄，用来估计暗信号和读出结构。", simpleEn: "A dark frame is recorded without incident light under matched conditions to estimate dark signal and readout structure.",
      analogy: "像遮住桶入口再称残水量，以便从总读数中扣除仪器自带部分。", analogyEn: "It resembles closing a container before measuring residual water so instrumental contributions can be removed.",
      definition: "在遮光条件下以与科学帧匹配的曝光、温度和增益采集的校准帧，包含暗电流、热像元及偏置，实际流程应按传感器处理随机噪声和暗平场。", definitionEn: "A calibration frame recorded in darkness with exposure, temperature, and gain matched to science data, containing dark current, hot pixels, and bias, with sensor-specific handling of noise and flat-darks.",
      formula: "D ≈ B + I_dark t（简化）", formulaEn: "D ≈ B + I_dark t as a simplified dark-signal model", unit: "DN 或电子数", unitEn: "DN or electrons",
      misconception: "减暗场不能消除全部热噪声，也不替代平场修正尘斑和照度不均。", misconceptionEn: "Dark subtraction does not remove all thermal noise or replace flat correction for dust and illumination.", related: ["bias-frame", "flat-frame", "image-stacking"]
    },
    {
      id: "flat-frame", term: "平场帧", en: "flat frame", abbr: "", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "平场帧用均匀照明记录系统响应，修正渐晕、尘斑和像素差异。", simpleEn: "A flat frame records response to uniform illumination to correct vignetting, dust shadows, and pixel variations.",
      analogy: "像先拍一张本应完全均匀的白纸，找出镜头和玻璃留下的固定花纹。", analogyEn: "It resembles photographing a supposedly uniform white sheet to reveal fixed patterns from optics and glass.",
      definition: "以近似均匀且未饱和光源拍摄的乘性响应校准帧，处理时需扣除匹配暗信号并归一化，平场照明光谱和角度也会影响精度。", definitionEn: "A multiplicative-response calibration frame taken under approximately uniform unsaturated illumination, dark-corrected and normalized, with spectral and angular illumination affecting accuracy.",
      formula: "C = (L−D)/(F−D_F)×⟨F−D_F⟩（简化）", formulaEn: "C = (L−D)/(F−D_F)×mean(F−D_F) in a simplified calibration", unit: "校准后仍为 DN 或电子数", unitEn: "calibrated data remain in DN or electrons",
      misconception: "平场不能修复失焦、拖线或光子随机噪声，过曝平场也不能使用。", misconceptionEn: "Flats cannot repair focus, trailing, or random photon noise, and saturated flats are unusable.", related: ["dark-frame", "bias-frame", "signal-to-noise"]
    },
    {
      id: "bias-frame", term: "偏置帧", en: "bias frame", abbr: "", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "偏置帧用近零曝光记录读出电路给像素附加的基准结构。", simpleEn: "A bias frame records readout-electronics baseline structure using near-zero exposures.",
      analogy: "像秤上没有放东西时仍显示的底数，但不包含长时间积累的暗水。", analogyEn: "It resembles an empty scale's nonzero baseline without long-exposure dark accumulation.",
      definition: "遮光、最短曝光及匹配读出设置下采集的校准帧，主要表征偏置电平和读出图案；某些 CMOS 的伪偏置或暗平场流程需避免不稳定暗电流影响。", definitionEn: "A calibration frame taken in darkness at minimum exposure and matched readout settings, characterizing bias level and pattern; some CMOS workflows avoid unstable dark-current contamination through alternative flat-darks.",
      formula: "", formulaEn: "", unit: "DN 或电子数", unitEn: "DN or electrons",
      misconception: "偏置帧不等同短曝光暗场，也不能在所有现代传感器流程中机械套用。", misconceptionEn: "Bias is not interchangeable with a short dark frame and should not be applied mechanically to every modern sensor workflow.", related: ["dark-frame", "flat-frame", "image-stacking"]
    },
    {
      id: "image-stacking", term: "图像叠加", en: "image stacking", abbr: "", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "图像叠加把多帧对齐后的数据合并，以提高稳定信号相对随机噪声的可见度。", simpleEn: "Image stacking combines aligned frames to improve stable signal relative to random noise.",
      analogy: "像重复测量后取平均，随机读数起伏减小，但共同刻度错误不会消失。", analogyEn: "It resembles averaging repeated measurements, reducing random scatter but not shared calibration error.",
      definition: "对配准、校准并剔除异常的多帧采用平均、中位或加权算法合并，理想独立读出噪声限下信噪比约按 √N 改善，相关噪声和系统误差不遵循简单定律。", definitionEn: "Averaging, median, or weighted combination of calibrated, registered, and screened frames, ideally improving read-noise-limited SNR as √N while correlated noise and systematics depart from that law.",
      formula: "SNR_N/SNR_1 ≈ √N（理想独立噪声）", formulaEn: "SNR_N/SNR_1 ≈ √N for ideal independent noise", unit: "", unitEn: "",
      misconception: "叠加不能把拖线变清晰，也不能把任意处理出的纹理证明为真实结构。", misconceptionEn: "Stacking cannot sharpen trailing or prove that every processed texture is real structure.", related: ["signal-to-noise", "dark-frame", "flat-frame"]
    },
    {
      id: "star-trailing", term: "星点拖线", en: "star trailing", abbr: "", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "星点拖线是曝光期间目标相对传感器移动造成的线状星像。", simpleEn: "Star trailing is the elongation of stellar images caused by motion across the detector during exposure.",
      analogy: "像夜间挥动光点时长曝光留下光轨，区别是天文拖线也可能来自地球自转。", analogyEn: "It resembles a moving light recorded as a trail, except that astronomical trailing can also arise from Earth's rotation.",
      definition: "未跟踪周日运动、跟踪残差、视场旋转或目标自行导致星像在曝光内移动，长度与角速度、赤纬、曝光、焦距和像素尺度相关。", definitionEn: "Image motion during exposure from untracked diurnal motion, guiding residuals, field rotation, or object motion, with length set by angular rate, declination, exposure, focal length, and pixel scale.",
      formula: "θ ≈ 15.041″t cosδ/1 s（未跟踪恒星近似）", formulaEn: "θ ≈ 15.041″t cosδ per second for an untracked-star approximation", unit: "角秒或像素", unitEn: "arcseconds or pixels",
      misconception: "提高 ISO 或缩短星点尺寸不能替代正确跟踪，拖线也不一定都是支架故障。", misconceptionEn: "Higher ISO cannot replace tracking, and trailing need not indicate mount failure because field rotation and object motion also contribute.", related: ["equatorial-mount", "exposure-time", "sidereal-time"]
    },
    {
      id: "color-balance", term: "色彩平衡", en: "color balance", abbr: "", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "色彩平衡调整各颜色通道比例，使图像按选定参考呈现颜色。", simpleEn: "Color balance adjusts channel ratios to produce colors relative to a chosen reference.",
      analogy: "像在不同灯光下校白纸颜色，但选用哪张‘白纸’会改变结果。", analogyEn: "It resembles white-balancing paper under different lights, where the chosen reference changes the outcome.",
      definition: "依据参考星、太阳型星、灰场或科学定标对 RGB 通道进行增益与颜色变换，需区分仪器原始响应、人眼视觉模拟与艺术调色。", definitionEn: "Gain and color transformation of RGB channels using reference stars, solar analogs, gray fields, or scientific calibration, distinguishing raw response, visual simulation, and artistic grading.",
      formula: "", formulaEn: "", unit: "通道增益无量纲", unitEn: "channel gains dimensionless",
      misconception: "色彩平衡后不等于每颗星都呈现人眼现场看到的绝对真色。", misconceptionEn: "Balanced color does not guarantee absolute true visual color as an eye would perceive every star on site.", related: ["spectral-type", "signal-to-noise", "dynamic-range"]
    },
    {
      id: "plate-solving", term: "图像天体测量解算", en: "plate solving", abbr: "", category: "天文摄影", categoryEn: "Astrophotography",
      simple: "图像天体测量解算通过匹配星点与星表，确定照片对应的天空坐标。", simpleEn: "Plate solving matches image stars to a catalog to determine the photograph's sky coordinates.",
      analogy: "像把没有地名的星空照片与地图上的多个固定地标对齐。", analogyEn: "It resembles aligning an unlabeled star photograph with several fixed landmarks on a map.",
      definition: "提取图像星点并用几何不变量和星表匹配建立像素到天球参考架的变换，常以 WCS 输出，可估计中心、旋转、像元尺度和光学畸变。", definitionEn: "Extraction and geometric matching of image stars against catalogs to fit pixel-to-celestial transformations, often output as WCS with center, rotation, pixel scale, and distortion.",
      formula: "", formulaEn: "", unit: "坐标用度，尺度用角秒/像素", unitEn: "coordinates in degrees; scale in arcsec/pixel",
      misconception: "解算成功不代表照片拍摄时间或目标身份必然正确，仍需检查残差和误匹配。", misconceptionEn: "A successful solve does not guarantee timestamp or target identity and still requires residual and mismatch checks.", related: ["celestial-coordinates", "star-catalogue", "measurement-uncertainty"]
    },
    // 历史文化（9）
    {
      id: "constellation", term: "星座", en: "constellation", abbr: "", category: "历史文化", categoryEn: "History and Culture",
      simple: "现代星座是具有国际规定边界的八十八个天空区域。", simpleEn: "Modern constellations are the 88 internationally defined regions covering the sky.",
      analogy: "像天空地图的行政区，不是每区亮星都住在同一距离。", analogyEn: "They resemble administrative regions on a sky map rather than groups of stars at one distance.",
      definition: "国际天文学联合会承认的全天分区体系，传统图案经标准化后由赤经赤纬界线划分；不同历史文明也曾有各自星座系统。", definitionEn: "The IAU-recognized partition of the entire sky, standardizing traditional figures with boundaries in right ascension and declination, while historical cultures maintained their own systems.",
      formula: "", formulaEn: "", unit: "共 88 个现代星座", unitEn: "88 modern constellations",
      misconception: "星座不是具有共同距离和运动的星团，星群也不一定是正式星座。", misconceptionEn: "A constellation is not a co-moving cluster at common distance, and an asterism need not be an official constellation.", related: ["asterism", "celestial-sphere", "zodiac"]
    },
    {
      id: "asterism", term: "星群", en: "asterism", abbr: "", category: "历史文化", categoryEn: "History and Culture",
      simple: "星群是人们用于认星的显著恒星图案，可跨星座或只是星座一部分。", simpleEn: "An asterism is a recognizable stellar pattern that may cross constellations or form only part of one.",
      analogy: "像城市地图上圈出的地标路线，不一定是正式行政区。", analogyEn: "It resembles a landmark route outlined on a city map rather than an official administrative district.",
      definition: "由亮星构成的传统或常用辨认图形，例如北斗七星和夏季大三角，不具有现代八十八星座的正式边界定义。", definitionEn: "A traditional or practical pattern of bright stars, such as the Big Dipper or Summer Triangle, without the official boundary status of the 88 constellations.",
      formula: "", formulaEn: "", unit: "", unitEn: "",
      misconception: "星群成员不一定有引力联系，星群名称也不等于现代星座名称。", misconceptionEn: "Asterism members need not be gravitationally related, and an asterism name is not automatically a constellation name.", related: ["constellation", "celestial-sphere", "chinese-lunar-mansion"]
    },
    {
      id: "zodiac", term: "黄道带与黄道十二宫", en: "zodiac", abbr: "", category: "历史文化", categoryEn: "History and Culture",
      simple: "黄道带是围绕黄道的传统天空带，十二宫是历史上的等分体系。", simpleEn: "The zodiac is a traditional band around the ecliptic, with twelve signs forming a historical equal-division system.",
      analogy: "像把年度轨道地图划成十二个传统分区，但分区边界不必等于现代星座。", analogyEn: "It resembles twelve traditional divisions of an annual sky map, whose boundaries need not equal modern constellations.",
      definition: "源自古巴比伦等传统的黄道附近分区与星象体系，西方十二宫每宫 30°，现代天文黄道星座边界不同且太阳还经过蛇夫座。", definitionEn: "Traditional ecliptic-zone divisions rooted in Babylonian and related practices; Western signs use 30° sectors, whereas modern zodiacal constellations have different boundaries and the Sun also crosses Ophiuchus.",
      formula: "每黄道宫 30°（西方传统占星分区）", formulaEn: "30° per Western astrological sign", unit: "度", unitEn: "degrees",
      misconception: "占星宫位不总是与当前太阳所在天文星座一致，性格预测也不是天文实证结论。", misconceptionEn: "Astrological signs need not match the Sun's current astronomical constellation, and personality predictions are not established astronomical findings.", related: ["ecliptic", "constellation", "precession"]
    },
    {
      id: "chinese-lunar-mansion", term: "二十八宿", en: "Chinese lunar mansions", abbr: "二十八宿", category: "历史文化", categoryEn: "History and Culture",
      simple: "二十八宿是中国古代沿天区划分的二十八个星官群及其距度体系。", simpleEn: "The Twenty-Eight Lunar Mansions are traditional Chinese stellar groups and associated angular-distance divisions across the sky.",
      analogy: "像沿月亮天区附近设置的不等宽古代路标，而非十二等分的现代宫格。", analogyEn: "They resemble unequally spaced ancient guideposts near the Moon's sky regions rather than twelve equal modern sectors.",
      definition: "中国传统天文学的二十八组距星和相关星官系统，用于月行、日月五星位置、赤道坐标距度及历法占星记录，各宿宽度和具体制度随时代与传承有差异。", definitionEn: "Twenty-eight traditional Chinese determinative-star groups and associated asterisms used for lunar, solar, and planetary positions, equatorial angular distances, and calendrical records, with widths and practices varying over time.",
      formula: "", formulaEn: "", unit: "中国古代度等历史单位", unitEn: "historical Chinese angular units such as du",
      misconception: "二十八宿不是二十八颗恒星，也不是把天球机械等分成二十八份。", misconceptionEn: "The mansions are neither twenty-eight individual stars nor a mechanical division into twenty-eight equal sectors.", related: ["constellation", "lunar-phases", "calendar"]
    },
    {
      id: "star-catalogue", term: "星表", en: "star catalogue", abbr: "", category: "历史文化", categoryEn: "History and Culture",
      simple: "星表是按统一格式记录天体位置、亮度和其他参数的数据集合。", simpleEn: "A star catalogue is a structured collection of object positions, magnitudes, and other parameters.",
      analogy: "像不断修订的天体户籍册，不同版本可能有不同历元和测量精度。", analogyEn: "It resembles a repeatedly revised registry of celestial objects with different epochs and precisions among editions.",
      definition: "包含星名或编号、坐标、星等、自行、视差或光谱等字段的系统测量汇编，从依巴谷、第谷等历史星表发展到 Gaia 等现代参考架数据。", definitionEn: "A systematic compilation of identifiers, coordinates, magnitudes, proper motions, parallaxes, or spectra, evolving from historical catalogs such as Hipparchus and Tycho to modern frames such as Gaia.",
      formula: "", formulaEn: "", unit: "依字段而定", unitEn: "depends on the field",
      misconception: "星表编号不是传统专名，不同星表的同一编号也不一定指同一颗星。", misconceptionEn: "Catalog identifiers are not traditional proper names, and identical numbers in different catalogs need not identify the same star.", related: ["celestial-coordinates", "proper-motion", "plate-solving"]
    },
    {
      id: "astrolabe", term: "星盘", en: "astrolabe", abbr: "", category: "历史文化", categoryEn: "History and Culture",
      simple: "星盘是古代和中世纪用于测天、计时与演示球面天文的手持仪器。", simpleEn: "An astrolabe is a historical handheld instrument for sky measurement, timekeeping, and spherical-astronomy demonstrations.",
      analogy: "像把天球投影和旋转标尺组合成一台机械模拟计算机。", analogyEn: "It resembles a mechanical analog computer combining a sky projection with rotating scales.",
      definition: "平面星盘通常以球极平面投影将天球、地平网和星点刻在天盘与网盘上，配照准仪可测高度并解算当地时间等问题，各地区设计有差异。", definitionEn: "A planispheric astrolabe typically uses stereographic projection for the celestial sphere, altitude circles, and stars on plates and a rete, with an alidade for altitude and time problems and regional design variations.",
      formula: "", formulaEn: "", unit: "刻度常用度和时辰", unitEn: "scales often in degrees and hours",
      misconception: "星盘不是望远镜，也不能不经纬度和日期调整就给出全球通用读数。", misconceptionEn: "An astrolabe is not a telescope and cannot provide universal readings without appropriate latitude and date settings.", related: ["altitude", "sidereal-time", "star-catalogue"]
    },
    {
      id: "calendar", term: "历法", en: "calendar", abbr: "", category: "历史文化", categoryEn: "History and Culture",
      simple: "历法是用规则组织日、月、年的社会时间体系，常与天文周期协调。", simpleEn: "A calendar organizes days, months, and years by rules often coordinated with astronomical cycles.",
      analogy: "像给不完全整数倍的自然周期设计一套可长期使用的记账规则。", analogyEn: "It resembles bookkeeping rules for natural cycles that are not exact integer multiples of one another.",
      definition: "按回归年、朔望月或自转日等周期制定的日期系统，可分为阳历、阴历和阴阳合历，闰日与闰月规则用于减小长期漂移。", definitionEn: "A dating system based on tropical years, synodic months, or rotation days, classified as solar, lunar, or lunisolar and using intercalation to reduce long-term drift.",
      formula: "回归年约 365.2422 日（近似值）", formulaEn: "tropical year ≈ 365.2422 days approximately", unit: "日、月、年", unitEn: "days, months, years",
      misconception: "历法月份不必等于真实朔望月，闰年规则也不是简单每四年一律加一天。", misconceptionEn: "Calendar months need not equal synodic months, and leap-year rules are not simply one extra day every four years without exception.", related: ["solstice", "lunar-phases", "chinese-lunar-mansion"]
    },
    {
      id: "solstice", term: "至日（冬至与夏至）", en: "solstice", abbr: "", category: "历史文化", categoryEn: "History and Culture",
      simple: "至日是太阳周年视运动中赤纬达到南北极值附近的时刻。", simpleEn: "A solstice occurs when the Sun reaches an extreme northern or southern declination in its annual apparent motion.",
      analogy: "像季节往返轨迹的南北折返点，不是太阳停止公转。", analogyEn: "It resembles a north–south turning point in the seasonal cycle, not a halt to orbital motion.",
      definition: "太阳中心相对天赤道赤纬达到极大或极小的天文时刻，与地轴相对轨道面的倾角有关，北半球夏至和冬至日期在公历六月、十二月附近。", definitionEn: "The instants when the solar center reaches maximum or minimum declination relative to the celestial equator due to axial tilt, occurring near June and December for northern summer and winter solstices.",
      formula: "|δ☉| ≈ ε ≈ 23.44°（近似）", formulaEn: "|δ☉| ≈ ε ≈ 23.44° approximately", unit: "赤纬用度", unitEn: "declination in degrees",
      misconception: "夏至不是地球离太阳最近，季节主要由地轴倾角而非日地距离主导。", misconceptionEn: "Summer solstice is not Earth's closest solar approach; seasons are driven mainly by axial tilt, not distance alone.", related: ["ecliptic", "declination", "calendar"]
    },
    {
      id: "equinox", term: "分日（春分与秋分）", en: "equinox", abbr: "", category: "历史文化", categoryEn: "History and Culture",
      simple: "分日是太阳中心周年视运动经过天赤道的时刻。", simpleEn: "An equinox is the instant when the solar center crosses the celestial equator in its annual apparent motion.",
      analogy: "像太阳在南北季行轨迹上的过零点，而非整天停在赤道上。", analogyEn: "It resembles a zero crossing in the Sun's seasonal north–south path rather than a full day of stationary motion.",
      definition: "太阳视黄经与春分或秋分定义对应的时刻，太阳中心赤纬接近零，全球昼夜近似等长但受太阳视圆面、大气折射和地平定义影响并非严格十二小时。", definitionEn: "Instants defined by the Sun's vernal or autumnal equinoctial geometry with declination near zero; day and night are approximately but not exactly twelve hours due to solar diameter, refraction, and horizon definitions.",
      formula: "δ☉ ≈ 0°", formulaEn: "δ☉ ≈ 0°", unit: "赤纬用度", unitEn: "declination in degrees",
      misconception: "春分并不等于每个地点昼夜精确各十二小时，也不表示鸡蛋只能当天立起。", misconceptionEn: "Equinox does not guarantee exactly twelve-hour day and night everywhere or a special physical ability to balance eggs only that day.", related: ["celestial-equator", "solstice", "ecliptic"]
    }

  ];
})();
