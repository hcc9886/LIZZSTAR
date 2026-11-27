/* 认星图集：精选 12 个星座的示意连线与主星位置，用于“星空百科”交互星图。
   坐标为 0–100 × 0–57 的相对示意，不是精确天球投影；仅用于辨认形态。 */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};
  const diagrams = [
    {
      id: 'orion',
      stars: [
        { id: 'meissa', name: '觜宿一', nameEn: 'Meissa', x: 44, y: 5 },
        { id: 'betelgeuse', name: '参宿四', nameEn: 'Betelgeuse', x: 32, y: 16, starId: 'betelgeuse' },
        { id: 'bellatrix', name: '参宿五', nameEn: 'Bellatrix', x: 56, y: 18, starId: 'bellatrix' },
        { id: 'alnitak', name: '参宿一', nameEn: 'Alnitak', x: 41, y: 36, starId: 'alnitak' },
        { id: 'alnilam', name: '参宿二', nameEn: 'Alnilam', x: 47, y: 34, starId: 'alnilam' },
        { id: 'mintaka', name: '参宿三', nameEn: 'Mintaka', x: 53, y: 32 },
        { id: 'saiph', name: '参宿六', nameEn: 'Saiph', x: 38, y: 52 },
        { id: 'rigel', name: '参宿七', nameEn: 'Rigel', x: 58, y: 50, starId: 'rigel' }
      ],
      lines: [['meissa', 'betelgeuse'], ['meissa', 'bellatrix'], ['betelgeuse', 'alnitak'], ['bellatrix', 'mintaka'], ['alnitak', 'alnilam'], ['alnilam', 'mintaka'], ['alnitak', 'saiph'], ['mintaka', 'rigel'], ['saiph', 'rigel']]
    },
    {
      id: 'ursa-major',
      stars: [
        { id: 'dubhe', name: '天枢', nameEn: 'Dubhe', x: 22, y: 20, starId: 'dubhe' },
        { id: 'merak', name: '天璇', nameEn: 'Merak', x: 28, y: 31 },
        { id: 'phecda', name: '天玑', nameEn: 'Phecda', x: 18, y: 40 },
        { id: 'megrez', name: '天权', nameEn: 'Megrez', x: 32, y: 40 },
        { id: 'alioth', name: '玉衡', nameEn: 'Alioth', x: 43, y: 35, starId: 'alioth' },
        { id: 'mizar', name: '开阳', nameEn: 'Mizar', x: 53, y: 31 },
        { id: 'alkaid', name: '摇光', nameEn: 'Alkaid', x: 64, y: 27, starId: 'alkaid' }
      ],
      lines: [['dubhe', 'merak'], ['merak', 'phecda'], ['phecda', 'megrez'], ['megrez', 'dubhe'], ['megrez', 'alioth'], ['alioth', 'mizar'], ['mizar', 'alkaid']]
    },
    {
      id: 'ursa-minor',
      stars: [
        { id: 'polaris', name: '北极星', nameEn: 'Polaris', x: 48, y: 4, starId: 'polaris' },
        { id: 'yildun', name: '勾陈二', nameEn: 'Yildun', x: 53, y: 12 },
        { id: 'epsilon-umi', name: '勾陈三', nameEn: 'Epsilon UMi', x: 58, y: 20 },
        { id: 'zeta-umi', name: '勾陈四', nameEn: 'Zeta UMi', x: 62, y: 28 },
        { id: 'kochab', name: '帝星', nameEn: 'Kochab', x: 56, y: 36 },
        { id: 'pherkad', name: '太子', nameEn: 'Pherkad', x: 46, y: 33 },
        { id: 'eta-umi', name: '勾陈增九', nameEn: 'Eta UMi', x: 43, y: 22 }
      ],
      lines: [['polaris', 'yildun'], ['yildun', 'epsilon-umi'], ['epsilon-umi', 'zeta-umi'], ['zeta-umi', 'kochab'], ['kochab', 'pherkad'], ['pherkad', 'eta-umi'], ['eta-umi', 'polaris']]
    },
    {
      id: 'cassiopeia',
      stars: [
        { id: 'caph', name: '王良一', nameEn: 'Caph', x: 12, y: 22, starId: 'caph' },
        { id: 'schedar', name: '王良四', nameEn: 'Schedar', x: 30, y: 32 },
        { id: 'gamma-cas', name: '策', nameEn: 'Gamma Cas', x: 46, y: 18 },
        { id: 'ruchbah', name: '阁道三', nameEn: 'Ruchbah', x: 62, y: 29 },
        { id: 'segin', name: '阁道二', nameEn: 'Segin', x: 78, y: 16 }
      ],
      lines: [['caph', 'schedar'], ['schedar', 'gamma-cas'], ['gamma-cas', 'ruchbah'], ['ruchbah', 'segin']]
    },
    {
      id: 'cygnus',
      stars: [
        { id: 'deneb', name: '天津四', nameEn: 'Deneb', x: 50, y: 7, starId: 'deneb' },
        { id: 'sadr', name: '天津一', nameEn: 'Sadr', x: 48, y: 27 },
        { id: 'albireo', name: '辇道增七', nameEn: 'Albireo', x: 43, y: 50 },
        { id: 'gienah', name: '天津九', nameEn: 'Gienah', x: 27, y: 29 },
        { id: 'delta-cyg', name: '天津二', nameEn: 'Delta Cyg', x: 68, y: 26 }
      ],
      lines: [['deneb', 'sadr'], ['sadr', 'albireo'], ['gienah', 'sadr'], ['sadr', 'delta-cyg']]
    },
    {
      id: 'lyra',
      stars: [
        { id: 'vega', name: '织女星', nameEn: 'Vega', x: 24, y: 9, starId: 'vega' },
        { id: 'zeta-lyr', name: '织女二', nameEn: 'Zeta Lyr', x: 35, y: 17 },
        { id: 'delta-lyr', name: '织女三', nameEn: 'Delta Lyr', x: 47, y: 15 },
        { id: 'sulafat', name: '渐台二', nameEn: 'Sulafat', x: 57, y: 23 },
        { id: 'sheliak', name: '渐台三', nameEn: 'Sheliak', x: 50, y: 33 }
      ],
      lines: [['vega', 'zeta-lyr'], ['vega', 'sheliak'], ['zeta-lyr', 'delta-lyr'], ['delta-lyr', 'sulafat'], ['sulafat', 'sheliak'], ['sheliak', 'zeta-lyr']]
    },
    {
      id: 'aquila',
      stars: [
        { id: 'tarazed', name: '河鼓三', nameEn: 'Tarazed', x: 35, y: 17 },
        { id: 'altair', name: '牛郎星', nameEn: 'Altair', x: 40, y: 25, starId: 'altair' },
        { id: 'alshain', name: '河鼓一', nameEn: 'Alshain', x: 45, y: 33 },
        { id: 'zeta-aql', name: '吴', nameEn: 'Zeta Aql', x: 27, y: 36 },
        { id: 'delta-aql', name: '右旗三', nameEn: 'Delta Aql', x: 56, y: 30 },
        { id: 'lambda-aql', name: '天弁一', nameEn: 'Lambda Aql', x: 62, y: 40 }
      ],
      lines: [['tarazed', 'altair'], ['altair', 'alshain'], ['altair', 'zeta-aql'], ['altair', 'delta-aql'], ['delta-aql', 'lambda-aql']]
    },
    {
      id: 'scorpius',
      stars: [
        { id: 'graffias', name: '房宿四', nameEn: 'Graffias', x: 52, y: 8 },
        { id: 'dschubba', name: '房宿三', nameEn: 'Dschubba', x: 50, y: 15 },
        { id: 'pi-sco', name: '房宿一', nameEn: 'Pi Sco', x: 46, y: 20 },
        { id: 'sigma-sco', name: '心宿一', nameEn: 'Sigma Sco', x: 43, y: 18 },
        { id: 'antares', name: '心宿二', nameEn: 'Antares', x: 39, y: 25, starId: 'antares' },
        { id: 'epsilon-sco', name: '尾宿二', nameEn: 'Epsilon Sco', x: 42, y: 33 },
        { id: 'mu-sco', name: '尾宿一', nameEn: 'Mu Sco', x: 44, y: 39 },
        { id: 'zeta-sco', name: '尾宿三', nameEn: 'Zeta Sco', x: 47, y: 45 },
        { id: 'eta-sco', name: '尾宿四', nameEn: 'Eta Sco', x: 50, y: 50 },
        { id: 'theta-sco', name: '尾宿六', nameEn: 'Theta Sco', x: 53, y: 54 },
        { id: 'shaula', name: '尾宿八', nameEn: 'Shaula', x: 61, y: 52, starId: 'shaula' },
        { id: 'lesath', name: '尾宿九', nameEn: 'Lesath', x: 64, y: 50 }
      ],
      lines: [['graffias', 'dschubba'], ['dschubba', 'pi-sco'], ['dschubba', 'sigma-sco'], ['sigma-sco', 'antares'], ['antares', 'epsilon-sco'], ['epsilon-sco', 'mu-sco'], ['mu-sco', 'zeta-sco'], ['zeta-sco', 'eta-sco'], ['eta-sco', 'theta-sco'], ['theta-sco', 'shaula'], ['shaula', 'lesath']]
    },
    {
      id: 'sagittarius',
      stars: [
        { id: 'kaus-borealis', name: '箕宿一', nameEn: 'Kaus Borealis', x: 40, y: 26 },
        { id: 'kaus-media', name: '箕宿二', nameEn: 'Kaus Media', x: 47, y: 33 },
        { id: 'kaus-australis', name: '箕宿三', nameEn: 'Kaus Australis', x: 55, y: 41, starId: 'kaus-australis' },
        { id: 'nunki', name: '斗宿四', nameEn: 'Nunki', x: 60, y: 28 },
        { id: 'tau-sgr', name: '斗宿五', nameEn: 'Tau Sgr', x: 66, y: 33 },
        { id: 'zeta-sgr', name: '斗宿六', nameEn: 'Zeta Sgr', x: 64, y: 44 },
        { id: 'delta-sgr', name: '箕宿增一', nameEn: 'Delta Sgr', x: 57, y: 48 },
        { id: 'phi-sgr', name: '斗宿三', nameEn: 'Phi Sgr', x: 50, y: 44 }
      ],
      lines: [['kaus-borealis', 'kaus-media'], ['kaus-media', 'kaus-australis'], ['kaus-australis', 'delta-sgr'], ['delta-sgr', 'zeta-sgr'], ['zeta-sgr', 'tau-sgr'], ['tau-sgr', 'nunki'], ['nunki', 'kaus-borealis'], ['kaus-australis', 'phi-sgr'], ['phi-sgr', 'nunki']]
    },
    {
      id: 'taurus',
      stars: [
        { id: 'elnath', name: '五车五', nameEn: 'Elnath', x: 27, y: 9, starId: 'elnath' },
        { id: 'zeta-tau', name: '天关', nameEn: 'Zeta Tau', x: 50, y: 15 },
        { id: 'theta-tau', name: '毕宿六', nameEn: 'Theta Tau', x: 56, y: 20 },
        { id: 'lambda-tau', name: '毕宿八', nameEn: 'Lambda Tau', x: 63, y: 28 },
        { id: 'alcyone', name: '昴宿六', nameEn: 'Alcyone', x: 71, y: 36 },
        { id: 'aldebaran', name: '毕宿五', nameEn: 'Aldebaran', x: 42, y: 28, starId: 'aldebaran' },
        { id: 'hyadum', name: '毕宿四', nameEn: 'Hyadum I', x: 36, y: 33 }
      ],
      lines: [['elnath', 'zeta-tau'], ['zeta-tau', 'theta-tau'], ['theta-tau', 'lambda-tau'], ['lambda-tau', 'alcyone'], ['elnath', 'aldebaran'], ['aldebaran', 'theta-tau'], ['aldebaran', 'hyadum'], ['hyadum', 'elnath']]
    },
    {
      id: 'leo',
      stars: [
        { id: 'regulus', name: '轩辕十四', nameEn: 'Regulus', x: 31, y: 46, starId: 'regulus' },
        { id: 'eta-leo', name: '轩辕十三', nameEn: 'Eta Leo', x: 36, y: 35 },
        { id: 'algieba', name: '轩辕十二', nameEn: 'Algieba', x: 43, y: 22 },
        { id: 'adhafera', name: '轩辕十一', nameEn: 'Adhafera', x: 40, y: 13 },
        { id: 'rasalas', name: '轩辕十', nameEn: 'Rasalas', x: 34, y: 7 },
        { id: 'zosma', name: '西上相', nameEn: 'Zosma', x: 58, y: 23 },
        { id: 'chertan', name: '西次相', nameEn: 'Chertan', x: 50, y: 33 },
        { id: 'denebola', name: '五帝座一', nameEn: 'Denebola', x: 79, y: 30 }
      ],
      lines: [['regulus', 'eta-leo'], ['eta-leo', 'algieba'], ['algieba', 'adhafera'], ['adhafera', 'rasalas'], ['algieba', 'zosma'], ['zosma', 'chertan'], ['chertan', 'regulus'], ['zosma', 'denebola'], ['chertan', 'denebola']]
    },
    {
      id: 'crux',
      stars: [
        { id: 'acrux', name: '十字架二', nameEn: 'Acrux', x: 49, y: 48, starId: 'acrux' },
        { id: 'mimosa', name: '十字架三', nameEn: 'Mimosa', x: 63, y: 30, starId: 'mimosa' },
        { id: 'gacrux', name: '十字架一', nameEn: 'Gacrux', x: 42, y: 20, starId: 'gacrux' },
        { id: 'delta-cru', name: '十字架四', nameEn: 'Delta Cru', x: 55, y: 12 }
      ],
      lines: [['acrux', 'gacrux'], ['mimosa', 'delta-cru']]
    }
  ];
  const byId = new Map((C.constellations || []).map(item => [item.id, item]));
  diagrams.forEach(diagram => {
    const target = byId.get(diagram.id);
    if (target) { target.stars = diagram.stars; target.lines = diagram.lines; }
  });
})();
