/* ==========================================================
   产品中心 / 整车板块 交互
   - 头部、滚动进度、菜单
   - 分类卡片滚动渐显 + 背景视差
   - 制造工艺：滚动驱动的背景与文案切换
   ========================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var header = document.getElementById('siteHeader');
  var scrollBar = document.getElementById('scrollBar');
  var toTop = document.getElementById('toTop');
  var subBar = document.getElementById('subBar');
  var docEl = document.documentElement;

  /* ---------- 头部 / 进度 / 回顶 ---------- */
  function onScrollBase() {
    var y = window.scrollY || window.pageYOffset;
    var max = docEl.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle('scrolled', y > 30);
    if (scrollBar) scrollBar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (subBar) subBar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (toTop) toTop.classList.toggle('show', y > window.innerHeight * 0.8);
  }

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 移动端菜单 ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('siteNav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        menuBtn.classList.remove('open');
      }
    });
  }

  /* ---------- 进场动画 ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 分类卡片 ---------- */
  var catCards = Array.prototype.slice.call(document.querySelectorAll('.p-cat'));
  var catWraps = Array.prototype.slice.call(document.querySelectorAll('.p-cat-wrap'));

  // 渐显
  if ('IntersectionObserver' in window) {
    var catIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          catIo.unobserve(en.target);
        }
      });
    }, { threshold: 0.22, rootMargin: '0px 0px -8% 0px' });
    catCards.forEach(function (c) { catIo.observe(c); });
  } else {
    catCards.forEach(function (c) { c.classList.add('in'); });
  }

  // 背景视差：更新每张卡片上的 --p
  function updateCats() {
    var vh = window.innerHeight || 1;
    catWraps.forEach(function (wrap) {
      var r = wrap.getBoundingClientRect();
      var p = (vh - r.top) / (vh + r.height);
      p = Math.max(0, Math.min(1, p));
      wrap.style.setProperty('--p', p.toFixed(3));
    });
  }

  /* ---------- 二级导航高亮 ---------- */
  var subLinks = Array.prototype.slice.call(document.querySelectorAll('.p-subnav a'));
  var subTargets = subLinks.map(function (a) {
    return document.getElementById(a.getAttribute('data-target'));
  });

  function updateSubnav() {
    var line = 160;
    var activeIndex = -1;
    for (var i = 0; i < subTargets.length; i++) {
      var s = subTargets[i];
      if (s && s.getBoundingClientRect().top <= line) activeIndex = i;
    }
    subLinks.forEach(function (a, i) {
      a.classList.toggle('on', i === activeIndex);
    });
  }

  /* ---------- 制造工艺：滚动驱动 ---------- */
  var tech = document.getElementById('tech');
  var techBgs = Array.prototype.slice.call(document.querySelectorAll('.tech-bg'));
  var techSteps = Array.prototype.slice.call(document.querySelectorAll('.tech-step'));
  var techDots = Array.prototype.slice.call(document.querySelectorAll('#techDots button'));
  var techNow = document.getElementById('techNow');
  var techBar = document.getElementById('techBar');
  var techTotal = techSteps.length;
  var techIndex = -1;

  function applyTechIndex(i) {
    if (i === techIndex) return;
    techIndex = i;
    techSteps.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    techBgs.forEach(function (b, k) { b.classList.toggle('on', k === i); });
    techDots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
    if (techNow) techNow.textContent = ('0' + (i + 1)).slice(-2);
  }

  function updateTech() {
    if (!tech) return;
    if (window.innerWidth <= 960) {
      if (techIndex !== 0) applyTechIndex(0);
      if (techBar) techBar.style.width = '100%';
      return;
    }
    var rect = tech.getBoundingClientRect();
    var total = tech.offsetHeight - window.innerHeight;
    var p = total > 0 ? (-rect.top) / total : 0;
    p = Math.max(0, Math.min(1, p));

    var idx = Math.floor(p * techTotal);
    if (idx > techTotal - 1) idx = techTotal - 1;
    if (idx < 0) idx = 0;
    applyTechIndex(idx);

    if (techBar) techBar.style.width = ((idx + 1) / techTotal * 100) + '%';
  }

  // 点击工序指示点跳转
  techDots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      if (!tech || window.innerWidth <= 960) return;
      var techTop = tech.getBoundingClientRect().top + (window.scrollY || window.pageYOffset);
      var total = tech.offsetHeight - window.innerHeight;
      var seg = total / techTotal;
      window.scrollTo({ top: techTop + seg * (i + 0.5), behavior: 'smooth' });
    });
  });

  /* ---------- 统一滚动调度 ---------- */
  var ticking = false;
  function frame() {
    ticking = false;
    onScrollBase();
    updateCats();
    updateSubnav();
    updateTech();
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(frame);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  document.addEventListener('qf:lang', onScroll);

  /* ---------- 初始化 ---------- */
  frame();
})();
