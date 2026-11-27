/* 认星图集补充：25 个星座的示意连线与主星位置，仅用于辨认形态。
   坐标为 0–100 × 0–57 的相对示意，不是精确天球投影。 */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};
  const diagrams = [
    /* 北半球常见 */
    {
      id: 'auriga',
      stars: [
        { id: 'capella', name: '五车二', nameEn: 'Capella', x: 44, y: 5, starId: 'capella' },
        { id: 'menkalinan', name: '五车三', nameEn: 'Menkalinan', x: 25, y: 14, starId: 'menkalinan' },
        { id: 'elnath', name: '五车五', nameEn: 'Elnath', x: 17, y: 33, starId: 'elnath' },
        { id: 'hassaleh', name: '五车一', nameEn: 'Iota Aurigae', x: 31, y: 48 },
        { id: 'mahasim', name: '五车四', nameEn: 'Theta Aurigae', x: 59, y: 39 }
      ],
      lines: [['capella', 'menkalinan'], ['menkalinan', 'elnath'], ['elnath', 'hassaleh'], ['hassaleh', 'mahasim'], ['mahasim', 'capella']]
    },
    {
      id: 'perseus',
      stars: [
        { id: 'eta-per', name: '英仙座η', nameEn: 'Eta Persei', x: 28, y: 6 },
        { id: 'gamma-per', name: '英仙座γ', nameEn: 'Gamma Persei', x: 36, y: 16 },
        { id: 'mirfak', name: '天船三', nameEn: 'Mirfak', x: 48, y: 24, starId: 'mirfak' },
        { id: 'delta-per', name: '英仙座δ', nameEn: 'Delta Persei', x: 59, y: 34 },
        { id: 'epsilon-per', name: '英仙座ε', nameEn: 'Epsilon Persei', x: 70, y: 45 },
        { id: 'zeta-per', name: '英仙座ζ', nameEn: 'Zeta Persei', x: 80, y: 51 },
        { id: 'rho-per', name: '英仙座ρ', nameEn: 'Rho Persei', x: 55, y: 42 },
        { id: 'algol', name: '大陵五', nameEn: 'Algol', x: 68, y: 54 }
      ],
      lines: [['eta-per', 'gamma-per'], ['gamma-per', 'mirfak'], ['mirfak', 'delta-per'], ['delta-per', 'epsilon-per'], ['epsilon-per', 'zeta-per'], ['mirfak', 'rho-per'], ['rho-per', 'algol']]
    },
    {
      id: 'gemini',
      stars: [
        { id: 'castor', name: '北河二', nameEn: 'Castor', x: 63, y: 5, starId: 'castor' },
        { id: 'pollux', name: '北河三', nameEn: 'Pollux', x: 73, y: 15, starId: 'pollux' },
        { id: 'mebsuta', name: '双子座ε', nameEn: 'Epsilon Geminorum', x: 56, y: 19 },
        { id: 'wasat', name: '双子座δ', nameEn: 'Delta Geminorum', x: 65, y: 27 },
        { id: 'tejat', name: '双子座μ', nameEn: 'Mu Geminorum', x: 36, y: 30 },
        { id: 'propus', name: '双子座η', nameEn: 'Eta Geminorum', x: 20, y: 38 },
        { id: 'mekbuda', name: '双子座ζ', nameEn: 'Zeta Geminorum', x: 55, y: 35 },
        { id: 'alhena', name: '井宿三', nameEn: 'Alhena', x: 33, y: 47, starId: 'alhena' }
      ],
      lines: [['castor', 'pollux'], ['castor', 'mebsuta'], ['mebsuta', 'tejat'], ['tejat', 'propus'], ['pollux', 'wasat'], ['wasat', 'mekbuda'], ['mekbuda', 'alhena']]
    },
    {
      id: 'canis-minor',
      stars: [
        { id: 'gomeisa', name: '南河二', nameEn: 'Gomeisa', x: 40, y: 15 },
        { id: 'procyon', name: '南河三', nameEn: 'Procyon', x: 48, y: 40, starId: 'procyon' }
      ],
      lines: [['gomeisa', 'procyon']]
    },
    {
      id: 'bootes',
      stars: [
        { id: 'eta-boo', name: '牧夫座η', nameEn: 'Eta Boötis', x: 34, y: 34 },
        { id: 'beta-boo', name: '牧夫座β', nameEn: 'Beta Boötis', x: 43, y: 7 },
        { id: 'gamma-boo', name: '牧夫座γ', nameEn: 'Gamma Boötis', x: 62, y: 13 },
        { id: 'delta-boo', name: '牧夫座δ', nameEn: 'Delta Boötis', x: 67, y: 25 },
        { id: 'epsilon-boo', name: '牧夫座ε', nameEn: 'Epsilon Boötis', x: 72, y: 37 },
        { id: 'arcturus', name: '大角星', nameEn: 'Arcturus', x: 54, y: 52, starId: 'arcturus' }
      ],
      lines: [['eta-boo', 'beta-boo'], ['beta-boo', 'gamma-boo'], ['gamma-boo', 'delta-boo'], ['delta-boo', 'epsilon-boo'], ['epsilon-boo', 'arcturus'], ['arcturus', 'eta-boo']]
    },
    {
      id: 'virgo',
      stars: [
        { id: 'zavijava', name: '右执法', nameEn: 'Beta Virginis', x: 20, y: 12 },
        { id: 'porrima', name: '东上相', nameEn: 'Gamma Virginis', x: 34, y: 24 },
        { id: 'minelauva', name: '东次将', nameEn: 'Delta Virginis', x: 45, y: 15 },
        { id: 'vindemiatrix', name: '东次相', nameEn: 'Epsilon Virginis', x: 54, y: 5 },
        { id: 'zaniah', name: '室女座η', nameEn: 'Eta Virginis', x: 43, y: 36 },
        { id: 'spica', name: '角宿一', nameEn: 'Spica', x: 53, y: 52, starId: 'spica' },
        { id: 'heze', name: '室女座ζ', nameEn: 'Zeta Virginis', x: 67, y: 39 },
        { id: 'syrma', name: '室女座ι', nameEn: 'Iota Virginis', x: 82, y: 42 }
      ],
      lines: [['zavijava', 'porrima'], ['porrima', 'minelauva'], ['minelauva', 'vindemiatrix'], ['porrima', 'zaniah'], ['zaniah', 'spica'], ['spica', 'heze'], ['heze', 'syrma']]
    },
    {
      id: 'draco',
      stars: [
        { id: 'eltanin', name: '天棓四', nameEn: 'Eltanin', x: 24, y: 9 },
        { id: 'rastaban', name: '天棓三', nameEn: 'Beta Draconis', x: 17, y: 16 },
        { id: 'xi-dra', name: '天龙座ξ', nameEn: 'Xi Draconis', x: 31, y: 6 },
        { id: 'nu-dra', name: '天龙座ν', nameEn: 'Nu Draconis', x: 30, y: 20 },
        { id: 'delta-dra', name: '天龙座δ', nameEn: 'Delta Draconis', x: 43, y: 17 },
        { id: 'zeta-dra', name: '天龙座ζ', nameEn: 'Zeta Draconis', x: 54, y: 10 },
        { id: 'eta-dra', name: '天龙座η', nameEn: 'Eta Draconis', x: 65, y: 7 },
        { id: 'theta-dra', name: '天龙座θ', nameEn: 'Theta Draconis', x: 75, y: 17 },
        { id: 'phi-dra', name: '天龙座φ', nameEn: 'Phi Draconis', x: 83, y: 11 },
        { id: 'chi-dra', name: '天龙座χ', nameEn: 'Chi Draconis', x: 93, y: 20 }
      ],
      lines: [['eltanin', 'rastaban'], ['rastaban', 'nu-dra'], ['nu-dra', 'xi-dra'], ['xi-dra', 'eltanin'], ['nu-dra', 'delta-dra'], ['delta-dra', 'zeta-dra'], ['zeta-dra', 'eta-dra'], ['eta-dra', 'theta-dra'], ['theta-dra', 'phi-dra'], ['phi-dra', 'chi-dra']]
    },
    {
      id: 'pegasus',
      stars: [
        { id: 'alpheratz', name: '壁宿二', nameEn: 'Alpheratz', x: 30, y: 14, starId: 'alpheratz' },
        { id: 'scheat', name: '室宿二', nameEn: 'Scheat', x: 30, y: 39 },
        { id: 'markab', name: '室宿一', nameEn: 'Markab', x: 66, y: 44, starId: 'markab' },
        { id: 'algenib', name: '壁宿一', nameEn: 'Algenib', x: 73, y: 16 },
        { id: 'enif', name: '危宿三', nameEn: 'Enif', x: 93, y: 54 },
        { id: 'homam', name: '飞马座ζ', nameEn: 'Zeta Pegasi', x: 81, y: 50 },
        { id: 'matar', name: '飞马座θ', nameEn: 'Theta Pegasi', x: 19, y: 52 }
      ],
      lines: [['alpheratz', 'scheat'], ['scheat', 'markab'], ['markab', 'algenib'], ['algenib', 'alpheratz'], ['markab', 'homam'], ['homam', 'enif'], ['scheat', 'matar']]
    },
    {
      id: 'andromeda',
      stars: [
        { id: 'alpheratz', name: '壁宿二', nameEn: 'Alpheratz', x: 28, y: 44, starId: 'alpheratz' },
        { id: 'delta-and', name: '仙女座δ', nameEn: 'Delta Andromedae', x: 37, y: 35 },
        { id: 'mirach', name: '奎宿九', nameEn: 'Mirach', x: 51, y: 28 },
        { id: 'almach', name: '天大将军一', nameEn: 'Gamma Andromedae', x: 70, y: 17 },
        { id: 'mu-and', name: '仙女座μ', nameEn: 'Mu Andromedae', x: 62, y: 31 },
        { id: 'nu-and', name: '仙女座ν', nameEn: 'Nu Andromedae', x: 74, y: 35 }
      ],
      lines: [['alpheratz', 'delta-and'], ['delta-and', 'mirach'], ['mirach', 'almach'], ['mirach', 'mu-and'], ['mu-and', 'nu-and']]
    },
    {
      id: 'cetus',
      stars: [
        { id: 'menkar', name: '天囷一', nameEn: 'Alpha Ceti', x: 80, y: 6 },
        { id: 'kaffaljidhma', name: '鲸鱼座γ', nameEn: 'Gamma Ceti', x: 68, y: 14 },
        { id: 'delta-cet', name: '鲸鱼座δ', nameEn: 'Delta Ceti', x: 58, y: 20 },
        { id: 'lambda-cet', name: '鲸鱼座λ', nameEn: 'Lambda Ceti', x: 34, y: 8 },
        { id: 'mu-cet', name: '鲸鱼座μ', nameEn: 'Mu Ceti', x: 75, y: 26 },
        { id: 'xi2-cet', name: '鲸鱼座ξ²', nameEn: 'Xi2 Ceti', x: 45, y: 30 },
        { id: 'mira', name: '蒭藁增二', nameEn: 'Mira', x: 38, y: 43 },
        { id: 'baten-kaitos', name: '鲸鱼座ζ', nameEn: 'Zeta Ceti', x: 53, y: 52 },
        { id: 'diphda', name: '土司空', nameEn: 'Beta Ceti', x: 72, y: 50 }
      ],
      lines: [['menkar', 'kaffaljidhma'], ['kaffaljidhma', 'delta-cet'], ['delta-cet', 'lambda-cet'], ['lambda-cet', 'menkar'], ['kaffaljidhma', 'mu-cet'], ['mu-cet', 'xi2-cet'], ['xi2-cet', 'lambda-cet'], ['xi2-cet', 'mira'], ['mira', 'baten-kaitos'], ['baten-kaitos', 'diphda']]
    },
    {
      id: 'hydra',
      stars: [
        { id: 'epsilon-hya', name: '长蛇座ε', nameEn: 'Epsilon Hydrae', x: 17, y: 5 },
        { id: 'zeta-hya', name: '长蛇座ζ', nameEn: 'Zeta Hydrae', x: 30, y: 8 },
        { id: 'eta-hya', name: '长蛇座η', nameEn: 'Eta Hydrae', x: 26, y: 17 },
        { id: 'delta-hya', name: '长蛇座δ', nameEn: 'Delta Hydrae', x: 13, y: 27 },
        { id: 'sigma-hya', name: '长蛇座σ', nameEn: 'Sigma Hydrae', x: 35, y: 24 },
        { id: 'alphard', name: '星宿一', nameEn: 'Alphard', x: 43, y: 38, starId: 'alphard' },
        { id: 'theta-hya', name: '长蛇座θ', nameEn: 'Theta Hydrae', x: 53, y: 39 },
        { id: 'iota-hya', name: '长蛇座ι', nameEn: 'Iota Hydrae', x: 63, y: 44 },
        { id: 'upsilon-hya', name: '长蛇座υ', nameEn: 'Upsilon Hydrae', x: 69, y: 50 },
        { id: 'lambda-hya', name: '长蛇座λ', nameEn: 'Lambda Hydrae', x: 79, y: 53 },
        { id: 'mu-hya', name: '长蛇座μ', nameEn: 'Mu Hydrae', x: 89, y: 50 },
        { id: 'nu-hya', name: '长蛇座ν', nameEn: 'Nu Hydrae', x: 96, y: 43 }
      ],
      lines: [['epsilon-hya', 'zeta-hya'], ['zeta-hya', 'eta-hya'], ['eta-hya', 'delta-hya'], ['delta-hya', 'sigma-hya'], ['sigma-hya', 'eta-hya'], ['sigma-hya', 'alphard'], ['alphard', 'theta-hya'], ['theta-hya', 'iota-hya'], ['iota-hya', 'upsilon-hya'], ['upsilon-hya', 'lambda-hya'], ['lambda-hya', 'mu-hya'], ['mu-hya', 'nu-hya']]
    },
    {
      id: 'corvus',
      stars: [
        { id: 'gamma-crv', name: '乌鸦座γ', nameEn: 'Gamma Corvi', x: 48, y: 11 },
        { id: 'delta-crv', name: '乌鸦座δ', nameEn: 'Delta Corvi', x: 63, y: 14 },
        { id: 'beta-crv', name: '乌鸦座β', nameEn: 'Beta Corvi', x: 76, y: 34 },
        { id: 'epsilon-crv', name: '乌鸦座ε', nameEn: 'Epsilon Corvi', x: 58, y: 47 }
      ],
      lines: [['gamma-crv', 'delta-crv'], ['delta-crv', 'beta-crv'], ['beta-crv', 'epsilon-crv'], ['epsilon-crv', 'gamma-crv']]
    },
    {
      id: 'crater',
      stars: [
        { id: 'delta-crt', name: '巨爵座δ', nameEn: 'Delta Crateris', x: 57, y: 10 },
        { id: 'gamma-crt', name: '巨爵座γ', nameEn: 'Gamma Crateris', x: 48, y: 15 },
        { id: 'alpha-crt', name: '巨爵座α', nameEn: 'Alpha Crateris', x: 34, y: 24 },
        { id: 'beta-crt', name: '巨爵座β', nameEn: 'Beta Crateris', x: 39, y: 48 },
        { id: 'zeta-crt', name: '巨爵座ζ', nameEn: 'Zeta Crateris', x: 60, y: 42 },
        { id: 'eta-crt', name: '巨爵座η', nameEn: 'Eta Crateris', x: 70, y: 22 }
      ],
      lines: [['alpha-crt', 'gamma-crt'], ['gamma-crt', 'delta-crt'], ['delta-crt', 'eta-crt'], ['eta-crt', 'zeta-crt'], ['zeta-crt', 'beta-crt'], ['beta-crt', 'alpha-crt']]
    },
    /* 南天 */
    {
      id: 'canis-major',
      stars: [
        { id: 'mirzam', name: '军市一', nameEn: 'Mirzam', x: 21, y: 28, starId: 'mirzam' },
        { id: 'sirius', name: '天狼星', nameEn: 'Sirius', x: 31, y: 18, starId: 'sirius' },
        { id: 'wezen', name: '弧矢一', nameEn: 'Wezen', x: 47, y: 36, starId: 'wezen' },
        { id: 'adhara', name: '弧矢七', nameEn: 'Adhara', x: 37, y: 51, starId: 'adhara' },
        { id: 'furud', name: '大犬座ζ', nameEn: 'Zeta Canis Majoris', x: 51, y: 53 },
        { id: 'aludra', name: '大犬座η', nameEn: 'Eta Canis Majoris', x: 67, y: 46 }
      ],
      lines: [['mirzam', 'sirius'], ['sirius', 'wezen'], ['wezen', 'adhara'], ['adhara', 'furud'], ['furud', 'wezen'], ['wezen', 'aludra']]
    },
    {
      id: 'libra',
      stars: [
        { id: 'zubenelgenubi', name: '氐宿一', nameEn: 'Alpha Librae', x: 57, y: 19 },
        { id: 'zubeneschamali', name: '氐宿四', nameEn: 'Beta Librae', x: 43, y: 9 },
        { id: 'zubenelhakrabi', name: '氐宿三', nameEn: 'Gamma Librae', x: 28, y: 22 },
        { id: 'sigma-lib', name: '天秤座σ', nameEn: 'Sigma Librae', x: 42, y: 36 }
      ],
      lines: [['zubenelgenubi', 'zubeneschamali'], ['zubeneschamali', 'zubenelhakrabi'], ['zubenelhakrabi', 'sigma-lib'], ['sigma-lib', 'zubenelgenubi']]
    },
    {
      id: 'capricornus',
      stars: [
        { id: 'algedi', name: '垒壁阵四', nameEn: 'Alpha Capricorni', x: 24, y: 17 },
        { id: 'dabih', name: '垒壁阵三', nameEn: 'Beta Capricorni', x: 27, y: 30 },
        { id: 'omega-cap', name: '摩羯座ω', nameEn: 'Omega Capricorni', x: 46, y: 51 },
        { id: 'zeta-cap', name: '摩羯座ζ', nameEn: 'Zeta Capricorni', x: 69, y: 47 },
        { id: 'deneb-algedi', name: '垒壁阵一', nameEn: 'Delta Capricorni', x: 83, y: 32 },
        { id: 'nashira', name: '垒壁阵二', nameEn: 'Gamma Capricorni', x: 86, y: 15 }
      ],
      lines: [['algedi', 'dabih'], ['dabih', 'omega-cap'], ['omega-cap', 'zeta-cap'], ['zeta-cap', 'deneb-algedi'], ['deneb-algedi', 'nashira'], ['nashira', 'algedi']]
    },
    {
      id: 'ophiuchus',
      stars: [
        { id: 'rasalhague', name: '候', nameEn: 'Rasalhague', x: 57, y: 6 },
        { id: 'cebalrai', name: '蛇夫座β', nameEn: 'Beta Ophiuchi', x: 76, y: 18 },
        { id: 'sabik', name: '蛇夫座η', nameEn: 'Eta Ophiuchi', x: 73, y: 39 },
        { id: 'zeta-oph', name: '蛇夫座ζ', nameEn: 'Zeta Ophiuchi', x: 45, y: 48 },
        { id: 'yed-prior', name: '蛇夫座δ', nameEn: 'Delta Ophiuchi', x: 24, y: 37 },
        { id: 'yed-posterior', name: '蛇夫座ε', nameEn: 'Epsilon Ophiuchi', x: 19, y: 27 }
      ],
      lines: [['rasalhague', 'cebalrai'], ['cebalrai', 'sabik'], ['sabik', 'zeta-oph'], ['zeta-oph', 'yed-prior'], ['yed-prior', 'yed-posterior'], ['yed-posterior', 'rasalhague']]
    },
    {
      id: 'eridanus',
      stars: [
        { id: 'cursa', name: '波江座β', nameEn: 'Beta Eridani', x: 18, y: 6 },
        { id: 'keid', name: '波江座ο²', nameEn: 'Omicron2 Eridani', x: 31, y: 13 },
        { id: 'theemin', name: '波江座ε', nameEn: 'Epsilon Eridani', x: 24, y: 20 },
        { id: 'zaurak', name: '波江座γ', nameEn: 'Gamma Eridani', x: 17, y: 29 },
        { id: 'rana', name: '波江座δ', nameEn: 'Delta Eridani', x: 30, y: 34 },
        { id: 'zibal', name: '波江座ζ', nameEn: 'Zeta Eridani', x: 24, y: 43 },
        { id: 'acamar', name: '波江座θ', nameEn: 'Theta Eridani', x: 49, y: 52 },
        { id: 'achernar', name: '水委一', nameEn: 'Achernar', x: 86, y: 48, starId: 'achernar' }
      ],
      lines: [['cursa', 'keid'], ['keid', 'theemin'], ['theemin', 'zaurak'], ['zaurak', 'rana'], ['rana', 'zibal'], ['zibal', 'acamar'], ['acamar', 'achernar']]
    },
    {
      id: 'centaurus',
      stars: [
        { id: 'alpha-cen', name: '南门二', nameEn: 'Alpha Centauri', x: 19, y: 39 },
        { id: 'hadar', name: '马腹一', nameEn: 'Hadar', x: 26, y: 26, starId: 'hadar' },
        { id: 'epsilon-cen', name: '半人马座ε', nameEn: 'Epsilon Centauri', x: 42, y: 51 },
        { id: 'zeta-cen', name: '半人马座ζ', nameEn: 'Zeta Centauri', x: 57, y: 40 },
        { id: 'gamma-cen', name: '半人马座γ', nameEn: 'Gamma Centauri', x: 69, y: 18 },
        { id: 'eta-cen', name: '半人马座η', nameEn: 'Eta Centauri', x: 70, y: 51 }
      ],
      lines: [['alpha-cen', 'hadar'], ['hadar', 'epsilon-cen'], ['epsilon-cen', 'zeta-cen'], ['zeta-cen', 'gamma-cen'], ['zeta-cen', 'eta-cen']]
    },
    {
      id: 'carina',
      stars: [
        { id: 'canopus', name: '老人星', nameEn: 'Canopus', x: 25, y: 7, starId: 'canopus' },
        { id: 'avior', name: '海石一', nameEn: 'Avior', x: 70, y: 16, starId: 'avior' },
        { id: 'miaplacidus', name: '南船五', nameEn: 'Miaplacidus', x: 44, y: 49, starId: 'miaplacidus' },
        { id: 'aspidiske', name: '海石二', nameEn: 'Iota Carinae', x: 78, y: 42 },
        { id: 'upsilon-car', name: '船底座υ', nameEn: 'Upsilon Carinae', x: 82, y: 53 },
        { id: 'theta-car', name: '船底座θ', nameEn: 'Theta Carinae', x: 94, y: 48 }
      ],
      lines: [['canopus', 'avior'], ['avior', 'miaplacidus'], ['miaplacidus', 'canopus'], ['avior', 'aspidiske'], ['aspidiske', 'miaplacidus'], ['aspidiske', 'upsilon-car'], ['upsilon-car', 'theta-car']]
    },
    {
      id: 'vela',
      stars: [
        { id: 'gamma-vel', name: '天社一', nameEn: 'Gamma Velorum', x: 34, y: 15 },
        { id: 'delta-vel', name: '天社二', nameEn: 'Delta Velorum', x: 30, y: 34 },
        { id: 'kappa-vel', name: '天社五', nameEn: 'Kappa Velorum', x: 47, y: 51 },
        { id: 'mu-vel', name: '船帆座μ', nameEn: 'Mu Velorum', x: 66, y: 41 },
        { id: 'lambda-vel', name: '天记', nameEn: 'Lambda Velorum', x: 67, y: 15 }
      ],
      lines: [['gamma-vel', 'delta-vel'], ['delta-vel', 'kappa-vel'], ['kappa-vel', 'mu-vel'], ['mu-vel', 'lambda-vel'], ['lambda-vel', 'gamma-vel']]
    },
    {
      id: 'puppis',
      stars: [
        { id: 'nu-pup', name: '船尾座ν', nameEn: 'Nu Puppis', x: 17, y: 19 },
        { id: 'tau-pup', name: '船尾座τ', nameEn: 'Tau Puppis', x: 25, y: 30 },
        { id: 'pi-pup', name: '船尾座π', nameEn: 'Pi Puppis', x: 40, y: 25 },
        { id: 'xi-pup', name: '船尾座ξ', nameEn: 'Xi Puppis', x: 54, y: 20 },
        { id: 'naos', name: '船尾座ζ', nameEn: 'Zeta Puppis', x: 61, y: 35 },
        { id: 'rho-pup', name: '船尾座ρ', nameEn: 'Rho Puppis', x: 72, y: 29 }
      ],
      lines: [['nu-pup', 'tau-pup'], ['tau-pup', 'pi-pup'], ['pi-pup', 'xi-pup'], ['xi-pup', 'naos'], ['naos', 'rho-pup'], ['rho-pup', 'xi-pup']]
    },
    {
      id: 'ara',
      stars: [
        { id: 'theta-ara', name: '天坛座θ', nameEn: 'Theta Arae', x: 80, y: 10 },
        { id: 'alpha-ara', name: '天坛座α', nameEn: 'Alpha Arae', x: 42, y: 11 },
        { id: 'beta-ara', name: '天坛座β', nameEn: 'Beta Arae', x: 50, y: 24 },
        { id: 'gamma-ara', name: '天坛座γ', nameEn: 'Gamma Arae', x: 57, y: 34 },
        { id: 'delta-ara', name: '天坛座δ', nameEn: 'Delta Arae', x: 68, y: 43 },
        { id: 'zeta-ara', name: '天坛座ζ', nameEn: 'Zeta Arae', x: 32, y: 40 },
        { id: 'eta-ara', name: '天坛座η', nameEn: 'Eta Arae', x: 18, y: 49 }
      ],
      lines: [['alpha-ara', 'theta-ara'], ['alpha-ara', 'beta-ara'], ['beta-ara', 'gamma-ara'], ['gamma-ara', 'delta-ara'], ['delta-ara', 'zeta-ara'], ['zeta-ara', 'beta-ara'], ['zeta-ara', 'eta-ara']]
    },
    {
      id: 'lupus',
      stars: [
        { id: 'alpha-lup', name: '豺狼座α', nameEn: 'Alpha Lupi', x: 18, y: 39 },
        { id: 'beta-lup', name: '豺狼座β', nameEn: 'Beta Lupi', x: 26, y: 25 },
        { id: 'delta-lup', name: '豺狼座δ', nameEn: 'Delta Lupi', x: 38, y: 16 },
        { id: 'eta-lup', name: '豺狼座η', nameEn: 'Eta Lupi', x: 51, y: 10 },
        { id: 'phi-lup', name: '豺狼座φ', nameEn: 'Phi Lupi', x: 64, y: 9 },
        { id: 'gamma-lup', name: '豺狼座γ', nameEn: 'Gamma Lupi', x: 74, y: 24 },
        { id: 'epsilon-lup', name: '豺狼座ε', nameEn: 'Epsilon Lupi', x: 64, y: 39 },
        { id: 'zeta-lup', name: '豺狼座ζ', nameEn: 'Zeta Lupi', x: 48, y: 50 },
        { id: 'iota-lup', name: '豺狼座ι', nameEn: 'Iota Lupi', x: 29, y: 50 }
      ],
      lines: [['alpha-lup', 'beta-lup'], ['beta-lup', 'delta-lup'], ['delta-lup', 'eta-lup'], ['eta-lup', 'phi-lup'], ['phi-lup', 'gamma-lup'], ['gamma-lup', 'epsilon-lup'], ['epsilon-lup', 'zeta-lup'], ['zeta-lup', 'iota-lup'], ['iota-lup', 'alpha-lup']]
    },
    {
      id: 'grus',
      stars: [
        { id: 'delta-gru', name: '天鹤座δ', nameEn: 'Delta Gruis', x: 26, y: 6 },
        { id: 'gamma-gru', name: '天鹤座γ', nameEn: 'Gamma Gruis', x: 34, y: 15 },
        { id: 'lambda-gru', name: '天鹤座λ', nameEn: 'Lambda Gruis', x: 45, y: 25 },
        { id: 'alnair', name: '鹤一', nameEn: 'Alnair', x: 60, y: 35, starId: 'alnair' },
        { id: 'beta-gru', name: '天鹤座β', nameEn: 'Beta Gruis', x: 69, y: 42 },
        { id: 'epsilon-gru', name: '天鹤座ε', nameEn: 'Epsilon Gruis', x: 76, y: 48 },
        { id: 'zeta-gru', name: '天鹤座ζ', nameEn: 'Zeta Gruis', x: 83, y: 54 }
      ],
      lines: [['delta-gru', 'gamma-gru'], ['gamma-gru', 'lambda-gru'], ['lambda-gru', 'alnair'], ['alnair', 'beta-gru'], ['beta-gru', 'epsilon-gru'], ['epsilon-gru', 'zeta-gru']]
    }
  ];
  const byId = new Map((C.constellations || []).map(item => [item.id, item]));
  diagrams.forEach(diagram => {
    const target = byId.get(diagram.id);
    if (target) { target.stars = diagram.stars; target.lines = diagram.lines; }
  });
})();
