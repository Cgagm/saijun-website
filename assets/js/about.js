/* 走进赛骏 · 企业形象片弹层 */
(function () {
  'use strict';

  var modal = document.getElementById('videoModal');
  var video = document.getElementById('brandVideo');
  var openBtn = document.getElementById('videoOpen');
  var closeBtn = document.getElementById('videoClose');

  function open() {
    if (!modal) return;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (video) {
      var p = video.play();
      if (p && typeof p['catch'] === 'function') p['catch'](function () {});
    }
  }

  function close() {
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (video) {
      video.pause();
      try { video.currentTime = 0; } catch (e) {}
    }
  }

  if (openBtn) openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target && e.target.hasAttribute('data-close')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('show')) close();
    });
  }

  if (video) {
    video.addEventListener('error', function () { modal.classList.add('missing'); }, true);
    var srcTag = video.querySelector('source');
    if (srcTag) srcTag.addEventListener('error', function () { modal.classList.add('missing'); });
  }
})();
