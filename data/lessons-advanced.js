(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};

  // 五级进阶课程：接续现有 L01–L40；本文件应在 data/lessons.js 之后加载。
  C.lessons = (C.lessons || []).concat([
    {
      id: "L41", level: "beginner", order: 9,
      title: "误差、不确定度与可信数字", titleEn: "Measurement Error, Uncertainty, and Credible Digits",
      duration: "28 分钟", durationEn: "28 min",
      summary: "区分误差、标准不确定度和系统偏差，学习重复测量、误差传播与合理有效数字，避免把小数位误当精度。",
      summaryEn: "Distinguish error, standard uncertainty, and systematic bias while learning repeat measurements, uncertainty propagation, and credible significant digits.",
      objectives: ["区分随机误差与系统误差", "计算均值的标准不确定度", "用一阶传播估计派生量不确定度", "按证据报告有效数字和覆盖区间"], objectivesEn: ["Distinguish random and systematic errors", "Calculate the standard uncertainty of a mean", "Propagate small independent uncertainties to derived quantities", "Report digits and coverage intervals consistent with the evidence"],
      prerequisites: ["L06", "L08"],
      sections: {
        intuitive: ["射箭时，一次偏离靶心是一次误差，但未知的靶心真值通常不能直接知道。科学家用重复散布和仪器知识给结果附上不确定度，而不是假装最后一个小数绝对可靠。", "同一把尺多次量同一本书，读数仍会因对齐和视差略有变化；增加次数可减少随机分散。若尺子本身刻度偏长，重复再多次也不会自动修正这个系统偏差。"],
        standard: ["随机误差使重复值在真值附近散布，系统误差使结果产生可重复的偏移。若 n 次独立测量的样本标准差为 s，均值的标准不确定度可估为 s/√n；它描述平均值的分散性，不是单次测量的标准差。", "对 y=f(x₁,…,xₖ)，独立小误差的一阶传播为 uᵧ²≈Σ(∂f/∂xᵢ)²uₓᵢ²。若输入相关，还应加入协方差项。标准不确定度对应约 68% 的正态覆盖，扩展不确定度常写 U=ku 并注明 k，而不是笼统称为‘误差范围’。"],
        advanced: ["天文计数服从泊松统计：信号电子数 N* 的散粒噪声标准差近似 √N*。只有把天空、暗电流、读出和定标项一起纳入方差，才算完整随机误差预算；高信噪比仍不能排除错误模型。", "报告值应让不确定度决定末位，例如 (1.234±0.027)×10³ 可写成 1234±27，不宜保留无依据的更多位。相关输入、非高斯似然或小样本应采用专门区间方法；模拟误差与物理模型不确定性还须分开报告。"]
      },
      sectionsEn: {
        intuitive: ["An arrow's offset from a target is one error, but the unknown true value usually cannot be read directly. Scientists use repeat scatter and instrument knowledge to attach uncertainty rather than treating the last decimal as exact.", "Repeated ruler readings vary through alignment and parallax, and averaging reduces random scatter. A miscalibrated ruler, however, keeps the same bias no matter how many measurements are averaged."],
        standard: ["Random errors scatter repeats around the true value, while systematic errors create repeatable offsets. For n independent measurements with sample standard deviation s, the mean's standard uncertainty is estimated by s/√n; this is not the spread of one measurement.", "For y=f(x₁,…,xₖ), first-order propagation of independent small uncertainties gives uᵧ²≈Σ(∂f/∂xᵢ)²uₓᵢ². Correlated inputs require covariance terms. Standard uncertainty corresponds to roughly 68% normal coverage; expanded uncertainty is U=ku with k stated, not a vaguely defined error range."],
        advanced: ["Photon counts follow Poisson statistics, so N* signal electrons have shot-noise standard deviation approximately √N*. A complete random budget includes sky, dark current, readout, and calibration terms; high SNR does not exclude model error.", "The reported last digit should reflect uncertainty: (1.234±0.027)×10³ becomes 1234±27, without unsupported extra digits. Correlated inputs, non-Gaussian likelihoods, or small samples need suitable interval methods, and simulation error must be separated from physical-model uncertainty."]
      },
      example: { question: "五次计数为 10000、10100、9900、10200、9800，求均值、样本标准差和均值的标准不确定度。", solution: "均值为 10000；偏差平方和为 0+10000+10000+40000+40000=100000，故 s=√(100000/4)=158.1。均值的标准不确定度为 158.1/√5=70.7，可报告 10000±71（1σ）。这不保证真值必落在该区间内。" },
      exampleEn: { question: "Five counts are 10000, 10100, 9900, 10200, and 9800. Find the mean, sample standard deviation, and standard uncertainty of the mean.", solution: "The mean is 10000. The squared deviations sum to 100000, so s=√(100000/4)=158.1. The mean's standard uncertainty is 158.1/√5=70.7, reported as 10000±71 (1σ). The true value is not guaranteed to lie in that interval." },
      task: "选择星等、计时或长度中的一项，在尽量相同的条件下独立测量至少五次。保存原始值，计算均值、s 和 s/√n，再单独列出至少两项可能未进入统计散布的系统不确定度。",
      taskEn: "Choose magnitude, timing, or length and take at least five independent measurements under similar conditions. Preserve raw values, calculate mean, s, and s/√n, then separately list at least two possible systematics absent from the statistical scatter.",
      termIds: ["measurement-uncertainty", "signal-to-noise", "dimensional-analysis", "apparent-magnitude"], labIds: ["magnitude"],
      quiz: [
        { question: "把独立测量次数从 4 增到 16，其他条件不变，均值的随机标准不确定度如何变化？", options: ["变为四倍", "变为两倍", "减为一半", "严格不变"], answer: 2, explanation: "均值的标准不确定度含 1/√n，次数增为四倍后减为一半。" },
        { question: "多次测量结果几乎完全一致，最可靠的结论是什么？", options: ["系统误差必为零", "随机分散很小，但仍需检查系统偏差", "真值已经精确知道", "不需要报告不确定度"], answer: 1, explanation: "重复性只约束随机分散，不能单独排除定标、模型或仪器系统误差。" }
      ],
      quizEn: [
        { question: "If independent measurements increase from 4 to 16, how does the mean's random standard uncertainty change?", options: ["Quadruples", "Doubles", "Halves", "Remains exactly constant"], answer: 2, explanation: "The mean's standard uncertainty contains 1/√n, so four times as many measurements halve it." },
        { question: "What is the safest conclusion when repeated measurements agree almost perfectly?", options: ["Systematic error must vanish", "Random scatter is small, but systematics still need checking", "The true value is known exactly", "No uncertainty statement is needed"], answer: 1, explanation: "Repeatability constrains random scatter but does not rule out calibration, model, or instrumental biases." }
      ],
      sources: ["BIPM, Evaluation of Measurement Data: Guide to the Expression of Uncertainty in Measurement", "NIST measurement uncertainty resources", "OpenStax University Physics"]
    },
    {
      id: "L42", level: "observation", order: 9,
      title: "衍射、像差与真实点扩散函数", titleEn: "Diffraction, Aberrations, and the Real Point-Spread Function",
      duration: "34 分钟", durationEn: "34 min",
      summary: "从圆孔衍射理解艾里斑，区分球差、彗差等像差，并用点扩散函数连接光学、大气、跟踪和探测器。",
      summaryEn: "Understand Airy patterns from circular-aperture diffraction, distinguish aberrations, and connect optics, atmosphere, tracking, and detectors through the point-spread function.",
      objectives: ["解释艾里斑与第一暗环", "识别常见像差的星像特征", "区分衍射极限与实际星像宽度", "用采样和焦内焦外测试诊断系统"], objectivesEn: ["Explain the Airy pattern and first dark ring", "Recognize common aberration signatures", "Separate the diffraction limit from measured image width", "Diagnose a system with sampling and intra-extra-focal tests"],
      prerequisites: ["L10", "L11", "L15"],
      sections: {
        intuitive: ["即使完美的圆望远镜把点星看成有限模糊斑，也会出现中央亮盘和衍射环；这不是镜片脏了。离焦星则常呈同心环或盘状，彗差会让离轴星像彗星一样拖着尾巴。", "大口径让衍射斑更小，却不能抹去视宁、跟踪误差或像差。判断一张星图是否‘清楚’，必须同时看焦内、焦外、视场中心和边缘，而不能只凭最高倍率。"],
        standard: ["单色光、均匀圆形孔径下，归一化艾里强度为 I(θ)=I₀[2J₁(x)/x]²，x=πDθ/λ。第一零点对应 θ≈1.22λ/D；中心遮挡、孔径形状和制造误差会改变环结构。", "赛德尔像差包括球差、彗差、像散、场曲和畸变，色差来自不同波长焦点不同。球差使焦内外环不对称，彗差产生方向性尾，像散使两个方向焦点不同；需用标准光路与实测图像共同诊断。"],
        advanced: ["实际点扩散函数可概念上看作衍射、大气相位、像差、跟踪抖动与探测器像素响应的共同结果，窄带近似下常用卷积描述。FWHM、环抱能量和中心对称性比单一广告数字更全面，但不同定义不可混用。", "约每 FWHM 两个像素只是常用采样起点，不保证高精度测光或达到光学分辨率。自适应光学补偿部分大气扰动，去卷积则依赖正确 PSF 与噪声模型；算法不能无中生有地恢复已被采样或噪声淹没的信息。"]
      },
      sectionsEn: {
        intuitive: ["Even a perfect circular telescope images a point star as a finite central disk with diffraction rings, not because the optics are dirty. Defocus often produces concentric rings, while coma gives an off-axis star a comet-like tail.", "A larger aperture narrows diffraction but cannot remove seeing, tracking errors, or aberrations. Judge sharpness inside and outside focus and at the field center and edge, rather than by maximum magnification alone."],
        standard: ["For monochromatic light and a uniform circular aperture, normalized Airy intensity is I(θ)=I₀[2J₁(x)/x]² with x=πDθ/λ. The first zero is θ≈1.22λ/D; obstruction, aperture shape, and manufacturing error alter the rings.", "Seidel aberrations include spherical aberration, coma, astigmatism, field curvature, and distortion, while chromatic aberration shifts focus with wavelength. Spherical aberration changes intra-extra-focal ring structure, coma makes directional tails, and astigmatism gives different focal directions."],
        advanced: ["The measured point-spread function can be modeled as the combined result of diffraction, atmospheric phase, aberrations, tracking jitter, and pixel response, often through convolution in a narrow band. FWHM, encircled energy, and symmetry are complementary, but definitions must not be mixed.", "Two pixels per FWHM is only a common sampling starting point, not a guarantee of precise photometry or optical resolution. Adaptive optics compensates some turbulence, while deconvolution needs a valid PSF and noise model; algorithms cannot freely restore information lost to sampling or noise."]
      },
      example: { question: "无遮挡圆口径 D=300 mm，在 λ=550 nm 下求第一暗环角半径；若大气星像 FWHM 为 1.2″，能否用两者之差求真实衍射环半径？", solution: "θ=1.22×550×10⁻⁹/0.300=2.237×10⁻⁶ rad，乘 206265 得约 0.461″。不能相减：瑞利半径是衍射零点约定，而 1.2″ 是另一 PSF 宽度定义，实际总 PSF 需建模。" },
      exampleEn: { question: "For an unobstructed 300 mm aperture at 550 nm, find the first dark-ring radius. If seeing gives a 1.2″ FWHM, can subtraction reveal the true diffraction-ring radius?", solution: "θ=1.22×550×10⁻⁹/0.300=2.237×10⁻⁶ rad, or about 0.461″. Subtraction is invalid: Rayleigh radius uses a diffraction zero, whereas 1.2″ FWHM is another PSF definition; the combined PSF requires modeling." },
      task: "对同一恒星拍摄焦内、最佳焦点和焦外短曝光，在视场中心与边缘比较星像。计算所用口径和波长的理论衍射尺度，再记录跟踪、视宁、像素尺度和可能像差。",
      taskEn: "Take short exposures inside, at, and outside focus on one star, comparing center and edge images. Calculate the theoretical diffraction scale for your aperture and wavelength, then log tracking, seeing, pixel scale, and likely aberrations.",
      termIds: ["angular-resolution", "telescope-aperture", "seeing", "focal-length", "focal-ratio"], labIds: ["telescope"],
      quiz: [
        { question: "瑞利极限 1.22λ/D 最准确对应什么？", options: ["任何探测器能检测的最小天体", "理想圆孔点扩散函数的第一暗环约定", "大气透明度", "焦距除以口径"], answer: 1, explanation: "它是理想圆形孔径艾里斑第一零点的角半径，不是普适最小可检测结构。" },
        { question: "离轴星像出现持续偏向一侧的彗尾，优先考虑什么？", options: ["彗差", "星等差五倍", "视差", "红移"], answer: 0, explanation: "方向性彗尾是彗差的典型特征，应结合焦内外和不同视场位置验证。" }
      ],
      quizEn: [
        { question: "What does the Rayleigh limit 1.22λ/D most precisely describe?", options: ["The smallest object any detector can detect", "A first-dark-ring convention for an ideal circular-aperture PSF", "Atmospheric transparency", "Focal length divided by aperture"], answer: 1, explanation: "It is the angular radius of the first Airy-pattern zero, not a universal minimum detectable structure." },
        { question: "A consistently one-sided comet tail in off-axis star images most strongly suggests which aberration?", options: ["Coma", "A five-magnitude difference", "Parallax", "Redshift"], answer: 0, explanation: "A directional comet tail is characteristic of coma and should be checked across focus and field position." }
      ],
      sources: ["Born & Wolf, Principles of Optics", "Hecht, Optics", "Hardy, Adaptive Optics for Astronomical Science"]
    },
    {
      id: "L43", level: "astrophysics", order: 9,
      title: "光谱辐射转移：从光子到谱线", titleEn: "Spectral Radiative Transfer: From Photons to Lines",
      duration: "38 分钟", durationEn: "38 min",
      summary: "把吸收、发射与散射写成辐射转移问题，理解光深、源函数、等值宽度及 NLTE 对丰度诊断的影响。",
      summaryEn: "Formulate absorption, emission, and scattering as radiative transfer, explaining optical depth, source functions, equivalent widths, and NLTE effects on abundance diagnostics.",
      objectives: ["写出纯吸收发射的转移方程", "解释光深与源函数的物理意义", "用等值宽度描述谱线并识别饱和", "说明 NLTE 与模型简并的限制"], objectivesEn: ["Write the absorption-emission transfer equation", "Interpret optical depth and source function", "Describe line strength with equivalent width and recognize saturation", "Explain NLTE effects and model degeneracies"],
      prerequisites: ["L18", "L27"],
      sections: {
        intuitive: ["一条暗吸收线不是恒星大气中恰好没有那种颜色的光，而是沿视线加入的光少于被移除的光。稀薄时气体发射或吸收随物质增多；很厚时我们主要看到较外层，继续增加深处物质未必继续加深谱线。", "黑体温度决定 LTE 下的源函数，但真实星云碰撞不足，能级布居可能由辐射反应主导。于是同一谱线强度可能反映温度、密度或辐射场，而不只是元素含量。"],
        standard: ["沿路径 s 的纯吸收发射方程为 dIν/ds=−ανIν+jν，光深 dτν=ανds，源函数 Sν=jν/αν。若二者沿路径恒定，Iν(τ)=Iν(0)e^(−τ)+Sν(1−e^(−τ))，分别显示入射光被衰减与介质自身发射。", "谱线等值宽度 W=∫[1−Fν(λ)/Fν,c(λ)]dλ 是对线翼和线心的统一积分，但不唯一决定丰度。线心先饱和、随后线翼增长，并受热运动、湍流、自转和仪器展宽影响，因此应联合多条线与连续谱。"],
        advanced: ["NLTE 需解能级布居速率方程，纳入自发与受激跃迁、碰撞、电离和复合；散射还涉及角度与频率再分配。LTE 下 Sν=Bν(T)，而 NLTE 或散射主导时不能直接把局部普朗克函数当作源函数。", "光谱反演把有效温度、表面重力、丰度、微湍流、转动、仪器轮廓和连续区归一化一起拟合。相似谱线可由不同参数组合产生，模型内最佳拟合不等于唯一物理解释；应报告似然、先验、残差和参数协方差。"]
      },
      sectionsEn: {
        intuitive: ["A dark absorption line is not simply a missing color: less radiation is added than removed along the sight line. A thin layer often strengthens with more material, but a thick layer reveals mainly outer regions, so added deep material need not deepen the core.", "Blackbody temperature sets the source function under LTE, yet collisions can be too rare in real nebulae and radiation may control populations. Line strength can then trace temperature, density, or radiation field rather than abundance alone."],
        standard: ["Along path s, absorption and emission obey dIν/ds=−ανIν+jν, with dτν=ανds and Sν=jν/αν. For constant coefficients, Iν(τ)=Iν(0)e^(−τ)+Sν(1−e^(−τ)), showing attenuated incident light plus the layer's own emission.", "Equivalent width W=∫[1−Fν(λ)/Fν,c(λ)]dλ integrates the whole line profile but does not uniquely measure abundance. The core saturates before wings grow, and thermal, turbulent, rotational, and instrumental broadening all matter, so several lines and the continuum should be modeled together."],
        advanced: ["NLTE solves level-population rate equations with spontaneous and stimulated transitions, collisions, ionization, and recombination. Scattering also requires angular and frequency redistribution; outside LTE or scattering-dominated conditions, Sν is not simply the local Planck function.", "Spectral retrieval jointly fits effective temperature, gravity, abundances, microturbulence, rotation, instrumental broadening, and continuum normalization. Different parameters can mimic one another, so the best fit within a model is not a unique interpretation; likelihoods, priors, residuals, and covariance must be reported."]
      },
      example: { question: "均匀薄层源函数 Sν=1、入射连续强度 Iν(0)=2，取 τν=2。求出射强度及相对入射的归一化值。", solution: "Iν=2e^(−2)+1(1−e^(−2))=1+e^(−2)≈1.1353；除以入射 2 得约 0.5677。若 τ 继续增大，出射趋近源函数 1，而不是必然降到零。" },
      exampleEn: { question: "A uniform layer has Sν=1 and incident continuum Iν(0)=2 at τν=2. Find the emergent intensity and its ratio to the incident value.", solution: "Iν=2e^(−2)+1(1−e^(−2))=1+e^(−2)≈1.1353, or about 0.5677 relative to incident 2. As τ grows, the emergent intensity approaches Sν=1 rather than necessarily reaching zero." },
      task: "选一条公开恒星吸收线和一条星云发射线，分别归一化连续区并估算等值宽度。列出至少三种能改变线强的因素，说明为什么不能仅用 W 反推丰度。",
      taskEn: "Select one public stellar absorption line and one nebular emission line, normalize each continuum, and estimate equivalent width. List at least three factors that change line strength and explain why W alone cannot yield abundance.",
      termIds: ["blackbody", "photon", "quantum-energy-level", "spectral-type", "signal-to-noise", "measurement-uncertainty"], labIds: ["spectrum"],
      quiz: [
        { question: "在常数源函数模型中，τν 很大时出射强度趋近什么？", options: ["零", "源函数 Sν", "入射强度永远不变", "恒星质量"], answer: 1, explanation: "e^(−τ) 项消失，出射强度由源函数决定，体现厚层热化或散射平衡。" },
        { question: "谱线等值宽度增大，最不能直接推出什么？", options: ["线翼与线心的积分吸收增加", "可能存在更多吸收物质", "元素丰度必按相同比例增加", "线形可能已改变"], answer: 2, explanation: "饱和、温度、电离、湍流和仪器轮廓都会改变 W 与丰度的关系。" }
      ],
      quizEn: [
        { question: "In a constant-source-function model, what does emergent intensity approach at very large τν?", options: ["Zero", "The source function Sν", "Unchanged incident intensity forever", "Stellar mass"], answer: 1, explanation: "The e^(−τ) term vanishes and the source function controls emergence, representing thermalization or scattering balance in a thick layer." },
        { question: "What can increasing equivalent width least directly establish?", options: ["Greater integrated line absorption", "Possibly more absorbing material", "Abundance increasing in the same proportion", "A changed line profile"], answer: 2, explanation: "Saturation, temperature, ionization, turbulence, and instrumental broadening all affect the relation between W and abundance." }
      ],
      sources: ["Rybicki & Lightman, Radiative Processes in Astrophysics", "Hubeny & Mihalas, Theory of Stellar Atmospheres", "NIST Atomic Spectra Database"]
    },
    {
      id: "L44", level: "astrophysics", order: 10,
      title: "恒星结构与流体静力平衡", titleEn: "Stellar Structure and Hydrostatic Equilibrium",
      duration: "42 分钟", durationEn: "42 min",
      summary: "从压力梯度、质量连续性和能量守恒深入恒星平衡，利用维里定理、动力学时标与星震学检验结构模型。",
      summaryEn: "Go deeper into stellar balance through pressure gradients, mass continuity, and energy conservation, using the virial theorem, dynamical timescales, and asteroseismology to test models.",
      objectives: ["解释压力梯度如何抵抗引力", "建立恒星压力和动力学尺度估计", "联立结构与能量守恒条件", "用独立观测约束模型简并"], objectivesEn: ["Explain how pressure gradients resist gravity", "Estimate stellar pressure and dynamical scales", "Couple structure to energy conservation", "Constrain model degeneracies with independent observations"],
      prerequisites: ["L22", "L32"],
      sections: {
        intuitive: ["恒星内部每一层都承受上方物质的重量。压力不必在某一层恰好等于上方总重量除以面积，真正关键的是压力随高度下降形成的梯度；正是这个梯度提供抵抗引力的净力。", "若支撑突然减弱，恒星不会等到燃料完全耗尽才改变。结构会以自由落体或声波传播的尺度响应，表现为快速坍缩、脉动或爆发；长期缓慢演化则依赖近乎平衡。"],
        standard: ["球对称、稳态且忽略旋转时，流体静力方程为 dP/dr=−Gm(r)ρ/r²，质量连续性为 dm/dr=4πr²ρ。负号说明压力通常向外降低，中心 m=0 且有限密度要求 dP/dr 在中心为零。", "量纲估计 P∼GM²/R⁴ 给出压力尺度，但不包含真实密度集中和结构系数。维里定理在牛顿、非相对论束缚平衡下给 2K+U=0，其中 K 为总热动能、U 为引力势能，说明收缩释放的引力能可维持辐射。"],
        advanced: ["动力学时标 t_dyn∼√(R³/GM) 描述失去支撑后的响应，Kelvin–Helmholtz 时标则估计储存热能维持光度的时长；两者不能混同。能源方程还需核反应、中微子损失、收缩和成分变化，准静态近似并不适用于坍缩阶段。", "结构模型依赖状态方程、不透明度、产能率、混合和表面边界。即使一颗星的半径、有效温度和光度吻合，内部也不唯一；星震频率、质量或双星约束能减少简并，网格收敛与守恒检验则是数值可信度的前提。"]
      },
      sectionsEn: {
        intuitive: ["Every stellar layer supports the weight above it. Local pressure need not equal total overlying weight divided by area; the essential quantity is its outward-decreasing gradient, which produces the net force opposing gravity.", "A star responds before fuel is entirely exhausted if support weakens. Structure adjusts on free-fall or sound-crossing scales through collapse, pulsation, or eruption, whereas slow long-term evolution requires approximate equilibrium."],
        standard: ["For spherical steady state with rotation neglected, dP/dr=−Gm(r)ρ/r² and dm/dr=4πr²ρ. The minus sign means pressure usually falls outward, while regularity requires m=0 and dP/dr=0 at a finite-density center.", "The dimensional estimate P∼GM²/R⁴ sets a pressure scale without the true density concentration or structural coefficient. The virial theorem gives 2K+U=0 for a bound nonrelativistic Newtonian equilibrium, showing how gravitational contraction can supply radiated energy."],
        advanced: ["The dynamical timescale t_dyn∼√(R³/GM) describes loss-of-support response, whereas the Kelvin–Helmholtz timescale estimates how long stored thermal energy can supply luminosity. The energy equation must include reactions, neutrino losses, contraction, and composition change; quasi-static assumptions fail during collapse.", "Models depend on the equation of state, opacity, reaction rates, mixing, and surface boundary. Matching radius, effective temperature, and luminosity does not make an interior unique; oscillation frequencies, mass, or binary constraints reduce degeneracy, and grid convergence and conservation tests remain essential."]
      },
      example: { question: "用 M=2.0×10³⁰ kg、R=7.0×10⁸ m 估算 GM²/R⁴，并说明它为何不是精确中心压力。", solution: "GM²/R⁴≈6.674×10⁻¹¹×(2.0×10³⁰)²/(7.0×10⁸)⁴≈1.1×10¹⁵ Pa。这只是压力量级，未含球对称结构积分与中心密度集中，因此不能当作太阳中心压强的精确值。" },
      exampleEn: { question: "Estimate GM²/R⁴ for M=2.0×10³⁰ kg and R=7.0×10⁸ m. Why is it not the exact central pressure?", solution: "GM²/R⁴≈6.674×10⁻¹¹×(2.0×10³⁰)²/(7.0×10⁸)⁴≈1.1×10¹⁵ Pa. This is only a scale without the spherical structure integral and central density concentration, not an exact solar central pressure." },
      task: "读取一个一维恒星模型的 m(r)、ρ(r) 和 P(r)，检查静力方程符号与中心条件，估算 t_dyn；再改变一个不透明度或混合参数，比较输出与网格收敛。",
      taskEn: "Read m(r), ρ(r), and P(r) from a one-dimensional stellar model, check the hydrostatic sign and central conditions, and estimate t_dyn. Then vary one opacity or mixing parameter and compare outputs with grid convergence.",
      termIds: ["main-sequence", "nuclear-fusion", "degeneracy-pressure", "luminosity", "newtons-law-gravitation", "derivative"], labIds: ["evolution", "gravity"],
      quiz: [
        { question: "球对称流体静力平衡中 dP/dr<0 的主要原因是什么？", options: ["压力向外降低以支撑上方物质", "外部必为真空且零压", "恒星没有密度", "核反应停止"], answer: 0, explanation: "压力梯度是单位体积的净压力力，方向向外，恰好抵抗向内引力。" },
        { question: "在质量和半径固定时，P∼GM²/R⁴ 对质量变化最敏感的依赖是什么？", options: ["正比于 M", "正比于 M²", "反比于 M", "与质量无关"], answer: 1, explanation: "该尺度中引力输入的平方使压力随 M² 增长，但真实结构系数仍依赖密度分布。" }
      ],
      quizEn: [
        { question: "Why is dP/dr<0 in spherical hydrostatic equilibrium?", options: ["Pressure falls outward to support overlying matter", "The exterior must be a zero-pressure vacuum", "The star has no density", "Nuclear reactions stop"], answer: 0, explanation: "The pressure gradient is the outward net pressure force per volume that balances inward gravity." },
        { question: "At fixed radius, how does the scale P∼GM²/R⁴ depend most sensitively on mass?", options: ["Linearly on M", "Quadratically on M", "Inversely on M", "Not at all"], answer: 1, explanation: "The scale grows as M², although the real structural coefficient still depends on density distribution." }
      ],
      sources: ["Kippenhahn, Weigert & Weiss, Stellar Structure and Evolution", "Paxton et al., MESA instrument papers", "Carroll & Ostlie, An Introduction to Modern Astrophysics"]
    },
    {
      id: "L45", level: "astrophysics", order: 11,
      title: "星际介质、消光与星光重建", titleEn: "The Interstellar Medium, Extinction, and Recovering Starlight",
      duration: "38 分钟", durationEn: "38 min",
      summary: "把消光、红化和介质多相结构纳入测距与测光，学习消光曲线、三维尘埃图及反演中的简并。",
      summaryEn: "Include extinction, reddening, and multiphase gas and dust in distances and photometry, studying extinction curves, three-dimensional dust maps, and retrieval degeneracies.",
      objectives: ["区分消光与红化并计算波段星等", "解释消光曲线和 R_V 的用途", "从多波段数据估计视线尘埃", "说明距离—红化—温度简并"], objectivesEn: ["Distinguish extinction from reddening and compute band magnitudes", "Explain extinction curves and R_V", "Estimate line-of-sight dust from multiband data", "Describe distance–reddening–temperature degeneracies"],
      prerequisites: ["L19", "L24"],
      sections: {
        intuitive: ["尘埃既吸收也散射星光，使总流量变少；短波通常损失更多，所以颜色偏红。‘变红’因此不一定说明恒星本身温度低，红色也可能来自中间的尘埃。", "银河系不同方向的尘埃厚度和颗粒性质并不相同。一张二维消光图能提示风险，却不会自动告诉我们某颗星与地球之间究竟隔着多少尘埃。"],
        standard: ["波段消光 Aλ=−2.5log₁₀(Fobs/Fintr)=mobs−mintr。色余 E(B−V)=(B−V)obs−(B−V)intr=A_B−A_V，选择性比 R_V=A_V/E(B−V) 描述消光曲线； 弥散星际介质常有 R_V 约 3.1，但不是普适常数。", "消光随波长、粒径分布、颗粒成分和几何变化，需用星系或当地消光曲线。距离模数应改为 m−M=5log₁₀(d/10pc)+Aλ；多波段恒星颜色、光谱能量分布和尘埃图可联合限制 Aλ，但波段外不能无依据延拓。"],
        advanced: ["真实视线包含不同距离、密度和温度的团块，总消光不是单层均匀介质的简单相加。三维尘埃反演依赖恒星距离、星表完备性和分辨率，近处空隙或远距离积分会造成系统偏差。", "尘埃会吸收并在红外再辐射，取向颗粒还可产生偏振；这些是独立物理线索而非同一现象的重复。重建星光需同时拟合距离、本征颜色、温度和 Aλ，并传播协方差；单一颜色或单一 R_V 很少能唯一确定全部参数。"]
      },
      sectionsEn: {
        intuitive: ["Dust both absorbs and scatters starlight, reducing total flux, and usually removes more short-wavelength light so colors redden. A red star is therefore not necessarily intrinsically cool; intervening dust can redden it.", "Dust thickness and grain properties vary across the Milky Way. A two-dimensional map warns of contamination but cannot by itself say how much dust lies between a particular star and Earth."],
        standard: ["Band extinction is Aλ=−2.5log₁₀(Fobs/Fintr)=mobs−mintr. Color excess E(B−V)=(B−V)obs−(B−V)intr=A_B−A_V, and selectivity R_V=A_V/E(B−V) characterizes the curve. Diffuse interstellar material often has R_V near 3.1, but this is not universal.", "Extinction varies with wavelength, grain size, composition, and geometry, requiring suitable local or Galactic curves. The distance modulus becomes m−M=5log₁₀(d/10pc)+Aλ; multiband colors, spectral energy distributions, and dust maps can jointly constrain Aλ without unjustified extrapolation."],
        advanced: ["Real sight lines cross clumps at different distances, densities, and temperatures, so total extinction is not a simple uniform-layer sum. Three-dimensional retrievals depend on stellar distances, catalog completeness, and resolution; nearby cavities or distant integration create biases.", "Dust also reradiates absorbed energy in the infrared, while aligned grains can polarize light; these provide complementary clues. Recovering starlight requires joint distance, intrinsic-color, temperature, and Aλ inference with covariance, because one color or one R_V rarely identifies all parameters uniquely."]
      },
      example: { question: "某星 E(B−V)=0.40 mag、R_V=3.1，求 A_V、A_B、V 波段剩余流量比及距离模数增量。", solution: "A_V=R_VE(B−V)=1.24 mag；A_B=A_V+E(B−V)=1.64 mag。V 波段 Fobs/Fintr=10^(−0.4×1.24)≈0.319，距离模数比无消光情形增加 1.24 mag。" },
      exampleEn: { question: "A star has E(B−V)=0.40 mag and R_V=3.1. Find A_V, A_B, its remaining V-band flux fraction, and the distance-modulus increase.", solution: "A_V=R_VE(B−V)=1.24 mag and A_B=A_V+E(B−V)=1.64 mag. The V-band fraction is 10^(−0.4×1.24)≈0.319, and the distance modulus increases by 1.24 mag relative to no extinction." },
      task: "选一颗距离已知的恒星，用公开多波段测光估计色余和 A_V，并注明所用 R_V 或消光曲线；把改正前后距离模数及不确定度并列，说明可能的协方差。",
      taskEn: "Choose a star with known distance, estimate color excess and A_V from public multiband photometry, and state the R_V or extinction curve used. Compare corrected and uncorrected distance moduli with uncertainties and possible covariance.",
      termIds: ["interstellar-medium", "nebula", "molecular-cloud", "emission-nebula", "apparent-magnitude", "atmospheric-extinction"], labIds: ["spectrum", "distance"],
      quiz: [
        { question: "色余 E(B−V)>0 最直接说明什么？", options: ["B−V 相对本征颜色增大，通常表示红化", "恒星本征温度必升高", "所有波段都没有消光", "距离必为零"], answer: 0, explanation: "E(B−V)=A_B−A_V 在常规消光下为正，反映短波损失更多。" },
        { question: "为什么不能对所有恒星固定使用 R_V=3.1？", options: ["R_V 是望远镜口径", "尘埃颗粒和视线环境会改变选择性比", "星等不能为负", "红移使 R_V 永远为零"], answer: 1, explanation: "R_V 描述消光曲线形状，不同介质和尘埃环境可偏离弥散介质平均。" }
      ],
      quizEn: [
        { question: "What does E(B−V)>0 most directly indicate?", options: ["B−V is redder than intrinsic, usually from reddening", "Intrinsic temperature must rise", "Every band is unattenuated", "Distance must be zero"], answer: 0, explanation: "Since E(B−V)=A_B−A_V, ordinary extinction makes this positive because shorter wavelengths lose more light." },
        { question: "Why should R_V=3.1 not be fixed for every star?", options: ["R_V is telescope aperture", "Grain properties and sight-line environments change selectivity", "Magnitude cannot be negative", "Redshift always makes R_V zero"], answer: 1, explanation: "R_V describes extinction-curve shape, and dust environments can depart from the diffuse average." }
      ],
      sources: ["Draine, Physics of the Interstellar and Intergalactic Medium", "Fitzpatrick, Correcting for the Effects of Interstellar Extinction", "Schlafly & Finkbeiner, Measuring Dust Extinction", "ESA Gaia DR3 documentation"]
    },
    {
      id: "L46", level: "university", order: 9,
      title: "射电与多波段天文学", titleEn: "Radio and Multiwavelength Astronomy",
      duration: "40 分钟", durationEn: "40 min",
      summary: "以射电连续谱、21 厘米谱线和干涉测量理解射电物理，再用统一流量、分辨率与选择效应连接多波段证据。",
      summaryEn: "Understand radio physics through continuum emission, the 21 cm line, and interferometry, then connect multiband evidence through consistent flux, resolution, and selection treatment.",
      objectives: ["换算频率、波长和流量密度", "解释亮温度与射电谱线", "用干涉仪可见度理解成像", "比较不同波段的物理机制与偏差"], objectivesEn: ["Convert frequency, wavelength, and flux density", "Explain brightness temperature and radio lines", "Interpret interferometric imaging through visibilities", "Compare physical mechanisms and biases across bands"],
      prerequisites: ["L24", "L27", "L31"],
      sections: {
        intuitive: ["可见光只展示宇宙的一层，射电可穿过部分尘埃并追踪冷氢、磁场和高能电子。不同波段的亮区不一定对应同一物质：X 射线热气体、红外尘埃和射电同步辐射可能彼此相关却各有来源。", "射电望远镜常把许多天线连起来。基线越长，角分辨率通常越高，但单面天线的接收面积仍影响灵敏度；因此‘阵列很大’并不自动意味着每个目标都能测得很暗。"],
        standard: ["真空中有 ν=c/λ，常用射电流量密度单位 1 Jy=10⁻²⁶ W m⁻² Hz⁻¹。在 Rayleigh–Jeans 极限，亮温度 Tb=c²Iν/(2kν²) 把强度换算为等效温度，但它不一定等于粒子的动力温度。", "中性氢 21 cm 谱线来自超精细能级差，可示踪原子气体；CO 转动谱线常作为难以直接观测的分子氢的间接示踪。基线为 B 的干涉阵列角尺度约 λ/B，可见度 V(u,v) 是亮度分布的傅里叶分量，图像需经采样、加权和反演。"],
        advanced: ["幂律电子谱产生同步辐射，理想谱指数 α 满足 Sν∝ν^(−α) 且 α=−(p−1)/2，其中 p 为电子能谱指数；自吸收、频谱老化和逆康普顿损失会改变这一简单关系。法拉第旋转 Δχ=RMλ²，RM 沿视线积分 neB∥dl，磁场方向和电子密度仍有简并。", "多波段联合分析应统一位置、流量定义、PSF、分辨率和完备性，不能把各图直接相加。SED 拟合可比较同步辐射、热轫致、尘埃和逆康普顿模型，但波段间相关、上界和选择效应需进入似然，图像颜色也不等于化学成分图。"]
      },
      sectionsEn: {
        intuitive: ["Visible light shows only one layer of the universe; radio can penetrate some dust and trace cold hydrogen, magnetic fields, and energetic electrons. Bright features need not be the same material: X-ray gas, infrared dust, and radio synchrotron can be related yet distinct.", "Radio telescopes often combine many antennas. Longer baselines generally improve angular resolution, while individual collecting area still controls sensitivity; a large array does not automatically detect every faint target."],
        standard: ["In vacuum, ν=c/λ, and 1 Jy=10⁻²⁶ W m⁻² Hz⁻¹. In the Rayleigh–Jeans limit, brightness temperature Tb=c²Iν/(2kν²) expresses intensity as an equivalent temperature, not necessarily the particles' kinetic temperature.", "The neutral-hydrogen 21 cm line comes from hyperfine splitting and traces atomic gas; CO rotational lines often act as indirect tracers of hard-to-observe molecular hydrogen. Interferometric angular scale is approximately λ/B for baseline B, and visibility V(u,v) is a Fourier component of the brightness distribution reconstructed through sampling and imaging."],
        advanced: ["Power-law electrons produce synchrotron radiation with Sν∝ν^(−α) and α=−(p−1)/2 in the ideal case. Self-absorption, spectral aging, and inverse-Compton losses modify that simple relation. Faraday rotation Δχ=RMλ² integrates neB∥dl along the sight line, leaving magnetic orientation and density degeneracies.", "Multiband analysis must align coordinates, flux conventions, PSFs, resolution, and completeness rather than simply add images. SED fitting compares synchrotron, thermal bremsstrahlung, dust, and inverse-Compton models, but cross-band covariance, upper limits, and selection effects belong in the likelihood; image color is not composition."]
      },
      example: { question: "两条基线分别为 300 m 和 1 km，观测 λ=21 cm，用 θ≈λ/B 估计角尺度并写为角秒。", solution: "300 m 给出 0.21/300=7.0×10⁻⁴ rad≈144″，1 km 给出 2.1×10⁻⁴ rad≈43.4″。这是未加窗函数的理想尺度，实际合成束还受天线分布、权重和成像影响。" },
      exampleEn: { question: "Find approximate angular scales for 300 m and 1 km baselines at λ=21 cm using θ≈λ/B, expressed in arcseconds.", solution: "The 300 m baseline gives 0.21/300=7.0×10⁻⁴ rad≈144″, and 1 km gives 2.1×10⁻⁴ rad≈43.4″. This is an untapered ideal scale; the actual synthesized beam also depends on antenna distribution, weighting, and imaging." },
      task: "选择同一片天区的射电、红外和 X 射线公开图像，记录流量单位、分辨率和主要发射候选；再用 Sν∝ν^(−α) 拟合两点数据，并指出模型外推的限制。",
      taskEn: "Choose public radio, infrared, and X-ray images of one field, recording flux units, resolution, and candidate emission mechanisms. Fit two radio points with Sν∝ν^(−α) and state the limits of extrapolation.",
      termIds: ["photon", "blackbody", "signal-to-noise", "interstellar-medium", "galaxy", "cmb", "measurement-uncertainty"], labIds: ["spectrum", "telescope"],
      quiz: [
        { question: "中性氢 21 cm 线主要直接示踪什么？", options: ["原子氢", "地球大气", "可见光光子全部能量", "黑洞固体表面"], answer: 0, explanation: "它来自中性氢超精细跃迁，是冷原子气体的重要射电示踪。" },
        { question: "观测波长不变时，干涉基线加倍，理想角尺度如何变化？", options: ["加倍", "减半", "变为四倍", "不变"], answer: 1, explanation: "角尺度约 λ/B，基线加倍使其约减半。" }
      ],
      quizEn: [
        { question: "What does the neutral-hydrogen 21 cm line most directly trace?", options: ["Atomic hydrogen", "Earth's atmosphere", "The entire energy of every visible photon", "A black hole's solid surface"], answer: 0, explanation: "It arises from neutral-hydrogen hyperfine splitting and is a major tracer of cold atomic gas." },
        { question: "At fixed observing wavelength, how does the ideal angular scale change when an interferometric baseline doubles?", options: ["Doubles", "Halves", "Quadruples", "Stays constant"], answer: 1, explanation: "The scale is approximately λ/B, so doubling baseline approximately halves it." }
      ],
      sources: ["NRAO, Essential Radio Astronomy", "Condon & Ransom, Essential Radio Astronomy", "ALMA and NOIRLab multiwavelength imaging resources"]
    },
    {
      id: "L47", level: "frontier", order: 9,
      title: "引力透镜：从偏折到质量成像", titleEn: "Gravitational Lensing: From Deflection to Mass Mapping",
      duration: "42 分钟", durationEn: "42 min",
      summary: "用透镜方程、临界面密度和时间延迟理解强透镜、弱透镜与微引力透镜，并明确质量成像的模型依赖。",
      summaryEn: "Use the lens equation, critical surface density, and time delays to understand strong, weak, and microlensing while stating mass-mapping model dependencies.",
      objectives: ["推导简化偏折角和透镜方程", "区分强、弱与微引力透镜", "解释像位置和时间延迟的用途", "识别质量片与轮廓简并"], objectivesEn: ["Derive simplified deflection and lens equations", "Distinguish strong, weak, and microlensing", "Explain image positions and time delays", "Recognize mass-sheet and profile degeneracies"],
      prerequisites: ["L33", "L36"],
      sections: {
        intuitive: ["前景质量让背景光路径弯曲，当三者对准足够精确时可出现多重像、弧或爱因斯坦环。它不是前景星系里多出一台望远镜，而是几何与时空共同改变到达方向。", "单次多重像位置常能约束透镜质量，却不保证轮廓唯一。像的相对亮度、形状、时间延迟和周围弱剪切提供额外信息，不同证据必须放在同一引力模型中比较。"],
        standard: ["弱场点质量在碰撞参数 b 外的偏折角为 α=4GM(<b)/(c²b)。薄透镜近似下 β=θ−(DLS/DS)α(DLθ)；会聚 κ=Σ/Σcrit，剪切 γ 描述各向异性拉伸，Σcrit=c²DS/(4πGDLDLS)。", "强透镜多重像位置约束质量分布，时间延迟 Δt=(1+zL)Δd/c 可结合模型约束 H₀；微引力透镜用光变放大和视差研究不可分辨或暗弱致密质量。源尺寸有限时，理想点源的无限放大不会在真实数据中无界出现。"],
        advanced: ["质量片简并可在保持部分可观测像的同时改变整体质量尺度，轮廓、外部剪切、源结构和亚结构也彼此耦合。弱透镜测量视线投影总质量，不要求系统处于动力学平衡，但需处理形状噪声、光度红移和内禀取向对齐。", "高精度时间延迟需统一参考系、质量分布、视线结构和宇宙学参数，不能只把测得延迟直接换成 H₀。星系尺度的弱场薄透镜模型不适用于所有致密引力事件；微透镜、标准透镜和波光学适用域应明确区分。"]
      },
      sectionsEn: {
        intuitive: ["Foreground mass bends background light paths, and precise alignment can produce multiple images, arcs, or Einstein rings. This is not an extra telescope inside the foreground galaxy but altered arrival direction through geometry and spacetime.", "Multiple-image positions constrain lens mass but rarely determine a unique profile. Relative magnifications, shapes, time delays, and surrounding weak shear add information that must be compared within one gravitational model."],
        standard: ["A weak-field point mass deflects light by α=4GM(<b)/(c²b) outside impact parameter b. In the thin-lens approximation, β=θ−(DLS/DS)α(DLθ), with convergence κ=Σ/Σcrit and anisotropic shear γ; Σcrit=c²DS/(4πGDLDLS).", "Strong-lens image positions constrain mass, while Δt=(1+zL)Δd/c time delays can constrain H₀ jointly with a model. Microlensing uses photometric magnification and parallax to probe unresolved or faint compact masses. Finite source size prevents the ideal point-source infinite magnification from appearing unbounded in real data."],
        advanced: ["The mass-sheet degeneracy can alter mass normalization while preserving some observables, and profile, external shear, source structure, and substructure remain coupled. Weak lensing measures projected total mass without dynamical equilibrium but requires shape noise, photometric-redshift, and intrinsic-alignment treatment.", "Precision time delays need consistent reference frames, mass profiles, line-of-sight structure, and cosmological parameters; delay is not a direct H₀ measurement. Galaxy-scale weak-field thin-lens models do not describe every compact-gravity event, and the applicable regimes of microlensing, standard lensing, and wave optics must be stated."]
      },
      example: { question: "对齐点透镜 M=10¹¹ M☉，取 DL=DLS=DS=1 Gpc，忽略结构因子，估算爱因斯坦环角半径。", solution: "θE≈√[(4GM/c²)(DLS/(DLDS))]。M≈2×10⁴¹ kg，距离 D≈3.086×10²⁵ m，故 θE≈√(5.93×10¹⁴/3.086×10²⁵)=4.38×10⁻⁶ rad≈0.90″。这是理想尺度估计。" },
      exampleEn: { question: "For an aligned point lens of 10¹¹ M☉ with DL=DLS=DS=1 Gpc, estimate the Einstein-ring radius while neglecting structure factors.", solution: "θE≈√[(4GM/c²)(DLS/(DLDS))]. With M≈2×10⁴¹ kg and D≈3.086×10²⁵ m, θE≈√(5.93×10¹⁴/3.086×10²⁵)=4.38×10⁻⁶ rad≈0.90″. This is an ideal scale estimate." },
      task: "用两个相差十倍质量的点透镜模型计算 θE，验证平方根标度；再找一条公开强透镜或微透镜光变，列出至少两种会改变物理解释的退化。",
      taskEn: "Calculate θE for point-lens models whose masses differ by ten, checking square-root scaling. Then examine a public strong-lens or microlensing dataset and list at least two degeneracies that alter interpretation.",
      termIds: ["general-relativity", "dark-matter", "galaxy", "newtons-law-gravitation", "hubble-constant", "measurement-uncertainty"], labIds: ["gravity", "distance"],
      quiz: [
        { question: "几何透镜分析通常测量什么质量？", options: ["沿视线投影的总引力质量", "只测量发光恒星的核质量", "行星内部密度", "黑洞的固体表面质量"], answer: 0, explanation: "透镜响应由总引力势决定，包含可见与不可见成分，并受投影和模型影响。" },
        { question: "在点透镜、距离固定时，θE 随质量如何变化？", options: ["正比于 M", "正比于 M²", "正比于 √M", "与 M 无关"], answer: 2, explanation: "θE² 含 4GM/c² 因子，因此固定几何下 θE∝√M。" }
      ],
      quizEn: [
        { question: "What mass does geometric lensing generally measure?", options: ["Total projected gravitating mass along the sight line", "Only luminous stellar nuclear mass", "Planetary interior density", "Solid-surface mass of a black hole"], answer: 0, explanation: "Lensing responds to total gravitational potential, including visible and unseen matter, subject to projection and model assumptions." },
        { question: "For a point lens at fixed distances, how does θE scale with mass?", options: ["As M", "As M²", "As √M", "Independently of M"], answer: 2, explanation: "θE² contains 4GM/c², so fixed geometry gives θE proportional to √M." }
      ],
      sources: ["Narayan & Bartelmann, Gravitational Lensing", "Treu, Strong Lensing by Galaxies", "Koopmans, Time Delays and H₀"]
    },
    {
      id: "L48", level: "frontier", order: 10,
      title: "星系动力学、暗物质与替代模型", titleEn: "Galaxy Dynamics, Dark Matter, and Alternative Models",
      duration: "44 分钟", durationEn: "44 min",
      summary: "超越球对称旋转曲线，结合 Jeans 分析、暗晕模型、恒星流和替代引力，在证据与不确定性之间评估暗物质。",
      summaryEn: "Go beyond spherical rotation curves using Jeans analysis, halo models, stellar streams, and alternative gravity to assess dark matter across evidence and uncertainty.",
      objectives: ["区分观测速度与模型引力势", "比较 NFW 尖点与常数密度核", "组合动力学、透镜和宇宙学证据", "评价修改引力模型与系统偏差"], objectivesEn: ["Distinguish observed velocities from modeled gravitational potential", "Compare NFW cusps with constant-density cores", "Combine dynamical, lensing, and cosmological evidence", "Evaluate modified-gravity models and systematics"],
      prerequisites: ["L36", "L47"],
      sections: {
        intuitive: ["平坦旋转曲线是暗物质的重要线索，却不是一张可以直接反演粒子性质的指纹。盘星系并非球体，恒星群各方向运动也不同，所以必须明确用了哪一种动力学模型。", "暗物质模型与修改引力都能解释部分星系现象，真正强的研究会比较多个尺度、多个对象和独立探针。一个尺度上的成功或失败，不能被无限外推到所有宇宙问题。"],
        standard: ["Jeans 方程联系恒星或暗物质示踪密度、速度弥散与引力势；球对称 vc²=GM(<r)/r 只是特例。非球形系统需处理不对称漂移、速度各向异性与旋转，否则会把压力支撑误当额外质量。", "NFW 轮廓 ρ=ρs/[(r/rs)(1+r/rs)²] 预测中心 cusp，伪等温等模型可给 core。重子反馈、质光比、初始质量函数、倾角与各向异性都会改变推断，不能仅凭一条旋转曲线选择唯一轮廓。"],
        advanced: ["ΛCDM 的成功来自 CMB、大尺度结构、透镜和动力学的一致图景，同时核心—尖点、卫星星系等仍是研究张力；部分可由重子物理或选择效应缓解，但并非所有问题都已解决。", "MOND 类修改引力在星系尺度有经验表现，却必须面对星系团、宇宙学及相对论推广的约束。候选粒子性质也未由这些天文质量测量唯一确定；模型比较需报告似然、先验、参数相关和独立验证。"]
      },
      sectionsEn: {
        intuitive: ["A flat rotation curve is important evidence, not a fingerprint that directly identifies particle physics. Disks are nonspherical and stellar populations move anisotropically, so the dynamical model must be explicit.", "Dark-matter and modified-gravity models explain some galaxy phenomena; stronger tests span scales, objects, and independent probes. Success or failure at one scale cannot be extrapolated without limit to every cosmological question."],
        standard: ["Jeans equations connect tracer density, velocity dispersion, and gravitational potential; spherical vc²=GM(<r)/r is only a special case. Nonspherical systems require asymmetric drift, anisotropy, and rotation, or pressure support may be mistaken for extra mass.", "The NFW profile ρ=ρs/[(r/rs)(1+r/rs)²] has a central cusp, whereas pseudo-isothermal models can produce a constant-density core. Baryonic feedback, mass-to-light ratios, initial mass functions, inclination, and anisotropy all alter inference, so one rotation curve cannot select a unique halo."],
        advanced: ["ΛCDM's strength lies in consistency across CMB, large-scale structure, lensing, and dynamics, while core–cusp and satellite questions remain active tensions. Baryonic physics and selection effects may alleviate some, but not every issue is settled.", "MOND-like models have empirical galaxy-scale successes yet face cluster, cosmological, and relativistic constraints. Astronomical mass measurements also do not uniquely identify candidate particles; comparisons need stated likelihoods, priors, parameter covariance, and independent validation."]
      },
      example: { question: "NFW 模型取 ρs=0.01 M☉/pc³、rs=20 kpc、r=10 kpc，求 M(<r)。", solution: "x=r/rs=0.5，M=4πρs rs³[ln(1+x)−x/(1+x)]。rs³=8×10¹² pc³，方括号为 ln1.5−1/3≈0.07213，故 M≈7.25×10¹⁰ M☉。结果依赖所选 NFW 参数。" },
      exampleEn: { question: "For an NFW model with ρs=0.01 M☉/pc³, rs=20 kpc, and r=10 kpc, find M(<r).", solution: "With x=r/rs=0.5, M=4πρs rs³[ln(1+x)−x/(1+x)]. Since rs³=8×10¹² pc³ and the bracket is ln1.5−1/3≈0.07213, M≈7.25×10¹⁰ M☉. This depends on the chosen NFW parameters." },
      task: "对一条公开旋转曲线分别拟合 NFW 与常数核轮廓，改变质光比并比较残差和参数相关；列出至少一个系统偏差和一个能区分的后续观测。",
      taskEn: "Fit a public rotation curve with NFW and constant-core profiles, vary mass-to-light ratio, and compare residuals and parameter correlations. Identify at least one systematic and a follow-up observation that could discriminate models.",
      termIds: ["galaxy", "dark-matter", "orbital-velocity", "newtons-law-gravitation", "keplers-laws", "signal-to-noise", "measurement-uncertainty"], labIds: ["gravity"],
      quiz: [
        { question: "Jeans 分析中的主要简并之一是什么？", options: ["速度各向异性与引力势", "望远镜口径与光子能量", "赤经与恒星质量", "星等零点与轨道周期"], answer: 0, explanation: "不同各向异性可产生相似速度弥散，使质量轮廓推断不唯一。" },
        { question: "一条平坦旋转曲线最不能直接确定什么？", options: ["半径内存在相当引力质量", "质量与光分布可能不同", "唯一暗晕中心轮廓", "需要继续检验替代解释"], answer: 2, explanation: "轮廓还受非球形动力学、重子分布、各向异性和模型选择影响。" }
      ],
      quizEn: [
        { question: "What is a major degeneracy in Jeans analysis?", options: ["Velocity anisotropy and gravitational potential", "Telescope aperture and photon energy", "Right ascension and stellar mass", "Magnitude zero point and orbital period"], answer: 0, explanation: "Different anisotropies produce similar dispersions, leaving mass-profile inference nonunique." },
        { question: "What can a flat rotation curve least directly determine?", options: ["That substantial gravitating mass exists within the radius", "That mass and light distributions may differ", "A unique central halo profile", "That alternatives require further tests"], answer: 2, explanation: "Profile inference also depends on nonspherical dynamics, baryons, anisotropy, and model choice." }
      ],
      sources: ["Navarro, Frenk & White, The Structure of Cold Dark Matter Halos", "Bullock & Boylan-Kolchin, Small-Scale Challenges to the ΛCDM Paradigm", "Famaey & McGaugh, Modified Newtonian Dynamics"]
    },
    {
      id: "L49", level: "frontier", order: 11,
      title: "宇宙学距离阶梯与哈勃张力", titleEn: "The Cosmic Distance Ladder and Hubble Tension",
      duration: "44 分钟", durationEn: "44 min",
      summary: "逐级追踪几何测距、变星、超新星、标准尺与标准汽笛的定标，理解共享系统误差和哈勃常数分歧。",
      summaryEn: "Trace calibration through geometric distances, variables, supernovae, standard rulers, and standard sirens, understanding shared systematics and the Hubble-constant tension.",
      objectives: ["说明标准烛光与标准尺的区别", "追踪距离阶梯的定标依赖", "传播共享校准误差与协方差", "解释 H₀ 不同测量路线的模型条件"], objectivesEn: ["Distinguish standard candles from standard rulers", "Trace distance-ladder calibration dependencies", "Propagate shared calibration errors and covariance", "State model conditions behind different H₀ routes"],
      prerequisites: ["L37", "L47"],
      sections: {
        intuitive: ["距离阶梯每一级都把可数或可测的近邻天体作为更远天体的桥梁。若第一级零点偏了，误差会沿整条链传播；增加最远端的样本数，并不会自动修正共同定标。", "标准烛光靠已知或可标准化的光度，标准尺靠已知物理长度。Ia 型超新星需要经验校正，重子声学振荡依赖早期宇宙声视界，二者共享的并不是同一种偏差。"],
        standard: ["常用链条包括视差、造父变星、红巨星支尖端、Ia 型超新星及标准尺。造父周光关系受金属丰度、消光和测光影响；Ia 超新星通过光变形状和颜色标准化，并非绝对一致的烛光。", "光度距离满足 F=L/(4πdL²)，在光子数守恒等条件下 距离互易关系给 dL=(1+z)²dA。回溯时间 t(z)=∫₀ᶻ dz′/[(1+z′)H(z′)]；从红移到距离必须指定 H₀、物质密度和曲率等参数。"],
        advanced: ["共享零点和周光关系误差在各级之间相关，不能把各级误差一律按独立量平方相加。应建立协方差矩阵或层级模型，并检查拥挤、混光、宿主环境、选择效应和本地本动速度。", "本地阶梯与 CMB 在 ΛCDM 下的推断存在哈勃张力，具体数值依赖数据版本、样本和模型，不能用单一数字掩盖方法差异。BAO、表面亮度起伏、强透镜时间延迟和引力波标准汽笛提供独立路线，但各自也有定标、选择或倾角等系统问题。"]
      },
      sectionsEn: {
        intuitive: ["Each distance-ladder rung uses measurable nearby objects to calibrate farther ones. A first-rung zero-point offset propagates through the chain, and adding distant samples does not automatically repair shared calibration.", "Standard candles rely on known or standardized luminosity, while standard rulers rely on known physical length. Type Ia supernovae need empirical corrections, and baryon acoustic oscillations depend on the early sound horizon; they do not share one simple bias."],
        standard: ["A common chain uses parallax, Cepheids, the tip of the red-giant branch, Type Ia supernovae, and standard rulers. Cepheid period–luminosity relations depend on metallicity, extinction, and photometry; Type Ia supernovae are standardized with light-curve shape and color, not identical candles.", "Luminosity distance satisfies F=L/(4πdL²), and photon conservation gives Etherington's dL=(1+z)²dA. Lookback time is t(z)=∫₀ᶻ dz′/[(1+z′)H(z′)]; converting redshift to distance requires H₀, matter density, curvature, and other parameters."],
        advanced: ["Shared zero points and period–luminosity slopes correlate across rungs, so errors cannot always be combined by squaring them as independent terms. Covariance or hierarchical models must address crowding, blending, host environment, selection, and peculiar velocity.", "Local-ladder and CMB inferences of H₀ show a tension under ΛCDM, with values depending on data release, sample, and model. BAO, surface-brightness fluctuations, strong-lens delays, and gravitational-wave standard sirens offer independent routes but retain calibration, selection, or inclination systematics."]
      },
      example: { question: "三级独立相对定标误差为 1%、2%、3%，若互不相关，合成误差是多少？若完全正相关呢？", solution: "独立时 u=√(0.01²+0.02²+0.03²)=0.0374，即 3.74%。完全正相关时线性相加为 6%。二者差异说明必须记录误差如何共享与传播。" },
      exampleEn: { question: "Three independent relative calibration errors are 1%, 2%, and 3%. What is the combined error if uncorrelated, and if perfectly positively correlated?", solution: "Uncorrelated, u=√(0.01²+0.02²+0.03²)=0.0374, or 3.74%. Perfect positive correlation gives a linear sum of 6%. The difference shows why shared-error propagation must be tracked." },
      task: "选取一条公开距离阶梯，画出校准关系并为共享项建立三乘三协方差矩阵；用 Monte Carlo 传播到 H₀，分别报告独立假设与相关假设的结果。",
      taskEn: "Choose a public distance ladder, plot its calibration, and construct a 3×3 covariance matrix for shared terms. Propagate to H₀ with Monte Carlo under both independent and correlated assumptions.",
      termIds: ["parallax", "parsec", "absolute-magnitude", "redshift", "hubble-constant", "lookback-time", "measurement-uncertainty"], labIds: ["distance"],
      quiz: [
        { question: "标准烛光与标准尺的核心区别是什么？", options: ["前者用光度，后者用已知物理长度", "前者只适用太阳系", "后者没有模型假设", "前者不需要距离定标"], answer: 0, explanation: "标准烛光由流量与光度联系距离，标准尺由角尺度与已知长度联系距离。" },
        { question: "两个距离阶梯共享同一零点偏差时，最合理的处理是什么？", options: ["把两项当完全独立", "把偏差完全删除", "在协方差中保留共同来源", "只增加远端样本数"], answer: 2, explanation: "共同系统误差不会因增加独立样本而平均消失，应显式建模相关性。" }
      ],
      quizEn: [
        { question: "What fundamentally distinguishes standard candles from standard rulers?", options: ["Candles use luminosity, rulers use known physical length", "Candles apply only in the Solar System", "Rulers make no model assumptions", "Candles need no distance calibration"], answer: 0, explanation: "Candles connect distance to flux and luminosity; rulers connect it to angular scale and known length." },
        { question: "How should a shared zero-point bias in two ladder rungs be treated?", options: ["As fully independent", "Deleted entirely", "Retained as a common source in covariance", "Solved only by adding distant samples"], answer: 2, explanation: "A common systematic does not average away with independent samples and must be modeled explicitly." }
      ],
      sources: ["Riess et al., A Comprehensive Measurement of the Local Value of the Hubble Constant", "Planck Collaboration 2018 cosmological parameters", "Carnegie–Chicago Hubble Program distance-ladder papers", "LIGO Scientific Collaboration, GW170817 as a Standard Siren"]
    },
    {
      id: "L50", level: "frontier", order: 12,
      title: "系外行星大气与宜居性", titleEn: "Exoplanet Atmospheres and Habitability",
      duration: "44 分钟", durationEn: "44 min",
      summary: "从透射谱、发射谱和相位曲线约束系外行星环境，结合能量平衡评估宜居潜力并严格区分生命证据。",
      summaryEn: "Constrain exoplanet environments with transmission, emission, and phase-curve spectra, assess habitability through energy balance, and distinguish life evidence rigorously.",
      objectives: ["解释透射谱与临边昏暗近似", "比较凌星、次食和相位曲线", "估算入射通量与平衡温度", "评估云、检索简并和生物标志假阳性"], objectivesEn: ["Explain transmission spectra and the limb-darkening approximation", "Compare transit, secondary-eclipse, and phase-curve observations", "Estimate insolation and equilibrium temperature", "Assess clouds, retrieval degeneracies, and biosignature false positives"],
      prerequisites: ["L35", "L40", "L43"],
      sections: {
        intuitive: ["行星凌星时，部分星光穿过大气边缘，不同波长被吸收的程度不同，于是透射谱像随波长变化的‘有效半径’。云和雾可遮住深层气体，使同一观测由不同大气组合解释。", "位于宜居带只表示在某些大气与反照率假设下可能允许液态水，不是发现生命。氧气或甲烷也需与非生物来源、恒星辐射和行星地质背景一起检验。"],
        standard: ["透射光谱环的标高 H=kT/(μm_Hg)，其中 μ 为平均分子量，实际透射还受折射、云顶和参考压强影响。简单面积近似 δ≈2RpHR*/R*²；精确模型需临边昏暗、恒星污染和温度结构。", "次食测量恒星加行星与单独恒星的流量差以约束日侧热辐射，相位曲线还显示能量经向输运。简化完全再分配平衡模型 Teq≈255K(S/S⊕)¹/⁴[(1−A)/0.7]¹/⁴ 是尺度估计，真实表面温度取决于温室、环流和内部热源。"],
        advanced: ["大气检索可同时拟合气体、云、温度和参考半径，参数间高度相关；贝叶斯后验依赖模型空间与先验。恒星活动、仪器漂移、光子噪声和有限波段都可能导致谱特征误认。", "宜居性研究应区分‘环境允许’、‘检测到潜在生物标志’与‘生命已证认’。多种气体失衡、时间变化和独立观测可增强证据，但假阳性、污染和有限采样必须保留；目前没有已获确认的系外行星生命。"]
      },
      sectionsEn: {
        intuitive: ["During transit, some starlight crosses the planet's atmospheric limb, and wavelength-dependent absorption produces a changing effective radius. Clouds and hazes can hide deeper gas, allowing different atmospheres to mimic one spectrum.", "A habitable-zone orbit only permits possible liquid water under stated atmosphere and albedo assumptions; it is not life detection. Oxygen or methane must be tested against abiotic sources, stellar radiation, and geological context."],
        standard: ["The atmospheric annulus has scale height H=kT/(μm_Hg), where μ is the mean molecular weight, while transmission also depends on refraction, cloud tops, and reference pressure. The simple area approximation is δ≈2RpHR*/R*²; precise models require limb darkening, stellar contamination, and thermal structure.", "Secondary eclipses compare star-plus-planet with star alone to constrain dayside emission, while phase curves probe longitudinal energy transport. A fully redistributed estimate Teq≈255K(S/S⊕)¹/⁴[(1−A)/0.7]¹/⁴ gives scale only; actual surface temperature depends on greenhouse warming, circulation, and internal heat."],
        advanced: ["Atmospheric retrieval jointly fits gases, clouds, temperature, and reference radius with strong correlations; posteriors depend on model space and priors. Stellar activity, instrumental drift, photon noise, and limited wavelength coverage can create false features.", "Habitability studies must distinguish an allowed environment, a candidate biosignature, and confirmed life. Multiple disequilibria, temporal behavior, and independent observations strengthen evidence, but false positives, contamination, and limited sampling remain; no exoplanet life is currently confirmed."]
      },
      example: { question: "一颗行星接收的恒星通量为地球的 0.25 倍，采用与地球相同的反照率和再分配模型，平衡温度如何变化？", solution: "Teq∝S¹/⁴，因此 Teq≈255×0.25¹/⁴=255/√2≈180 K。这是简化平衡温度，不等于表面温度，也不排除温室或内部热源。" },
      exampleEn: { question: "A planet receives 0.25 times Earth's stellar flux. Under the same albedo and redistribution model, how does equilibrium temperature change?", solution: "Since Teq∝S¹/⁴, Teq≈255×0.25¹/⁴=255/√2≈180 K. This is a simplified equilibrium temperature, not surface temperature, and does not exclude greenhouse or internal heat." },
      task: "从 NASA Exoplanet Archive 选一颗有恒星参数的行星，计算 S/S⊕ 和 Teq；再为其透射谱写出一组云高与气体丰度的替代解释及一项区分观测。",
      taskEn: "Select an archive planet with stellar parameters and calculate S/S⊕ and Teq. Then give alternative cloud-height and gas-abundance explanations for its transmission spectrum plus one discriminating observation.",
      termIds: ["exoplanet", "terrestrial-planet", "luminosity", "blackbody", "spectral-type", "quantum-energy-level", "measurement-uncertainty"], labIds: ["spectrum", "distance"],
      quiz: [
        { question: "为什么云会增加透射谱检索简并？", options: ["云可遮挡深层气体，使不同成分产生相似特征", "云使所有波长完全透明", "云直接测出生命", "云与大气温度无关"], answer: 0, explanation: "云顶高度和灰不透明度会截断深层谱特征，需与其他参数共同拟合。" },
        { question: "行星位于经典宜居带最直接支持什么结论？", options: ["已经发现生命", "在指定模型下可能允许表面液态水", "必有富氧大气", "表面温度已精确测得"], answer: 1, explanation: "宜居带是能量与气候模型的潜在区域，不是生命或具体大气的观测结论。" }
      ],
      quizEn: [
        { question: "Why do clouds increase transmission-spectrum degeneracy?", options: ["They hide deeper gas, letting different compositions mimic features", "They make every wavelength transparent", "They directly detect life", "They are unrelated to atmospheric temperature"], answer: 0, explanation: "Cloud-top height and gray opacity truncate deeper features and must be fitted jointly with other parameters." },
        { question: "What does a classical habitable-zone orbit most directly support?", options: ["Life has been discovered", "Possible surface liquid water under a specified model", "An oxygen-rich atmosphere is certain", "Surface temperature is precisely measured"], answer: 1, explanation: "The zone models potential energy and climate conditions, not life or a measured atmosphere." }
      ],
      sources: ["NASA Exoplanet Archive", "Deming & Seager, Illustrative Retrieval Results", "Kaltenegger, How to Characterize Habitable Worlds", "National Academies, Exoplanet Science Strategy"]
    },
    {
      id: "L51", level: "frontier", order: 13,
      title: "天文统计与机器学习：从相关到发现", titleEn: "Astrostatistics and Machine Learning: From Correlation to Discovery",
      duration: "46 分钟", durationEn: "46 min",
      summary: "用采样、验证、类不平衡和概率校准构建可信机器学习流程，明确数据泄漏、域偏移及预测与物理证认的边界。",
      summaryEn: "Build trustworthy machine-learning workflows through sampling, validation, class imbalance, and probability calibration, addressing leakage, domain shift, and the boundary between prediction and physical confirmation.",
      objectives: ["避免训练与验证数据泄漏", "选择适合类不平衡的评价指标", "校准预测概率并估计域偏移", "把机器学习候选与独立物理验证连接"], objectivesEn: ["Avoid training-validation leakage", "Choose metrics for class imbalance", "Calibrate probabilities and assess domain shift", "Connect machine-learning candidates to independent physical validation"],
      prerequisites: ["L31", "L41"],
      sections: {
        intuitive: ["模型能从百万张图里挑出少量候选，却不会自动知道候选为何有趣。若测试数据与训练数据来自同一对象的重复观测，模型可能只是记住了答案，而不是学会可迁移的物理特征。", "罕见事件数据集里，全部预测‘不是事件’也能得到很高准确率。科学上更关心找回了多少真事件、误报多少，以及模型给出的概率在独立样本上是否可靠。"],
        standard: ["监督学习需按科学对象、观测夜或巡天区域划分训练、验证和测试集，防止同源泄漏；参数调参应使用嵌套或独立验证。回归看残差与校准，分类可用精确率、召回率、PR 曲线和混淆矩阵，不能只报准确率。", "非平衡样本需明确正负定义、采样权重、数据增强和决策阈值。概率校准检查预测概率与真实发生率是否一致；置信区间、集成模型和域外检测可表达部分不确定性，但不能自动覆盖训练集未代表的新物理。"],
        advanced: ["标签偏差、巡天选择、仪器变化和发布策略会造成域偏移；模型在漂亮测试集上的表现不一定迁移到新望远镜。显著性图可解释模型关注区域，却不是因果机制，生成模型的外推也须独立核查。", "可信流程应保存数据版本、切分、特征、超参数、随机种子和完整调参历史，并用注入—恢复或独立样本评估选择函数。机器学习输出是候选或概率，不是物理证认；多重检验、系统误差和替代解释仍须处理。"]
      },
      sectionsEn: {
        intuitive: ["A model can select a few candidates from millions of images without knowing why they are interesting. If test and training data repeat the same objects, it may memorize answers rather than learn transferable physical features.", "In rare-event data, predicting no event everywhere can still yield high accuracy. Science needs true detections, false alarms, and probabilities that remain reliable on independent samples."],
        standard: ["Supervised learning should split by object, observing night, or survey region to prevent related-data leakage, with nested or independent validation for tuning. Regression needs residual and calibration checks; classification can use precision, recall, PR curves, and confusion matrices rather than accuracy alone.", "Imbalanced samples require explicit labels, weights, augmentation, and decision thresholds. Probability calibration tests whether predicted probabilities match observed frequencies; ensembles and out-of-distribution detectors express some uncertainty but cannot guarantee coverage of unrepresented physics."],
        advanced: ["Label bias, survey selection, instrument changes, and publication strategy create domain shift, so strong test-set performance may not transfer to a new telescope. Saliency maps indicate attention regions, not causal mechanisms, and generative extrapolation needs independent checks.", "Trustworthy pipelines preserve data versions, splits, features, hyperparameters, seeds, and tuning history, then estimate selection functions with injection–recovery or independent samples. Machine-learning output is a candidate or probability, not physical confirmation; multiplicity, systematics, and alternatives still matter."]
      },
      example: { question: "百万个源中真事件占 0.1%。分类器召回率为 90%，并产生 99 个假阳性。求真阳性、实际精确率和准确率（其余全对）。", solution: "真事件 1000，TP=900；FP=99；因此精确率 900/(900+99)≈90.1%。其余 998901 个全预测正确时，准确率为 (900+998901)/1000000≈99.9801%，却仍产生 99 个误报，说明准确率会掩盖类不平衡。" },
      exampleEn: { question: "In one million sources, 0.1% are true events. A classifier has 90% recall and produces 99 false positives. Find true positives, actual precision, and accuracy if all other objects are correct.", solution: "There are 1000 events, so TP=900 and FP=99. Precision is 900/999≈90.1%. With all other 998901 objects correct, accuracy is (900+998901)/1000000≈99.9801% while still producing 99 false alarms, showing how accuracy hides imbalance." },
      task: "用公开或模拟时域数据构造候选集，按观测夜切分训练与测试；通过注入改变类别比例，报告 PR 曲线、召回率、误报数和概率校准，而不只给准确率。",
      taskEn: "Build a candidate set from public or simulated time-domain data and split by observing night. Inject signals to vary class balance, then report PR curves, recall, false alarms, and probability calibration instead of accuracy alone.",
      termIds: ["signal-to-noise", "measurement-uncertainty", "logarithm", "derivative", "star-catalogue", "exoplanet"], labIds: ["magnitude"],
      quiz: [
        { question: "为什么按观测夜或对象切分通常比随机按行切分更可靠？", options: ["避免同源信息泄漏并更接近新数据测试", "保证模型无需训练", "让所有标签完全正确", "消除仪器系统误差"], answer: 0, explanation: "同对象或同夜晚样本高度相关，随机行切分会高估迁移能力。" },
        { question: "罕见事件分类中，为什么准确率可能误导？", options: ["准确率总是为零", "多数类预测可获高分而遗漏罕见真事件", "罕见事件没有标签", "机器学习不能计算比例"], answer: 1, explanation: "类不平衡使平凡多数类策略获得高准确率，应同时报告召回、精确率和 PR 曲线。" }
      ],
      quizEn: [
        { question: "Why is splitting by observing night or object often safer than splitting rows randomly?", options: ["It avoids related-data leakage and better tests transfer", "It eliminates training", "It guarantees perfect labels", "It removes instrumental systematics"], answer: 0, explanation: "Samples from the same object or night are correlated, so random row splitting can overestimate generalization." },
        { question: "Why can accuracy mislead in rare-event classification?", options: ["Accuracy is always zero", "A majority-class rule can score highly while missing true events", "Rare events have no labels", "Machine learning cannot compute proportions"], answer: 1, explanation: "Imbalance rewards trivial majority predictions, so recall, precision, and PR curves must accompany accuracy." }
      ],
      sources: ["Ivezic et al., Statistics, Data Mining, and Machine Learning in Astronomy", "VanderPlas, A Practical Guide to Machine Learning in Astronomy", "Baron, Machine Learning in Astronomy", "scikit-learn model evaluation and calibration documentation"]
    },
    {
      id: "L52", level: "frontier", order: 14,
      title: "科学写作、可复现研究与开放数据", titleEn: "Scientific Writing, Reproducible Research, and Open Data",
      duration: "40 分钟", durationEn: "40 min",
      summary: "把测量、模型与结论组织为可检验的论证，并用 FAIR 数据、代码版本、元数据和许可证支持复现与独立验证。",
      summaryEn: "Organize measurements, models, and conclusions into testable arguments, using FAIR data, code versions, metadata, and licenses to support reproduction and independent validation.",
      objectives: ["按问题—方法—结果—局限组织论文", "区分测量、推断与模型假设", "按 FAIR 原则整理数据与元数据", "设计可复现计算并遵守数据许可证"], objectivesEn: ["Structure papers as question–method–result–limitation arguments", "Separate measurements, inference, and model assumptions", "Prepare FAIR data and metadata", "Design reproducible computation and respect licenses"],
      prerequisites: ["L41", "L51"],
      sections: {
        intuitive: ["科学写作不是把结论写得越肯定越好，而是让读者能沿着证据链检查每一步：测到了什么、如何处理、在哪些假设下得到结果、还有什么解释没被排除。", "开放数据不是把最终图片传上网。没有单位、坐标历元、选择条件和处理版本，别人可能无法判断文件含义，更无法复现分析。"],
        standard: ["论文可按研究问题、数据与方法、结果、讨论与局限组织；摘要只写最重要的可检验结果，图表需注明样本、误差定义和模型条件。引用应连接具体论断来源，负面结果与探测上限也有科学价值。", "FAIR 强调可发现、可访问、可互操作和可重用。数据包需含数据字典、单位、时间尺度、坐标系与历元、定标、选择函数、质量标记和来源；代码需版本、依赖、配置、随机种子与输入校验，并明确许可证和访问限制。"],
        advanced: ["可复现计算可用脚本、notebook 或容器固定分析路径，但复现同一输出不等于独立复验实验。保存校验和、软件环境和中间产物有助于追踪错误，独立复制仍可能给出不同科学结果。", "图形不能隐藏不对称误差、截断坐标或把相关参数画成独立；统计结论需交代多重检验和模型选择。发布时区分原始、校准、派生数据，使用持久标识和适当许可证，不公开受限、隐私或来源不允许的数据。"]
      },
      sectionsEn: {
        intuitive: ["Scientific writing is not about sounding maximally certain; it lets readers inspect the evidence chain: what was measured, how processed, under which assumptions interpreted, and which alternatives remain.", "Open data are not merely final images online. Without units, coordinate epochs, selection conditions, and processing versions, others may not understand the files or reproduce the analysis."],
        standard: ["A paper can follow question, data and methods, results, and discussion with limitations. Abstracts should state the most important testable results, while figures need samples, error definitions, and model assumptions; citations link claims to sources, and nondetections matter.", "FAIR means findable, accessible, interoperable, and reusable. Packages need data dictionaries, units, time scales, coordinate frames and epochs, calibration, selection functions, quality flags, and provenance; code needs versions, dependencies, configurations, seeds, and validation, plus explicit licenses and restrictions."],
        advanced: ["Scripts, notebooks, or containers fix computational pathways, but reproducing an output is not the same as independently repeating an experiment. Checksums, environments, and intermediate products aid error tracing, while independent replication may still yield different scientific results.", "Figures must not hide asymmetric errors, truncate axes deceptively, or present correlated parameters as independent; statistical claims require multiplicity and model-selection disclosure. Releases should distinguish raw, calibrated, and derived data, use persistent identifiers and suitable licenses, and exclude restricted or unauthorized material."]
      },
      example: { question: "把‘我们发现了一颗行星，因为光变曲线有周期凹陷’改写成更可靠的科学陈述。", solution: "可写为：‘在 n 个观测夜中检测到周期 P、深度 D、信噪比 S 的重复凹陷；在统一恒星半径与轨道假设下估计 Rp，并列出已排查的背景双星、恒星活动和仪器项。候选仍需独立数据验证，分析版本与数据链接见…’。这保留了证据和边界。" },
      exampleEn: { question: "Rewrite ‘We discovered a planet because the light curve shows periodic dips’ as a more reliable scientific statement.", solution: "A better form is: ‘Repeated dips with period P, depth D, and SNR S were detected across n nights. Under stated stellar-radius and orbital assumptions we estimate Rp and describe tests of blended binaries, stellar activity, and instrumental effects. Independent validation remains required; the analysis version and data are available at…’ This preserves evidence and limits." },
      task: "选择一次公开天文分析，制作最小复现包：原始数据引用、数据字典、校准与选择说明、可运行脚本、依赖版本、随机种子和许可证；再写一段包含不确定度与替代解释的摘要。",
      taskEn: "Choose a public astronomical analysis and prepare a minimal reproduction package: raw-data reference, dictionary, calibration and selection notes, runnable script, dependency versions, seed, and license. Then write an abstract with uncertainties and alternative explanations.",
      termIds: ["star-catalogue", "celestial-coordinates", "measurement-uncertainty", "signal-to-noise", "proper-motion", "apparent-magnitude"], labIds: ["distance"],
      quiz: [
        { question: "开放天文数据最完整的元数据应包含什么？", options: ["只有最终图片", "单位、历元、定标、选择条件、质量标记与来源", "作者姓名就足够", "无需任何文件说明"], answer: 1, explanation: "这些信息决定数据含义、可访问性和可信复用，缺少时文件可能无法解释。" },
        { question: "同一代码在同一数据上得到同一结果，最准确说明什么？", options: ["独立实验已复验", "计算路径可复现，但物理结论仍需独立检验", "模型必为真", "所有系统误差已消失"], answer: 1, explanation: "计算复现与独立科学复验不同，数据选择、仪器偏差和模型假设仍可能存在。" }
      ],
      quizEn: [
        { question: "What is the most complete metadata for open astronomical data?", options: ["Only the final image", "Units, epoch, calibration, selection, quality flags, and provenance", "Author name alone", "No file documentation"], answer: 1, explanation: "These determine meaning, accessibility, and trustworthy reuse; without them the files may remain uninterpretable." },
        { question: "Obtaining the same result from the same code and data most precisely establishes what?", options: ["Independent experimental replication", "A reproducible computational path, while physical claims still need testing", "A certainly true model", "Elimination of all systematics"], answer: 1, explanation: "Computational reproduction differs from independent scientific replication; selection, instrument bias, and assumptions may remain." }
      ],
      sources: ["Wilkinson et al., The FAIR Guiding Principles for Scientific Data Management and Stewardship", "AAS Journals Data Policy", "STScI MAST data documentation", "Wilson et al., Good Enough Practices in Scientific Computing"]
    }
  ]);
})();
