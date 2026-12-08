/* ==========================================================
   获取报价弹窗
   - 客户 IP 在中国：显示微信二维码框
   - 客户 IP 不在中国：显示 WhatsApp 二维码框
   - 二维码为空白占位框，后续可直接放入图片
   ========================================================== */
(function () {
  'use strict';

  var SRC = (document.currentScript && document.currentScript.src) || '';
  var BASE = SRC ? SRC.replace(/assets\/js\/quote\.js.*$/, '') : '';
  var WA_URL = 'https://wa.me/8617868696220';
  var TEL_HREF = 'tel:+8618992982500';
  var TEL_TEXT = '+86 189 9298 2500';

  var LANGS = ['zh', 'en', 'ru'];
  var COPY = {
    zh: {
      title: '获取报价',
      sub: '扫码添加，获取专属配置与报价',
      wechat: '微信 WeChat',
      whatsapp: 'WhatsApp',
      wxQr: '微信二维码',
      waQr: 'WhatsApp 二维码',
      wxNote: '微信扫码，添加时请备注“赛骏官网”',
      waNote: '点击下方按钮，通过 WhatsApp 咨询报价',
      phoneLabel: '手机号',
      waBtn: 'WhatsApp 在线咨询',
      loading: '正在识别所在地区…',
      close: '关闭'
    },
    en: {
      title: 'Get a Quote',
      sub: 'Scan the code for tailored configuration and pricing',
      wechat: 'WeChat',
      whatsapp: 'WhatsApp',
      wxQr: 'WeChat QR code',
      waQr: 'WhatsApp QR code',
      wxNote: 'Scan with WeChat and mention “SAIJUN website”',
      waNote: 'Tap the button below to chat on WhatsApp',
      phoneLabel: 'Phone',
      waBtn: 'Chat on WhatsApp',
      loading: 'Detecting your region…',
      close: 'Close'
    },
    ru: {
      title: 'Получить предложение',
      sub: 'Отсканируйте код, чтобы получить конфигурацию и цену',
      wechat: 'WeChat',
      whatsapp: 'WhatsApp',
      wxQr: 'QR-код WeChat',
      waQr: 'QR-код WhatsApp',
      wxNote: 'Сканируйте в WeChat и укажите «сайт SAIJUN»',
      waNote: 'Нажмите кнопку ниже, чтобы написать в WhatsApp',
      phoneLabel: 'Телефон',
      waBtn: 'Чат в WhatsApp',
      loading: 'Определяем регион…',
      close: 'Закрыть'
    }
  };

  function currentLang() {
    var l = 'zh';
    try { l = localStorage.getItem('qf_lang') || 'zh'; } catch (e) {}
    return LANGS.indexOf(l) > -1 ? l : 'ru';
  }
  function copy() { return COPY[currentLang()]; }

  var modal = null;
  var country = null;     // ISO country code, '' when unknown
  var channel = null;     // 'wechat' | 'whatsapp'
  var detecting = false;

  function build() {
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'qf-quote';
    modal.innerHTML =
      '<div class="qf-quote-mask" data-qf-close></div>' +
      '<div class="qf-quote-box" role="dialog" aria-modal="true" aria-labelledby="qfQuoteTitle">' +
        '<button class="qf-quote-close" type="button" aria-label="Close" data-qf-close>×</button>' +
        '<p class="qf-quote-en">SAIJUN MOTOR</p>' +
        '<h3 id="qfQuoteTitle"></h3>' +
        '<p class="qf-quote-sub"></p>' +
        '<span class="qf-channel"><i></i><b></b></span>' +
        '<div class="qf-qr"><img alt="WeChat QR" /></div>' +
        '<p class="qf-qr-label"></p>' +
        '<a class="qf-wa-btn" href="' + WA_URL + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35z"/><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.23-8.23 8.23z"/></svg><span></span></a>' +
        '<p class="qf-note"></p>' +
        '<div class="qf-phone"><span class="qf-phone-label"></span><a href="' + TEL_HREF + '">' + TEL_TEXT + '</a></div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.querySelector('.qf-qr img').src = BASE + 'assets/media/wechat-personal-qr.jpg';
    modal.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.hasAttribute && t.hasAttribute('data-qf-close')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) close();
    });
  }

  function render() {
    if (!modal) return;
    var c = copy();
    var title = modal.querySelector('h3');
    var sub = modal.querySelector('.qf-quote-sub');
    var box = modal.querySelector('.qf-quote-box');
    var badge = modal.querySelector('.qf-channel');
    var badgeText = badge.querySelector('b');
    var qrLabel = modal.querySelector('.qf-qr-label');
    var note = modal.querySelector('.qf-note');
    var waBtn = modal.querySelector('.qf-wa-btn');
    var phoneLabel = modal.querySelector('.qf-phone-label');

    title.textContent = c.title;
    sub.textContent = c.sub;
    box.classList.toggle('wx', channel === 'wechat');
    box.classList.toggle('wa', channel === 'whatsapp');
    waBtn.querySelector('span').textContent = c.waBtn;
    phoneLabel.textContent = c.phoneLabel;

    if (!channel) {
      badge.classList.add('pending');
      badgeText.textContent = c.loading;
      qrLabel.textContent = c.wxQr;
      note.textContent = c.wxNote;
    } else {
      badge.classList.remove('pending');
      badgeText.textContent = channel === 'wechat' ? c.wechat : c.whatsapp;
      qrLabel.textContent = channel === 'wechat' ? c.wxQr : '';
      note.textContent = channel === 'wechat' ? c.wxNote : c.waNote;
    }
    modal.querySelector('.qf-quote-close').setAttribute('aria-label', c.close);
  }

  function open() {
    build();
    render();
    modal.classList.add('open');
    document.body.classList.add('qf-lock');
    var btn = modal.querySelector('.qf-quote-close');
    if (btn) btn.focus({ preventScroll: true });
    detect();
  }

  function close() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('qf-lock');
  }

  function detect() {
    if (country !== null || detecting) return;
    detecting = true;
    render();

    var cached = null;
    try { cached = sessionStorage.getItem('qf_country'); } catch (e) {}
    if (cached !== null) {
      setCountry(cached === 'unknown' ? '' : cached);
      return;
    }

    var done = false;
    var timer = setTimeout(function () { finish(''); }, 2600);
    function finish(code) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      setCountry(code || '');
    }

    probe('https://ipwho.is/', function (d) {
      return d && d.success !== false && d.country_code;
    }).then(finish, function () {});
    probe('https://ipapi.co/json/', function (d) {
      return d && d.country_code;
    }).then(finish, function () {});
    probe('https://ipinfo.io/json', function (d) {
      return d && d.country;
    }).then(finish, function () {});
  }

  function probe(url, pick) {
    return requestJson(url).then(function (data) {
      var code = pick(data);
      if (!code) throw new Error('no country');
      return String(code).toUpperCase();
    });
  }

  function setCountry(code) {
    country = code || '';
    detecting = false;
    channel = country === 'CN' ? 'wechat' : (country ? 'whatsapp' : 'wechat');
    try { sessionStorage.setItem('qf_country', country || 'unknown'); } catch (e) {}
    render();
  }

  function requestJson(url) {
    return new Promise(function (resolve, reject) {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (ctrl) ctrl.abort();
        reject(new Error('timeout'));
      }, 2800);
      fetch(url, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
        .then(function (res) { return res.json(); })
        .then(function (data) { clearTimeout(timer); resolve(data); },
          function (err) { clearTimeout(timer); reject(err); });
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-quote]') : null;
    if (!t) return;
    e.preventDefault();
    open();
  });
})();
