/* LIZZSTAR 数据入口：主题文件先行加载，这里只负责聚合与版本信息。 */
window.LIZZSTAR_DATA = Object.assign({
  meta: {
    name: 'LIZZSTAR',
    version: 3,
    subtitle: '每一颗星，都有来处，也都以不同的形式熠熠生辉',
    subtitleEn: 'Every star has an origin, and every star shines in its own way'
  }
}, window.LIZZSTAR_CONTENT || {});
