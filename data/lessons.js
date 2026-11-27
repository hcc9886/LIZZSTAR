(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};

  // 五级学习路径：每级八课，order 在所属级别内从 1 开始。
  C.lessonLevels = [
    {
      id: "beginner",
      name: "天文入门",
      nameEn: "Astronomy Foundations",
      subtitle: "从天球、光与太阳系建立直观宇宙地图",
      subtitleEn: "Build an intuitive map of the universe through the sky, light, and the Solar System",
      description: "面向零基础学习者，用观察、比例和简单计算理解常见天象，为系统观测与物理学习建立可靠概念。",
      descriptionEn: "A zero-prerequisite path using observation, scale, and simple calculations to explain familiar sky phenomena and prepare for observing and physics."
    },
    {
      id: "observation",
      name: "实乐观测",
      nameEn: "Practical Observing",
      subtitle: "把肉眼、望远镜与相机变成可复现的测量工具",
      subtitleEn: "Turn the unaided eye, telescopes, and cameras into reproducible measuring tools",
      description: "从暗夜适应到图像校准，强调器材限制、观测记录和不确定度，而不是只追求漂亮照片。",
      descriptionEn: "From dark adaptation to image calibration, this level emphasizes instrument limits, observing records, and uncertainty rather than attractive pictures alone."
    },
    {
      id: "astrophysics",
      name: "天体物理",
      nameEn: "Astrophysics",
      subtitle: "用辐射、轨道与核反应读懂恒星",
      subtitleEn: "Understand stars through radiation, orbits, and nuclear reactions",
      description: "把光度、光谱、距离和质量连成定量证据链，并追踪恒星从分子云到致密遗迹的演化。",
      descriptionEn: "Connect luminosity, spectra, distance, and mass into a quantitative evidence chain, then follow stars from molecular clouds to compact remnants."
    },
    {
      id: "university",
      name: "大学专业先修",
      nameEn: "University Preparation",
      subtitle: "以数学和物理语言处理真实天文问题",
      subtitleEn: "Treat real astronomical problems in the language of mathematics and physics",
      description: "覆盖微积分、经典力学、电磁学、热统、量子、数值计算与观测方法，明确模型假设和误差来源。",
      descriptionEn: "Cover calculus, classical mechanics, electromagnetism, thermal and statistical physics, quantum mechanics, numerical computing, and observational methods with explicit assumptions and errors."
    },
    {
      id: "frontier",
      name: "跨学科与宇宙学",
      nameEn: "Interdisciplinary Frontiers and Cosmology",
      subtitle: "连接时空、粒子、星系与生命问题",
      subtitleEn: "Connect spacetime, particles, galaxies, and the question of life",
      description: "介绍现代研究的核心证据与开放问题，区分已有测量、模型推断和仍未解决的科学前沿。",
      descriptionEn: "Explore the evidence and open questions of modern research while distinguishing measurements, model-dependent inference, and unresolved frontiers."
    }
  ];

  C.lessons = [
    {
      id: "L01", level: "beginner", order: 1,
      title: "天球、星座与星群", titleEn: "The Celestial Sphere, Constellations, and Asterisms",
      duration: "18 分钟", durationEn: "18 min",
      summary: "把天空看成便于定位的假想天球，分清现代星座边界、传统星群与真实空间中的恒星。",
      summaryEn: "Use an imaginary celestial sphere for locating objects while distinguishing constellation boundaries, asterisms, and stars' actual three-dimensional positions.",
      objectives: ["解释天球模型的用途与局限", "区分星座和星群", "判断星图投影为何不等于真实距离"], objectivesEn: ["Explain the uses and limits of the celestial-sphere model", "Distinguish constellations from asterisms", "Explain why a chart projection does not encode true distances"],
      prerequisites: [],
      sections: {
        intuitive: ["仰望时，星星像钉在巨大穹顶上的灯。天文学家保留这个方便的视觉模型，把所有方向投到天球上，但知道各星离我们的距离可以相差千万倍。", "北斗七星是容易辨认的星群，不是现代八十八星座之一；它属于大熊座。连线只是认星辅助，恒星之间通常没有物理联系。"],
        standard: ["天球以观测者为中心，用两个角坐标记录方向。它不要求恒星位于同一球面，半径也可任意选取，因为远距天体的透视方向在短时段内几乎不随观测者移动而改变。", "国际天文学联合会于 1922 年规范现代星座名称，随后以赤经、赤纬界线划分全天；星座因此是天空区域，而不只是一组亮星。", "星图把球面投到平面，面积、形状或方向不可能全部保持。读图前应确认中心方向、投影、历元、极限星等和朝向，不能把图上间距直接换算为线性距离。"],
        advanced: ["天体方向可用单位向量表示；两天体角距 θ 满足 cosθ = n₁·n₂。小角近似 θ≈Δ 仅在弧度足够小时成立，大范围星图必须使用球面几何。", "天球模型忽略视差和光行差时是一种方向模型。精密天体测量还需处理观测者位置、光传播时间、大气折射及坐标历元，不能把理想天球当作完整时空模型。"]
      },
      sectionsEn: {
        intuitive: ["The sky looks like a vast dome studded with lights. Astronomers keep this useful visual model by projecting every direction onto a celestial sphere, while knowing that stellar distances can differ by many orders of magnitude.", "The Big Dipper is an asterism, not one of the 88 modern constellations; it lies within Ursa Major. Its lines aid recognition and do not usually imply a physical connection among the stars."],
        standard: ["A celestial sphere is centered on the observer and records direction with two angular coordinates. Its radius is arbitrary because it describes direction, not distance.", "The International Astronomical Union standardized constellation names in 1922, and modern boundaries were later defined in right ascension and declination. A constellation is therefore a region of sky, not merely a pattern of bright stars.", "Projecting a sphere onto a flat chart cannot preserve area, shape, and direction simultaneously. Check the chart's center, projection, epoch, limiting magnitude, and orientation before interpreting separations."],
        advanced: ["Represent directions by unit vectors. The angular separation θ satisfies cosθ = n₁·n₂; the small-angle approximation θ≈Δ applies only when θ is small and expressed in radians.", "Without parallax and aberration, the celestial sphere is a direction model. Precision astrometry also accounts for observer location, light-travel time, refraction, and coordinate epoch; it is not a complete model of spacetime."]
      },
      example: { question: "北斗七星在图上横跨约 25°，能否据此说首尾恒星相距 25 光年？", solution: "不能。25° 是视线夹角而非长度。必须知道两星距离并解空间三角形；它们还可能沿视线相差很远。角距 25° 与光年不能直接换算。" },
      exampleEn: { question: "The Big Dipper spans about 25° on a chart. Does that mean its end stars are 25 light-years apart?", solution: "No. The 25° is an angle between sight lines, not a length. Their distances are needed to solve the spatial triangle, and they may differ greatly along the line of sight. Degrees cannot be converted directly into light-years." },
      task: "选一处开阔地画出北斗七星，再查它所属的现代星座；记录哪些连线是你的认星标记，并找出一对投影相近但实际距离不同的恒星。",
      taskEn: "Sketch the Big Dipper from an open site and identify its parent constellation. Mark which lines are your own observing aids and find two apparently nearby stars with different measured distances.",
      termIds: ["celestial-sphere", "constellation", "asterism", "celestial-coordinates", "light-year"], labIds: [],
      quiz: [
        { question: "现代天文学中，星座最准确的含义是什么？", options: ["距离相同的一群恒星", "有规定边界的天空区域", "任意亮星连线", "一个行星系统"], answer: 1, explanation: "现代星座是具有规定边界的全天分区；其中恒星可以毫无物理联系。" },
        { question: "为什么球面星图不能完全无失真地展开成矩形？", options: ["纸张太小", "星光会弯曲", "球面与平面的几何性质不同", "恒星移动太快"], answer: 2, explanation: "高斯曲率不同的曲面不能在所有区域同时保持长度和角度，只能选择适合用途的投影。" }
      ],
      quizEn: [
        { question: "What is the most precise modern meaning of a constellation?", options: ["Stars at a common distance", "A bounded region of the sky", "Any line joining bright stars", "A planetary system"], answer: 1, explanation: "A modern constellation is one of the bounded regions covering the entire sky; its stars need not be physically related." },
        { question: "Why cannot a spherical sky map be flattened without distortion?", options: ["Paper is too small", "Starlight bends", "A sphere and plane have different geometry", "Stars move too quickly"], answer: 2, explanation: "Surfaces with different Gaussian curvature cannot everywhere preserve both lengths and angles, so a projection must suit its purpose." }
      ],
      sources: ["IAU: Constellations and their boundaries", "OpenStax Astronomy"]
    },
    {
      id: "L02", level: "beginner", order: 2,
      title: "用赤经赤纬定位天空", titleEn: "Locating the Sky with Right Ascension and Declination",
      duration: "22 分钟", durationEn: "22 min",
      summary: "理解赤道坐标的基准、单位与角距，并能进行赤经时间和角度之间的换算。",
      summaryEn: "Understand equatorial-coordinate references and units, and convert right ascension between time and angle.",
      objectives: ["说出赤经和赤纬的起算基准", "完成时分秒与角度换算", "认识历元和坐标改正的必要性"], objectivesEn: ["Identify the zero points of right ascension and declination", "Convert sexagesimal time to angle", "Explain why epochs and coordinate corrections matter"],
      prerequisites: ["L01"],
      sections: {
        intuitive: ["把地球赤道和经纬网想象成投影到天球上的网格。赤纬像纬度，表示离天赤道南北多少度；赤经像经度，沿天赤道向东计量。", "赤经常写成 5h 35m，不是某天可见的时刻，而是坐标单位。因为地球自转让天空每恒星日转过一周，24 小时对应 360°。"],
        standard: ["赤纬 δ 从天赤道起算，北正南负，范围 −90° 到 +90°。赤经 α 从春分点向东，通常用小时、分、秒表示，1h = 15°，1m = 15′，1s = 15″。", "同一赤纬圈上两点的小角赤经间隔为 Δα cosδ；因此高赤纬处一小时赤经对应的天空角距更小。跨零点计算时要处理 24h 与 0h 的环绕。", "岁差使春分点和天极缓慢移动，所以精密星表注明 J2000.0 等历元。自行、视差和光行差也会改变观测方向，不能把不同历元坐标不加说明地混用。"],
        advanced: ["赤道坐标单位向量可写为 n = (cosδ cosα, cosδ sinα, sinδ)。利用内积求角距比在高赤纬区直接套用平面勾股公式稳定且严格。", "J2000.0 是参考历元而非照片拍摄日期。将星表位置与当晚实测比较时，需要按精度要求处理岁差、章动、自行、视差和大气折射；入门观测常可忽略其中微小项。"]
      },
      sectionsEn: {
        intuitive: ["Imagine Earth's equator and coordinate grid projected onto the sky. Declination resembles latitude north or south of the celestial equator, while right ascension runs eastward like longitude.", "A right ascension written as 5h 35m is a coordinate, not an observing time. Earth rotates the whole sky through one turn per sidereal day, so 24 hours correspond to 360°."],
        standard: ["Declination δ runs from −90° to +90°, positive north of the celestial equator. Right ascension α is measured eastward from the vernal equinox, usually in time units: 1h = 15°, 1m = 15′, and 1s = 15″.", "On a declination circle, a small right-ascension interval has angular length Δα cosδ. Calculations crossing zero must also handle the wrap from 24h to 0h.", "Precession slowly moves the equinox and celestial poles, so precise catalogs state an epoch such as J2000.0. Proper motion, parallax, and aberration also affect observed direction and should not be ignored when mixing precise positions."],
        advanced: ["The unit vector in equatorial coordinates is n = (cosδ cosα, cosδ sinα, sinδ). A dot product gives angular separation rigorously, unlike a planar approximation near a pole.", "J2000.0 is a reference epoch, not the image date. Depending on required precision, comparison with tonight's observation may require precession, nutation, proper motion, parallax, and refraction; beginner work often neglects small terms."]
      },
      example: { question: "把赤经 5h 35m 17s 换成角度。", solution: "5h = 75°，35m = 35×15′ = 525′ = 8.75°，17s = 17×15″ = 255″ ≈ 0.07083°。合计约 83.82083°。换算时先统一为角秒可减少舍入错误。" },
      exampleEn: { question: "Convert right ascension 5h 35m 17s to degrees.", solution: "5h = 75°, 35m = 525′ = 8.75°, and 17s = 255″ ≈ 0.07083°. The total is about 83.82083°. Converting through arcseconds reduces rounding mistakes." },
      task: "从天狼星星表抄下赤经赤纬与历元，把赤经换成十进制度；再比较它和一颗高赤纬恒星相同 Δα 对应的实际角距。",
      taskEn: "Copy Sirius's catalog coordinates and epoch, convert its right ascension to decimal degrees, then compare the angular separation produced by the same Δα at a much higher declination.",
      termIds: ["celestial-coordinates", "right-ascension", "declination", "celestial-equator", "precession", "proper-motion"], labIds: ["telescope"],
      quiz: [
        { question: "赤经 2h 对应多少角度？", options: ["2°", "15°", "30°", "60°"], answer: 2, explanation: "24h 对应 360°，所以 1h = 15°，2h = 30°。" },
        { question: "为什么同一 Δα 在高赤纬处的天空距离更小？", options: ["星更暗", "赤经圈向天极收敛", "大气更薄", "赤纬单位改变"], answer: 1, explanation: "固定赤纬圈的半径比例于 cosδ，故小角间隔要乘 cosδ。" }
      ],
      quizEn: [
        { question: "What angle corresponds to 2h of right ascension?", options: ["2°", "15°", "30°", "60°"], answer: 2, explanation: "Because 24h equals 360°, 1h equals 15° and 2h equals 30°." },
        { question: "Why does the same Δα span less sky at high declination?", options: ["Stars are fainter", "Right-ascension circles converge at the poles", "The air is thinner", "Declination units change"], answer: 1, explanation: "A constant-declination circle has a scale proportional to cosδ, so small angular separations include that factor." }
      ],
      sources: ["IAU SOFA documentation", "USNO: Astronomical Coordinates", "OpenStax Astronomy"]
    },
    {
      id: "L03", level: "beginner", order: 3,
      title: "周日运动、恒星时与可见性", titleEn: "Diurnal Motion, Sidereal Time, and Visibility",
      duration: "24 分钟", durationEn: "24 min",
      summary: "用地球自转解释星空升降，区别恒星日与太阳日，并预测目标过中天的大致时间。",
      summaryEn: "Use Earth's rotation to explain rising and setting, distinguish sidereal and solar days, and estimate transit times.",
      objectives: ["解释天体周日视运动", "比较恒星日与太阳日", "利用地方恒星时判断目标高度变化"], objectivesEn: ["Explain apparent diurnal motion", "Compare sidereal and solar days", "Use local sidereal time to assess target visibility"],
      prerequisites: ["L02"],
      sections: {
        intuitive: ["星轨照片里星星绕北天极画弧，主要是地球自转而非恒星在几小时内绕我们飞奔。面向南方时，天体通常东升、过中天、西落。", "同一颗星每天约提前四分钟在同一方向出现，是因为地球自转一周的同时还沿公转轨道前进。恒星日约 23h56m，太阳日平均为 24h。"],
        standard: ["地方恒星时近似等于正在本地子午圈过中天的赤经，时角 H = LST − α。H 为负表示尚未过中天，为正表示已经过中天；严格计算还需经度和历元处理。", "天体的周日轨迹由赤纬和地理纬度共同决定。北半球拱极星在下中天也不落入地平线，条件可写为 δ > 90° − φ，其中 φ 为北纬且忽略折射。", "四季星空变化来自地球公转改变夜晚所朝方向。行星还会相对恒星移动，因此不能只凭固定恒星时表长期预测其位置。"],
        advanced: ["忽略折射时，高度 h 满足 sin h = sinφ sinδ + cosφ cosδ cosH。令 h = 0 可得理想升落时角，大气折射和地形会改变实际时刻。", "这里把地球视为匀速自转球体并忽略极移，适合入门预测。精密星历使用地球自转角、时间尺度和站点坐标，日月引力造成的岁差章动也会影响坐标变换。"]
      },
      sectionsEn: {
        intuitive: ["Star trails circle the north celestial pole mainly because Earth rotates, not because stars race around us in hours. Facing south in the northern hemisphere, objects generally rise, transit, and set.", "A star reaches the same direction about four minutes earlier each solar day because Earth also advances in its orbit while rotating. A sidereal day is about 23h56m, compared with a mean solar day of 24h."],
        standard: ["Local sidereal time is approximately the right ascension transiting the local meridian. Hour angle H = LST − α is negative before transit and positive afterward; precise work also needs longitude and consistent reference frames.", "Diurnal paths depend on declination and latitude. Ignoring refraction, a northern-hemisphere star is circumpolar when δ > 90° − φ for northern latitude φ.", "Seasonal constellations change because revolution turns the night side toward different stellar directions. Planets move relative to stars, so a fixed sidereal-time table cannot predict them indefinitely."],
        advanced: ["Neglecting refraction, sin h = sinφ sinδ + cosφ cosδ cosH. Setting h = 0 gives ideal rise and set hour angles; refraction and terrain shift actual times.", "This introductory model assumes uniform rotation and neglects polar motion. Precise ephemerides use Earth rotation angle, time scales, and site coordinates, while precession and nutation also affect coordinate transforms."]
      },
      example: { question: "目标赤经 20h，地方恒星时 18h，它大约何时过中天？", solution: "H = 18h − 20h = −2h，目标约在两个恒星时后过中天。换算成普通时钟还需日期、经度和恒星时变化率，不能机械当作整整两个平太阳时。" },
      exampleEn: { question: "A target has α = 20h and local sidereal time is 18h. Roughly when will it transit?", solution: "H = 18h − 20h = −2h, so transit is about two sidereal hours away. Conversion to civil time also needs date, longitude, and the sidereal rate; it is not exactly two mean solar hours." },
      task: "连续三晚在同一地点、同一平太阳时刻拍一颗亮星，估计位置变化；再用 LST−α 判断目标当前位于子午线哪一侧。",
      taskEn: "Photograph the same bright star from one site at the same civil time on three nights and estimate its displacement. Then use LST−α to determine which side of the meridian it occupies.",
      termIds: ["sidereal-time", "right-ascension", "declination", "altitude", "horizon", "precession"], labIds: ["telescope"],
      quiz: [
        { question: "恒星日比平太阳日短约多少？", options: ["4 秒", "4 分钟", "24 分钟", "1 小时"], answer: 1, explanation: "地球公转使太阳相对恒星的视位置每日东移，因此太阳日长约多四分钟。" },
        { question: "时角 H<0 通常表示什么？", options: ["天体尚未过中天", "天体位于南天", "赤纬为负", "坐标错误"], answer: 0, explanation: "按 H=LST−α 的常用约定，负时角表示目标正接近子午线，尚未过中天。" }
      ],
      quizEn: [
        { question: "A sidereal day is shorter than a mean solar day by about what amount?", options: ["4 seconds", "4 minutes", "24 minutes", "1 hour"], answer: 1, explanation: "Earth's orbital motion shifts the Sun eastward against the stars, making the solar day roughly four minutes longer." },
        { question: "What normally follows from H<0?", options: ["The object has not yet transited", "The object is in the southern sky", "Declination is negative", "The coordinates are invalid"], answer: 0, explanation: "With H=LST−α, a negative hour angle means the object is approaching but has not yet crossed the meridian." }
      ],
      sources: ["USNO: Sidereal Time", "OpenStax Astronomy", "IAU SOFA documentation"]
    },
    {
      id: "L04", level: "beginner", order: 4,
      title: "月相、日月食与潮汐的几何", titleEn: "Geometry of Lunar Phases, Eclipses, and Tides",
      duration: "25 分钟", durationEn: "25 min",
      summary: "以太阳—地球—月球的相对位置解释月相和食，并澄清地球阴影不造成普通月相。",
      summaryEn: "Explain phases and eclipses through Sun–Earth–Moon geometry and clarify that Earth's shadow does not cause ordinary lunar phases.",
      objectives: ["根据几何判断月相", "解释食为何不每月发生", "说明潮汐隆起与引潮力的关系"], objectivesEn: ["Infer lunar phases from geometry", "Explain why eclipses do not occur monthly", "Relate tidal bulges to tidal forcing"],
      prerequisites: ["L01"],
      sections: {
        intuitive: ["月亮不自己发出可见光，我们看见它被太阳照亮的一半中朝向地球的部分。新月与满月之间的变化，是视角变化，不是地球影子每天扫过月面。", "发生月食时地球影子确实落在月球上，但月球轨道相对地球绕日轨道倾斜约 5°，所以大多数朔望月并不会三者精确成线。"],
        standard: ["朔时月球位于太阳方向附近，望时地球位于日月之间；上弦和满月可见比例不同，也可由升落时刻辅助判断。月相周期约 29.53 天，是相对于太阳的朔望月。", "日食要求新月且月球接近轨道交点，月食要求满月且接近交点。食季由太阳与交点方向的几何决定，并非每年固定在同一个日历日。", "引潮力来自月球引力在地球不同位置的差异，近似随距离三次方衰减。地球两侧都可形成潮汐隆起；真实潮时和潮高还受海陆形状、海底地形和流体响应影响。"],
        advanced: ["简化二体模型中，月球轨道为圆锥曲线；实际月地系统受太阳摄动，交点和近地点进动，形成交点月、近点月等不同周期。因此食预测不能只用一个 29.53 天周期。", "平衡潮模型假设全球覆盖静态流体且瞬时响应，只能解释基本几何。真实海洋潮汐需要流体动力学、海岸边界和摩擦，不能直接由两个隆起推出每个港口的高潮时刻。"]
      },
      sectionsEn: {
        intuitive: ["The Moon does not emit visible light of its own. We see the portion of its sunlit hemisphere facing Earth; changing phases are changing viewing geometry, not Earth's shadow crossing it daily.", "A lunar eclipse does involve Earth's shadow, but the Moon's orbit is inclined about 5° to Earth's orbit around the Sun. Most months therefore lack the precise alignment required."],
        standard: ["At new moon the Moon is near the Sun's direction; at full moon Earth lies roughly between them. The phase cycle, or synodic month, averages 29.53 days and is measured relative to the Sun.", "A solar eclipse requires new moon near an orbital node, while a lunar eclipse requires full moon near a node. Eclipse seasons follow the alignment of the Sun with the nodal line, not a fixed calendar date.", "Tidal force arises from the difference in lunar gravity across Earth and falls approximately as distance cubed. Bulges can occur on both sides, while actual times and heights also depend on coastlines, bathymetry, and fluid response."],
        advanced: ["A simplified two-body lunar orbit is a conic section. Solar perturbations actually drive nodal and apsidal precession, producing distinct draconic and anomalistic months; eclipse prediction cannot use only 29.53 days.", "Equilibrium tide theory assumes an instantaneous static fluid response over a global ocean and captures only basic geometry. Real tides require hydrodynamics, coastal boundaries, and friction, so port high tides do not follow directly from two bulges."]
      },
      example: { question: "若月球每天都恰好在朔时经过太阳方向，为什么仍未必每月日食？", solution: "朔只限定黄经方向相近，不保证黄纬也重合。月球若离轨道交点较远，其本影会从地球北侧或南侧掠过，因此无日食。" },
      exampleEn: { question: "If the Moon reaches new phase every month, why is there not necessarily a monthly solar eclipse?", solution: "New moon constrains alignment in ecliptic longitude but not latitude. If the Moon is far from a node, its shadow can pass north or south of Earth, producing no eclipse." },
      task: "连续一周在安全时段拍摄月亮并记下时刻、方向和亮面朝向；画出太阳—地球—月球示意图，不使用地球阴影解释普通月相。",
      taskEn: "Photograph the Moon at safe times for a week, recording time, direction, and illuminated side. Draw Sun–Earth–Moon diagrams without invoking Earth's shadow for ordinary phases.",
      termIds: ["lunar-phases", "eclipse", "tidal-force", "solar-system", "ecliptic"], labIds: ["kepler"],
      quiz: [
        { question: "普通月相的主要原因是什么？", options: ["地球阴影", "月球自转停止", "日地月几何改变可见照亮比例", "月面云量变化"], answer: 2, explanation: "月球总有一半被太阳照亮，地球上看到的照亮部分随相对位置变化。" },
        { question: "月食通常发生在哪种月相附近？", options: ["新月", "上弦", "满月", "下弦"], answer: 2, explanation: "月食要求月球进入地球阴影，几何上发生在满月且接近轨道交点时。" }
      ],
      quizEn: [
        { question: "What causes ordinary lunar phases?", options: ["Earth's shadow", "The Moon stops rotating", "Changing geometry changes the visible illuminated fraction", "Clouds on the Moon"], answer: 2, explanation: "One lunar hemisphere is always sunlit; our viewing angle determines how much of that half is visible." },
        { question: "Near which phase can a lunar eclipse occur?", options: ["New moon", "First quarter", "Full moon", "Last quarter"], answer: 2, explanation: "The Moon must enter Earth's shadow, which requires full-moon geometry and proximity to an orbital node." }
      ],
      sources: ["NASA: Moon Phases and Eclipses", "NOAA: Tides and Water Levels", "OpenStax Astronomy"]
    },
    {
      id: "L05", level: "beginner", order: 5,
      title: "太阳系的尺度与运动", titleEn: "Scale and Motion in the Solar System",
      duration: "22 分钟", durationEn: "22 min",
      summary: "按组成、轨道和尺度整理太阳系成员，并用开普勒第三定律比较轨道周期。",
      summaryEn: "Organize Solar System members by composition, orbit, and scale, then compare orbital periods with Kepler's third law.",
      objectives: ["区分行星、小行星和彗星", "建立天文单位尺度感", "估算日心轨道周期"], objectivesEn: ["Distinguish planets, asteroids, and comets", "Develop a sense of astronomical-unit scale", "Estimate heliocentric orbital periods"],
      prerequisites: ["L01"],
      sections: {
        intuitive: ["太阳系不是行星等距排列的静态模型。岩石质行星靠近太阳，巨行星位于外侧，小行星、彗星和冰质小天体则分布在多个重叠区域。", "若把日地距离缩成一米，光走这段约需八分钟；海王星在约三十米外。这个比例提醒我们，常见海报通常同时压缩了大小和距离。"],
        standard: ["天文单位是约定长度，1 au = 149597870700 m，近似日地平均距离。行星轨道为椭圆，偏心率和轨道倾角使真实位置比同心圆模型复杂。", "绕同一中心天体、忽略摄动时，开普勒第三定律为 P² = 4π²a³/(GM)。以太阳质量、年和 au 为单位，可近似写成 P(yr)² = a(au)³。", "行星分类依据物理性质和轨道区域，不应把颜色或肉眼亮度当成分类标准。彗星靠近太阳时挥发形成彗发和尾巴，离子尾大致背向太阳，而非简单拖在运动后方。"],
        advanced: ["第三定律的简化形式假设中心质量远大于行星且没有其他引力。高精度星历需数值积分太阳、行星和卫星的相互摄动，并把两体轨道要素理解为特定时刻的吻切轨道。", "内太阳系宜居与否不能仅由日心距离决定；反照率、温室效应、地质活动和磁场都会影响环境。太阳系尺度图也必须分别标注直径比例和距离比例，避免误读。"]
      },
      sectionsEn: {
        intuitive: ["The Solar System is not a static model with evenly spaced planets. Rocky planets lie closer to the Sun, giant planets farther out, while asteroids, comets, and icy bodies occupy overlapping populations.", "If one astronomical unit were scaled to one meter, light would take about eight minutes to cross it and Neptune would be roughly thirty meters away. Posters usually compress size and distance independently."],
        standard: ["The astronomical unit is exactly 149597870700 m and approximates the mean Earth–Sun distance. Planetary orbits are ellipses whose eccentricities and inclinations make real geometry more complex than concentric circles.", "For motion around a dominant central mass without perturbations, P² = 4π²a³/(GM). Using solar masses, years, and astronomical units gives the useful approximation P(yr)² = a(au)³.", "Composition and orbital region, not apparent color or brightness, guide classification. Near the Sun, cometary sublimation produces a coma and tails; the ion tail points roughly antisolar rather than simply behind the direction of motion."],
        advanced: ["The simple third law assumes a dominant central mass and no additional gravity. Precision ephemerides numerically integrate mutual perturbations and treat two-body elements as osculating values at a stated epoch.", "Habitability does not follow from distance alone; albedo, greenhouse warming, geology, and magnetic environments matter. Scale diagrams must state separately how they treat diameters and distances."]
      },
      example: { question: "某小行星轨道半长轴为 4 au，按简化模型估计周期。", solution: "P² = a³ = 4³ = 64，因此 P = 8 yr。这里采用年、au、太阳质量的单位组合，并忽略行星摄动和小行星自身质量。" },
      exampleEn: { question: "Estimate the period of an asteroid with semimajor axis 4 au in the simplified model.", solution: "P² = a³ = 4³ = 64, so P = 8 yr. This uses years, astronomical units, and solar-mass scaling while neglecting perturbations and the asteroid's mass." },
      task: "选三颗行星制作双尺度卡片，分别列出直径、半长轴和周期；用 P²∝a³ 检查数据是否大致自洽，并注明椭圆轨道造成的差异。",
      taskEn: "Make two-scale cards for three planets listing diameter, semimajor axis, and period. Check them against P²∝a³ and note departures or ambiguities caused by elliptical orbits.",
      termIds: ["solar-system", "astronomical-unit", "terrestrial-planet", "giant-planet", "keplers-laws", "comet"], labIds: ["kepler", "distance"],
      quiz: [
        { question: "半长轴 9 au 的日心轨道按简化定律周期是多少？", options: ["3 年", "9 年", "27 年", "81 年"], answer: 2, explanation: "P=a^(3/2)=9^(3/2)=27 年。" },
        { question: "彗星离子尾的主要方向是什么？", options: ["总指向太阳", "大致背向太阳", "总沿轨道向后", "指向地球"], answer: 1, explanation: "太阳风与磁场使离子尾大致沿反太阳方向，不能等同于运动反方向。" }
      ],
      quizEn: [
        { question: "What is the simplified period of a heliocentric orbit with a = 9 au?", options: ["3 years", "9 years", "27 years", "81 years"], answer: 2, explanation: "P=a^(3/2)=9^(3/2)=27 years." },
        { question: "What is the main direction of a comet's ion tail?", options: ["Always toward the Sun", "Roughly away from the Sun", "Always backward along the orbit", "Toward Earth"], answer: 1, explanation: "The solar wind and magnetic field drive the ion tail approximately antisolar, not necessarily opposite the velocity." }
      ],
      sources: ["IAU 2012 Resolution B2", "NASA Solar System Exploration", "OpenStax Astronomy"]
    },
    {
      id: "L06", level: "beginner", order: 6,
      title: "星等、光通量与距离", titleEn: "Magnitude, Flux, and Distance",
      duration: "24 分钟", durationEn: "24 min",
      summary: "掌握对数星等标、反平方律和绝对星等，避免把亮度直接等同于光度。",
      summaryEn: "Master logarithmic magnitudes and the inverse-square law without confusing apparent brightness with luminosity.",
      objectives: ["计算星等差与流量比", "区分视星等和绝对星等", "应用忽略消光的距离模数"], objectivesEn: ["Convert magnitude differences to flux ratios", "Distinguish apparent and absolute magnitude", "Apply the distance modulus without extinction"],
      prerequisites: ["L01"],
      sections: {
        intuitive: ["星等数字越小越亮，源于古代把亮星列为一等、暗星列为六等的习惯。现代定义把它变成对数刻度，差五等恰对应一百倍接收流量。", "同一盏路灯在近处刺眼、远处昏暗，并不意味着灯泡功率改变。恒星也如此：视亮度取决于固有光度、距离和途中吸收。"],
        standard: ["波段内接收流量 F 与视星等 m 满足 m₁−m₂ = −2.5 log₁₀(F₁/F₂)。星等必须说明波段和零点，肉眼估计与仪器宽带测量不可随意混用。", "绝对星等 M 是把天体放到 10 pc 处、采用同一波段并按规定处理消光后的视星等。忽略消光时 m−M = 5 log₁₀(d/10 pc)。", "对球对称辐射且各向同性、无吸收的情况，F = L/(4πd²)。反平方律来自同样功率分布在面积随 d² 增大的球面上，不是光子在真空中自动消失。"],
        advanced: ["星等是带通测量的对数量，不同滤光片系统需通过标准星和颜色项转换。把热光度对应的全波段绝对星等与 V 波段绝对星等直接比较，会遗漏热改正。", "距离模数在存在星际消光时应写为 m−M = 5log₁₀(d/10pc)+A，其中 A 与波段有关。此课例题假设 A=0；实际测距还要传播视差、消光和定标误差。"]
      },
      sectionsEn: {
        intuitive: ["Smaller magnitudes mean brighter objects, a legacy of ancient brightness classes. The modern logarithmic scale makes a five-magnitude difference exactly a factor of one hundred in received flux.", "A streetlight looks harsh nearby and faint far away without changing its power. Likewise, stellar apparent brightness depends on intrinsic luminosity, distance, and intervening absorption."],
        standard: ["Within a stated band, m₁−m₂ = −2.5 log₁₀(F₁/F₂). Magnitudes require a band and zero point; visual estimates and instrumental broadband values cannot be mixed indiscriminately.", "Absolute magnitude M is the apparent magnitude an object would have at 10 pc in the same band with extinction handled by convention. Without extinction, m−M = 5 log₁₀(d/10 pc).", "For isotropic radiation without absorption, F = L/(4πd²). This inverse-square law follows from spreading fixed power over a sphere, not from photons disappearing in vacuum."],
        advanced: ["Magnitude is a logarithmic bandpass measurement. Different filter systems require standard stars and possibly color terms. Comparing bolometric and V-band absolute magnitudes without a bolometric correction is invalid.", "With extinction, m−M = 5log₁₀(d/10pc)+A, where A depends on band. Examples here set A=0; real distance work propagates parallax, extinction, and calibration uncertainties."]
      },
      example: { question: "甲星比乙星亮 2.5 等，两者流量比是多少？若甲 m=6、M=6，忽略消光求距离。", solution: "F甲/F乙 = 10^(0.4×2.5)=10。甲的距离模数 m−M=0，因此 d=10 pc。‘亮 2.5 等’指甲星等数值小 2.5。" },
      exampleEn: { question: "Star A is 2.5 magnitudes brighter than B. Find their flux ratio. If A has m=6 and M=6, find its distance without extinction.", solution: "F_A/F_B = 10^(0.4×2.5)=10. A has distance modulus m−M=0, so d=10 pc. Brighter by 2.5 magnitudes means A has the numerically smaller magnitude." },
      task: "选三颗恒星记录视星等和距离，计算流量比及忽略消光的绝对星等；把结果与太阳比较，并写清所用波段。",
      taskEn: "Record apparent magnitudes and distances for three stars, calculate flux ratios and extinction-free absolute magnitudes, compare them with the Sun, and state the photometric band.",
      termIds: ["apparent-magnitude", "absolute-magnitude", "luminosity", "parsec", "atmospheric-extinction"], labIds: ["magnitude", "distance"],
      quiz: [
        { question: "两颗星相差 5 等，亮者的接收流量是暗者多少倍？", options: ["5 倍", "10 倍", "25 倍", "100 倍"], answer: 3, explanation: "星等标定义使 5 等差对应 100 倍流量。" },
        { question: "一颗星看起来很亮，最能直接推出什么？", options: ["光度一定大", "距离一定近", "到达观测者的流量较大", "质量一定大"], answer: 2, explanation: "视亮度直接反映接收流量，固有光度还需距离与消光信息。" }
      ],
      quizEn: [
        { question: "Two stars differ by 5 magnitudes. What is the bright-to-faint flux ratio?", options: ["5", "10", "25", "100"], answer: 3, explanation: "The magnitude scale defines a five-magnitude interval as a flux ratio of 100." },
        { question: "What follows most directly when a star looks bright?", options: ["Its luminosity is certainly high", "It is certainly nearby", "Its flux at the observer is high", "Its mass is certainly high"], answer: 2, explanation: "Apparent brightness directly measures received flux; intrinsic luminosity also requires distance and extinction." }
      ],
      sources: ["IAU 2015 Resolution B2 on absolute bolometric magnitude", "OpenStax Astronomy", "Gaia DR3 documentation"]
    },
    {
      id: "L07", level: "beginner", order: 7,
      title: "光是来自宇宙的证据", titleEn: "Light as Evidence from the Universe",
      duration: "24 分钟", durationEn: "24 min",
      summary: "认识电磁波、连续谱与谱线，理解光如何携带温度、成分和径向速度信息。",
      summaryEn: "Explore electromagnetic radiation, continua, and spectral lines as carriers of temperature, composition, and radial velocity.",
      objectives: ["比较波长、频率和光子能量", "分辨连续谱、发射线与吸收线", "解释多普勒位移的方向"], objectivesEn: ["Relate wavelength, frequency, and photon energy", "Distinguish continua, emission lines, and absorption lines", "Interpret the direction of a Doppler shift"],
      prerequisites: ["L06"],
      sections: {
        intuitive: ["棱镜把阳光展开成颜色，望远镜后的光谱仪则把星光展开成一张‘条码’。暗线和亮线的位置像元素指纹，能告诉我们会见的是哪种原子或离子。", "热而致密的天体通常产生连续背景，较冷气体在背景前会吸收特定波长；被激发的稀薄气体则能自己发出特定波长。"],
        standard: ["真空中 c = λν，单个光子能量 E = hν = hc/λ。可见光只是电磁波谱的一小段，射电、红外、紫外、X 射线和伽马射线各揭示不同物理过程。", "谱线对应量子化能级跃迁，但观测到的线形还受温度、密度、碰撞、自转和仪器分辨率影响。存在某元素不等于其任何谱线都一定出现，激发和电离条件同样重要。", "非相对论径向速度下 Δλ/λ₀≈vᵣ/c，远离为正、谱线红移，接近为负、谱线蓝移。天文学红移也可由宇宙膨胀或引力产生，不能一律解释成普通运动速度。"],
        advanced: ["基尔霍夫谱线定律是局部热平衡等条件下的实用概括；真实恒星大气需要辐射转移。谱线深度依赖源函数、吸收系数和几何，不能只按元素含量线性推断。", "多普勒公式只测视线方向速度，横向速度需自行等其他观测量。高速或高精度情形应使用相对论公式，且双星光谱还包含轨道运动与系统质心速度。"]
      },
      sectionsEn: {
        intuitive: ["A prism spreads sunlight into colors; a spectrograph turns starlight into a barcode. Dark and bright lines act like elemental fingerprints, revealing atoms and ions.", "Hot, dense sources generally produce a continuous background. Cooler foreground gas absorbs selected wavelengths, while excited tenuous gas can emit at those characteristic wavelengths."],
        standard: ["In vacuum, c = λν and photon energy E = hν = hc/λ. Visible light is only a small part of the spectrum; radio, infrared, ultraviolet, X-ray, and gamma-ray observations reveal different processes.", "Lines correspond to quantized transitions, but their profiles also depend on temperature, density, collisions, rotation, and instrumental resolution. The presence of an element does not guarantee every line; excitation and ionization matter.", "At nonrelativistic radial speed, Δλ/λ₀≈vᵣ/c. Recession gives redshift and approach gives blueshift. Cosmological expansion and gravity can also redshift light, so not every redshift is an ordinary velocity."],
        advanced: ["Kirchhoff's spectral laws are a useful summary under conditions such as local thermodynamic equilibrium; real stellar atmospheres require radiative transfer. Line depth depends on source function, opacity, and geometry, not linearly on abundance alone.", "Doppler shift measures only line-of-sight velocity; transverse motion requires measurements such as proper motion. Relativistic formulas are needed at high speed or precision, and binary spectra combine orbital and systemic velocities."]
      },
      example: { question: "实验室某线为 500.0 nm，恒星光谱中为 500.5 nm。按低速公式求径向速度。", solution: "Δλ=0.5 nm，vᵣ≈cΔλ/λ₀ = 3.0×10⁸×0.5/500.0 = 3.0×10⁵ m/s，即约 300 km/s 远离。结果已假定该位移完全来自多普勒效应。" },
      exampleEn: { question: "A laboratory line at 500.0 nm appears at 500.5 nm in a star. Find radial velocity with the low-speed formula.", solution: "Δλ=0.5 nm, so vᵣ≈cΔλ/λ₀ = 3.0×10⁸×0.5/500.0 = 3.0×10⁵ m/s, about 300 km/s receding. This assumes the entire shift is Doppler motion." },
      task: "在安全的公开恒星光谱中选一条强吸收线，记录静止波长与观测波长，计算径向速度；另列出仪器展宽和宇宙学红移不可混淆的情形。",
      taskEn: "Choose a strong absorption line in a public stellar spectrum, record rest and observed wavelengths, and calculate radial velocity. Also identify cases where instrumental broadening or cosmological redshift must not be confused with it.",
      termIds: ["doppler-effect", "spectral-type", "blackbody", "photon", "quantum-energy-level"], labIds: ["spectrum"],
      quiz: [
        { question: "同一谱线观测波长变长，在低速多普勒解释下表示什么？", options: ["天体接近", "天体远离", "温度必为零", "质量必然增加"], answer: 1, explanation: "正 Δλ 对应红移，按低速多普勒近似为正径向速度，即远离。" },
        { question: "波长减半时，单个光子能量如何变化？", options: ["减半", "不变", "加倍", "变四倍"], answer: 2, explanation: "E=hc/λ，在真空中波长减半使能量加倍。" }
      ],
      quizEn: [
        { question: "A spectral line shifts to longer wavelength. What does a low-speed Doppler interpretation imply?", options: ["Approach", "Recession", "Zero temperature", "Increasing mass"], answer: 1, explanation: "Positive Δλ is redshift and corresponds to positive radial velocity, or recession, in this approximation." },
        { question: "How does photon energy change when wavelength is halved?", options: ["Halves", "Stays constant", "Doubles", "Quadruples"], answer: 2, explanation: "Since E=hc/λ in vacuum, halving wavelength doubles energy." }
      ],
      sources: ["OpenStax Astronomy", "NIST Atomic Spectra Database", "NASA: Electromagnetic Spectrum"]
    },
    {
      id: "L08", level: "beginner", order: 8,
      title: "赫罗图：恒星的全景地图", titleEn: "The Hertzsprung–Russell Diagram: A Map of Stars",
      duration: "25 分钟", durationEn: "25 min",
      summary: "以温度、光度和半径组织恒星样本，认识主序、巨星与白矮星而不把位置当作年龄表。",
      summaryEn: "Organize stellar samples by temperature, luminosity, and radius, recognizing the main sequence, giants, and white dwarfs without treating position as an age dial.",
      objectives: ["读懂赫罗图坐标方向", "由位置比较恒星半径", "区分演化轨迹与单星快照"], objectivesEn: ["Read HR-diagram axes correctly", "Compare radii from diagram positions", "Distinguish evolutionary tracks from a snapshot"],
      prerequisites: ["L07"],
      sections: {
        intuitive: ["赫罗图像一张恒星体检图：横轴常用温度或颜色，纵轴用光度或绝对星等。温度轴通常左热右冷，绝对星等轴则上方更亮，阅读前必须看方向。", "主序带不是恒星排队的空间道路，而是核心氢燃烧恒星在温度—光度图上的集中区域。红巨星位于右上，白矮星位于左下。"],
        standard: ["对于球形黑体近似，L = 4πR²σT⁴。相同温度下光度越大意味着半径越大，因此巨星在上方；相同光度下温度越高则半径越小。", "恒星样本在赫罗图上的分布受质量、年龄、金属丰度和选择效应影响。疏散星团的主序折向点可估计年龄，但需 stellar evolution 模型、距离和消光。", "一颗恒星在演化中改变位置，但多数阶段很慢；图上邻近不代表距离相近或同时形成。双星、星周尘埃和活动也会令测光位置偏离简单轨迹。"],
        advanced: ["观测赫罗图常用颜色—星等图，理论赫罗图常用有效温度—光度图，两者转换依赖大气模型和热改正。把光谱型当严格温度或把颜色直接当温度都会引入近似。", "主序寿命的定性趋势是高质量恒星光度增长更快、燃料消耗更迅速，因此寿命更短。精确寿命依赖质量损失、对流、转动和成分，不能只用燃料总量除以当前光度概括所有阶段。"]
      },
      sectionsEn: {
        intuitive: ["The HR diagram is a stellar health chart: temperature or color runs horizontally and luminosity or absolute magnitude vertically. Temperature usually increases leftward and absolute magnitude is brighter upward, so always inspect the axes.", "The main sequence is not a road through space; it is where core-hydrogen-burning stars concentrate. Red giants lie upper right and white dwarfs lower left."],
        standard: ["For a spherical blackbody approximation, L = 4πR²σT⁴. At fixed temperature, greater luminosity means larger radius; at fixed luminosity, higher temperature means smaller radius.", "A sample's distribution depends on mass, age, metallicity, and selection effects. A cluster's main-sequence turnoff constrains age, but requires evolutionary models, distance, and extinction.", "Stars move on the diagram as they evolve, usually slowly. Nearby plotted points need not be nearby in space or coeval. Binarity, circumstellar dust, and activity can displace measured positions."],
        advanced: ["Observers often use color–magnitude diagrams, while theorists use effective temperature–luminosity diagrams. Their conversion requires atmospheric models and bolometric corrections; neither spectral type nor color is a perfectly direct temperature measurement.", "More massive main-sequence stars generally have much higher luminosity and exhaust fuel sooner. Exact lifetimes depend on mass loss, convection, rotation, and composition, so fuel divided by current luminosity is not universal."]
      },
      example: { question: "甲、乙温度相同，甲光度为乙的 100 倍。按球形黑体近似，半径比是多少？", solution: "L∝R²T⁴，温度相同则 R甲/R乙 = √(L甲/L乙) = √100 = 10。该结论不含距离，因为比较的是固有光度。" },
      exampleEn: { question: "Stars A and B have equal temperature, but A is 100 times more luminous. Find their radius ratio in the spherical blackbody approximation.", solution: "L∝R²T⁴, so at equal temperature R_A/R_B = √(L_A/L_B) = √100 = 10. Distance is irrelevant because intrinsic luminosities are compared." },
      task: "在交互赫罗图上各选一颗主序星、红巨星和白矮星，记录温度、光度并估算相对半径；注明观测图与理论图的坐标差异。",
      taskEn: "Select a main-sequence star, red giant, and white dwarf in the interactive HR diagram. Record temperature and luminosity, estimate relative radii, and note differences between observed and theoretical coordinates.",
      termIds: ["hr-diagram", "main-sequence", "red-giant", "white-dwarf", "luminosity", "blackbody", "stellar-evolution"], labIds: ["hr", "evolution"],
      quiz: [
        { question: "在常见温度—光度赫罗图中，红巨星位于哪里？", options: ["左上", "右上", "左下", "右下"], answer: 1, explanation: "红巨星温度较低、光度较高，故位于右上。" },
        { question: "同温恒星光度增大四倍，按黑体近似半径如何变？", options: ["不变", "两倍", "四倍", "十六倍"], answer: 1, explanation: "L∝R²，半径增大为 √4=2 倍。" }
      ],
      quizEn: [
        { question: "Where do red giants lie on a conventional temperature–luminosity HR diagram?", options: ["Upper left", "Upper right", "Lower left", "Lower right"], answer: 1, explanation: "Red giants combine relatively low temperature with high luminosity, placing them upper right." },
        { question: "At fixed temperature, how does radius change if luminosity quadruples in the blackbody approximation?", options: ["Unchanged", "Doubles", "Quadruples", "Increases sixteenfold"], answer: 1, explanation: "Because L∝R², the radius changes by √4=2." }
      ],
      sources: ["OpenStax Astronomy", "ESA Gaia: Hertzsprung–Russell diagrams", "MESA instrument papers"]
    },
    {
      id: "L09", level: "observation", order: 1,
      title: "肉眼观星、暗夜与观测日志", titleEn: "Unaided-Eye Observing, Dark Skies, and Logs",
      duration: "20 分钟", durationEn: "20 min",
      summary: "从选址、暗适应和极限星等开始，建立可比较、可复盘的目视观测记录。",
      summaryEn: "Begin with site selection, dark adaptation, and limiting magnitude to build comparable, reviewable visual records.",
      objectives: ["规划安全的肉眼观测", "保护暗适应并评估天空质量", "记录时间、位置和不确定因素"], objectivesEn: ["Plan safe unaided-eye sessions", "Protect dark adaptation and assess sky quality", "Record time, site, and uncertainties"],
      prerequisites: ["L01", "L03"],
      sections: {
        intuitive: ["肉眼观星的第一件器材不是望远镜，而是时间。远离直射灯、让眼睛适应约二三十分钟，再使用低亮红光，通常比匆忙架起设备更有效。", "侧视法利用视网膜周边对弱光较敏感的特性寻找暗星，但余光分辨率较低。眨眼、疲劳和期待都会影响判断，所以暗弱目标应反复确认。"],
        standard: ["日志至少包含日期、统一时间、经纬度或地点、天气、月相、器材、目标坐标和所见描述。天空极限星等可用标准星区估计，但要注明方法和个体差异。", "光害提高天空背景，点源是否可见取决于目标与背景的对比以及眼瞳、透明度和视宁。满月也会照亮背景，因此无云并不等于适合深空观测。", "认星时先锁定亮星和角距，再逐级寻找暗星。不要追逐移动光点时擅自判断为不明飞行物；飞机、卫星、流星和航天器都有可检验的时间与轨迹特征。"],
        advanced: ["极限星等不是观测地的固定常数，可用相同视场中的标准星序列重复估计，并记录天顶距。大气消光使地平线附近目标更暗，比较不同夜晚时应尽量控制高度。", "单次‘看见’属于带有阈值和人为偏差的测量。让多位观测者独立记录、交换预期目标信息之前先写结果，有助于评估重复性；这不能替代仪器测光，却能提高日志质量。"]
      },
      sectionsEn: {
        intuitive: ["The first observing instrument is time, not a telescope. Avoid direct lights, allow roughly twenty to thirty minutes of dark adaptation, and use dim red light before rushing to equipment.", "Averted vision uses the eye's greater peripheral low-light sensitivity, though peripheral resolution is poorer. Fatigue and expectation matter, so repeatedly confirm faint detections."],
        standard: ["A log should include date, standardized time, site, weather, lunar phase, equipment, target coordinates, and description. Estimate limiting magnitude with standard fields and record the method and observer.", "Light pollution raises sky background; detection depends on target-to-background contrast, pupil, transparency, and seeing. Moonlight also brightens the sky, so cloudless does not automatically mean good deep-sky conditions.", "Identify bright anchors and angular separations before stepping to fainter stars. Check moving lights against aircraft, satellites, meteors, and spacecraft using time and path rather than jumping to exotic explanations."],
        advanced: ["Limiting magnitude is not a fixed site constant. Repeat estimates with a standard sequence and record zenith distance. Atmospheric extinction dims low-altitude targets, so cross-night comparisons should control altitude.", "A single visual detection is a threshold measurement with observer bias. Independent records from several observers, written before sharing expectations, improve repeatability without replacing instrumental photometry."]
      },
      example: { question: "甲夜极限星等 5.5，乙夜 4.5。若其他条件相同，甲夜可测最暗流量约为乙夜多少？", solution: "暗者星等更大，甲夜深 1 等，能看到的最低流量比为 F甲/F乙 = 10^(−0.4×1)≈0.398，即约四成。它不等同于望远镜集光力增加固定比例。" },
      exampleEn: { question: "Night A has limiting magnitude 5.5 and night B 4.5. Under otherwise equal conditions, how faint a flux can A reach relative to B?", solution: "A reaches one magnitude deeper, so F_A/F_B = 10^(−0.4)=0.398, about 40 percent. This threshold ratio is not a fixed telescope light-gain specification." },
      task: "进行两次各 30 分钟的肉眼观测，控制地点并记录月亮与灯光变化。用同一星区估计极限星等，画出星图并给每个暗弱辨认标记可信程度。",
      taskEn: "Conduct two 30-minute unaided-eye sessions from one site, recording Moon and lighting changes. Estimate limiting magnitude in the same field, sketch it, and assign confidence to each faint identification.",
      termIds: ["limiting-magnitude", "apparent-magnitude", "light-pollution", "altitude", "atmospheric-extinction", "seeing"], labIds: ["magnitude"],
      quiz: [
        { question: "为什么观测暗星常使用低亮红光？", options: ["红光使星更亮", "有助于在照明读图时保留暗适应", "能消除所有光害", "能提高眼睛分辨率"], answer: 1, explanation: "低亮红光相对不那么破坏视杆细胞的暗适应，但不能消除光害或增强星光。" },
        { question: "比较两夜极限星等时最不应忽略什么？", options: ["恒星名字长度", "月相、天顶距与天空透明度", "记录纸张颜色", "星座神话"], answer: 1, explanation: "这些条件显著改变天空背景和目标消光，应被控制或记录。" }
      ],
      quizEn: [
        { question: "Why use dim red light for faint-star observing?", options: ["It brightens stars", "It helps preserve dark adaptation while reading charts", "It removes all light pollution", "It improves eye resolution"], answer: 1, explanation: "Dim red light is relatively less disruptive to rod dark adaptation; it neither removes light pollution nor amplifies starlight." },
        { question: "What matters most when comparing limiting magnitudes between nights?", options: ["Length of star names", "Moon phase, zenith distance, and transparency", "Paper color", "Constellation mythology"], answer: 1, explanation: "These conditions strongly affect sky background and target extinction and should be controlled or logged." }
      ],
      sources: ["International Dark-Sky Association observing guidance", "AAVSO Visual Observing resources", "OpenStax Astronomy"]
    },
    {
      id: "L10", level: "observation", order: 2,
      title: "望远镜口径、集光力与分辨率", titleEn: "Telescope Aperture, Light Grasp, and Resolution",
      duration: "26 分钟", durationEn: "26 min",
      summary: "理解口径为何同时影响暗弱目标和细节，并区分理论衍射极限与实际视宁限制。",
      summaryEn: "Understand how aperture affects faint targets and detail, separating theoretical diffraction from practical seeing limits.",
      objectives: ["按面积比较集光力", "计算瑞利衍射极限", "识别焦比、口径和分辨率的区别"], objectivesEn: ["Compare light grasp by area", "Calculate the Rayleigh diffraction limit", "Distinguish focal ratio, aperture, and resolution"],
      prerequisites: ["L09"],
      sections: {
        intuitive: ["望远镜口径像雨水桶的开口：同样时间里，大口径收集更多光子。集光力与面积 D² 成正比，而不是与直径 D 成正比。", "高倍率不会自动带来清晰细节。若大气让星像抖动成模糊团，继续放大只是把模糊放大；口径、视宁和光学质量需要共同考虑。"],
        standard: ["忽略透过率和中心遮挡时，两镜集光力比为 (D₁/D₂)²。星等增益可写 Δm = 5log₁₀(D₁/D₂)，但肉眼极限还受放大率、出瞳和天空背景影响。", "圆形无遮挡口径的瑞利判据为 θ≈1.22λ/D，θ 用弧度；换成角秒为 θ″≈206265×1.22λ/D。它描述两个等亮点源的可分辨约定，不是能检测到的最小结构。", "焦距 f 与焦比 N=f/D 决定原生像的比例尺，口径 D 决定衍射和集光。相同口径的镜子可以有不同焦比，因此不能把‘焦距长’直接说成‘集光多’。"],
        advanced: ["瑞利判据假设单色光、圆形均匀孔径和近轴衍射。中心遮挡、像差、探测器采样与大气视宁会改变实际点扩散函数，所以广告中的理论分辨率不是任何夜晚的保证。", "摄影极限星等还涉及曝光时间、读出噪声、像素尺度、背景与滤光片，不可只用口径计算。长曝光若未跟踪，地球自转产生的拖线会抵消理论分辨率优势。"]
      },
      sectionsEn: {
        intuitive: ["Aperture resembles the opening of a rain bucket: larger apertures collect more photons in a given time. Light grasp scales with area D², not diameter D alone.", "More magnification does not guarantee detail. If atmospheric motion blurs a star image, further magnification only enlarges the blur; aperture, seeing, and optical quality must be considered together."],
        standard: ["Neglecting transmission and central obstruction, light-grasp ratio is (D₁/D₂)² and magnitude gain is Δm = 5log₁₀(D₁/D₂). Visual limits also depend on magnification, exit pupil, and sky background.", "For an unobstructed circular aperture, Rayleigh's criterion is θ≈1.22λ/D in radians, or θ″≈206265×1.22λ/D. It is a convention for two equal point sources, not the smallest detectable structure.", "Focal length f and focal ratio N=f/D set native image scale, while D controls diffraction and light collection. Equal apertures can have different focal ratios, so longer focus does not mean more light grasp."],
        advanced: ["Rayleigh's criterion assumes monochromatic light, a uniform circular aperture, and paraxial diffraction. Obstruction, aberrations, detector sampling, and seeing alter the actual point-spread function, so the theoretical number is not guaranteed nightly.", "Photographic limiting magnitude also depends on exposure, read noise, pixel scale, background, and filters. Without tracking, diurnal trailing can erase the theoretical resolution advantage."]
      },
      example: { question: "比较 200 mm 与 100 mm 口径的集光力，并在 λ=550 nm 时计算 200 mm 镜的瑞利极限。", solution: "集光力比=(200/100)²=4。θ=1.22×550×10⁻⁹/0.200=3.355×10⁻⁶ rad，乘 206265 得约 0.692″；实际地面观测常受视宁限制。" },
      exampleEn: { question: "Compare light grasp for 200 mm and 100 mm apertures, then find the 200 mm Rayleigh limit at 550 nm.", solution: "The ratio is (200/100)²=4. θ=1.22×550×10⁻⁹/0.200=3.355×10⁻⁶ rad; multiplying by 206265 gives about 0.692″. Ground-based seeing often dominates in practice." },
      task: "在望远镜实验中输入两组口径和波长，比较理论分辨率；再用双星或月面记录一次实际所见，注明视宁、倍率和是否达到衍射极限。",
      taskEn: "Enter two apertures and wavelengths in the telescope lab and compare theoretical resolution. Then record a double star or lunar observation, noting seeing, magnification, and whether the diffraction limit was approached.",
      termIds: ["telescope-aperture", "angular-resolution", "focal-length", "focal-ratio", "seeing", "limiting-magnitude"], labIds: ["telescope", "magnitude"],
      quiz: [
        { question: "口径增至两倍、其他条件不变时，理想集光力如何变？", options: ["两倍", "四倍", "八倍", "不变"], answer: 1, explanation: "面积比例于 D²，所以直径加倍对应四倍面积。" },
        { question: "200 mm 望远镜在 550 nm 的瑞利角分辨率最接近？", options: ["0.07″", "0.69″", "6.9″", "69″"], answer: 1, explanation: "代入 206265×1.22λ/D 得约 0.69″。" }
      ],
      quizEn: [
        { question: "If aperture doubles and all else is fixed, how does ideal light grasp change?", options: ["Doubles", "Quadruples", "Increases eightfold", "Unchanged"], answer: 1, explanation: "Area is proportional to D², so doubling diameter gives four times the collecting area." },
        { question: "What is the approximate Rayleigh resolution of 200 mm at 550 nm?", options: ["0.07″", "0.69″", "6.9″", "69″"], answer: 1, explanation: "Using 206265×1.22λ/D gives approximately 0.69″." }
      ],
      sources: ["OpenStax Astronomy", "Hecht, Optics", "Celestron educational guides to resolution"]
    },
    {
      id: "L11", level: "observation", order: 3,
      title: "目镜、倍率与出瞳", titleEn: "Eyepieces, Magnification, and Exit Pupil",
      duration: "22 分钟", durationEn: "22 min",
      summary: "用焦距关系选择目镜，理解视场、出瞳和有效倍率，而不是追求最高放大数字。",
      summaryEn: "Choose eyepieces through focal-length relations while considering field, exit pupil, and useful magnification rather than maximum magnification.",
      objectives: ["计算放大率和出瞳", "估计真实视场", "根据目标与天空选择倍率"], objectivesEn: ["Calculate magnification and exit pupil", "Estimate true field of view", "Choose magnification for target and sky"],
      prerequisites: ["L10"],
      sections: {
        intuitive: ["望远镜像投影仪，物镜先形成实像，目镜再把这个像放大观察。更换短焦距目镜提高倍率，却同时让光子分摊到更大像面，暗弱延展目标可能更难看。", "出瞳是望远镜出口处光束的宽度。光束太粗会超出眼睛瞳孔而浪费光，太细则常伴随高倍和暗背景，并不是越大或越小越好。"],
        standard: ["放大率 M = f物/f目；出瞳直径 d = D/M = f目/N，其中 N 为望远镜焦比。使用巴罗镜时有效焦距改变，需把倍率因子纳入。", "近似真实视场 TFOV≈AFOV/M，AFOV 是目镜表观视场。该式是入门近似，精确视场应测漂移时间或依据视场光阑计算。", "月面和双星可在视宁允许时提高倍率，暗弱星云常需较低倍率提高表面亮度对比。人眼最大瞳孔随年龄和个体变化，不能把 7 mm 当成人人适用的硬上限。"],
        advanced: ["放大不会提高望远镜的衍射角分辨率；它只改变像的角呈现。探测器或人眼采样足够后，继续增加倍率只得到空放大，且降低出瞳和延展目标表面亮度。", "简单 TFOV 公式忽略目镜畸变与场曲。恒星漂移法中，赤纬 δ 的恒星转过视场所需时间 t 对应 TFOV≈t cosδ×15.041″/s（平太阳秒近似），过中天测量可减少方向误差。"]
      },
      sectionsEn: {
        intuitive: ["The objective forms a real image and the eyepiece magnifies it. A shorter eyepiece raises magnification but spreads light over a larger image, potentially making a faint extended target harder to see.", "Exit pupil is the beam width leaving the telescope. A beam wider than the eye pupil wastes light; a very small exit pupil often means high magnification and dim extended images. Neither extreme is universally best."],
        standard: ["Magnification M = f_objective/f_eyepiece; exit pupil d = D/M = f_eyepiece/N for telescope focal ratio N. A Barlow changes effective focal length and its factor must be included.", "Approximate true field by TFOV≈AFOV/M, where AFOV is eyepiece apparent field. This is introductory; field-stop calculations or drift timing give better values.", "Higher power can suit the Moon and double stars when seeing permits, while faint nebulae often benefit from lower power and contrast. Maximum eye pupil varies among people and ages; 7 mm is not universal."],
        advanced: ["Magnification does not improve the telescope's diffraction-limited angular resolution; it changes image presentation. Once the eye or detector samples sufficiently, extra power is empty magnification and reduces exit pupil and surface brightness.", "The simple field formula ignores distortion and field curvature. In a drift measurement at declination δ, TFOV≈t cosδ×15.041″ per mean solar second, approximately; timing near the meridian reduces directional error."]
      },
      example: { question: "D=200 mm、f=1200 mm 的望远镜配 10 mm 目镜，求倍率和出瞳。", solution: "M=1200/10=120 倍；出瞳 d=200/120=1.67 mm。焦比 N=6，也可用 d=10/6=1.67 mm 交叉检查。" },
      exampleEn: { question: "A telescope has D=200 mm and f=1200 mm. With a 10 mm eyepiece, find magnification and exit pupil.", solution: "M=1200/10=120× and d=200/120=1.67 mm. Since N=6, d=10/6=1.67 mm gives a useful cross-check." },
      task: "为自己的器材列出三种目镜的倍率、出瞳和近似视场，分别选择适合月球、双星与弥漫星云的一种，并解释取舍。",
      taskEn: "Tabulate magnification, exit pupil, and approximate field for three eyepieces on your equipment. Choose one each for the Moon, double stars, and diffuse nebulae, explaining the trade-offs.",
      termIds: ["eyepiece", "focal-length", "focal-ratio", "field-of-view", "telescope-aperture"], labIds: ["telescope"],
      quiz: [
        { question: "1200 mm 焦距望远镜配 20 mm 目镜的倍率是多少？", options: ["20 倍", "40 倍", "60 倍", "600 倍"], answer: 2, explanation: "M=1200/20=60 倍。" },
        { question: "把倍率加倍一定会怎样？", options: ["衍射极限加倍清晰", "真实视场通常缩小", "口径变大", "天空变暗到零背景"], answer: 1, explanation: "在相同目镜表观视场近似下，倍率增大使真实视场缩小；它不改变口径或衍射极限。" }
      ],
      quizEn: [
        { question: "What magnification results from a 1200 mm telescope and 20 mm eyepiece?", options: ["20×", "40×", "60×", "600×"], answer: 2, explanation: "M=1200/20=60×." },
        { question: "What necessarily tends to happen when magnification doubles?", options: ["Diffraction detail doubles", "True field generally shrinks", "Aperture grows", "Sky background becomes zero"], answer: 1, explanation: "For comparable apparent eyepiece field, true field shrinks; aperture and diffraction limit do not change." }
      ],
      sources: ["OpenStax Astronomy", "Tele Vue eyepiece technical resources", "Hecht, Optics"]
    },
    {
      id: "L12", level: "observation", order: 4,
      title: "支架、跟踪与指向校准", titleEn: "Mounts, Tracking, and GoTo Alignment",
      duration: "24 分钟", durationEn: "24 min",
      summary: "比较经纬仪式与赤道仪式支架，理解极轴、跟踪速率和指向误差各自解决的问题。",
      summaryEn: "Compare alt-azimuth and equatorial mounts while separating polar alignment, tracking rate, and pointing errors.",
      objectives: ["选择合适支架工作方式", "解释赤道仪跟踪原理", "诊断指向与拖线误差"], objectivesEn: ["Choose an appropriate mount mode", "Explain equatorial tracking", "Diagnose pointing and trailing errors"],
      prerequisites: ["L03", "L10"],
      sections: {
        intuitive: ["经纬仪式支架像相机云台，上下左右很直观；赤道仪式支架把一根轴对准天极，只需绕极轴反向转动即可跟随恒星周日运动。", "望远镜能指到目标，不代表能长时间不拖线。指向校准修正‘在哪里’，跟踪修正‘如何随时间移动’，两者是不同误差链。"],
        standard: ["赤道仪极轴应近似平行地球自转轴，北半球常用北极星附近做粗对极轴，但北极星并不恰在北天极。跟踪速率需匹配恒星、月球或行星目标。", "经纬仪式可通过双轴电机跟踪天体，但长曝光视场会绕中心旋转；摄影常用消旋器或赤道仪。机械间隙、重心、三脚架振动同样影响星像。", "GoTo 校准用已知恒星建立望远镜坐标与天空坐标的变换。校准星应分布较开、中心准确，不能只靠增加彼此靠近的校准点消除系统误差。"],
        advanced: ["理想赤道仪以约 15.041″/平太阳秒的恒星速率跟踪。周期误差、极轴偏差和大气微分折射会造成残余运动，导星通过实测星像反馈修正而非提高光学口径。", "简单教程忽略轴承挠曲和光学筒弯曲，精密模型则把指向误差分解为轴不垂直、零点和结构挠曲等项。模型参数应由多点数据拟合并检查残差，避免过拟合局部天空。"]
      },
      sectionsEn: {
        intuitive: ["An alt-azimuth mount moves like a camera head. An equatorial mount aligns one axis with the celestial pole, allowing sidereal tracking through rotation about that single axis.", "Pointing at a target does not guarantee long exposures without trails. Alignment addresses where the telescope points, while tracking addresses how the target moves with time."],
        standard: ["An equatorial polar axis should be nearly parallel to Earth's rotation axis. Polaris enables rough northern alignment but is not exactly at the pole. Lunar and planetary rates can differ from sidereal tracking.", "A driven alt-azimuth mount can track an object but the field rotates during long exposures; imaging often needs a derotator or equatorial mount. Backlash, balance, and tripod vibration also matter.", "GoTo alignment fits a transformation between telescope and sky coordinates. Alignment stars should be widely separated and accurately centered; adding nearby points cannot remove every systematic error."],
        advanced: ["An ideal equatorial mount tracks at about 15.041″ per mean solar second. Periodic error, polar misalignment, and differential refraction leave residuals; autoguiding measures and corrects image motion rather than increasing aperture.", "Introductory models ignore bearing and tube flexure. Precision pointing models separate nonperpendicular axes, zero-point offsets, and flexure, fit them to distributed points, and inspect residuals to avoid local overfitting."]
      },
      example: { question: "未跟踪相机在赤道上曝光 20 s，恒星理想移动多少角秒？", solution: "周日角速度约 15.04″/s，故位移约 20×15.04=301″，即约 5′。实际像长还由赤纬 cosδ 和相机方向决定。" },
      exampleEn: { question: "An untracked camera exposes for 20 s on the celestial equator. What is the ideal stellar displacement?", solution: "At about 15.04″/s, displacement is 20×15.04=301″, or about 5′. Actual trail length also depends on cosδ and camera orientation." },
      task: "用同一目标分别测试跟踪开关，拍摄短曝光并比较星像；记录支架类型、校准方法、曝光、赤纬与残余拖线，不通过提高 ISO 掩盖问题。",
      taskEn: "Image one target with tracking on and off using short exposures. Record mount type, alignment, exposure, declination, and residual trails instead of hiding the issue by raising ISO.",
      termIds: ["equatorial-mount", "sidereal-time", "right-ascension", "star-trailing", "celestial-coordinates"], labIds: ["telescope"],
      quiz: [
        { question: "赤道仪单轴跟踪的关键是什么？", options: ["镜筒漆成黑色", "极轴近似平行地轴", "使用最高倍率", "关闭所有电机"], answer: 1, explanation: "绕与地轴平行的极轴以适当速率反转，可近似补偿周日运动。" },
        { question: "经纬仪式长曝光摄影常见什么附加问题？", options: ["视场旋转", "星光消失", "口径缩小", "光谱变成单色"], answer: 0, explanation: "双轴跟踪可保持目标居中，但视场会旋转，需消旋或改用其他支架方案。" }
      ],
      quizEn: [
        { question: "What is essential for single-axis equatorial tracking?", options: ["A black tube", "A polar axis nearly parallel to Earth's axis", "Maximum magnification", "All motors off"], answer: 1, explanation: "Rotation about a pole-aligned axis at the proper rate approximately compensates diurnal motion." },
        { question: "What additional issue commonly affects long exposures on an alt-azimuth mount?", options: ["Field rotation", "Starlight disappears", "Aperture shrinks", "Spectra become monochromatic"], answer: 0, explanation: "Two-axis tracking keeps the target centered but the field rotates unless corrected." }
      ],
      sources: ["OpenStax Astronomy", "Software Bisque pointing-model documentation", "Celestron equatorial alignment guides"]
    },
    {
      id: "L13", level: "observation", order: 5,
      title: "月球与行星的目视测量", titleEn: "Visual Measurement of the Moon and Planets",
      duration: "22 分钟", durationEn: "22 min",
      summary: "把月面地形、行星位相和角直径变成有方向、有尺度的目视记录。",
      summaryEn: "Turn lunar terrain, planetary phases, and angular diameters into oriented and scaled visual records.",
      objectives: ["绘制带方向的月面素描", "识别行星位相和冲日", "用小角关系估算角直径"], objectivesEn: ["Make oriented lunar sketches", "Recognize planetary phases and opposition", "Estimate angular diameter with the small-angle relation"],
      prerequisites: ["L10", "L11"],
      sections: {
        intuitive: ["月面最好的细节常不在满月，而在晨昏线附近。那里阳光斜照，阴影拉长，环形山和山脊更立体；满月适合看反照率差异而非低起伏。", "行星在望远镜里是小圆面而不是更大的亮星点。金星的位相、木星卫星的位置和土星环倾角都会随时间改变，值得连续记录。"],
        standard: ["内行星在地球与太阳之间轨道运行，可呈明显位相；外行星在冲日时接近整夜可见且通常较适合观测。实际亮度还受距离、反照率和位相角影响。", "小角近似 θ≈D/d，θ 用弧度，D 为天体真实直径，d 为距离。若用角秒，则 D = d×θ″/206265；不能把角度直接插入以米表示的公式。", "素描应标明北南和东西、镜面或棱镜造成的像方向、时刻、倍率、滤镜与视宁。不同滤镜可增强某些对比，但不能创造不存在的地形。"],
        advanced: ["月面特征位置会受天平动影响，原因是月球轨道椭圆、自转轴倾斜及观测者视差。比较高精度照片需采用统一月面坐标和星历，而非仅对齐图像中心。", "小角近似在行星圆面观测通常很准确，但角直径本身不等于分辨率。可见细节还受衍射、视宁、对比度和行星低表面特征影响，应以可重复特征验证。"]
      },
      sectionsEn: {
        intuitive: ["Lunar relief is often best near the terminator rather than at full moon. Oblique sunlight lengthens shadows around craters and ridges; full phase better reveals albedo patterns.", "Planets appear as small disks, not enlarged star points. Venus's phase, Jupiter's satellite configuration, and Saturn's ring tilt change with time and reward repeated records."],
        standard: ["Inferior planets show strong phase changes; superior planets near opposition are generally visible much of the night and well placed. Brightness also depends on distance, albedo, and phase angle.", "For small angles, θ≈D/d in radians. With θ in arcseconds, D=d×θ″/206265. Never insert arcseconds directly into an equation expecting radians.", "Sketches should state orientation, optical image inversion, time, magnification, filters, and seeing. Filters can enhance contrast but cannot create nonexistent terrain."],
        advanced: ["Lunar feature positions vary through libration caused by orbital eccentricity, axial tilt, and observer parallax. Precise image comparisons require selenographic coordinates and ephemerides, not merely centered disks.", "Small-angle approximation is excellent for planetary disks, but angular diameter is not resolution. Detectable detail also depends on diffraction, seeing, contrast, and low-contrast surface features; repeat features before claiming them."]
      },
      example: { question: "月球直径 3474 km、距离 384400 km，求平均角直径近似值。", solution: "θ≈D/d=3474/384400=0.009038 rad，乘 206265 得约 1864″，即约 31.1′。真实值随距离改变。" },
      exampleEn: { question: "The Moon has diameter 3474 km and distance 384400 km. Estimate its angular diameter.", solution: "θ≈D/d=3474/384400=0.009038 rad. Multiplying by 206265 gives about 1864″ or 31.1′. The actual value varies with distance." },
      task: "在月面晨昏线附近选三座环形山，绘制 20 分钟素描并标记明暗边界；另查一颗行星当晚角直径，预测它在视场中的大小。",
      taskEn: "Sketch three craters near the lunar terminator for 20 minutes, marking illumination boundaries. Also look up a planet's angular diameter and predict its apparent size in your field.",
      termIds: ["lunar-phases", "terrestrial-planet", "giant-planet", "angular-resolution", "field-of-view", "ecliptic"], labIds: ["telescope", "distance"],
      quiz: [
        { question: "观察环形山阴影和地形，通常最有利的区域是？", options: ["晨昏线附近", "只有满月中心", "月亮背面", "任意白天"], answer: 0, explanation: "晨昏线附近低太阳高度角产生长阴影，增强地形对比。" },
        { question: "小角公式 θ≈D/d 中 θ 应使用什么单位？", options: ["度", "角分", "角秒", "弧度"], answer: 3, explanation: "该近似直接要求无量纲的弧度；其他角度单位需先换算。" }
      ],
      quizEn: [
        { question: "Where are lunar shadows and relief usually most favorable?", options: ["Near the terminator", "Only the full-moon center", "The lunar far side", "Any daytime field"], answer: 0, explanation: "Low solar elevation near the terminator casts long shadows and enhances relief." },
        { question: "Which unit does θ≈D/d directly require?", options: ["Degrees", "Arcminutes", "Arcseconds", "Radians"], answer: 3, explanation: "The approximation requires dimensionless radians; other angle units need conversion." }
      ],
      sources: ["NASA Solar System Exploration", "The Astronomical League Lunar Observing Program", "OpenStax Astronomy"]
    },
    {
      id: "L14", level: "observation", order: 6,
      title: "深空目视与表面亮度", titleEn: "Deep-Sky Vision and Surface Brightness",
      duration: "24 分钟", durationEn: "24 min",
      summary: "针对星云和星系的延展特性，用倍率、滤光片和暗适应提升对比而非只增加总星等深度。",
      summaryEn: "Use magnification, filters, and dark adaptation for extended nebulae and galaxies, emphasizing contrast rather than total magnitude alone.",
      objectives: ["区分总星等与表面亮度", "为不同深空目标选择倍率", "理解滤光片的选择性作用"], objectivesEn: ["Distinguish integrated magnitude from surface brightness", "Select magnification for deep-sky targets", "Explain selective filter behavior"],
      prerequisites: ["L06", "L13"],
      sections: {
        intuitive: ["星系的总星等可能不算暗，却把光摊在很大面积上，看起来仍像幽灵。把星云放大有时反而变暗，但适当放大又能压暗周围天空、让目标更突出。", "目视星云通常不是摄影里的鲜艳彩图。暗弱光下人眼主要依赖视杆细胞，颜色感知有限；真实观察的目标应是形状、明暗梯度和可重复细节。"],
        standard: ["总星等描述整个目标积分流量，平均表面亮度描述单位面积流量。相同总星等下，面积越大通常表面亮度越低；星系还常有很亮的中心与暗弱外盘。", "UHC 类窄带滤光片透过某些星云发射线并阻挡较多连续背景，可提高特定发射星云对比，同时也会挡掉星光，对反射星云和星系通常不是通用增亮器。", "观测计划应查目标角大小、总星等、表面亮度、赤纬和当晚高度。先用低倍寻星，再逐级比较倍率，侧视与轻扫镜筒可帮助发现暗弱延展结构。"],
        advanced: ["对均匀背景上的低对比延展源，探测近似涉及目标与天空光子噪声的对比信噪比。滤光片只有在目标线辐射保留比例高于背景削减带来的收益时才改善探测。", "表面亮度常用 mag/arcsec²，数值比较必须统一面积单位与波段。不能把 mag/arcsec² 当作点源星等代入普通极限星等表，也不能根据一张照片的视觉处理反推肉眼印象。"]
      },
      sectionsEn: {
        intuitive: ["A galaxy may have a respectable integrated magnitude yet spread its light over a large area and remain ghostly. Excess magnification dims it, while suitable magnification can darken the surrounding sky and improve prominence.", "Visual nebulae usually do not resemble vivid processed photographs. At low light, rods dominate and color perception is limited; aim to record shape, gradients, and repeatable detail."],
        standard: ["Integrated magnitude describes total flux; mean surface brightness describes flux per unit area. At equal integrated magnitude, a larger area usually means lower surface brightness, and galaxies often combine bright cores with faint disks.", "UHC-type narrowband filters transmit selected nebular emission lines while suppressing continuum background. They can improve some emission nebulae but also block starlight and are not universal brighteners for reflection nebulae or galaxies.", "Plan with angular size, integrated magnitude, surface brightness, declination, and nightly altitude. Locate at low power, compare magnifications, and use averted vision or gentle movement for faint extended structure."],
        advanced: ["Detection of a low-contrast extended source involves target-to-sky contrast and photon noise. A filter helps only when retained line signal and suppressed background improve the net signal-to-noise ratio.", "Surface brightness often uses mag/arcsec² and requires consistent area units and band. It is not a point-source magnitude and cannot be inserted directly into an ordinary limiting-magnitude table or inferred from a processed image."]
      },
      example: { question: "两个星系总 V 星等均 10，甲面积是乙四倍。若亮度均匀，平均表面亮度相差多少？", solution: "甲单位面积流量为乙的 1/4，对应 Δm=−2.5log10(1/4)=1.505 等/平方角秒，甲数值更大、表面更暗约 1.5 等。真实星系并不均匀。" },
      exampleEn: { question: "Two galaxies have V=10, but A has four times B's area. Compare mean surface brightness if each were uniform.", solution: "A has one quarter the flux per area, giving Δm=−2.5log10(1/4)=1.505 mag per square arcsecond. A is about 1.5 magnitudes fainter in surface brightness; real galaxies are nonuniform." },
      task: "选择 M42 或一个适合当季的发射星云，在无滤镜和有滤镜时分别素描，保持倍率与暗适应条件，记录对比变化和暗星损失。",
      taskEn: "Observe M42 or a suitable seasonal emission nebula with and without a filter at the same magnification and adaptation. Sketch both and record contrast changes and lost faint stars.",
      termIds: ["nebula", "galaxy", "apparent-magnitude", "light-pollution", "field-of-view", "limiting-magnitude"], labIds: ["telescope", "magnitude"],
      quiz: [
        { question: "两个总星等相同的星系，面积更大的一个通常怎样？", options: ["平均表面亮度更低", "表面亮度必更高", "距离必更近", "温度必更高"], answer: 0, explanation: "同样总流量分布于更大面积，单位面积流量通常更小。" },
        { question: "UHC 滤光片最合理的作用是什么？", options: ["增加所有光子", "提高部分发射星云的线辐射对背景对比", "使星系变成彩色", "消除望远镜衍射"], answer: 1, explanation: "它选择性透过某些发射线并压制背景，不是普遍增亮所有目标。" }
      ],
      quizEn: [
        { question: "For equal integrated magnitudes, what usually follows for the larger galaxy?", options: ["Lower mean surface brightness", "Necessarily higher surface brightness", "Necessarily smaller distance", "Necessarily higher temperature"], answer: 0, explanation: "The same total flux spread over a larger area usually yields less flux per unit area." },
        { question: "What is a UHC filter's most appropriate role?", options: ["Amplify all photons", "Improve line-to-background contrast for some emission nebulae", "Make galaxies colorful", "Remove telescope diffraction"], answer: 1, explanation: "It selectively passes emission lines while suppressing background; it does not universally brighten every target." }
      ],
      sources: ["OpenStax Astronomy", "The Astronomical League Deep Sky Observing resources", "David Clark visual astronomy resources"]
    },
    {
      id: "L15", level: "observation", order: 7,
      title: "天文摄影：曝光与校准", titleEn: "Astrophotography: Exposure and Calibration",
      duration: "28 分钟", durationEn: "28 min",
      summary: "从单帧曝光、信噪比和校准帧出发，构建可验证而非只追求视觉效果的处理流程。",
      summaryEn: "Build a verifiable workflow from exposure, signal-to-noise, and calibration frames rather than pursuing appearance alone.",
      objectives: ["选择不过曝的曝光策略", "说明暗平偏置帧用途", "解释叠加如何提高信噪比"], objectivesEn: ["Choose exposures without excessive saturation", "Explain dark, flat, and bias frames", "Explain how stacking improves signal-to-noise"],
      prerequisites: ["L10", "L12"],
      sections: {
        intuitive: ["天文摄影不是把 ISO 越高、曝光越长越好。真实目标信号、天空背景、热噪声和读出噪声一起进入像素，饱和的信息则无法靠后期拉回来。", "叠加多张照片像重复测量取平均：稳定信号会相加，许多随机涨落会部分抵消。它不能修复拖线、错误焦距或把处理后纹理自动变成真实结构。"],
        standard: ["像素记录可概括为天空与目标光电子、暗电流、读出噪声及偏置的叠加。曝光需根据目标亮度、背景、满阱和跟踪能力选择，直方图不贴左不是唯一科学标准。", "偏置帧记录零曝光读出结构，暗帧估计同温同曝光的暗信号，平场修正灰尘和照度不均。现代 CMOS 流程需按传感器特性决定是否使用暗平场或偏置，不能机械相减。", "N 帧独立测量、以读出噪声为主的理想情况下，平均后的随机噪声约按 1/√N 降低，信噪比约按 √N 提升；系统误差和不平场的梯度不会按此消失。"],
        advanced: ["数字相机 DN 需乘增益才换为电子数，未校准颜色和对数拉伸会改变定量关系。科学测光应在线性数据阶段完成校准、叠加以保留可追踪的像素值。", "泊松噪声是光子和热电子计数的离散涨落，不是可以通过‘降噪笔刷’消除的固定图案。相关噪声、抖动采样和拒绝异常帧算法都会使实际信噪比偏离简单 √N 模型。"]
      },
      sectionsEn: {
        intuitive: ["Astrophotography is not simply higher ISO and longer exposures. Target signal, sky background, thermal noise, and read noise enter pixels together, while saturated information cannot be recovered by stretching.", "Stacking resembles repeated measurements: consistent signal adds while many random fluctuations partly cancel. It cannot repair trailing, poor focus, or prove that every processed texture is real."],
        standard: ["A pixel contains target and sky photoelectrons, dark current, read noise, and bias. Exposure depends on target, background, full well, and tracking; keeping the histogram off the left edge is not a universal scientific criterion.", "Bias frames characterize zero-exposure readout structure, dark frames estimate dark signal at matched temperature and exposure, and flats correct dust and illumination. CMOS workflows may require flat-darks or different bias handling.", "For N independent read-noise-limited measurements, ideal averaging reduces random noise roughly as 1/√N and improves SNR as √N. Systematic gradients do not vanish this way."],
        advanced: ["Camera DN must be converted with gain to electrons for quantitative work. Calibration and stacking for photometry should occur on linear data; nonlinear stretching and color operations alter relationships.", "Poisson noise is discrete counting variation in photons and thermal electrons, not a fixed pattern removed by cosmetic smoothing. Correlated noise, dithering, and outlier rejection make actual SNR depart from simple √N scaling."]
      },
      example: { question: "若 16 张独立图像满足理想随机噪声条件，相对单帧信噪比约提升多少？", solution: "√16=4，即理想信噪比约四倍。若原信噪比为 2，理想叠加后约 8；系统误差、卫星轨迹和错误平场仍需另行处理。" },
      exampleEn: { question: "Under ideal independent-noise conditions, how much does stacking 16 images improve SNR?", solution: "√16=4, so ideal SNR improves fourfold. An initial SNR of 2 would become about 8; systematics, satellite trails, and bad flats still require separate treatment." },
      task: "拍摄一组目标帧及匹配暗帧、平场，保存未经美化的线性叠加结果；比较 1、4、16 帧中同一暗弱区域的起伏，并记录温度和曝光。",
      taskEn: "Take target frames with matching darks and flats, preserving an unbeautified linear stack. Compare fluctuations in one faint region across 1, 4, and 16 frames, logging temperature and exposure.",
      termIds: ["exposure-time", "iso-gain", "signal-to-noise", "dark-frame", "flat-frame", "bias-frame", "image-stacking", "dynamic-range"], labIds: ["telescope"],
      quiz: [
        { question: "平场帧的主要用途是什么？", options: ["修正照度不均和尘斑", "测量恒星视差", "消除所有热噪声", "改变地球自转"], answer: 0, explanation: "平场以均匀光源记录系统响应和 vignetting、尘斑等乘性结构。" },
        { question: "理想独立随机噪声下，100 帧叠加的信噪比相对单帧约多少？", options: ["2 倍", "10 倍", "100 倍", "不变"], answer: 1, explanation: "信噪比按 √N 增长，√100=10。" }
      ],
      quizEn: [
        { question: "What is the main use of flat frames?", options: ["Correct uneven illumination and dust shadows", "Measure stellar parallax", "Remove all thermal noise", "Change Earth's rotation"], answer: 0, explanation: "Flats record multiplicative response structures such as vignetting and dust using uniform illumination." },
        { question: "Under ideal independent noise, how does 100-frame stacking change SNR?", options: ["2×", "10×", "100×", "Unchanged"], answer: 1, explanation: "Ideal SNR scales as √N, and √100=10." }
      ],
      sources: ["Howell, Handbook of CCD Astronomy", "NASA: Astrophotography basics", "PixInsight calibration documentation"]
    },
    {
      id: "L16", level: "observation", order: 8,
      title: "测光和光谱的公民科学", titleEn: "Citizen Science with Photometry and Spectroscopy",
      duration: "26 分钟", durationEn: "26 min",
      summary: "将校准图像和光谱变成带时间、误差和定标的科学数据，理解差分测光的基本假设。",
      summaryEn: "Turn calibrated images and spectra into scientific data with timestamps, uncertainties, and calibration, emphasizing differential-photometry assumptions.",
      objectives: ["执行基础差分测光", "识别变星光变曲线参数", "按规范保存和提交观测数据"], objectivesEn: ["Perform basic differential photometry", "Identify light-curve parameters", "Preserve and submit observations to appropriate standards"],
      prerequisites: ["L07", "L15"],
      sections: {
        intuitive: ["一颗星变暗不一定真是恒星变化，也可能是薄云掠过。若同视场几颗稳定比较星同步变暗，就提示大气或仪器变化；这就是差分测光的直觉。", "光变曲线把星等或流量画成时间函数，周期、深度和形状比一张‘变亮了’的照片更有诊断力。数据提交时，负结果和误差棒也有价值。"],
        standard: ["差分星等 Δm = m目标−m比较，可抵消部分共同大气和仪器变化。比较星应稳定、不过曝、颜色不宜差得过大，检查星用于检验比较星是否可靠。", "时间戳需统一尺度和中点曝光时刻，长曝光有时还需换算质心时间。掩食双星和系外行星凌星深度受几何影响，周期重复是重要证据但不是唯一证认。", "低分辨率光谱可测谱线位移和强度变化。波长定标使用已知灯谱或标准谱线，响应校正处理仪器对不同波长的效率；不能把原始像素位置直接当纳米。"],
        advanced: ["孔径测光需估计天空环背景并控制孔径，半径过小会丢失随视宁变化的星像比例，过大则增加背景噪声。最佳孔径应由信噪比和稳定性共同决定。", "简单差分法假设目标与比较星受相同消光和仪器响应，高空气质量或颜色差会引起二阶效应。误差估计应包括光子、天空、读出、定标与系统散射，而不是只引用软件显示的一位误差。"]
      },
      sectionsEn: {
        intuitive: ["A star's dimming may be a passing cloud rather than intrinsic variation. If stable comparison stars in the same field dim together, the cause is likely atmospheric or instrumental—the intuition behind differential photometry.", "A light curve plots magnitude or flux against time. Period, depth, and shape are more diagnostic than one claim of brightening, and submitted nondetections and uncertainties remain valuable."],
        standard: ["Differential magnitude Δm = m_target−m_comparison removes some shared atmospheric and instrumental changes. Comparisons should be stable, unsaturated, and reasonably similar in color, with check stars testing their stability.", "Timestamps require a stated scale and mid-exposure time; long integrations may need barycentric corrections. Eclipse and transit depths depend on geometry, and recurrence alone is not a unique identification.", "Low-resolution spectra reveal line shifts and variations. Wavelength calibration uses lamps or known lines, and response correction addresses wavelength-dependent throughput; raw pixel positions are not nanometers."],
        advanced: ["Aperture photometry estimates sky in an annulus and controls aperture size. Too small an aperture loses seeing-dependent flux; too large adds background noise. Choose using SNR and stability together.", "Simple differential photometry assumes shared extinction and response. High airmass and color differences introduce second-order effects. Error budgets should include photon, sky, readout, calibration, and systematic scatter, not only a software estimate."]
      },
      example: { question: "目标原始星等 10.20、比较星 9.80，比较星标准 V=9.75。忽略颜色项，目标定标星等是多少？", solution: "差分星等 Δm=10.20−9.80=0.40，目标 V≈9.75+0.40=10.15。还应通过检查星和多帧散布评估误差。" },
      exampleEn: { question: "Instrumental magnitudes are 10.20 for a target and 9.80 for a comparison with standard V=9.75. Ignoring color terms, find target V.", solution: "Δm=10.20−9.80=0.40, so target V≈9.75+0.40=10.15. Check stars and frame-to-frame scatter are still needed for uncertainty." },
      task: "选 AAVSO 适合当前器材的变星，获取公开星图与比较星，连续拍摄并绘制差分光变曲线；提交前核对时间、滤光片、星表版本和误差。",
      taskEn: "Choose an AAVSO variable suited to your equipment, obtain its chart and comparison stars, and make a differential light curve. Verify time, filter, catalog version, and uncertainties before submission.",
      termIds: ["apparent-magnitude", "signal-to-noise", "doppler-effect", "binary-star", "measurement-uncertainty", "atmospheric-extinction"], labIds: ["magnitude", "spectrum"],
      quiz: [
        { question: "差分测光中检查星的主要作用是什么？", options: ["提高 ISO", "检验比较星与测量稳定性", "替代所有曝光", "测定宇宙年龄"], answer: 1, explanation: "检查星用于独立检查比较星和光变测量是否稳定。" },
        { question: "光谱仪原始像素位置为何不能直接写成波长？", options: ["像素不吸收光", "需用已知谱线进行波长定标", "光谱没有颜色", "所有光谱仪都损坏"], answer: 1, explanation: "像素—波长关系受仪器几何和色散影响，必须通过定标建立。" }
      ],
      quizEn: [
        { question: "What is the main purpose of a check star in differential photometry?", options: ["Raise ISO", "Test comparison-star and measurement stability", "Replace all exposures", "Measure cosmic age"], answer: 1, explanation: "A check star independently tests the stability of the comparison and photometric measurement." },
        { question: "Why cannot raw spectrograph pixels be labeled directly as wavelengths?", options: ["Pixels absorb no light", "Known lines are needed for wavelength calibration", "Spectra have no color", "All spectrographs are broken"], answer: 1, explanation: "Instrument geometry and dispersion determine the pixel–wavelength mapping, which must be calibrated." }
      ],
      sources: ["AAVSO Observer Guide", "Howell, Handbook of CCD Astronomy", "BASS Project spectroscopy guidance"]
    },
    {
      id: "L17", level: "astrophysics", order: 1,
      title: "黑体辐射与恒星颜色", titleEn: "Blackbody Radiation and Stellar Color",
      duration: "28 分钟", durationEn: "28 min",
      summary: "用普朗克谱、维恩位移和斯特藩定律连接温度、颜色与单位面积辐射。",
      summaryEn: "Connect temperature, color, and radiated flux through Planck spectra, Wien displacement, and the Stefan–Boltzmann law.",
      objectives: ["解释黑体谱随温度变化", "应用维恩位移定律", "区分颜色、峰值波长和总光度"], objectivesEn: ["Explain temperature-dependent blackbody spectra", "Apply Wien's displacement law", "Distinguish color, peak wavelength, and total luminosity"],
      prerequisites: ["L07", "L16"],
      sections: {
        intuitive: ["铁块加热会先暗红、再橙黄，温度更高时偏蓝白。恒星颜色同样常携带温度信息，但人眼把整段光谱综合成颜色，并非只看见峰值波长。", "‘黑体’不表示看起来一定黑，而是理想上吸收所有入射辐射，并以仅由温度决定的谱辐射。恒星大气并非完美黑体，谱线会改变真实光谱。"],
        standard: ["维恩位移定律 λmax T = b，b≈2.898×10⁻³ m·K，适用于以波长表示的普朗克谱。λmax 是谱分布峰值，不是该物体发出的唯一波长。", "斯特藩—玻尔兹曼定律给单位面积出射度 F=σT⁴，σ≈5.670×10⁻⁸ W m⁻² K⁻⁴。温度翻倍使理想单位面积辐射增为十六倍。", "普朗克函数描述黑体谱能量分布，可写 Bλ=2hc²/λ⁵·1/[exp(hc/λkT)−1]。Bλ 是每单位波长的量，和 Bν 的峰值波长不能不加转换地比较。"],
        advanced: ["维恩定律在 Bλ 与 Bν 两种表示下对应不同峰值位置，源于密度变换包含 dν/dλ。把两种峰值公式混用是常见错误，而不是物理矛盾。", "恒星有效温度由 L=4πR²σTeff⁴ 定义，是把总光度换算为等效黑体的参数；局部光球温度随深度变化。星际红化也会让颜色偏红，不能直接归因于低温。"]
      },
      sectionsEn: {
        intuitive: ["Heated iron glows dull red, then orange-yellow, and at higher temperature bluish white. Stellar colors likewise carry temperature information, but the eye integrates a spectrum rather than seeing only its peak.", "A blackbody need not look black. It ideally absorbs all incident radiation and emits a spectrum fixed by temperature. Real stellar atmospheres depart from this ideal through lines and other structure."],
        standard: ["Wien's law is λmax T=b with b≈2.898×10⁻³ m·K for the wavelength form of Planck's spectrum. The peak does not mean only one wavelength is emitted.", "The Stefan–Boltzmann law gives flux per area F=σT⁴ with σ≈5.670×10⁻⁸ W m⁻² K⁻⁴. Doubling temperature raises ideal surface emission sixteenfold.", "Planck's function is Bλ=2hc²/λ⁵·1/[exp(hc/λkT)−1]. Because Bλ is per unit wavelength, its peak cannot be compared directly with that of Bν without transformation."],
        advanced: ["Bλ and Bν peak at different positions because spectral-density transformation includes dν/dλ. Mixing their Wien constants is a common mathematical error, not a physical contradiction.", "Effective temperature is defined by L=4πR²σTeff⁴ and is an equivalent-blackbody parameter; local photospheric temperature varies with depth. Interstellar reddening also shifts color and should not automatically be read as low temperature."]
      },
      example: { question: "某理想黑体 T=5800 K，估算 λmax；若同面积温度升至 11600 K，总辐射出射度变多少倍？", solution: "λmax=2.898×10⁻³/5800≈5.00×10⁻⁷ m，即 500 nm。温度加倍，F∝T⁴，故出射度为 16 倍。" },
      exampleEn: { question: "Estimate λmax for an ideal blackbody at 5800 K. If its temperature doubles at fixed area, how does emitted flux change?", solution: "λmax=2.898×10⁻³/5800≈5.00×10⁻⁷ m, or 500 nm. Since F∝T⁴, doubling temperature gives 16 times the surface flux." },
      task: "在光谱实验输入 3000、5800、10000 K，比较峰值波长和相对曲线高度；观察真实恒星光谱并列出至少两种非黑体特征。",
      taskEn: "Enter 3000, 5800, and 10000 K in the spectrum lab, comparing peak wavelengths and curve heights. Inspect a real stellar spectrum and identify at least two non-blackbody features.",
      termIds: ["blackbody", "luminosity", "spectral-type", "photon", "planck-constant"], labIds: ["spectrum", "hr"],
      quiz: [
        { question: "黑体温度升高时，Bλ 峰值通常如何移动？", options: ["向长波", "向短波", "始终不动", "随机跳动"], answer: 1, explanation: "维恩定律 λmaxT=常数，温度升高使峰值波长缩短。" },
        { question: "同面积黑体温度变三倍，单位面积辐射变多少倍？", options: ["3", "9", "27", "81"], answer: 3, explanation: "F∝T⁴，3⁴=81。" }
      ],
      quizEn: [
        { question: "How does the Bλ peak move when blackbody temperature rises?", options: ["To longer wavelengths", "To shorter wavelengths", "Not at all", "Randomly"], answer: 1, explanation: "Wien's law has constant λmaxT, so higher temperature shifts the peak to shorter wavelength." },
        { question: "At fixed area, tripling blackbody temperature multiplies surface emission by what factor?", options: ["3", "9", "27", "81"], answer: 3, explanation: "F∝T⁴ and 3⁴=81." }
      ],
      sources: ["OpenStax Astronomy", "OpenStax University Physics", "NIST CODATA constants"]
    },
    {
      id: "L18", level: "astrophysics", order: 2,
      title: "恒星光谱分类与谱线诊断", titleEn: "Stellar Spectral Classification and Line Diagnostics",
      duration: "30 分钟", durationEn: "30 min",
      summary: "从 O 到 M 的温度序列出发，用吸收线诊断温度、光度级、成分和恒星大气条件。",
      summaryEn: "Use the O-to-M temperature sequence and absorption lines to diagnose temperature, luminosity class, composition, and atmospheric conditions.",
      objectives: ["排列主要光谱型并解释子类", "区分温度与金属丰度效应", "理解光度级谱线依据"], objectivesEn: ["Order spectral classes and explain subclasses", "Separate temperature and abundance effects", "Understand spectroscopic luminosity classes"],
      prerequisites: ["L17"],
      sections: {
        intuitive: ["O、B、A、F、G、K、M 是按谱线外观建立、后来对应温度由高到低的序列。太阳约为 G2V，G2 表示温度子类，V 表示主序光度级。", "谱线强不等于该元素一定更多。例如 A 型星氢巴耳末线很强，是因为能级布居合适；更热的恒星中氢大量电离，反而未必有更强同类吸收线。"],
        standard: ["光谱分类比较一组线比和连续谱，而非只测一条线。热星常见电离氦线，中温星氢线和金属线特征变化，冷星可见中性金属及分子带。", "光度级利用对表面重力敏感的线宽与线比区分巨星和矮星。低表面重力的巨星大气压较低，某些谱线轮廓与主序星不同，可据此估计光度。", "金属丰度影响线强，但温度、表面重力、湍流和仪器分辨率也参与。观测数据需与模板或大气模型比较，不能仅按一条线的深浅给出元素百分比。"],
        advanced: ["恒星大气的局部热平衡模型用温度、表面重力、丰度和微湍流等参数合成光谱；NLTE、磁场、三维对流和恒星活动可造成系统偏差。", "谱线自然宽度、多普勒热展宽、碰撞致宽和转动展宽共同卷积成观测轮廓。仪器轮廓也需卷积，因此低分辨率下的线宽不一定来自恒星自转。"]
      },
      sectionsEn: {
        intuitive: ["O, B, A, F, G, K, M originated as a sequence of spectral appearance and corresponds to decreasing temperature. The Sun is about G2V: G2 is its temperature subclass and V its main-sequence luminosity class.", "A stronger line does not necessarily mean more of that element. Balmer lines are strong in A stars because level populations are favorable; in hotter stars, ionization can weaken them."],
        standard: ["Classification uses suites of line ratios and continuum shape, not one line alone. Hot stars show ionized helium, intermediate stars varying hydrogen and metal lines, and cool stars neutral metals and molecular bands.", "Luminosity classes use gravity-sensitive widths and ratios to distinguish giants from dwarfs. Giants' lower-pressure atmospheres alter selected profiles, enabling luminosity estimates.", "Abundance affects line strength along with temperature, gravity, turbulence, and resolution. Spectra must be compared with templates or atmospheric models; one line depth does not directly yield an elemental percentage."],
        advanced: ["Local-thermodynamic-equilibrium stellar-atmosphere models synthesize spectra from temperature, gravity, abundances, and microturbulence. NLTE effects, magnetic fields, three-dimensional convection, and activity can introduce systematic biases.", "Natural, thermal Doppler, collisional, and rotational broadening combine in an observed line profile. The instrumental profile is also convolved, so low-resolution width need not indicate stellar rotation."]
      },
      example: { question: "两颗星氢巴耳末线强度不同，能否直接判定氢丰度比？应如何改进？", solution: "不能。先约束有效温度、表面重力和分辨率，再用多条线及大气模型拟合丰度。若两颗星类型差异大，氢线强弱的温度效应可能远大于成分效应。" },
      exampleEn: { question: "Two stars have different Balmer-line strengths. Can their hydrogen abundance ratio be inferred directly, and how should the analysis improve?", solution: "No. First constrain effective temperature, surface gravity, and resolution, then fit multiple lines with atmospheric models. Temperature effects can dominate abundance effects across unlike spectral types." },
      task: "比较公开库中的 A0V、G2V 和 M2V 光谱，各选三条诊断特征，按温度、光度级和可能分子带分类，避免把线深直接写成丰度。",
      taskEn: "Compare public A0V, G2V, and M2V spectra. Select three diagnostic features in each and discuss temperature, luminosity class, and possible molecular bands without translating depth directly into abundance.",
      termIds: ["spectral-type", "main-sequence", "red-giant", "supergiant", "quantum-energy-level", "blackbody"], labIds: ["spectrum", "hr"],
      quiz: [
        { question: "主要光谱型从热到冷的正确序列是？", options: ["OBAFGKM", "MKGFABO", "ABFGKMO", "OBAGFKM"], answer: 0, explanation: "标准温度序列为 O、B、A、F、G、K、M。" },
        { question: "为什么强氢线不能直接证明氢丰度更高？", options: ["氢没有光谱线", "线强还受温度、重力与激发电离影响", "光谱只测距离", "所有恒星氢线相同"], answer: 1, explanation: "谱线形成取决于大气状态和能级布居，不只是元素数量。" }
      ],
      quizEn: [
        { question: "Which is the hot-to-cool sequence of main spectral classes?", options: ["OBAFGKM", "MKGFABO", "ABFGKMO", "OBAGFKM"], answer: 0, explanation: "The standard temperature sequence is O, B, A, F, G, K, M." },
        { question: "Why does a strong hydrogen line not directly prove higher hydrogen abundance?", options: ["Hydrogen has no lines", "Strength also depends on temperature, gravity, excitation, and ionization", "Spectra measure only distance", "All stars have identical hydrogen lines"], answer: 1, explanation: "Line formation depends on atmospheric state and level populations, not just element quantity." }
      ],
      sources: ["Gray & Corbally, Stellar Spectral Classification", "OpenStax Astronomy", "NIST Atomic Spectra Database"]
    },
    {
      id: "L19", level: "astrophysics", order: 3,
      title: "视差与几何测距", titleEn: "Parallax and Geometric Distance Measurement",
      duration: "26 分钟", durationEn: "26 min",
      summary: "用地球公转基线和微小角位移测量近距恒星，并正确处理视差误差与偏差。",
      summaryEn: "Measure nearby stars using Earth's orbital baseline and tiny angular shifts, while handling parallax uncertainties and bias correctly.",
      objectives: ["解释周年视差几何", "在角秒视差与秒差距间换算", "说明小信噪比视差不能简单倒数的理由"], objectivesEn: ["Explain annual-parallax geometry", "Convert arcsecond parallax to parsecs", "Explain why low-SNR parallaxes cannot simply be inverted"],
      prerequisites: ["L02", "L06"],
      sections: {
        intuitive: ["伸出一根手指，交替用左右眼看，手指相对远处背景会移动。地球绕日提供更大的双眼基线，近星相对遥远背景一年描绘小椭圆。", "视差不是恒星一年中真实在空间画圈，而是观测者改变位置造成的方向变化。距离越远，视差越小，因此测量需要极高角度精度。"],
        standard: ["天文周年视差 p 是 1 au 基线对恒星张角的一半长轴定义量，以角秒表示时 d(pc)=1/p(″)。1 pc≈3.26156 ly≈206265 au。", "自行叠加视差后，恒星相对背景的路径呈螺旋状周年轨迹。拟合需同时解出位置、自行和视差，对双星还可能需轨道项。", "Gaia 在太空测量微角秒级方向，避免大气扰动但仍需仪器定标。不同星等、颜色和扫描环境可能带系统误差，不能只按公式保留很多有效数字。"],
        advanced: ["当视差信噪比高且误差近似高斯时，1/p 可作距离估计；低信噪比时，倒数非线性会放大并偏置误差，甚至负视差仍有物理测量意义，应使用先验与似然推断。", "空间均匀分布等先验会影响推断结果，因此论文中的距离可能不是星表视差的机械倒数。此处不涉及所有 Bayesian 模型，只要求报告 p、σp、零点改正和所用方法。"]
      },
      sectionsEn: {
        intuitive: ["Hold up a finger and alternate eyes: it shifts against the distant background. Earth's orbit supplies a much larger baseline, making a nearby star trace a small annual ellipse against remote objects.", "Parallax is not the star physically moving in a yearly circle; it is changing direction caused by observer motion. More distant stars have smaller parallax, demanding extreme angular precision."],
        standard: ["Annual parallax p is defined through the 1 au baseline geometry. With p in arcseconds, d(pc)=1/p(″); 1 pc≈3.26156 ly≈206265 au.", "Proper motion combined with parallax produces a spiral-like annual path. Fits solve position, proper motion, and parallax together and may need orbital terms for binaries.", "Gaia measures microarcsecond-scale directions above the atmosphere but still requires calibration. Magnitude, color, and scanning environment can leave systematics, so precision digits must reflect uncertainty."],
        advanced: ["For high-SNR, nearly Gaussian parallaxes, 1/p is useful. At low SNR, nonlinear inversion amplifies and biases errors; even negative measured parallaxes carry likelihood information and require prior-aware inference.", "Spatial-density and other priors affect inferred distance, so published distances need not be mechanical inverses. This lesson does not prescribe one Bayesian model but requires p, σp, zero-point treatment, and method to be reported."]
      },
      example: { question: "某恒星视差 p=25.0 mas，忽略误差，求距离（pc 和 ly）。", solution: "p=0.0250″，d=1/0.0250=40.0 pc；换成光年 d≈40.0×3.26156=130.5 ly。实际还应给出 σp 并评估零点。" },
      exampleEn: { question: "A star has p=25.0 mas. Neglect uncertainty and find distance in parsecs and light-years.", solution: "p=0.0250″, so d=1/0.0250=40.0 pc. In light-years, d≈40.0×3.26156=130.5 ly. Real work also needs σp and zero-point assessment." },
      task: "在距离实验中模拟 100、20、5 mas 的周年视差轨迹，比较相同基线下的角位移；再查 Gaia 数据，记录视差误差而非只记录倒数。",
      taskEn: "Simulate annual parallax at 100, 20, and 5 mas in the distance lab and compare displacements on the same baseline. Then inspect Gaia data and record parallax uncertainty rather than only its inverse.",
      termIds: ["parallax", "parsec", "light-year", "astronomical-unit", "proper-motion", "measurement-uncertainty"], labIds: ["distance"],
      quiz: [
        { question: "p=0.10″ 的恒星距离是多少？", options: ["0.1 pc", "1 pc", "10 pc", "100 pc"], answer: 2, explanation: "d(pc)=1/p(″)=1/0.10=10 pc。" },
        { question: "为什么负的 Gaia 视差测量不应直接改成零距离？", options: ["负距离真实存在", "测量噪声可让真值很小的视差呈负值，应做统计推断", "角秒不能为负", "恒星不会移动"], answer: 1, explanation: "带噪声估计可非物理地为负，但似然仍包含远距离信息，简单倒数或截断会失真。" }
      ],
      quizEn: [
        { question: "What distance corresponds to p=0.10″?", options: ["0.1 pc", "1 pc", "10 pc", "100 pc"], answer: 2, explanation: "d(pc)=1/p(″)=1/0.10=10 pc." },
        { question: "Why should a negative Gaia parallax not simply be replaced by zero distance?", options: ["Negative distance is real", "Noise can make a small true parallax negative, so statistical inference is needed", "Arcseconds cannot be negative", "Stars never move"], answer: 1, explanation: "A noisy estimate can be nonphysically negative while retaining likelihood information about large distance; inversion or truncation distorts it." }
      ],
      sources: ["ESA Gaia DR3 documentation", "IAU 2015 Resolution B2 on parsec", "Bailer-Jones, Estimating Distances from Parallaxes"]
    },
    {
      id: "L20", level: "astrophysics", order: 4,
      title: "恒星温度、半径与光度", titleEn: "Stellar Temperature, Radius, and Luminosity",
      duration: "28 分钟", durationEn: "28 min",
      summary: "把光谱温度、几何距离和全波段流量结合为恒星半径，并明确热改正和模型依赖。",
      summaryEn: "Combine spectroscopic temperature, geometric distance, and bolometric flux into stellar radii with explicit bolometric corrections and model dependence.",
      objectives: ["由距离和流量求光度", "用斯特藩定律估算半径", "说明有效温度与热改正"], objectivesEn: ["Derive luminosity from distance and flux", "Estimate radius with the Stefan–Boltzmann law", "Explain effective temperature and bolometric corrections"],
      prerequisites: ["L17", "L19"],
      sections: {
        intuitive: ["恒星通常小得像点，不能直接拿尺子量直径。我们先测它总释放多少能量，再测表面每平方米辐射多强，就能像由总水量和每个喷头流量推喷头面积那样估算表面积。", "红巨星未必每平方米比太阳亮，它因巨大面积而总光度高。白矮星则可能很热、单位面积辐射强，却因面积极小而总光度低。"],
        standard: ["若全波段消光改正后流量为 Fbol，各向同性近似下 L=4πd²Fbol。再由 L=4πR²σTeff⁴ 得 R=√[L/(4πσTeff⁴)]，单位应统一为 SI。", "以太阳量表示可写 L/L☉=(R/R☉)²(Teff/T☉)⁴。有效温度来自理论拟合或光谱能级诊断，并非用温度计在恒星表面实测。", "V 波段只覆盖光谱一部分，热改正 BC=Mbol−MV 将可见绝对星等换为全波段。BC 与温度和大气模型有关，不能对所有恒星使用同一常数。"],
        advanced: ["干涉测量、掩食和凌星可在一定条件下直接约束角直径或半径，与光度法交叉检验。恒星边缘昏暗、星斑、椭球形状和双星污染会使‘单一 R’成为模型参数。", "消光改正不足会低估流量和光度，距离误差又以平方进入光度；半径同时受 d 与 Teff 影响。完整误差预算需包括协方差，不能把所有误差机械线性相加。"]
      },
      sectionsEn: {
        intuitive: ["Stars usually appear as points, so we cannot measure their diameters with a ruler. Measure total energy output and emission per unit area, then infer area much as total flow and flow per nozzle reveal nozzle area.", "A red giant need not outshine the Sun per square meter; its enormous area gives high luminosity. A white dwarf can be hot and intense per area yet faint overall because it is tiny."],
        standard: ["With extinction-corrected bolometric flux Fbol and isotropic emission, L=4πd²Fbol. Then R=√[L/(4πσTeff⁴)], using consistent SI units.", "In solar units, L/L☉=(R/R☉)²(Teff/T☉)⁴. Effective temperature comes from theoretical or spectroscopic diagnostics, not a thermometer on the star.", "The V band samples only part of a spectrum. Bolometric correction BC=Mbol−MV converts visible absolute magnitude to bolometric and depends on temperature and atmospheric model; it is not a universal constant."],
        advanced: ["Interferometry, eclipses, and transits can directly constrain angular diameters or radii under suitable assumptions. Limb darkening, spots, ellipticity, and binary contamination make a single R model-dependent.", "Undercorrected extinction underestimates flux and luminosity, while distance enters luminosity squared. Radius inherits both distance and temperature uncertainty; covariances belong in a complete error budget."]
      },
      example: { question: "某星 R=2R☉、Teff=T☉，光度是多少？若光度 16L☉ 且温度 2T☉，半径是多少？", solution: "第一问 L/L☉=2²×1⁴=4。第二问 16=(R/R☉)²×2⁴=16(R/R☉)²，所以 R=R☉。低温巨星与高温小星可有相近光度。" },
      exampleEn: { question: "A star has R=2R☉ and Teff=T☉. Find L. Another has L=16L☉ and Teff=2T☉; find R.", solution: "First, L/L☉=2²×1⁴=4. Second, 16=(R/R☉)²×2⁴=16(R/R☉)², so R=R☉. Cool giants and hot compact stars can have similar luminosities." },
      task: "利用赫罗图中三颗星的 L 和 Teff，以太阳为单位求 R；把结果按半径排序，并记录若 Teff 有 5% 误差时半径约受多少影响。",
      taskEn: "Use L and Teff for three HR-diagram stars to calculate R in solar units and rank them. Estimate how a 5 percent temperature uncertainty affects radius.",
      termIds: ["luminosity", "blackbody", "hr-diagram", "spectral-type", "apparent-magnitude", "absolute-magnitude"], labIds: ["hr", "distance"],
      quiz: [
        { question: "在相同 Teff 下，半径变三倍会使光度变多少倍？", options: ["3", "6", "9", "81"], answer: 2, explanation: "固定温度时 L∝R²，故为九倍。" },
        { question: "有效温度最准确的描述是什么？", options: ["恒星内部每处温度", "按总光度和半径定义的等效黑体温度", "眼睛感到的温度", "恒星的绝对星等"], answer: 1, explanation: "Teff 由 L=4πR²σTeff⁴ 定义，真实大气有温度梯度。" }
      ],
      quizEn: [
        { question: "At fixed Teff, tripling radius multiplies luminosity by what factor?", options: ["3", "6", "9", "81"], answer: 2, explanation: "At fixed temperature L∝R², giving nine times the luminosity." },
        { question: "What best describes effective temperature?", options: ["Temperature everywhere inside a star", "Equivalent blackbody temperature defined by luminosity and radius", "Temperature felt by the eye", "A star's absolute magnitude"], answer: 1, explanation: "Teff is defined by L=4πR²σTeff⁴; real atmospheres have temperature gradients." }
      ],
      sources: ["OpenStax Astronomy", "Carroll & Ostlie, An Introduction to Modern Astrophysics", "ESA Gaia documentation"]
    },
    {
      id: "L21", level: "astrophysics", order: 5,
      title: "双星轨道与恒星质量", titleEn: "Binary Orbits and Stellar Masses",
      duration: "30 分钟", durationEn: "30 min",
      summary: "利用双星的周期、轨道尺寸和速度测量质量，分清双谱、单谱与目视双星的约束。",
      summaryEn: "Measure stellar masses from binary periods, orbital sizes, and velocities, distinguishing double-lined, single-lined, and visual constraints.",
      objectives: ["应用双星开普勒第三定律", "读懂径向速度曲线", "解释轨道倾角造成的质量下限"], objectivesEn: ["Apply Kepler's third law to binaries", "Read radial-velocity curves", "Explain mass limits caused by inclination"],
      prerequisites: ["L03", "L20"],
      sections: {
        intuitive: ["双星像绕共同质心旋转的哑铃，两颗星在轨道两侧反向运动。光谱线周期性一红一蓝，能把不可分辨的暗伴星运动揭示出来。", "只测到一颗星的速度并不总知道完整轨道。若轨道近乎正对视线，多普勒速度很小，即使真实轨道速度很大；几何方向会改变测得质量。"],
        standard: ["二体近似下 P²=4π²a³/[G(m₁+m₂)]，a=a₁+a₂ 是相对轨道半长轴。以太阳质量、年和 au 为单位时 m₁+m₂≈a³/P²。", "双谱双星中 m₁/m₂=K₂/K₁，K 为径向速度半振幅；圆轨道近正侧视且已知 P、K 时可求质量和。单谱双星只能得到质量函数，需要额外约束。", "目视双星若知道距离和角半长轴，可得到物理轨道尺寸。食双星的轨道通常接近侧视，倾角可由光变曲线进一步限制，从而提升质量精度。"],
        advanced: ["一般速度半振幅测量的是 v sin i，因此质量函数 f=(m₂ sin i)³/(m₁+m₂)² = PK₁³(1−e²)^(3/2)/(2πG)。未知 i 时不能把结果当真实质量。", "二体开普勒模型忽略潮汐、第三体和相对论进动。高密度或近距系统需要更完整模型；把轨道质心系统速度当作某颗星的振荡也会错误拟合。"]
      },
      sectionsEn: {
        intuitive: ["A binary resembles a dumbbell orbiting its barycenter, with the stars moving oppositely. Periodic red- and blueshifted lines can reveal an unresolved companion.", "Measuring one star's velocity does not always specify the full orbit. A nearly face-on orbit has small Doppler velocities despite large physical speeds; geometry alters inferred masses."],
        standard: ["In the two-body approximation, P²=4π²a³/[G(m₁+m₂)], where a=a₁+a₂ is the relative semimajor axis. In solar masses, years, and au, m₁+m₂≈a³/P².", "For a double-lined binary, m₁/m₂=K₂/K₁, where K values are radial-velocity semiamplitudes. Circular near-edge-on systems with measured P and K yield masses; single-lined systems initially yield only a mass function.", "Visual binaries with known distance and angular semimajor axis give physical orbital dimensions. Eclipsing systems are nearly edge-on, and their light curves constrain inclination and improve mass precision."],
        advanced: ["Velocity amplitudes measure v sin i. The mass function f=(m₂ sin i)³/(m₁+m₂)²=PK₁³(1−e²)^(3/2)/(2πG); with unknown i it is not the true mass.", "The Keplerian model neglects tides, third bodies, and relativistic apsidal motion. Compact or close systems may require fuller models, and systemic barycentric velocity must not be fitted as stellar oscillation."]
      },
      example: { question: "相对轨道 a=4 au、周期 P=2 yr 的双星，在简化单位下总质量是多少？", solution: "m₁+m₂=a³/P²=4³/2²=64/4=16 M☉。这里 a 是相对轨道半长轴，不是某一颗星到质心的距离。" },
      exampleEn: { question: "A binary has relative semimajor axis a=4 au and P=2 yr. Find total mass in simplified units.", solution: "m₁+m₂=a³/P²=4³/2²=64/4=16 M☉. Here a is the relative-orbit semimajor axis, not one star's distance from the barycenter." },
      task: "在开普勒实验中改变双星质量与倾角，比较径向速度曲线；对一条双谱速度曲线读 P、K₁、K₂，说明还需哪些信息才能给真实质量。",
      taskEn: "Vary binary mass and inclination in the Kepler lab and compare radial-velocity curves. Read P, K₁, and K₂ from a double-lined curve and identify what else true masses require.",
      termIds: ["binary-star", "keplers-laws", "doppler-effect", "newtons-law-gravitation", "orbital-velocity"], labIds: ["kepler", "spectrum", "gravity"],
      quiz: [
        { question: "双星第三定律中的 a 通常指什么？", options: ["两星相对轨道半长轴之和定义的整体半长轴", "望远镜口径", "地球轨道半径", "恒星半径"], answer: 0, explanation: "a=a₁+a₂，是相对轨道的半长轴，直接连接总质量与周期。" },
        { question: "未知倾角时，单谱径向速度测量通常直接给出什么？", options: ["伴星真实质量且无误差", "质量函数或质量下限约束", "恒星半径", "恒星年龄"], answer: 1, explanation: "只测到投影速度，真实质量与 i 和质量比耦合。" }
      ],
      quizEn: [
        { question: "What does a normally denote in the binary form of Kepler's third law?", options: ["The semimajor axis of the relative orbit", "Telescope aperture", "Earth's orbital radius", "Stellar radius"], answer: 0, explanation: "a=a₁+a₂ is the relative semimajor axis connecting total mass and period." },
        { question: "With unknown inclination, what does single-lined radial velocity directly constrain?", options: ["Exact companion mass without uncertainty", "A mass function or lower-mass constraint", "Stellar radius", "Stellar age"], answer: 1, explanation: "Projected velocities leave true masses coupled to inclination and mass ratio." }
      ],
      sources: ["Carroll & Ostlie, An Introduction to Modern Astrophysics", "OpenStax Astronomy", "Hilditch, An Introduction to Close Binary Stars"]
    },
    {
      id: "L22", level: "astrophysics", order: 6,
      title: "恒星内部的核聚变能源", titleEn: "Nuclear Fusion Power inside Stars",
      duration: "30 分钟", durationEn: "30 min",
      summary: "理解质量亏损、量子隧穿、质子—质子链和 CNO 循环，并联系恒星质量与能源时标。",
      summaryEn: "Understand mass defect, quantum tunneling, the proton–proton chain, and the CNO cycle in relation to stellar mass and energy timescales.",
      objectives: ["由质量亏损计算释放能量", "比较 pp 链与 CNO 循环", "解释隧穿和中微子在恒星能源中的作用"], objectivesEn: ["Calculate energy release from mass defect", "Compare the pp chain and CNO cycle", "Explain tunneling and neutrinos in stellar energy generation"],
      prerequisites: ["L18", "L20"],
      sections: {
        intuitive: ["四个氢核最终形成一个氦核时，产物总质量略小，消失的质量按 E=mc² 变成能量。不是把整颗恒星质量随时转化，而是每轮反应只有约千分之七的初始质量释放为能量。", "太阳核心温度虽高，质子仍因同性电荷排斥难以靠近。量子隧穿让极少量碰撞越过库仑势垒，缓慢而持续地维持聚变。"],
        standard: ["约 0.7% 的氢转氦质量差对应每千克氢约 6.3×10¹⁴ J。太阳质量恒星核心以质子—质子链为主，更高质量恒星中 CNO 循环贡献显著，碳氮氧主要起催化作用。", "pp 链包含多个分支，产生正电子、中微子和光子。核心产生的光子经反复吸收发射向外传输，中微子因相互作用弱可直接逃逸，带来核心反应信息。", "聚变产能率对温度非常敏感，尤其 CNO 循环。高质量主序星核心温度更高、光度远大于低质量星，所以即便燃料更多，主序寿命仍更短。"],
        advanced: ["恒星核心要达到足够反应率，需要温度、密度和成分共同满足；简单课堂模型把核心视为均匀，并忽略静电屏蔽等修正。真实产能率用核反应截面和 Gamow peak 计算。", "氢丰度下降会形成化学梯度并推动主序演化。恒星对流可混合物质、补充核心燃料，转动和质量损失也改变寿命，因此‘质量除以光度’只提供粗略时标。"]
      },
      sectionsEn: {
        intuitive: ["When four hydrogen nuclei ultimately form helium, the products have slightly less mass. The deficit becomes energy through E=mc²; only about 0.7 percent of the initial mass is released, not the whole star at once.", "Even in the solar core, protons repel electrically. Quantum tunneling lets a small fraction of encounters cross the Coulomb barrier, sustaining fusion gradually rather than explosively."],
        standard: ["The roughly 0.7 percent hydrogen-to-helium mass deficit yields about 6.3×10¹⁴ J per kilogram of hydrogen. Solar-mass cores favor the pp chain; more massive stars favor the CNO cycle, where carbon, nitrogen, and oxygen act catalytically.", "The pp chain has branches producing positrons, neutrinos, and photons. Photons diffuse outward through repeated interactions, while weakly interacting neutrinos escape directly with core information.", "Fusion rates are highly temperature-sensitive, especially CNO. Massive main-sequence stars have hotter cores and much greater luminosities, so they live shorter lives despite more fuel."],
        advanced: ["Reaction rates depend jointly on temperature, density, and composition. A uniform-core classroom model neglects effects such as screening; actual rates use nuclear cross sections and the Gamow peak.", "Declining core hydrogen builds composition gradients and drives main-sequence evolution. Convection mixes fuel, while rotation and mass loss alter lifetimes, so mass divided by luminosity is only a rough timescale."]
      },
      example: { question: "每秒有 6.0×10¹¹ kg 氢参与净氢转氦且质量亏损比例取 0.007，估算产能功率。", solution: "每秒转化质量 Δm=0.007×6.0×10¹¹=4.2×10⁹ kg。P=Δmc²=4.2×10⁹×(3.0×10⁸)²≈3.8×10²⁶ W，接近太阳光度量级。" },
      exampleEn: { question: "If 6.0×10¹¹ kg of hydrogen per second undergoes net conversion with mass-defect fraction 0.007, estimate power.", solution: "Δm=0.007×6.0×10¹¹=4.2×10⁹ kg each second. P=Δmc²=4.2×10⁹×(3.0×10⁸)²≈3.8×10²⁶ W, comparable to solar luminosity." },
      task: "在恒星演化实验中比较低质量与高质量主序星的核心温度、主要聚变路径和寿命；计算一千克氢完全转氦可释放的能量。",
      taskEn: "Compare core temperature, dominant fusion path, and lifetime for low- and high-mass main-sequence stars in the evolution lab. Calculate the energy from converting one kilogram of hydrogen to helium.",
      termIds: ["nuclear-fusion", "neutrino", "photon", "main-sequence", "luminosity", "stellar-evolution"], labIds: ["evolution", "spectrum"],
      quiz: [
        { question: "氢聚变为氦的能量根本来自什么？", options: ["电子消失全部变光", "产物与反应物的质量亏损", "恒星颜色变蓝", "引力完全停止"], answer: 1, explanation: "结合能使氦产物总质量小于反应物，质量差按 E=mc² 释放。" },
        { question: "中微子对研究太阳核心有何独特价值？", options: ["在核心全部转为光子", "相互作用弱，可几乎直接逃逸", "能测量太阳直径", "使太阳停止聚变"], answer: 1, explanation: "中微子不像光子那样反复散射，可带来近乎即时的核心核反应信息。" }
      ],
      quizEn: [
        { question: "What is the fundamental energy source of hydrogen fusion to helium?", options: ["All electrons turning into light", "Mass defect between reactants and products", "Stars turning bluer", "Gravity switching off"], answer: 1, explanation: "Binding energy leaves helium products less massive, and the deficit is released through E=mc²." },
        { question: "Why are neutrinos uniquely useful for studying the solar core?", options: ["They all become core photons", "They interact weakly and escape almost directly", "They measure the solar diameter", "They stop solar fusion"], answer: 1, explanation: "Unlike repeatedly scattered photons, neutrinos carry nearly immediate information about core nuclear reactions." }
      ],
      sources: ["Carroll & Ostlie, An Introduction to Modern Astrophysics", "OpenStax Astronomy", "Nobel Prize: solar neutrino research background"]
    },
    {
      id: "L23", level: "astrophysics", order: 7,
      title: "恒星演化与致密遗迹", titleEn: "Stellar Evolution and Compact Remnants",
      duration: "32 分钟", durationEn: "32 min",
      summary: "按初始质量追踪恒星从主序到白矮星、中子星或黑洞的路径，说明双星和金属丰度如何改变结局。",
      summaryEn: "Trace stars from the main sequence to white dwarfs, neutron stars, or black holes by initial mass, including binary and metallicity effects.",
      objectives: ["比较不同质量恒星演化路径", "解释简并压与质量上限", "区分行星状星云和白矮星"], objectivesEn: ["Compare evolutionary paths by mass", "Explain degeneracy pressure and mass limits", "Distinguish planetary nebulae from white dwarfs"],
      prerequisites: ["L22", "L08"],
      sections: {
        intuitive: ["恒星一生是引力压缩与内部压力、产能之间不断重新平衡的过程。核心燃料变化后，外层可膨胀成巨星，而核心收缩升温；表面变冷与内部变热可以同时发生。", "‘行星状星云’与行星没有形成关系，是低至中质量恒星抛出的气体壳。中心留下的炽热核心逐渐冷却为白矮星。"],
        standard: ["低质量星可长期混合并缓慢消耗氢；类太阳恒星经历红巨星、氦燃烧、渐近巨星支和外壳抛射，留下碳氧白矮星。具体边界受质量损失和模型影响。", "大质量恒星可逐层燃烧更重元素，最终铁核无法通过继续聚变释放能量，核心坍缩并可能产生核心坍缩超新星，遗下中子星或黑洞。", "电子简并压支持常见白矮星，钱德拉塞卡极限约 1.4 M☉，精确值与成分和物态方程有关。中子星也有质量上限，但数值仍受致密物质物态方程约束。"],
        advanced: ["初始质量不是唯一变量：金属丰度改变不透明度与质量损失，双星相互作用可剥离包层或增质量，同一初始质量可能有不同结局。超新星爆发机制也不能只用‘铁聚变吸热’一句话概括。", "核心坍缩涉及广义相对论、流体动力学、中微子输运和核物态方程。课堂用自由落体和简并压说明时标，但不声称所有大质量星都形成明亮超新星或直接形成同一种遗迹。"]
      },
      sectionsEn: {
        intuitive: ["A stellar life repeatedly rebalances gravity against pressure and energy generation. As core fuel changes, envelopes can expand into giants while cores contract and heat; a cooler surface and hotter interior can coexist.", "A planetary nebula is unrelated to planet formation. It is gas ejected by a low- to intermediate-mass star, while the hot remnant core cools into a white dwarf."],
        standard: ["Low-mass stars evolve slowly; Sun-like stars pass through red-giant, helium-burning, asymptotic-giant, and envelope-ejection phases, leaving carbon–oxygen white dwarfs. Precise boundaries depend on mass loss and models.", "Massive stars can burn progressively heavier fuels. An iron core cannot gain energy through further fusion, collapses, and may power a core-collapse supernova, leaving a neutron star or black hole.", "Electron degeneracy supports ordinary white dwarfs. The Chandrasekhar limit is about 1.4 M☉ with composition and equation-of-state dependence. Neutron stars also have a maximum mass still constrained by dense-matter physics."],
        advanced: ["Initial mass is not the only variable. Metallicity changes opacity and winds, while binary stripping or accretion can redirect evolution. Core-collapse theory cannot be reduced to one statement about iron fusion absorbing energy.", "Collapse involves general relativity, hydrodynamics, neutrino transport, and nuclear equations of state. Free-fall and degeneracy estimates teach timescales but do not imply every massive star produces a bright supernova or the same remnant."]
      },
      example: { question: "为什么白矮星不再依赖核心聚变仍能发光？", solution: "它主要释放形成时储存的热能并缓慢冷却，电子简并压提供支撑。可见光来自高温表面辐射，不代表核心仍进行稳定氢聚变。" },
      exampleEn: { question: "Why can a white dwarf shine without sustained core fusion?", solution: "It radiates stored thermal energy and cools slowly while electron degeneracy pressure provides support. Its hot surface emits light without requiring stable core hydrogen fusion." },
      task: "在演化实验中对 1、8、20 M☉ 模型按阶段排序，记录核心燃料、外层半径和最终遗迹；注明质量损失与双星作用未由单一轨迹完全概括。",
      taskEn: "Order evolutionary stages for 1, 8, and 20 M☉ models in the lab, recording core fuel, envelope radius, and remnant. Note that single tracks do not fully include mass loss and binary interaction.",
      termIds: ["stellar-evolution", "red-giant", "supergiant", "white-dwarf", "neutron-star", "black-hole", "planetary-nebula", "supernova", "degeneracy-pressure"], labIds: ["evolution", "hr"],
      quiz: [
        { question: "行星状星云是什么？", options: ["正在形成行星的盘", "低至中质量恒星抛出的电离气体壳", "银河系外行星", "白矮星的固体表面"], answer: 1, explanation: "名称源自历史上的圆面外观，本质是演化晚期恒星抛射物。" },
        { question: "为何铁核持续聚变不能为恒星提供净能量？", options: ["铁没有质量", "铁附近原子核结合能每核子已接近最高", "铁不含光子", "铁会消灭引力"], answer: 1, explanation: "铁峰核素结合紧密，进一步聚变通常不能释放净能量，核心失去热压力支撑。" }
      ],
      quizEn: [
        { question: "What is a planetary nebula?", options: ["A planet-forming disk", "An ionized shell ejected by a low- to intermediate-mass star", "An extrasolar planet", "A white dwarf's solid surface"], answer: 1, explanation: "The historical name comes from a round appearance; physically it is late-stage stellar ejecta." },
        { question: "Why can continued iron-core fusion not supply net energy?", options: ["Iron has no mass", "Binding energy per nucleon is near its maximum around iron", "Iron contains no photons", "Iron removes gravity"], answer: 1, explanation: "Iron-peak nuclei are tightly bound, so further fusion generally yields no net energy and thermal support fails." }
      ],
      sources: ["Carroll & Ostlie, An Introduction to Modern Astrophysics", "OpenStax Astronomy", "NASA: Stellar Evolution"]
    },
    {
      id: "L24", level: "astrophysics", order: 8,
      title: "星际介质与恒星形成", titleEn: "The Interstellar Medium and Star Formation",
      duration: "30 分钟", durationEn: "30 min",
      summary: "认识气体、尘埃与多相星际介质，理解分子云坍缩、消光红化和原恒星反馈。",
      summaryEn: "Explore gas, dust, and the multiphase interstellar medium, including molecular-cloud collapse, extinction, reddening, and protostellar feedback.",
      objectives: ["区分发射、反射与吸收星云", "用金斯尺度说明坍缩条件", "解释尘埃消光与红化的区别"], objectivesEn: ["Distinguish emission, reflection, and dark nebulae", "Use the Jeans scale to describe collapse", "Differentiate dust extinction from reddening"],
      prerequisites: ["L18", "L23"],
      sections: {
        intuitive: ["恒星之间的空间不是绝对真空，极稀薄的气体与尘埃组成星际介质。猎户座大星云的辉光来自气体被年轻热星激发，而暗斑可能是尘埃挡住背景光。", "反射星云像雾气散射车灯，偏蓝常因尘埃对短波散射更强；发射星云则自身被激发发光。两者外观相似却对应不同辐射机制。"],
        standard: ["星际介质含冷分子云、原子气体、温热电离气体和热气体等多相成分。恒星形成主要在冷而致密的分子云核，尘埃同时参与屏蔽紫外辐射和冷却过程。", "简化的均匀球体金斯判据比较引力与热压力，λJ≈cS√[π/(Gρ)]。尺度或质量超过临界值时更易坍缩，湍流、磁场和旋转会修正实际条件。", "尘埃消光使总接收流量减少，红化指短波被削弱更多、颜色变红。两者常同时出现但概念不同；消光规律随波长和尘埃性质改变，不能直接套同一常数。"],
        advanced: ["分子云并非静止球体，观测显示超音速湍流、磁场和自引力共同塑造结构。金斯分析采用线性扰动和简化物态，只给出尺度直觉，不能预测每颗原恒星的精确质量。", "原恒星通过吸积盘、双极喷流、辐射与恒星风反馈周围云气，既可能驱散气体也可能触发局部压缩。观测嵌藏源常需红外和毫米波，避免只凭可见光不可见判定没有恒星形成。"]
      },
      sectionsEn: {
        intuitive: ["Interstellar space is not a perfect vacuum; tenuous gas and dust form the interstellar medium. Orion glows because young hot stars excite gas, while dark patches can be dust obscuring background light.", "A reflection nebula scatters starlight like fog around headlights, often blue because short wavelengths scatter more strongly. An emission nebula emits after excitation; similar appearance can hide different physics."],
        standard: ["The medium includes cold molecular clouds, atomic gas, warm ionized material, and hot phases. Star formation occurs mainly in cold dense molecular cores, with dust shielding ultraviolet radiation and aiding cooling.", "For a simplified uniform sphere, the Jeans scale compares gravity and pressure: λJ≈cS√[π/(Gρ)]. Larger scales favor collapse, while turbulence, magnetic fields, and rotation modify real thresholds.", "Extinction reduces total received flux, while reddening preferentially suppresses short wavelengths. They often occur together but are not synonyms; extinction curves vary with wavelength and dust properties."],
        advanced: ["Molecular clouds are not static spheres; supersonic turbulence, magnetic fields, and self-gravity shape them. Jeans analysis uses linear perturbations and simplified thermodynamics, providing scale intuition rather than exact protostellar masses.", "Protostars feedback through disks, bipolar jets, radiation, and winds, dispersing or locally compressing gas. Embedded sources often require infrared and millimeter observations; optical invisibility does not prove absent star formation."]
      },
      example: { question: "某星云在 B 波段消光 1.5 等、V 波段 1.0 等。它的颜色如何变化，能否说 V 波段流量未变？", solution: "B 比 V 衰减更多，B−V 增大 0.5 等，颜色变红。V 波段也有 1.0 等消光，流量变为原来的 10^(−0.4)=约 0.398，不能说未变。" },
      exampleEn: { question: "A nebula has extinction 1.5 mag in B and 1.0 mag in V. How does color change, and is V-band flux unchanged?", solution: "B is attenuated more, so B−V increases by 0.5 mag: the color reddens. V also suffers 1.0 mag extinction, leaving 10^(−0.4)≈0.398 of its flux, so it does change." },
      task: "比较同一恒星形成区的可见光与红外公开图像，标注暗尘带、反射区和发射区；用 B、V 消光计算一次颜色红化并说明波段限制。",
      taskEn: "Compare public optical and infrared images of one star-forming region, marking dust lanes, reflection, and emission. Calculate reddening from B- and V-band extinction and state band limitations.",
      termIds: ["interstellar-medium", "nebula", "emission-nebula", "molecular-cloud", "stellar-evolution", "newtons-law-gravitation"], labIds: ["spectrum", "evolution"],
      quiz: [
        { question: "红化与消光的关系是什么？", options: ["完全同义", "红化是短波衰减更强的颜色效应，消光描述流量削弱", "红化表示温度必下降", "消光只发生在太阳"], answer: 1, explanation: "消光可体现在总流量，红化描述波长选择性，两者相关但不同。" },
        { question: "冷分子云核为何常被红外和毫米波观测？", options: ["这些波段较能穿透尘埃并示踪冷物质", "它们能停止引力", "可见光不含能量", "所有分子只发可见光"], answer: 0, explanation: "较长波长受尘埃消光较小，并可探测冷气体和尘埃特征。" }
      ],
      quizEn: [
        { question: "How are reddening and extinction related?", options: ["They are identical", "Reddening is wavelength-selective color change, while extinction describes attenuation", "Reddening proves cooling", "Extinction occurs only at the Sun"], answer: 1, explanation: "Extinction affects received flux, whereas reddening describes wavelength selectivity; they are related but distinct." },
        { question: "Why observe cold molecular cores in infrared and millimeter light?", options: ["These bands penetrate dust better and trace cold material", "They stop gravity", "Visible light has no energy", "All molecules emit only visible light"], answer: 0, explanation: "Longer wavelengths suffer less dust extinction and reveal cold gas and dust diagnostics." }
      ],
      sources: ["Draine, Physics of the Interstellar and Intergalactic Medium", "OpenStax Astronomy", "NASA: Star Formation"]
    },
    {
      id: "L25", level: "university", order: 1,
      title: "矢量、微积分与量纲分析", titleEn: "Vectors, Calculus, and Dimensional Analysis",
      duration: "35 分钟", durationEn: "35 min",
      summary: "以轨道和辐射为例训练单位向量、导数、积分、泰勒近似与量纲检查。",
      summaryEn: "Practice unit vectors, derivatives, integrals, Taylor approximations, and dimensional checks through orbital and radiative examples.",
      objectives: ["用矢量表示天球方向和引力", "解释导数与积分的物理意义", "用量纲和极限检查公式"], objectivesEn: ["Represent sky directions and gravity with vectors", "Interpret derivatives and integrals physically", "Check equations with dimensions and limiting cases"],
      prerequisites: ["L20", "L21"],
      sections: {
        intuitive: ["位置不仅有大小还有方向，速度也是位置随时间的变化率。把斜抛或轨道运动分解为分量，不是改变物理，而是选择方便计算的坐标语言。", "微积分研究连续累积与变化：速度是位置的瞬时变化率，光度可以看成各表面元辐射的积分。量纲检查则像语法检查，不能证明结论正确，却能迅速排除许多错误。"],
        standard: ["位置 r(t) 的导数为 v=dr/dt，加速度 a=dv/dt。两天体方向的单位矢量 n=(cosδcosα, cosδsinα, sinδ)，角距可由 arccos(n₁·n₂) 求得。", "在均匀无限薄球壳外，引力等效于质量集中于中心；其积分结论为 F=−GMmr/r³。点积给投影，叉积给轴向量，如比角动量 h=r×v。", "小量 x 的泰勒展开 sinx=x−x³/6+…，其中 x 为弧度。量纲要求等式两边一致，如 GM/a³ 的量纲为 T⁻²，所以开普勒式需要 4π² 这类无量纲因子。"],
        advanced: ["坐标变换时矢量分量改变而矢量本身不变；赤经高赤纬奇点提醒我们应使用无奇异的三维矢量进行数值计算。球面微分弧长满足 ds²=dδ²+cos²δ dα²。", "数值舍入会影响 arccos 在极近方向上的精度，可用 atan2(|n₁×n₂|,n₁·n₂) 提高稳定性。教程采用欧几里得三维空间，强引力近域需换成相应时空几何。"]
      },
      sectionsEn: {
        intuitive: ["Position has magnitude and direction, and velocity is its time rate of change. Resolving motion into components changes only the computational language, not the physics.", "Calculus describes continuous change and accumulation: velocity is instantaneous positional change and luminosity can be a surface integral. Dimensional analysis is a grammar check that catches errors but cannot prove a result true."],
        standard: ["For position r(t), v=dr/dt and a=dv/dt. A direction vector is n=(cosδcosα,cosδsinα,sinδ), and angular separation follows from arccos(n₁·n₂).", "Outside a uniform spherical shell, gravity is equivalent to a central point mass: F=−GMmr/r³. Dot products project vectors, while cross products give axial vectors such as specific angular momentum h=r×v.", "For small x in radians, sinx=x−x³/6+…. Dimensions must match: GM/a³ has units T⁻², with a dimensionless factor such as 4π² completing Kepler's relation."],
        advanced: ["Vector components transform with coordinates while the vector remains invariant. Polar coordinate singularities favor three-dimensional numerical vectors. On a sphere, ds²=dδ²+cos²δ dα².", "Near zero separation, arccos loses numerical precision; atan2(|n₁×n₂|,n₁·n₂) is more stable. This lesson uses Euclidean space, whereas strong gravitational fields require relativistic geometry."]
      },
      example: { question: "两方向矢量 n₁=(1,0,0)、n₂=(0,1,0)，求角距；再说明为何不能把 1° 直接放入 sinx≈x。", solution: "内积为零且均为单位矢量，所以 θ=90°。sinx≈x 要求弧度，1°=π/180≈0.017453 rad，近似值应为此弧度而非数字 1。" },
      exampleEn: { question: "Find the separation between n₁=(1,0,0) and n₂=(0,1,0), and explain why 1° cannot directly enter sinx≈x.", solution: "Their dot product is zero and both are unit vectors, so θ=90°. The approximation requires radians: 1°=π/180≈0.017453 rad, not 1 rad." },
      task: "手写推导由开普勒第三定律两侧量纲确认 GM 的单位；编写一个小函数，用单位矢量内积计算两颗星角距并测试同方向与垂直方向。",
      taskEn: "Derive the units of G from Kepler's third law. Write a small function that computes angular separation from unit-vector dot products and test coincident and perpendicular directions.",
      termIds: ["vector", "derivative", "integral", "dimensional-analysis", "logarithm", "celestial-coordinates"], labIds: ["distance", "kepler"],
      quiz: [
        { question: "在天球上，cos²δ 因子为何进入赤经方向的微分弧长？", options: ["赤经圈在高赤纬收敛", "星光变红", "恒星更亮", "单位从小时变米"], answer: 0, explanation: "固定赤纬小圆的半径比例于 cosδ，故赤经位移的弧长含 cosδ。" },
        { question: "量纲一致能否保证物理公式一定正确？", options: ["一定", "不能，只能排除部分错误", "只在夜间可以", "只对整数成立"], answer: 1, explanation: "无量纲因子、符号和适用条件仍可能错误，量纲一致只是必要条件。" }
      ],
      quizEn: [
        { question: "Why does cos²δ enter the right-ascension part of spherical arc length?", options: ["Right-ascension circles converge at high declination", "Light reddens", "Stars brighten", "Hours become meters"], answer: 0, explanation: "Constant-declination circles scale with cosδ, so right-ascension arc length carries that factor." },
        { question: "Does dimensional consistency guarantee a physical formula is correct?", options: ["Always", "No; it only rules out some errors", "Only at night", "Only for integers"], answer: 1, explanation: "Dimensionless factors, signs, and assumptions may still be wrong; consistency is necessary, not sufficient." }
      ],
      sources: ["OpenStax University Physics", "Carroll & Ostlie, An Introduction to Modern Astrophysics", "Press et al., Numerical Recipes"]
    },
    {
      id: "L26", level: "university", order: 2,
      title: "经典力学与多体轨道", titleEn: "Classical Mechanics and Many-Body Orbits",
      duration: "38 分钟", durationEn: "38 min",
      summary: "从牛顿方程和守恒量推导二体轨道，再认识摄动、潮汐、数值积分与混沌。",
      summaryEn: "Derive two-body orbits from Newtonian equations and conservation laws, then address perturbations, tides, numerical integration, and chaos.",
      objectives: ["化二体问题为相对运动", "由能量和角动量解释轨道类型", "判断何时需要多体数值模型"], objectivesEn: ["Reduce two-body motion to relative motion", "Relate energy and angular momentum to orbit type", "Decide when many-body numerical models are needed"],
      prerequisites: ["L21", "L25"],
      sections: {
        intuitive: ["月亮并非单纯绕静止地球转，两者都绕质心运动。把相对位置作为变量后，二体问题仍能化成等效的一体问题，因此开普勒椭圆在特定条件下严格成立。", "轨道不是星球沿预定轨道被绳子拉着走，而是引力不断改变速度方向。切向速度太快可逃逸，能量和角动量共同决定轨道形状。"],
        standard: ["二体相对坐标 r=r₂−r₁ 满足 μr¨=−Gm₁m₂r/r³，μ=m₁m₂/(m₁+m₂) 为约化质量，也可写 r¨=−G(m₁+m₂)r/r³。", "孤立中心力下比角动量 h=r×v 守恒，轨道位于固定平面。比机械能 ε=v²/2−GM/r 与半长轴满足 ε=−GM/(2a)，其中 M=m₁+m₂。", "圆轨道 v=√(GM/r)，抛物线逃逸速度 vesc=√(2GM/r)。多体系统受相互引力、非球形引力、潮汐和辐射压力影响，二体轨道只代表现时吻切近似。"],
        advanced: ["二体轨道能量为负是椭圆、零为抛物线、正为双曲线；角动量为零是径向退化轨道，不能机械套普通椭圆图像。牛顿点质量模型还忽略广义相对论进动。", "多体引力系统通常无封闭解析解，长期演化可能对初值敏感。辛积分器适合某些哈密顿系统的长期轨道计算，但步长、近碰撞和耗散仍需专门处理。"]
      },
      sectionsEn: {
        intuitive: ["The Moon does not simply orbit a stationary Earth; both orbit their barycenter. Relative coordinates reduce the two-body problem to an equivalent one-body problem, making Keplerian conics exact under specified assumptions.", "An orbit is not a body pulled along a track by a string. Gravity continuously redirects velocity; energy and angular momentum determine shape and whether escape occurs."],
        standard: ["For r=r₂−r₁, μr¨=−Gm₁m₂r/r³ with reduced mass μ=m₁m₂/(m₁+m₂), equivalently r¨=−G(m₁+m₂)r/r³.", "Under an isolated central force, h=r×v is conserved and motion stays planar. Specific energy ε=v²/2−GM/r=−GM/(2a), with M=m₁+m₂.", "Circular speed is v=√(GM/r) and escape speed vesc=√(2GM/r). Many-body gravity, nonsphericity, tides, and radiation pressure make two-body elements only osculating approximations."],
        advanced: ["Negative, zero, and positive two-body energy give ellipses, parabolas, and hyperbolas. Zero angular momentum gives degenerate radial motion. The Newtonian point-mass model also omits relativistic precession.", "General many-body gravitational systems lack closed-form solutions and can be sensitive to initial conditions. Symplectic integrators suit some Hamiltonian systems, but timestep, close encounters, and dissipation require care."]
      },
      example: { question: "某圆轨道半径加倍、中心质量不变，圆轨道速度和周期各如何变化？", solution: "v∝r^(−1/2)，所以速度为原来的 1/√2。由 P²∝a³，半径加倍使周期为 2^(3/2)=2√2 倍。这里保持牛顿二体圆轨道假设。" },
      exampleEn: { question: "For a circular orbit whose radius doubles around fixed central mass, how do speed and period change?", solution: "Since v∝r^(−1/2), speed becomes 1/√2 of its original value. Since P²∝a³, period becomes 2^(3/2)=2√2 times longer under Newtonian two-body assumptions." },
      task: "在重力实验中以相同半径、不同切向速度发射试验粒子，分类椭圆、近抛物与双曲轨道；记录能量和角动量，再添加第三天体观察吻切要素变化。",
      taskEn: "Launch test particles at fixed radius with different tangential speeds in the gravity lab. Classify elliptical, nearly parabolic, and hyperbolic paths, record energy and angular momentum, then add a third body.",
      termIds: ["newtons-law-gravitation", "keplers-laws", "conservation-angular-momentum", "orbital-velocity", "escape-velocity", "vector"], labIds: ["gravity", "kepler"],
      quiz: [
        { question: "二体问题中比轨道能量 ε=−GM/(2a) 为负通常对应什么？", options: ["束缚椭圆轨道", "必为双曲线", "没有引力", "静止不动"], answer: 0, explanation: "负的总比能对应束缚轨道；零和正分别对应抛物与双曲情形。" },
        { question: "逃逸速度与同半径圆轨道速度之比是多少？", options: ["1/2", "1", "√2", "2"], answer: 2, explanation: "vesc=√(2GM/r)，vc=√(GM/r)，比值为 √2。" }
      ],
      quizEn: [
        { question: "What normally follows from negative ε=−GM/(2a) in a two-body orbit?", options: ["A bound elliptical orbit", "Necessarily a hyperbola", "No gravity", "No motion"], answer: 0, explanation: "Negative total specific energy denotes a bound orbit; zero and positive values correspond to parabolic and hyperbolic cases." },
        { question: "What is the ratio of escape speed to circular speed at the same radius?", options: ["1/2", "1", "√2", "2"], answer: 2, explanation: "vesc=√(2GM/r) and vc=√(GM/r), so the ratio is √2." }
      ],
      sources: ["OpenStax University Physics", "Murray & Dermott, Solar System Dynamics", "NASA: Orbital Mechanics"]
    },
    {
      id: "L27", level: "university", order: 3,
      title: "电磁学、偏振与辐射转移", titleEn: "Electromagnetism, Polarization, and Radiative Transfer",
      duration: "38 分钟", durationEn: "38 min",
      summary: "用麦克斯韦方程理解光的传播，介绍偏振、吸收发射和简化辐射转移方程。",
      summaryEn: "Use Maxwell's equations to understand light propagation, then introduce polarization, absorption, emission, and the simplified radiative-transfer equation.",
      objectives: ["说明电磁波的能量与偏振", "写出形式辐射转移方程", "解释光深对源函数观测的意义"], objectivesEn: ["Describe electromagnetic energy and polarization", "Write the formal radiative-transfer equation", "Explain what optical depth implies for observed source functions"],
      prerequisites: ["L18", "L25"],
      sections: {
        intuitive: ["光既携带能量也携带振动方向信息。偏振太阳镜选择某一方向电场分量，减少反射眩光；星际磁场中的尘埃也能让星光产生微弱偏振。", "光穿过大气的路程中会增加新发射也会因吸收散射而减少。‘看得多深’不是固定米数，而取决于光子在某波长被带走的难易。"],
        standard: ["真空中麦克斯韦方程给电磁波速 c=1/√(μ₀ε₀)，横波的电场、磁场与传播方向互相垂直。坡印廷矢量 S=E×B/μ₀ 描述能流密度。", "沿路径 s 的纯吸收发射方程为 dIλ/ds=−αλIλ+jλ。定义源函数 Sλ=jλ/αλ 和光深 dτλ=αλds，则 dIλ/dτλ=−Iλ+Sλ。", "若 Sλ 为常数，形式解 Iλ(τ)=Iλ(0)e^(−τ)+Sλ(1−e^(−τ))。τ≪1 较透明，τ≫1 出射强度趋近源函数；真实源函数随深度变化。"],
        advanced: ["斯托克斯参数 I、Q、U、V 描述偏振状态，仪器响应需用 Mueller 矩阵等校准。天体偏振可由散射、同步辐射或取向尘埃产生，不能简单等同于磁场方向而不做模型。", "简化方程忽略时间项和具体散射方向耦合，散射介质常需积分—微分方程处理。LTE 下 Sλ=Bλ(T)，NLTE 时不能直接用局部温度普朗克函数代替源函数。"]
      },
      sectionsEn: {
        intuitive: ["Light carries energy and directional field information. Polarizing sunglasses select electric-field orientation to reduce glare; magnetically aligned interstellar dust can also weakly polarize starlight.", "Radiation gains emission and loses photons through absorption and scattering along a path. Visible depth is not a fixed length but depends on how readily photons are removed at each wavelength."],
        standard: ["Maxwell's equations give vacuum speed c=1/√(μ₀ε₀). Electric and magnetic fields are transverse to propagation, and the Poynting vector S=E×B/μ₀ describes energy flux density.", "For absorption and emission along s, dIλ/ds=−αλIλ+jλ. With Sλ=jλ/αλ and dτλ=αλds, dIλ/dτλ=−Iλ+Sλ.", "For constant Sλ, Iλ(τ)=Iλ(0)e^(−τ)+Sλ(1−e^(−τ)). At τ≪1 the medium is transparent; at τ≫1 emergent intensity approaches the source function, which generally varies in reality."],
        advanced: ["Stokes I, Q, U, V describe polarization and require instrumental calibration such as Mueller matrices. Scattering, synchrotron emission, and aligned dust produce polarization; field direction cannot be assigned without a model.", "The simplified equation omits time dependence and angular scattering coupling, which generally requires an integro-differential treatment. In LTE, Sλ=Bλ(T); in NLTE, the local Planck function is not generally the source function."]
      },
      example: { question: "常数源函数 S=10、入射 I(0)=2，求 τ=ln2 时出射 I。", solution: "e^(−τ)=1/2，I=2×1/2+10×(1−1/2)=1+5=6。强度单位与源函数保持一致，例如 W m⁻² sr⁻¹ nm⁻¹。" },
      exampleEn: { question: "For constant source function S=10 and incident I(0)=2, find emergent I at τ=ln2.", solution: "e^(−τ)=1/2, so I=2×1/2+10×(1−1/2)=6. Intensity and source function share units such as W m⁻² sr⁻¹ nm⁻¹." },
      task: "用两片偏振片验证透射光强随夹角变化，并记录非理想漏光；再数值绘制常数源函数下 τ=0.01、1、5 的出射强度。",
      taskEn: "Use two polarizers to test transmitted intensity versus angle and record nonideal leakage. Then numerically plot emergent intensity for a constant source function at τ=0.01, 1, and 5.",
      termIds: ["photon", "blackbody", "doppler-effect", "interstellar-medium", "signal-to-noise"], labIds: ["spectrum"],
      quiz: [
        { question: "光深 τ≫1 通常表示什么？", options: ["介质几乎透明", "光子难以直接穿过，出射更依赖近表面源函数", "波长为零", "温度必为零"], answer: 1, explanation: "大光深意味着强吸收或散射，光子经多次相互作用，难以保留深处原始信息。" },
        { question: "坡印廷矢量描述什么？", options: ["恒星年龄", "电磁波能流密度方向与大小", "天球赤经", "核反应质量"], answer: 1, explanation: "S=E×B/μ₀ 是真空电磁能流密度矢量。" }
      ],
      quizEn: [
        { question: "What does optical depth τ≫1 usually imply?", options: ["Near-perfect transparency", "Photons struggle to pass directly and emergent radiation depends on near-surface sources", "Zero wavelength", "Zero temperature"], answer: 1, explanation: "Large optical depth means strong absorption or scattering and repeated interactions, obscuring direct information from depth." },
        { question: "What does the Poynting vector describe?", options: ["Stellar age", "Direction and magnitude of electromagnetic energy flux", "Celestial right ascension", "Nuclear-reaction mass"], answer: 1, explanation: "S=E×B/μ₀ is the electromagnetic energy-flux-density vector in vacuum." }
      ],
      sources: ["Griffiths, Introduction to Electrodynamics", "Rybicki & Lightman, Radiative Processes in Astrophysics", "Chandrasekhar, Radiative Transfer"]
    },
    {
      id: "L28", level: "university", order: 4,
      title: "热力学与统计物理的恒星应用", titleEn: "Thermal and Statistical Physics for Stars",
      duration: "40 分钟", durationEn: "40 min",
      summary: "连接微观速度分布、状态方程、熵和麦克斯韦—玻尔兹曼统计，理解恒星压力与电离激发。",
      summaryEn: "Connect microscopic velocity distributions, equations of state, entropy, and Maxwell–Boltzmann statistics to stellar pressure, ionization, and excitation.",
      objectives: ["推导理想气体压强的微观含义", "使用萨哈方程说明电离趋势", "区分热平衡、局部热平衡与非平衡"], objectivesEn: ["Connect ideal-gas pressure to microscopic motion", "Use the Saha equation for ionization trends", "Distinguish thermodynamic equilibrium, LTE, and non-equilibrium"],
      prerequisites: ["L17", "L25"],
      sections: {
        intuitive: ["气体压强来自无数粒子碰撞器壁。同样密度下，温度越高粒子平均动能越大；同样温度下，轻粒子通常运动更快。恒星内部压力因此既看密度也看温度和成分。", "‘温度很高却密度很低’在星云里很常见。每个粒子的能量可以很高，但单位体积总热量未必大；光谱还取决于碰撞是否足够频繁。"],
        standard: ["单原子理想气体满足 P=nkT，平均平动动能 ⟨K⟩=3kT/2。完全电离等离子体需计电子和离子总粒子数，因此平均分子量随电离改变。", "麦克斯韦—玻尔兹曼分布给平衡态经典粒子的速度分布。萨哈方程描述给定 T、电子密度下相邻电离态布居，电离能、配分函数与 ne 都重要，不能只凭 T 判断。", "热力学第一定律 dU=δQ−PdV（采用对外做功约定）连接热量、内能和膨胀。绝热恒星对流元满足特定熵近似，真实辐射与混合会改变温度梯度。"],
        advanced: ["LTE 假设局部微观布居由单一温度和 Saha、Boltzmann、Maxwell 关系描述，但允许大尺度梯度。稀薄星云辐射过程可胜过碰撞，形成非局部热平衡，不能只用气体动力温度解释所有谱线。", "高密度或低温下量子统计不可忽略，电子遵循费米—狄拉克分布并产生简并压；相对论简并和非理想相互作用会修改状态方程。本课理想气体与经典统计仅是适用域内近似。"]
      },
      sectionsEn: {
        intuitive: ["Gas pressure arises from countless particle impacts. At fixed density, higher temperature means greater average kinetic energy; at fixed temperature, lighter particles generally move faster. Pressure therefore depends on density, temperature, and composition.", "A nebula can have high temperature but very low density. Individual particles may be energetic while total heat per volume is modest, and spectra also depend on collision frequency."],
        standard: ["A monatomic ideal gas obeys P=nkT and ⟨K⟩=3kT/2. Fully ionized plasma counts both electrons and ions, so mean particle mass changes with ionization.", "Maxwell–Boltzmann statistics describe equilibrium classical velocities. The Saha equation gives adjacent ionization populations as functions of T and electron density, involving ionization energy and partition functions, not temperature alone.", "With work done by the gas, dU=δQ−PdV. Adiabatic convective elements approximately conserve entropy, while radiation and mixing alter actual temperature gradients."],
        advanced: ["LTE assumes local level populations follow a single temperature through Saha, Boltzmann, and Maxwell relations while allowing large-scale gradients. In tenuous nebulae, radiation can dominate collisions and produce NLTE populations.", "At high density or low temperature, quantum statistics matter. Electrons follow Fermi–Dirac statistics and produce degeneracy pressure; relativistic degeneracy and nonideal interactions modify the equation of state beyond this lesson's ideal approximation."]
      },
      example: { question: "理想气体在等温压缩到原体积一半且粒子数不变时，压强如何变？平均平动动能如何变？", solution: "等温下 P=nkT=NkT/V，体积减半使 n 加倍，压强变两倍。平均平动动能 3kT/2 只由 T 决定，因此不变。" },
      exampleEn: { question: "An ideal gas is isothermally compressed to half its volume at fixed particle number. How do pressure and mean translational kinetic energy change?", solution: "With P=nkT=NkT/V, halving V doubles n and pressure. Mean translational energy 3kT/2 depends only on T and remains unchanged." },
      task: "用数值脚本绘制同温下两种质量粒子的 Maxwell 速度分布，再改变温度比较；解释哪条曲线更适合电子简并区为何不能继续套经典模型。",
      taskEn: "Plot Maxwell speed distributions for two particle masses at fixed temperature, then vary temperature. Explain where electron degeneracy invalidates the classical model and why.",
      termIds: ["blackbody", "quantum-energy-level", "degeneracy-pressure", "measurement-uncertainty", "main-sequence"], labIds: ["spectrum", "evolution"],
      quiz: [
        { question: "理想气体等温、粒子数不变而体积减半时，压强如何变？", options: ["减半", "不变", "加倍", "四倍"], answer: 2, explanation: "P=NkT/V，T 和 N 固定时压强与体积成反比。" },
        { question: "稀薄星云为何可能偏离 LTE？", options: ["没有任何辐射", "碰撞不足以主导能级布居，辐射过程很重要", "温度必为零", "所有粒子静止"], answer: 1, explanation: "LTE 需碰撞等过程维持局部平衡，低密度下辐射激发与退激发可主导。" }
      ],
      quizEn: [
        { question: "For fixed N and T, how does ideal-gas pressure change when volume halves?", options: ["Halves", "Unchanged", "Doubles", "Quadruples"], answer: 2, explanation: "With P=NkT/V, pressure is inversely proportional to volume at fixed N and T." },
        { question: "Why can a tenuous nebula depart from LTE?", options: ["It has no radiation", "Collisions do not dominate populations and radiative processes matter", "Temperature must be zero", "All particles are stationary"], answer: 1, explanation: "LTE requires collisions and related processes to maintain local equilibrium; at low density, radiative excitation and de-excitation can dominate." }
      ],
      sources: ["OpenStax University Physics", "Schroeder, An Introduction to Thermal Physics", "Carroll & Ostlie, An Introduction to Modern Astrophysics"]
    },
    {
      id: "L29", level: "university", order: 5,
      title: "量子力学与原子光谱", titleEn: "Quantum Mechanics and Atomic Spectra",
      duration: "40 分钟", durationEn: "40 min",
      summary: "从薛定谔方程、能级和选择定则解释谱线，并联系精细结构、塞曼效应与恒星光谱。",
      summaryEn: "Explain spectral lines through the Schrödinger equation, energy levels, and selection rules, then connect fine structure and the Zeeman effect to stellar spectra.",
      objectives: ["解释束缚态能级量子化", "区分跃迁能量与谱线宽度", "说明磁场和精细结构如何分裂谱线"], objectivesEn: ["Explain quantized bound-state energies", "Distinguish transition energy from line width", "Explain magnetic and fine-structure line splitting"],
      prerequisites: ["L18", "L27"],
      sections: {
        intuitive: ["原子中的电子不像小行星任意选择轨道半径，束缚体系的边界条件只允许某些稳定状态。电子在能级间跃迁时吸收或发射与能量差对应的光子。", "同一波长的谱线并不意味着所有原子完全同一时刻发光，也不表示谱线数学上零宽。有限寿命、碰撞和热运动都会把能量差展宽成轮廓。"],
        standard: ["非相对论定态薛定谔方程 Ĥψ=Eψ，氢样离子在忽略修正时 En=−13.6 eV·Z²/n²。跃迁光子满足 hν=|Ei−Ef|，真实原子多电子相互作用使能级更复杂。", "电偶极选择定则约束允许跃迁，例如常见情况下 Δl=±1；禁戒跃迁不是绝对不可能，而是通过更高阶过程以很低概率发生，在低密度星云中反而可形成强线。", "自旋—轨道耦合产生精细结构，外磁场通过塞曼效应分裂能级。偏振和分裂间距可诊断恒星磁场，但需考虑 Landé g 因子与仪器分辨率。"],
        advanced: ["量子态由波函数或更一般密度矩阵描述，测量结果的概率由 Born 规则给出。本课单电子中心势模型没有包含电子关联、量子电动力学和相对论修正，不能用于所有精密谱线。", "自然线宽与激发态寿命由能量—时间不确定关系相关，不应解释成一次测量‘没有足够时间所以仪器不准’。碰撞致宽依赖扰动粒子密度和相互作用，轮廓 Voigt 函数常结合高斯与洛伦兹成分。"]
      },
      sectionsEn: {
        intuitive: ["Bound electrons do not behave like tiny planets with arbitrary orbital radii; boundary conditions permit only certain stationary states. Transitions absorb or emit photons matching energy differences.", "A shared line wavelength does not imply synchronized emission or mathematically zero linewidth. Finite lifetimes, collisions, and thermal motion broaden energy differences into profiles."],
        standard: ["The nonrelativistic stationary Schrödinger equation is Ĥψ=Eψ. Neglecting corrections, hydrogen-like ions have En=−13.6 eV·Z²/n² and hν=|Ei−Ef|. Multi-electron interactions complicate real atoms.", "Electric-dipole selection rules constrain allowed transitions, commonly Δl=±1. Forbidden transitions are not absolutely impossible but occur through slower higher-order processes and can become strong in low-density nebulae.", "Spin–orbit coupling produces fine structure and magnetic fields produce Zeeman splitting. Polarization and splitting diagnose stellar magnetic fields but require Landé g factors and instrumental resolution."],
        advanced: ["Quantum states use wavefunctions or density matrices, with measurement probabilities from the Born rule. The one-electron central-potential model omits electron correlation, quantum electrodynamics, and relativistic corrections needed for some precise lines.", "Natural linewidth relates excited-state lifetime to energy–time uncertainty, not merely insufficient measurement time. Collisional broadening depends on perturbers and interactions, and Voigt profiles combine Gaussian and Lorentzian components."]
      },
      example: { question: "氢原子从 n=2 到 n=1 跃迁，忽略修正，求光子能量和波长。", solution: "ΔE=13.6×(1−1/4)=10.2 eV。λ=hc/ΔE≈1240 eV·nm/10.2 eV≈121.6 nm，对应莱曼 α 紫外谱线。" },
      exampleEn: { question: "For hydrogen n=2 to n=1, neglect corrections and find photon energy and wavelength.", solution: "ΔE=13.6×(1−1/4)=10.2 eV. λ=hc/ΔE≈1240 eV·nm/10.2 eV≈121.6 nm, the ultraviolet Lyman-alpha line." },
      task: "计算氢原子 n=3 到 n=2 的巴耳末 α 波长，再查 NIST 精确值；列出课堂库仑模型未包含的至少两种修正。",
      taskEn: "Calculate hydrogen Balmer-alpha wavelength for n=3 to n=2 and compare with the precise NIST value. Identify at least two corrections omitted by the classroom Coulomb model.",
      termIds: ["quantum-energy-level", "photon", "uncertainty-principle", "pauli-exclusion", "spectral-type"], labIds: ["spectrum"],
      quiz: [
        { question: "氢样离子基态能量绝对值随核电荷 Z 如何变？", options: ["与 Z 无关", "比例于 Z", "比例于 Z²", "比例于 1/Z²"], answer: 2, explanation: "En=−13.6 eV·Z²/n²，束缚能绝对值随 Z² 增长。" },
        { question: "‘禁戒线’最准确的理解是什么？", options: ["任何条件下绝不可能发生", "电偶极近似下不允许，但可通过低概率高阶过程发生", "只存在于黑洞", "波长不可测量"], answer: 1, explanation: "禁戒是特定选择定则下的称呼，在天体低密度环境中可有可测强度。" }
      ],
      quizEn: [
        { question: "How does hydrogen-like ground-state binding energy scale with nuclear charge Z?", options: ["Independent of Z", "Proportional to Z", "Proportional to Z²", "Proportional to 1/Z²"], answer: 2, explanation: "En=−13.6 eV·Z²/n², so binding-energy magnitude scales as Z²." },
        { question: "What is the best interpretation of a forbidden line?", options: ["Absolutely impossible under all conditions", "Electric-dipole forbidden but possible through slower higher-order processes", "Found only in black holes", "Of unmeasurable wavelength"], answer: 1, explanation: "Forbidden refers to specific selection rules; in low-density astronomical gas, such lines can become measurable and strong." }
      ],
      sources: ["Griffiths & Schroeter, Introduction to Quantum Mechanics", "NIST Atomic Spectra Database", "Rybicki & Lightman, Radiative Processes in Astrophysics"]
    },
    {
      id: "L30", level: "university", order: 6,
      title: "计算天文与数值误差", titleEn: "Computational Astronomy and Numerical Error",
      duration: "42 分钟", durationEn: "42 min",
      summary: "以轨道积分、网格模型和统计拟合为例，掌握离散化、收敛测试、误差与可复现计算。",
      summaryEn: "Use orbit integration, grid models, and statistical fitting to learn discretization, convergence tests, errors, and reproducible computing.",
      objectives: ["比较显式欧拉与更稳定积分器", "通过步长减半验证收敛", "区分截断、舍入和模型误差"], objectivesEn: ["Compare explicit Euler with more stable integrators", "Verify convergence by step refinement", "Distinguish truncation, rounding, and model error"],
      prerequisites: ["L26", "L28"],
      sections: {
        intuitive: ["计算机不能储存所有连续时刻，只能把轨道分成有限步。步子太大就像用几段直线画圆，形状会扭曲；步子太小又会积累舍入误差并耗费时间。", "代码画出漂亮轨道并不证明物理正确。解析解、守恒量、极限情况和不同算法是独立检查，随机模拟也需要固定种子和报告抽样不确定性。"],
        standard: ["显式欧拉用 yn+1=yn+hf(tn,yn)，局部截断误差通常 O(h²)、全局 O(h)，但不适合长期保持轨道能量。Velocity Verlet、Runge–Kutta 或辛积分器应按问题选择。", "数值积分需测试步长收敛：比较 h、h/2、h/4 的轨道位置和守恒量，而非仅增加绘图点数。浮点数有限精度会导致舍入，近乎相等数相减还可能灾难性抵消。", "最小二乘拟合在误差独立高斯且模型适当时有清晰统计含义。参数误差来自数据噪声和模型，还需检查残差、协方差、初值依赖与局部极小。"],
        advanced: ["辛方法长期约束哈密顿系统能量漂移，但不等于每步都最精确，也不能自动处理耗散和强近碰撞。自适应步长提高近拱点解析，却需保持时间对称性或选择适当算法。", "Monte Carlo 误差常随样本数 N 以 1/√N 下降，与模型系统误差不同。可复现研究需保存代码版本、依赖、输入数据、单位和随机种子，避免仅发布最终图片。"]
      },
      sectionsEn: {
        intuitive: ["Computers sample continuous time in finite steps. Large steps approximate a circle with a few lines and distort it; extremely small steps add rounding and cost.", "An attractive plotted orbit does not prove correct physics. Analytic solutions, conserved quantities, limiting cases, and alternative algorithms provide independent tests, while simulations require seeds and sampling uncertainties."],
        standard: ["Explicit Euler uses yn+1=yn+hf(tn,yn), generally local truncation O(h²) and global O(h), but poorly preserves orbital energy. Velocity Verlet, Runge–Kutta, or symplectic methods suit different problems.", "Test convergence by comparing h, h/2, and h/4 positions and invariants, not by adding plot points. Finite floating-point precision creates rounding, and subtraction of nearly equal values can cause catastrophic cancellation.", "Least squares has clear statistical meaning for independent Gaussian errors and an appropriate model. Parameter uncertainty also depends on model, residuals, covariance, initialization, and local minima."],
        advanced: ["Symplectic methods limit long-term Hamiltonian energy drift but need not minimize each local error or automatically handle dissipation and close encounters. Adaptive steps resolve periapsis but require suitable time-symmetric algorithms.", "Monte Carlo error often falls as 1/√N and differs from model systematics. Reproducibility requires code versions, dependencies, inputs, units, and random seeds, not only final figures."]
      },
      example: { question: "某方法全局截断误差为 O(h²)，步长减半在其他条件不变时，渐近误差约变多少？这与模型错误有何区别？", solution: "误差比例约 (1/2)²=1/4，即缩为四分之一。截断误差来自离散近似，可随步长减小；若引力公式或物理模型本身错误，减半步长不会修复。" },
      exampleEn: { question: "A method has global truncation error O(h²). Asymptotically, how does error change when h halves, and how does this differ from model error?", solution: "The error scales by about (1/2)²=1/4. Truncation error comes from discretization and decreases with refinement; an incorrect force law or physical model is not repaired by smaller steps." },
      task: "实现圆轨道的显式欧拉和 velocity Verlet 积分，运行一百周期并比较半径、能量和步长收敛；保存代码版本、初值、单位与随机种子。",
      taskEn: "Implement circular-orbit integration with explicit Euler and velocity Verlet for one hundred periods. Compare radius, energy, and step convergence, preserving code version, initial conditions, units, and seed.",
      termIds: ["derivative", "integral", "measurement-uncertainty", "logarithm", "keplers-laws"], labIds: ["kepler", "gravity"],
      quiz: [
        { question: "步长减半测试最主要能检查什么？", options: ["所有物理定律必正确", "数值离散是否趋于收敛", "望远镜口径", "恒星真实颜色"], answer: 1, explanation: "步长细化可评估离散误差和实现稳定性，不能证明物理模型无误。" },
        { question: "Monte Carlo 样本增至四倍时，理想统计误差通常变为？", options: ["一半", "四分之一", "两倍", "不变"], answer: 0, explanation: "随机抽样误差常按 1/√N，N 变四倍时误差减半。" }
      ],
      quizEn: [
        { question: "What does step-halving primarily test?", options: ["Every physical law is correct", "Numerical discretization convergence", "Telescope aperture", "True stellar color"], answer: 1, explanation: "Step refinement tests discretization error and implementation stability, not the correctness of the physical model." },
        { question: "If ideal Monte Carlo sample size quadruples, what usually happens to statistical error?", options: ["Halves", "Quarters", "Doubles", "Unchanged"], answer: 0, explanation: "Sampling error often scales as 1/√N, so four times the samples halves it." }
      ],
      sources: ["Press et al., Numerical Recipes", "Hairer, Lubich & Wanner, Geometric Numerical Integration", "NASA ADS computational astronomy literature"]
    },
    {
      id: "L31", level: "university", order: 7,
      title: "观测设计、统计推断与系统误差", titleEn: "Observing Design, Statistical Inference, and Systematics",
      duration: "42 分钟", durationEn: "42 min",
      summary: "从科学问题反推采样、信噪比和定标，用似然、先验与误差预算避免把相关波动当发现。",
      summaryEn: "Derive sampling, signal-to-noise, and calibration from a scientific question, using likelihoods, priors, and error budgets to avoid false discoveries.",
      objectives: ["设计满足分辨率和采样的观测", "构建光子与读出噪声预算", "区分统计显著性和系统可靠性"], objectivesEn: ["Design observations for resolution and sampling", "Build photon and read-noise budgets", "Distinguish statistical significance from systematic reliability"],
      prerequisites: ["L16", "L30"],
      sections: {
        intuitive: ["发现不是图像里最亮的一个尖峰，而是数据、仪器和替代解释共同检验后的结论。若每次调参都挑最像信号的图，就会产生选择偏差。", "更多曝光通常提高随机信噪比，但平场错误、未知消光和仪器漂移不会自动平均掉。误差棒很小可能只表示模型没纳入真正的误差源。"],
        standard: ["点源在背景与读出噪声下的简化 CCD 方程 SNR = N*/√(N*+npix(NS+ND+NR²))，N 为电子数；实际还需暗电流、增益和定标项。", "空间采样应匹配 PSF，时间采样应覆盖预期变化并避免 aliasing。周期搜索要报告试验次数，因为扫描越多独立频率，偶然高峰的假警概率越高。", "似然 p(data|model) 描述给定模型下数据概率，贝叶斯后验 p(model|data)∝p(data|model)p(model)。先验必须明示，不能把似然直接当模型为真的概率。"],
        advanced: ["多重比较、数据驱动阈值和发表偏差会使名义 σ 数不再对应普通高斯尾概率。发现需保留完整分析决策、独立数据验证和注入—恢复测试，评估选择效应。", "系统误差可通过标准星、交叉仪器、控制场和盲分析限制。协方差矩阵表达参数相关，不应只报彼此独立误差；若模型错误，增加统计样本不会消除偏差。"]
      },
      sectionsEn: {
        intuitive: ["A discovery is not the brightest spike but a conclusion tested against data, instrument behavior, and alternatives. Repeatedly tuning parameters to select the most signal-like plot creates selection bias.", "More exposure improves random SNR but does not average away bad flats, unknown extinction, or drift. Tiny error bars may indicate omitted systematics rather than high certainty."],
        standard: ["A simplified CCD equation is SNR=N*/√(N*+npix(NS+ND+NR²)), with electron counts N; real budgets add calibration and gain details.", "Spatial sampling should match the PSF and temporal sampling should cover variability while avoiding aliasing. Period searches must report trials because more independent frequencies raise false-alarm probability.", "Likelihood p(data|model) gives data probability under a model; posterior p(model|data)∝p(data|model)p(model). Priors must be explicit, and likelihood is not the probability the model is true."],
        advanced: ["Multiple comparisons, data-driven thresholds, and publication bias invalidate naive Gaussian-tail sigma meanings. Discoveries need preserved decisions, independent validation, and injection–recovery tests for selection effects.", "Systematics are constrained with standards, cross-instruments, control fields, and blinding. Covariance matrices express parameter correlations; larger samples do not remove bias from an incorrect model."]
      },
      example: { question: "理想背景限下 N*=10000 电子、总方差也为 10000，SNR 为多少？若目标信号增至四倍且仍背景限，SNR 是否也必四倍？", solution: "SNR=10000/√10000=100。背景限且背景固定时，信号大增后散粒噪声也变化，不能笼统说四倍；仅在完全读出噪声限且噪声固定时信号四倍才使 SNR 四倍。" },
      exampleEn: { question: "If N*=10000 electrons and total variance is 10000, find SNR. Does quadrupling signal always quadruple SNR in a background-limited case?", solution: "SNR=10000/√10000=100. With fixed background, stronger signal also changes shot noise, so no universal fourfold gain follows. Fourfold SNR applies only in a fixed-noise limit such as ideal read-noise domination." },
      task: "为一颗预计周期 5 天的凌星设计 30 夜采样，模拟曝光和读出噪声，扫描周期并用注入—恢复估计检出率；报告试验范围和缺失数据。",
      taskEn: "Design 30 nights of sampling for a five-day transit, simulate photon and read noise, scan periods, and estimate recovery by injection tests. Report the trial range and gaps.",
      termIds: ["signal-to-noise", "measurement-uncertainty", "angular-resolution", "exposure-time", "dynamic-range", "exoplanet"], labIds: ["magnitude", "telescope"],
      quiz: [
        { question: "扫描更多独立频率却使用同一峰值阈值，偶然高峰概率通常如何？", options: ["升高", "降低", "严格不变", "变为零"], answer: 0, explanation: "更多试验增加至少一次随机超阈值的机会，需做假警概率或多重比较校正。" },
        { question: "贝叶斯公式中先验的作用是什么？", options: ["替代全部数据", "表达数据前对模型或参数的认识并影响后验", "保证模型为真", "消除系统误差"], answer: 1, explanation: "先验与似然结合形成后验，应透明选择并做敏感性检查。" }
      ],
      quizEn: [
        { question: "When scanning more independent frequencies at the same peak threshold, what happens to the chance of a spurious high peak?", options: ["Increases", "Decreases", "Stays exactly constant", "Becomes zero"], answer: 0, explanation: "More trials increase the chance of at least one threshold crossing, requiring false-alarm or multiple-comparison treatment." },
        { question: "What does a Bayesian prior do?", options: ["Replaces all data", "Expresses pre-data knowledge and shapes the posterior", "Guarantees truth", "Removes systematics"], answer: 1, explanation: "A prior combines with likelihood to form the posterior and should be explicit and tested for sensitivity." }
      ],
      sources: ["Howell, Handbook of CCD Astronomy", "Sivia & Skilling, Data Analysis: A Bayesian Tutorial", "VanderPlas, Understanding the Lomb–Scargle Periodogram"]
    },
    {
      id: "L32", level: "university", order: 8,
      title: "恒星结构与数值模型", titleEn: "Stellar Structure and Numerical Models",
      duration: "45 分钟", durationEn: "45 min",
      summary: "联立流体静力学、质量连续性、能量守恒与输运方程，理解边界条件、对流和模型校准。",
      summaryEn: "Couple hydrostatic equilibrium, mass continuity, energy conservation, and transport equations with boundary conditions, convection, and model calibration.",
      objectives: ["写出恒星结构四个基本方程", "比较辐射与对流输运", "解释模型如何同观测约束比较"], objectivesEn: ["Write the four basic stellar-structure equations", "Compare radiative and convective transport", "Compare models with observational constraints"],
      prerequisites: ["L22", "L28", "L30"],
      sections: {
        intuitive: ["恒星不是均匀火球。每向外一薄层，上面剩余物质的重量减少，压力也随之下降；局部产能、导能和不透明度决定温度怎样向内升高。", "对流像沸水翻卷，辐射扩散像能量在拥挤人群中逐步传递。哪一种占优，要看温度梯度和物质对扰动的响应，而不是按恒星颜色直接决定。"],
        standard: ["球对称稳态下 dP/dr=−Gmρ/r²，dm/dr=4πr²ρ，dLr/dr=4πr²ρε，其中 ε 为单位质量净产能率；质量坐标可简化某些数值处理。", "辐射扩散近似 dT/dr=−3κρLr/(16πacr²T³)，κ 为不透明度，a 为辐射常数。若绝热温度梯度小于实际辐射梯度，则发生对流不稳定，需 MLT 等模型估计输运。", "状态方程 P(ρ,T,composition)、产能率 ε、κ 与边界条件闭合方程。中心 m=0、Lr=0，光子球附近需与大气模型衔接，不能在表面简单令 T=P=0 作为普适精确条件。"],
        advanced: ["混合长理论以单一特征长度等参数近似湍流对流，不是完整流体模拟。对流超射、半对流、自转混合和磁场仍存在模型不确定性，星震学可提供内部独立约束。", "一维恒星演化代码沿质量网格和时间步迭代求解，守恒性、网格收敛和核反应网都需检验。模型拟合同一 Teff、L 不代表内部唯一确定，需更多观测量减少简并。"]
      },
      sectionsEn: {
        intuitive: ["A star is not a uniform fireball. Pressure falls outward as less overlying material remains, while local energy generation, transport, and opacity determine how temperature rises inward.", "Convection resembles boiling motion and radiative diffusion resembles energy handed through a crowd. The dominant mechanism depends on gradients and buoyancy response, not simply surface color."],
        standard: ["For spherical steady state, dP/dr=−Gmρ/r², dm/dr=4πr²ρ, and dLr/dr=4πr²ρε, where ε is net energy per mass per time. Mass coordinates can simplify numerical work.", "Radiative diffusion gives dT/dr=−3κρLr/(16πacr²T³). If the radiative gradient exceeds the adiabatic gradient, convection is unstable and models such as mixing-length theory estimate transport.", "An equation of state P(ρ,T,composition), ε, κ, and boundary conditions close the system. At the center m=Lr=0; near the photosphere an atmospheric boundary is needed rather than universally setting T=P=0."],
        advanced: ["Mixing-length theory approximates turbulent convection with a characteristic length and is not a full fluid simulation. Overshoot, semiconvection, rotation, and magnetic fields remain uncertain, while asteroseismology probes interiors.", "One-dimensional evolution codes iterate coupled equations over mass grids and time. Conservation, grid convergence, and nuclear networks require tests; fitting Teff and L alone does not uniquely determine interiors."]
      },
      example: { question: "在恒星内部某处 m=2×10³⁰ kg、r=7×10⁸ m、ρ=1×10⁵ kg/m³，估计 dP/dr 的量级和符号。", solution: "dP/dr=−Gmρ/r²≈−6.674×10⁻¹¹×2×10³⁰×10⁵/(4.9×10¹⁷)≈−2.7×10¹³ Pa/m。负号表示压力随半径向外下降，这是粗略局部值。" },
      exampleEn: { question: "At m=2×10³⁰ kg, r=7×10⁸ m, and ρ=1×10⁵ kg/m³, estimate the magnitude and sign of dP/dr.", solution: "dP/dr=−Gmρ/r²≈−6.674×10⁻¹¹×2×10³⁰×10⁵/(4.9×10¹⁷)≈−2.7×10¹³ Pa/m. The negative sign means pressure decreases outward; this is a local estimate." },
      task: "用给定一维模型输出检查 dP/dr 的符号和中心边界，分别改变不透明度与混合长参数，比较半径、Teff 和 L 的变化并做网格收敛测试。",
      taskEn: "Inspect dP/dr and central boundaries in a supplied one-dimensional model. Vary opacity and mixing length, compare radius, Teff, and L, and conduct a grid-convergence test.",
      termIds: ["main-sequence", "stellar-evolution", "nuclear-fusion", "luminosity", "degeneracy-pressure", "derivative"], labIds: ["evolution", "hr"],
      quiz: [
        { question: "流体静力学平衡中 dP/dr 为什么通常为负？", options: ["压力向外下降以支撑上方物质重量", "外部温度必为零", "半径没有单位", "恒星不自转"], answer: 0, explanation: "压力梯度向内指向提供向外的净压力，以平衡引力，故压力随 r 增大而减小。" },
        { question: "混合长理论最恰当的表述是什么？", options: ["完整三维湍流解", "参数化的对流传热近似", "测量星等的方法", "证明所有恒星模型唯一"], answer: 1, explanation: "MLT 用特征长度等参数近似对流，存在超射和几何等不确定性。" }
      ],
      quizEn: [
        { question: "Why is dP/dr generally negative in hydrostatic equilibrium?", options: ["Outward-decreasing pressure supports overlying weight", "Outside temperature must be zero", "Radius has no units", "Stars never rotate"], answer: 0, explanation: "Pressure decreasing with radius creates outward net pressure force balancing gravity." },
        { question: "What best describes mixing-length theory?", options: ["A complete three-dimensional turbulence solution", "A parameterized convective-transport approximation", "A magnitude measurement", "Proof that every stellar model is unique"], answer: 1, explanation: "MLT approximates convection with a characteristic length and leaves uncertainties such as overshoot and geometry." }
      ],
      sources: ["Kippenhahn, Weigert & Weiss, Stellar Structure and Evolution", "Paxton et al., MESA instrument papers", "Carroll & Ostlie, An Introduction to Modern Astrophysics"]
    },
    {
      id: "L33", level: "frontier", order: 1,
      title: "广义相对论与强引力", titleEn: "General Relativity and Strong Gravity",
      duration: "40 分钟", durationEn: "40 min",
      summary: "从等效原理和时空曲率理解引力时间延缓、光线偏折、轨道进动与黑洞视界。",
      summaryEn: "Use the equivalence principle and spacetime curvature to understand gravitational time dilation, lensing, orbital precession, and black-hole horizons.",
      objectives: ["区分牛顿引力与时空几何", "解释可检验的相对论效应", "正确描述事件视界而非固体表面"], objectivesEn: ["Distinguish Newtonian gravity from spacetime geometry", "Explain testable relativistic effects", "Describe an event horizon rather than a solid surface"],
      prerequisites: ["L26", "L27"],
      sections: {
        intuitive: ["自由落体电梯中的局部失重提示：引力可与加速度效应相联系。广义相对论进一步把物质能量与时空中自由落体的测地线联系起来，不是简单把引力说成可见橡胶膜凹陷。", "黑洞不是宇宙吸尘器。若在同样距离外保持太阳质量不变并换成黑洞，远场轨道近似不变；真正极端的是可以非常靠近质量集中区域。"],
        standard: ["等效原理在足够小区域内区分不出均匀引力场与加速参考系的局部自由落体效应。爱因斯坦场方程 Gμν+Λgμν=8πGTμν/c⁴ 连接几何和物质能量。", "静态弱场中钟的速率受引力势影响，全球导航需同时修正广义与狭义相对论。光线经过太阳附近偏折、水星近日点进动是经典检验。", "非旋转不带电黑洞用 Schwarzschild 度规描述，rS=2GM/c² 是事件视界坐标尺度。视界不是可站立表面；外部远处轨道在弱场近似下仍由质量决定。"],
        advanced: ["张量方程的完整求解通常很难，本课仅采用静态球对称和弱场慢速等极限。‘时空曲率’不是空间中的普通弯板，重力潮汐由 Riemann 曲率和测地偏离描述。", "Schwarzschild 解假设真空、静态、球对称且不带电；真实天体黑洞可能旋转，由 Kerr 度规近似。视界附近不能把牛顿势或欧氏距离直接当作完整描述。"]
      },
      sectionsEn: {
        intuitive: ["Weightlessness in a freely falling elevator links gravity to acceleration. General relativity relates matter-energy to spacetime and free fall to geodesics; it is not simply objects rolling on a visible rubber sheet.", "A black hole is not a cosmic vacuum cleaner. Replacing the Sun with an equal-mass black hole would leave distant orbits nearly unchanged; the extreme regime is the ability to approach a concentrated mass closely."],
        standard: ["The equivalence principle connects uniform gravity and accelerated frames locally in sufficiently small regions. Einstein's equation Gμν+Λgμν=8πGTμν/c⁴ links geometry and matter-energy.", "Clock rates depend on gravitational potential in static weak fields, and navigation requires both special- and general-relativistic corrections. Solar light deflection and Mercury's perihelion precession are classic tests.", "A nonrotating uncharged black hole has Schwarzschild geometry with rS=2GM/c² as its horizon scale. The horizon is not a standable surface, and distant weak-field orbits still depend primarily on mass."],
        advanced: ["The tensor equations are difficult generally; this lesson uses static spherical and weak-field slow-motion limits. Curvature is not an ordinary bent sheet, and tidal gravity follows Riemann curvature and geodesic deviation.", "Schwarzschild assumes static, spherical, uncharged vacuum. Rotating astrophysical black holes are approximated by Kerr geometry, and Newtonian potentials or Euclidean distances are incomplete near horizons."]
      },
      example: { question: "一个 10 M☉ 非旋转黑洞的 rS 约多少？取 M☉=2.0×10³⁰ kg。", solution: "rS=2GM/c²≈2×6.674×10⁻¹¹×10×2.0×10³⁰/(9.0×10¹⁶)≈2.97×10⁴ m，即约 30 km。该数值不表示有固体球面。" },
      exampleEn: { question: "Estimate rS for a 10 M☉ nonrotating black hole using M☉=2.0×10³⁰ kg.", solution: "rS=2GM/c²≈2×6.674×10⁻¹¹×10×2.0×10³⁰/(9.0×10¹⁶)≈2.97×10⁴ m, about 30 km. This is not a solid surface radius." },
      task: "在重力实验对比弱场牛顿轨道与加入进动修正的轨道，改变近心点距离；计算 1、10、10⁶ M☉ 黑洞的 rS 并列出各自适用假设。",
      taskEn: "Compare weak-field Newtonian orbits with a precession correction in the gravity lab while varying periapsis. Calculate rS for 1, 10, and 10⁶ M☉ and state the assumptions.",
      termIds: ["general-relativity", "special-relativity", "black-hole", "newtons-law-gravitation", "gravitational-wave"], labIds: ["gravity"],
      quiz: [
        { question: "把太阳瞬间换成等质量黑洞，在忽略扰动的思想实验中，地球远场轨道会怎样？", options: ["近似保持原轨道", "立刻被吸入", "必然静止", "立刻光速逃逸"], answer: 0, explanation: "远处引力场主要由总质量决定，黑洞并不意味着远距离额外吸力。" },
        { question: "事件视界最准确的描述是什么？", options: ["坚硬固体表面", "单向因果边界而非物质外壳", "发光云层", "黑洞的吸积盘"], answer: 1, explanation: "视界定义了无法向外部发送信号的时空边界，不是普通物质表面。" }
      ],
      quizEn: [
        { question: "If the Sun were instantly replaced by an equal-mass black hole in an idealized thought experiment, what happens to Earth's distant orbit?", options: ["It remains nearly unchanged", "It is immediately swallowed", "It stops", "It escapes at light speed"], answer: 0, explanation: "The distant field depends primarily on total mass; a black hole does not exert extra remote suction." },
        { question: "What best describes an event horizon?", options: ["A hard solid surface", "A one-way causal boundary, not a material shell", "A glowing cloud", "An accretion disk"], answer: 1, explanation: "The horizon is a spacetime boundary beyond which signals cannot reach outside observers, not an ordinary surface." }
      ],
      sources: ["OpenStax Astronomy", "Einstein Online", "Hartle, Gravity: An Introduction to Einstein's General Relativity"]
    },
    {
      id: "L34", level: "frontier", order: 2,
      title: "引力波与多信使天文学", titleEn: "Gravitational Waves and Multi-Messenger Astronomy",
      duration: "38 分钟", durationEn: "38 min",
      summary: "理解干涉仪、波形匹配和多信使联合观测，认识致密并合如何同时检验引力与核物理。",
      summaryEn: "Understand interferometers, matched filtering, and joint observations showing how compact mergers test gravity and nuclear physics.",
      objectives: ["解释引力波应变和干涉测量", "说明模板匹配的作用与误报控制", "比较多信使信息的互补性"], objectivesEn: ["Explain gravitational-wave strain and interferometry", "Explain matched filtering and false-alarm control", "Compare complementary messenger information"],
      prerequisites: ["L33", "L31"],
      sections: {
        intuitive: ["双致密星并合使时空度规以波的形式传播，经过时让垂直方向的相对长度交替伸缩。效应不是把整条手臂肉眼拉长，而是亚原子尺度的精密相对变化。", "引力波像声音、电磁波像光，中微子和高能粒子则提供另一些信使。把多台望远镜时间、方向和波形对齐，比任何单一信使更能还原爆发全过程。"],
        standard: ["平面引力波在线性化理论中有两种独立偏振，无量纲应变 h=ΔL/L。地面 km 级干涉仪探测约 10⁻²¹ 量级应变，需控制地震、热和量子噪声。", "匹配滤波把数据与预期波形相关，提高已知族信号的信噪比；显著性需要背景触发、时间滑动和误报率，不能只因模板相似就宣布发现。", "GW170817 将双中子星并合引力波、短伽马暴和千新星电磁对应体联系起来，支持重元素 r-process 合成与光速级引力波传播约束。"],
        advanced: ["线性化引力波假设弱扰动在背景时空传播，强引力源波形需后牛顿和数值相对论。探测器测到的是天线响应卷积后的应变，而非源坐标本身的直观动画。", "多信使联合需要精确时间校准、天空区域覆盖和选择效应建模。‘未看到电磁对应体’可能源于视角、距离或调度，不能直接推断没有电磁辐射。"]
      },
      sectionsEn: {
        intuitive: ["Compact binary mergers launch propagating spacetime-metric disturbances that alternately stretch and squeeze perpendicular directions. The effect is a minute relative change, not visible bodily stretching.", "Gravitational waves resemble sound while electromagnetic waves resemble sight; neutrinos and particles add channels. Combining times, directions, and waveforms reconstructs an event better than one messenger alone."],
        standard: ["A linearized plane gravitational wave has two polarizations and dimensionless strain h=ΔL/L. Kilometer-scale interferometers measure strains around 10⁻²¹ while controlling seismic, thermal, and quantum noise.", "Matched filtering correlates data with waveform families to improve SNR. Significance requires background triggers, time slides, and false-alarm rates, not merely resemblance to a template.", "GW170817 connected a binary neutron-star merger with a short gamma-ray burst and kilonova, supporting r-process nucleosynthesis and tight propagation-speed comparisons."],
        advanced: ["Linearized waves are weak perturbations on a background; strong sources need post-Newtonian and numerical relativity. Detectors record antenna-response-weighted strain, not an intuitive movie of source coordinates.", "Joint observations require time calibration, sky coverage, and selection modeling. A missing electromagnetic counterpart may reflect orientation, distance, or scheduling rather than absence of emission."]
      },
      example: { question: "4 km 臂长上测得 h=10⁻²¹，等效 ΔL 多大？", solution: "ΔL=hL=10⁻²¹×4000 m=4×10⁻¹⁸ m。真实干涉仪使用差分臂长和光学增益，不能把这一简化值当完整仪器布局。" },
      exampleEn: { question: "For h=10⁻²¹ over a 4 km arm, what equivalent ΔL results?", solution: "ΔL=hL=10⁻²¹×4000 m=4×10⁻¹⁸ m. Actual interferometers use differential arms and optical gain, so this is a simplified displacement scale." },
      task: "比较公开 LIGO 开放数据中白化前后的应变，运行给定模板并改变质量参数；记录信噪比、时间一致性与背景试验，而非只挑最高尖峰。",
      taskEn: "Compare public LIGO strain before and after whitening, apply a supplied template while varying masses, and record SNR, timing consistency, and background trials rather than selecting the highest spike.",
      termIds: ["gravitational-wave", "general-relativity", "neutron-star", "black-hole", "neutrino", "signal-to-noise"], labIds: ["gravity", "spectrum"],
      quiz: [
        { question: "引力波探测器中的应变 h 基本表示什么？", options: ["绝对亮度", "相对长度变化 ΔL/L", "恒星温度", "电子电荷"], answer: 1, explanation: "应变是无量纲相对形变，干涉仪利用臂长差变化探测。" },
        { question: "多信使非探测最合理的处理是什么？", options: ["直接证明另一信使不存在", "结合灵敏度、视角和覆盖限制解释", "删除引力波数据", "宣称超光速"], answer: 1, explanation: "非探测需在上限和观测选择条件下解释，不能简单等同事件不存在。" }
      ],
      quizEn: [
        { question: "What does gravitational-wave strain h fundamentally represent?", options: ["Absolute brightness", "Relative length change ΔL/L", "Stellar temperature", "Electron charge"], answer: 1, explanation: "Strain is dimensionless relative deformation measured through differential arm-length response." },
        { question: "How should a multi-messenger nondetection be treated?", options: ["Proof that the other messenger is absent", "Interpret with sensitivity, orientation, and coverage limits", "Delete gravitational-wave data", "Claim faster-than-light motion"], answer: 1, explanation: "A nondetection is an upper limit under observing conditions, not automatic proof of absence." }
      ],
      sources: ["LIGO Scientific Collaboration: GW170817 papers", "LIGO Open Science Center", "Maggiore, Gravitational Waves"]
    },
    {
      id: "L35", level: "frontier", order: 3,
      title: "系外行星的发现与证认", titleEn: "Discovering and Validating Exoplanets",
      duration: "38 分钟", durationEn: "38 min",
      summary: "比较凌星、径向速度、直接成像和微引力透镜，用选择效应和多方法交叉验证刻画行星。",
      summaryEn: "Compare transits, radial velocities, direct imaging, and microlensing, using selection effects and cross-validation to characterize planets.",
      objectives: ["由凌星深度估计半径比", "解释径向速度质量下限", "评估不同方法的选择偏差与假阳性"], objectivesEn: ["Estimate radius ratio from transit depth", "Explain radial-velocity minimum mass", "Assess method selection biases and false positives"],
      prerequisites: ["L21", "L31"],
      sections: {
        intuitive: ["行星从恒星前方经过时像微型日食，挡住一小部分星光；恒星光变深度近似是两圆面积比。只有轨道方向合适的系统才会凌星，所以没凌星不等于没行星。", "径向速度法看恒星受行星牵引的摆动。它常给 m sin i 而非真实质量；凌星与速度结合，才能进一步求密度并推测成分。"],
        standard: ["无临边昏暗、圆面小行星近似下 δF/F≈(Rp/R*)²。凌星周期给轨道周期，结合恒星质量和开普勒定律可求半长轴，时长与形状约束几何。", "径向速度半振幅 K 与 Mp sin i、周期、偏心率和恒星质量相关。恒星黑子和活动也能产生周期速度信号，应与光度和活动指标联合检验。", "直接成像偏爱与恒星角距大、明亮年轻巨行星；微引力透镜对较冷行星和自由漂浮行星敏感。不同样本的‘常见程度’不能未经选择效应改正直接比较。"],
        advanced: ["凌星假阳性包括背景食双星、恒星斑点和仪器系统误差，需要质心分析、颜色依赖和多波段验证。统计 validation 与 dynamical confirmation 的证据级别不同。", "小行星近似忽略临边昏暗、行星夜面辐射和伴星污染；高精度半径需联合恒星参数。质量与半径的误差相关，因此密度不确定度不能只除各自小数误差。"]
      },
      sectionsEn: {
        intuitive: ["A transiting planet causes a miniature eclipse and blocks a small stellar area. Only suitable orbital alignments transit, so no transit does not imply no planet.", "Radial velocities measure a star's reflex motion and often yield m sin i, not true mass. Combining transits and velocities adds radius and density constraints."],
        standard: ["Ignoring limb darkening, δF/F≈(Rp/R*)². Period gives orbital period and Kepler's law gives semimajor axis with stellar mass, while duration and shape constrain geometry.", "Velocity semiamplitude K depends on Mp sin i, period, eccentricity, and stellar mass. Spots and activity can mimic periodic velocities and require photometric and activity diagnostics.", "Direct imaging favors wide, luminous young giants; microlensing is sensitive to cold and free-floating planets. Frequencies from different samples cannot be compared without selection corrections."],
        advanced: ["False positives include background eclipsing binaries, spots, and instrumental systematics; centroid, chromatic, and multiband tests help. Statistical validation differs from dynamical confirmation.", "The small-planet approximation neglects limb darkening, nightside emission, and blends. Precise radii require joint stellar parameters, and mass–radius covariance affects density uncertainty."]
      },
      example: { question: "凌星深度 1%，忽略临边昏暗且 R*=R☉，求 Rp/R* 和 Rp（以木星半径 Rj≈0.10045R☉ 表示）。", solution: "Rp/R*=√0.01=0.1，因此 Rp=0.1R☉≈0.1/0.10045 Rj≈0.996Rj，约一个木星半径。真实拟合需考虑几何和恒星误差。" },
      exampleEn: { question: "A transit has 1 percent depth. Neglect limb darkening and take R*=R☉; find Rp/R* and Rp using Rj≈0.10045R☉.", solution: "Rp/R*=√0.01=0.1, so Rp=0.1R☉≈0.996Rj, about one Jupiter radius. Real fits require geometry and stellar uncertainties." },
      task: "在开普勒或光变实验中改变 Rp/R* 和倾角，比较深度与时长；选择 NASA Exoplanet Archive 一颗同时有质量和半径的行星，计算密度及误差。",
      taskEn: "Vary Rp/R* and inclination in a transit lab to compare depth and duration. Select an archive planet with mass and radius, then calculate density and uncertainty.",
      termIds: ["exoplanet", "binary-star", "doppler-effect", "keplers-laws", "apparent-magnitude", "measurement-uncertainty"], labIds: ["kepler", "magnitude"],
      quiz: [
        { question: "1% 凌星深度在小行星近似下对应半径比多少？", options: ["0.01", "0.1", "0.5", "1"], answer: 1, explanation: "深度是面积比，Rp/R*=√0.01=0.1。" },
        { question: "为何径向速度常只给 m sin i？", options: ["光谱没有质量信息", "只测到视线投影速度，倾角未知", "行星从不运动", "所有轨道都正面对我们"], answer: 1, explanation: "真实速度和倾角耦合，需凌星、天体测量等额外约束。" }
      ],
      quizEn: [
        { question: "What radius ratio corresponds to a 1 percent transit depth in the small-planet approximation?", options: ["0.01", "0.1", "0.5", "1"], answer: 1, explanation: "Depth is an area ratio, so Rp/R*=√0.01=0.1." },
        { question: "Why does radial velocity often yield only m sin i?", options: ["Spectra contain no mass information", "Only projected velocity is measured and inclination is unknown", "Planets never move", "All orbits are face-on"], answer: 1, explanation: "True velocity and inclination are coupled unless transits, astrometry, or other constraints break the degeneracy." }
      ],
      sources: ["NASA Exoplanet Archive", "NASA Exoplanet Exploration", "Perryman, The Exoplanet Handbook"]
    },
    {
      id: "L36", level: "frontier", order: 4,
      title: "星系动力学与暗物质证据", titleEn: "Galaxy Dynamics and Evidence for Dark Matter",
      duration: "40 分钟", durationEn: "40 min",
      summary: "用旋转曲线、引力透镜和星系团碰撞比较可见物质与引力，认识暗物质模型及替代解释。",
      summaryEn: "Compare visible matter and gravity using rotation curves, lensing, and cluster collisions, while recognizing dark-matter models and alternatives.",
      objectives: ["解释星系旋转曲线的约束", "区分动力学质量和光度", "评估多类独立暗物质证据"], objectivesEn: ["Interpret galaxy rotation curves", "Distinguish dynamical mass from luminosity", "Evaluate independent dark-matter evidence"],
      prerequisites: ["L21", "L26"],
      sections: {
        intuitive: ["若星系外侧只受可见恒星和气体支配，离中心越远轨道速度常预期下降；许多旋涡星系却保持近似平坦。这说明质量分布与光分布不同，或引力理论需修改。", "‘暗’主要指不发出可测电磁光，不等于普通乌云挡光。暗物质候选需通过引力效应研究，具体粒子性质仍未由天文观测唯一确定。"],
        standard: ["球对称近似下 vc²=GM(<r)/r，因此由 vc(r) 可推 M(<r)=rvc²/G。真实星系含非球形盘和气体压力，需用相应动力学模型。", "重子物质包括恒星和气体，恒星质量估计依赖质光比和初始质量函数。气体可用 21 cm 等观测，但仍不足以解释许多平坦外旋转曲线。", "引力透镜测量沿视线总质量投影，子弹星系团中质量峰与热气体主要分布偏离，为碰撞后弱相互作用成分提供证据；仍需排除模型系统误差。"],
        advanced: ["暗物质晕拟合常有核心—尖点、重子反馈和倾角退化，单一旋转曲线不唯一决定密度轮廓。修改引力理论也可解释部分星系现象，需与 CMB、结构形成和透镜共同比较。", "MOND 等替代框架在星系尺度有经验成功，但簇、宇宙学和相对论推广面临不同约束。本课把冷暗物质作为可检验模型而非已直接成像的普通粒子。"]
      },
      sectionsEn: {
        intuitive: ["If visible stars and gas dominated outer galaxies, orbital speeds would often be expected to decline outward; many spirals instead remain nearly flat. Mass and light therefore differ, or gravity needs modification.", "Dark primarily means lacking detectable electromagnetic emission, not simply an ordinary dust cloud blocking light. Astronomical observations constrain gravitational effects but do not uniquely identify the particle."],
        standard: ["In spherical approximation, vc²=GM(<r)/r, so M(<r)=rvc²/G. Real disks are nonspherical and gas pressure can matter, requiring appropriate dynamics.", "Baryons include stars and gas. Stellar masses depend on mass-to-light ratios and initial mass functions, while gas is traced by 21 cm and other observations; these often remain insufficient for flat outer curves.", "Lensing measures projected total mass. In the Bullet Cluster, mass peaks are offset from most hot gas, supporting a collisionally weaker component, though systematic modeling remains necessary."],
        advanced: ["Halo fits face core–cusp, feedback, and inclination degeneracies, so one rotation curve does not uniquely set a density profile. Modified gravity can explain some galaxy phenomena but must also match CMB, structure, and lensing.", "MOND-like frameworks have empirical galaxy-scale success but face cluster, cosmological, and relativistic constraints. Cold dark matter is treated as a testable model, not an ordinary particle already imaged directly."]
      },
      example: { question: "某星系 r=10 kpc 处 vc=200 km/s，按球对称估计包围质量。", solution: "M=rvc²/G≈(3.086×10²⁰ m)×(2×10⁵ m/s)²/(6.674×10⁻¹¹)≈1.85×10⁴¹ kg≈9.3×10¹⁰ M☉。这是半径内总引力质量的模型估计。" },
      exampleEn: { question: "At r=10 kpc, a galaxy has vc=200 km/s. Estimate enclosed mass in spherical approximation.", solution: "M=rvc²/G≈(3.086×10²⁰)×(2×10⁵)²/(6.674×10⁻¹¹)≈1.85×10⁴¹ kg≈9.3×10¹⁰ M☉. This is modeled total gravitating mass within the radius." },
      task: "把一条公开旋转曲线分解为气体、恒星盘与暗晕成分，改变质光比并比较拟合；记录模型简并，不用‘看不见’直接证明某种粒子。",
      taskEn: "Decompose a public rotation curve into gas, stellar disk, and halo. Vary mass-to-light ratio, compare fits, and record degeneracies without using invisibility to prove a specific particle.",
      termIds: ["galaxy", "spiral-galaxy", "dark-matter", "general-relativity", "orbital-velocity", "newtons-law-gravitation", "interstellar-medium"], labIds: ["gravity"],
      quiz: [
        { question: "球对称模型中，平坦 vc 意味着 M(<r) 大致随 r 如何增长？", options: ["不变", "线性增长", "按 r² 减少", "必为零"], answer: 1, explanation: "M=rvc²/G，vc 近似常数时 M 与 r 成正比。" },
        { question: "旋转曲线暗物质推断为何需要质光比？", options: ["把光度转成恒星质量以估计重子贡献", "把角度换成赤经", "让星光超光速", "测定行星颜色"], answer: 0, explanation: "恒星质量不可由光度唯一给出，需质光比和恒星族群模型。" }
      ],
      quizEn: [
        { question: "For flat vc in a spherical model, how does M(<r) grow with r?", options: ["Constant", "Linearly", "Decreases as r²", "Must be zero"], answer: 1, explanation: "Since M=rvc²/G, approximately constant vc implies M proportional to r." },
        { question: "Why do rotation-curve inferences need a mass-to-light ratio?", options: ["To convert light into estimated stellar baryonic mass", "To convert angles into right ascension", "To make light superluminal", "To measure planetary color"], answer: 0, explanation: "Luminosity alone does not uniquely set stellar mass; stellar-population and mass-to-light assumptions are needed." }
      ],
      sources: ["Rubin & Ford rotation-curve papers", "Clowe et al., Bullet Cluster study", "NASA: Dark Matter", "OpenStax Astronomy"]
    },
    {
      id: "L37", level: "frontier", order: 5,
      title: "宇宙膨胀与距离阶梯", titleEn: "Cosmic Expansion and the Distance Ladder",
      duration: "40 分钟", durationEn: "40 min",
      summary: "连接视差、标准烛光、红移和哈勃—勒梅特定律，区分共动距离、光度距离和退行速度。",
      summaryEn: "Connect parallax, standard candles, redshift, and the Hubble–Lemaître law while distinguishing comoving distance, luminosity distance, and recession.",
      objectives: ["解释距离阶梯各级的定标", "用低红移哈勃关系估距", "说明宇宙学红移不是局部多普勒运动"], objectivesEn: ["Explain calibration across the distance ladder", "Estimate distance with the low-redshift Hubble relation", "Distinguish cosmological redshift from local Doppler motion"],
      prerequisites: ["L19", "L36"],
      sections: {
        intuitive: ["远处星系光谱整体红移，且平均而言越遥远红移越大。宇宙膨胀更像坐标网格随尺度因子伸展，不是星系从某个宇宙中心在静态空间里炸开。", "没有一种尺子能量遍宇宙。近处用视差，较远用造父变星和 Ia 型超新星等标准烛光，再到大尺度红移；每一级都要校准下一级。"],
        standard: ["膨胀宇宙 1+z=a₀/a_emit，a 为尺度因子。低红移且距离不太大时 cz≈H₀d，H₀ 常用 km s⁻¹ Mpc⁻¹，高红移需完整宇宙学积分。", "光度距离 dL 由 F=L/(4πdL²) 定义，角直径距离 dA=D/θ。膨胀时 dL=(1+z)dA（忽略非均匀性等效应），不能把欧氏关系直接用于任意 z。", "Ia 超新星通过光变曲线等经验关系标准化，造父变星通过周光关系定标。消光、金属丰度、样本选择和宿主环境都会造成系统误差。"],
        advanced: ["H₀ 的本地距离阶梯和早期宇宙 CMB 推断存在‘哈勃张力’，数值差异依赖于模型和定标；不能选单一最新数字当绝对答案而略去误差与方法。", "哈勃流之上还有本动速度，近邻星系甚至可蓝移。高红移退行不能简单用 v=zc 或狭义相对论速度解释，距离也必须说明定义和宇宙学参数。"]
      },
      sectionsEn: {
        intuitive: ["Distant galaxies are generally redshifted, with average redshift increasing with distance. Expansion stretches the coordinate scale rather than exploding galaxies from a central point in static space.", "No single ruler spans the universe. Parallax calibrates nearby objects, Cepheids and Type Ia supernovae reach farther, and redshifts extend the ladder; each rung requires calibration."],
        standard: ["In an expanding universe, 1+z=a₀/a_emit. At low redshift, cz≈H₀d with H₀ in km s⁻¹ Mpc⁻¹; high redshift requires a full cosmological integral.", "Luminosity distance dL is defined by F=L/(4πdL²), and angular-diameter distance dA by D/θ. In standard expansion dL=(1+z)dA, so Euclidean intuition cannot be used at arbitrary z.", "Type Ia supernovae are standardized empirically and Cepheids by period–luminosity relations. Extinction, metallicity, sample selection, and host environment can all produce systematics."],
        advanced: ["Local distance-ladder and early-universe CMB inferences show a Hubble tension whose values depend on calibration and model. One should not quote a newest number without uncertainty and method.", "Peculiar velocities overlay the Hubble flow and nearby galaxies can be blueshifted. At high z, v=zc is inappropriate, and every distance needs a definition and cosmological parameters."]
      },
      example: { question: "在低红移近似中取 H₀=70 km/s/Mpc，cz=2100 km/s，估算距离。", solution: "d≈cz/H₀=2100/70=30 Mpc。该计算忽略本动速度、消光等定标问题，只适用于低红移哈勃流近似。" },
      exampleEn: { question: "Using H₀=70 km/s/Mpc and cz=2100 km/s in the low-redshift approximation, estimate distance.", solution: "d≈cz/H₀=2100/70=30 Mpc. This neglects peculiar velocity and calibration issues and applies only to low-redshift Hubble flow." },
      task: "用公开 Cepheid 周光数据和三颗超新星画出简化距离阶梯，逐级写出定标依赖；在距离实验比较低 z 公式与高 z 完整模型的差异。",
      taskEn: "Build a simplified distance ladder from public Cepheid data and three supernovae, listing calibration dependencies at each rung. Compare low-z and full-model distances in the lab.",
      termIds: ["redshift", "cosmic-expansion", "hubble-constant", "light-year", "parallax", "luminosity", "lookback-time"], labIds: ["distance", "spectrum"],
      quiz: [
        { question: "1+z 在 FLRW 宇宙学中基本等于什么？", options: ["a_emit/a₀", "a₀/a_emit", "H₀d 永远成立", "恒星质量"], answer: 1, explanation: "波长随尺度因子增长，故 1+z 等于接收时与发射时尺度因子之比。" },
        { question: "为什么低红移 cz≈H₀d 不能任意用于高红移？", options: ["高红移没有光", "距离定义和膨胀历史不可忽略", "H₀ 单位变成质量", "星系不再运动"], answer: 1, explanation: "高红移需要按宇宙学参数积分膨胀历史，并区分多种距离定义。" }
      ],
      quizEn: [
        { question: "In FLRW cosmology, 1+z fundamentally equals what?", options: ["a_emit/a₀", "a₀/a_emit", "H₀d for every case", "Stellar mass"], answer: 1, explanation: "Wavelength stretches with scale factor, so 1+z is the ratio of reception to emission scale factors." },
        { question: "Why cannot cz≈H₀d be used at arbitrary redshift?", options: ["High-z objects emit no light", "Distance definitions and expansion history matter", "H₀ acquires mass units", "Galaxies stop moving"], answer: 1, explanation: "High redshift requires integration over parameter-dependent expansion history and explicit distance definitions." }
      ],
      sources: ["NASA/IPAC Extragalactic Database", "SH0ES distance-ladder papers", "Planck Collaboration cosmological parameters", "OpenStax Astronomy"]
    },
    {
      id: "L38", level: "frontier", order: 6,
      title: "大爆炸、宇宙微波背景与早期宇宙", titleEn: "The Big Bang, Cosmic Microwave Background, and Early Universe",
      duration: "42 分钟", durationEn: "42 min",
      summary: "以热历史、核合成和复合解释 CMB 与轻元素，不把大爆炸误作空间中的普通爆炸。",
      summaryEn: "Explain the CMB and light elements through thermal history, nucleosynthesis, and recombination without treating the Big Bang as an ordinary explosion in space.",
      objectives: ["说明 CMB 的黑体与各向异性证据", "解释原初核合成的轻元素约束", "区分观测证据和暴胀等早期模型"], objectivesEn: ["Explain CMB blackbody and anisotropy evidence", "Use primordial nucleosynthesis to constrain light elements", "Distinguish observations from early-universe models such as inflation"],
      prerequisites: ["L28", "L37"],
      sections: {
        intuitive: ["把膨胀影片倒放，宇宙曾更热更密。大爆炸模型描述这段热历史，不预设一个位于外部空间的爆炸中心，也不等同于已经解释所有初始条件。", "宇宙微波背景像早期宇宙留下的余辉，今天温度约 2.725 K。微小温度起伏记录早期密度和声波物理，是结构形成的种子信息。"],
        standard: ["热大爆炸中粒子随膨胀冷却，弱相互作用退耦合后中子质子比演化。最初数分钟的原初核合成主要形成氢、氦及痕量氘、氦-3、锂-7。", "复合时自由电子与原子核结合，光子散射显著减少并最终自由传播。CMB 主要来自红移到微波波段的最后散射时期，不是恒星或银河系尘埃的局部光。", "CMB 温度各向异性功率谱的声学峰依赖重子、物质、几何和膨胀历史。Planck 等观测在 ΛCDM 框架中约束参数，但模型拟合不等于每处细节无开放问题。"],
        advanced: ["膨胀使黑体谱在理想绝热条件下仍保持黑体形式而温度按 1/a 降低，真实观测需扣除前景。微小谱畸变可记录额外能量注入，不能把 CMB 简化为绝对完美无起伏。", "暴胀可解释大尺度均匀性和近平直性并产生原初扰动，是主流早期模型而非与热大爆炸互斥的简单替代品。具体势场与初始条件仍靠观测约束。"]
      },
      sectionsEn: {
        intuitive: ["Reversing expansion leads to a hotter, denser universe. The Big Bang model describes this thermal history, not an explosion centered in outside space or a complete explanation of all initial conditions.", "The cosmic microwave background is relic radiation with temperature about 2.725 K. Tiny anisotropies encode early density and acoustic physics and seed information about structure formation."],
        standard: ["As the hot universe expands and cools, weak interactions decouple and neutron-to-proton ratios evolve. Primordial nucleosynthesis in the first minutes forms mainly hydrogen, helium, and traces of deuterium, helium-3, and lithium-7.", "During recombination, electrons bind with nuclei, scattering falls, and photons eventually free-stream. The CMB comes mainly from this last-scattering era, not nearby stars or Milky Way dust.", "CMB acoustic peaks constrain baryons, matter, geometry, and expansion history. Planck measurements fit ΛCDM tightly but do not imply that every detail or open question is solved."],
        advanced: ["Ideal adiabatic expansion preserves a blackbody shape while T falls as 1/a; foreground subtraction is required observationally. Spectral distortions can record energy injection, so the CMB is not perfectly featureless.", "Inflation can explain large-scale homogeneity, near-flatness, and primordial perturbations. It complements the hot Big Bang rather than simply replacing it, while potentials and initial conditions remain observationally constrained."]
      },
      example: { question: "若 CMB 在复合时约 3000 K、现在约 3 K，尺度因子比 a₀/a_emit 和红移约为多少？", solution: "黑体温度 T∝1/a，因此 a₀/a_emit=Temit/T₀≈3000/3=1000；1+z=1000，所以 z≈999。精确复合红移约 1100，本例为取整估算。" },
      exampleEn: { question: "If the CMB was about 3000 K at recombination and is about 3 K now, estimate a₀/a_emit and z.", solution: "Since T∝1/a, a₀/a_emit=Temit/T₀≈3000/3=1000. Then 1+z=1000 and z≈999. The precise recombination redshift is about 1100; this is a rounded estimate." },
      task: "在公开 CMB 功率谱图上标出前三个声学峰，说明横轴多极矩与角尺度的定性关系；列出前景、噪声和宇宙学参数三类分析要素。",
      taskEn: "Mark the first three acoustic peaks on a public CMB power spectrum and relate multipole qualitatively to angular scale. List foreground, noise, and cosmological-parameter analysis elements.",
      termIds: ["big-bang", "cmb", "cosmic-expansion", "blackbody", "redshift", "cosmological-principle", "nuclear-fusion"], labIds: ["spectrum", "distance"],
      quiz: [
        { question: "CMB 最合理的物理来源是什么？", options: ["今日城市灯光", "早期宇宙最后散射后自由传播并被红移的光子", "一颗邻近恒星", "月面反射"], answer: 1, explanation: "复合后宇宙透明化，早期热辐射随膨胀红移成今日微波背景。" },
        { question: "原初核合成主要解释什么？", options: ["所有重元素都在数分钟内形成", "轻元素原初丰度", "太阳系所有岩石", "恒星今日亮度"], answer: 1, explanation: "BBN 主要生成轻元素；更重元素多由后续恒星和爆发核合成形成。" }
      ],
      quizEn: [
        { question: "What is the best physical origin of the CMB?", options: ["Modern city lights", "Early-universe photons freed near last scattering and subsequently redshifted", "A nearby star", "Lunar reflection"], answer: 1, explanation: "Recombination made the universe transparent, and early thermal radiation redshifted into today's microwave background." },
        { question: "What does primordial nucleosynthesis primarily explain?", options: ["Formation of every heavy element within minutes", "Primordial light-element abundances", "All Solar System rocks", "Current stellar brightness"], answer: 1, explanation: "BBN forms mainly light elements; heavier nuclei largely arise through later stellar and explosive nucleosynthesis." }
      ],
      sources: ["Planck Collaboration 2018 cosmological results", "NASA WMAP mission", "OpenStax Astronomy", "PDG Big-Bang Cosmology review"]
    },
    {
      id: "L39", level: "frontier", order: 7,
      title: "暗能量、临界密度与宇宙命运", titleEn: "Dark Energy, Critical Density, and Cosmic Fate",
      duration: "42 分钟", durationEn: "42 min",
      summary: "用弗里德曼方程和密度参数组织加速膨胀证据，区分宇宙常数、状态方程和开放问题。",
      summaryEn: "Use Friedmann equations and density parameters to organize accelerated-expansion evidence, distinguishing the cosmological constant, equations of state, and open questions.",
      objectives: ["解释 Ω 与临界密度", "比较多类加速膨胀证据", "避免把暗能量等同已知普通能量"], objectivesEn: ["Explain Ω and critical density", "Compare independent acceleration evidence", "Avoid identifying dark energy with known ordinary energy"],
      prerequisites: ["L37", "L38"],
      sections: {
        intuitive: ["若引力只让膨胀减速，远处标准烛光会显得比某些减速模型预期更暗；超新星、CMB 和大尺度结构共同支持如今加速膨胀的成分。", "暗能量是使宇宙加速膨胀的有效成分名称，不是已经装进瓶子的神秘液体。宇宙常数是最简解释之一，但其微观起源仍是重大问题。"],
        standard: ["临界密度 ρc=3H²/(8πG)，各成分 Ωi=ρi/ρc。平直 FLRW 模型中总 Ω=1；空间曲率与总密度相关，但不能只由‘加速’直接推出几何。", "尺度因子方程 H²=H₀²(Ωr a⁻⁴+Ωm a⁻³+Ωk a⁻²+ΩΛ)，采用当下 a₀=1。物质密度随 a⁻³，辐射还多一项红移能量损失，常数 Λ 密度不随 a 改变。", "加速条件可用减速参数 q=−a¨a/a˙²<0 表示。理想流体 p=wρc²，宇宙常数对应 w=−1；普通非相对论物质近似 w=0，辐射 w=1/3。"],
        advanced: ["‘暗能量占约七成’说的是当前临界密度分数的模型估计，不是宇宙体积七成装满某种液体。不同观测与参数化会产生不同误差和相关性。", "若 w 恒定且非 −1，密度按 ρ∝a^[−3(1+w)] 演化；真实暗能量可能随时间变化。远方命运依赖模型，热寂、Big Rip 等不是所有参数下共同确定结论。"]
      },
      sectionsEn: {
        intuitive: ["If gravity only slowed expansion, distant standard candles would differ from observations; supernovae, CMB, and large-scale structure jointly support a component driving current acceleration.", "Dark energy names the effective cause of acceleration, not a bottled exotic liquid. A cosmological constant is the simplest candidate, while its microscopic origin remains unresolved."],
        standard: ["Critical density is ρc=3H²/(8πG), with Ωi=ρi/ρc. A flat FLRW model has total Ω=1; geometry relates to total density, but acceleration alone does not prove flatness.", "H²=H₀²(Ωr a⁻⁴+Ωm a⁻³+Ωk a⁻²+ΩΛ) with a₀=1. Matter scales as a⁻³, radiation has an extra redshift factor, and constant Λ has fixed density.", "Acceleration means q=−a¨a/a˙²<0. For p=wρc², a cosmological constant has w=−1, nonrelativistic matter approximately w=0, and radiation w=1/3."],
        advanced: ["A roughly seventy-percent dark-energy fraction refers to current critical-density share in a model, not seventy percent of volume filled with liquid. Different probes produce correlated, model-dependent errors.", "For constant w other than −1, ρ∝a^[−3(1+w)]; real dark energy may vary. Heat death and Big Rip scenarios depend on parameters and are not universal certainties."]
      },
      example: { question: "取 H=70 km/s/Mpc，估算当前临界密度（kg/m³）。", solution: "H=70×1000/(3.086×10²²)≈2.268×10⁻¹⁸ s⁻¹。ρc=3H²/(8πG)≈9.2×10⁻²⁷ kg/m³。它是模型中的密度尺度，不是可随意填满实验室的普通物质。" },
      exampleEn: { question: "Estimate critical density for H=70 km/s/Mpc in kg/m³.", solution: "H=70×1000/(3.086×10²²)≈2.268×10⁻¹⁸ s⁻¹. Then ρc=3H²/(8πG)≈9.2×10⁻²⁷ kg/m³. This is a cosmological density scale, not ordinary material for a laboratory." },
      task: "在距离实验中分别设置 Ωm=0.3、ΩΛ=0.7 和物质主导模型，比较同 z 的 dL；写出参数先验与模型假设，不用加速单独证明空间平直。",
      taskEn: "Compare dL(z) for Ωm=0.3, ΩΛ=0.7 and matter-only models in the lab. State priors and assumptions, and do not infer flatness from acceleration alone.",
      termIds: ["dark-energy", "critical-density", "hubble-constant", "cosmic-expansion", "cmb", "cosmological-principle"], labIds: ["distance", "gravity"],
      quiz: [
        { question: "平直 FLRW 模型中各 Ωi 总和是多少？", options: ["0", "0.5", "1", "无限"], answer: 2, explanation: "Ωtot=ρtot/ρc，平直条件对应总密度等于临界密度。" },
        { question: "宇宙常数对应的理想流体状态方程参数 w 是多少？", options: ["1", "1/3", "0", "−1"], answer: 3, explanation: "Λ 等效于 p=−ρc²，因此 w=−1。" }
      ],
      quizEn: [
        { question: "What is the sum of Ωi in a flat FLRW model?", options: ["0", "0.5", "1", "Infinite"], answer: 2, explanation: "Ωtot=ρtot/ρc, and flatness requires total density equal to critical density." },
        { question: "What w corresponds to a cosmological constant?", options: ["1", "1/3", "0", "−1"], answer: 3, explanation: "Λ behaves as p=−ρc², giving w=−1." }
      ],
      sources: ["Planck Collaboration cosmological results", "Riess et al. and Perlmutter et al. supernova papers", "PDG Dark Energy review", "OpenStax Astronomy"]
    },
    {
      id: "L40", level: "frontier", order: 8,
      title: "天体生物学与可宜居环境", titleEn: "Astrobiology and Habitable Environments",
      duration: "40 分钟", durationEn: "40 min",
      summary: "跨行星科学、化学与生物学评估宜居带、液态水、生物标志和假阳性，保持证据边界。",
      summaryEn: "Combine planetary science, chemistry, and biology to assess habitable zones, liquid water, biosignatures, and false positives within clear evidence limits.",
      objectives: ["说明宜居带不是生命存在的证明", "评估生物标志的环境背景", "设计可证伪的多手段研究方案"], objectivesEn: ["Explain why the habitable zone does not prove life", "Assess environmental context for biosignatures", "Design falsifiable multi-instrument investigations"],
      prerequisites: ["L29", "L35", "L38"],
      sections: {
        intuitive: ["‘宜居带’主要指恒星辐射允许岩石行星表面在特定大气条件下维持液态水的区域，不是对生命颁发的居住许可证。金星和火星提醒我们，真实气候远比距离复杂。", "发现氧气或甲烷不等于发现生命。地质光解、火山和大气化学也能产生这些分子，需要同时寻找背景气体、表面条件和多种相互印证的证据。"],
        standard: ["经典宜居带估计依赖恒星入射辐射、反照率和温室效应，还会随恒星演化移动。潮汐锁定、海洋循环和云层不一定排除宜居，却要求更完整气候模型。", "宜居环境包括液态溶剂、能量来源、元素和相对稳定条件；地下海洋使部分冰卫星成为研究对象，即便不在传统表面宜居带。", "生物标志可分气体、表面色素、技术标志等。可靠判断需评估丰度、化学失衡、季节或时间变化、非生物产率和仪器污染，并报告检出上限。"],
        advanced: ["光谱反演存在简并：同一透射谱可能由不同云高、温度结构和气体组合拟合。贝叶斯检出概率依赖模型空间与先验，‘模型内最佳’不等于‘生命最可能’。", "生命探测应采用多重独立证据与污染控制。尚未发现生命不是宇宙无生命的证明，当前采样又极端有限；结论需区分‘宜居潜力’、‘环境证据’与‘生命证认’。"]
      },
      sectionsEn: {
        intuitive: ["The habitable zone is where stellar flux could permit surface liquid water on a rocky planet with a suitable atmosphere, not a license proving life. Venus and Mars show why distance alone is inadequate.", "Oxygen or methane alone does not establish life. Photochemistry and geology can produce them, requiring environmental gases, surface context, and multiple independent lines of evidence."],
        standard: ["Classical habitable-zone estimates depend on insolation, albedo, and greenhouse effects and shift as stars evolve. Tidal locking, ocean circulation, and clouds require fuller climate models but do not automatically preclude habitability.", "Habitable environments require solvents, energy, elements, and suitable stability. Subsurface oceans make icy moons interesting even outside classical surface habitable zones.", "Biosignatures include gases, surface pigments, and technosignatures. Interpretation needs abundances, disequilibrium, temporal behavior, abiotic production, contamination, and detection limits."],
        advanced: ["Spectral retrieval is degenerate: cloud height, thermal structure, and gas mixtures can fit similar transmission spectra. Bayesian detection depends on model space and priors; best within a model is not automatically most likely life.", "Life detection needs independent evidence and contamination control. Nondetection cannot prove a lifeless universe given extremely limited sampling; distinguish habitable potential, environmental evidence, and confirmed life."]
      },
      example: { question: "若把恒星光度增至四倍，其他条件不变且以相同入射辐射定义宜居带，其特征距离如何移动？", solution: "Flux=L/(4πd²)，保持相同 Flux 需要 d²∝L，因此 d 变为原来的 √4=2 倍。真实内外边界还依赖行星大气和恒星谱型。" },
      exampleEn: { question: "If stellar luminosity quadruples and other conditions remain fixed, how does a habitable-zone characteristic distance move at equal incident flux?", solution: "Flux=L/(4πd²), so constant flux requires d²∝L. Quadrupling L doubles d. Actual boundaries also depend on atmosphere and stellar spectrum." },
      task: "为一颗已知恒星质量、半径和行星光谱上限的系统写一页研究方案：分别给出生命、非生命和仪器解释，以及能区分它们的后续观测。",
      taskEn: "Draft a one-page study for a system with known stellar mass, radius, and planetary spectral limits. Present biological, abiotic, and instrumental hypotheses plus discriminating follow-up observations.",
      termIds: ["exoplanet", "terrestrial-planet", "luminosity", "blackbody", "spectral-type", "measurement-uncertainty"], labIds: ["spectrum", "distance", "hr"],
      quiz: [
        { question: "行星位于经典宜居带内能直接证明什么？", options: ["必有生命", "在特定假设下可能允许表面液态水", "必有氧气", "一定有人类"], answer: 1, explanation: "宜居带是气候与液态水潜力的模型区域，不是生命探测结果。" },
        { question: "解释潜在生物标志时最重要的是什么？", options: ["忽略非生物过程", "同时检验环境背景、非生物来源与污染", "只选最惊人新闻", "删除不确定度"], answer: 1, explanation: "生物与非生物解释常有简并，必须用环境和独立观测排查假阳性。" }
      ],
      quizEn: [
        { question: "What does location in a classical habitable zone directly establish?", options: ["Certain life", "Possible surface liquid water under specified assumptions", "Certain oxygen", "Certain humans"], answer: 1, explanation: "The zone models climatic liquid-water potential; it is not a life detection." },
        { question: "What matters most when interpreting a potential biosignature?", options: ["Ignore abiotic processes", "Test context, abiotic sources, and contamination", "Choose the most sensational headline", "Delete uncertainties"], answer: 1, explanation: "Biological and abiotic explanations are often degenerate and require contextual, independent tests." }
      ],
      sources: ["NASA Astrobiology Program", "National Academies: Exoplanet Science Strategy", "Catling & Kasting, Atmospheric Evolution on Inhabited and Lifeless Worlds"]
    }
  ];
})();

