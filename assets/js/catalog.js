/* ==========================================================
   车型系列页 / 车型详情页
   - 数据来源：content/catalog.json
   - 支持中 / 英 / 俄，其他语言回退俄语
   ========================================================== */
(function () {
  'use strict';

  var LANGS = ['zh', 'en', 'ru'];
  var lang = 'zh';
  function normalize(code) { return LANGS.indexOf(code) > -1 ? code : 'ru'; }
  try { lang = normalize(localStorage.getItem('qf_lang') || 'zh'); } catch (e) {}

  function pick(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang] || v.ru || v.en || v.zh || '';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function t(key) { return window.QF_t ? window.QF_t(key) : ''; }
  function fetchJson(url) {
    return fetch(url, { cache: 'no-store' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  var SVG = {
    trailer:
      '<svg class="md-veh" viewBox="0 0 640 230" fill="none" aria-hidden="true">' +
      '<g stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">' +
      '<rect x="46" y="44" width="420" height="104" rx="4" fill="rgba(61,155,255,.08)"/>' +
      '<path d="M70 44v104M94 44v104M118 44v104M142 44v104M166 44v104M190 44v104M214 44v104M238 44v104M262 44v104M286 44v104M310 44v104M334 44v104M358 44v104M382 44v104M406 44v104M430 44v104" opacity=".38"/>' +
      '<path d="M28 168h500M46 148h420"/>' +
      '<path d="M530 118v50M514 168h32" opacity=".65"/>' +
      '<circle cx="150" cy="188" r="23"/><circle cx="320" cy="188" r="23"/><circle cx="490" cy="188" r="23"/>' +
      '</g><g fill="currentColor" opacity=".85"><circle cx="150" cy="188" r="7"/><circle cx="320" cy="188" r="7"/><circle cx="490" cy="188" r="7"/></g></svg>',
    tractor:
      '<svg class="md-veh" viewBox="0 0 640 230" fill="none" aria-hidden="true">' +
      '<g stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">' +
      '<path d="M44 150V92l40-32h78l52 44v46z" fill="rgba(61,155,255,.08)"/>' +
      '<path d="M92 96h52l34 30H92z" opacity=".55"/>' +
      '<path d="M214 118h300v34H214z"/>' +
      '<path d="M214 150h300M498 96h34v54h-34" opacity=".5"/>' +
      '<path d="M44 150h470" opacity=".7"/>' +
      '<circle cx="132" cy="186" r="26"/><circle cx="430" cy="186" r="26"/><circle cx="518" cy="186" r="26"/>' +
      '</g><g fill="currentColor" opacity=".85"><circle cx="132" cy="186" r="8"/><circle cx="430" cy="186" r="8"/><circle cx="518" cy="186" r="8"/></g>' +
      '<g stroke="currentColor" stroke-width="1.6" opacity=".45"><path d="M240 54h120M240 72h96M240 90h72"/></g></svg>'
  };

  var data = null;

  /* ---------- 系列页：车型卡片 ---------- */
  function cardHtml(m, type, i) {
    var visual = m.cover
      ? '<img class="md-cover" src="' + esc(m.cover) + '" alt="' + esc(pick(m.name)) + '" loading="lazy">'
      : '<span class="md-photo">' + esc(t('bizPage.imgPlaceholder')) + '</span>' + SVG[type];
    return '<article class="md-card" style="animation-delay:' + (i * 70) + 'ms">' +
      '<a href="model.html?type=' + type + '&id=' + encodeURIComponent(m.id) + '">' +
      '<div class="md-visual' + (m.cover ? ' has-photo' : '') + '">' +
      '<span class="md-no">' + ('0' + (i + 1)).slice(-2) + '</span>' +
      visual +
      '<i class="md-scan"></i><i class="md-lines"></i>' +
      '</div>' +
      '<div class="md-info">' +
      '<p class="md-tag">' + esc(pick(m.tag)) + '</p>' +
      '<h3>' + esc(pick(m.name)) + '</h3>' +
      '<p class="md-brief">' + esc(pick(m.brief)) + '</p>' +
      '<span class="md-more">' + esc(t('bizPage.viewDetail')) + '<i></i></span>' +
      '</div></a></article>';
  }

  function renderGrids() {
    if (!data) return;
    [['trailerGrid', 'trailer'], ['tractorGrid', 'tractor']].forEach(function (pair) {
      var box = document.getElementById(pair[0]);
      if (!box) return;
      var cat = data.categories[pair[1]];
      if (!cat || !cat.models) return;
      var all = cat.models;
      var limit = parseInt(box.getAttribute('data-limit'), 10) || 0;
      var hasMore = limit > 0 && all.length > limit;
      var html = function (list) {
        return list.map(function (m, i) { return cardHtml(m, pair[1], i); }).join('');
      };
      box.innerHTML = html(hasMore ? all.slice(0, limit) : all);

      var moreRow = pair[0] === 'trailerGrid' ? document.getElementById('trailerMore') : null;
      if (moreRow) {
        moreRow.hidden = !hasMore;
        if (hasMore) {
          var btn = moreRow.querySelector('button');
          if (btn && !btn.dataset.bound) {
            btn.dataset.bound = '1';
            btn.addEventListener('click', function () {
              box.innerHTML = html(all);
              moreRow.hidden = true;
            });
          }
        }
      }
    });
  }

  /* ---------- 系列页：集装箱配置表 ---------- */
  function renderContainerConfig() {
    var box = document.getElementById('containerConfig');
    if (!box || !data) return;
    var cfg = data.categories && data.categories.trailer && data.categories.trailer.containerConfig;
    if (!cfg) { box.innerHTML = ''; return; }

    var head = '<div class="bx-head cfg-head"><div>' +
      '<p class="bx-en">CONFIGURATIONS</p>' +
      '<h2 class="bx-h2">' + esc(pick(cfg.title)) + '</h2></div>' +
      '<p class="bx-sub">' + esc(pick(cfg.lead)) + '</p></div>';

    var thead = '<thead><tr>' + (cfg.columns || []).map(function (c, i) {
      return '<th' + (i === 0 ? ' class="cfg-k"' : '') + '>' + esc(pick(c)) + '</th>';
    }).join('') + '</tr></thead>';

    var tbody = '<tbody>' + (cfg.rows || []).map(function (r) {
      return '<tr><th scope="row" class="cfg-k">' + esc(pick(r.k)) + '</th>' +
        (r.v || []).map(function (v) { return '<td>' + esc(pick(v)) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody>';

    var custom = '';
    if (cfg.customize) {
      custom = '<aside class="cfg-custom">' +
        '<p class="cfg-custom-en">' + esc(pick(cfg.customize.label)) + '</p>' +
        '<h3>' + esc(pick(cfg.customize.title)) + '</h3>' +
        '<ol>' + (cfg.customize.items || []).map(function (it) { return '<li>' + esc(pick(it)) + '</li>'; }).join('') + '</ol>' +
        '</aside>';
    }

    box.innerHTML = head +
      '<div class="cfg-layout">' +
      '<div class="cfg-table-wrap"><table class="cfg-table">' + thead + tbody + '</table></div>' +
      custom +
      '</div>' +
      (cfg.note ? '<p class="cfg-note">' + esc(pick(cfg.note)) + '</p>' : '');
  }

  /* ---------- 详情页 ---------- */
  var SHOW_MODEL_VIDEO = false; // 车辆视频暂未上线，设为 true 即可恢复视频区
  function mediaHtml() {
    var videoPh = '<div class="mv-ph"><span class="mv-play"></span><span>' + esc(t('bizPage.videoPlaceholder')) + '</span></div>';
    return '<div class="mv-frame">' +
      '<div class="mv-pane on" data-pane="video">' + videoPh + '</div>' +
      '</div>';
  }

  function renderModel() {
    var root = document.getElementById('modelRoot');
    if (!root || !data) return;

    var params = new URLSearchParams(location.search);
    var type = params.get('type') === 'tractor' ? 'tractor' : 'trailer';
    var id = params.get('id') || '';
    var cat = data.categories[type];
    var idx = -1;
    if (cat && cat.models) {
      for (var i = 0; i < cat.models.length; i++) {
        if (cat.models[i].id === id) { idx = i; break; }
      }
    }
    if (idx < 0) {
      root.innerHTML = '<div class="wrap bx-notice"><p>' + esc(t('bizPage.modelNotFound') || t('newsPage.empty')) + '</p>' +
        '<a class="bx-btn ghost" href="' + (type === 'tractor' ? 'tractor-series.html' : 'trailer-series.html') + '">' +
        esc(t('bizPage.backProducts')) + '</a></div>';
      return;
    }

    var m = cat.models[idx];
    var seriesTitle = t(type === 'trailer' ? 'bizPage.trailerTitle' : 'bizPage.tractorTitle');
    var backHref = type === 'trailer' ? 'trailer-series.html' : 'tractor-series.html';

    var specs = (m.specs || []).map(function (s) {
      return '<div class="mv-spec-row"><span>' + esc(pick(s.k)) + '</span><b>' + esc(pick(s.v)) + '</b></div>';
    }).join('');

    var highlights = (m.highlights || []).map(function (h) {
      return '<li>' + esc(pick(h)) + '</li>';
    }).join('');

    var galleryNames = t('bizPage.galleryItems') || [];
    var gallery = '';
    if (m.gallery && m.gallery.length) {
      gallery = m.gallery.map(function (src, i) {
        return '<div class="mv-shot has-photo"><img src="' + esc(src) + '" alt="' + esc(pick(m.name)) + ' ' + (i + 1) + '" loading="lazy"></div>';
      }).join('');
    } else {
      gallery = [0, 1, 2, 3].map(function (i) {
        var label = galleryNames[i] || '';
        return '<div class="mv-shot"><span>' + esc(label) + '</span><em>' + esc(t('bizPage.imgPlaceholder')) + '</em></div>';
      }).join('');
    }

    var specBlock = specs
      ? '<h2 class="mv-sub">' + esc(t('bizPage.specs')) + '</h2><div class="mv-specs">' + specs + '</div>'
      : '';
    var hlBlock = highlights
      ? '<h2 class="mv-sub"' + (specs ? ' style="margin-top:44px"' : '') + '>' + esc(t('bizPage.highlights')) + '</h2>' +
        '<ul class="mv-highlights">' + highlights + '</ul>'
      : '';

    root.innerHTML =
      '<section class="mv-hero"><div class="wrap">' +
      '<p class="np-crumb"><a href="index.html">' + esc(t('nav.home') || '') + '</a><i></i>' +
      '<a href="' + backHref + '">' + esc(seriesTitle) + '</a><i></i><em>' + esc(pick(m.name)) + '</em></p>' +
      '<div class="mv-top"><div>' +
      '<p class="bx-en">' + esc(t(type === 'trailer' ? 'bizPage.trailerEn' : 'bizPage.tractorEn')) + '</p>' +
      '<h1 class="mv-title">' + esc(pick(m.name)) + '</h1>' +
      '<p class="mv-tagline">' + esc(pick(m.tag)) + '</p>' +
      '<p class="mv-lead">' + esc(pick(m.brief)) + '</p>' +
      '</div><div class="mv-index">' + ('0' + (idx + 1)).slice(-2) + '<span>/' + ('0' + cat.models.length).slice(-2) + '</span></div></div>' +
      '</div></section>' +
      (SHOW_MODEL_VIDEO ? '<section class="mv-media-sec"><div class="wrap"><div class="mv-media">' + mediaHtml() + '</div></div></section>' : '') +
      '<section class="mv-detail"><div class="wrap mv-grid">' +
      '<div><h2 class="mv-sub">' + esc(t('bizPage.gallery')) + '</h2><div class="mv-gallery">' + gallery + '</div></div>' +
      '<aside>' + specBlock + hlBlock + '</aside>' +
      '</div></section>' +
      '<section class="bx-cta"><div class="wrap"><div class="bx-cta-inner"><div>' +
      '<h2>' + esc(t('bizPage.ctaTitle')) + '</h2><p>' + esc(t('bizPage.ctaDesc')) + '</p></div>' +
      '<div class="bx-cta-actions"><a class="bx-btn" href="tel:18992982500">18992982500</a>' +
      '<a class="bx-btn ghost" href="index.html#footer" data-quote>' + esc(t('bizPage.ctaBtn')) + '</a></div>' +
      '</div></div></section>';

    document.title = pick(m.name) + ' | ' + (t('brand') || 'SAIJUN MOTOR');
  }

  /* ---------- 加载与语言切换 ---------- */
  fetchJson('content/catalog.json?v=20261209').then(function (json) {
    data = json;
    renderGrids();
    renderContainerConfig();
    renderModel();
  })['catch'](function () {});

  document.addEventListener('qf:lang', function (e) {
    lang = normalize(e && e.detail);
    renderGrids();
    renderContainerConfig();
    renderModel();
  });
})();
