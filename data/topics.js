/* 13 个跨学科专题：统一为中英双语正文、要点、来源与限制说明。 */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};
  C.topics = [
    {
      id: 'variable-stars',
      title: '变星：把亮度变化变成可检验的信号',
      titleEn: 'Variable Stars: Turning Brightness Changes into Testable Signals',
      kicker: '脉动、食变与自转，共享一套观测逻辑',
      kickerEn: 'Pulsation, eclipses and rotation share an observing logic',
      summary: '从物理机制、周期判读到测光误差，理解为什么“忽明忽暗”既可能是恒星本身的变化，也可能只是观测条件或仪器的产物。',
      summaryEn: 'From physical mechanisms to period searches and photometric errors, learn why changing brightness may arise from the star, the observing conditions or the instrument.',
      sections: [
        {
          heading: '先分类，再解释', headingEn: 'Classify before interpreting',
          body: '本征变星因半径、温度或爆发活动而改变光度；食变双星和自转调制则主要由几何或表面不均匀造成。单次变暗不能判定类型：应比较光变曲线形状、周期稳定性、颜色变化、谱线以及是否存在第二极小。云、月光、失焦和比较星错误都可能制造伪信号。',
          bodyEn: 'Intrinsic variables change luminosity through radius, temperature or eruptive activity, whereas eclipsing binaries and rotational modulation mainly involve geometry or uneven surfaces. A single fading event cannot establish a class: compare light-curve shape, period stability, colours, spectra and any secondary minimum. Clouds, moonlight, defocus and incorrect comparison stars can all mimic variability.'
        },
        {
          heading: '脉动与宇宙距离', headingEn: 'Pulsation and cosmic distance',
          body: '造父变星和天琴座 RR 型变星的脉动周期与光度存在统计关系，是距离阶梯的重要环节，但不同类别不能混用同一条标定。金属丰度、星际消光、拥挤、光变曲线类型和观测波段都会影响结果。使用关系前应确认适用样本与零点，并把距离误差与周期、流量和定标的不确定度一起传播。',
          bodyEn: 'Cepheids and RR Lyrae variables follow statistical period–luminosity relations used in the distance ladder, but distinct classes require distinct calibrations. Metallicity, extinction, crowding, light-curve morphology and passband all matter. Before applying a relation, verify its applicable sample and zero point, and propagate uncertainty from period, flux and calibration into the distance.'
        },
        {
          heading: '食变与凌星：几何决定可见性', headingEn: 'Eclipses and transits: geometry controls visibility',
          body: '当双星轨道接近侧向时，一颗星可能遮挡另一颗；食深取决于有效温度、半径、临边昏暗和轨道倾角。椭球调制或反射效应还能在食外留下起伏。系外行星凌星也利用类似的几何，但行星通常只遮挡很小一部分恒星光，因此必须排除背景食双星、混合光和仪器趋势。',
          bodyEn: 'A binary can eclipse when its orbit is nearly edge-on. Eclipse depth depends on effective temperatures, radii, inclination and limb darkening, while ellipsoidal or reflection effects can produce variation outside eclipse. Exoplanet transits use similar geometry, but planets usually block only a small stellar fraction, so background eclipsing binaries, blended light and instrumental trends must be excluded.'
        },
        {
          heading: '用重复观测约束周期', headingEn: 'Constrain the period with repeated observations',
          body: '在同一测光系统、相近波段和稳定曝光策略下记录目标与比较星，保存带时区的观测时刻、天气、月相、仪器和定标信息。将候选时刻按周期折叠后检查相位覆盖、第二解和采样别名；不要把最平滑的一条曲线自动视为正确答案。视觉估计、CCD 测光与自动巡天各有偏差，交叉核对独立数据比单纯增加曝光次数更重要。',
          bodyEn: 'Observe target and comparison stars in the same system, passband and stable exposure strategy, retaining timestamps with time zone, weather, Moon phase, equipment and calibration. Fold candidate times and inspect phase coverage, alternative periods and sampling aliases; the smoothest curve is not automatically correct. Visual estimates, CCD photometry and surveys have different biases, so independent cross-checks matter more than simply adding exposures.'
        }
      ],
      takeaways: ['先证伪天气、仪器和比较星问题，再讨论恒星物理。', '周期—光度关系依赖类别、波段、样本与定标。', '保存原始测光、定标与筛选规则，允许他人复算。'],
      takeawaysEn: ['Exclude weather, instrument and comparison-star problems before invoking stellar physics.', 'Period–luminosity relations depend on class, passband, sample and calibration.', 'Retain raw photometry, calibration and rejection rules so others can reproduce the analysis.'],
      sources: ['AAVSO, Variable Star of the Season and observing guides', 'John R. Percy, Understanding Variable Stars', 'Carroll & Ostlie, An Introduction to Modern Astrophysics'],
      limitations: '目视估计带有观察者与训练差异；自动测光也会受算法、拥挤和定标影响。分类可随新证据改变，本文不提供具体变星的实时预测。',
      limitationsEn: 'Visual estimates vary with observer and training, while automated photometry is sensitive to algorithms, crowding and calibration. Classifications can change with new evidence; this topic provides no live predictions for individual variables.'
    },
    {
      id: 'exoplanets',
      title: '系外行星：从微小信号到世界画像',
      titleEn: 'Exoplanets: From Tiny Signals to Worlds',
      kicker: '凌星、视向速度与光谱互相校验',
      kickerEn: 'Transits, radial velocities and spectra cross-check one another',
      summary: '学习行星检测的几何与统计前提，区分候选体、确认行星和宜居带推断，并认识质量、半径与大气反演中的简并。',
      summaryEn: 'Learn the geometric and statistical requirements of planet detection, distinguish candidates from confirmed planets and habitable-zone claims, and explore degeneracies in mass, radius and atmospheric retrievals.',
      sections: [
        {
          heading: '行星主要通过间接证据被发现', headingEn: 'Planets are detected mainly through indirect evidence',
          body: '行星通常比恒星暗得多。凌星测量恒星流量的周期性下降；视向速度测量恒星绕系统质心运动造成的谱线位移；直接成像在特定年轻、宽轨道或高对比度条件下分离行星光。测时方法还可利用凌星时刻的微小偏移。不同方法对质量、轨道和亮度有不同选择偏好，单一异常很少足以确认行星。',
          bodyEn: 'Planets are usually far fainter than their stars. Transits measure periodic stellar flux loss, radial velocities track stellar spectral shifts around the barycentre, and direct imaging separates planetary light under selected young, wide-orbit or high-contrast conditions. Timing methods seek small transit-time offsets. Each method selects different masses, orbits and brightness regimes, so one anomaly rarely confirms a planet.'
        },
        {
          heading: '凌星不是简单的影子比例', headingEn: 'A transit is not merely a shadow ratio',
          body: '在忽略临边昏暗且行星完全进入恒星盘面的近似下，流量下降约等于行星半径与恒星半径之比的平方。实际形状还受轨道倾角、撞击参数、恒星表面亮度、卫星活动和恒星黑子影响。背景食双星、食双星中的第三颗光或不同距离的混合星都可能稀释信号，因此需要成像、光谱和独立测光排查。',
          bodyEn: 'Ignoring limb darkening and assuming the planet lies fully within the stellar disk, the flux loss is approximately the square of the planet-to-star radius ratio. The real shape also depends on inclination, impact parameter, surface brightness, stellar activity and spots. Background eclipsing binaries, blended stars or third light can dilute a signal, requiring high-resolution imaging, spectroscopy and independent photometry.'
        },
        {
          heading: '质量、半径与大气并不唯一', headingEn: 'Mass, radius and atmosphere are not unique',
          body: '凌星给出半径尺度，视向速度在轨道倾角已知时约束质量；缺少倾角时，视向速度通常只给质量下限。质量与半径可检验内部模型，但成分、年龄、热状态和大气损失常相互补偿。透射光谱、发射光谱和相位曲线提供补充信息，不过云、霾、恒星污染与检索参数选择会限制结论。',
          bodyEn: 'Transits constrain radius, while radial velocities constrain mass when inclination is known; without inclination they often provide only a minimum mass. Mass and radius test interior models, but composition, age, thermal state and atmospheric loss can compensate for one another. Transmission and emission spectra and phase curves add evidence, yet clouds, hazes, stellar contamination and retrieval choices limit interpretation.'
        },
        {
          heading: '宜居带只是条件筛选，不是生命证据', headingEn: 'The habitable zone is a screen, not evidence of life',
          body: '宜居带通常指在给定恒星和大气假设下，表面液态水可能长期存在的轨道范围。它不保证水、合适大气、磁场或生命存在，也不能替代对具体行星环境的测量。统计发生率还要校正巡天窗口、探测效率、漏检与恒星噪声；小样本、短基线和对类地行星的低敏感度都会造成偏差。',
          bodyEn: 'The habitable zone is usually the orbital range where surface liquid water could persist under specified stellar and atmospheric assumptions. It guarantees neither water, a suitable atmosphere, a magnetic field nor life, and it cannot replace environmental measurements. Occurrence statistics must correct for survey windows, detection efficiency, missed signals and stellar noise; small samples, short baselines and low sensitivity to Earth analogues bias results.'
        }
      ],
      takeaways: ['把候选、确认与宜居性分成不同证据等级。', '联合多种方法比把单一测量解释得过满更可靠。', '查询星表时保留版本、确认来源与参数不确定度。'],
      takeawaysEn: ['Treat candidacy, confirmation and habitability as separate evidence levels.', 'Combining methods is safer than over-interpreting one measurement.', 'Retain catalogue versions, confirmation references and parameter uncertainties.'],
      sources: ['NASA Exoplanet Archive, Confirmed Planets and documentation', 'NASA Exoplanet Exploration, Detection methods', 'Joshua N. Winn, Exoplanet Transits and Occultations'],
      limitations: '已确认样本仍强烈偏向较易探测的行星；恒星活动、仪器系统误差和大气模型简并可能造成误判。宜居带边界随模型变化，本文不宣称任何具体行星适合生命。',
      limitationsEn: 'Confirmed samples remain biased toward easier-to-detect planets; stellar activity, instrumental systematics and atmospheric-model degeneracies can mislead. Habitable-zone limits depend on the model, and no particular planet is claimed here to support life.'
    },
    {
      id: 'galaxies',
      title: '星系天文学：从光点形状到宇宙结构',
      titleEn: 'Galaxy Astronomy: From Light-Point Shapes to Cosmic Structure',
      kicker: '形态、红移、动力学与多波段证据',
      kickerEn: 'Morphology, redshift, dynamics and multiband evidence',
      summary: '把星系看作恒星、气体、尘埃、暗物质与中心黑洞共同演化的系统，理解形态分类、距离推断和观测选择效应。',
      summaryEn: 'Treat galaxies as evolving systems of stars, gas, dust, dark matter and central black holes, while learning how morphology, distance inference and selection effects shape our view.',
      sections: [
        {
          heading: '形态分类不是一条固定演化路线', headingEn: 'Morphology is not a fixed evolutionary sequence',
          body: '旋涡、椭圆和不规则是便于描述观测结构的类别，不等于天体必然依次经过的生命阶段。倾角、波段、尘埃、分辨率与并合历史都会改变外观。哈勃形态序列仍有统计用途，但“早型”表示形态类别，不能直接读成更老或更早形成。',
          bodyEn: 'Spiral, elliptical and irregular categories describe observed structures rather than a mandatory evolutionary sequence. Inclination, wavelength, dust, resolution and merger history alter appearance. The Hubble sequence remains statistically useful, but “early type” is a morphological label, not a direct claim of older age or earlier formation.'
        },
        {
          heading: '红移、距离与宇宙膨胀', headingEn: 'Redshift, distance and cosmic expansion',
          body: '星系光谱线红移可由宇宙膨胀、引力势和相对运动共同贡献。在低红移、近似均匀膨胀的范围内，哈勃关系提供距离估计；本动速度、速度弥散、流量定标和选择函数会引入散布。高红移解释还依赖宇宙学参数，不能把不同红移定义或光度距离与共动距离混用。',
          bodyEn: 'Galaxy spectral redshift can include cosmic expansion, gravitational potential and relative motion. At low redshift under approximately homogeneous expansion, the Hubble relation estimates distance, with scatter from peculiar velocities, dispersion, flux calibration and selection functions. High-redshift interpretation depends on cosmological parameters; redshift definitions, luminosity distance and comoving distance must not be interchanged.'
        },
        {
          heading: '动力学与引力透镜检验不可见质量', headingEn: 'Dynamics and gravitational lensing test unseen mass',
          body: '旋转曲线、速度弥散、X 射线气体和引力透镜提供互补的质量约束。不同尺度和半径的测量有时不完全一致，可能涉及恒星质量估计、非圆运动、投影、反馈或替代引力模型。结论应报告所用假设和误差，不能把某一条旋转曲线直接当成对所有星系的完整证明。',
          bodyEn: 'Rotation curves, velocity dispersions, X-ray gas and gravitational lensing provide complementary mass constraints. Measurements at different scales or radii can differ, potentially because of stellar mass estimates, non-circular motion, projection, feedback or alternative gravity models. Conclusions must state assumptions and uncertainties; one rotation curve is not a complete demonstration for every galaxy.'
        },
        {
          heading: '多波段拼出恒星、气体与成长史', headingEn: 'Multiband light reveals stars, gas and growth',
          body: '紫外、可见光、红外、射电与 X 射线分别追踪年轻恒星、尘埃、冷气体、磁场和高温等离子体。亮区不一定代表同一种物质，天空变暗也不能只按面积估计。活动星系核反馈会加热或驱赶气体，但因果方向需结合时间尺度、空间分辨率和对照样本，而非仅凭相关性。',
          bodyEn: 'Ultraviolet, visible, infrared, radio and X-ray observations trace young stars, dust, cold gas, magnetic fields and hot plasma respectively. Bright regions need not represent the same material, and sky background cannot be inferred from area alone. Active-galactic-nucleus feedback may heat or expel gas, but causality requires timescales, spatial resolution and comparison samples rather than correlation alone.'
        }
      ],
      takeaways: ['把形态当作描述，不要当作唯一命运。', '距离与质量结论必须写明模型、尺度和误差。', '跨波段相似结构是线索，仍需独立物理检验。'],
      takeawaysEn: ['Use morphology as a description, not a unique destiny.', 'State the model, scale and uncertainty behind distance and mass claims.', 'Cross-band similarities are clues that still require independent physical tests.'],
      sources: ['Linda S. Sparke & John S. Gallagher III, Galaxies in the Universe', 'Carroll & Ostlie, An Introduction to Modern Astrophysics', 'NASA/ESA Hubble Space Telescope, Galaxy science resources'],
      limitations: '遥远星系受到投影、分辨率、波段红移和选择效应影响；质量模型与宇宙学参数具有简并。本文省略大量天体类型和正在进行争论的细节。',
      limitationsEn: 'Distant galaxies are affected by projection, resolution, band shifting and selection; mass models and cosmological parameters are degenerate. Many galaxy classes and active debates are necessarily omitted.'
    },
    {
      id: 'astronomy-time-calendars',
      title: '天文与时间历法：太阳、星钟与节气',
      titleEn: 'Astronomy, Time and Calendars: Sun, Star Clocks and Solar Terms',
      kicker: '把均匀时、地方时与季节刻度分开',
      kickerEn: 'Separate uniform time, local time and seasonal scales',
      summary: '从真太阳时、平太阳时和日晷出发，连接星钟、太阳黄经、二十四节气与古代计时器具，并说明它们为何不能直接互换。',
      summaryEn: 'Connect apparent and mean solar time with sundials, star clocks, solar longitude, the twenty-four solar terms and historical timekeepers, while explaining why these scales are not interchangeable.',
      sections: [
        {
          heading: '真太阳时不是均匀时', headingEn: 'Apparent solar time is not uniform time',
          body: '真太阳时以太阳的视运动定义，地方真太阳正午是太阳上中天的时刻。地球公转轨道的椭圆性和地轴倾斜使太阳日长度季节性地变化，因此机械钟使用均匀的平太阳时。时差描述两者之差，并随日期改变；把钟表时间直接当作太阳位置，会遗漏经度、时区和时差。',
          bodyEn: 'Apparent solar time follows the Sun’s apparent motion, with local apparent noon at upper culmination. Orbital eccentricity and axial tilt make the solar day vary seasonally, whereas mechanical clocks use uniform mean solar time. The equation of time describes their difference and changes with date; clock time alone omits longitude, time zone and this offset.'
        },
        {
          heading: '日晷记录的是影子的几何', headingEn: 'A sundial records shadow geometry',
          body: '地平日晷的晷面平行于赤道平面，晷针指向天极，影端位置可转换成时角。水平日晷则需按纬度布置时刻线，不能把北半球成品直接平移到南半球或任意纬度。建筑物遮光、晷针厚度、季节时制和子午线偏差都会改变读数；日晷显示地方太阳时，而不是统一的标准时钟。',
          bodyEn: 'An equatorial sundial has its dial parallel to the celestial equator and its style directed toward a celestial pole, so the shadow tip maps to hour angle. A horizontal dial needs latitude-specific hour lines and cannot simply transfer between hemispheres or latitudes. Obstructions, style thickness, seasonal hours and meridian offset alter readings; a sundial shows local solar time, not a unified standard clock.'
        },
        {
          heading: '星钟靠周月运动估计时刻', headingEn: 'Star clocks use nightly rotation',
          body: '北斗等星群绕北天极的周日位置可作为粗略计时线索，不同文化和时代采用不同约定。读数需要同时知道日期、纬度、观星方向和所用星图，并校正观测者位置与真北极附近的目标。云、光污染、岁差造成的坐标变化以及星群形状的模糊性，使星钟更适合交叉核对，不能替代精密守时。',
          bodyEn: 'The nightly position of groups such as the Dipper around the north celestial pole can give rough time cues under different cultural conventions. Reading requires date, latitude, viewing direction and the chosen chart, with corrections for location and the offset from the true pole. Clouds, light pollution, precession and ambiguous asterism shapes make star clocks useful for cross-checking, not precision timekeeping.'
        },
        {
          heading: '太阳黄经与二十四节气', headingEn: 'Solar longitude and the twenty-four solar terms',
          body: '现代常用的节气定义把太阳视黄经按黄道每增加约十五度划分为二十四等份，春分对应黄经零度的约定。它是天文季节刻度，不等同于各地实际气温，也不保证同一天出现相同物候。古代历法还存在平气与定气等处理方式，引用古日期时必须说明所用历法和年代。',
          bodyEn: 'The common modern definition divides the ecliptic into twenty-four equal solar-longitude intervals of about fifteen degrees, with the vernal equinox assigned zero longitude. It is an astronomical seasonal scale, not a map of local temperature or phenology. Historical calendars also used different equal-instant or mean-term schemes, so ancient dates require their stated calendar and epoch.'
        },
        {
          heading: '古代计时器具需要校准', headingEn: 'Historical timekeepers required calibration',
          body: '漏刻、水钟、燃香和更次等制度把时间转化为流量、长度、标记或守夜安排。它们可以服务生活与仪式，但装置会受水位、温度、燃料和人为操作影响。古代“时辰”或季节性时长也不能直接按固定小时换算；解释诗文和史料中的时刻，要区分计时原理、制度规定与具体观测记录。',
          bodyEn: 'Clepsydrae, water clocks, incense and night watches converted time into flow, length, marks or duty schedules. They served daily and ritual needs, yet water level, temperature, fuel and operation introduced variation. Historical double-hours or seasonal hours cannot simply be converted to fixed hours; reading a time in literature or records requires separating the device, institutional rule and actual observation.'
        }
      ],
      takeaways: ['钟表时、地方太阳时和节气是三种不同刻度。', '星钟与日晷都要知道位置、日期和校准条件。', '引用古代时刻时注明历法、制度和史料版本。'],
      takeawaysEn: ['Clock time, local solar time and solar terms are distinct scales.', 'Star clocks and sundials both require location, date and calibration conditions.', 'Identify the calendar, institutional convention and source edition when citing historical times.'],
      sources: ['Royal Museums Greenwich, Time and Longitude resources', 'NOAA Solar Calculator documentation', 'Jean Meeus, Astronomical Algorithms', '《周髀算经》与历代天文志，引用时核对版本'],
      limitations: '星钟、日晷和古代计时方式的地区与时代差异很大；现代公式用于解释几何，不保证复原某一历史装置的实际精度。节气日期还受所用时间标准和历法版本影响。',
      limitationsEn: 'Star clocks, sundials and historical timekeeping varied greatly by region and period. Modern equations explain geometry but do not reconstruct a particular device’s practical accuracy. Solar-term dates also depend on the adopted time standard and calendar version.'
    },
    {
      id: 'geographic-measurement',
      title: '地理测量进阶：高度、经度与磁北',
      titleEn: 'Geographic Measurement: Altitude, Longitude and Magnetic North',
      kicker: '把天空观测变成可复核的定位',
      kickerEn: 'Turn sky observations into reproducible positioning',
      summary: '用正午太阳高度、过中天事件和罗盘偏角建立定位推理，明确纬度、经度、磁偏角与时间校准之间的边界。',
      summaryEn: 'Build positioning reasoning from noon solar altitude, meridian transits and compass declination, while defining the boundaries between latitude, longitude, magnetic variation and time calibration.',
      sections: [
        {
          heading: '正午太阳高度约束纬度', headingEn: 'Noon solar altitude constrains latitude',
          body: '对给定日期和时刻，太阳赤纬可从星历获得。若太阳在当地上中天，且忽略折射与太阳视半径，几何关系为地平高度等于九十度减去观测者纬度与太阳赤纬之差的绝对值。使用前要确定太阳位于天顶哪一侧；近天顶、多云或地面遮挡时，简单读数可能产生多解或很大误差。',
          bodyEn: 'For a given date and time, solar declination comes from an ephemeris. At local upper culmination, neglecting refraction and the solar radius, altitude equals ninety degrees minus the absolute difference between observer latitude and solar declination. Establish which side of the zenith the Sun occupies; near-zenith passages, clouds and obstructions can cause ambiguity or large errors.'
        },
        {
          heading: '经度差来自同一事件的时间差', headingEn: 'Longitude difference comes from timing the same event',
          body: '地球相对太阳的平均自转约为每二十四小时转过三百六十度，因此经度差与平太阳时差可近似按每小时十五度换算。关键是比较同一基准、同一日期和同一事件；无线电校时、网络时间和星历应有可信来源。时区、夏令时、时差、观测时刻误差与经度符号都会累积，不能只凭一块未校准的表推断经度。',
          bodyEn: 'Earth rotates about three hundred sixty degrees relative to the mean Sun in roughly twenty-four hours, giving an approximate longitude conversion of fifteen degrees per hour. The essential comparison uses the same reference, date and event, with trustworthy radio, network or ephemeris timing. Time zones, daylight saving, the equation of time, timestamp errors and longitude sign conventions all accumulate, so an uncalibrated watch alone cannot determine longitude.'
        },
        {
          heading: '磁北不等于真北', headingEn: 'Magnetic north is not true north',
          body: '罗盘沿当地磁场水平分量定向，磁偏角是磁北与真北的夹角，随地点和时间变化；磁倾角描述磁场相对水平面的倾斜。罗盘读数还可能受铁器、车辆、电器、地质异常和使用姿态影响。历史图件上的偏角属于当时当地模型，转用于现代导航前必须注明模型版本与年代，并优先使用官方地磁资料。',
          bodyEn: 'A compass aligns with the local horizontal magnetic field. Declination is the angle between magnetic and true north and varies with place and time; inclination describes the field’s tilt relative to the horizontal. Readings can also shift with iron, vehicles, electronics, geological anomalies and instrument handling. Historical declination belongs to its place and epoch, so modern use requires a stated model version and official geomagnetic references.'
        },
        {
          heading: '建立误差预算，而不是堆叠技巧', headingEn: 'Build an error budget, not a stack of tricks',
          body: '先固定坐标基准、地图投影和真北或网格北定义，再分别估计太阳位置、地平遮挡、计时、罗盘和地图读数的误差。多次重复只能减少随机分散，不能自动修正系统偏差。野外观测应保留原始角度、时间、仪器、天气和修正量；安全定位仍以合适地图、训练、备用方案和当地规定为主。',
          bodyEn: 'First fix the coordinate datum, map projection and definition of true or grid north, then estimate errors from solar position, horizon obstruction, timing, compass and map reading separately. Repetition reduces random scatter but does not automatically remove systematic bias. Preserve raw angles, times, equipment, weather and corrections; safe positioning still rests on suitable maps, training, backups and local rules.'
        }
      ],
      takeaways: ['纬度来自天体高度，经度来自事件时间差。', '罗盘偏角必须绑定地点、日期与地磁模型。', '分别记录随机分散与系统偏差，保留原始观测。'],
      takeawaysEn: ['Latitude follows celestial altitude; longitude follows event-time differences.', 'Compass declination must be tied to place, date and geomagnetic model.', 'Record random scatter and systematic bias separately, retaining raw observations.'],
      sources: ['NOAA Solar Calculator documentation', 'Royal Museums Greenwich, Longitude and navigation resources', 'US Army Field Manual FM 3-25.26, Map Reading and Land Navigation', 'British Geological Survey, Geomagnetism resources'],
      limitations: '简单高度与经度公式省略折射、地平俯角、太阳半径和地形修正，不能用于高精度定位。磁偏角模型具有适用范围和预测误差，罗盘在强异常区尤其不可靠。',
      limitationsEn: 'Simple altitude and longitude formulas omit refraction, horizon dip, solar radius and terrain corrections and are unsuitable for high-precision positioning. Geomagnetic models have validity limits and prediction errors, and compasses can be especially unreliable near strong anomalies.'
    },
    {
      id: 'chinese-sky-heritage',
      title: '二十八宿、浑仪与圭表：诗词里的天文',
      titleEn: 'Twenty-Eight Mansions, Armillary Spheres and Gnomons: Astronomy in Poetry',
      kicker: '观测体系、仪器和文学意象各有证据',
      kickerEn: 'Observational systems, instruments and literary imagery have distinct evidence',
      summary: '把三垣二十八宿、浑天观测仪器、圭表与古代诗文放在同一视野，同时区分星官传统、现代星座和历史解释。',
      summaryEn: 'Place the Three Enclosures, Twenty-Eight Mansions, armillary instruments, gnomons and classical poetry in one view while distinguishing asterism traditions, modern constellations and historical interpretations.',
      sections: [
        {
          heading: '二十八宿是传统星官体系', headingEn: 'The Twenty-Eight Mansions form a traditional asterism system',
          body: '二十八宿沿黄道附近组织传统星官，并与四象、三垣等观念相联系。它们是历史形成的天区划分，成员数和边界随时代演变，并不等同于二十八个现代星座，也不意味着每个宿都占相同角度。核对古星名时应使用对应时代的星表与复原研究，避免把现代坐标直接反投成唯一古代答案。',
          bodyEn: 'The Twenty-Eight Mansions organise traditional asterisms along the zodiacal band and connect with the Four Symbols and Three Enclosures. These historical regions changed in membership and boundaries: they are not twenty-eight modern constellations or equal angular divisions. Ancient star names require period-specific catalogues and reconstruction studies, rather than a simple backward projection of modern coordinates.'
        },
        {
          heading: '浑仪与圭表回答不同问题', headingEn: 'Armillary spheres and gnomons answer different questions',
          body: '历代浑仪形式多样，可用环圈表示赤道、黄道、子午圈等参考，并配合窥管观测天体方向；其具体结构与刻度需按时代说明。圭表主要以正午影长和表影端点研究季节与太阳周年运动，也可用于其他几何测量。不能把两者都笼统称为“看星星的仪器”，或把现代经纬仪功能直接套到古代装置上。',
          bodyEn: 'Armillary instruments varied across dynasties, using rings to represent equatorial, ecliptic, meridian and other reference circles together with sighting components. Their structures and graduations must be described by period. Gnomons primarily studied seasonal and annual solar motion through noon shadow lengths and endpoints, and could support other geometric measurements. Neither should be reduced to a generic “star viewer” or assigned modern theodolite functions.'
        },
        {
          heading: '正午影长把季节写在地面', headingEn: 'Noon shadows write the seasons on the ground',
          body: '在北半球中纬度，夏季正午表影通常较短，冬季较长；变化来自太阳赤纬和当地纬度。若使用固定垂直表杆，地面水平、正午判定和影端定义都会影响结果。连续记录可以比较季节趋势，但单次影长不足以单独确定精确节气日期，也不能忽略折射、表高与端点判读。',
          bodyEn: 'At northern mid-latitudes, noon shadows are generally shorter in summer and longer in winter because of solar declination and local latitude. A fixed vertical gnomon still requires level ground, a reliable noon and a defined shadow endpoint. Repeated records reveal seasonal trends, but one shadow cannot determine an exact solar-term date or eliminate refraction, gnomon-height and endpoint-reading effects.'
        },
        {
          heading: '诗词提供线索，不自动提供星历', headingEn: 'Poetry offers clues, not an automatic ephemeris',
          body: '《诗经·豳风·七月》中的“七月流火”常被联系到大火星的周年位置变化，但解释必须结合历法、文本和历代注疏；“东有启明，西有长庚”也把金星形象嵌入语言。牵牛、织女与银河的诗歌意象来自真实星象，又被人际情感重塑。引用时宜说明哪一层是观测、哪一层是文学表达。',
          bodyEn: '“Fire goes down in the seventh month” in the Book of Songs is often linked to the annual changing position of a bright red star, but interpretation requires the calendar, text and commentary tradition. “Bright in the east, long-setting in the west” likewise embeds Venus in language. The Cowherd, Weaver Girl and Milky Way imagery draws on real sky patterns and reshapes them through human emotion; distinguish observation from literary expression when citing it.'
        }
      ],
      takeaways: ['二十八宿不是现代星座的逐一直译。', '浑仪与圭表需按时代、结构和用途分别理解。', '诗词可提出天文线索，结论仍要文本与观测双重支持。'],
      takeawaysEn: ['The Twenty-Eight Mansions are not a one-to-one translation of modern constellations.', 'Armillary instruments and gnomons require period-specific structural and functional interpretation.', 'Poetry can suggest astronomical clues, but conclusions need both textual and observational support.'],
      sources: ['中国天文学史整理研究小组，《中国天文学史》', '《史记·天官书》', '《步天歌》', '《诗经·豳风·七月》及历代注疏'],
      limitations: '古代星官复原和仪器用途依赖传世文献、考古材料与现代研究，常有不同方案。本文只选代表性例子，不能以一篇诗文推出唯一星象日期或覆盖全部地区传统。',
      limitationsEn: 'Reconstructing ancient asterisms and instruments depends on transmitted texts, archaeology and modern research, which can yield competing accounts. These representative examples cannot turn a poem into a unique celestial date or represent every regional tradition.'
    },
    {
      id: 'astrophotography-workflow',
      title: '摄影后期：堆栈、星轨与光污染色彩',
      titleEn: 'Astrophotography Processing: Stacking, Star Trails and Light-Pollution Colour',
      kicker: '先保护原始信息，再谈画面风格',
      kickerEn: 'Preserve original information before styling the image',
      summary: '建立从校准、对齐堆栈到星轨合成和色彩处理的线性工作流，避免把噪声放大、拼接痕迹或屏幕色彩误认为科学信息。',
      summaryEn: 'Build a linear workflow from calibration and aligned stacking to star-trail compositing and colour processing, avoiding confusion between amplified noise, blending artefacts, screen colour and scientific information.',
      sections: [
        {
          heading: '校准与线性数据是起点', headingEn: 'Calibration and linear data come first',
          body: '偏置、暗电流和平场针对不同仪器效应，暗帧还需匹配曝光、增益和温度等条件。校准不会修复坏像素、耀斑或漏光，也不应替代观测时控制。堆栈前保留原始文件与处理参数，在线性数据上完成配准、天光背景和基础定标，谨慎使用会改变数据分布的步骤。',
          bodyEn: 'Bias, dark and flat frames address different instrumental effects, and darks must match exposure, gain, temperature and related conditions. Calibration cannot repair bad pixels, ghosts or light leaks, nor replace good observing practice. Retain originals and settings, and perform registration, sky-background work and basic calibration in linear data before cautiously using operations that alter the data distribution.'
        },
        {
          heading: '堆栈提高可靠性，不创造细节', headingEn: 'Stacking improves reliability, not invented detail',
          body: '对齐后堆栈可降低随机噪声并处理宇宙射线等离群帧，但漂移、色差、场曲、旋转和不同天光背景会降低一致性。拒绝阈值过强会删去暗弱目标，过弱会留下异常。平均、求和或中值各有假设；输出前应检查残差、星形、背景均匀度和边缘信息，不能把更多帧数当作无代价提升。',
          bodyEn: 'Aligned stacking can reduce random noise and reject cosmic-ray outliers, but drift, chromatic effects, field curvature, rotation and changing sky backgrounds reduce consistency. Over-aggressive rejection removes faint targets, while weak thresholds retain artefacts. Mean, sum and median methods make different assumptions; inspect residuals, stars, background uniformity and edges rather than treating more frames as a free improvement.'
        },
        {
          heading: '星轨是几何轨迹与曝光选择', headingEn: 'Star trails are geometric tracks shaped by exposure choices',
          body: '固定相机、关闭防抖并使用稳固支架，是获得可预测轨迹的前提；若借赤道仪承托相机，应关闭跟踪。绕极轨迹的中心由极轴指向决定，轨迹长度受总积分时间影响。亮星饱和、城市照明、间歇云和前景曝光变化会破坏合成；若分别拍摄前景与天空，应记录并合理处理色温、视差、焦点和运动模糊，而不是掩盖拼接边界。',
          bodyEn: 'A fixed camera, disabled stabilisation and a stable support are prerequisites for predictable tracks; if an equatorial mount supports the camera, tracking must be off. The circumpolar centre depends on polar alignment, and trail length depends on integrated exposure. Saturated stars, urban lighting, intermittent cloud and changing foreground exposure can spoil a composite. Separate sky and foreground exposures require consistent treatment of colour temperature, parallax, focus and motion blur rather than hidden seams.'
        },
        {
          heading: '光污染会改变色彩与动态范围', headingEn: 'Light pollution alters colour and dynamic range',
          body: '天光会抬高背景、压缩暗弱信号，其颜色随灯具光谱、气溶胶、月光和相机响应变化。宽带滤镜去除偏色可能同时削弱目标颜色；窄带图像映射为可见色属于表达选择，不是天体“真实颜色”的直接测量。后期应保留线性数据、说明色彩空间与白平衡依据，并把审美处理与用于测光的图像分开保存。',
          bodyEn: 'Skyglow raises the background and compresses faint signals, with colour shaped by lamp spectra, aerosols, moonlight and camera response. Removing a broadband cast can also weaken target colour; mapping narrow-band data to visible colours is an expressive choice, not a direct measurement of an object’s “true colour”. Retain linear data, document colour space and white-balance rationale, and keep aesthetic products separate from images used for photometry.'
        }
      ],
      takeaways: ['校准帧要匹配仪器与观测条件。', '堆栈结果需要残差和异常帧检查。', '窄带伪彩、光污染校正与白平衡都应明确标注。'],
      takeawaysEn: ['Calibration frames must match equipment and observing conditions.', 'Inspect stacking residuals and rejected frames.', 'Label narrow-band false colour, light-pollution correction and white-balance choices explicitly.'],
      sources: ['Siril documentation', 'PixInsight Reference Documentation', 'Adobe, Camera Raw help', 'Robert Gendler, Lessons in Astrophotography'],
      limitations: '相机、滤镜与处理软件差异很大，本文不提供统一参数。严重光污染、饱和、云和漏光可能无法通过后期可靠恢复；任何显示色彩都受屏幕与色彩空间影响。',
      limitationsEn: 'Cameras, filters and software differ too much for universal settings. Severe light pollution, clipping, clouds and light leaks may not be recoverable, and all displayed colours depend on the screen and colour space.'
    },
    {
      id: 'light-pollution',
      title: '光污染：生态、健康与暗夜保护',
      titleEn: 'Light Pollution: Ecology, Health and Dark-Night Protection',
      kicker: '暗夜不只是天文资源，也是共享环境',
      kickerEn: 'Dark nights are shared environmental resources, not only astronomical assets',
      summary: '从光谱、亮度、时间和方向理解人工夜间光，区分生态与健康证据强度，并用减少、遮挡、调光和暖色等层级推动保护。',
      summaryEn: 'Understand artificial light at night through spectrum, intensity, timing and direction, distinguish ecological and health evidence, and pursue protection through reduction, shielding, dimming and warmer-light hierarchies.',
      sections: [
        {
          heading: '光污染不只有天空发亮', headingEn: 'Light pollution is more than skyglow',
          body: '人工夜间光包括天空辉光、眩光、侵入住宅或栖息地的光，以及不必要照明造成的能量消耗。天顶亮度不能完整描述生态暴露：水平照度、光谱、持续时间、闪烁、季节和照明方向都重要。蓝色成分通常更容易造成散射，但“越暖越安全”不是无条件规律，仍需控制总量、时长和落光。',
          bodyEn: 'Artificial light at night includes skyglow, glare, intrusion into homes or habitats and energy wasted on unnecessary lighting. Zenith brightness alone cannot describe ecological exposure: horizontal illuminance, spectrum, duration, flicker, season and direction all matter. Blue content often scatters more readily, but “warmer is always safe” is not an unconditional rule; total output, duration and spill still need control.'
        },
        {
          heading: '生态响应取决于物种与暴露', headingEn: 'Ecological responses depend on species and exposure',
          body: '光可以改变动物的昼夜节律、迁徙、捕食与避敌、植物物候以及昆虫聚集，但效应随物种、生命阶段、季节和光谱变化。相关性研究能提出风险线索，因果判断还需要控制其他城市化因素、进行剂量梯度或干预实验。保护评估应关注具体栖息地与关键时段，而不是只看某一晚肉眼看到多少星。',
          bodyEn: 'Light can alter circadian rhythms, migration, predation, predator avoidance, plant phenology and insect aggregation, but responses vary with species, life stage, season and spectrum. Correlations identify risks, while causality needs controls for other urban factors, dose gradients or intervention experiments. Assessment should target habitats and critical periods rather than only the number of stars visible on one night.'
        },
        {
          heading: '健康证据要表述边界', headingEn: 'Health evidence requires careful boundaries',
          body: '夜间光可影响部分人的褪黑素分泌与昼夜节律，但健康结局还受作息、轮班、社会因素和个人差异影响。流行病学关联不等于单一致病机制，也不能把普通室外照明的健康风险与高强度职业暴露混为一谈。对睡眠问题应依据可靠医学建议，而不是把某一种灯具或亮度阈值宣传为普适诊疗方案。',
          bodyEn: 'Night-time light can affect melatonin and circadian timing in some people, but health outcomes also depend on schedules, shift work, social conditions and individual variation. Epidemiological association does not establish one mechanism, and ordinary outdoor lighting should not be conflated with high-intensity occupational exposure. Sleep concerns require reliable medical advice, not universal diagnostic claims about one lamp or brightness threshold.'
        },
        {
          heading: '暗夜保护要落实到照明决策', headingEn: 'Dark-night protection must change lighting decisions',
          body: '先判断是否真的需要照明，再降低功率与开启时长，使用全截光灯具把光投向任务区域，并根据场景选择光谱和控制方式。政策、设计与维护同样重要：定时、感应和闭灯可以减少无效暴露，但不恰当的频闪或突然切换也可能带来问题。暗夜地点认证不是永久保证，社区同意、生态承载和持续监测必须并行。',
          bodyEn: 'First ask whether light is needed, then reduce output and operating hours, use fully shielded fixtures to direct light to the task, and choose spectrum and controls for the setting. Policy, design and maintenance matter: timers, sensors and curfews reduce unnecessary exposure, but unsuitable flicker or abrupt switching can create problems. Dark-sky certification is not a permanent guarantee; community consent, ecological capacity and ongoing monitoring must accompany it.'
        }
      ],
      takeaways: ['同时记录亮度、光谱、时间和照射方向。', '区分风险线索、因果证据与个体医疗结论。', '优先关掉不需要的光，再谈换灯与认证。'],
      takeawaysEn: ['Record intensity, spectrum, timing and direction together.', 'Distinguish risk clues, causal evidence and individual medical conclusions.', 'Switch off unnecessary light before replacing fixtures or pursuing certification.'],
      sources: ['DarkSky International, Outdoor Lighting Basics', 'Travis Longcore & Catherine Rich, Ecological Light Pollution (2004)', 'Kevin J. Gaston et al., The biological impacts of artificial light at night: the research challenge (2013)', 'IARC Monographs, Night Shift Work, Volume 124', 'Falchi et al., The new world atlas of artificial night sky brightness (2016)'],
      limitations: '生态与健康效应存在物种、剂量和人群差异；本文不提供医疗诊断或普适安全阈值。天空亮度图依赖模型、观测和气象，不能直接代表每一处地面照度。',
      limitationsEn: 'Ecological and health effects vary by species, dose and population; this topic gives no diagnosis or universal safety threshold. Sky-brightness maps depend on models, observations and weather and do not directly represent local ground illuminance.'
    },
    {
      id: 'cosmic-art-and-scale',
      title: '星座艺术、光谱声音与宇宙尺度',
      titleEn: 'Constellation Art, Spectral Sonification and Cosmic Scale',
      kicker: '让表达丰富，也让转换规则透明',
      kickerEn: 'Enrich expression while making transformation rules transparent',
      summary: '探索星座边界与艺术重构、光谱数据的声音映射，以及从行星到宇宙网的尺度表达，强调每种呈现方式的选择与失真。',
      summaryEn: 'Explore constellation boundaries and artistic reconstruction, sonic mappings of spectra and scale representations from planets to the cosmic web, emphasizing the choices and distortions in each presentation.',
      sections: [
        {
          heading: '星座边界是文化约定，也是坐标系统', headingEn: 'Constellation boundaries are cultural conventions and coordinates',
          body: '现代星座由国际天文学联合会划定边界，用于组织天区；星群是人们从亮星中读出的形状，可以跨星座，也会随文化和语言改变。艺术创作可以重连星点、改变比例或加入叙事，但应说明哪些是实测位置、哪些是视觉分组。若用于教学，需保留北、东方向和基准历元，避免把装饰图误当星图。',
          bodyEn: 'Modern constellations have International Astronomical Union boundaries that organise sky regions; asterisms are shapes read among bright stars, can cross boundaries and vary across cultures and languages. Art may reconnect stars, alter proportions or add narrative, but should distinguish measured positions from visual grouping. Teaching images need north, east and a reference epoch so decoration is not mistaken for a star chart.'
        },
        {
          heading: '光谱声音化是映射，不是宇宙原声', headingEn: 'Spectral sonification is a mapping, not cosmic sound',
          body: '把波长、强度或谱线位置映射为音高、响度、时长或声像，可以帮助比较模式与发现异常。映射方向、频率范围、对数或线性标尺、归一化和噪声处理都会改变听觉结果。太空中的电磁辐射并不会因此变成可听声；展示时应说明数据来源、转换规则和缺失值处理，并尽量保留原始谱线供核对。',
          bodyEn: 'Mapping wavelength, intensity or line position to pitch, loudness, duration or spatial position can reveal patterns and anomalies. Direction, frequency range, logarithmic or linear scales, normalisation and noise treatment all shape the result. Electromagnetic radiation is not thereby converted into naturally audible sound; displays should state data provenance, mapping rules and missing-value treatment, retaining original spectra for comparison.'
        },
        {
          heading: '宇宙尺度需要同时表达大小与距离', headingEn: 'Cosmic scale needs both size and distance',
          body: '天体的角大小、物理大小和距离是不同量。把太阳、行星、恒星与星系按同一比例排列时，往往无法同时看清所有成员；分层图或对数尺度可以表达数量级，却会扭曲相邻对象的比例。展示应说明采用何种尺度、是否压缩空隙、时间是否为同一时刻，并避免用一张静态图暗示天体真的紧密相邻。',
          bodyEn: 'Angular size, physical size and distance are distinct quantities. A single proportional arrangement of Sun, planets, stars and galaxies cannot keep every member visible; nested diagrams or logarithmic scales convey orders of magnitude while distorting local proportions. State the scale, whether gaps are compressed and whether the time is synchronised; a static diagram should not imply that objects are physically adjacent.'
        },
        {
          heading: '影像增强与艺术表达要分层说明', headingEn: 'Separate image enhancement from artistic expression',
          body: '天文影像常由多个波段、曝光和观测设备合成，再经拉伸、降噪和锐化呈现。宽波段“自然色”、窄带映射和科学可视化各有用途，但都可能影响观众对亮度、颜色和结构的判断。作品说明应记录数据来源、波段顺序、变换与艺术改动，让精确测光图、公众科普图和艺术图保持不同用途。',
          bodyEn: 'Astronomical images often combine bands, exposures and instruments before stretching, denoising and sharpening. Broadband natural colour, narrow-band mapping and scientific visualisation each serve a purpose but can shape judgments of brightness, colour and structure. Captions should record provenance, band order, transformations and artistic changes, keeping photometric, educational and artistic products distinct.'
        }
      ],
      takeaways: ['星群形状、官方边界与坐标是三层信息。', '声音化必须公开映射规则，并保留原始数据。', '尺度图要注明压缩方式，色彩图要注明波段来源。'],
      takeawaysEn: ['Treat asterism shape, official boundaries and coordinates as separate layers.', 'Publish sonification mappings and retain the source data.', 'State scale compression and identify the bands behind image colours.'],
      sources: ['International Astronomical Union, The Constellations', 'Thomas Hermann, Andy Hunt & John Neuhoff, The Sonification Handbook (2011)', 'NASA, Spectroscopy resources', 'ESA/Hubble, Image processing guidance'],
      limitations: '星座艺术与声音化包含创作选择，不能当作原始观测。尺度压缩、波段映射和显示设备均会改变感知；本文不提供可通用于所有数据集的声音或颜色标准。',
      limitationsEn: 'Constellation art and sonification involve creative choices and are not raw observations. Scale compression, band mapping and displays alter perception; no single sound or colour standard applies to every dataset.'
    },
    {
      id: 'field-navigation',
      title: '生存进阶：用星空定时间、季节与方向',
      titleEn: 'Field Navigation: Reading Time, Season and Direction from the Sky',
      kicker: '天空是冗余导航系统的一部分',
      kickerEn: 'The sky is one part of a redundant navigation system',
      summary: '在安全边界内学习北极星、南十字、星钟与太阳路径的定位用途，建立包含地图、罗盘、时钟和备用能源的工具箱。',
      summaryEn: 'Within clear safety limits, learn the navigational uses of Polaris, the Southern Cross, star clocks and solar paths, and build a toolkit with map, compass, clock and backup power.',
      sections: [
        {
          heading: '先保证安全，再讨论星空', headingEn: 'Safety comes before sky reading',
          body: '复杂地形、极端天气、迷路和夜间失温不能靠记住几颗星解决。应预先告知行程、携带合适照明与保温、遵守当地准入规定，并准备电子导航之外的备用方案。星空只适合作为方向复核；不能确认位置、路线和返程条件时，应停止冒险而不是把不确定估计当成确定导航。',
          bodyEn: 'Rough terrain, severe weather, disorientation and overnight cold cannot be solved by remembering a few stars. Share plans, carry suitable lighting and insulation, follow access rules and prepare backups to electronic navigation. The sky is best used as a directional cross-check; when position, route or return conditions are uncertain, stop rather than treat an estimate as confirmed navigation.'
        },
        {
          heading: '北天极与南天极的线索并不对称', headingEn: 'Northern and southern pole clues are not symmetric',
          body: '在北半球，北极星靠近北天极，其地平高度可粗略对应纬度，但它不是精确极点，需要星图、日期和观测条件辅助。南半球常用南十字与指针星估算南极方向，两段延长线的交点提供近似参考；辨认错误、云或低纬度地平线都会放大误差，不能套用北天极的简单高度关系。',
          bodyEn: 'In the Northern Hemisphere, Polaris lies near the north celestial pole and its altitude roughly corresponds to latitude, but it is not the exact pole and needs a chart, date and suitable conditions. Southern observers often use the Southern Cross and pointer stars, with two extended lines locating an approximate south direction. Misidentification, cloud and low-latitude horizons amplify error; the simple northern altitude relation does not transfer.'
        },
        {
          heading: '星空估计时间与季节，但不给精确钟点', headingEn: 'Stars estimate time and season, not an exact clock reading',
          body: '星群绕极转动的位置可以提示时刻和季节，具体约定随纬度、日期与文化不同。太阳的升落方位也会随季节改变，但建筑、山脊和折射会影响所见方向。若把太阳路径用于粗略方位，应记录时区、时差和时段；不要把一次日出或日落直接当作精确时间校准。',
          bodyEn: 'The rotating positions of asterisms can indicate time and season under conventions that vary with latitude, date and culture. Solar rise and set bearings change seasonally, but structures, ridges and refraction affect observed directions. Rough solar bearings require time zone, equation of time and time of day; one sunrise or sunset is not a precise clock calibration.'
        },
        {
          heading: '工具箱强调冗余和可维护性', headingEn: 'The toolkit should prioritise redundancy and maintainability',
          body: '纸质地图与合适罗盘、可信时钟、星图或离线软件、记录纸、红光照明、保温与应急通信应互相备份。出发前检查电池、罗盘偏角和地图基准，记录关键校准值；途中保存路线点与决策理由。任何单一设备都可能失效，因此判断应来自多个独立线索的一致，而不是某颗星的自信辨认。',
          bodyEn: 'Paper maps with a suitable compass, a reliable clock, a star chart or offline software, writing materials, red lighting, insulation and emergency communication should back one another up. Check batteries, declination and map datum before departure and record key calibrations; keep waypoints and decision rationales en route. Any device can fail, so confidence should come from agreement among independent clues, not one assertive star identification.'
        }
      ],
      takeaways: ['星空导航只作为经过训练的方向复核。', '南北半球定极方法不同，误差不能忽略。', '地图、罗盘、时钟和备用能源要组成冗余系统。'],
      takeawaysEn: ['Use celestial navigation only as a trained directional cross-check.', 'Northern and southern pole-finding methods differ and both carry error.', 'Make map, compass, clock and backup power a redundant system.'],
      sources: ['Royal Museums Greenwich, Navigation resources', 'US Army Field Manual FM 3-25.26, Map Reading and Land Navigation', 'Polynesian Voyaging Society, Wayfinding resources', 'Stellarium documentation'],
      limitations: '本文是知识入门，不替代实地训练、当地向导或专业安全评估。地平线遮挡、折射、云、岁差和辨认误差都会降低天空导航精度，不能承诺仅凭星空脱离险境。',
      limitationsEn: 'This is an introduction, not a substitute for field training, local guides or professional safety assessment. Horizon obstruction, refraction, cloud, precession and identification error reduce celestial-navigation accuracy; no promise is made that stars alone can resolve an emergency.'
    },
    {
      id: 'verifiable-challenges',
      title: '轻量可验证挑战：把好奇心变成实验',
      titleEn: 'Lightweight Verifiable Challenges: Turning Curiosity into Experiments',
      kicker: '小问题、可重复、能证伪',
      kickerEn: 'Small questions, repeatable methods and falsifiable claims',
      summary: '用影长、变星测光、夜空亮度和公开数据设计低成本实验，练习预先定义判据、记录不确定度与复现结果。',
      summaryEn: 'Use shadows, variable-star photometry, night-sky brightness and public data to design low-cost experiments that practise predefined criteria, uncertainty records and reproducible results.',
      sections: [
        {
          heading: '先写可证伪的问题与判据', headingEn: 'Start with a falsifiable question and criteria',
          body: '把“天空很美”改成可检验的问题，例如同一设备在不同日期记录的天空背景是否稳定。实验前写下变量、控制条件、样本量、异常处理与接受标准；不要看到结果后只保留支持假设的数据。轻量实验仍需要原始记录、时区、地点和仪器信息，否则别人无法判断差异来自目标还是条件。',
          bodyEn: 'Turn “the sky is beautiful” into a testable question, such as whether one device records stable sky background on different dates. Define variables, controls, sample size, outlier handling and acceptance criteria before observing; do not keep only data that support the hypothesis afterward. Even lightweight experiments need raw records, time zone, location and equipment so differences can be attributed to the target rather than conditions.'
        },
        {
          heading: '挑战一：正午影长与方向', headingEn: 'Challenge one: noon shadows and direction',
          body: '在水平地面固定一根垂直短杆，连续数日在同一太阳时附近记录影端、方向与天气，寻找最短影的时刻。挑战的验证目标是影长随季节变化和正午判定的重复性，而不是用几次测量宣布精确节气。若改变地点或杆长，应作为新实验记录；严禁用未认证滤光直接观察太阳。',
          bodyEn: 'Place a short vertical rod on level ground and record shadow endpoint, direction and weather near the same local solar noon over several days, looking for the shortest shadow. The testable aim is repeatable seasonal change and noon identification, not an exact solar-term declaration from a few readings. Changed location or rod height requires a new record; never observe the Sun directly without certified protection.'
        },
        {
          heading: '挑战二：变星亮度是否超过噪声', headingEn: 'Challenge two: is a variable’s change larger than noise?',
          body: '选择有公开光变资料的目标，在同一测光系统下连续观测多个相位，并同时测量比较星。预先定义估计区间与筛选规则，比较目标变化是否大于仪器和比较星波动。样本不足时结论应是“尚不能分辨”，不是“没有变化”。若使用不同相机或滤镜，应分别建立定标，不能把星等差直接跨系统合并。',
          bodyEn: 'Choose a target with published light-curve information and observe several phases in one photometric system while measuring comparison stars. Predefine estimate intervals and rejection rules, then ask whether target change exceeds instrumental and comparison-star fluctuations. Insufficient sampling supports “not yet resolved”, not “no variability”. Different cameras or filters need separate calibration; magnitude differences cannot be merged across systems without adjustment.'
        },
        {
          heading: '挑战三：夜空背景与公开数据复现', headingEn: 'Challenge three: sky background and public-data replication',
          body: '手机或简易设备可以在相同朝向、时间和设置下比较夜空趋势，但读数不是自动校准的仪器。要同时记录月光、云、路灯、屏幕亮度和设备温度，避免用单点数值给地点排名。另一条轻量路线是从公开档案下载同一天体数据，复算一个统计量或绘制光变曲线，并核对版本、单位和与原作者不同的假设。',
          bodyEn: 'A phone or simple device can compare night-sky trends under the same direction, time and settings, but its reading is not automatically a calibrated measurement. Record moonlight, cloud, nearby lamps, screen brightness and device temperature, and avoid ranking sites from one value. Alternatively, download public archive data, recompute a statistic or plot a light curve, and check versions, units and assumptions against the original work.'
        }
      ],
      takeaways: ['先定义判据，再收集数据。', '“尚不能分辨”是有效结论，不等于零。', '公开原始记录、单位、筛选规则和失败案例。'],
      takeawaysEn: ['Define criteria before collecting data.', '“Not yet resolved” is a valid result, not zero.', 'Publish raw records, units, rejection rules and failed attempts.'],
      sources: ['AAVSO, Visual Observing Manual', 'Globe at Night, Observation protocols', 'BIPM, Evaluation of Measurement Data: Guide to the Expression of Uncertainty in Measurement', 'NOAA Solar Calculator documentation'],
      limitations: '轻量设备通常缺少实验室级定标，天气与设备变化可能大于目标信号。挑战旨在练习方法，不保证得出预期结果；任何太阳观测都必须先排除眼部和设备损伤风险。',
      limitationsEn: 'Lightweight equipment usually lacks laboratory calibration, and weather or device changes may exceed the target signal. The aim is method practice, not a guaranteed expected result; any solar observation must first eliminate eye and equipment hazards.'
    },
    {
      id: 'observing-passport-log',
      title: '观测护照、日志与暗夜地点分享',
      titleEn: 'Observing Passports, Logs and Sharing Dark-Night Sites',
      kicker: '记录经历，也保护数据与地点',
      kickerEn: 'Record experiences while protecting data and places',
      summary: '设计个人观测护照和结构化日志，学习来源标注、版本管理与暗夜地点分享中的许可、隐私、安全和生态边界。',
      summaryEn: 'Design a personal observing passport and structured log, with source attribution, version control and the permissions, privacy, safety and ecological boundaries of sharing dark-night sites.',
      sections: [
        {
          heading: '观测护照记录能力，不制造头衔', headingEn: 'A passport records skills, not invented titles',
          body: '护照可以把辨认目标、完成测光、记录天气、处理图像和复盘误差设为个人里程碑，并链接原始日志或作品。它不代表官方资格，也不能仅凭打卡数量证明科学能力。每个里程碑应说明完成条件、复核人和证据位置；未完成的尝试同样可以记录，以呈现学习过程。',
          bodyEn: 'A passport can turn target identification, photometry, weather recording, image processing and error review into personal milestones linked to raw logs or work. It is not an official qualification, and a count of check-ins does not prove scientific competence. State completion criteria, reviewer and evidence location; unsuccessful attempts also belong in the record as part of learning.'
        },
        {
          heading: '结构化日志让观察可比较', headingEn: 'A structured log makes observations comparable',
          body: '至少记录带时区的开始与结束时刻、坐标与基准、设备、滤镜、曝光、天气、月相、天空条件和目标标识。图像还应有文件名、处理版本和定标来源；测光应保留比较星与误差。区分亲眼所见、图像处理和文献摘录，避免把记忆补写当成现场记录，也不要在发布前删除不利或失败的原始数据。',
          bodyEn: 'Record at least start and end timestamps with time zone, coordinates and datum, equipment, filters, exposure, weather, Moon phase, sky conditions and target identifiers. Images need filenames, processing versions and calibration provenance; photometry needs comparison stars and uncertainties. Separate direct observation, image processing and literature summaries, and do not rewrite memory as a field record or remove unfavourable raw data before publication.'
        },
        {
          heading: '分享暗夜地点要取得许可并降低风险', headingEn: 'Share dark-night sites with permission and risk reduction',
          body: '分享前确认土地准入、停车、道路、营地、防火和当地社区规则；私人土地、敏感生态区和军事或其他受限区域不应公开精确定位。可提供区域范围、视线方向、交通限制和联系渠道，并明确信息可能过期。避免鼓励越野、夜间高速赶路、强光或产生垃圾，也不要公开稀有物种巢址。',
          bodyEn: 'Before sharing, verify land access, parking, roads, camping, fire rules and community expectations; do not publish exact locations for private land, sensitive habitat or restricted areas. Offer a general area, viewing direction, access limits and contact route, and state that information can become outdated. Do not encourage off-road driving, rushed night travel, bright light or littering, and never reveal rare-species nest sites.'
        },
        {
          heading: '用版本与来源维护共享记录', headingEn: 'Maintain shared records with versions and provenance',
          body: '给日志和地点记录设置稳定标识、更新日期、作者与来源，公开数据时说明许可和可复用的元数据。个人估计、仪器读数和官方测量应使用不同标签；更正时保留历史而不是静默覆盖。参与公民科学项目时遵循项目格式并理解数据用途，删除公开发布中的精确住址和不必要的个人信息。',
          bodyEn: 'Give logs and site records stable identifiers, update dates, authors and sources, and state licence and reusable metadata when publishing. Label personal estimates, instrument readings and official measurements differently; preserve correction history rather than silently overwriting it. For citizen-science projects, follow their formats and understand data use, removing exact home addresses and unnecessary personal information from public releases.'
        }
      ],
      takeaways: ['护照是学习档案，不是官方认证。', '日志必须能追溯到原始文件、时间和处理版本。', '地点分享须兼顾许可、隐私、安全和生态。'],
      takeawaysEn: ['A passport is a learning record, not official certification.', 'Logs must trace back to raw files, timestamps and processing versions.', 'Site sharing must balance permission, privacy, safety and ecology.'],
      sources: ['AAVSO, Observing and data submission guides', 'Globe at Night, Reporting guide', 'DarkSky International, Dark Sky Places programme', 'NOIRLab, Observing and data-management resources'],
      limitations: '个人护照没有统一认证效力；日志字段应按项目调整。暗夜地点的通行、管理和天空状况会变化，分享信息不构成进入许可或安全保证。',
      limitationsEn: 'Personal passports have no universal certification; log fields must suit the project. Access rules, management and sky conditions at dark sites can change, and shared information is neither permission to enter nor a safety guarantee.'
    },
    {
      id: 'philosophy-cosmic-time',
      title: '科学哲学与宇宙时间线：证据如何改变世界观',
      titleEn: 'Philosophy of Science and Cosmic Time: How Evidence Changes Worldviews',
      kicker: '模型会变，证据标准不能随之消失',
      kickerEn: 'Models change; evidential standards must not disappear with them',
      summary: '用可证伪性、证据不足与范式转变理解天文学史，再把宇宙大尺度时间线作为有误差的科学叙事，而非无争议的精确故事。',
      summaryEn: 'Use falsifiability, underdetermination and paradigm shifts to interpret astronomy’s history, then read the cosmic timeline as an evidence-based narrative with uncertainty rather than an uncontested exact story.',
      sections: [
        {
          heading: '观测、模型与推断要分开', headingEn: 'Separate observation, model and inference',
          body: '望远镜记录的是信号，仪器响应、校准与选择效应决定我们实际得到的数据；模型再把数据转成参数和叙事。同一数据可能支持多个近似模型，这就是证据不足。科学结论应说明哪些量直接测得、哪些依赖假设、哪些只是物理解释，并报告残差、不确定度和替代方案。',
          bodyEn: 'A telescope records signals, while instrument response, calibration and selection determine the data we actually obtain; models then turn data into parameters and narrative. Multiple approximate models may fit the same evidence, producing underdetermination. State what was measured directly, what depends on assumptions and what is interpretation, and report residuals, uncertainties and alternatives.'
        },
        {
          heading: '可证伪不等于一次实验定终身', headingEn: 'Falsifiability is not a one-experiment verdict',
          body: '可证伪要求理论给出在何种观测下会受到约束，但真实检验还涉及仪器、背景理论、统计决策和独立重复。一次异常可能来自系统误差，多次一致也不保证没有共同偏差。科学团队通过预注册、开放数据、交叉检验和可重复分析降低随意解释的空间；哲学上的标准只有落实为研究实践才有力量。',
          bodyEn: 'Falsifiability asks a theory to specify observations that could constrain it, but practical tests also depend on instruments, background theory, statistical decisions and independent replication. One anomaly may be systematic, and repeated agreement can share a common bias. Preregistration, open data, cross-checks and reproducible analysis limit post-hoc storytelling; philosophical standards matter only when embedded in practice.'
        },
        {
          heading: '范式转变不是简单的“古人错了”', headingEn: 'Paradigm shifts are not merely “the ancients were wrong”',
          body: '从地心到日心、从经典力学到相对论与量子理论，变化不仅替换公式，也改变问题、证据权重和世界观。旧模型常能解释大量日常现象，新理论则扩展适用范围并解释旧模型的异常。天文学史还包含仪器、制度、文化与合作网络，不能把它压缩成孤独天才一次顿悟的线性故事。',
          bodyEn: 'From geocentric to heliocentric astronomy and from classical mechanics to relativity and quantum theory, change replaces not only equations but also questions, evidential weights and worldviews. Older models often explain many everyday phenomena, while newer theories extend the domain and account for anomalies. Instruments, institutions, culture and collaboration networks belong in that history; it is not a linear tale of lone genius and sudden revelation.'
        },
        {
          heading: '宇宙时间线是有误差的重建', headingEn: 'The cosmic timeline is a reconstruction with uncertainty',
          body: '宇宙时间线把天文观测、核物理、地质与生物记录放在共同尺度上，但越远离现在，通常越依赖模型和间接证据。宇宙年龄、第一代恒星、星系形成和地球生命历史各有不同方法与误差，不能用一个看似精确的数字覆盖全部不确定性。暗物质、暗能量和早期宇宙仍有开放问题；时间线应随新证据修订，并注明采用的宇宙学模型。',
          bodyEn: 'The cosmic timeline aligns astronomy, nuclear physics, geology and biology on a common scale, but reconstruction farther into the past generally relies more on models and indirect evidence. Cosmic age, first stars, galaxy formation and Earth’s biological history use different methods with distinct uncertainties; one apparently precise number cannot cover them all. Dark matter, dark energy and the early universe remain open, so timelines should carry their cosmological model and be revised with evidence.'
        }
      ],
      takeaways: ['明确区分直接测量、模型参数与解释。', '异常需要系统检查和独立重复，不能单点定论。', '宇宙时间线要标注模型、范围与不确定性。'],
      takeawaysEn: ['Separate direct measurements, model parameters and interpretation.', 'An anomaly needs systematic checks and independent replication, not a single verdict.', 'State model, domain and uncertainty on the cosmic timeline.'],
      sources: ['Thomas S. Kuhn, The Structure of Scientific Revolutions', 'Karl Popper, The Logic of Scientific Discovery', 'Planck Collaboration, Planck 2018 results VI: Cosmological parameters', 'NASA, Universe chronology resources'],
      limitations: '哲学概念不能替代具体科学证据，历史叙述也受资料保存影响。宇宙时间线省略大量分支与争论，其年代边界取决于所采模型和测量方法，不应作为无误差年表。',
      limitationsEn: 'Philosophical concepts cannot replace specific scientific evidence, and historical narratives reflect source preservation. The cosmic timeline omits many branches and debates; its boundaries depend on adopted models and measurements and should not be treated as an error-free chronology.'
    }
  ];
})();
