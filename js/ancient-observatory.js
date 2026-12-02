/* 钦天监夜值：历史星占叙事模拟 + 现代天文学对照；不是占卜或预测。 */
window.LIZZ_ANCIENT = (() => {
  'use strict';
  const choose = (zh, en) => LIZZ.choose(zh, en);
  const esc = value => LIZZ.escapeHTML(value);
  const OMENS = [
    {
      id: 'ziwei',
      title: ['紫微星（帝星）色暗', 'The Ziwei star (Polaris) dims'],
      observation: ['北极附近的帝星亮度不如往常，色略带赤。钦天监需避开低空薄云，反复比对前后记录，才能判断是否真的变暗。', 'The emperor star near the pole looks dimmer than usual, with a reddish tinge. The observatory must avoid low cloud and compare repeated records before concluding that it has really faded.'],
      omen: ['帝星象征君主。色暗被视为君德有亏、朝政失序的警讯，近臣应当进谏、修省。', 'The emperor star stands for the ruler. Dimming was read as a warning about the ruler’s virtue or court disorder, prompting remonstrance and self-examination.'],
      modern: ['北极星是一颗造父变星，亮度本就有微小周期变化；低空大气消光、薄云、光害与观测者视力也会让它看起来变暗。它不会预示人事。', 'Polaris is a Cepheid variable with a small periodic brightness change; low-altitude extinction, thin cloud, skyglow and eyesight can also make it look dimmer. It does not foretell human affairs.'],
      source: ['《史记·天官书》《晋书·天文志》等传统星占文献；具体解释因时代与学派而异。', 'Traditional astrological works such as the Shiji “Book of Heavenly Offices” and the Jinshu “Treatise on Astronomy”; interpretations vary by period and school.']
    },
    {
      id: 'yinghuo',
      title: ['荧惑守心', 'Mars stations at Antares'],
      observation: ['火星在心宿二附近停留并逆行，赤色醒目。古代观测者会连续记录它的位置与颜色变化。', 'Mars lingers and retrogrades near Antares, its red colour conspicuous. Ancient observers tracked its position and colour night after night.'],
      omen: ['荧惑被视为罚星，心宿象征明堂。荧惑守心常被解释为兵灾、君主不安或朝局变动。', 'Mars was seen as a star of punishment and the Heart mansion as the Hall of Light. Mars stationing there was often read as war, royal anxiety or court upheaval.'],
      modern: ['火星逆行是地球与火星相对公转造成的视运动；心宿二只是视线邻近。两者相距遥远，没有任何物理机制会影响人间。', 'Martian retrograde is an apparent motion caused by Earth and Mars orbiting the Sun; Antares is merely nearby along the line of sight. They are far apart and cannot influence human affairs.'],
      source: ['《史记·天官书》《汉书·天文志》等；荧惑守心是传统星占中最著名的凶兆之一。', 'Shiji “Book of Heavenly Offices”, Hanshu “Treatise on Astronomy” and related works; Mars at Antares is among the best-known traditional omens.']
    },
    {
      id: 'moon-mao',
      title: ['月犯昴宿', 'The Moon approaches the Pleiades'],
      observation: ['月球从昴宿星团附近经过，甚至掩食其中一颗亮星。月相与云况会影响可见性。', 'The Moon passes near the Pleiades and may occult one of its bright stars; phase and cloud affect visibility.'],
      omen: ['昴宿常与边事、外族、刑罚相连。月犯昴被解释为边境、外交或刑狱将有变动。', 'The Mao mansion was linked with border affairs, foreign peoples and punishment. The Moon approaching it signalled changes in frontiers, diplomacy or justice.'],
      modern: ['月球轨道与昴宿方向接近；掩星是视线巧合，可用于测量月球轨道和恒星位置。它不预示战争或外交。', 'The lunar orbit happens to pass near the Pleiades; occultations are line-of-sight events useful for measuring the lunar orbit and stellar positions. They do not predict war or diplomacy.'],
      source: ['《晋书·天文志》《开元占经》等传统星占材料；昴宿的象征意义随朝代变化。', 'Traditional materials such as the Jinshu “Treatise on Astronomy” and the Kaiyuan Zhanjing; the symbolism of the Mao mansion changed across dynasties.']
    },
    {
      id: 'comet',
      title: ['彗星犯紫微', 'A comet enters the Ziwei enclosure'],
      observation: ['一颗彗星出现在北天紫微垣附近，彗尾背向太阳。古代记录会注明颜色、长度与停留天数。', 'A comet appears near the northern Ziwei enclosure with its tail away from the Sun. Historical records noted colour, length and how many nights it remained.'],
      omen: ['彗星被视为除旧布新之象。进入紫微垣常被解释为朝廷大变、兵丧或改元的警讯。', 'Comets were read as signs of sweeping away the old. Entering the Ziwei enclosure was often interpreted as major court change, war, mourning or dynastic renewal.'],
      modern: ['彗星是由冰与尘埃组成的小天体，靠近太阳时升华形成彗发与彗尾；轨道可以计算和预测。它没有预兆功能。', 'Comets are small icy and dusty bodies; near the Sun they sublimate into a coma and tail, and their orbits can be calculated and predicted. They have no prophetic function.'],
      source: ['《史记·天官书》《晋书·天文志》及历代彗星记录；古人常把彗星与政治变动并记。', 'Shiji and Jinshu astronomical treatises and dynastic comet records; comets were often recorded alongside political events.']
    },
    {
      id: 'five',
      title: ['五星连珠', 'The five planets gather'],
      observation: ['金、木、水、火、土五颗行星在黄道附近相近，形成视觉上的聚集。它们并非真正排成一条直线。', 'Mercury, Venus, Mars, Jupiter and Saturn appear close together near the ecliptic. They are not truly aligned in a straight line.'],
      omen: ['五星聚舍被视作祥瑞，常与圣王出现、改朝换代或大赦相连。', 'A gathering of the five planets was treated as an auspicious sign, often linked to a sage ruler, dynastic change or amnesty.'],
      modern: ['行星都沿黄道附近运行，视觉聚集并不罕见；它们实际相距数亿公里。引力影响主要作用于太阳系天体，不会决定人间吉凶。', 'Planets travel near the ecliptic, so visual gatherings are not rare; in reality they are hundreds of millions of kilometres apart. Their gravity shapes Solar System bodies, not human fortunes.'],
      source: ['《史记·天官书》及历代天文志；五星聚舍的解释与政治语境紧密相关。', 'Shiji “Book of Heavenly Offices” and dynastic astronomical treatises; interpretations were tightly bound to political context.']
    },
    {
      id: 'eclipse',
      title: ['天狗食日', 'A solar eclipse'],
      observation: ['日面被月影逐渐遮住，白昼变暗，气温下降。古代钦天监需精确记录初亏、食甚与复圆。', 'The Sun is gradually covered by the Moon, daylight fades and temperature drops. The observatory recorded first contact, maximum and last contact.'],
      omen: ['日食被解释为君权受侵、上天示警。朝廷举行救日仪式，史官把日食与政事并列记录。', 'A solar eclipse was read as an assault on royal authority or a warning from Heaven. Courts held rites to “rescue the Sun”, and historians recorded eclipses alongside political events.'],
      modern: ['日食由日、月、地三者共线造成，沙罗周期可以预测。观测必须使用安装在前端、认证且完好的太阳滤光，绝不能裸眼直视。', 'Solar eclipses occur when the Sun, Moon and Earth align, and the Saros cycle makes them predictable. Observe only with a certified, undamaged front-mounted solar filter; never look at the Sun directly.'],
      source: ['《汉书·天文志》等历代日食记录；中国古代有连续而系统的日食观测。', 'Hanshu “Treatise on Astronomy” and other dynastic eclipse records; China has a long, systematic record of solar eclipses.']
    },
    {
      id: 'guest-star',
      title: ['客星出紫微', 'A guest star in the Ziwei enclosure'],
      observation: ['紫微垣附近出现一颗原先星图上没有的亮星，数周至数月后消失。古代称之为“客星”，并记录它的颜色、位置与停留时间。', 'A bright star not on the existing charts appears near the Ziwei enclosure and fades over weeks or months. Historical observers called it a “guest star” and recorded its colour, position and duration.'],
      omen: ['客星被视为非常之变。出现在紫微垣附近，常与朝廷重大变故、君主安危或改元相连；占辞会随颜色和位置变化。', 'A guest star was treated as an extraordinary change. Near the Ziwei enclosure it was often linked to major court upheaval, the ruler’s safety or a change of era, with readings varying by colour and position.'],
      modern: ['“客星”可能是新星、超新星、彗星或变星。1054 年的天关客星对应超新星 SN 1054 与今天的蟹状星云，但它不在紫微垣；现代天文学用光谱和光变曲线分类，而不是占辞。', 'A “guest star” could be a nova, supernova, comet or variable star. The 1054 guest star corresponds to supernova SN 1054 and today’s Crab Nebula, though it was not in the Ziwei enclosure; modern astronomy classifies such events by spectra and light curves, not omens.'],
      source: ['《宋史·天文志》《宋会要》等历代客星记录；1054 年客星是中国古代最著名的超新星记录之一。', 'Dynastic records such as the Songshi “Treatise on Astronomy” and Song Huiyao; the 1054 guest star is one of China’s best-known supernova records.']
    },
    {
      id: 'venus-day',
      title: ['太白昼见', 'Venus visible in daylight'],
      observation: ['金星在白天也能被找到：当它离太阳足够远、天空通透时，可在建筑阴影中避开太阳方向观测。古代记录其位置、颜色与持续时间。', 'Venus can be found in daylight when it is far enough from the Sun and the sky is transparent, observing from shade and away from the Sun. Historical records noted its position, colour and duration.'],
      omen: ['太白主兵象。太白昼见常被解释为强臣、兵革将起或君权受侵，是传统星占中备受关注的反常天象。', 'Venus was associated with military affairs. Daylight visibility was often read as a powerful minister, impending war or an assault on royal authority, making it a closely watched anomaly.'],
      modern: ['金星足够亮时确实可在白天看到，关键是离日角、大气透明度与避开直射阳光；绝不能把望远镜对准太阳方向。它与人间政治没有因果关系。', 'Venus is genuinely visible in daylight when its elongation, atmospheric transparency and shielding from direct sunlight allow it. It has no causal link to politics.'],
      source: ['《史记·天官书》《晋书·天文志》等太白占辞；古代对金星昼见的记录与军事、朝政语境紧密相连。', 'Venus omen texts in the Shiji “Book of Heavenly Offices” and Jinshu “Treatise on Astronomy”; records were closely tied to military and court contexts.']
    },
    {
      id: 'moon-antares',
      title: ['月掩心宿', 'The Moon occults Antares'],
      observation: ['月球从心宿二（天蝎座α）前方经过并短暂遮挡它。掩食发生在月球运行路径与恒星方向重合时。', 'The Moon passes in front of Antares (Alpha Scorpii) and briefly occults it when the lunar path aligns with the star.'],
      omen: ['心宿象征明堂与天王。月掩心宿常被解释为君主、将相或礼制将有变动，是传统星占中的重大征兆。', 'The Heart mansion stood for the Hall of Light and the heavenly king. Lunar occultation of Antares was often read as change for the ruler, ministers or ritual order.'],
      modern: ['月掩星是月球视运动造成的视线遮挡，可用于测量月球边缘地形与恒星位置；心宿二本身不会因被遮挡而改变。', 'A lunar occultation is a line-of-sight event caused by the Moon’s apparent motion, useful for measuring lunar limb topography and stellar positions; Antares itself is unchanged.'],
      source: ['《晋书·天文志》《开元占经》等月占材料；心宿在传统星官中具有核心象征地位。', 'Lunar omen materials such as the Jinshu “Treatise on Astronomy” and Kaiyuan Zhanjing; the Heart mansion held a central symbolic place in traditional astronomy.']
    },
    {
      id: 'meteor',
      title: ['流星贯斗', 'A meteor crosses the Dipper'],
      observation: ['一颗亮流星划过北斗附近，持续不过数秒。古代记录会注明颜色、方向与是否有声。', 'A bright meteor crosses near the Big Dipper for only a few seconds. Historical records noted colour, direction and whether it made a sound.'],
      omen: ['流星被视为天使或兵事使者。贯斗常被解释为战争、使者或朝廷变故将至。', 'Meteors were seen as heavenly envoys or omens of war. Crossing the Dipper was often read as approaching conflict, messengers or court change.'],
      modern: ['流星是尘埃或小块岩石高速进入大气发光；辐射点和偶发流星可用观测统计。它是大气现象，不是预兆。', 'Meteors are dust or small rocky bodies heating up in the atmosphere. Radiants and sporadic rates can be studied statistically; they are atmospheric phenomena, not omens.'],
      source: ['《史记·天官书》及历代天文志中的流星记录；颜色与方向常被赋予象征意义。', 'Shiji and dynastic astronomical treatises record meteors; colour and direction were often given symbolic meaning.']
    }
  ];

  let selected = 0;
  let seeded = false;

  function dateLabel() {
    return new Intl.DateTimeFormat(LIZZ.language === 'en' ? 'en-GB' : 'zh-CN', { dateStyle: 'medium' }).format(new Date());
  }

  function memorial(item) {
    return `<header class="ancient-memorial-head"><div><span>${choose('钦天监奏报', 'MEMORIAL OF THE IMPERIAL OBSERVATORY')}</span><time datetime="${new Date().toISOString().slice(0, 10)}">${esc(dateLabel())}</time></div><span class="ancient-seal" aria-hidden="true">${choose('钦天监印', 'SEAL')}</span><h4>${esc(choose(...item.title))}</h4></header>
      <div class="ancient-grid">
        <section><h5>${choose('天象实录', 'Observation')}</h5><p>${esc(choose(...item.observation))}</p></section>
        <section><h5>${choose('古义', 'Historical reading')}</h5><p>${esc(choose(...item.omen))}</p><span class="ancient-tag">${choose('传统星占叙事', 'Traditional astrological narrative')}</span></section>
        <section><h5>${choose('今解', 'Modern explanation')}</h5><p>${esc(choose(...item.modern))}</p></section>
      </div>
      <footer><strong>${choose('史料线索', 'Sources')}</strong> ${esc(choose(...item.source))}</footer>`;
  }

  function render() {
    const controls = document.getElementById('ancient-omens');
    const output = document.getElementById('ancient-memorial');
    if (!controls || !output) return;
    if (!seeded) {
      selected = Math.floor(Date.now() / 86400000) % OMENS.length;
      seeded = true;
    }
    controls.innerHTML = OMENS.map((item, index) => `<button class="ancient-omen ${index === selected ? 'active' : ''}" type="button" data-ancient-omen="${index}" aria-pressed="${index === selected}">${esc(choose(...item.title))}</button>`).join('');
    output.innerHTML = memorial(OMENS[selected]);
  }

  function init() {
    const controls = document.getElementById('ancient-omens');
    if (!controls || controls.dataset.bound) return;
    controls.dataset.bound = 'true';
    controls.addEventListener('click', event => {
      const button = event.target.closest('[data-ancient-omen]');
      if (!button) return;
      selected = Number(button.dataset.ancientOmen);
      render();
    });
    document.getElementById('ancient-random')?.addEventListener('click', () => {
      selected = (selected + 1 + Math.floor(Math.random() * (OMENS.length - 1))) % OMENS.length;
      render();
    });
    render();
  }

  const api = { init, render, omens: OMENS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  return api;
})();
