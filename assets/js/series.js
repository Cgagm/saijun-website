/* ==========================================================
   车型系列页卡片（trailer-series.html）
   - 数据来源：content/series.json（版式）+ content/catalog.json（名称）
   - 只需维护 JSON，卡片自动按当前语言渲染
   ========================================================== */
(function () {
  'use strict';

  var LANGS = ['zh', 'en', 'ru', 'kk', 'ky', 'tg', 'tk', 'uz'];
  var lang = 'zh';

  function normalize(code) {
    return LANGS.indexOf(code) > -1 ? code : 'zh';
  }
  try { lang = normalize(localStorage.getItem('qf_lang') || 'zh'); } catch (e) {}

  function pick(val) {
    if (val == null) return '';
    if (typeof val === 'string') return val;
    return val[lang] || val.ru || val.en || val.zh || '';
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function t(key) {
    return window.QF_t ? window.QF_t(key) : '';
  }

  function fetchJson(url) {
    return fetch(url, { cache: 'no-store' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  var catalog = null;
  var series = null;

  function renderGroup(elId, cards, models) {
    var box = document.getElementById(elId);
    if (!box || !cards) return;
    box.innerHTML = cards.map(function (cfg, i) {
      var m = models[cfg.id] || {};
      var name = pick(m.name);
      var cover = cfg.cover || m.cover || '';
      var dims = cfg.dims ? '<p class="bx-model-dim">' + esc(cfg.dims).replace(/\n/g, '<br>') + '</p>' : '';
      return '<a class="bx-model" href="model.html?type=trailer&amp;id=' + encodeURIComponent(cfg.id) + '">' +
        '<div class="bx-model-shot"><img src="' + esc(cover) + '" alt="' + esc(name) + '" loading="lazy" /></div>' +
        '<div class="bx-model-body">' +
        '<b>' + ('0' + (i + 1)).slice(-2) + '</b>' +
        '<h3>' + esc(name) + '</h3>' +
        '<em>' + esc(cfg.subtitle || '') + '</em>' + dims +
        '<span class="bx-model-more"><span>' + esc(t('bizPage.viewDetail') || '查看详情') + '</span><i></i></span>' +
        '</div></a>';
    }).join('');
  }

  function render() {
    if (!catalog || !series) return;
    var cat = catalog.categories && catalog.categories.trailer;
    if (!cat) return;
    var models = {};
    (cat.models || []).forEach(function (m) { models[m.id] = m; });
    var cfg = series.trailer || {};
    renderGroup('trailerMainGrid', cfg.main, models);
    renderGroup('trailerExportGrid', cfg['export'], models);
  }

  Promise.all([fetchJson('content/catalog.json?v=20261208'), fetchJson('content/series.json?v=20261208')])
    .then(function (res) {
      catalog = res[0];
      series = res[1];
      render();
    })
    ['catch'](function () {});

  document.addEventListener('qf:lang', function (e) {
    lang = normalize(e && e.detail);
    render();
  });
})();
