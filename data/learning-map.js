/* 课程、实验与护照技能能力映射 / Lesson, lab, and passport-skill ability map. */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};

  // 等级 / Levels：0 未涉及 / not addressed；1 术语识别 / term recognition；2 引导练习 / guided practice；3 独立应用 / independent application；4 迁移、设计或诊断 / transfer, design, or diagnosis.
  const lessonRows = [
    ["L01", [4, 3, 4, 3], {
      recognize: "用斗柄和斗口辨认北斗七星，并区分星群与现代星座。",
      recognizeEn: "Recognize the Big Dipper by its handle and bowl, distinguishing an asterism from a modern constellation.",
      locate: "画出北斗并查其所属大熊座，核对星图朝向。",
      locateEn: "Sketch the Dipper, locate its parent constellation Ursa Major, and check chart orientation.",
      explain: "说明天球只表示方向，星座边界与恒星真实距离无关。",
      explainEn: "Explain that the celestial sphere represents direction, while constellation boundaries do not encode stellar distances.",
      transfer: "比较投影邻近但实测距离不同的两颗恒星。",
      transferEn: "Compare two apparently neighboring stars whose measured distances differ greatly."
    }],
    ["L02", [3, 4, 4, 3], {
      recognize: "认出赤经、赤纬、历元及其时间与角度单位。",
      recognizeEn: "Recognize right ascension, declination, epochs, and their time and angular units.",
      locate: "将天狼星赤经换成十进制度，并处理高赤纬角距。",
      locateEn: "Convert Sirius's right ascension to decimal degrees and handle angular separation at high declination.",
      explain: "解释 Δαcosδ、岁差和坐标改正为何必要。",
      explainEn: "Explain why Δαcosδ, precession, and coordinate corrections are necessary.",
      transfer: "用单位向量复核不同赤纬下的角距结果。",
      transferEn: "Cross-check angular separations at different declinations with unit vectors."
    }],
    ["L03", [3, 4, 4, 4], {
      recognize: "识别周日星轨、恒星日与太阳日的差异。",
      recognizeEn: "Recognize diurnal star trails and the difference between sidereal and solar days.",
      locate: "用 LST−α 判断中天侧，并按纬度判断升落。",
      locateEn: "Use LST−α to locate the meridian side and latitude to assess rising and setting.",
      explain: "用地球自转和公转解释星空每日与季节变化。",
      explainEn: "Explain daily and seasonal sky changes through Earth's rotation and revolution.",
      transfer: "连续三晚记录同星位移并预测后续可见性。",
      transferEn: "Record one star's displacement on three nights and predict later visibility."
    }],
    ["L04", [4, 3, 4, 3], {
      recognize: "辨认月相、日月食条件与两侧潮汐隆起。",
      recognizeEn: "Recognize lunar phases, eclipse geometry, and tidal bulges on both sides of Earth.",
      locate: "在安全时段记录月亮方向、时刻和亮面朝向。",
      locateEn: "Record the Moon's direction, time, and illuminated orientation during safe observing periods.",
      explain: "用日地月几何说明普通月相并非地球阴影。",
      explainEn: "Use Sun–Earth–Moon geometry to show that ordinary phases are not caused by Earth's shadow.",
      transfer: "绘制一周几何图并预测食季而非固定日历日。",
      transferEn: "Draw a week of geometries and predict eclipse seasons rather than fixed calendar dates."
    }],
    ["L05", [3, 2, 3, 3], {
      recognize: "按组成和轨道区分行星、小行星与彗星。",
      recognizeEn: "Distinguish planets, asteroids, and comets by composition and orbit.",
      locate: "用天文单位制作直径与距离的双尺度卡片。",
      locateEn: "Use astronomical units to make separate diameter and distance scale cards.",
      explain: "说明 P²∝a³ 的适用条件与椭圆轨道修正。",
      explainEn: "Explain the conditions for P²∝a³ and corrections for elliptical orbits.",
      transfer: "用三颗行星数据检查周期、半长轴是否自洽。",
      transferEn: "Check periods and semimajor axes for consistency using three planets."
    }],
    ["L06", [3, 4, 3, 3], {
      recognize: "区分对数星等、视星等、绝对星等与流量。",
      recognizeEn: "Distinguish logarithmic magnitude, apparent and absolute magnitude, and flux.",
      locate: "由距离模数定位 10 pc 参考距离并统一波段。",
      locateEn: "Locate the 10 pc reference through the distance modulus while keeping photometric bands consistent.",
      explain: "解释星等差、反平方律及消光对距离的影响。",
      explainEn: "Explain magnitude differences, the inverse-square law, and extinction's effect on distance.",
      transfer: "计算三颗星流量比与绝对星等并和太阳比较。",
      transferEn: "Calculate flux ratios and absolute magnitudes for three stars and compare them with the Sun."
    }],
    ["L07", [4, 3, 4, 3], {
      recognize: "分辨连续谱、发射线、吸收线与光子能量。",
      recognizeEn: "Distinguish continua, emission lines, absorption lines, and photon energy.",
      locate: "在公开光谱中定位静止波长和观测波长。",
      locateEn: "Locate rest and observed wavelengths in a public stellar spectrum.",
      explain: "解释多普勒方向，并区分仪器展宽和宇宙学红移。",
      explainEn: "Explain Doppler direction and distinguish instrumental broadening from cosmological redshift.",
      transfer: "由谱线位移计算径向速度并列出模型边界。",
      transferEn: "Calculate radial velocity from a line shift and state the model's limits."
    }],
    ["L08", [4, 4, 4, 3], {
      recognize: "认出主序、红巨星、白矮星在赫罗图上的区域。",
      recognizeEn: "Recognize main-sequence, red-giant, and white-dwarf regions on the HR diagram.",
      locate: "读懂温度与光度轴方向并选取三类代表星。",
      locateEn: "Read temperature and luminosity axis directions and select representatives of three stellar classes.",
      explain: "用 L=4πR²σT⁴ 解释位置与半径，并区分轨迹和快照。",
      explainEn: "Use L=4πR²σT⁴ to connect position with radius and distinguish evolutionary tracks from snapshots.",
      transfer: "估算相对半径并核对观测图与理论图坐标差异。",
      transferEn: "Estimate relative radii and check coordinate differences between observed and theoretical diagrams."
    }],
    ["L09", [4, 4, 3, 4], {
      recognize: "用亮星锚点、侧视法和极限星等辨认暗弱目标。",
      recognizeEn: "Recognize faint targets using bright anchors, averted vision, and limiting magnitude.",
      locate: "选择观测地点和星区，并记录月亮、灯光与高度。",
      locateEn: "Choose a site and field, recording Moon, lighting, and target altitude.",
      explain: "解释暗适应、天空背景与单次视觉探测的偏差。",
      explainEn: "Explain dark adaptation, sky background, and observer bias in a single visual detection.",
      transfer: "控制条件完成两夜日志并给辨认标记置信度。",
      transferEn: "Complete two controlled-night logs and assign confidence to each identification."
    }],
    ["L10", [3, 3, 4, 4], {
      recognize: "区分口径、焦比、集光力、分辨率与视宁。",
      recognizeEn: "Distinguish aperture, focal ratio, light grasp, resolution, and seeing.",
      locate: "在望远镜实验输入口径和波长并选定实测目标。",
      locateEn: "Enter aperture and wavelength in the telescope lab and select an observational target.",
      explain: "解释 D² 集光标度、瑞利极限及理论值和实际值的差异。",
      explainEn: "Explain D² light-grasp scaling, the Rayleigh limit, and differences between theoretical and actual resolution.",
      transfer: "用双星或月面实测诊断视宁、倍率和衍射限制。",
      transferEn: "Diagnose seeing, magnification, and diffraction limits with a double-star or lunar observation."
    }],
    ["L11", [3, 4, 3, 4], {
      recognize: "认出目镜焦距、出瞳、表观视场与真实视场。",
      recognizeEn: "Recognize eyepiece focal length, exit pupil, apparent field, and true field.",
      locate: "由焦距关系计算倍率、出瞳和近似视场。",
      locateEn: "Calculate magnification, exit pupil, and approximate field from focal-length relations.",
      explain: "说明空放大和延展目标表面亮度降低的原因。",
      explainEn: "Explain empty magnification and reduced surface brightness for extended targets.",
      transfer: "分别为月球、双星和弥漫星云选择目镜并说明取舍。",
      transferEn: "Choose eyepieces separately for the Moon, double stars, and diffuse nebulae, explaining the trade-offs."
    }],
    ["L12", [3, 4, 4, 4], {
      recognize: "辨认经纬仪、赤道仪、指向误差和拖线误差。",
      recognizeEn: "Recognize alt-azimuth and equatorial mounts, pointing errors, and trailing.",
      locate: "完成极轴粗对准和分布合理的 GoTo 校准。",
      locateEn: "Perform rough polar alignment and GoTo calibration with well-distributed stars.",
      explain: "区分指向校准与跟踪，并解释视场旋转和周期误差。",
      explainEn: "Distinguish pointing alignment from tracking and explain field rotation and periodic error.",
      transfer: "用跟踪开关对照短曝光定位残余误差而非提高 ISO。",
      transferEn: "Use tracking-on/off short exposures to locate residual errors instead of raising ISO."
    }],
    ["L13", [4, 4, 2, 3], {
      recognize: "辨认月面晨昏线、环形山和行星位相。",
      recognizeEn: "Recognize the lunar terminator, craters, and planetary phases.",
      locate: "绘制带方向的月面素描并预测行星在视场中的大小。",
      locateEn: "Make oriented lunar sketches and predict a planet's size within the field of view.",
      explain: "解释小角关系及角直径与分辨率的不同。",
      explainEn: "Explain the small-angle relation and the difference between angular diameter and resolution.",
      transfer: "连续记录三座环形山并比较行星角直径。",
      transferEn: "Record three craters over time and compare planetary angular diameters."
    }],
    ["L14", [4, 4, 3, 4], {
      recognize: "区分总星等、表面亮度和选择性窄带滤光。",
      recognizeEn: "Distinguish integrated magnitude, surface brightness, and selective narrowband filtering.",
      locate: "按角大小、赤纬和高度寻找适合当季的深空目标。",
      locateEn: "Locate seasonal deep-sky targets by angular size, declination, and altitude.",
      explain: "解释面积、背景对比和 UHC 对发射星云的作用。",
      explainEn: "Explain how area, background contrast, and UHC filters affect emission nebulae.",
      transfer: "控制倍率比较有无滤镜的素描与暗星损失。",
      transferEn: "Compare filtered and unfiltered sketches and lost faint stars at controlled magnification."
    }],
    ["L15", [3, 3, 4, 4], {
      recognize: "认出饱和、暗帧、平场、偏置和线性数据。",
      recognizeEn: "Recognize saturation, dark, flat, and bias frames, and linear data.",
      locate: "匹配温度与曝光并定位未美化的线性叠加区域。",
      locateEn: "Match temperature and exposure and locate regions in an unbeautified linear stack.",
      explain: "解释校准帧用途及理想叠加信噪比按 √N 增长。",
      explainEn: "Explain calibration-frame purposes and ideal stacking SNR growth proportional to √N.",
      transfer: "比较 1、4、16 帧起伏并识别不随叠加消失的系统误差。",
      transferEn: "Compare fluctuations across 1, 4, and 16 frames and identify systematics that stacking does not remove."
    }],
    ["L16", [4, 4, 3, 4], {
      recognize: "认出比较星、检查星、光变曲线和光谱定标需求。",
      recognizeEn: "Recognize comparison and check stars, light curves, and the need for spectral calibration.",
      locate: "查 AAVSO 星图并统一时间、滤光片和星表版本。",
      locateEn: "Find an AAVSO chart and standardize time, filters, and catalog version.",
      explain: "说明差分测光的共同变化假设与像素—波长定标。",
      explainEn: "Explain shared-variation assumptions in differential photometry and pixel-to-wavelength calibration.",
      transfer: "连续拍摄形成差分光变曲线并按规范提交误差数据。",
      transferEn: "Build a differential light curve from repeated observations and submit data with uncertainties to the appropriate standard."
    }],
    ["L17", [3, 3, 4, 3], {
      recognize: "辨认黑体谱、恒星颜色、峰值波长和总光度。",
      recognizeEn: "Recognize blackbody spectra, stellar color, peak wavelength, and total luminosity.",
      locate: "在光谱实验定位 3000、5800、10000 K 的峰值。",
      locateEn: "Locate spectral peaks for 3000, 5800, and 10000 K in the spectrum lab.",
      explain: "应用维恩与斯特藩定律，并区分 Bλ 和 Bν 峰值。",
      explainEn: "Apply Wien's and Stefan–Boltzmann laws and distinguish Bλ from Bν peaks.",
      transfer: "检查真实恒星光谱中的非黑体特征。",
      transferEn: "Identify non-blackbody features in real stellar spectra."
    }],
    ["L18", [4, 3, 4, 4], {
      recognize: "排列 OBAFGKM 并识别氢线、金属线和分子带。",
      recognizeEn: "Order OBAFGKM and recognize hydrogen, metal, and molecular-band features.",
      locate: "在 A0V、G2V、M2V 光谱中各找三条诊断特征。",
      locateEn: "Locate three diagnostic features in each A0V, G2V, and M2V spectrum.",
      explain: "说明温度、重力、丰度和分辨率如何共同改变线强。",
      explainEn: "Explain how temperature, gravity, abundance, and resolution jointly alter line strengths.",
      transfer: "用多条谱线分类并避免把线深直接写成丰度。",
      transferEn: "Classify with multiple lines without translating line depth directly into abundance."
    }],
    ["L19", [3, 4, 4, 4], {
      recognize: "认出周年视差椭圆、自行叠加和低信噪比风险。",
      recognizeEn: "Recognize annual-parallax ellipses, superimposed proper motion, and low-SNR risks.",
      locate: "模拟 100、20、5 mas 轨迹并查 Gaia 视差误差。",
      locateEn: "Simulate 100, 20, and 5 mas tracks and inspect Gaia parallax uncertainties.",
      explain: "解释 d=1/p 的几何及非线性倒数偏差。",
      explainEn: "Explain the geometry of d=1/p and bias from nonlinear inversion.",
      transfer: "保留视差、误差和零点信息进行距离推断。",
      transferEn: "Infer distance while retaining parallax, uncertainty, and zero-point information."
    }],
    ["L20", [3, 3, 4, 4], {
      recognize: "区分有效温度、半径、光度和热改正。",
      recognizeEn: "Distinguish effective temperature, radius, luminosity, and bolometric correction.",
      locate: "从赫罗图选取 L 与 Teff 并定位全波段流量。",
      locateEn: "Select L and Teff from the HR diagram and locate bolometric flux.",
      explain: "联立距离、流量和斯特藩定律推导半径。",
      explainEn: "Combine distance, flux, and the Stefan–Boltzmann law to derive radius.",
      transfer: "估算三颗星半径并传播 5% 温度误差。",
      transferEn: "Estimate radii for three stars and propagate a five-percent temperature uncertainty."
    }],
    ["L21", [4, 4, 4, 3], {
      recognize: "区分双谱、单谱、目视双星和径向速度曲线。",
      recognizeEn: "Distinguish double-lined, single-lined, and visual binaries and their radial-velocity curves.",
      locate: "读取 P、K₁、K₂ 和相对轨道半长轴。",
      locateEn: "Read P, K₁, K₂, and the relative-orbit semimajor axis.",
      explain: "用双星开普勒定律和质量函数解释倾角下限。",
      explainEn: "Use binary Kepler's law and the mass function to explain inclination-dependent lower limits.",
      transfer: "改变质量与倾角并判断真实质量还缺哪些约束。",
      transferEn: "Vary mass and inclination and identify missing constraints on the true masses."
    }],
    ["L22", [3, 2, 4, 4], {
      recognize: "认出 pp 链、CNO 循环、隧穿和中微子。",
      recognizeEn: "Recognize the pp chain, CNO cycle, tunneling, and neutrinos.",
      locate: "在演化模型中定位不同质量的核心温度与聚变路径。",
      locateEn: "Locate core temperatures and fusion pathways for different masses in evolution models.",
      explain: "用质量亏损和温度敏感性解释产能与寿命。",
      explainEn: "Explain energy generation and lifetime through mass defect and temperature sensitivity.",
      transfer: "计算千克氢产能并比较低、高质量主序星。",
      transferEn: "Calculate energy per kilogram of hydrogen and compare low- and high-mass main-sequence stars."
    }],
    ["L23", [4, 4, 4, 3], {
      recognize: "辨认主序、巨星、超新星、白矮星和致密遗迹。",
      recognizeEn: "Recognize main-sequence, giant, supernova, white-dwarf, and compact-remnant stages.",
      locate: "在演化实验中排序 1、8、20 M☉ 模型的阶段。",
      locateEn: "Order stages for 1, 8, and 20 M☉ models in the evolution lab.",
      explain: "说明简并压、质量上限及行星状星云的真实含义。",
      explainEn: "Explain degeneracy pressure, mass limits, and the physical meaning of a planetary nebula.",
      transfer: "比较遗迹并注明质量损失和双星作用改变轨迹。",
      transferEn: "Compare remnants while noting how mass loss and binary interaction alter single-star tracks."
    }],
    ["L24", [4, 4, 4, 3], {
      recognize: "区分发射、反射、暗星云和星际介质多相结构。",
      recognizeEn: "Distinguish emission, reflection, and dark nebulae and the multiphase interstellar medium.",
      locate: "在可见光与红外图中标出尘带、反射区和发射区。",
      locateEn: "Mark dust lanes, reflection regions, and emission regions in optical and infrared images.",
      explain: "用金斯尺度说明坍缩，并区分消光与红化。",
      explainEn: "Use the Jeans scale to describe collapse and distinguish extinction from reddening.",
      transfer: "由 B、V 消光计算颜色变化并说明波段限制。",
      transferEn: "Calculate color change from B- and V-band extinction and state band limitations."
    }],
    ["L25", [2, 4, 4, 4], {
      recognize: "认出单位向量、导数、积分和量纲检查。",
      recognizeEn: "Recognize unit vectors, derivatives, integrals, and dimensional checks.",
      locate: "把赤经赤纬变成方向向量并定位角距计算。",
      locateEn: "Convert right ascension and declination into direction vectors and locate angular-separation calculations.",
      explain: "解释导数、积分的物理意义及 GM 的单位。",
      explainEn: "Explain the physical meaning of derivatives and integrals and the units of GM.",
      transfer: "编写角距函数并测试同向、垂直和数值稳定性。",
      transferEn: "Write an angular-separation function and test coincident, perpendicular, and numerically stable cases."
    }],
    ["L26", [3, 4, 4, 4], {
      recognize: "由能量和角动量辨认椭圆、抛物与双曲轨道。",
      recognizeEn: "Recognize elliptical, parabolic, and hyperbolic orbits from energy and angular momentum.",
      locate: "在重力实验设置切向速度并加入第三天体。",
      locateEn: "Set tangential velocities in the gravity lab and add a third body.",
      explain: "用相对坐标和守恒量推导二体轨道及逃逸速度。",
      explainEn: "Derive two-body orbits and escape speed using relative coordinates and conserved quantities.",
      transfer: "分类试验粒子轨道并观察吻切要素变化。",
      transferEn: "Classify test-particle orbits and observe changes in osculating elements."
    }],
    ["L27", [3, 3, 4, 4], {
      recognize: "认出偏振、斯托克斯参数、吸收和发射。",
      recognizeEn: "Recognize polarization, Stokes parameters, absorption, and emission.",
      locate: "在转移方程中定位吸收系数、发射系数和光深。",
      locateEn: "Locate absorption and emission coefficients and optical depth in the transfer equation.",
      explain: "解释源函数及大、小光深下的出射强度。",
      explainEn: "Explain the source function and emergent intensity at large and small optical depth.",
      transfer: "用偏振片和数值绘图检验夹角与 τ 的预测。",
      transferEn: "Test angle and optical-depth predictions with polarizers and numerical plots."
    }],
    ["L28", [3, 3, 4, 4], {
      recognize: "辨认麦克斯韦分布、萨哈方程、LTE 与 NLTE。",
      recognizeEn: "Recognize Maxwell distributions, the Saha equation, LTE, and NLTE.",
      locate: "绘制不同质量粒子的速度分布并定位简并适用边界。",
      locateEn: "Plot speed distributions for different particle masses and locate the boundary of degeneracy models.",
      explain: "从微观碰撞解释压强，并说明电离与温度并非一一对应。",
      explainEn: "Explain pressure from microscopic collisions and why ionization does not map uniquely to temperature.",
      transfer: "改变温度比较分布，并判断经典模型何时失效。",
      transferEn: "Vary temperature to compare distributions and determine when the classical model fails."
    }],
    ["L29", [3, 3, 4, 3], {
      recognize: "认出量子化能级、选择定则、精细结构和塞曼分裂。",
      recognizeEn: "Recognize quantized levels, selection rules, fine structure, and Zeeman splitting.",
      locate: "计算并查找巴耳末 α 波长及 NIST 参考值。",
      locateEn: "Calculate Balmer-alpha wavelength and locate its NIST reference value.",
      explain: "区分跃迁能量、自然线宽和碰撞致宽。",
      explainEn: "Distinguish transition energy, natural linewidth, and collisional broadening.",
      transfer: "比较课堂库仑模型与真实原子的至少两项修正。",
      transferEn: "Compare the classroom Coulomb model with at least two real-atom corrections."
    }],
    ["L30", [3, 4, 4, 4], {
      recognize: "认出欧拉、Verlet、辛积分及截断、舍入、模型误差。",
      recognizeEn: "Recognize Euler, Verlet, symplectic integration, and truncation, rounding, and model errors.",
      locate: "比较 h、h/2、h/4 的轨道位置和守恒量。",
      locateEn: "Compare orbital positions and conserved quantities for h, h/2, and h/4.",
      explain: "说明步长收敛不能证明物理模型正确。",
      explainEn: "Explain why step-size convergence does not prove the physical model correct.",
      transfer: "实现百周期积分并保存版本、单位、初值和种子。",
      transferEn: "Implement a hundred-period integration and preserve versions, units, initial conditions, and seeds."
    }],
    ["L31", [3, 4, 4, 4], {
      recognize: "认出采样、噪声预算、选择偏差和多重比较。",
      recognizeEn: "Recognize sampling, noise budgets, selection bias, and multiple comparisons.",
      locate: "设计 30 夜凌星采样并建立光子与读出噪声预算。",
      locateEn: "Design 30 nights of transit sampling and build photon and read-noise budgets.",
      explain: "区分似然、先验、统计显著性与系统可靠性。",
      explainEn: "Distinguish likelihood, prior, statistical significance, and systematic reliability.",
      transfer: "用注入—恢复估计检出率并报告试验范围和缺测。",
      transferEn: "Estimate completeness with injection–recovery and report the trial range and missing data."
    }],
    ["L32", [3, 4, 4, 4], {
      recognize: "认出恒星结构方程、辐射扩散和对流判据。",
      recognizeEn: "Recognize stellar-structure equations, radiative diffusion, and the convection criterion.",
      locate: "检查中心边界、m(r)、ρ(r)、P(r) 和 dP/dr。",
      locateEn: "Inspect central boundaries, m(r), ρ(r), P(r), and dP/dr.",
      explain: "说明静力平衡、输运和混合长近似的含义。",
      explainEn: "Explain hydrostatic balance, energy transport, and the meaning of the mixing-length approximation.",
      transfer: "改变不透明度与混合长并做网格收敛测试。",
      transferEn: "Vary opacity and mixing length and perform a grid-convergence test."
    }],
    ["L33", [3, 3, 4, 4], {
      recognize: "辨认等效原理、时空曲率、进动和事件视界。",
      recognizeEn: "Recognize the equivalence principle, spacetime curvature, precession, and an event horizon.",
      locate: "计算不同质量黑洞的 rS 并核对施瓦西解假设。",
      locateEn: "Calculate rS for different black-hole masses and check Schwarzschild assumptions.",
      explain: "区分牛顿引力与可检验的相对论效应。",
      explainEn: "Distinguish Newtonian gravity from testable relativistic effects.",
      transfer: "比较弱场轨道和进动修正并改变近心点距离。",
      transferEn: "Compare weak-field orbits with precession corrections while varying periapsis."
    }],
    ["L34", [3, 4, 4, 4], {
      recognize: "辨认应变、偏振、匹配滤波和多信使证据。",
      recognizeEn: "Recognize strain, polarization, matched filtering, and multi-messenger evidence.",
      locate: "定位 LIGO 白化数据、模板参数和背景触发。",
      locateEn: "Locate whitened LIGO data, template parameters, and background triggers.",
      explain: "说明相对长度变化、误报控制和非探测的解释边界。",
      explainEn: "Explain relative length changes, false-alarm control, and limits of interpreting nondetections.",
      transfer: "改变质量参数并记录信噪比、时间一致性和背景试验。",
      transferEn: "Vary mass parameters and record SNR, timing consistency, and background trials."
    }],
    ["L35", [4, 3, 4, 4], {
      recognize: "区分凌星、径向速度、直接成像、微透镜及假阳性。",
      recognizeEn: "Distinguish transits, radial velocities, direct imaging, microlensing, and false positives.",
      locate: "由 Rp/R* 和倾角定位凌星深度与时长。",
      locateEn: "Locate transit depth and duration from Rp/R* and inclination.",
      explain: "说明面积比、m sin i 与不同方法的选择偏差。",
      explainEn: "Explain the area ratio, m sin i, and selection biases among detection methods.",
      transfer: "联合质量与半径计算密度及误差，并设计交叉验证。",
      transferEn: "Combine mass and radius to calculate density and uncertainty and design cross-validation."
    }],
    ["L36", [3, 4, 4, 4], {
      recognize: "辨认平坦旋转曲线、透镜质量偏移和暗物质替代解释。",
      recognizeEn: "Recognize flat rotation curves, lensing mass offsets, and alternative dark-matter interpretations.",
      locate: "分解气体、恒星盘和暗晕成分并定位质量峰。",
      locateEn: "Decompose gas, stellar-disk, and halo components and locate mass peaks.",
      explain: "用 M=rv²/G 解释动力学质量，同时说明模型局限。",
      explainEn: "Use M=rv²/G to explain dynamical mass while stating model limitations.",
      transfer: "改变质光比比较拟合并记录简并和替代模型检验。",
      transferEn: "Vary mass-to-light ratio, compare fits, and record degeneracies and tests of alternative models."
    }],
    ["L37", [3, 4, 4, 4], {
      recognize: "辨认距离阶梯、标准烛光及不同距离定义。",
      recognizeEn: "Recognize the distance ladder, standard candles, and different distance definitions.",
      locate: "连接视差、造父和超新星定标并定位低红移哈勃流。",
      locateEn: "Connect parallax, Cepheid, and supernova calibration and locate the low-redshift Hubble flow.",
      explain: "区分宇宙学红移、本动速度和局部多普勒运动。",
      explainEn: "Distinguish cosmological redshift, peculiar velocity, and local Doppler motion.",
      transfer: "比较低 z 与完整模型并逐级追踪定标依赖。",
      transferEn: "Compare low-z and full models while tracing calibration dependencies at each rung."
    }],
    ["L38", [4, 4, 4, 3], {
      recognize: "辨认 CMB 黑体、各向异性、复合和原初核合成。",
      recognizeEn: "Recognize the CMB blackbody, anisotropies, recombination, and primordial nucleosynthesis.",
      locate: "在公开功率谱标出前三个声学峰及多极矩。",
      locateEn: "Mark the first three acoustic peaks and multipoles on a public power spectrum.",
      explain: "用 T∝1/a 解释红移，并区分观测证据与暴胀模型。",
      explainEn: "Use T∝1/a to explain redshift and distinguish observational evidence from inflation models.",
      transfer: "把前景、噪声和宇宙学参数纳入同一分析清单。",
      transferEn: "Include foregrounds, noise, and cosmological parameters in one analysis checklist."
    }],
    ["L39", [3, 4, 4, 4], {
      recognize: "辨认 Ω、临界密度、减速参数和状态方程 w。",
      recognizeEn: "Recognize Ω, critical density, the deceleration parameter, and equation-of-state parameter w.",
      locate: "在距离实验设置物质、暗能量及物质主导模型。",
      locateEn: "Set matter, dark-energy, and matter-only models in the distance lab.",
      explain: "用弗里德曼方程解释密度标度和加速条件。",
      explainEn: "Use the Friedmann equation to explain density scaling and the acceleration condition.",
      transfer: "比较同 z 的光度距离并声明先验，不把加速等同平直。",
      transferEn: "Compare luminosity distances at the same z, state priors, and avoid equating acceleration with flatness."
    }],
    ["L40", [4, 3, 4, 4], {
      recognize: "辨认宜居带、生物标志、假阳性和云—气体简并。",
      recognizeEn: "Recognize habitable zones, biosignatures, false positives, and cloud–gas degeneracies.",
      locate: "定位行星光谱上限、恒星参数和环境背景。",
      locateEn: "Locate planetary spectral limits, stellar parameters, and environmental context.",
      explain: "区分环境允许、潜在生物标志与生命证认。",
      explainEn: "Distinguish an allowed environment, a candidate biosignature, and confirmed life.",
      transfer: "为生命、非生命和仪器假设设计可证伪的后续观测。",
      transferEn: "Design falsifiable follow-up observations for biological, abiotic, and instrumental hypotheses."
    }],
    ["L41", [3, 3, 4, 4], {
      recognize: "区分随机误差、系统偏差和标准不确定度。",
      recognizeEn: "Distinguish random error, systematic bias, and standard uncertainty.",
      locate: "保存至少五次独立测量并定位均值与样本标准差。",
      locateEn: "Preserve at least five independent measurements and locate the mean and sample standard deviation.",
      explain: "说明 s/√n、一阶传播和有效数字的依据。",
      explainEn: "Explain s/√n, first-order propagation, and the basis for significant digits.",
      transfer: "报告覆盖区间并单列未进入统计散布的系统项。",
      transferEn: "Report a coverage interval and separately list systematics absent from statistical scatter."
    }],
    ["L42", [3, 4, 4, 4], {
      recognize: "辨认艾里斑、离焦环、彗尾和实际点扩散函数。",
      recognizeEn: "Recognize Airy patterns, defocus rings, comet-like tails, and the real point-spread function.",
      locate: "拍摄焦内、最佳焦点、焦外及视场中心和边缘。",
      locateEn: "Image inside, at, and outside focus at both field center and edge.",
      explain: "区分衍射零点、FWHM、像差、视宁和采样限制。",
      explainEn: "Distinguish diffraction zeros, FWHM, aberrations, seeing, and sampling limits.",
      transfer: "计算理论尺度并用对照测试诊断跟踪和光学系统。",
      transferEn: "Calculate the theoretical scale and diagnose tracking and optics with controlled tests."
    }],
    ["L43", [4, 4, 4, 3], {
      recognize: "辨认吸收线、发射线、等值宽度和饱和。",
      recognizeEn: "Recognize absorption and emission lines, equivalent width, and saturation.",
      locate: "归一化连续区并定位恒星与星云谱线。",
      locateEn: "Normalize continua and locate stellar and nebular lines.",
      explain: "用光深和源函数解释谱线形成及 NLTE 简并。",
      explainEn: "Use optical depth and source functions to explain line formation and NLTE degeneracies.",
      transfer: "估算两条谱线的 W 并说明为何不能直接反推丰度。",
      transferEn: "Estimate W for two lines and explain why it cannot directly yield abundance."
    }],
    ["L44", [3, 4, 4, 4], {
      recognize: "认出静力方程、质量连续性、能量方程和动力学时标。",
      recognizeEn: "Recognize hydrostatic, mass-continuity, and energy equations and dynamical timescales.",
      locate: "读取一维模型的 m、ρ、P 并检查中心条件。",
      locateEn: "Read m, ρ, and P from a one-dimensional model and inspect central conditions.",
      explain: "说明压力梯度抵抗引力及结构和能量守恒的联系。",
      explainEn: "Explain how pressure gradients resist gravity and couple structure to energy conservation.",
      transfer: "改变不透明度或混合参数，比较输出与网格收敛。",
      transferEn: "Vary opacity or mixing, compare outputs, and test grid convergence."
    }],
    ["L45", [4, 4, 4, 3], {
      recognize: "区分消光、红化、色余和选择性比 R_V。",
      recognizeEn: "Distinguish extinction, reddening, color excess, and selectivity R_V.",
      locate: "从多波段测光和尘埃图定位视线消光。",
      locateEn: "Locate line-of-sight extinction from multiband photometry and dust maps.",
      explain: "解释消光曲线及距离—红化—温度简并。",
      explainEn: "Explain extinction curves and the distance–reddening–temperature degeneracy.",
      transfer: "比较改正前后距离模数并保留协方差信息。",
      transferEn: "Compare corrected and uncorrected distance moduli while retaining covariance information."
    }],
    ["L46", [3, 4, 4, 4], {
      recognize: "辨认射电连续谱、21 cm 线、亮温度和干涉可见度。",
      recognizeEn: "Recognize radio continuum, the 21 cm line, brightness temperature, and interferometric visibility.",
      locate: "对齐同一射电、红外和 X 射线天区的单位与分辨率。",
      locateEn: "Align units and resolution for the same radio, infrared, and X-ray field.",
      explain: "用 ν=c/λ 和 λ/B 解释谱线、流量密度和角尺度。",
      explainEn: "Use ν=c/λ and λ/B to explain lines, flux density, and angular scale.",
      transfer: "拟合射电谱指数并比较多波段机制、偏差和外推限制。",
      transferEn: "Fit a radio spectral index and compare multiband mechanisms, biases, and extrapolation limits."
    }],
    ["L47", [4, 4, 4, 3], {
      recognize: "区分强透镜、弱透镜、微透镜、多重像和爱因斯坦环。",
      recognizeEn: "Distinguish strong, weak, and microlensing, multiple images, and Einstein rings.",
      locate: "在公开光变中定位像位、放大和时间延迟。",
      locateEn: "Locate image positions, magnifications, and time delays in a public dataset.",
      explain: "用透镜方程和临界表面密度解释偏折与质量成像。",
      explainEn: "Use the lens equation and critical surface density to explain deflection and mass mapping.",
      transfer: "验证 θE∝√M 并列出至少两种物理解释退化。",
      transferEn: "Verify θE∝√M and list at least two degeneracies affecting physical interpretation."
    }],
    ["L48", [3, 4, 4, 4], {
      recognize: "辨认 NFW 尖点、常数核、Jeans 简并和各向异性。",
      recognizeEn: "Recognize NFW cusps, constant-density cores, Jeans degeneracies, and velocity anisotropy.",
      locate: "对公开旋转曲线定位尖点核、恒星和暗晕拟合区。",
      locateEn: "Locate cusp-core, stellar, and halo fit regions in a public rotation curve.",
      explain: "说明观测速度与模型引力势不能直接等同。",
      explainEn: "Explain why observed velocities cannot be directly equated with a modeled gravitational potential.",
      transfer: "比较两种轮廓、质光比和残差，并设计区分观测。",
      transferEn: "Compare two profiles, mass-to-light ratios, and residuals and design a discriminating observation."
    }],
    ["L49", [4, 3, 4, 4], {
      recognize: "区分标准烛光、标准尺和距离阶梯各级。",
      recognizeEn: "Distinguish standard candles, standard rulers, and distance-ladder rungs.",
      locate: "追踪共享零点、周光关系和协方差矩阵。",
      locateEn: "Trace shared zero points, period–luminosity relations, and covariance matrices.",
      explain: "说明共同系统误差为何不能在各级独立平均。",
      explainEn: "Explain why shared systematics cannot average away independently across ladder rungs.",
      transfer: "用 Monte Carlo 比较独立与相关假设下的 H₀ 结果。",
      transferEn: "Use Monte Carlo to compare H₀ results under independent and correlated assumptions."
    }],
    ["L50", [4, 3, 4, 4], {
      recognize: "辨认透射谱、次食、相位曲线、云和生物标志假阳性。",
      recognizeEn: "Recognize transmission spectra, secondary eclipses, phase curves, clouds, and biosignature false positives.",
      locate: "从系外行星档案定位恒星参数、行星通量和光谱。",
      locateEn: "Locate stellar parameters, planetary insolation, and spectra in an exoplanet archive.",
      explain: "区分平衡温度、表面温度和大气检索简并。",
      explainEn: "Distinguish equilibrium temperature, surface temperature, and atmospheric-retrieval degeneracies.",
      transfer: "为云高与气体丰度提出替代解释及一项区分观测。",
      transferEn: "Propose alternative cloud-height and gas-abundance explanations and one discriminating observation."
    }],
    ["L51", [3, 4, 4, 4], {
      recognize: "认出数据泄漏、类不平衡、概率校准和域偏移。",
      recognizeEn: "Recognize data leakage, class imbalance, probability calibration, and domain shift.",
      locate: "按对象或观测夜定位 PR 曲线、召回率、误报和校准区。",
      locateEn: "Locate PR curves, recall, false alarms, and calibration by object or observing night.",
      explain: "说明高准确率为何掩盖误报，以及预测不等于物理证认。",
      explainEn: "Explain how high accuracy can hide false alarms and why prediction is not physical confirmation.",
      transfer: "用注入改变类别比例并在独立样本上验证候选。",
      transferEn: "Use injection to vary class balance and validate candidates on independent samples."
    }],
    ["L52", [2, 4, 4, 4], {
      recognize: "认出 FAIR 元数据、许可证和可复现计算要素。",
      recognizeEn: "Recognize FAIR metadata, licenses, and reproducible-computing elements.",
      locate: "定位数据字典、历元、版本、依赖、种子和输入校验。",
      locateEn: "Locate data dictionaries, epochs, versions, dependencies, seeds, and input validation.",
      explain: "区分测量、推断、假设以及计算复现和独立复验。",
      explainEn: "Distinguish measurements, inferences, assumptions, computational reproduction, and independent replication.",
      transfer: "制作最小复现包并写出含不确定度和替代解释的摘要。",
      transferEn: "Build a minimal reproduction package and write an abstract with uncertainties and alternative explanations."
    }]
  ];

  const lessonAbilities = lessonRows.map(([lessonId, ratings, evidence]) => ({
    lessonId,
    recognize: ratings[0],
    locate: ratings[1],
    explain: ratings[2],
    transfer: ratings[3],
    evidence
  }));

  // 实验课程列表只从现有课程 labIds 派生，保证两个方向可互相验证。
  // Lab lesson lists are derived only from existing lesson labIds so both directions remain verifiable.
  const labAbilityDefinitions = [
    { labId: "spectrum", abilityIds: ["physical-explanation", "measurement-analysis", "evidence-reasoning"] },
    { labId: "evolution", abilityIds: ["physical-explanation", "evidence-reasoning"] },
    { labId: "distance", abilityIds: ["celestial-location", "measurement-analysis", "physical-explanation"] },
    { labId: "gravity", abilityIds: ["physical-explanation", "measurement-analysis", "evidence-reasoning"] },
    { labId: "hr", abilityIds: ["physical-explanation", "evidence-reasoning"] },
    { labId: "kepler", abilityIds: ["physical-explanation", "measurement-analysis"] },
    { labId: "magnitude", abilityIds: ["measurement-analysis", "observation-recording", "imaging-decisions"] },
    { labId: "telescope", abilityIds: ["equipment-optics", "imaging-decisions", "observation-recording", "safe-observing"] }
  ];
  const lessons = Array.isArray(C.lessons) ? C.lessons : [];
  const labAbilities = labAbilityDefinitions.map(({ labId, abilityIds }) => ({
    labId,
    lessonIds: [...new Set(lessons.filter(lesson => (lesson.labIds || []).includes(labId)).map(lesson => lesson.id))],
    abilityIds: [...abilityIds]
  }));

  const passportSkills = [
    {
      id: "star-recognition",
      name: "认星与星群",
      nameEn: "Star Recognition and Asterisms",
      description: "用季节、亮星、角距和形状确认星空目标，并记录辨认可信度。",
      descriptionEn: "Identify sky targets by season, bright anchors, angular spacing, and shape while recording confidence.",
      levels: [
        { level: 1, name: "单一锚星", nameEn: "Single Anchors", description: "在星图帮助下指出北斗、织女星等亮星并说明方向。", descriptionEn: "Point out bright anchors such as the Dipper and Vega with a chart and state their directions." },
        { level: 2, name: "季节星群", nameEn: "Seasonal Asterisms", description: "用弧线或三角形连接两三个当季星群并核对朝向。", descriptionEn: "Connect two or three seasonal asterisms with arcs or triangles and verify orientation." },
        { level: 3, name: "暗星跳转", nameEn: "Faint-Star Hopping", description: "从亮星按角距寻找暗弱目标，排除相似星形并记录置信度。", descriptionEn: "Hop from bright stars by angular separation, reject similar patterns, and record confidence." },
        { level: 4, name: "独立复核", nameEn: "Independent Verification", description: "在新视场用两种独立线索复核目标，解释误认原因并讲解认星路线。", descriptionEn: "Verify targets in a new field with two independent clues, explain misidentifications, and teach the star-hopping route." }
      ]
    },
    {
      id: "celestial-location",
      name: "天球定位",
      nameEn: "Celestial Location",
      description: "使用方向、坐标、历元、恒星时和站点条件计划并定位观测目标。",
      descriptionEn: "Plan and locate targets using direction, coordinates, epochs, sidereal time, and site conditions.",
      levels: [
        { level: 1, name: "方向与高度", nameEn: "Direction and Altitude", description: "辨认方位、地平线、高度和日期时刻，并记录目标方向。", descriptionEn: "Recognize azimuth, horizon, altitude, date, and time and record a target's direction." },
        { level: 2, name: "坐标换算", nameEn: "Coordinate Conversion", description: "读写赤经赤纬，完成时分秒与角度换算并注明历元。", descriptionEn: "Read right ascension and declination, convert sexagesimal time and angle, and state the epoch." },
        { level: 3, name: "可见性预测", nameEn: "Visibility Prediction", description: "结合恒星时、纬度和季节预测目标升落与过中天。", descriptionEn: "Predict rising, setting, and transit with sidereal time, latitude, and season." },
        { level: 4, name: "跨站场计划", nameEn: "Cross-Site Planning", description: "为不同站点和历元考虑岁差、折射与地形，形成可复核的观测计划。", descriptionEn: "Account for precession, refraction, and terrain across sites and epochs in a checkable observing plan." }
      ]
    },
    {
      id: "physical-explanation",
      name: "物理解释",
      nameEn: "Physical Interpretation",
      description: "把观测、方程、物理机制和模型假设连接成可检验的解释。",
      descriptionEn: "Connect observations, equations, physical mechanisms, and model assumptions into testable explanations.",
      levels: [
        { level: 1, name: "观察与模型", nameEn: "Observations and Models", description: "区分直接测量、推断量和模型假设，并用术语描述现象。", descriptionEn: "Distinguish direct measurements, inferred quantities, and model assumptions and describe phenomena with correct terms." },
        { level: 2, name: "基本关系", nameEn: "Basic Relations", description: "在统一单位下应用流量、轨道或黑体等基本关系。", descriptionEn: "Apply basic flux, orbital, or blackbody relations with consistent units." },
        { level: 3, name: "证据链", nameEn: "Evidence Chains", description: "串联多个方程和观测，说明每一步假设及不确定度来源。", descriptionEn: "Link several equations and observations and state each assumption and uncertainty source." },
        { level: 4, name: "模型检验", nameEn: "Model Testing", description: "比较替代模型、适用极限和独立约束，设计可证伪检验。", descriptionEn: "Compare alternative models, validity limits, and independent constraints and design falsifiable tests." }
      ]
    },
    {
      id: "measurement-analysis",
      name: "测量与误差",
      nameEn: "Measurement and Error Analysis",
      description: "从原始测量、噪声预算到协方差传播，给出与证据相称的数字。",
      descriptionEn: "Progress from raw measurements and noise budgets to covariance propagation and evidence-based reporting.",
      levels: [
        { level: 1, name: "原始量与单位", nameEn: "Raw Values and Units", description: "保存原始读数、单位、时间戳和仪器条件，不提前丢弃信息。", descriptionEn: "Preserve raw readings, units, timestamps, and instrument conditions without discarding information." },
        { level: 2, name: "基础计算", nameEn: "Basic Calculations", description: "计算流量比、距离模数或半径，并检查单位与数量级。", descriptionEn: "Calculate flux ratios, distance modulus, or radius and check units and orders of magnitude." },
        { level: 3, name: "噪声预算", nameEn: "Noise Budgets", description: "分解目标、天空、暗电流和读出噪声并估算信噪比。", descriptionEn: "Separate target, sky, dark-current, and readout noise and estimate signal-to-noise ratio." },
        { level: 4, name: "不确定性传播", nameEn: "Uncertainty Propagation", description: "处理系统误差、协方差和 Monte Carlo，报告区间与可信数字。", descriptionEn: "Treat systematics, covariance, and Monte Carlo results and report intervals with credible digits." }
      ]
    },
    {
      id: "observation-recording",
      name: "观测记录",
      nameEn: "Observation Records",
      description: "把目视、素描和仪器观测整理为可比较、可复盘的记录。",
      descriptionEn: "Turn visual, sketched, and instrumental observations into comparable, reviewable records.",
      levels: [
        { level: 1, name: "基础日志", nameEn: "Basic Logs", description: "记录日期、统一时间、地点、天气、目标和所见。", descriptionEn: "Record date, standardized time, site, weather, target, and observations." },
        { level: 2, name: "定向素描", nameEn: "Oriented Sketches", description: "标明素描方向、倍率、滤镜、视宁和明暗边界。", descriptionEn: "Mark sketch orientation, magnification, filters, seeing, and illumination boundaries." },
        { level: 3, name: "校准序列", nameEn: "Calibrated Series", description: "保存定标后的连续观测、比较星、时间尺度和误差。", descriptionEn: "Preserve calibrated observation series with comparison stars, time scales, and uncertainties." },
        { level: 4, name: "可复用数据", nameEn: "Reusable Data", description: "附数据字典、历元、质量标记、来源和选择条件，支持独立复核。", descriptionEn: "Add dictionaries, epochs, quality flags, provenance, and selection conditions to support independent review." }
      ]
    },
    {
      id: "imaging-decisions",
      name: "摄影决策",
      nameEn: "Imaging Decisions",
      description: "依据目标、天空、跟踪、噪声和科学目的选择曝光与处理流程。",
      descriptionEn: "Choose exposures and processing from target, sky, tracking, noise, and scientific purpose.",
      levels: [
        { level: 1, name: "曝光与跟踪", nameEn: "Exposure and Tracking", description: "识别曝光、增益、跟踪和饱和的基本影响。", descriptionEn: "Recognize the basic effects of exposure, gain, tracking, and saturation." },
        { level: 2, name: "目标取舍", nameEn: "Target Trade-offs", description: "为点源或延展目标选择倍率、曝光和滤镜并说明理由。", descriptionEn: "Choose magnification, exposure, and filters for point or extended targets and justify the trade-offs." },
        { level: 3, name: "校准叠加", nameEn: "Calibration and Stacking", description: "匹配暗帧和平场，在线性阶段叠加并比较噪声变化。", descriptionEn: "Match darks and flats, stack at the linear stage, and compare noise changes." },
        { level: 4, name: "定量诊断", nameEn: "Quantitative Diagnosis", description: "用直方图、PSF、采样和噪声预算诊断系统误差并保留定量结果。", descriptionEn: "Diagnose systematics with histograms, PSF, sampling, and noise budgets while preserving quantitative results." }
      ]
    },
    {
      id: "equipment-optics",
      name: "器材与光学",
      nameEn: "Equipment and Optics",
      description: "选择并校准望远镜、目镜和支架，区分理论光学与实际星像。",
      descriptionEn: "Select and align telescopes, eyepieces, and mounts while separating theoretical optics from actual star images.",
      levels: [
        { level: 1, name: "口径与焦距", nameEn: "Aperture and Focal Length", description: "说明口径、焦距、焦比、集光力和衍射尺度的基本关系。", descriptionEn: "Describe basic relations among aperture, focal length, focal ratio, light grasp, and diffraction scale." },
        { level: 2, name: "目镜与视场", nameEn: "Eyepieces and Field", description: "计算倍率、出瞳和真实视场，并按目标选择目镜。", descriptionEn: "Calculate magnification, exit pupil, and true field and select an eyepiece for the target." },
        { level: 3, name: "支架与指向", nameEn: "Mounts and Pointing", description: "完成极轴与 GoTo 校准，区分指向、跟踪和视场旋转。", descriptionEn: "Perform polar and GoTo alignment and distinguish pointing, tracking, and field rotation." },
        { level: 4, name: "光学诊断", nameEn: "Optical Diagnosis", description: "用焦内外、中心和边缘星像诊断像差、采样、跟踪与视宁。", descriptionEn: "Diagnose aberrations, sampling, tracking, and seeing from intra-extra-focal and center-edge star images." }
      ]
    },
    {
      id: "evidence-reasoning",
      name: "证据评估",
      nameEn: "Evidence Evaluation",
      description: "识别替代解释、选择效应和模型简并，避免把相关性当作发现。",
      descriptionEn: "Identify alternatives, selection effects, and model degeneracies without mistaking correlation for discovery.",
      levels: [
        { level: 1, name: "主张与证据", nameEn: "Claims and Evidence", description: "把结论与其依据配对，并指出缺少的信息。", descriptionEn: "Pair a claim with its evidence and identify missing information." },
        { level: 2, name: "替代解释", nameEn: "Alternative Explanations", description: "为同一观测列出至少两种自然、仪器或模型解释。", descriptionEn: "List at least two natural, instrumental, or model explanations for one observation." },
        { level: 3, name: "偏差与选择", nameEn: "Bias and Selection", description: "检查系统误差、类不平衡、多重比较和样本选择。", descriptionEn: "Examine systematics, class imbalance, multiple comparisons, and sample selection." },
        { level: 4, name: "可证伪研究", nameEn: "Falsifiable Investigations", description: "设计区分性观测、独立验证和停止条件，并保留负面结果。", descriptionEn: "Design discriminating observations, independent validation, and stopping criteria while retaining negative results." }
      ]
    },
    {
      id: "safe-observing",
      name: "安全观测",
      nameEn: "Safe Observing",
      description: "规划场地、时段、器材和团队防护，尤其在太阳观测前设置停止条件。",
      descriptionEn: "Plan site, timing, equipment, and group protection, with explicit stop conditions before solar observing.",
      levels: [
        { level: 1, name: "人身与暗适应", nameEn: "Personal Safety and Dark Adaptation", description: "检查场地许可、结伴、天气和照明，绝不通过无滤光光学设备看太阳。", descriptionEn: "Check site permission, companionship, weather, and lighting and never view the Sun through unfiltered optics." },
        { level: 2, name: "目标与时段", nameEn: "Targets and Timing", description: "选择安全月相时段和稳定支架，避开障碍与危险移动。", descriptionEn: "Choose safe lunar phases and stable mounts and avoid obstacles and hazardous movement." },
        { level: 3, name: "器材防护", nameEn: "Equipment Protection", description: "固定三脚架和线缆；太阳观测使用前端认证滤光并停用破损器材。", descriptionEn: "Secure tripods and cables; use certified front-mounted solar filters and remove damaged equipment from service." },
        { level: 4, name: "团队安全审查", nameEn: "Group Safety Review", description: "核查 ISO 12312-2 滤光、安装和监管分工，条件不满足立即停止。", descriptionEn: "Verify ISO 12312-2 filters, mounting, and supervision roles and stop immediately when conditions are unsafe." }
      ]
    }
  ];

  C.learningMap = { lessonAbilities, labAbilities, passportSkills };
})();
