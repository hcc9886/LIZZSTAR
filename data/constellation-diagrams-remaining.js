/* 认星图集补全：其余 51 个星座的双语示意连线与主星位置。
   坐标为 0–100 × 0–57 的相对示意，不是精确天球投影；仅用于辨认形态。
   starId 仅在对应恒星已有档案时引用；未建档星点沿用现有 schema 的可选字段，不虚构档案 ID。 */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};
  const diagrams = [
    {
      id: 'antlia',
      stars: [
        { id: 'epsilon-antliae', name: '唧筒座ε', nameEn: 'Epsilon Antliae', x: 20, y: 16 },
        { id: 'alpha-antliae', name: '唧筒座α', nameEn: 'Alpha Antliae', x: 39, y: 28 },
        { id: 'eta-antliae', name: '唧筒座η', nameEn: 'Eta Antliae', x: 56, y: 39 },
        { id: 'iota-antliae', name: '唧筒座ι', nameEn: 'Iota Antliae', x: 76, y: 45 },
        { id: 'theta-antliae', name: '唧筒座θ', nameEn: 'Theta Antliae', x: 88, y: 31 }
      ],
      lines: [['epsilon-antliae', 'alpha-antliae'], ['alpha-antliae', 'eta-antliae'], ['eta-antliae', 'iota-antliae'], ['iota-antliae', 'theta-antliae']]
    },
    {
      id: 'apus',
      stars: [
        { id: 'alpha-apodis', name: '天燕座α', nameEn: 'Alpha Apodis', x: 67, y: 30 },
        { id: 'gamma-apodis', name: '天燕座γ', nameEn: 'Gamma Apodis', x: 51, y: 17 },
        { id: 'beta-apodis', name: '天燕座β', nameEn: 'Beta Apodis', x: 29, y: 27 },
        { id: 'delta-apodis', name: '天燕座δ', nameEn: 'Delta Apodis', x: 19, y: 42 },
        { id: 'epsilon-apodis', name: '天燕座ε', nameEn: 'Epsilon Apodis', x: 35, y: 53 },
        { id: 'zeta-apodis', name: '天燕座ζ', nameEn: 'Zeta Apodis', x: 54, y: 47 },
        { id: 'eta-apodis', name: '天燕座η', nameEn: 'Eta Apodis', x: 65, y: 54 }
      ],
      lines: [['alpha-apodis', 'gamma-apodis'], ['gamma-apodis', 'beta-apodis'], ['beta-apodis', 'delta-apodis'], ['delta-apodis', 'epsilon-apodis'], ['epsilon-apodis', 'zeta-apodis'], ['zeta-apodis', 'alpha-apodis'], ['zeta-apodis', 'eta-apodis']]
    },
    {
      id: 'aquarius',
      stars: [
        { id: 'alpha-aquarii', name: '宝瓶座α', nameEn: 'Alpha Aquarii', x: 48, y: 8 },
        { id: 'beta-aquarii', name: '宝瓶座β', nameEn: 'Beta Aquarii', x: 65, y: 13 },
        { id: 'gamma-aquarii', name: '宝瓶座γ', nameEn: 'Gamma Aquarii', x: 35, y: 18 },
        { id: 'zeta-aquarii', name: '宝瓶座ζ', nameEn: 'Zeta Aquarii', x: 47, y: 29 },
        { id: 'delta-aquarii', name: '宝瓶座δ', nameEn: 'Delta Aquarii', x: 62, y: 31 },
        { id: 'lambda-aquarii', name: '宝瓶座λ', nameEn: 'Lambda Aquarii', x: 39, y: 36 },
        { id: 'tau-aquarii', name: '宝瓶座τ', nameEn: 'Tau Aquarii', x: 29, y: 43 },
        { id: 'phi-aquarii', name: '宝瓶座φ', nameEn: 'Phi Aquarii', x: 22, y: 51 },
        { id: 'omega-aquarii', name: '宝瓶座ω', nameEn: 'Omega Aquarii', x: 18, y: 45 }
      ],
      lines: [['alpha-aquarii', 'beta-aquarii'], ['alpha-aquarii', 'gamma-aquarii'], ['gamma-aquarii', 'zeta-aquarii'], ['zeta-aquarii', 'beta-aquarii'], ['zeta-aquarii', 'delta-aquarii'], ['beta-aquarii', 'delta-aquarii'], ['zeta-aquarii', 'lambda-aquarii'], ['lambda-aquarii', 'tau-aquarii'], ['tau-aquarii', 'phi-aquarii'], ['phi-aquarii', 'omega-aquarii']]
    },
    {
      id: 'aries',
      stars: [
        { id: 'epsilon-arietis', name: '白羊座ε', nameEn: 'Epsilon Arietis', x: 21, y: 9 },
        { id: 'delta-arietis', name: '白羊座δ', nameEn: 'Delta Arietis', x: 22, y: 20 },
        { id: 'zeta-arietis', name: '白羊座ζ', nameEn: 'Zeta Arietis', x: 36, y: 12 },
        { id: 'gamma-arietis', name: '白羊座γ', nameEn: 'Gamma Arietis', x: 30, y: 32 },
        { id: 'beta-arietis', name: '白羊座β', nameEn: 'Beta Arietis', x: 43, y: 39 },
        { id: 'alpha-arietis', name: '白羊座α', nameEn: 'Alpha Arietis', x: 61, y: 47 }
      ],
      lines: [['alpha-arietis', 'beta-arietis'], ['beta-arietis', 'gamma-arietis'], ['gamma-arietis', 'delta-arietis'], ['delta-arietis', 'epsilon-arietis'], ['delta-arietis', 'zeta-arietis']]
    },
    {
      id: 'caelum',
      stars: [
        { id: 'alpha-caeli', name: '雕具座α', nameEn: 'Alpha Caeli', x: 28, y: 30 },
        { id: 'beta-caeli', name: '雕具座β', nameEn: 'Beta Caeli', x: 52, y: 20 },
        { id: 'gamma-caeli', name: '雕具座γ', nameEn: 'Gamma Caeli', x: 72, y: 32 },
        { id: 'delta-caeli', name: '雕具座δ', nameEn: 'Delta Caeli', x: 58, y: 46 },
        { id: 'zeta-caeli', name: '雕具座ζ', nameEn: 'Zeta Caeli', x: 30, y: 46 }
      ],
      lines: [['alpha-caeli', 'beta-caeli'], ['beta-caeli', 'gamma-caeli'], ['gamma-caeli', 'delta-caeli'], ['delta-caeli', 'zeta-caeli'], ['zeta-caeli', 'alpha-caeli']]
    },
    {
      id: 'camelopardalis',
      stars: [
        { id: 'alpha-camelopardalis', name: '鹿豹座α', nameEn: 'Alpha Camelopardalis', x: 62, y: 8 },
        { id: 'beta-camelopardalis', name: '鹿豹座β', nameEn: 'Beta Camelopardalis', x: 73, y: 23 },
        { id: 'delta-camelopardalis', name: '鹿豹座δ', nameEn: 'Delta Camelopardalis', x: 55, y: 24 },
        { id: 'gamma-camelopardalis', name: '鹿豹座γ', nameEn: 'Gamma Camelopardalis', x: 35, y: 34 },
        { id: 'zeta-camelopardalis', name: '鹿豹座ζ', nameEn: 'Zeta Camelopardalis', x: 22, y: 15 },
        { id: 'eta-camelopardalis', name: '鹿豹座η', nameEn: 'Eta Camelopardalis', x: 11, y: 30 },
        { id: 'xi-camelopardalis', name: '鹿豹座ξ', nameEn: 'Xi Camelopardalis', x: 48, y: 46 }
      ],
      lines: [['alpha-camelopardalis', 'beta-camelopardalis'], ['beta-camelopardalis', 'delta-camelopardalis'], ['delta-camelopardalis', 'gamma-camelopardalis'], ['gamma-camelopardalis', 'zeta-camelopardalis'], ['zeta-camelopardalis', 'eta-camelopardalis'], ['delta-camelopardalis', 'xi-camelopardalis']]
    },
    {
      id: 'cancer',
      stars: [
        { id: 'alpha-cancri', name: '巨蟹座α', nameEn: 'Alpha Cancri', x: 35, y: 14 },
        { id: 'beta-cancri', name: '巨蟹座β', nameEn: 'Beta Cancri', x: 27, y: 29 },
        { id: 'gamma-cancri', name: '巨蟹座γ', nameEn: 'Gamma Cancri', x: 42, y: 41 },
        { id: 'delta-cancri', name: '巨蟹座δ', nameEn: 'Delta Cancri', x: 57, y: 31 },
        { id: 'epsilon-cancri', name: '巨蟹座ε', nameEn: 'Epsilon Cancri', x: 73, y: 17 },
        { id: 'iota-cancri', name: '巨蟹座ι', nameEn: 'Iota Cancri', x: 67, y: 44 }
      ],
      lines: [['alpha-cancri', 'beta-cancri'], ['beta-cancri', 'gamma-cancri'], ['gamma-cancri', 'delta-cancri'], ['delta-cancri', 'alpha-cancri'], ['delta-cancri', 'epsilon-cancri'], ['epsilon-cancri', 'iota-cancri']]
    },
    {
      id: 'canes-venatici',
      stars: [
        { id: '24-canum-venaticorum', name: '猎犬座24', nameEn: '24 Canum Venaticorum', x: 71, y: 9 },
        { id: 'delta-canum-venaticorum', name: '猎犬座δ', nameEn: 'Delta Canum Venaticorum', x: 46, y: 19 },
        { id: 'alpha-canum-venaticorum', name: '猎犬座α', nameEn: 'Alpha Canum Venaticorum', x: 64, y: 27 },
        { id: 'gamma-canum-venaticorum', name: '猎犬座γ', nameEn: 'Gamma Canum Venaticorum', x: 50, y: 42 },
        { id: 'beta-canum-venaticorum', name: '猎犬座β', nameEn: 'Beta Canum Venaticorum', x: 79, y: 40 }
      ],
      lines: [['24-canum-venaticorum', 'delta-canum-venaticorum'], ['delta-canum-venaticorum', 'alpha-canum-venaticorum'], ['alpha-canum-venaticorum', 'beta-canum-venaticorum'], ['alpha-canum-venaticorum', 'gamma-canum-venaticorum'], ['gamma-canum-venaticorum', 'beta-canum-venaticorum'], ['gamma-canum-venaticorum', 'delta-canum-venaticorum']]
    },
    {
      id: 'cepheus',
      stars: [
        { id: 'errai', name: '少卫增八', nameEn: 'Errai', x: 72, y: 6, starId: 'errai' },
        { id: 'beta-cephei', name: '仙王座β', nameEn: 'Beta Cephei', x: 86, y: 20 },
        { id: 'iota-cephei', name: '仙王座ι', nameEn: 'Iota Cephei', x: 57, y: 17 },
        { id: 'alpha-cephei', name: '仙王座α', nameEn: 'Alpha Cephei', x: 43, y: 30 },
        { id: 'zeta-cephei', name: '仙王座ζ', nameEn: 'Zeta Cephei', x: 26, y: 39 },
        { id: 'eta-cephei', name: '仙王座η', nameEn: 'Eta Cephei', x: 16, y: 22 },
        { id: 'delta-cephei', name: '仙王座δ', nameEn: 'Delta Cephei', x: 36, y: 50 }
      ],
      lines: [['errai', 'beta-cephei'], ['beta-cephei', 'iota-cephei'], ['iota-cephei', 'alpha-cephei'], ['alpha-cephei', 'zeta-cephei'], ['zeta-cephei', 'eta-cephei'], ['eta-cephei', 'alpha-cephei'], ['alpha-cephei', 'delta-cephei'], ['delta-cephei', 'zeta-cephei']]
    },
    {
      id: 'chamaeleon',
      stars: [
        { id: 'alpha-chamaeleontis', name: '蝘蜓座α', nameEn: 'Alpha Chamaeleontis', x: 48, y: 27 },
        { id: 'gamma-chamaeleontis', name: '蝘蜓座γ', nameEn: 'Gamma Chamaeleontis', x: 63, y: 18 },
        { id: 'beta-chamaeleontis', name: '蝘蜓座β', nameEn: 'Beta Chamaeleontis', x: 76, y: 32 },
        { id: 'delta-chamaeleontis', name: '蝘蜓座δ', nameEn: 'Delta Chamaeleontis', x: 58, y: 45 },
        { id: 'epsilon-chamaeleontis', name: '蝘蜓座ε', nameEn: 'Epsilon Chamaeleontis', x: 35, y: 39 },
        { id: 'zeta-chamaeleontis', name: '蝘蜓座ζ', nameEn: 'Zeta Chamaeleontis', x: 21, y: 23 }
      ],
      lines: [['alpha-chamaeleontis', 'gamma-chamaeleontis'], ['gamma-chamaeleontis', 'beta-chamaeleontis'], ['beta-chamaeleontis', 'delta-chamaeleontis'], ['delta-chamaeleontis', 'alpha-chamaeleontis'], ['alpha-chamaeleontis', 'epsilon-chamaeleontis'], ['epsilon-chamaeleontis', 'zeta-chamaeleontis']]
    },
    {
      id: 'circinus',
      stars: [
        { id: 'alpha-circini', name: '圆规座α', nameEn: 'Alpha Circini', x: 48, y: 29 },
        { id: 'beta-circini', name: '圆规座β', nameEn: 'Beta Circini', x: 72, y: 15 },
        { id: 'gamma-circini', name: '圆规座γ', nameEn: 'Gamma Circini', x: 84, y: 39 },
        { id: 'delta-circini', name: '圆规座δ', nameEn: 'Delta Circini', x: 61, y: 53 },
        { id: 'epsilon-circini', name: '圆规座ε', nameEn: 'Epsilon Circini', x: 29, y: 45 },
        { id: 'zeta-circini', name: '圆规座ζ', nameEn: 'Zeta Circini', x: 22, y: 19 }
      ],
      lines: [['alpha-circini', 'beta-circini'], ['beta-circini', 'gamma-circini'], ['gamma-circini', 'alpha-circini'], ['alpha-circini', 'delta-circini'], ['delta-circini', 'epsilon-circini'], ['epsilon-circini', 'alpha-circini'], ['alpha-circini', 'zeta-circini']]
    },
    {
      id: 'columba',
      stars: [
        { id: 'alpha-columbae', name: '天鸽座α', nameEn: 'Alpha Columbae', x: 36, y: 16 },
        { id: 'beta-columbae', name: '天鸽座β', nameEn: 'Beta Columbae', x: 21, y: 30 },
        { id: 'gamma-columbae', name: '天鸽座γ', nameEn: 'Gamma Columbae', x: 49, y: 31 },
        { id: 'delta-columbae', name: '天鸽座δ', nameEn: 'Delta Columbae', x: 63, y: 44 },
        { id: 'epsilon-columbae', name: '天鸽座ε', nameEn: 'Epsilon Columbae', x: 77, y: 36 },
        { id: 'eta-columbae', name: '天鸽座η', nameEn: 'Eta Columbae', x: 84, y: 21 }
      ],
      lines: [['beta-columbae', 'alpha-columbae'], ['alpha-columbae', 'gamma-columbae'], ['gamma-columbae', 'delta-columbae'], ['delta-columbae', 'epsilon-columbae'], ['epsilon-columbae', 'alpha-columbae'], ['epsilon-columbae', 'eta-columbae']]
    },
    {
      id: 'coma-berenices',
      stars: [
        { id: 'alpha-comae-berenices', name: '后发座α', nameEn: 'Alpha Comae Berenices', x: 40, y: 20 },
        { id: 'beta-comae-berenices', name: '后发座β', nameEn: 'Beta Comae Berenices', x: 23, y: 29 },
        { id: 'gamma-comae-berenices', name: '后发座γ', nameEn: 'Gamma Comae Berenices', x: 17, y: 46 },
        { id: '31-comae-berenices', name: '后发座31', nameEn: '31 Comae Berenices', x: 38, y: 50 },
        { id: '23-comae-berenices', name: '后发座23', nameEn: '23 Comae Berenices', x: 53, y: 40 },
        { id: '17-comae-berenices', name: '后发座17', nameEn: '17 Comae Berenices', x: 59, y: 23 }
      ],
      lines: [['alpha-comae-berenices', 'beta-comae-berenices'], ['alpha-comae-berenices', 'gamma-comae-berenices'], ['alpha-comae-berenices', '31-comae-berenices'], ['alpha-comae-berenices', '23-comae-berenices'], ['alpha-comae-berenices', '17-comae-berenices']]
    },
    {
      id: 'corona-australis',
      stars: [
        { id: 'alpha-coronae-australis', name: '南冕座α', nameEn: 'Alpha Coronae Australis', x: 52, y: 17 },
        { id: 'beta-coronae-australis', name: '南冕座β', nameEn: 'Beta Coronae Australis', x: 68, y: 25 },
        { id: 'gamma-coronae-australis', name: '南冕座γ', nameEn: 'Gamma Coronae Australis', x: 79, y: 37 },
        { id: 'delta-coronae-australis', name: '南冕座δ', nameEn: 'Delta Coronae Australis', x: 82, y: 50 },
        { id: 'epsilon-coronae-australis', name: '南冕座ε', nameEn: 'Epsilon Coronae Australis', x: 68, y: 55 },
        { id: 'zeta-coronae-australis', name: '南冕座ζ', nameEn: 'Zeta Coronae Australis', x: 53, y: 48 },
        { id: 'eta-coronae-australis', name: '南冕座η', nameEn: 'Eta Coronae Australis', x: 39, y: 35 }
      ],
      lines: [['alpha-coronae-australis', 'beta-coronae-australis'], ['beta-coronae-australis', 'gamma-coronae-australis'], ['gamma-coronae-australis', 'delta-coronae-australis'], ['delta-coronae-australis', 'epsilon-coronae-australis'], ['epsilon-coronae-australis', 'zeta-coronae-australis'], ['zeta-coronae-australis', 'eta-coronae-australis'], ['eta-coronae-australis', 'alpha-coronae-australis']]
    },
    {
      id: 'corona-borealis',
      stars: [
        { id: 'theta-coronae-borealis', name: '北冕座θ', nameEn: 'Theta Coronae Borealis', x: 15, y: 38 },
        { id: 'beta-coronae-borealis', name: '北冕座β', nameEn: 'Beta Coronae Borealis', x: 22, y: 20 },
        { id: 'gamma-coronae-borealis', name: '北冕座γ', nameEn: 'Gamma Coronae Borealis', x: 37, y: 8 },
        { id: 'alphecca', name: '贯索四', nameEn: 'Alphecca', x: 56, y: 4, starId: 'alphecca' },
        { id: 'delta-coronae-borealis', name: '北冕座δ', nameEn: 'Delta Coronae Borealis', x: 73, y: 13 },
        { id: 'epsilon-coronae-borealis', name: '北冕座ε', nameEn: 'Epsilon Coronae Borealis', x: 85, y: 27 },
        { id: 'iota-coronae-borealis', name: '北冕座ι', nameEn: 'Iota Coronae Borealis', x: 93, y: 44 }
      ],
      lines: [['theta-coronae-borealis', 'beta-coronae-borealis'], ['beta-coronae-borealis', 'gamma-coronae-borealis'], ['gamma-coronae-borealis', 'alphecca'], ['alphecca', 'delta-coronae-borealis'], ['delta-coronae-borealis', 'epsilon-coronae-borealis'], ['epsilon-coronae-borealis', 'iota-coronae-borealis']]
    },
    {
      id: 'delphinus',
      stars: [
        { id: 'alpha-delphini', name: '海豚座α', nameEn: 'Alpha Delphini', x: 43, y: 34 },
        { id: 'beta-delphini', name: '海豚座β', nameEn: 'Beta Delphini', x: 43, y: 19 },
        { id: 'gamma-delphini', name: '海豚座γ', nameEn: 'Gamma Delphini', x: 62, y: 15 },
        { id: 'delta-delphini', name: '海豚座δ', nameEn: 'Delta Delphini', x: 67, y: 33 },
        { id: 'epsilon-delphini', name: '海豚座ε', nameEn: 'Epsilon Delphini', x: 24, y: 41 },
        { id: 'zeta-delphini', name: '海豚座ζ', nameEn: 'Zeta Delphini', x: 11, y: 34 }
      ],
      lines: [['alpha-delphini', 'beta-delphini'], ['beta-delphini', 'gamma-delphini'], ['gamma-delphini', 'delta-delphini'], ['delta-delphini', 'alpha-delphini'], ['alpha-delphini', 'epsilon-delphini'], ['epsilon-delphini', 'zeta-delphini']]
    },
    {
      id: 'dorado',
      stars: [
        { id: 'alpha-doradus', name: '剑鱼座α', nameEn: 'Alpha Doradus', x: 20, y: 13 },
        { id: 'beta-doradus', name: '剑鱼座β', nameEn: 'Beta Doradus', x: 39, y: 27 },
        { id: 'gamma-doradus', name: '剑鱼座γ', nameEn: 'Gamma Doradus', x: 57, y: 39 },
        { id: 'delta-doradus', name: '剑鱼座δ', nameEn: 'Delta Doradus', x: 74, y: 52 },
        { id: 'theta-doradus', name: '剑鱼座θ', nameEn: 'Theta Doradus', x: 65, y: 14 },
        { id: 'eta-doradus', name: '剑鱼座η', nameEn: 'Eta Doradus', x: 87, y: 28 }
      ],
      lines: [['alpha-doradus', 'beta-doradus'], ['beta-doradus', 'gamma-doradus'], ['gamma-doradus', 'delta-doradus'], ['delta-doradus', 'theta-doradus'], ['theta-doradus', 'alpha-doradus'], ['beta-doradus', 'eta-doradus'], ['eta-doradus', 'theta-doradus']]
    },
    {
      id: 'equuleus',
      stars: [
        { id: 'alpha-equulei', name: '小马座α', nameEn: 'Alpha Equulei', x: 38, y: 28 },
        { id: 'beta-equulei', name: '小马座β', nameEn: 'Beta Equulei', x: 60, y: 19 },
        { id: 'gamma-equulei', name: '小马座γ', nameEn: 'Gamma Equulei', x: 77, y: 33 },
        { id: 'delta-equulei', name: '小马座δ', nameEn: 'Delta Equulei', x: 68, y: 48 },
        { id: 'epsilon-equulei', name: '小马座ε', nameEn: 'Epsilon Equulei', x: 43, y: 46 }
      ],
      lines: [['alpha-equulei', 'beta-equulei'], ['beta-equulei', 'gamma-equulei'], ['gamma-equulei', 'delta-equulei'], ['delta-equulei', 'epsilon-equulei'], ['epsilon-equulei', 'alpha-equulei']]
    },
    {
      id: 'fornax',
      stars: [
        { id: 'alpha-fornacis', name: '天炉座α', nameEn: 'Alpha Fornacis', x: 39, y: 23 },
        { id: 'beta-fornacis', name: '天炉座β', nameEn: 'Beta Fornacis', x: 59, y: 16 },
        { id: 'gamma-fornacis', name: '天炉座γ', nameEn: 'Gamma Fornacis', x: 74, y: 30 },
        { id: 'delta-fornacis', name: '天炉座δ', nameEn: 'Delta Fornacis', x: 67, y: 47 },
        { id: 'nu-fornacis', name: '天炉座ν', nameEn: 'Nu Fornacis', x: 44, y: 53 },
        { id: 'zeta-fornacis', name: '天炉座ζ', nameEn: 'Zeta Fornacis', x: 23, y: 40 }
      ],
      lines: [['alpha-fornacis', 'beta-fornacis'], ['beta-fornacis', 'gamma-fornacis'], ['gamma-fornacis', 'delta-fornacis'], ['delta-fornacis', 'nu-fornacis'], ['nu-fornacis', 'zeta-fornacis'], ['zeta-fornacis', 'alpha-fornacis']]
    },
    {
      id: 'hercules',
      stars: [
        { id: 'zeta-herculis', name: '武仙座ζ', nameEn: 'Zeta Herculis', x: 27, y: 19 },
        { id: 'eta-herculis', name: '武仙座η', nameEn: 'Eta Herculis', x: 44, y: 12 },
        { id: 'pi-herculis', name: '武仙座π', nameEn: 'Pi Herculis', x: 59, y: 24 },
        { id: 'epsilon-herculis', name: '武仙座ε', nameEn: 'Epsilon Herculis', x: 44, y: 36 },
        { id: 'beta-herculis', name: '武仙座β', nameEn: 'Beta Herculis', x: 23, y: 43 },
        { id: 'alpha-herculis', name: '武仙座α', nameEn: 'Alpha Herculis', x: 13, y: 52 },
        { id: 'gamma-herculis', name: '武仙座γ', nameEn: 'Gamma Herculis', x: 74, y: 46 },
        { id: 'delta-herculis', name: '武仙座δ', nameEn: 'Delta Herculis', x: 82, y: 53 }
      ],
      lines: [['zeta-herculis', 'eta-herculis'], ['eta-herculis', 'pi-herculis'], ['pi-herculis', 'epsilon-herculis'], ['epsilon-herculis', 'zeta-herculis'], ['epsilon-herculis', 'beta-herculis'], ['beta-herculis', 'alpha-herculis'], ['pi-herculis', 'gamma-herculis'], ['gamma-herculis', 'delta-herculis']]
    },
    {
      id: 'horologium',
      stars: [
        { id: 'alpha-horologii', name: '时钟座α', nameEn: 'Alpha Horologii', x: 70, y: 8 },
        { id: 'beta-horologii', name: '时钟座β', nameEn: 'Beta Horologii', x: 81, y: 20 },
        { id: 'gamma-horologii', name: '时钟座γ', nameEn: 'Gamma Horologii', x: 72, y: 34 },
        { id: 'delta-horologii', name: '时钟座δ', nameEn: 'Delta Horologii', x: 56, y: 47 },
        { id: 'epsilon-horologii', name: '时钟座ε', nameEn: 'Epsilon Horologii', x: 39, y: 53 },
        { id: 'zeta-horologii', name: '时钟座ζ', nameEn: 'Zeta Horologii', x: 28, y: 37 },
        { id: 'eta-horologii', name: '时钟座η', nameEn: 'Eta Horologii', x: 45, y: 23 }
      ],
      lines: [['alpha-horologii', 'beta-horologii'], ['beta-horologii', 'gamma-horologii'], ['gamma-horologii', 'delta-horologii'], ['delta-horologii', 'epsilon-horologii'], ['epsilon-horologii', 'zeta-horologii'], ['zeta-horologii', 'eta-horologii'], ['eta-horologii', 'gamma-horologii']]
    },
    {
      id: 'hydrus',
      stars: [
        { id: 'beta-hydri', name: '水蛇座β', nameEn: 'Beta Hydri', x: 47, y: 8 },
        { id: 'alpha-hydri', name: '水蛇座α', nameEn: 'Alpha Hydri', x: 69, y: 24 },
        { id: 'gamma-hydri', name: '水蛇座γ', nameEn: 'Gamma Hydri', x: 57, y: 38 },
        { id: 'delta-hydri', name: '水蛇座δ', nameEn: 'Delta Hydri', x: 42, y: 50 },
        { id: 'epsilon-hydri', name: '水蛇座ε', nameEn: 'Epsilon Hydri', x: 28, y: 40 },
        { id: 'zeta-hydri', name: '水蛇座ζ', nameEn: 'Zeta Hydri', x: 19, y: 24 },
        { id: 'eta-hydri', name: '水蛇座η', nameEn: 'Eta Hydri', x: 26, y: 11 }
      ],
      lines: [['beta-hydri', 'alpha-hydri'], ['alpha-hydri', 'gamma-hydri'], ['gamma-hydri', 'delta-hydri'], ['delta-hydri', 'epsilon-hydri'], ['epsilon-hydri', 'zeta-hydri'], ['zeta-hydri', 'eta-hydri'], ['eta-hydri', 'beta-hydri']]
    },
    {
      id: 'indus',
      stars: [
        { id: 'alpha-indi', name: '印第安座α', nameEn: 'Alpha Indi', x: 33, y: 17 },
        { id: 'beta-indi', name: '印第安座β', nameEn: 'Beta Indi', x: 57, y: 14 },
        { id: 'gamma-indi', name: '印第安座γ', nameEn: 'Gamma Indi', x: 76, y: 27 },
        { id: 'delta-indi', name: '印第安座δ', nameEn: 'Delta Indi', x: 68, y: 44 },
        { id: 'epsilon-indi', name: '印第安座ε', nameEn: 'Epsilon Indi', x: 45, y: 41 },
        { id: 'zeta-indi', name: '印第安座ζ', nameEn: 'Zeta Indi', x: 28, y: 50 },
        { id: 'theta-indi', name: '印第安座θ', nameEn: 'Theta Indi', x: 16, y: 34 }
      ],
      lines: [['alpha-indi', 'beta-indi'], ['beta-indi', 'gamma-indi'], ['gamma-indi', 'delta-indi'], ['delta-indi', 'epsilon-indi'], ['epsilon-indi', 'alpha-indi'], ['alpha-indi', 'zeta-indi'], ['zeta-indi', 'theta-indi'], ['theta-indi', 'alpha-indi']]
    },
    {
      id: 'lacerta',
      stars: [
        { id: 'alpha-lacertae', name: '蝎虎座α', nameEn: 'Alpha Lacertae', x: 69, y: 13 },
        { id: 'beta-lacertae', name: '蝎虎座β', nameEn: 'Beta Lacertae', x: 60, y: 22 },
        { id: 'gamma-lacertae', name: '蝎虎座γ', nameEn: 'Gamma Lacertae', x: 52, y: 31 },
        { id: 'delta-lacertae', name: '蝎虎座δ', nameEn: 'Delta Lacertae', x: 42, y: 24 },
        { id: 'epsilon-lacertae', name: '蝎虎座ε', nameEn: 'Epsilon Lacertae', x: 32, y: 34 },
        { id: 'zeta-lacertae', name: '蝎虎座ζ', nameEn: 'Zeta Lacertae', x: 21, y: 27 },
        { id: 'eta-lacertae', name: '蝎虎座η', nameEn: 'Eta Lacertae', x: 14, y: 39 },
        { id: '4-lacertae', name: '蝎虎座4', nameEn: '4 Lacertae', x: 29, y: 48 }
      ],
      lines: [['alpha-lacertae', 'beta-lacertae'], ['beta-lacertae', 'gamma-lacertae'], ['gamma-lacertae', 'delta-lacertae'], ['delta-lacertae', 'epsilon-lacertae'], ['epsilon-lacertae', 'zeta-lacertae'], ['zeta-lacertae', 'eta-lacertae'], ['eta-lacertae', '4-lacertae'], ['4-lacertae', 'epsilon-lacertae']]
    },
    {
      id: 'leo-minor',
      stars: [
        { id: 'beta-leonis-minoris', name: '小狮座β', nameEn: 'Beta Leonis Minoris', x: 28, y: 20 },
        { id: 'gamma-leonis-minoris', name: '小狮座γ', nameEn: 'Gamma Leonis Minoris', x: 64, y: 21 },
        { id: 'praecipua', name: '小狮座46', nameEn: 'Praecipua', x: 47, y: 46 },
        { id: 'delta-leonis-minoris', name: '小狮座δ', nameEn: 'Delta Leonis Minoris', x: 79, y: 43 },
        { id: 'epsilon-leonis-minoris', name: '小狮座ε', nameEn: 'Epsilon Leonis Minoris', x: 64, y: 54 },
        { id: 'zeta-leonis-minoris', name: '小狮座ζ', nameEn: 'Zeta Leonis Minoris', x: 38, y: 54 }
      ],
      lines: [['beta-leonis-minoris', 'gamma-leonis-minoris'], ['gamma-leonis-minoris', 'praecipua'], ['praecipua', 'beta-leonis-minoris'], ['gamma-leonis-minoris', 'delta-leonis-minoris'], ['delta-leonis-minoris', 'epsilon-leonis-minoris'], ['epsilon-leonis-minoris', 'zeta-leonis-minoris'], ['zeta-leonis-minoris', 'praecipua']]
    },
    {
      id: 'lepus',
      stars: [
        { id: 'alpha-leporis', name: '天兔座α', nameEn: 'Alpha Leporis', x: 26, y: 15 },
        { id: 'beta-leporis', name: '天兔座β', nameEn: 'Beta Leporis', x: 45, y: 11 },
        { id: 'gamma-leporis', name: '天兔座γ', nameEn: 'Gamma Leporis', x: 61, y: 24 },
        { id: 'delta-leporis', name: '天兔座δ', nameEn: 'Delta Leporis', x: 74, y: 38 },
        { id: 'epsilon-leporis', name: '天兔座ε', nameEn: 'Epsilon Leporis', x: 66, y: 51 },
        { id: 'zeta-leporis', name: '天兔座ζ', nameEn: 'Zeta Leporis', x: 49, y: 47 },
        { id: 'mu-leporis', name: '天兔座μ', nameEn: 'Mu Leporis', x: 25, y: 49 },
        { id: 'eta-leporis', name: '天兔座η', nameEn: 'Eta Leporis', x: 36, y: 33 }
      ],
      lines: [['alpha-leporis', 'beta-leporis'], ['beta-leporis', 'gamma-leporis'], ['gamma-leporis', 'delta-leporis'], ['delta-leporis', 'epsilon-leporis'], ['epsilon-leporis', 'zeta-leporis'], ['zeta-leporis', 'mu-leporis'], ['mu-leporis', 'eta-leporis'], ['eta-leporis', 'alpha-leporis'], ['eta-leporis', 'gamma-leporis']]
    },
    {
      id: 'lynx',
      stars: [
        { id: '19-lyncis', name: '天猫座19', nameEn: '19 Lyncis', x: 31, y: 50 },
        { id: '10-ursae-majoris', name: '大熊座10', nameEn: '10 Ursae Majoris', x: 20, y: 37 },
        { id: '15-lyncis', name: '天猫座15', nameEn: '15 Lyncis', x: 32, y: 23 },
        { id: '31-lyncis', name: '天猫座31', nameEn: '31 Lyncis', x: 47, y: 20 },
        { id: '38-lyncis', name: '天猫座38', nameEn: '38 Lyncis', x: 58, y: 32 },
        { id: 'alpha-lyncis', name: '天猫座α', nameEn: 'Alpha Lyncis', x: 71, y: 41 }
      ],
      lines: [['19-lyncis', '10-ursae-majoris'], ['10-ursae-majoris', '15-lyncis'], ['15-lyncis', '31-lyncis'], ['31-lyncis', '38-lyncis'], ['38-lyncis', 'alpha-lyncis']]
    },
    {
      id: 'mensa',
      stars: [
        { id: 'alpha-mensae', name: '山案座α', nameEn: 'Alpha Mensae', x: 65, y: 19 },
        { id: 'beta-mensae', name: '山案座β', nameEn: 'Beta Mensae', x: 78, y: 29 },
        { id: 'gamma-mensae', name: '山案座γ', nameEn: 'Gamma Mensae', x: 85, y: 43 },
        { id: 'delta-mensae', name: '山案座δ', nameEn: 'Delta Mensae', x: 70, y: 54 },
        { id: 'epsilon-mensae', name: '山案座ε', nameEn: 'Epsilon Mensae', x: 52, y: 46 },
        { id: 'zeta-mensae', name: '山案座ζ', nameEn: 'Zeta Mensae', x: 39, y: 33 },
        { id: 'eta-mensae', name: '山案座η', nameEn: 'Eta Mensae', x: 28, y: 22 },
        { id: 'theta-mensae', name: '山案座θ', nameEn: 'Theta Mensae', x: 17, y: 31 }
      ],
      lines: [['alpha-mensae', 'beta-mensae'], ['beta-mensae', 'gamma-mensae'], ['gamma-mensae', 'delta-mensae'], ['delta-mensae', 'epsilon-mensae'], ['epsilon-mensae', 'zeta-mensae'], ['zeta-mensae', 'eta-mensae'], ['eta-mensae', 'theta-mensae'], ['theta-mensae', 'alpha-mensae']]
    },
    {
      id: 'microscopium',
      stars: [
        { id: 'alpha-microscopii', name: '显微镜座α', nameEn: 'Alpha Microscopii', x: 49, y: 23 },
        { id: 'gamma-microscopii', name: '显微镜座γ', nameEn: 'Gamma Microscopii', x: 70, y: 13 },
        { id: 'theta-microscopii', name: '显微镜座θ', nameEn: 'Theta Microscopii', x: 84, y: 32 },
        { id: 'zeta-microscopii', name: '显微镜座ζ', nameEn: 'Zeta Microscopii', x: 62, y: 44 },
        { id: 'epsilon-microscopii', name: '显微镜座ε', nameEn: 'Epsilon Microscopii', x: 43, y: 55 },
        { id: 'delta-microscopii', name: '显微镜座δ', nameEn: 'Delta Microscopii', x: 24, y: 50 },
        { id: 'beta-microscopii', name: '显微镜座β', nameEn: 'Beta Microscopii', x: 33, y: 35 }
      ],
      lines: [['alpha-microscopii', 'gamma-microscopii'], ['gamma-microscopii', 'theta-microscopii'], ['theta-microscopii', 'zeta-microscopii'], ['zeta-microscopii', 'epsilon-microscopii'], ['epsilon-microscopii', 'delta-microscopii'], ['delta-microscopii', 'beta-microscopii'], ['beta-microscopii', 'alpha-microscopii']]
    },
    {
      id: 'monoceros',
      stars: [
        { id: 'alpha-monocerotis', name: '麒麟座α', nameEn: 'Alpha Monocerotis', x: 47, y: 7 },
        { id: '15-monocerotis', name: '麒麟座15', nameEn: '15 Monocerotis', x: 39, y: 20 },
        { id: 'beta-monocerotis', name: '麒麟座β', nameEn: 'Beta Monocerotis', x: 70, y: 20 },
        { id: 'gamma-monocerotis', name: '麒麟座γ', nameEn: 'Gamma Monocerotis', x: 56, y: 34 },
        { id: 'delta-monocerotis', name: '麒麟座δ', nameEn: 'Delta Monocerotis', x: 72, y: 46 },
        { id: 'epsilon-monocerotis', name: '麒麟座ε', nameEn: 'Epsilon Monocerotis', x: 50, y: 55 },
        { id: 'zeta-monocerotis', name: '麒麟座ζ', nameEn: 'Zeta Monocerotis', x: 31, y: 44 },
        { id: '13-monocerotis', name: '麒麟座13', nameEn: '13 Monocerotis', x: 26, y: 28 }
      ],
      lines: [['alpha-monocerotis', '15-monocerotis'], ['15-monocerotis', 'beta-monocerotis'], ['beta-monocerotis', 'gamma-monocerotis'], ['gamma-monocerotis', 'delta-monocerotis'], ['delta-monocerotis', 'epsilon-monocerotis'], ['epsilon-monocerotis', 'zeta-monocerotis'], ['zeta-monocerotis', '13-monocerotis'], ['13-monocerotis', 'alpha-monocerotis'], ['13-monocerotis', 'gamma-monocerotis']]
    },
    {
      id: 'musca',
      stars: [
        { id: 'alpha-muscae', name: '苍蝇座α', nameEn: 'Alpha Muscae', x: 74, y: 17 },
        { id: 'beta-muscae', name: '苍蝇座β', nameEn: 'Beta Muscae', x: 83, y: 29 },
        { id: 'gamma-muscae', name: '苍蝇座γ', nameEn: 'Gamma Muscae', x: 72, y: 40 },
        { id: 'delta-muscae', name: '苍蝇座δ', nameEn: 'Delta Muscae', x: 58, y: 50 },
        { id: 'epsilon-muscae', name: '苍蝇座ε', nameEn: 'Epsilon Muscae', x: 43, y: 46 },
        { id: 'zeta-muscae', name: '苍蝇座ζ', nameEn: 'Zeta Muscae', x: 30, y: 34 }
      ],
      lines: [['alpha-muscae', 'beta-muscae'], ['beta-muscae', 'gamma-muscae'], ['gamma-muscae', 'delta-muscae'], ['delta-muscae', 'epsilon-muscae'], ['epsilon-muscae', 'zeta-muscae']]
    },
    {
      id: 'norma',
      stars: [
        { id: 'gamma2-normae', name: '矩尺座γ²', nameEn: 'Gamma2 Normae', x: 43, y: 17 },
        { id: 'delta-normae', name: '矩尺座δ', nameEn: 'Delta Normae', x: 62, y: 12 },
        { id: 'epsilon-normae', name: '矩尺座ε', nameEn: 'Epsilon Normae', x: 80, y: 23 },
        { id: 'zeta-normae', name: '矩尺座ζ', nameEn: 'Zeta Normae', x: 77, y: 42 },
        { id: 'eta-normae', name: '矩尺座η', nameEn: 'Eta Normae', x: 57, y: 49 },
        { id: 'theta-normae', name: '矩尺座θ', nameEn: 'Theta Normae', x: 37, y: 43 }
      ],
      lines: [['gamma2-normae', 'delta-normae'], ['delta-normae', 'epsilon-normae'], ['epsilon-normae', 'zeta-normae'], ['zeta-normae', 'eta-normae'], ['eta-normae', 'theta-normae'], ['theta-normae', 'gamma2-normae']]
    },
    {
      id: 'octans',
      stars: [
        { id: 'nu-octantis', name: '南极座ν', nameEn: 'Nu Octantis', x: 50, y: 7 },
        { id: 'beta-octantis', name: '南极座β', nameEn: 'Beta Octantis', x: 74, y: 22 },
        { id: 'delta-octantis', name: '南极座δ', nameEn: 'Delta Octantis', x: 86, y: 41 },
        { id: 'theta-octantis', name: '南极座θ', nameEn: 'Theta Octantis', x: 68, y: 54 },
        { id: 'alpha-octantis', name: '南极座α', nameEn: 'Alpha Octantis', x: 45, y: 45 },
        { id: 'gamma-octantis', name: '南极座γ', nameEn: 'Gamma Octantis', x: 30, y: 30 },
        { id: 'epsilon-octantis', name: '南极座ε', nameEn: 'Epsilon Octantis', x: 19, y: 43 },
        { id: 'zeta-octantis', name: '南极座ζ', nameEn: 'Zeta Octantis', x: 29, y: 55 }
      ],
      lines: [['nu-octantis', 'beta-octantis'], ['beta-octantis', 'delta-octantis'], ['delta-octantis', 'theta-octantis'], ['theta-octantis', 'alpha-octantis'], ['alpha-octantis', 'gamma-octantis'], ['gamma-octantis', 'epsilon-octantis'], ['epsilon-octantis', 'zeta-octantis'], ['zeta-octantis', 'alpha-octantis']]
    },
    {
      id: 'pavo',
      stars: [
        { id: 'peacock', name: '孔雀十一', nameEn: 'Peacock', x: 52, y: 19, starId: 'peacock' },
        { id: 'beta-pavonis', name: '孔雀座β', nameEn: 'Beta Pavonis', x: 71, y: 12 },
        { id: 'gamma-pavonis', name: '孔雀座γ', nameEn: 'Gamma Pavonis', x: 82, y: 28 },
        { id: 'delta-pavonis', name: '孔雀座δ', nameEn: 'Delta Pavonis', x: 90, y: 44 },
        { id: 'epsilon-pavonis', name: '孔雀座ε', nameEn: 'Epsilon Pavonis', x: 77, y: 53 },
        { id: 'zeta-pavonis', name: '孔雀座ζ', nameEn: 'Zeta Pavonis', x: 63, y: 44 },
        { id: 'eta-pavonis', name: '孔雀座η', nameEn: 'Eta Pavonis', x: 43, y: 37 },
        { id: 'theta-pavonis', name: '孔雀座θ', nameEn: 'Theta Pavonis', x: 27, y: 31 },
        { id: 'iota-pavonis', name: '孔雀座ι', nameEn: 'Iota Pavonis', x: 17, y: 47 }
      ],
      lines: [['peacock', 'beta-pavonis'], ['peacock', 'gamma-pavonis'], ['gamma-pavonis', 'delta-pavonis'], ['delta-pavonis', 'epsilon-pavonis'], ['epsilon-pavonis', 'zeta-pavonis'], ['zeta-pavonis', 'peacock'], ['peacock', 'eta-pavonis'], ['eta-pavonis', 'theta-pavonis'], ['theta-pavonis', 'iota-pavonis'], ['iota-pavonis', 'eta-pavonis']]
    },
    {
      id: 'phoenix',
      stars: [
        { id: 'ankaa', name: '火鸟六', nameEn: 'Ankaa', x: 30, y: 14, starId: 'ankaa' },
        { id: 'beta-phoenicis', name: '凤凰座β', nameEn: 'Beta Phoenicis', x: 47, y: 24 },
        { id: 'gamma-phoenicis', name: '凤凰座γ', nameEn: 'Gamma Phoenicis', x: 61, y: 38 },
        { id: 'delta-phoenicis', name: '凤凰座δ', nameEn: 'Delta Phoenicis', x: 74, y: 49 },
        { id: 'epsilon-phoenicis', name: '凤凰座ε', nameEn: 'Epsilon Phoenicis', x: 60, y: 55 },
        { id: 'zeta-phoenicis', name: '凤凰座ζ', nameEn: 'Zeta Phoenicis', x: 42, y: 46 },
        { id: 'eta-phoenicis', name: '凤凰座η', nameEn: 'Eta Phoenicis', x: 26, y: 39 },
        { id: 'kappa-phoenicis', name: '凤凰座κ', nameEn: 'Kappa Phoenicis', x: 17, y: 24 },
        { id: 'mu-phoenicis', name: '凤凰座μ', nameEn: 'Mu Phoenicis', x: 19, y: 7 }
      ],
      lines: [['ankaa', 'beta-phoenicis'], ['beta-phoenicis', 'gamma-phoenicis'], ['gamma-phoenicis', 'delta-phoenicis'], ['delta-phoenicis', 'epsilon-phoenicis'], ['epsilon-phoenicis', 'zeta-phoenicis'], ['zeta-phoenicis', 'eta-phoenicis'], ['eta-phoenicis', 'ankaa'], ['ankaa', 'kappa-phoenicis'], ['kappa-phoenicis', 'mu-phoenicis'], ['mu-phoenicis', 'ankaa']]
    },
    {
      id: 'pictor',
      stars: [
        { id: 'alpha-pictoris', name: '绘架座α', nameEn: 'Alpha Pictoris', x: 40, y: 13 },
        { id: 'beta-pictoris', name: '绘架座β', nameEn: 'Beta Pictoris', x: 60, y: 20 },
        { id: 'gamma-pictoris', name: '绘架座γ', nameEn: 'Gamma Pictoris', x: 78, y: 34 },
        { id: 'delta-pictoris', name: '绘架座δ', nameEn: 'Delta Pictoris', x: 69, y: 48 },
        { id: 'epsilon-pictoris', name: '绘架座ε', nameEn: 'Epsilon Pictoris', x: 51, y: 55 },
        { id: 'zeta-pictoris', name: '绘架座ζ', nameEn: 'Zeta Pictoris', x: 30, y: 42 },
        { id: 'eta-pictoris', name: '绘架座η', nameEn: 'Eta Pictoris', x: 18, y: 29 }
      ],
      lines: [['alpha-pictoris', 'beta-pictoris'], ['beta-pictoris', 'gamma-pictoris'], ['gamma-pictoris', 'delta-pictoris'], ['delta-pictoris', 'epsilon-pictoris'], ['epsilon-pictoris', 'zeta-pictoris'], ['zeta-pictoris', 'alpha-pictoris'], ['alpha-pictoris', 'eta-pictoris']]
    },
    {
      id: 'pisces',
      stars: [
        { id: 'alpha-piscium', name: '双鱼座α', nameEn: 'Alpha Piscium', x: 13, y: 19 },
        { id: 'beta-piscium', name: '双鱼座β', nameEn: 'Beta Piscium', x: 24, y: 29 },
        { id: 'gamma-piscium', name: '双鱼座γ', nameEn: 'Gamma Piscium', x: 33, y: 21 },
        { id: 'delta-piscium', name: '双鱼座δ', nameEn: 'Delta Piscium', x: 37, y: 34 },
        { id: 'epsilon-piscium', name: '双鱼座ε', nameEn: 'Epsilon Piscium', x: 38, y: 46 },
        { id: 'zeta-piscium', name: '双鱼座ζ', nameEn: 'Zeta Piscium', x: 31, y: 54 },
        { id: 'eta-piscium', name: '双鱼座η', nameEn: 'Eta Piscium', x: 18, y: 48 },
        { id: 'psi1-piscium', name: '双鱼座ψ¹', nameEn: 'Psi1 Piscium', x: 46, y: 14 },
        { id: 'chi-piscium', name: '双鱼座χ', nameEn: 'Chi Piscium', x: 55, y: 25 },
        { id: 'phi-piscium', name: '双鱼座φ', nameEn: 'Phi Piscium', x: 60, y: 38 },
        { id: 'tau-piscium', name: '双鱼座τ', nameEn: 'Tau Piscium', x: 68, y: 49 },
        { id: 'lambda-piscium', name: '双鱼座λ', nameEn: 'Lambda Piscium', x: 82, y: 54 },
        { id: 'kappa-piscium', name: '双鱼座κ', nameEn: 'Kappa Piscium', x: 89, y: 42 },
        { id: 'iota-piscium', name: '双鱼座ι', nameEn: 'Iota Piscium', x: 79, y: 29 },
        { id: 'theta-piscium', name: '双鱼座θ', nameEn: 'Theta Piscium', x: 68, y: 16 }
      ],
      lines: [['alpha-piscium', 'beta-piscium'], ['beta-piscium', 'gamma-piscium'], ['gamma-piscium', 'delta-piscium'], ['delta-piscium', 'epsilon-piscium'], ['epsilon-piscium', 'zeta-piscium'], ['zeta-piscium', 'eta-piscium'], ['eta-piscium', 'alpha-piscium'], ['psi1-piscium', 'theta-piscium'], ['theta-piscium', 'iota-piscium'], ['iota-piscium', 'kappa-piscium'], ['kappa-piscium', 'lambda-piscium'], ['lambda-piscium', 'tau-piscium'], ['tau-piscium', 'phi-piscium'], ['phi-piscium', 'chi-piscium'], ['chi-piscium', 'psi1-piscium'], ['eta-piscium', 'phi-piscium']]
    },
    {
      id: 'piscis-austrinus',
      stars: [
        { id: 'fomalhaut', name: '北落师门', nameEn: 'Fomalhaut', x: 59, y: 30, starId: 'fomalhaut' },
        { id: 'beta-piscis-austrini', name: '南鱼座β', nameEn: 'Beta Piscis Austrini', x: 45, y: 18 },
        { id: 'gamma-piscis-austrini', name: '南鱼座γ', nameEn: 'Gamma Piscis Austrini', x: 31, y: 13 },
        { id: 'delta-piscis-austrini', name: '南鱼座δ', nameEn: 'Delta Piscis Austrini', x: 22, y: 25 },
        { id: 'epsilon-piscis-austrini', name: '南鱼座ε', nameEn: 'Epsilon Piscis Austrini', x: 16, y: 41 },
        { id: 'zeta-piscis-austrini', name: '南鱼座ζ', nameEn: 'Zeta Piscis Austrini', x: 28, y: 53 },
        { id: 'theta-piscis-austrini', name: '南鱼座θ', nameEn: 'Theta Piscis Austrini', x: 43, y: 55 },
        { id: 'eta-piscis-austrini', name: '南鱼座η', nameEn: 'Eta Piscis Austrini', x: 49, y: 45 },
        { id: 'lambda-piscis-austrini', name: '南鱼座λ', nameEn: 'Lambda Piscis Austrini', x: 81, y: 35 },
        { id: 'tau-piscis-austrini', name: '南鱼座τ', nameEn: 'Tau Piscis Austrini', x: 89, y: 21 }
      ],
      lines: [['gamma-piscis-austrini', 'beta-piscis-austrini'], ['beta-piscis-austrini', 'fomalhaut'], ['fomalhaut', 'delta-piscis-austrini'], ['delta-piscis-austrini', 'epsilon-piscis-austrini'], ['epsilon-piscis-austrini', 'zeta-piscis-austrini'], ['zeta-piscis-austrini', 'theta-piscis-austrini'], ['theta-piscis-austrini', 'eta-piscis-austrini'], ['eta-piscis-austrini', 'fomalhaut'], ['fomalhaut', 'lambda-piscis-austrini'], ['lambda-piscis-austrini', 'tau-piscis-austrini']]
    },
    {
      id: 'pyxis',
      stars: [
        { id: 'alpha-pyxidis', name: '罗盘座α', nameEn: 'Alpha Pyxidis', x: 40, y: 21 },
        { id: 'beta-pyxidis', name: '罗盘座β', nameEn: 'Beta Pyxidis', x: 58, y: 14 },
        { id: 'gamma-pyxidis', name: '罗盘座γ', nameEn: 'Gamma Pyxidis', x: 76, y: 27 },
        { id: 'delta-pyxidis', name: '罗盘座δ', nameEn: 'Delta Pyxidis', x: 68, y: 45 },
        { id: 'epsilon-pyxidis', name: '罗盘座ε', nameEn: 'Epsilon Pyxidis', x: 50, y: 53 },
        { id: 'zeta-pyxidis', name: '罗盘座ζ', nameEn: 'Zeta Pyxidis', x: 29, y: 42 }
      ],
      lines: [['alpha-pyxidis', 'beta-pyxidis'], ['beta-pyxidis', 'gamma-pyxidis'], ['gamma-pyxidis', 'delta-pyxidis'], ['delta-pyxidis', 'epsilon-pyxidis'], ['epsilon-pyxidis', 'zeta-pyxidis'], ['zeta-pyxidis', 'alpha-pyxidis'], ['alpha-pyxidis', 'delta-pyxidis']]
    },
    {
      id: 'reticulum',
      stars: [
        { id: 'alpha-reticuli', name: '网罟座α', nameEn: 'Alpha Reticuli', x: 28, y: 16 },
        { id: 'beta-reticuli', name: '网罟座β', nameEn: 'Beta Reticuli', x: 52, y: 10 },
        { id: 'gamma-reticuli', name: '网罟座γ', nameEn: 'Gamma Reticuli', x: 77, y: 23 },
        { id: 'delta-reticuli', name: '网罟座δ', nameEn: 'Delta Reticuli', x: 70, y: 41 },
        { id: 'epsilon-reticuli', name: '网罟座ε', nameEn: 'Epsilon Reticuli', x: 49, y: 54 },
        { id: 'zeta-reticuli', name: '网罟座ζ', nameEn: 'Zeta Reticuli', x: 26, y: 46 },
        { id: 'eta-reticuli', name: '网罟座η', nameEn: 'Eta Reticuli', x: 14, y: 31 }
      ],
      lines: [['alpha-reticuli', 'beta-reticuli'], ['beta-reticuli', 'gamma-reticuli'], ['gamma-reticuli', 'delta-reticuli'], ['delta-reticuli', 'epsilon-reticuli'], ['epsilon-reticuli', 'zeta-reticuli'], ['zeta-reticuli', 'eta-reticuli'], ['eta-reticuli', 'alpha-reticuli']]
    },
    {
      id: 'sagitta',
      stars: [
        { id: 'gamma-sagittae', name: '天箭座γ', nameEn: 'Gamma Sagittae', x: 56, y: 9 },
        { id: 'delta-sagittae', name: '天箭座δ', nameEn: 'Delta Sagittae', x: 69, y: 20 },
        { id: 'epsilon-sagittae', name: '天箭座ε', nameEn: 'Epsilon Sagittae', x: 81, y: 31 },
        { id: 'beta-sagittae', name: '天箭座β', nameEn: 'Beta Sagittae', x: 59, y: 30 },
        { id: 'alpha-sagittae', name: '天箭座α', nameEn: 'Alpha Sagittae', x: 48, y: 40 },
        { id: 'zeta-sagittae', name: '天箭座ζ', nameEn: 'Zeta Sagittae', x: 40, y: 52 }
      ],
      lines: [['gamma-sagittae', 'delta-sagittae'], ['delta-sagittae', 'epsilon-sagittae'], ['delta-sagittae', 'beta-sagittae'], ['beta-sagittae', 'alpha-sagittae'], ['alpha-sagittae', 'zeta-sagittae']]
    },
    {
      id: 'sculptor',
      stars: [
        { id: 'alpha-sculptoris', name: '玉夫座α', nameEn: 'Alpha Sculptoris', x: 28, y: 16 },
        { id: 'beta-sculptoris', name: '玉夫座β', nameEn: 'Beta Sculptoris', x: 47, y: 26 },
        { id: 'gamma-sculptoris', name: '玉夫座γ', nameEn: 'Gamma Sculptoris', x: 61, y: 39 },
        { id: 'delta-sculptoris', name: '玉夫座δ', nameEn: 'Delta Sculptoris', x: 73, y: 52 },
        { id: 'epsilon-sculptoris', name: '玉夫座ε', nameEn: 'Epsilon Sculptoris', x: 52, y: 55 },
        { id: 'zeta-sculptoris', name: '玉夫座ζ', nameEn: 'Zeta Sculptoris', x: 34, y: 45 },
        { id: 'eta-sculptoris', name: '玉夫座η', nameEn: 'Eta Sculptoris', x: 21, y: 33 },
        { id: 'theta-sculptoris', name: '玉夫座θ', nameEn: 'Theta Sculptoris', x: 12, y: 23 },
        { id: 'iota-sculptoris', name: '玉夫座ι', nameEn: 'Iota Sculptoris', x: 24, y: 7 },
        { id: 'kappa-sculptoris', name: '玉夫座κ', nameEn: 'Kappa Sculptoris', x: 43, y: 10 }
      ],
      lines: [['alpha-sculptoris', 'beta-sculptoris'], ['beta-sculptoris', 'gamma-sculptoris'], ['gamma-sculptoris', 'delta-sculptoris'], ['delta-sculptoris', 'epsilon-sculptoris'], ['epsilon-sculptoris', 'zeta-sculptoris'], ['zeta-sculptoris', 'alpha-sculptoris'], ['alpha-sculptoris', 'eta-sculptoris'], ['eta-sculptoris', 'theta-sculptoris'], ['alpha-sculptoris', 'iota-sculptoris'], ['iota-sculptoris', 'kappa-sculptoris'], ['kappa-sculptoris', 'alpha-sculptoris']]
    },
    {
      id: 'scutum',
      stars: [
        { id: 'alpha-scuti', name: '盾牌座α', nameEn: 'Alpha Scuti', x: 45, y: 13 },
        { id: 'beta-scuti', name: '盾牌座β', nameEn: 'Beta Scuti', x: 66, y: 21 },
        { id: 'gamma-scuti', name: '盾牌座γ', nameEn: 'Gamma Scuti', x: 79, y: 36 },
        { id: 'delta-scuti', name: '盾牌座δ', nameEn: 'Delta Scuti', x: 67, y: 50 },
        { id: 'epsilon-scuti', name: '盾牌座ε', nameEn: 'Epsilon Scuti', x: 49, y: 55 },
        { id: 'zeta-scuti', name: '盾牌座ζ', nameEn: 'Zeta Scuti', x: 30, y: 43 },
        { id: 'eta-scuti', name: '盾牌座η', nameEn: 'Eta Scuti', x: 20, y: 27 }
      ],
      lines: [['alpha-scuti', 'beta-scuti'], ['beta-scuti', 'gamma-scuti'], ['gamma-scuti', 'delta-scuti'], ['delta-scuti', 'epsilon-scuti'], ['epsilon-scuti', 'zeta-scuti'], ['zeta-scuti', 'alpha-scuti'], ['alpha-scuti', 'eta-scuti']]
    },
    {
      id: 'serpens',
      stars: [
        { id: 'beta-serpentis', name: '巨蛇座β', nameEn: 'Beta Serpentis', x: 15, y: 17 },
        { id: 'gamma-serpentis', name: '巨蛇座γ', nameEn: 'Gamma Serpentis', x: 28, y: 10 },
        { id: 'iota-serpentis', name: '巨蛇座ι', nameEn: 'Iota Serpentis', x: 36, y: 26 },
        { id: 'kappa-serpentis', name: '巨蛇座κ', nameEn: 'Kappa Serpentis', x: 42, y: 41 },
        { id: 'lambda-serpentis', name: '巨蛇座λ', nameEn: 'Lambda Serpentis', x: 52, y: 50 },
        { id: 'alpha-serpentis', name: '巨蛇座α', nameEn: 'Alpha Serpentis', x: 73, y: 13 },
        { id: 'eta-serpentis', name: '巨蛇座η', nameEn: 'Eta Serpentis', x: 84, y: 27 },
        { id: 'theta-serpentis', name: '巨蛇座θ', nameEn: 'Theta Serpentis', x: 92, y: 41 },
        { id: 'zeta-serpentis', name: '巨蛇座ζ', nameEn: 'Zeta Serpentis', x: 81, y: 54 },
        { id: 'epsilon-serpentis', name: '巨蛇座ε', nameEn: 'Epsilon Serpentis', x: 67, y: 48 },
        { id: 'delta-serpentis', name: '巨蛇座δ', nameEn: 'Delta Serpentis', x: 58, y: 36 },
        { id: 'mu-serpentis', name: '巨蛇座μ', nameEn: 'Mu Serpentis', x: 65, y: 23 }
      ],
      lines: [['beta-serpentis', 'gamma-serpentis'], ['gamma-serpentis', 'iota-serpentis'], ['iota-serpentis', 'kappa-serpentis'], ['kappa-serpentis', 'lambda-serpentis'], ['lambda-serpentis', 'beta-serpentis'], ['alpha-serpentis', 'eta-serpentis'], ['eta-serpentis', 'theta-serpentis'], ['theta-serpentis', 'zeta-serpentis'], ['zeta-serpentis', 'epsilon-serpentis'], ['epsilon-serpentis', 'delta-serpentis'], ['delta-serpentis', 'mu-serpentis'], ['mu-serpentis', 'alpha-serpentis']]
    },
    {
      id: 'sextans',
      stars: [
        { id: 'alpha-sextantis', name: '六分仪座α', nameEn: 'Alpha Sextantis', x: 24, y: 18 },
        { id: 'beta-sextantis', name: '六分仪座β', nameEn: 'Beta Sextantis', x: 41, y: 12 },
        { id: 'gamma-sextantis', name: '六分仪座γ', nameEn: 'Gamma Sextantis', x: 58, y: 24 },
        { id: 'delta-sextantis', name: '六分仪座δ', nameEn: 'Delta Sextantis', x: 74, y: 38 },
        { id: 'epsilon-sextantis', name: '六分仪座ε', nameEn: 'Epsilon Sextantis', x: 63, y: 51 },
        { id: 'zeta-sextantis', name: '六分仪座ζ', nameEn: 'Zeta Sextantis', x: 44, y: 54 },
        { id: 'eta-sextantis', name: '六分仪座η', nameEn: 'Eta Sextantis', x: 28, y: 42 }
      ],
      lines: [['alpha-sextantis', 'beta-sextantis'], ['beta-sextantis', 'gamma-sextantis'], ['gamma-sextantis', 'delta-sextantis'], ['delta-sextantis', 'epsilon-sextantis'], ['epsilon-sextantis', 'zeta-sextantis'], ['zeta-sextantis', 'eta-sextantis'], ['eta-sextantis', 'alpha-sextantis']]
    },
    {
      id: 'telescopium',
      stars: [
        { id: 'alpha-telescopii', name: '望远镜座α', nameEn: 'Alpha Telescopii', x: 25, y: 15 },
        { id: 'beta-telescopii', name: '望远镜座β', nameEn: 'Beta Telescopii', x: 43, y: 22 },
        { id: 'gamma-telescopii', name: '望远镜座γ', nameEn: 'Gamma Telescopii', x: 60, y: 35 },
        { id: 'delta-telescopii', name: '望远镜座δ', nameEn: 'Delta Telescopii', x: 76, y: 46 },
        { id: 'epsilon-telescopii', name: '望远镜座ε', nameEn: 'Epsilon Telescopii', x: 65, y: 55 },
        { id: 'zeta-telescopii', name: '望远镜座ζ', nameEn: 'Zeta Telescopii', x: 47, y: 47 },
        { id: 'eta-telescopii', name: '望远镜座η', nameEn: 'Eta Telescopii', x: 30, y: 38 },
        { id: 'iota-telescopii', name: '望远镜座ι', nameEn: 'Iota Telescopii', x: 17, y: 29 }
      ],
      lines: [['alpha-telescopii', 'beta-telescopii'], ['beta-telescopii', 'gamma-telescopii'], ['gamma-telescopii', 'delta-telescopii'], ['delta-telescopii', 'epsilon-telescopii'], ['epsilon-telescopii', 'zeta-telescopii'], ['zeta-telescopii', 'eta-telescopii'], ['eta-telescopii', 'alpha-telescopii'], ['alpha-telescopii', 'iota-telescopii']]
    },
    {
      id: 'triangulum',
      stars: [
        { id: 'alpha-trianguli', name: '三角座α', nameEn: 'Alpha Trianguli', x: 23, y: 15 },
        { id: 'beta-trianguli', name: '三角座β', nameEn: 'Beta Trianguli', x: 62, y: 9 },
        { id: 'gamma-trianguli', name: '三角座γ', nameEn: 'Gamma Trianguli', x: 73, y: 46 },
        { id: 'delta-trianguli', name: '三角座δ', nameEn: 'Delta Trianguli', x: 50, y: 32 },
        { id: 'epsilon-trianguli', name: '三角座ε', nameEn: 'Epsilon Trianguli', x: 35, y: 53 }
      ],
      lines: [['alpha-trianguli', 'beta-trianguli'], ['beta-trianguli', 'gamma-trianguli'], ['gamma-trianguli', 'alpha-trianguli'], ['gamma-trianguli', 'delta-trianguli'], ['delta-trianguli', 'alpha-trianguli'], ['delta-trianguli', 'epsilon-trianguli']]
    },
    {
      id: 'triangulum-australe',
      stars: [
        { id: 'atria', name: '三角形三', nameEn: 'Atria', x: 50, y: 51, starId: 'atria' },
        { id: 'beta-trianguli-australis', name: '三角形二', nameEn: 'Beta Trianguli Australis', x: 28, y: 14 },
        { id: 'gamma-trianguli-australis', name: '三角形一', nameEn: 'Gamma Trianguli Australis', x: 74, y: 13 }
      ],
      lines: [['atria', 'beta-trianguli-australis'], ['beta-trianguli-australis', 'gamma-trianguli-australis'], ['gamma-trianguli-australis', 'atria']]
    },
    {
      id: 'tucana',
      stars: [
        { id: 'alpha-tucanae', name: '杜父鱼座α', nameEn: 'Alpha Tucanae', x: 66, y: 14 },
        { id: 'beta-tucanae', name: '杜父鱼座β', nameEn: 'Beta Tucanae', x: 79, y: 28 },
        { id: 'gamma-tucanae', name: '杜父鱼座γ', nameEn: 'Gamma Tucanae', x: 89, y: 44 },
        { id: 'delta-tucanae', name: '杜父鱼座δ', nameEn: 'Delta Tucanae', x: 75, y: 55 },
        { id: 'epsilon-tucanae', name: '杜父鱼座ε', nameEn: 'Epsilon Tucanae', x: 56, y: 49 },
        { id: 'zeta-tucanae', name: '杜父鱼座ζ', nameEn: 'Zeta Tucanae', x: 42, y: 38 },
        { id: 'eta-tucanae', name: '杜父鱼座η', nameEn: 'Eta Tucanae', x: 29, y: 30 },
        { id: 'theta-tucanae', name: '杜父鱼座θ', nameEn: 'Theta Tucanae', x: 23, y: 17 },
        { id: 'iota-tucanae', name: '杜父鱼座ι', nameEn: 'Iota Tucanae', x: 35, y: 9 },
        { id: 'kappa-tucanae', name: '杜父鱼座κ', nameEn: 'Kappa Tucanae', x: 47, y: 19 },
        { id: 'lambda-tucanae', name: '杜父鱼座λ', nameEn: 'Lambda Tucanae', x: 58, y: 29 }
      ],
      lines: [['alpha-tucanae', 'beta-tucanae'], ['beta-tucanae', 'gamma-tucanae'], ['gamma-tucanae', 'delta-tucanae'], ['delta-tucanae', 'epsilon-tucanae'], ['epsilon-tucanae', 'zeta-tucanae'], ['zeta-tucanae', 'eta-tucanae'], ['eta-tucanae', 'theta-tucanae'], ['theta-tucanae', 'alpha-tucanae'], ['theta-tucanae', 'iota-tucanae'], ['alpha-tucanae', 'kappa-tucanae'], ['kappa-tucanae', 'zeta-tucanae'], ['kappa-tucanae', 'lambda-tucanae'], ['lambda-tucanae', 'alpha-tucanae']]
    },
    {
      id: 'volans',
      stars: [
        { id: 'beta-volantis', name: '飞鱼座β', nameEn: 'Beta Volantis', x: 67, y: 13 },
        { id: 'alpha-volantis', name: '飞鱼座α', nameEn: 'Alpha Volantis', x: 84, y: 28 },
        { id: 'gamma-volantis', name: '飞鱼座γ', nameEn: 'Gamma Volantis', x: 76, y: 43 },
        { id: 'delta-volantis', name: '飞鱼座δ', nameEn: 'Delta Volantis', x: 59, y: 54 },
        { id: 'epsilon-volantis', name: '飞鱼座ε', nameEn: 'Epsilon Volantis', x: 42, y: 47 },
        { id: 'zeta-volantis', name: '飞鱼座ζ', nameEn: 'Zeta Volantis', x: 27, y: 36 },
        { id: 'eta-volantis', name: '飞鱼座η', nameEn: 'Eta Volantis', x: 19, y: 23 },
        { id: 'theta-volantis', name: '飞鱼座θ', nameEn: 'Theta Volantis', x: 30, y: 10 },
        { id: 'iota-volantis', name: '飞鱼座ι', nameEn: 'Iota Volantis', x: 44, y: 25 }
      ],
      lines: [['beta-volantis', 'alpha-volantis'], ['alpha-volantis', 'gamma-volantis'], ['gamma-volantis', 'delta-volantis'], ['delta-volantis', 'epsilon-volantis'], ['epsilon-volantis', 'zeta-volantis'], ['zeta-volantis', 'eta-volantis'], ['eta-volantis', 'theta-volantis'], ['theta-volantis', 'alpha-volantis'], ['alpha-volantis', 'iota-volantis'], ['iota-volantis', 'zeta-volantis']]
    },
    {
      id: 'vulpecula',
      stars: [
        { id: 'alpha-vulpeculae', name: '狐狸座α', nameEn: 'Alpha Vulpeculae', x: 30, y: 28 },
        { id: 'beta-vulpeculae', name: '狐狸座β', nameEn: 'Beta Vulpeculae', x: 46, y: 17 },
        { id: 'gamma-vulpeculae', name: '狐狸座γ', nameEn: 'Gamma Vulpeculae', x: 62, y: 25 },
        { id: 'delta-vulpeculae', name: '狐狸座δ', nameEn: 'Delta Vulpeculae', x: 76, y: 40 },
        { id: 'epsilon-vulpeculae', name: '狐狸座ε', nameEn: 'Epsilon Vulpeculae', x: 89, y: 50 },
        { id: 'zeta-vulpeculae', name: '狐狸座ζ', nameEn: 'Zeta Vulpeculae', x: 74, y: 55 },
        { id: '13-vulpeculae', name: '狐狸座13', nameEn: '13 Vulpeculae', x: 55, y: 44 },
        { id: '15-vulpeculae', name: '狐狸座15', nameEn: '15 Vulpeculae', x: 40, y: 53 }
      ],
      lines: [['alpha-vulpeculae', 'beta-vulpeculae'], ['beta-vulpeculae', 'gamma-vulpeculae'], ['gamma-vulpeculae', 'delta-vulpeculae'], ['delta-vulpeculae', 'epsilon-vulpeculae'], ['epsilon-vulpeculae', 'zeta-vulpeculae'], ['zeta-vulpeculae', '13-vulpeculae'], ['13-vulpeculae', 'alpha-vulpeculae'], ['alpha-vulpeculae', '15-vulpeculae'], ['15-vulpeculae', '13-vulpeculae']]
    }
  ];
  const byId = new Map((C.constellations || []).map(item => [item.id, item]));
  diagrams.forEach(diagram => {
    const target = byId.get(diagram.id);
    if (target) { target.stars = diagram.stars; target.lines = diagram.lines; }
  });
})();
