/* 星语助记：可翻面的记忆卡与每日星愿，全部为真实可用的认星/概念口诀。 */
(() => {
  const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};
  C.mnemonics = [
    {
      id: 'm-find-polaris', topic: 'constellation', topicEn: 'Constellation',
      title: '北斗指极', titleEn: 'The Dipper points to Polaris',
      phrase: '斗口天枢连天璇，延长五倍见北极。', phraseEn: 'Join Dubhe to Merak at the bowl and extend five times to reach Polaris.',
      explain: '天枢与天璇是北斗斗口外侧的两颗星。把连线向斗口方向延长约五倍，就会遇到北极星；它靠近北天极，整夜几乎不动。',
      explainEn: 'Dubhe and Merak form the outer edge of the Dipper’s bowl. Extend that line about five times toward the opening to reach Polaris, which sits near the north celestial pole and barely moves.',
      linkType: 'star', linkId: 'polaris'
    },
    {
      id: 'm-arc-arcturus', topic: 'constellation', topicEn: 'Constellation',
      title: '弧线找大角', titleEn: 'Arc to Arcturus',
      phrase: '顺着斗柄画弧线，先遇大角后角宿。', phraseEn: 'Follow the handle’s arc: first Arcturus, then Spica.',
      explain: '沿北斗斗柄的自然弧线延长，会先遇到橙色的大角星（牧夫座），继续延伸则到蓝白色的角宿一（室女座）。这是春季最实用的认星口诀之一。',
      explainEn: 'Continue the natural arc of the Big Dipper’s handle to orange Arcturus in Boötes, then onward to blue-white Spica in Virgo—one of the most useful spring star-hopping rules.',
      linkType: 'star', linkId: 'arcturus'
    },
    {
      id: 'm-summer-triangle', topic: 'season', topicEn: 'Season',
      title: '夏季大三角', titleEn: 'The Summer Triangle',
      phrase: '织女、牛郎、天津四，三颗亮星撑起夏夜。', phraseEn: 'Vega, Altair and Deneb hold up the summer night.',
      explain: '织女星（天琴座）、牛郎星（天鹰座）与天津四（天鹅座）构成一个跨越银河的大三角。先认这三颗，再向周围扩展，夏季星空就不会迷路。',
      explainEn: 'Vega in Lyra, Altair in Aquila and Deneb in Cygnus form a large triangle across the Milky Way. Learn these three first, then expand outward—you will not get lost in the summer sky.',
      linkType: 'star', linkId: 'vega'
    },
    {
      id: 'm-winter-triangle', topic: 'season', topicEn: 'Season',
      title: '冬季大三角', titleEn: 'The Winter Triangle',
      phrase: '天狼、参宿四、南河三，三足鼎立。', phraseEn: 'Sirius, Betelgeuse and Procyon form a winter tripod.',
      explain: '天狼星（大犬座）、参宿四（猎户座）与南河三（小犬座）构成近似等边的冬季大三角。猎户座腰带三星是找到它们的关键路标。',
      explainEn: 'Sirius in Canis Major, Betelgeuse in Orion and Procyon in Canis Minor form a near-equilateral Winter Triangle. Orion’s belt is the key signpost.',
      linkType: 'star', linkId: 'sirius'
    },
    {
      id: 'm-orion-belt', topic: 'constellation', topicEn: 'Constellation',
      title: '猎户腰带', titleEn: 'Orion’s Belt',
      phrase: '三星一线是腰带，左上参宿四，右下参宿七。', phraseEn: 'Three stars in a line are the belt; Betelgeuse upper left, Rigel lower right.',
      explain: '猎户座腰带三星几乎等距排列。参宿四是橙红色的肩，参宿七是蓝白色的脚；沿腰带向东南延长可找到天狼星，向西北延长可找到金牛座。',
      explainEn: 'Orion’s belt stars are nearly evenly spaced. Orange Betelgeuse marks a shoulder and blue-white Rigel a foot; extend the belt southeast to Sirius or northwest to Taurus.',
      linkType: 'constellation', linkId: 'orion'
    },
    {
      id: 'm-southern-cross', topic: 'constellation', topicEn: 'Constellation',
      title: '南十字指南', titleEn: 'Crux points south',
      phrase: '十字长轴延四倍半，南天极就在那边。', phraseEn: 'Extend the Cross’s long axis about 4.5 times to approximate the south celestial pole.',
      explain: '南十字座的长轴从十字架一指向十字架二。把这条线延长约4.5倍，可近似找到南天极；它只是近似方法，不是精确导航。',
      explainEn: 'Crux’s long axis runs from Gacrux to Acrux. Extending it about 4.5 times approximates the south celestial pole—useful, but not precise navigation.',
      linkType: 'constellation', linkId: 'crux'
    },
    {
      id: 'm-star-color', topic: 'physics', topicEn: 'Physics',
      title: '颜色即温度', titleEn: 'Colour means temperature',
      phrase: '蓝白更热，橙红更冷；颜色不是心情，是温度。', phraseEn: 'Blue-white is hotter, orange-red cooler; colour is temperature, not mood.',
      explain: '恒星颜色由表面温度决定：高温星峰值波长偏短，看起来偏蓝白；低温星偏红。注意“更热”不等于“更亮”，亮度还取决于大小与距离。',
      explainEn: 'A star’s colour is set by surface temperature: hotter stars peak at shorter wavelengths and look blue-white, cooler stars look red. Hotter does not mean brighter—size and distance also matter.',
      linkType: 'term', linkId: 'blackbody'
    },
    {
      id: 'm-spectral-order', topic: 'physics', topicEn: 'Physics',
      title: '光谱顺序', titleEn: 'Spectral order',
      phrase: 'O B A F G K M：从热到冷，记住“Oh Be A Fine Girl/Guy, Kiss Me”。', phraseEn: 'O B A F G K M: hot to cool, “Oh Be A Fine Girl/Guy, Kiss Me”.',
      explain: '这是恒星光谱型从高温到低温的顺序。太阳是G型，天狼星是A型，参宿四是M型。顺序可用于快速判断温度与颜色。',
      explainEn: 'This is the spectral sequence from hot to cool. The Sun is G, Sirius is A, Betelgeuse is M. The order gives a quick read on temperature and colour.',
      linkType: 'term', linkId: 'spectral-type'
    },
    {
      id: 'm-magnitude', topic: 'physics', topicEn: 'Physics',
      title: '星等越小越亮', titleEn: 'Smaller magnitude, brighter star',
      phrase: '数值越小越亮，负号是“更亮”的勋章。', phraseEn: 'The smaller the number, the brighter the star; negative values are the brightest.',
      explain: '视星等每差5等，亮度相差100倍。天狼星−1.46等，北极星约2等，所以天狼星远比北极星亮。绝对星等则把天体放到10秒差距处比较。',
      explainEn: 'A five-magnitude difference means a factor of 100 in brightness. Sirius at −1.46 is far brighter than Polaris near 2. Absolute magnitude compares objects at 10 parsecs.',
      linkType: 'term', linkId: 'apparent-magnitude'
    },
    {
      id: 'm-parallax', topic: 'physics', topicEn: 'Physics',
      title: '视差测距', titleEn: 'Parallax distance',
      phrase: '视差越大，距离越近；距离秒差距等于视差角秒的倒数。', phraseEn: 'Larger parallax means closer; distance in parsecs is one over parallax in arcseconds.',
      explain: '地球绕太阳运动时，近处恒星相对背景产生微小位移。视差1角秒对应1秒差距，约3.26光年。这是几何测距的基石。',
      explainEn: 'As Earth orbits the Sun, nearby stars shift against the background. One arcsecond of parallax corresponds to one parsec, about 3.26 light-years—the foundation of geometric distance.',
      linkType: 'term', linkId: 'parallax'
    },
    {
      id: 'm-hr', topic: 'physics', topicEn: 'Physics',
      title: '赫罗图方向', titleEn: 'Reading the H–R diagram',
      phrase: '温度向左升温，光度向上变亮；主序是一条斜带。', phraseEn: 'Temperature increases to the left, luminosity upward; the main sequence is a diagonal band.',
      explain: '赫罗图横轴温度向左升高，纵轴光度向上增大。大多数恒星位于主序斜带；巨星在右上，白矮星在左下。',
      explainEn: 'On the H–R diagram temperature increases leftward and luminosity upward. Most stars lie on the main-sequence diagonal; giants sit upper right, white dwarfs lower left.',
      linkType: 'term', linkId: 'hr-diagram'
    },
    {
      id: 'm-moon-phases', topic: 'season', topicEn: 'Season',
      title: '月相口诀', titleEn: 'Moon phase rule',
      phrase: '上弦月傍晚在西，下弦月清晨在东。', phraseEn: 'First quarter is west in the evening; last quarter is east in the morning.',
      explain: '上弦月约在中午升起、傍晚位于南方高空、午夜落下；下弦月约在午夜升起、清晨位于南方。月相变化来自日月地几何关系，不是地球影子。',
      explainEn: 'The first quarter rises near noon, stands in the south at dusk and sets near midnight; the last quarter rises near midnight and stands south at dawn. Phases come from geometry, not Earth’s shadow.',
      linkType: 'term', linkId: 'lunar-phases'
    },
    {
      id: 'm-eclipse-safety', topic: 'physics', topicEn: 'Safety',
      title: '日食安全', titleEn: 'Solar eclipse safety',
      phrase: '滤光在前端，认证才安全；偏食全程不摘。', phraseEn: 'Filter on the front, certified for safety; never remove it during partial phases.',
      explain: '观察或拍摄太阳必须使用完好、认证的太阳滤光膜，并安装在镜头或望远镜前端。ND滤镜、墨镜、烟熏玻璃都不能替代；只有全食的食既到生光可短暂裸眼观看。',
      explainEn: 'Use an intact, certified solar filter mounted on the front of the lens or telescope. ND filters, sunglasses and smoked glass are not substitutes; only totality allows brief unaided viewing.',
      linkType: 'photo', linkId: 'solar-eclipse'
    },
    {
      id: 'm-deep-sky', topic: 'physics', topicEn: 'Physics',
      title: '深空叠加', titleEn: 'Deep-sky stacking',
      phrase: '单张看噪点，叠加看信号；校准帧是底稿。', phraseEn: 'One frame shows noise, stacking reveals signal; calibration frames are the foundation.',
      explain: '深空目标很暗，需要多张短曝对齐叠加提高信噪比。暗场、偏置与平场分别校正热噪声、读出偏置与光学不均，缺一不可。',
      explainEn: 'Deep-sky targets are faint and need many aligned frames to raise signal-to-noise. Darks, biases and flats correct thermal noise, readout offset and optical unevenness.',
      linkType: 'photo', linkId: 'deep-sky'
    },
    {
      id: 'm-meteor', topic: 'season', topicEn: 'Season',
      title: '流星雨辐射点', titleEn: 'Meteor radiant',
      phrase: '辐射点只是方向，不是流星的老家。', phraseEn: 'The radiant is a direction, not the meteor’s home.',
      explain: '流星雨由地球穿过彗星或小行星尘埃带产生。辐射点是轨迹反向延长汇聚的方向，不代表流星从那一颗星发出；视野越广，越容易看到。',
      explainEn: 'Showers occur when Earth crosses cometary or asteroidal dust. The radiant is where backward paths converge, not the source star; a wider field sees more meteors.',
      linkType: 'photo', linkId: 'meteor-shower'
    },
    {
      id: 'm-planet-vs-star', topic: 'physics', topicEn: 'Physics',
      title: '行星不闪', titleEn: 'Planets do not twinkle',
      phrase: '恒星闪烁，行星稳亮；因为行星是一个小圆面。', phraseEn: 'Stars twinkle, planets shine steadily—planets are small disks, not points.',
      explain: '恒星距离远，近似点光源，受大气湍流影响明显而闪烁；行星视直径较大，多个点相互平均，闪烁较弱。这是辨认行星的实用方法。',
      explainEn: 'Stars are effectively point sources and twinkle strongly in turbulent air; planets have small disks whose many points average out, so they twinkle less—a practical way to tell them apart.',
      linkType: 'photo', linkId: 'planets'
    }
  ];

  C.starWishes = [
    { id: 'w1', text: '愿你像北极星一样，不争最亮，却始终给人方向。', textEn: 'May you be like Polaris: not the brightest, but always a direction for others.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w2', text: '愿你走过的黑夜，都变成星光落在肩上。', textEn: 'May every dark night you cross turn into starlight resting on your shoulders.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w3', text: '你身体里的元素，曾在恒星内部发光；所以你本来就是宇宙的一部分。', textEn: 'The elements in your body once shone inside stars; you have always been part of the universe.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w4', text: '今晚找不到银河也没关系，先找到一颗愿意陪你抬头的星。', textEn: 'It is fine not to find the Milky Way tonight; first find one star willing to look up with you.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w5', text: '光走了很多年才到你眼里，你也值得被这样耐心地等待。', textEn: 'Light travelled for years to reach your eyes; you too deserve to be waited for with such patience.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w6', text: '愿你在自己的轨道上，不慌不忙地绕行、发光。', textEn: 'May you orbit and shine on your own path, unhurried.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w7', text: '宇宙没有义务温柔，但你可以选择温柔地看它。', textEn: 'The universe is not obliged to be gentle, but you may choose to look at it gently.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w8', text: '每一颗星都有来处，你的来处是无数次闪光。', textEn: 'Every star has an origin; yours is countless flashes of light.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w9', text: '愿你的好奇心，比黑夜更长。', textEn: 'May your curiosity outlast the night.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w10', text: '如果今天很难，就把自己当成一颗正在穿越尘埃云的年轻恒星。', textEn: 'If today is hard, think of yourself as a young star crossing a dusty cloud.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w11', text: '你看到的星光来自过去，但你抬头的那一刻，是完整的现在。', textEn: 'The starlight you see is from the past, but the moment you look up is a complete present.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' },
    { id: 'w12', text: '愿你既能读懂光谱，也能被月光打动。', textEn: 'May you understand a spectrum and still be moved by moonlight.', source: 'LIZZSTAR · 星语', sourceEn: 'LIZZSTAR · Star wish' }
  ];
})();
