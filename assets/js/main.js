(function () {
  'use strict';

  var header = document.getElementById('siteHeader');
  var toTop = document.getElementById('toTop');

  /* ---------- 头部滚动状态 ---------- */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('scrolled', y > 40);
    toTop.classList.toggle('show', y > window.innerHeight * 0.8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 移动端菜单 ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('siteNav');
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

  /* ---------- 首屏轮播 ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dotsBox = document.getElementById('heroDots');
  var nowEl = document.getElementById('heroNow');
  var totalEl = document.getElementById('heroTotal');
  var index = 0;
  var timer = null;
  var DURATION = 6000;

  totalEl.textContent = ('0' + slides.length).slice(-2);

  slides.forEach(function (_, i) {
    var dot = document.createElement('i');
    if (i === 0) dot.className = 'on';
    dot.addEventListener('click', function () { go(i); });
    dotsBox.appendChild(dot);
  });
  var dots = Array.prototype.slice.call(dotsBox.children);

  function go(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === index); });
    dots.forEach(function (d, k) { d.classList.toggle('on', k === index); });
    nowEl.textContent = ('0' + (index + 1)).slice(-2);
    restart();
  }
  function next() { go(index + 1); }
  function prev() { go(index - 1); }
  function restart() {
    clearInterval(timer);
    timer = setInterval(next, DURATION);
  }

  document.getElementById('heroNext').addEventListener('click', next);
  document.getElementById('heroPrev').addEventListener('click', prev);
  restart();

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) clearInterval(timer);
    else restart();
  });

  // 移动端触摸滑动
  var touchX = null;
  var hero = document.getElementById('hero');
  hero.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); }
    touchX = null;
  });

  /* ---------- 四大业务：桌面端随滚动斜向平行滑出（手机端保持静态整屏版面） ---------- */
  var bizSection = document.getElementById('business');
  var bizPanels = Array.prototype.slice.call(document.querySelectorAll('.biz-panel'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bizMedia = window.matchMedia ? window.matchMedia('(min-width: 961px)') : null;

  function disableBizAnim() {
    document.documentElement.classList.remove('js-biz');
    bizPanels.forEach(function (p) { p.style.removeProperty('--p'); });
  }

  if (bizSection && bizPanels.length && !reduceMotion && (!bizMedia || bizMedia.matches)) {
    document.documentElement.classList.add('js-biz');
    var bizTicking = false;
    var updateBizPanels = function () {
      var vh = window.innerHeight || 1;
      var start = vh * 0.94;
      var end = vh * 0.44;
      bizPanels.forEach(function (p, i) {
        var r = p.getBoundingClientRect();
        var raw = (start - r.top) / (start - end);
        raw = Math.max(0, Math.min(1, raw));
        var v = Math.max(0, Math.min(1, raw * 1.28 - i * 0.085));
        p.style.setProperty('--p', v.toFixed(3));
      });
      bizTicking = false;
    };
    var requestBiz = function () {
      if (!bizTicking) { bizTicking = true; requestAnimationFrame(updateBizPanels); }
    };
    window.addEventListener('scroll', requestBiz, { passive: true });
    window.addEventListener('resize', requestBiz);
    window.addEventListener('load', requestBiz);
    window.addEventListener('hashchange', requestBiz);
    updateBizPanels();
    setTimeout(updateBizPanels, 120);
    setTimeout(updateBizPanels, 600);
  }

  if (bizMedia) {
    var onBizBreakpoint = function (e) { if (!e.matches) disableBizAnim(); };
    if (bizMedia.addEventListener) bizMedia.addEventListener('change', onBizBreakpoint);
    else if (bizMedia.addListener) bizMedia.addListener(onBizBreakpoint);
  }

  /* ---------- 数字滚动 ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-target'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var plain = el.getAttribute('data-plain') === '1';
    var dur = 800;
    var start = null;

    if (plain) return; // 年份等不需要滚动

    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = (target * eased).toFixed(decimals);
      el.textContent = decimals > 0 ? val : Math.round(val).toString();
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = decimals > 0 ? target.toFixed(decimals) : String(target);
    }
    requestAnimationFrame(step);
  }

  var counted = false;
  function checkStats() {
    var stats = document.querySelector('.stats');
    if (!stats || counted) return;
    var rect = stats.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      counted = true;
      document.querySelectorAll('.stat .num').forEach(countUp);
    }
  }

  /* ---------- 进场动画 ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.18 });
    revealItems.forEach(function (el) { io.observe(el); });

    var statIo = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        checkStats();
        statIo.disconnect();
      }
    }, { threshold: 0.2 });
    var statsBox = document.querySelector('.stats');
    if (statsBox) statIo.observe(statsBox);
  } else {
    revealItems.forEach(function (el) { el.classList.add('in'); });
    checkStats();
  }

  /* ---------- 导航高亮 ---------- */
  var sections = ['hero', 'business', 'experience', 'about', 'news', 'factory', 'contact', 'footer'].map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));

  function highlight() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function (s) { if (s.offsetTop <= pos) current = s; });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current.id);
    });
  }
  window.addEventListener('scroll', highlight, { passive: true });
  highlight();
  window.addEventListener('scroll', checkStats, { passive: true });
  setTimeout(checkStats, 1200);

  /* ---------- 视频弹层 ---------- */
  var videoModal = document.getElementById('videoModal');
  var brandVideo = document.getElementById('brandVideo');
  var videoOpen = document.getElementById('videoOpen');
  var videoClose = document.getElementById('videoClose');

  function openVideo() {
    if (!videoModal) return;
    videoModal.classList.add('show');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (brandVideo) {
      var p = brandVideo.play();
      if (p && typeof p['catch'] === 'function') p['catch'](function () {});
    }
  }
  function closeVideo() {
    if (!videoModal) return;
    videoModal.classList.remove('show');
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (brandVideo) {
      brandVideo.pause();
      try { brandVideo.currentTime = 0; } catch (e) {}
    }
  }
  if (videoOpen) videoOpen.addEventListener('click', openVideo);
  if (videoClose) videoClose.addEventListener('click', closeVideo);
  if (videoModal) {
    videoModal.addEventListener('click', function (e) {
      if (e.target && e.target.hasAttribute('data-close')) closeVideo();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && videoModal.classList.contains('show')) closeVideo();
    });
  }
  if (brandVideo) {
    brandVideo.addEventListener('error', function () {
      videoModal.classList.add('missing');
    }, true);
    var srcTag = brandVideo.querySelector('source');
    if (srcTag) {
      srcTag.addEventListener('error', function () {
        videoModal.classList.add('missing');
      });
    }
  }

  /* ---------- 首屏逐行文字 ---------- */
  function splitHeroLines() {
    document.querySelectorAll('.hero-copy h1').forEach(function (h) {
      if (h.getAttribute('data-lines') === '1') return;
      var parts = h.innerHTML.split(/<br\s*\/?>/i);
      h.innerHTML = parts.map(function (t) {
        return '<span class="hl"><span>' + t + '</span></span>';
      }).join('');
      h.setAttribute('data-lines', '1');
    });
  }
  function retriggerHero() {
    if (!slides.length) return;
    slides.forEach(function (s) { s.classList.remove('is-active'); });
    void slides[0].offsetWidth;
    slides[index].classList.add('is-active');
  }
  splitHeroLines();
  requestAnimationFrame(function () { setTimeout(retriggerHero, 60); });
  document.addEventListener('qf:lang', function () {
    document.querySelectorAll('.hero-copy h1').forEach(function (h) { h.removeAttribute('data-lines'); });
    splitHeroLines();
    requestAnimationFrame(retriggerHero);
    refreshDotLabels();
  });

  /* ---------- 右侧章节指示 ---------- */
  var dotIds = ['hero', 'business', 'experience', 'about', 'honors', 'news', 'footer'];
  var dotsWrap = null;
  function navText(id) {
    var a = document.querySelector('.nav a[href="#' + id + '"]') || document.querySelector('.nav a[href="' + id + '.html"]');
    return a ? a.textContent : '';
  }
  function buildDots() {
    dotsWrap = document.createElement('div');
    dotsWrap.className = 'sec-dots';
    dotIds.forEach(function (id) {
      var a = document.createElement('a');
      a.href = '#' + id;
      a.setAttribute('data-dot', id);
      a.setAttribute('data-label', navText(id));
      a.setAttribute('aria-label', navText(id));
      dotsWrap.appendChild(a);
    });
    document.body.appendChild(dotsWrap);
  }
  function refreshDotLabels() {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll('a').forEach(function (a) {
      var t = navText(a.getAttribute('data-dot'));
      a.setAttribute('data-label', t);
      a.setAttribute('aria-label', t);
    });
  }
  if (window.innerWidth > 960) buildDots();

  /* ---------- 滚动驱动的动效 ---------- */
  var bar = document.getElementById('scrollBar');
  var aboutBg = document.querySelector('.about-bg');
  var lastY = window.scrollY || 0;
  var ticking = false;

  function onFrame() {
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;
    var max = Math.max(1, document.documentElement.scrollHeight - vh);

    if (bar) bar.style.width = Math.min(100, (y / max) * 100) + '%';

    // 头部隐藏 / 出现
    if (y > 160 && y > lastY + 4) header.classList.add('hide');
    else if (y < lastY - 4 || y < 120) header.classList.remove('hide');
    lastY = y;

    // 简介背景视差
    if (aboutBg && window.innerWidth > 960) {
      var r = aboutBg.getBoundingClientRect();
      var p = (vh / 2 - (r.top + r.height / 2)) * 0.09;
      p = Math.max(-70, Math.min(70, p));
      aboutBg.style.transform = 'translate3d(0,' + p.toFixed(1) + 'px,0)';
    }

    // 章节指示
    if (dotsWrap) {
      var pos = y + vh * 0.42;
      var curId = dotIds[0];
      dotIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.offsetTop <= pos) curId = id;
      });
      dotsWrap.querySelectorAll('a').forEach(function (a) {
        a.classList.toggle('on', a.getAttribute('data-dot') === curId);
      });
    }
    ticking = false;
  }
  function requestFrame() {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }
  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', requestFrame);
  requestFrame();
})();
