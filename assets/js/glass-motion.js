/* ==========================================================
   液态玻璃 · 指针高光
   - 鼠标在导航栏 / 页脚玻璃上移动时，高光跟随指针
   ========================================================== */
(function () {
  'use strict';

  var targets = document.querySelectorAll('.nav-bar, .footer-top.footer-text');

  Array.prototype.forEach.call(targets, function (el) {
    var raf = 0;
    var x = 50;
    var y = 0;

    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      x = ((e.clientX - r.left) / r.width) * 100;
      y = ((e.clientY - r.top) / r.height) * 100;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        el.style.setProperty('--lg-x', x.toFixed(2) + '%');
        el.style.setProperty('--lg-y', y.toFixed(2) + '%');
      });
    }, { passive: true });

    el.addEventListener('pointerleave', function () {
      el.style.setProperty('--lg-x', '50%');
      el.style.setProperty('--lg-y', '0%');
    });
  });

  /* ---------- 小字跳转：自动液态玻璃 ---------- */
  var LINK_SELECTOR = '.btn-line, .biz-more, .md-more, .p-link, .md-more-row .bx-btn';

  function decorateLink(el) {
    if (el.classList.contains('gl-link')) return;
    el.classList.add('gl-link');
    var sweep = document.createElement('span');
    sweep.className = 'gl-sweep';
    sweep.setAttribute('aria-hidden', 'true');
    el.insertBefore(sweep, el.firstChild);
  }

  function decorate(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.matches && root.matches(LINK_SELECTOR)) decorateLink(root);
    if (root.querySelectorAll) {
      Array.prototype.forEach.call(root.querySelectorAll(LINK_SELECTOR), decorateLink);
    }
  }

  decorate(document.body);

  if (window.MutationObserver) {
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        Array.prototype.forEach.call(record.addedNodes, decorate);
      });
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
