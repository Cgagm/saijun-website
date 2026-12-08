/* ==========================================================
   站内搜索（导航搜索按钮 → 玻璃搜索面板）
   数据：内置页面 + content/catalog.json + content/news.json
   ========================================================== */
(function () {
  'use strict';

  var LANGS = ['zh', 'en', 'ru'];
  var lang = 'zh';
  try { lang = LANGS.indexOf(localStorage.getItem('qf_lang')) > -1 ? localStorage.getItem('qf_lang') : 'zh'; } catch (e) {}

  function pick(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang] || v.zh || v.en || v.ru || '';
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var PAGES = [
    { t: '首页', d: '赛骏汽车官网首页', u: 'index.html', g: '页面', kw: '赛骏 首页' },
    { t: '走进赛骏', d: '企业简介、发展历程与制造实力', u: 'about.html', g: '页面', kw: '公司 简介 关于 集团' },
    { t: '产品中心', d: '全系车型与业务板块', u: 'products.html', g: '页面', kw: '产品 业务 车型' },
    { t: '半挂车', d: '集装箱、自卸、粉粒物料、仓栅、特种专用车', u: 'trailer-series.html', g: '页面', kw: '半挂车 挂车 尾挂 集装箱 自卸 粉粒物料 仓栅 特种' },
    { t: '牵引车头', d: '4×2 / 6×4 牵引车头', u: 'tractor-series.html', g: '页面', kw: '牵引车 车头 国六' },
    { t: '一站式二手车', d: '评估、检测、过户、置换与金融', u: 'used-cars.html', g: '页面', kw: '二手车 置换 过户' },
    { t: '维修售后', d: '维修保养、原厂配件、道路救援', u: 'service-center.html', g: '页面', kw: '维修 保养 配件 售后 救援' },
    { t: '新闻中心', d: '企业动态与最新资讯', u: 'news.html', g: '页面', kw: '新闻 资讯 动态' },
    { t: '荣誉资质', d: '企业荣誉与资质证书', u: 'honors.html', g: '页面', kw: '荣誉 资质 证书' },
    { t: '质保服务', d: '质保政策与服务承诺', u: 'warranty.html', g: '页面', kw: '质保 保修 服务' },
    { t: '制造工艺', d: '标准化制造工艺与质检流程', u: 'products.html#tech', g: '页面', kw: '工艺 制造 质检' },
    { t: '沉浸体验', d: '3D 模型拆解与产品体验', u: 'index.html#experience', g: '页面', kw: '3D 体验 拆解' },
    { t: '联系我们', d: '联系电话、地址与在线咨询', u: 'index.html#contact', g: '页面', kw: '联系 电话 地址 咨询' }
  ];

  var extra = [];
  var dataReady = false;
  var loading = false;
  var modal = null;
  var input = null;
  var results = null;

  function buildModal() {
    modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.id = 'searchModal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML =
      '<div class="sm-backdrop" data-search-close></div>' +
      '<div class="sm-panel" role="dialog" aria-modal="true" aria-label="站内搜索">' +
      '<div class="sm-bar">' +
      '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16.5 16.5 21 21" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
      '<input id="searchInput" type="search" placeholder="搜索车型、新闻、页面…" autocomplete="off" />' +
      '<button class="sm-close" type="button" data-search-close aria-label="关闭搜索">×</button>' +
      '</div>' +
      '<div class="sm-results" id="searchResults"></div>' +
      '</div>';
    document.body.appendChild(modal);

    input = modal.querySelector('#searchInput');
    results = modal.querySelector('#searchResults');
    render('');

    input.addEventListener('input', function () { render(input.value); });
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute && e.target.hasAttribute('data-search-close')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('show')) close();
    });
  }

  function loadData() {
    if (dataReady || loading) return;
    loading = true;
    Promise.all([
      fetch('content/catalog.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }),
      fetch('content/news.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
    ]).then(function (res) {
      var catalog = res[0];
      var news = res[1];
      var items = [];
      if (catalog && catalog.categories) {
        Object.keys(catalog.categories).forEach(function (key) {
          var cat = catalog.categories[key];
          (cat.models || []).forEach(function (m) {
            items.push({
              t: pick(m.name),
              d: pick(m.tag) || pick(m.brief),
              u: 'model.html?type=' + encodeURIComponent(key) + '&id=' + encodeURIComponent(m.id),
              g: key === 'tractor' ? '牵引车头' : '半挂车'
            });
          });
        });
      }
      if (news && news.items) {
        news.items.forEach(function (it) {
          items.push({
            t: pick(it.title),
            d: pick(it.summary),
            u: 'article.html?slug=' + encodeURIComponent(it.slug),
            g: '新闻'
          });
        });
      }
      extra = items;
      dataReady = true;
      if (modal && modal.classList.contains('show')) render(input.value);
    }).catch(function () {
      dataReady = true;
    });
  }

  function render(q) {
    if (!results) return;
    var key = String(q || '').trim().toLowerCase();
    if (!key) {
      results.innerHTML = '<p class="sm-hint">输入关键词，搜索车型、新闻与页面内容。</p>';
      return;
    }
    var hits = [];
    PAGES.concat(extra).forEach(function (it) {
      var hay = (it.t + ' ' + (it.d || '') + ' ' + (it.kw || '')).toLowerCase();
      if (hay.indexOf(key) > -1) hits.push(it);
    });
    hits = hits.slice(0, 16);
    if (!hits.length) {
      results.innerHTML = '<p class="sm-empty">没有找到相关内容，试试「半挂车」「自卸」「新闻」。</p>';
      return;
    }
    results.innerHTML = hits.map(function (it) {
      return '<a class="sm-item" href="' + esc(it.u) + '">' +
        '<b>' + esc(it.t) + '</b>' +
        '<span>' + esc(it.d || '') + '</span>' +
        '<em class="sm-tag">' + esc(it.g) + '</em>' +
        '</a>';
    }).join('');
  }

  function open() {
    if (!modal) buildModal();
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    loadData();
    setTimeout(function () { input.focus(); }, 80);
  }

  function close() {
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function bind() {
    var btns = document.querySelectorAll('.icon-btn[aria-label="搜索"]');
    Array.prototype.forEach.call(btns, function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        open();
      });
    });
  }

  document.addEventListener('qf:lang', function () {
    try { lang = LANGS.indexOf(localStorage.getItem('qf_lang')) > -1 ? localStorage.getItem('qf_lang') : 'zh'; } catch (e) {}
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
