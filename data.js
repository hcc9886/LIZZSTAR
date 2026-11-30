/* LIZZSTAR 数据入口：主题文件先行加载，这里只负责聚合与版本信息。 */
(() => {
  const content = window.LIZZSTAR_CONTENT || {};
  const narrative = new Map((content.deepSky || []).map(item => [String(item.id).toUpperCase(), item]));
  const deepSky = (content.deepSkyObjects || []).map(item => ({
    ...(narrative.get(String(item.id).toUpperCase()) || {}),
    ...item
  }));
  const existingIds = new Set(deepSky.map(item => String(item.id).toUpperCase()));
  content.deepSky = [
    ...(content.deepSky || []).filter(item => !existingIds.has(String(item.id).toUpperCase())),
    ...deepSky
  ];
  window.LIZZSTAR_DATA = Object.assign({
    meta: {
      name: 'LIZZSTAR',
      version: 4,
      subtitle: '每一颗星，都有来处，也都以不同的形式熠熠生辉',
      subtitleEn: 'Every star has an origin, and every star shines in its own way'
    }
  }, content);
})();
