/* ==========================================================
   站点通用内容（首页轮播 / 联系方式）
   - 数据来源：content/site.json
   - 缺失语言时不覆盖页面原有文案（保留 i18n 回退结果）
   ========================================================== */
(function () {
  'use strict';

  var LANGS = ['zh', 'en', 'ru', 'kk', 'ky', 'tg', 'tk', 'uz'];
  var lang = 'zh';
  var site = null;

  function normalize(code) {
    return LANGS.indexOf(code) > -1 ? code : 'zh';
  }
  try { lang = normalize(localStorage.getItem('qf_lang') || 'zh'); } catch (e) {}

  function pickExact(val) {
    if (val == null) return '';
    if (typeof val === 'string') return val;
    return val[lang] || '';
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function multiline(str) {
    return esc(str).replace(/\n/g, '<br />');
  }

  /* ---------- 首页轮播 ---------- */
  function renderHero() {
    if (!site || !site.hero) return;
    var slides = document.querySelectorAll('.hero-slide');
    Array.prototype.forEach.call(slides, function (slide, i) {
      var h = site.hero[i];
      if (!h) return;

      var bg = slide.querySelector('.hero-bg');
      if (bg && h.image) bg.style.backgroundImage = "url('" + h.image + "')";

      var hit = slide.querySelector('.hero-hit');
      if (hit && h.link) hit.setAttribute('href', h.link);

      var kicker = slide.querySelector('.hero-en');
      var k = pickExact(h.kicker);
      if (kicker && k) kicker.textContent = k;

      var title = slide.querySelector('h1');
      var t = pickExact(h.title);
      if (title && t) title.innerHTML = multiline(t);

      var sub = slide.querySelector('.hero-sub');
      var s = pickExact(h.sub);
      if (sub && s) sub.textContent = s;

      var cta = slide.querySelector('.btn-line');
      if (cta) {
        if (h.link) cta.setAttribute('href', h.link);
        var label = cta.querySelector('span[data-i18n]') || cta.querySelector('span');
        var c = pickExact(h.cta);
        if (label && c) label.textContent = c;
      }
    });
  }

  /* ---------- 联系方式 ---------- */
  function each(sel, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), fn);
  }

  function renderContact() {
    if (!site || !site.contact) return;
    var c = site.contact;

    if (c.tel) {
      each('[data-contact="tel"]', function (el) {
        el.textContent = c.tel;
        if (el.tagName === 'A') el.setAttribute('href', 'tel:' + String(c.tel).replace(/\s+/g, ''));
      });
    }
    if (c.wechat) {
      each('[data-contact="wechat"]', function (el) { el.textContent = c.wechat; });
    }
    if (c.whatsapp) {
      each('[data-contact="whatsapp"]', function (el) {
        el.textContent = c.whatsapp;
        if (el.tagName === 'A' && c.whatsappHref) el.setAttribute('href', c.whatsappHref);
      });
    }

    var addr = pickExact(c.address);
    if (addr) each('[data-contact="address"]', function (el) { el.textContent = addr; });

    var hours = pickExact(c.hours);
    if (hours) each('[data-contact="hours"]', function (el) { el.textContent = hours; });

    var footerAddr = pickExact(c.footerAddress);
    if (footerAddr) each('[data-contact="footerAddress"]', function (el) { el.textContent = footerAddr; });
  }

  function renderAll() {
    renderHero();
    renderContact();
  }

  fetch('content/site.json?v=20261208a', { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      site = data;
      renderAll();
    })
    ['catch'](function () {});

  document.addEventListener('qf:lang', function (e) {
    lang = normalize(e && e.detail);
    renderAll();
  });
})();
