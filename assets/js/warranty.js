/* ==========================================================
   质量保修服务页
   - 数据来源：content/warranty.json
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

  var data = null;

  function timeText(m) {
    return m ? (m + ' ' + t('warranty.months')) : t('warranty.noLimit');
  }
  function kmText(km) {
    if (!km) return t('warranty.noLimit');
    if (lang === 'zh') return km + ' ' + t('warranty.kmUnit');
    if (lang === 'ru') return (km * 10) + ' тыс. км';
    return (km * 10) + ',000 km';
  }

  function renderHeader() {
    var v = document.getElementById('warrantyVersion');
    if (v) v.textContent = pick(data.version);
    var intro = document.getElementById('warrantyIntro');
    if (intro) intro.textContent = pick(data.intro);
    var quick = document.getElementById('warrantyQuick');
    if (quick && data.quick) {
      quick.innerHTML = data.quick.map(function (q) {
        return '<div class="wr-quick-item"><b>' + esc(q.v) + '<i>' + esc(pick(q.u)) + '</i></b>' +
          '<span>' + esc(pick(q.l)) + '</span></div>';
      }).join('');
    }
  }

  function renderToc() {
    var toc = document.getElementById('warrantyToc');
    if (!toc || !data.blocks) return;
    toc.innerHTML = '<p class="wr-toc-title">' + esc(t('warranty.toc')) + '</p>' +
      data.blocks.map(function (b) {
        return '<a href="#wr-' + esc(b.id) + '">' + esc(pick(b.title)) + '</a>';
      }).join('');
  }

  function renderList(b) {
    var list = '<ul class="wr-list">' + (b.items || []).map(function (it) {
      return '<li>' + esc(pick(it)) + '</li>';
    }).join('') + '</ul>';
    if (b.collapsed) {
      return '<details class="wr-details"><summary><h2 class="wr-title">' + esc(pick(b.title)) +
        '</h2><span class="wr-more">' + esc(t('warranty.expand')) + '</span></summary>' + list + '</details>';
    }
    return '<h2 class="wr-title">' + esc(pick(b.title)) + '</h2>' + list;
  }

  function renderTable(b) {
    var html = '<h2 class="wr-title">' + esc(pick(b.title)) + '</h2><div class="wr-table-wrap">';
    (b.groups || []).forEach(function (g) {
      html += '<div class="wr-group"><h3>' + esc(pick(g.name)) + '</h3>';
      if (g.rows && g.rows.length) {
        html += '<div class="wr-row wr-head"><span>' + esc(t('warranty.partLabel')) + '</span>' +
          '<b>' + esc(t('warranty.timeLabel')) + '</b><b>' + esc(t('warranty.kmLabel')) + '</b></div>';
        html += g.rows.map(function (r) {
          return '<div class="wr-row"><span class="wr-part">' + esc(pick(r.part)) + '</span>' +
            '<b>' + esc(timeText(r.m)) + '</b><b>' + esc(kmText(r.km)) + '</b></div>';
        }).join('');
      }
      if (g.text) html += '<p class="wr-note">' + esc(pick(g.text)) + '</p>';
      html += '</div>';
    });
    html += '</div>';
    if (b.notes && b.notes.length) {
      html += '<div class="wr-notes"><h3>' + esc(t('warranty.notesLabel')) + '</h3><ul class="wr-list">' +
        b.notes.map(function (n) { return '<li>' + esc(pick(n)) + '</li>'; }).join('') + '</ul></div>';
    }
    return html;
  }

  function renderContact(b) {
    return '<h2 class="wr-title">' + esc(pick(b.title)) + '</h2>' +
      (b.items || []).map(function (it) {
        return '<p class="wr-contact-line">' + esc(pick(it)) + '</p>';
      }).join('') +
      '<div class="wr-contact-actions">' +
      '<a class="bx-btn" href="tel:18992982500">18992982500</a></div>';
  }

  function renderBody() {
    var body = document.getElementById('warrantyBody');
    if (!body || !data.blocks) return;
    body.innerHTML = data.blocks.map(function (b) {
      var inner;
      if (b.kind === 'table') inner = renderTable(b);
      else if (b.kind === 'contact') inner = renderContact(b);
      else inner = renderList(b);
      return '<section class="wr-block" id="wr-' + esc(b.id) + '">' + inner + '</section>';
    }).join('');
  }

  function renderAll() {
    if (!data) return;
    renderHeader();
    renderToc();
    renderBody();
  }

  fetchJson('content/warranty.json').then(function (json) {
    data = json;
    renderAll();
  })['catch'](function () {});

  document.addEventListener('qf:lang', function (e) {
    lang = normalize(e && e.detail);
    renderAll();
  });

  /* 点击目录跳到折叠区块时自动展开 */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('#warrantyToc a') : null;
    if (!a) return;
    var id = (a.getAttribute('href') || '').replace('#', '');
    var target = document.getElementById(id);
    if (!target) return;
    var details = target.querySelector('details');
    if (details) details.open = true;
  });
})();
