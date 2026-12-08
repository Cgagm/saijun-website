/* ==========================================================
   荣誉资质与专利技术
   数据来源：content/honors.json
   ========================================================== */
(function () {
  'use strict';

  var UI = {
    zh: {
      title: '荣誉资质', lead: '从资质认证到技术研发，赛骏以可核验的证书与专利，支撑每一台挂车的品质与交付。',
      statCerts: '项企业资质', statPatents: '项专利技术', statSince: '公司成立',
      navCerts: '企业资质', navPatents: '专利技术',
      certTitle: '企业资质证书', certLead: '高新技术企业、专精特新、3C 认证、质量体系认证等，证书以加注水印的图片形式展示，点击可放大查看。',
      patentTitle: '专利技术', patentLead: '覆盖集装箱运输、粉粒物料、自卸结构、新能源电驱动与自动化制造装备。',
      note: '企业资质证书均以加注公司水印的图片展示，点击可放大查看，仅供查阅，不提供下载；专利仅展示名称，不提供证书图片与下载。',
      utility: '实用新型', invention: '发明专利', docTitle: '荣誉资质与专利技术 | 陕西赛骏专用车有限公司',
      zoomHint: '，点击放大查看', close: '关闭'
    },
    en: {
      title: 'Honors & Qualifications', lead: 'From certifications to R&D, verifiable certificates and patents underpin the quality and delivery of every Saijun trailer.',
      statCerts: 'certifications', statPatents: 'patents', statSince: 'founded',
      navCerts: 'Certifications', navPatents: 'Patents',
      certTitle: 'Enterprise Certifications', certLead: 'High-tech enterprise, specialized SME, CCC and quality management system certificates, shown as watermarked images. Click to enlarge.',
      patentTitle: 'Patent Technology', patentLead: 'Covering container transport, bulk powder, dump structures, electric drive and automated manufacturing equipment.',
      note: 'Certifications are displayed as watermarked images. Click to enlarge; for reference only and cannot be downloaded. Patents are listed by name only; no certificate images or downloads are provided.',
      utility: 'Utility Model', invention: 'Invention Patent', docTitle: 'Honors & Patents | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
      zoomHint: ', click to enlarge', close: 'Close'
    },
    ru: {
      title: 'Награды и квалификация', lead: 'От сертификатов до разработок: подтверждённые документы и патенты обеспечивают качество и поставку каждого полуприцепа Saijun.',
      statCerts: 'сертификатов', statPatents: 'патентов', statSince: 'год основания',
      navCerts: 'Сертификаты', navPatents: 'Патенты',
      certTitle: 'Сертификаты предприятия', certLead: 'Высокотехнологичное предприятие, специализированное МСП, CCC и система менеджмента качества — сертификаты показаны в виде изображений с водяным знаком. Нажмите, чтобы увеличить.',
      patentTitle: 'Патентные технологии', patentLead: 'Контейнерные перевозки, сыпучие грузы, самосвальные конструкции, электропривод и автоматизированное производство.',
      note: 'Сертификаты показаны в виде изображений с водяным знаком компании. Нажмите, чтобы увеличить; только для ознакомления, без возможности скачивания. Патенты приведены только по названиям; изображения и скачивание не предоставляются.',
      utility: 'Полезная модель', invention: 'Патент на изобретение', docTitle: 'Награды и патенты | Shaanxi Saijun Special Vehicle Manufacturing Co., Ltd.',
      zoomHint: ', нажмите, чтобы увеличить', close: 'Закрыть'
    }
  };

  function normLang(v) {
    v = String(v || '').toLowerCase();
    if (v.indexOf('zh') === 0) return 'zh';
    if (v.indexOf('en') === 0) return 'en';
    if (v.indexOf('ru') === 0) return 'ru';
    return 'ru';
  }

  var lang = normLang(localStorage.getItem('qf_lang') || 'zh');
  var data = null;

  function t(key) { return (UI[lang] && UI[lang][key]) || UI.zh[key] || ''; }

  function applyText() {
    document.querySelectorAll('[data-h]').forEach(function (el) {
      var k = el.getAttribute('data-h');
      if (UI[lang] && UI[lang][k] != null) el.textContent = UI[lang][k];
    });
    document.title = t('docTitle');
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  }

  /* 证书大图查看 */
  var lightbox = null, lastFocus = null;

  function ensureLightbox() {
    if (lightbox) return lightbox;
    lightbox = document.createElement('div');
    lightbox.className = 'h-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.hidden = true;
    lightbox.innerHTML =
      '<button class="h-lb-close" type="button">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<figure class="h-lb-inner"><img class="h-lb-img" alt="" draggable="false" /><figcaption class="h-lb-cap"></figcaption></figure>';
    document.body.appendChild(lightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.closest('.h-lb-close')) closeLightbox();
    });
    return lightbox;
  }

  function openLightbox(src, name, trigger) {
    var lb = ensureLightbox();
    lb.setAttribute('aria-label', t('certTitle'));
    var closeBtn = lb.querySelector('.h-lb-close');
    closeBtn.setAttribute('aria-label', t('close'));
    var img = lb.querySelector('.h-lb-img');
    img.src = src;
    img.alt = name;
    lb.querySelector('.h-lb-cap').textContent = name;
    lastFocus = trigger || null;
    lb.hidden = false;
    document.body.classList.add('lb-open');
    requestAnimationFrame(function () { lb.classList.add('is-on'); });
    closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-on');
    document.body.classList.remove('lb-open');
    setTimeout(function () {
      if (lightbox && !lightbox.classList.contains('is-on')) lightbox.hidden = true;
    }, 240);
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (err) { lastFocus.focus(); }
    }
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  function certCard(item) {
    var name = item.name[lang] || item.name.zh;
    var fig = document.createElement('figure');
    fig.className = 'h-cert';
    fig.tabIndex = 0;
    fig.setAttribute('role', 'button');
    fig.setAttribute('aria-label', name + t('zoomHint'));
    fig.innerHTML = '<div class="h-cert-pic"><img loading="lazy" draggable="false" src="' + item.img + '" alt="' + name.replace(/"/g, '&quot;') + '"></div><figcaption>' + name + '</figcaption>';
    fig.addEventListener('click', function () { openLightbox(item.img, name, fig); });
    fig.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item.img, name, fig);
      }
    });
    return fig;
  }

  function renderCerts() {
    var box = document.getElementById('certGrid');
    if (!box || !data) return;
    box.innerHTML = '';
    data.certs.forEach(function (c) { box.appendChild(certCard(c)); });
    var el = document.getElementById('certCount');
    if (el) el.textContent = data.certs.length;
  }

  function renderPatents() {
    var box = document.getElementById('patentList');
    if (!box || !data) return;
    box.innerHTML = '';
    var years = {};
    data.patents.forEach(function (p) { (years[p.year] = years[p.year] || []).push(p); });
    Object.keys(years).sort().forEach(function (y) {
      var group = document.createElement('div');
      group.className = 'h-year';
      group.innerHTML = '<div class="h-year-head"><b>' + y + '</b><span>' + years[y].length + ' PATENTS</span></div>';
      var grid = document.createElement('div');
      grid.className = 'h-patents';
      years[y].forEach(function (p, i) {
        var d = document.createElement('div');
        d.className = 'h-patent';
        d.innerHTML = '<span class="no">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="main"><span class="name">' + (p.name[lang] || p.name.zh) + '</span></span>';
        grid.appendChild(d);
      });
      group.appendChild(grid);
      box.appendChild(group);
    });
    var el = document.getElementById('patentCount');
    if (el) el.textContent = data.patents.length;
  }

  function renderAll() { applyText(); renderCerts(); renderPatents(); }

  /* 证书图片仅供查阅：禁止右键、拖拽、长按保存 */
  document.addEventListener('contextmenu', function (e) {
    if (e.target.closest('.h-cert, .h-lightbox')) e.preventDefault();
  }, false);
  document.addEventListener('dragstart', function (e) {
    if (e.target.closest('.h-cert, .h-lightbox')) e.preventDefault();
  }, false);

  fetch('content/honors.json?v=22', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (json) { data = json; renderAll(); })
    .catch(function () { applyText(); });

  document.addEventListener('qf:lang', function (e) {
    lang = normLang(e.detail);
    if (data) renderAll();
    else applyText();
  });

  /* 二级导航高亮 */
  var links = Array.prototype.slice.call(document.querySelectorAll('.h-subnav a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function updateNav() {
    var line = 180, idx = 0;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === idx); });
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
})();
