/* LIZZSTAR 浪漫文库 1/2：群星名言与前六篇宇宙阅读。 */
(() => { const C = window.LIZZSTAR_CONTENT = window.LIZZSTAR_CONTENT || {};

C.quotes = (C.quotes || []).concat([
  { id: "q-wilde", text: "我们都生活在阴沟里，但仍有人仰望星空。", textEn: "We are all in the gutter, but some of us are looking at the stars.", author: "奥斯卡·王尔德", source: "《温德米尔夫人的扇子》", note: "把现实的局促与仰望的自由放在同一句话里。", noteEn: "Sets the constraints of daily life against the freedom of looking up." },
  { id: "q-kant", text: "有两样东西，我思考得越是深沉和持久，它们就越是使心灵充满常新而日增的惊奇和敬畏：我头顶的星空和我心中的道德律。", textEn: "Two things fill the mind with ever new and increasing admiration and awe: the starry heavens above me and the moral law within me.", author: "伊曼努尔·康德", source: "《实践理性批判》", note: "星空与道德律，一个是外在尺度，一个是内在尺度。", noteEn: "The starry sky and the moral law: one external scale, one internal." },
  { id: "q-sagan-starstuff", text: "我们由星尘构成。宇宙就在我们之中。", textEn: "We are made of star-stuff. The cosmos is within us.", author: "卡尔·萨根", source: "《宇宙》", note: "恒星核聚变制造的元素，最终成为我们的身体。", noteEn: "Elements forged in stars eventually became our bodies." },
  { id: "q-sagan-unknown", text: "在某个地方，有某种不可思议的事物正等待着被发现。", textEn: "Somewhere, something incredible is waiting to be known.", author: "卡尔·萨根", source: "《宇宙》相关演讲", note: "科学的好奇心，本质上是对未知的温柔期待。", noteEn: "Scientific curiosity is, at heart, a gentle expectation of the unknown." },
  { id: "q-sagan-love", text: "对于像我们这样渺小的生物而言，唯有爱，才能承受宇宙的浩瀚。", textEn: "For small creatures such as we the vastness is bearable only through love.", author: "卡尔·萨根", source: "《接触》", note: "尺度让人谦卑，情感让人继续抬头。", noteEn: "Scale humbles us; feeling keeps us looking up." },
  { id: "q-sagan-atoms", text: "我们DNA里的氮、牙齿里的钙、血液里的铁、苹果派里的碳，都曾在坍缩恒星内部被制造出来。", textEn: "The nitrogen in our DNA, the calcium in our teeth, the iron in our blood, the carbon in our apple pies were made in the interiors of collapsing stars.", author: "卡尔·萨根", source: "《宇宙》", note: "把人体元素与恒星演化连接起来的经典段落。", noteEn: "A classic passage linking body elements to stellar evolution." },
  { id: "q-sarah", text: "我如此深爱星辰，以至于不再惧怕黑夜。", textEn: "I have loved the stars too fondly to be fearful of the night.", author: "莎拉·威廉姆斯", source: "《老天文学家》", note: "浪漫不是无视黑暗，而是在黑暗中仍选择仰望。", noteEn: "Romance is not ignoring darkness but choosing to look up within it." },
  { id: "q-hawking-feet", text: "记住要仰望星空，不要低头看脚下。", textEn: "Remember to look up at the stars and not down at your feet.", author: "斯蒂芬·霍金", source: "公开演讲", note: "保持好奇，是面对宇宙最朴素也最勇敢的姿态。", noteEn: "Curiosity is the simplest and bravest response to the cosmos." },
  { id: "q-hawking-understand", text: "我们只是一颗普通恒星旁一颗普通行星上的高级灵长类，但我们能够理解宇宙。", textEn: "We are just an advanced breed of monkeys on a minor planet of a very average star. But we can understand the Universe.", author: "斯蒂芬·霍金", source: "公开演讲", note: "渺小与理解力并不矛盾。", noteEn: "Smallness and understanding are not contradictory." },
  { id: "q-quyuan", text: "遂古之初，谁传道之？", textEn: "At the very beginning of antiquity, who passed down the way of it?", author: "屈原", source: "《天问》", note: "中国文学中最早的宇宙追问之一。", noteEn: "One of the earliest cosmological questions in Chinese literature." },
  { id: "q-zhang", text: "江畔何人初见月？江月何年初照人？", textEn: "Who by the river first saw the moon? In what year did the river moon first shine on people?", author: "张若虚", source: "《春江花月夜》", note: "把时间尺度放进个人生命之中。", noteEn: "Places cosmic timescales inside a personal life." },
  { id: "q-su", text: "寄蜉蝣于天地，渺沧海之一粟。", textEn: "We lodge like mayflies between heaven and earth, a grain in the vast sea.", author: "苏轼", source: "《赤壁赋》", note: "承认渺小，并不妨碍继续热爱。", noteEn: "Acknowledging smallness does not prevent love." },
  { id: "q-du", text: "星垂平野阔，月涌大江流。", textEn: "Stars hang low over the broad plain; the moon surges with the great river.", author: "杜甫", source: "《旅夜书怀》", note: "星空与大地在同一幅画面里展开。", noteEn: "Stars and land unfold in a single image." },
  { id: "q-li", text: "危楼高百尺，手可摘星辰。", textEn: "The tower rises a hundred feet; my hand could pluck the stars.", author: "李白", source: "《夜宿山寺》", note: "夸张的想象，来自真实的仰望经验。", noteEn: "Hyperbolic imagination grounded in real experience of looking up." },
  { id: "q-nineteen", text: "迢迢牵牛星，皎皎河汉女。", textEn: "Far away the Cowherd star; bright and clear the Weaver Girl of the Milky Way.", author: "佚名", source: "《古诗十九首》", note: "牵牛与织女的意象，把银河写成一条可望难即的河。", noteEn: "The Cowherd and Weaver images turn the Milky Way into a river that can be seen but not crossed." },
  { id: "q-wangbo", text: "天高地迥，觉宇宙之无穷。", textEn: "Sky high and earth far, one feels the infinity of the universe.", author: "王勃", source: "《滕王阁序》", note: "登高所见，触发对无穷的直觉。", noteEn: "A high vantage point evokes an intuition of infinity." },
  { id: "q-caocao", text: "星汉灿烂，若出其里。", textEn: "The starry River shines, as if rising from within it.", author: "曹操", source: "《观沧海》", note: "把银河的璀璨放进大海的胸襟。", noteEn: "Places the Milky Way's brilliance inside the embrace of the sea." }
]);

C.articles = (C.articles || []).concat([
  {
    id: "sirius",
    kicker: "冬季的第一声问候",
    kickerEn: "The first greeting of winter",
    title: "天狼星：最亮的那颗，也有自己的伴星",
    titleEn: "Sirius: the brightest star has a companion of its own",
    readingTime: "5 分钟",
    readingTimeEn: "5 min",
    paragraphs: [
      "冬天傍晚，抬头看向东南方，你很难错过天狼星。它比周围所有恒星都亮，闪烁时还会闪出蓝白与暖色的细碎光点。古人称它“灼热者”，因为它曾在盛夏与太阳一同升起；今天我们知道，那只是恒星与太阳的相对位置变化。",
      "天狼星距离我们约8.6光年，是最近的恒星邻居之一。它并不是一颗孤单的星，而是一个双星系统。主星天狼A是一颗年轻的蓝白主序星，伴星天狼B则是一颗白矮星：它的质量接近太阳，体积却只有地球大小。",
      "白矮星是恒星演化的终点之一。天狼B曾经比天狼A更重，也更早走完主序阶段，在红巨星阶段抛掉外层，留下高温而致密的核心。它提醒我们：夜空中的亮度排序，并不等于演化年龄的排序。",
      "在古埃及，天狼星的偕日升与尼罗河泛滥相连；在中国，它被称为天狼，常出现在边塞诗与战争意象里。同一颗星，被不同文明写进了不同的故事。了解这些故事，并不妨碍我们同时记住它8.6光年的真实距离。",
      "下次再看到天狼星，可以试着用肉眼分辨它的颜色：它偏蓝白，而不是红色。它的闪烁主要是地球大气湍流造成的，不是恒星本身在“眨眼”。"
    ],
    paragraphsEn: [
      "On a winter evening, look southeast and you can hardly miss Sirius. It outshines every nearby star and twinkles with blue-white and warm flecks. Ancient people called it 'the scorching one' because it rose with the Sun in high summer; today we know this is only a change in relative position.",
      "Sirius lies about 8.6 light-years away, one of our nearest stellar neighbours. It is not a lone star but a binary. Sirius A is a young blue-white main-sequence star, while Sirius B is a white dwarf: nearly a solar mass compressed into an Earth-sized volume.",
      "White dwarfs are one endpoint of stellar evolution. Sirius B was once heavier than Sirius A and left the main sequence earlier, shedding its envelope as a red giant and leaving a hot, dense core. It reminds us that apparent brightness does not rank evolutionary age.",
      "In ancient Egypt, Sirius's heliacal rising was tied to the Nile flood; in China it was Tianlang, appearing in frontier poetry and images of war. One star, many stories. Learning them does not prevent us from also remembering its true distance of 8.6 light-years.",
      "Next time you see Sirius, try to note its colour: blue-white, not red. Its twinkling comes mainly from atmospheric turbulence, not from the star itself 'blinking'."
    ],
    factNote: "天狼星是双星系统；天狼B为白矮星。视亮度−1.46，距离约8.6光年。",
    factNoteEn: "Sirius is a binary; Sirius B is a white dwarf. Apparent magnitude −1.46, distance about 8.6 light-years.",
    cultureNote: "古埃及与中国的天狼星叙事属于不同文化体系，不能互相替代，也不应混同于占星判断。",
    cultureNoteEn: "Egyptian and Chinese Sirius traditions are distinct cultural systems; they do not replace one another and are not astrological claims.",
    relatedStarIds: ["sirius"],
    sources: ["IAU", "Hubble", "SIMBAD"]
  },
  {
    id: "cowherd-weaver",
    kicker: "银河两岸的两个人",
    kickerEn: "Two people across the Milky Way",
    title: "牛郎织女：一条银河，两种尺度",
    titleEn: "The Cowherd and Weaver: one Milky Way, two scales",
    readingTime: "6 分钟",
    readingTimeEn: "6 min",
    paragraphs: [
      "夏天的银河从东北向西南横跨天空。织女星在天琴座，牛郎星在天鹰座，中间隔着一条由无数恒星与尘埃组成的银河。中国传说把他们写成被天河分隔的夫妻，每年七夕鹊桥相会。",
      "从天文角度看，织女星距离约25光年，牛郎星约16.7光年，两者相隔约16光年。它们并不是一对物理双星，也不会在七夕靠近。传说里的“相会”，是文化时间，不是天体运动。",
      "但传说并非毫无根据的想象。银河确实是一条由恒星、气体和尘埃构成的盘状结构，我们从内部看它，便成了一条横贯天空的光带。牛郎织女的故事，把这条遥远的结构写成了可以理解的人间情感。",
      "织女星是一颗快速自转的A型主序星，牛郎星自转更快，赤道明显鼓起。它们都在银河系内，却各自沿着不同的运动方向绕银心运行。仰望它们时，我们同时看到了恒星的物理与人类的情感投射。",
      "浪漫与准确并不冲突。你可以在七夕讲这个故事，也可以在另一天用星图找到这两颗星，告诉身边的人：它们相距十六光年，但我们的想象可以让它们在一座鹊桥上相遇。"
    ],
    paragraphsEn: [
      "In summer the Milky Way crosses the sky from northeast to southwest. Vega lies in Lyra, Altair in Aquila, separated by a band of countless stars and dust. Chinese legend makes them a couple divided by the Heavenly River, meeting once a year on Qixi.",
      "Astronomically, Vega is about 25 light-years away and Altair about 16.7, separated by roughly 16 light-years. They are not a physical binary and do not approach each other on Qixi. The legendary meeting is cultural time, not celestial motion.",
      "Yet the legend is not groundless imagination. The Milky Way is indeed a disk of stars, gas and dust; seen from inside, it becomes a band across the sky. The Cowherd and Weaver story turns that distant structure into understandable human feeling.",
      "Vega is a rapidly rotating A-type star; Altair spins even faster, its equator visibly bulging. Both are in the Milky Way but orbit its centre on different paths. Looking up, we see stellar physics and human projection at once.",
      "Romance and accuracy need not conflict. Tell the story on Qixi, and on another night use a sky map to find both stars and explain: they are sixteen light-years apart, but imagination can build them a bridge."
    ],
    factNote: "织女星与牛郎星不是物理双星，相距约16光年；七夕相会属于文化叙事。",
    factNoteEn: "Vega and Altair are not a physical binary and lie about 16 light-years apart; the Qixi meeting is cultural narrative.",
    cultureNote: "牛郎织女故事在东亚有多个版本，细节因地区和时代而异；本文采用最常见的七夕叙事。",
    cultureNoteEn: "The Cowherd and Weaver story has many East Asian versions that vary by region and era; this article uses the most familiar Qixi telling.",
    relatedStarIds: ["vega", "altair"],
    sources: ["《古诗十九首》", "IAU", "Gaia DR3"]
  },
  {
    id: "betelgeuse",
    kicker: "一颗会变暗的红超巨星",
    kickerEn: "A red supergiant that dims",
    title: "参宿四：当猎户的肩膀暗下来",
    titleEn: "Betelgeuse: when Orion's shoulder dims",
    readingTime: "5 分钟",
    readingTimeEn: "5 min",
    paragraphs: [
      "猎户座是冬季最容易辨认的星座之一。右上角的参宿四呈橙红色，与左下角的蓝白参宿七形成鲜明对比。2019年底到2020年初，参宿四明显变暗，甚至肉眼也能看出它与往年不同。",
      "这次变暗并不是超新星爆发。观测与模型表明，恒星抛出的尘埃在视线方向遮挡了部分星光，加上恒星本身的脉动变化，共同造成了“大暗化事件”。它是一次珍贵的恒星大气实验。",
      "参宿四是红超巨星，半径可达太阳的数百倍。如果把它放在太阳系中心，它的表面可能延伸到火星轨道附近。这样的恒星已经离开主序，正在燃烧更重的元素，生命进入倒计时。",
      "天文学家预计它会在未来数十万年内发生超新星爆发。这个时间对恒星很短，对人类却极其漫长。届时它会在夜空中非常明亮，但距离约五百多光年，不会对地球造成直接危害。",
      "参宿四教会我们的，不只是“恒星会爆炸”，更是“恒星会变化”。夜空不是一张静止的照片，而是一部正在播放的纪录片，只是帧率慢得需要几代人的观测才能看清。"
    ],
    paragraphsEn: [
      "Orion is one of the easiest winter constellations. Orange-red Betelgeuse at the upper right contrasts with blue-white Rigel at the lower left. From late 2019 into 2020, Betelgeuse dimmed markedly, visibly different even to the naked eye.",
      "The event was not a supernova. Observations and models indicate that dust ejected by the star blocked some light along our line of sight, together with the star's own pulsation. It was a precious experiment in stellar atmospheres.",
      "Betelgeuse is a red supergiant hundreds of solar radii across. Placed at the centre of the Solar System, its surface could reach near Mars's orbit. Such a star has left the main sequence, is burning heavier elements and is living on borrowed time.",
      "Astronomers expect a supernova within the next few hundred thousand years—brief for a star, immense for humans. It would be brilliant in our sky but, at roughly five hundred light-years, would not directly harm Earth.",
      "Betelgeuse teaches us not only that stars explode but that stars change. The night sky is not a still photograph but a documentary playing at a frame rate so slow that generations of observation are needed to see it."
    ],
    factNote: "2019–2020年的大暗化主要由尘埃遮挡与恒星脉动共同造成，并非超新星爆发。",
    factNoteEn: "The 2019–2020 Great Dimming was caused mainly by dust obscuration and pulsation, not a supernova.",
    cultureNote: "参宿四在中国属于参宿；其颜色变化在古代天象记录中也有讨论，但不可直接等同于现代光谱观测。",
    cultureNoteEn: "Betelgeuse belongs to the Shen mansion in China; colour changes appear in ancient records but are not equivalent to modern spectroscopy.",
    relatedStarIds: ["betelgeuse", "rigel"],
    sources: ["ESO", "Hubble", "NASA"]
  },
  {
    id: "polaris",
    kicker: "不是最亮，却最可靠",
    kickerEn: "Not the brightest, but the steadiest",
    title: "北极星：夜空中的方向感",
    titleEn: "Polaris: a sense of direction in the night",
    readingTime: "5 分钟",
    readingTimeEn: "5 min",
    paragraphs: [
      "在北半球，找到北极星几乎是所有认星教程的第一课。它并不耀眼，视星等约2等，但因为它靠近北天极，整夜几乎不动，成为最可靠的方向标志。",
      "寻找方法很简单：找到北斗七星斗口的天枢与天璇，把两星连线向斗口方向延长约五倍，就会遇到北极星。它位于小熊座尾端，也是小熊座最亮的星。",
      "北极星并不是“永远不动”。地球自转轴会因岁差缓慢摆动，周期约2.6万年。今天的北极星在几千年前并不是北极星，未来也会换人。古代航海者依靠它，是因为在一个人的生命尺度内，它足够稳定。",
      "北极星还是一颗造父变星，亮度有约4天的小周期变化；它实际是一个多星系统。也就是说，这个“方向感”的象征，本身也在轻微脉动，只是肉眼很难察觉。",
      "北极星的故事提醒我们：稳定往往是相对的。它不是天空的中心，也不是最亮的星，但在人类需要方向的时候，它恰好站在那里。"
    ],
    paragraphsEn: [
      "In the northern hemisphere, finding Polaris is almost the first lesson in stargazing. It is not brilliant—about second magnitude—but because it lies near the north celestial pole, it barely moves through the night and is the most reliable direction marker.",
      "The method is simple: find Dubhe and Merak at the Big Dipper's bowl, extend the line about five times toward the bowl's opening, and you reach Polaris at the tip of Ursa Minor's tail.",
      "Polaris is not truly motionless. Earth's axis precesses over about 26,000 years. The star we call Polaris today was not the pole star a few thousand years ago and will be replaced in the future. Ancient navigators relied on it because it was stable within a human lifetime.",
      "Polaris is also a Cepheid variable with a small four-day cycle and is actually a multiple system. The symbol of direction itself gently pulsates, though the eye barely notices.",
      "Polaris reminds us that stability is relative. It is not the centre of the sky or the brightest star, but when humans needed a direction, it happened to be there."
    ],
    factNote: "北极星靠近北天极，视星等约1.98；它是一颗造父变星，也是多星系统。",
    factNoteEn: "Polaris lies near the north celestial pole at about magnitude 1.98; it is a Cepheid and a multiple system.",
    cultureNote: "中国古代称北极星附近为勾陈、紫微垣；不同朝代对应的“极星”并不完全相同。",
    cultureNoteEn: "Chinese astronomy associated the pole region with Gouchen and the Purple Forbidden enclosure; the 'pole star' was not identical across dynasties.",
    relatedStarIds: ["polaris", "dubhe"],
    sources: ["IAU", "SIMBAD", "NASA"]
  },
  {
    id: "pleiades",
    kicker: "一小团蓝色的年轻星",
    kickerEn: "A small blue gathering of young stars",
    title: "昴星团：肉眼能数出几颗？",
    titleEn: "The Pleiades: how many can you count?",
    readingTime: "5 分钟",
    readingTimeEn: "5 min",
    paragraphs: [
      "秋冬夜晚，金牛座肩部有一小团密集的蓝色星，这就是昴星团（M45）。视力好的人在黑暗天空下能数出六到七颗，因此它常被称为“七姐妹”。",
      "昴星团是一个疏散星团，年龄约一亿年，成员星大多年轻、炽热、呈蓝白色。它们诞生于同一片分子云，如今仍 loosely 聚在一起，并照亮周围的反射星云。",
      "中国古代把昴星团称为昴宿，是二十八宿之一；日本称为“昴”，汽车品牌 Subaru 的标志就是这组星。希腊神话则把它写成泰坦阿特拉斯的七个女儿。",
      "用双筒望远镜观察昴星团，会比肉眼看到更多成员，并注意到周围淡蓝色的雾状光。那是星际尘埃反射星光，不是星团本身的发光气体。",
      "昴星团适合作为第一次深空观察的目标：它明亮、容易找到，又能让你体验“看得更多”的乐趣。它不要求昂贵设备，只需要一个晴朗、黑暗的夜晚。"
    ],
    paragraphsEn: [
      "On autumn and winter nights, a small knot of blue stars sits on Taurus's shoulder: the Pleiades, M45. Under dark skies, good eyes can count six or seven, hence the name 'Seven Sisters'.",
      "The Pleiades is an open cluster about a hundred million years old. Most members are young, hot and blue-white. Born in the same molecular cloud, they still move together loosely and illuminate surrounding reflection nebulosity.",
      "In China the Pleiades is the Mao mansion, one of the twenty-eight; in Japan it is Subaru, whose star pattern appears in the car brand's logo. Greek myth calls them the seven daughters of Atlas.",
      "Through binoculars you will see more members than with the naked eye and notice a faint blue haze around them. That is interstellar dust reflecting starlight, not glowing gas from the cluster itself.",
      "The Pleiades is an ideal first deep-sky target: bright, easy to find and capable of showing you 'more than you expected'. It needs no expensive equipment, only a clear dark night."
    ],
    factNote: "昴星团M45是疏散星团，年龄约1亿年，距离约444光年；周围蓝色雾状光为反射星云。",
    factNoteEn: "M45 is an open cluster about 100 million years old at roughly 444 light-years; the blue haze is reflection nebulosity.",
    cultureNote: "昴宿在中国二十八宿、日本昴星团文化与希腊七姐妹神话中各有不同含义，应分别理解。",
    cultureNoteEn: "The Pleiades carries different meanings in the Chinese mansions, Japanese Subaru tradition and Greek Seven Sisters myth and should be understood separately.",
    relatedStarIds: ["aldebaran", "elnath"],
    sources: ["IAU", "NASA", "SIMBAD"]
  },
  {
    id: "milky-way",
    kicker: "我们住在一条光带里",
    kickerEn: "We live inside a band of light",
    title: "银河：从神话之河到旋涡星系",
    titleEn: "The Milky Way: from mythic river to spiral galaxy",
    readingTime: "6 分钟",
    readingTimeEn: "6 min",
    paragraphs: [
      "在没有光害的地方，夜空会出现一条横跨天穹的乳白色光带。中国称它为银河、天河；希腊神话把它解释为赫拉洒出的乳汁。它看起来像云，却不是云。",
      "银河是我们从内部看到的银河系盘面。太阳位于距银心约2.6万光年的猎户臂附近，盘面中密集的恒星、气体与尘埃沿着银道面分布，于是从地球看就成了环绕天空的光带。",
      "银河系是一个棒旋星系，直径约十万光年。它并不静止：太阳以约每秒220公里的速度绕银心运行，完成一圈需要约2.3亿年。我们此刻的位置，只是漫长轨道上的一个瞬间。",
      "银河中的暗带不是“空洞”，而是浓密的星际尘埃遮挡了后方星光。红外观测可以穿透部分尘埃，让我们看到被遮住的恒星与银心区域。",
      "银河把科学尺度与人类叙事放在同一条光带上。你可以用望远镜看它的星团与星云，也可以只是躺着看它，想起那些把它写成河、写成桥、写成思念的人。"
    ],
    paragraphsEn: [
      "Away from light pollution, a milky band crosses the sky. In China it is the Silver River or Heavenly River; Greek myth explains it as milk spilled by Hera. It looks like cloud but is not cloud.",
      "The Milky Way is our inside view of the Galactic disk. The Sun sits about 26,000 light-years from the centre near the Orion Arm, while dense stars, gas and dust lie along the Galactic plane, forming a band around the sky.",
      "The Galaxy is a barred spiral about a hundred thousand light-years across. It is not static: the Sun orbits the centre at roughly 220 km/s, taking about 230 million years per revolution. Our present position is one instant on a long track.",
      "The dark lanes in the Milky Way are not empty holes but dense interstellar dust blocking starlight behind it. Infrared observations penetrate some of this dust and reveal hidden stars and the Galactic centre.",
      "The Milky Way places scientific scale and human narrative on the same band of light. You can observe its clusters and nebulae through a telescope, or simply lie back and remember those who wrote it as a river, a bridge or a longing."
    ],
    factNote: "银河系为棒旋星系，太阳距银心约2.6万光年，绕行周期约2.3亿年。",
    factNoteEn: "The Milky Way is a barred spiral; the Sun lies about 26,000 light-years from the centre with an orbital period near 230 million years.",
    cultureNote: "“银河”“天河”“Milky Way”是不同文化对同一现象的名称，背后的神话体系彼此独立。",
    cultureNoteEn: "Silver River, Heavenly River and Milky Way are names from different cultures for the same phenomenon, with independent mythic systems.",
    relatedStarIds: ["deneb", "altair", "vega"],
    sources: ["ESA Gaia", "NASA", "IAU"]
  }
]);
})();
