/* ==========================================================
   内容渲染（新闻 / 文章详情 / 车型卡片）
   - 数据来源：content/news.json、content/models.json
   - 只需维护 JSON，页面自动按当前语言渲染
   ========================================================== */
(function () {
  'use strict';

  var LANGS = ['zh', 'en', 'ru', 'kk', 'ky', 'tg', 'tk', 'uz'];
  var lang = 'zh';

  function normalize(code) {
    return LANGS.indexOf(code) > -1 ? code : 'ru';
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

  function fmtDate(d) {
    return String(d || '').replace(/-/g, '.');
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

  var newsItems = null;
  var models = null;

  /* ---------- 首页新闻列表 ---------- */
  function renderHomeNews() {
    var box = document.getElementById('newsList');
    if (!box || !newsItems || !newsItems.length) return;
    box.innerHTML = newsItems.map(function (it) {
      return '<li><a href="article.html?slug=' + encodeURIComponent(it.slug) + '">' +
        '<time>' + esc(fmtDate(it.date)) + '</time>' +
        '<h3>' + esc(pick(it.title)) + '</h3>' +
        '<span class="news-arrow"></span></a></li>';
    }).join('');
  }

  /* ---------- 新闻列表页 ---------- */
  function renderNewsPage() {
    var box = document.getElementById('newsPageList');
    if (!box || !newsItems) return;
    var sorted = newsItems.slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });
    box.innerHTML = sorted.map(function (it) {
      return '<article class="np-item"><a href="article.html?slug=' + encodeURIComponent(it.slug) + '">' +
        '<div class="np-item-main">' +
        '<div class="np-item-meta"><span class="np-tag">' + esc(pick(it.category)) + '</span>' +
        '<time>' + esc(fmtDate(it.date)) + '</time></div>' +
        '<h3>' + esc(pick(it.title)) + '</h3>' +
        '<p>' + esc(pick(it.summary)) + '</p></div>' +
        '<span class="np-arrow"></span></a></article>';
    }).join('');
    var count = document.getElementById('newsCount');
    if (count) count.textContent = ('0' + sorted.length).slice(-2);
  }

  /* ---------- 文章详情页 ---------- */
  function renderArticle() {
    var root = document.getElementById('articleRoot');
    if (!root) return;

    var back = t('newsPage.back') || '返回新闻列表';
    var crumb = t('newsPage.crumb') || '新闻中心';

    if (!newsItems) return;

    var slug = '';
    try { slug = new URLSearchParams(location.search).get('slug') || ''; } catch (e) {}

    var it = null;
    for (var i = 0; i < newsItems.length; i++) {
      if (newsItems[i].slug === slug) { it = newsItems[i]; break; }
    }

    if (!it) {
      root.innerHTML = '<p class="np-crumb"><a href="index.html">' + esc(t('nav.home') || '首页') +
        '</a><i></i><a href="news.html">' + esc(crumb) + '</a></p>' +
        '<h1 class="art-title">' + esc(t('newsPage.heroTitle') || crumb) + '</h1>' +
        '<p class="np-empty">' + esc(t('newsPage.empty') || '未找到该文章。') + '</p>' +
        '<p class="art-foot"><a class="art-back" href="news.html">← ' + esc(back) + '</a></p>';
      document.title = (t('newsPage.title') || crumb);
      return;
    }

    var paras = it.body ? (it.body[lang] || it.body.ru || it.body.en || it.body.zh || []) : [];
    var bodyHtml = paras.map(function (p) {
      if (p && typeof p === 'object') return '<h3 class="art-h">' + esc(p.h || '') + '</h3>';
      return '<p>' + esc(p) + '</p>';
    }).join('');

    var galleryHtml = '';
    if (it.images && it.images.length) {
      galleryHtml = '<div class="art-gallery reveal">' + it.images.map(function (src, i) {
        return '<figure class="art-fig"><img loading="lazy" src="' + esc(src) +
          '" alt="' + esc(pick(it.title)) + ' ' + (i + 2) + '" /></figure>';
      }).join('') + '</div>';
    }

    root.innerHTML =
      '<p class="np-crumb"><a href="index.html">' + esc(t('nav.home') || '首页') +
      '</a><i></i><a href="news.html">' + esc(crumb) + '</a></p>' +
      '<h1 class="art-title">' + esc(pick(it.title)) + '</h1>' +
      '<div class="art-meta"><span class="np-tag">' + esc(pick(it.category)) + '</span>' +
      '<time>' + esc(fmtDate(it.date)) + '</time></div>' +
      (it.cover ? '<figure class="art-cover"><img src="' + esc(it.cover) + '" alt="' + esc(pick(it.title)) + '" /></figure>' : '') +
      '<div class="art-body">' + bodyHtml + '</div>' + galleryHtml +
      '<div class="art-foot"><a class="art-back" href="news.html">← ' + esc(back) + '</a>' +
      '<a class="art-contact" href="index.html#footer">' + esc(t('newsPage.contact') || '联系我们') + '</a></div>';

    document.title = pick(it.title) + ' | ' + (t('brand') || 'SAIJUN MOTOR');
  }

  /* ---------- 车型卡片（products.html） ---------- */
  function renderModels() {
    if (!models || !models.categories) return;
    document.querySelectorAll('[data-model]').forEach(function (card) {
      var m = models.categories[card.getAttribute('data-model')];
      if (!m) return;
      var body = card.querySelector('.p-cat-body');
      if (!body) return;

      var h2 = body.querySelector('h2');
      if (h2) h2.textContent = pick(m.name);

      var desc = body.querySelector('.p-cat-desc');
      if (desc) desc.textContent = pick(m.desc);

      var specs = body.querySelectorAll('.p-specs li');
      (m.specs || []).forEach(function (sp, i) {
        var li = specs[i];
        if (!li) return;
        var b = li.querySelector('b');
        var label = li.querySelector('span');
        if (b) {
          var unit = pick(sp.u);
          b.innerHTML = esc(pick(sp.v)) + (unit ? '<em>' + esc(unit) + '</em>' : '');
        }
        if (label) label.textContent = pick(sp.l);
      });

      var extras = body.querySelectorAll('.p-cat-extra > div');
      (m.extras || []).forEach(function (ex, i) {
        var div = extras[i];
        if (!div) return;
        var eh = div.querySelector('h3');
        var ep = div.querySelector('p');
        if (eh) eh.textContent = pick(ex.t);
        if (ep) ep.textContent = pick(ex.d);
      });

      var cta = body.querySelector('.p-link span:not(.gl-sweep)');
      if (cta) cta.textContent = pick(m.cta);
    });
  }

  /* ---------- 数据加载 ---------- */
  fetchJson('content/news.json').then(function (data) {
    newsItems = (data && data.items) || [];
    renderHomeNews();
    renderNewsPage();
    renderArticle();
  })['catch'](function () {});

  fetchJson('content/models.json').then(function (data) {
    models = data;
    renderModels();
  })['catch'](function () {});

  /* ---------- 语言切换 ---------- */
  document.addEventListener('qf:lang', function (e) {
    lang = normalize(e && e.detail);
    renderHomeNews();
    renderNewsPage();
    renderArticle();
    renderModels();
  });
})();
