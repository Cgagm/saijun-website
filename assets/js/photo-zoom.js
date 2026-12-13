/* ==========================================================
   车辆图片点击放大（灯箱）
   - 适用：车型卡片、车型详情图集、二手车图集
   - 动态渲染的卡片自动补放大标识
   ========================================================== */
(function () {
  'use strict';

  var BOX_SEL = '.md-visual.has-photo, .bx-model-shot, .mv-shot.has-photo';
  var t = function (key, fallback) {
    return window.QF_t ? (window.QF_t(key) || fallback) : fallback;
  };

  var box = document.createElement('div');
  box.className = 'pz-box';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-hidden', 'true');

  var figure = document.createElement('figure');
  figure.className = 'pz-figure';

  var bigImg = document.createElement('img');
  bigImg.alt = '';
  bigImg.draggable = false;

  var cap = document.createElement('figcaption');
  cap.className = 'pz-cap';

  var closeBtn = document.createElement('button');
  closeBtn.className = 'pz-close';
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', t('bizPage.zoomClose', '关闭'));
  closeBtn.innerHTML = '&times;';

  figure.appendChild(bigImg);
  figure.appendChild(cap);
  box.appendChild(figure);
  box.appendChild(closeBtn);
  document.body.appendChild(box);

  var lastFocus = null;
  var isOpen = false;

  function open(src, caption) {
    if (!src) return;
    lastFocus = document.activeElement;
    bigImg.src = src;
    bigImg.alt = caption || '';
    cap.textContent = caption || '';
    cap.style.display = caption ? '' : 'none';
    box.classList.add('on');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('pz-lock');
    isOpen = true;
    try { closeBtn.focus({ preventScroll: true }); } catch (e) { closeBtn.focus(); }
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    box.classList.remove('on');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('pz-lock');
    bigImg.removeAttribute('src');
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); }
    }
  }

  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) {
    if (e.target === box) close();
  });
  document.addEventListener('keydown', function (e) {
    if (isOpen && (e.key === 'Escape' || e.key === 'Esc')) close();
  });
  document.addEventListener('qf:lang', function () {
    closeBtn.setAttribute('aria-label', t('bizPage.zoomClose', '关闭'));
  });

  function captionFor(target, img) {
    if (target) {
      var custom = target.getAttribute('data-zoom-caption');
      if (custom) return custom;
    }
    var holder = target && target.closest(BOX_SEL);
    if (holder) {
      var span = holder.querySelector('span');
      if (span && span.className.indexOf('pz-hint') === -1 && span.textContent.trim()) {
        return span.textContent.trim();
      }
      var card = holder.closest('.md-card, .bx-model');
      var h3 = card && card.querySelector('h3');
      if (h3 && h3.textContent.trim()) return h3.textContent.trim();
    }
    return (img && img.alt) || '';
  }

  function decorate() {
    var boxes = document.querySelectorAll(BOX_SEL);
    for (var i = 0; i < boxes.length; i++) {
      var el = boxes[i];
      if (el.querySelector('.pz-hint')) continue;
      var img = el.querySelector('img');
      if (!img) continue;
      var hint = document.createElement('span');
      hint.className = 'pz-hint';
      hint.setAttribute('aria-hidden', 'true');
      el.appendChild(hint);
    }
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.pz-box')) return;
    var holder = e.target.closest && e.target.closest(BOX_SEL);
    if (!holder) return;
    var img = holder.querySelector('img');
    if (!img || !img.getAttribute('src')) return;
    e.preventDefault();
    e.stopPropagation();
    open(img.currentSrc || img.src, captionFor(e.target, img));
  }, true);

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      decorate();
    });
  }

  decorate();
  if (window.MutationObserver) {
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  }
})();
