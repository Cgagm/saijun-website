/* ==========================================================
   在线咨询悬浮组件（WhatsApp + 微信 + 电话）
   - WhatsApp：wa.me 跳转；无法访问时提示改用微信/电话
   - 微信：弹出个人微信二维码
   - 电话：tel: 直接拨打
   - 语言跟随站点 qf_lang / qf:lang；中文界面优先微信/电话，外语优先 WhatsApp
   ========================================================== */
(function () {
  'use strict';
  if (document.getElementById('qfDock')) return;

  var WA_NUM = '8617868696220';              // +86 178 6869 6220
  var TEL_HREF = 'tel:+8618992982500';
  var WA_URL = 'https://wa.me/' + WA_NUM;
  var current = 'zh';

  var I18N = {
    zh: {
      wa: 'WhatsApp 在线咨询', wx: '微信咨询', tel: '电话咨询',
      wxTitle: '微信咨询', wxHint: '扫码或长按识别二维码', wxId: '微信 / 电话：18992982500',
      telTitle: '电话咨询', telHint: '点击号码可直接拨打，或复制后使用', copy: '复制号码', copied: '已复制', copyFail: '复制失败，请长按号码',
      close: '关闭', help: 'WhatsApp 打不开？请改用微信，或拨打 18992982500。',
      helpWx: '打开微信', call: '拨打电话'
    },
    en: {
      wa: 'Chat on WhatsApp', wx: 'WeChat', tel: 'Call us',
      wxTitle: 'WeChat Support', wxHint: 'Scan or long-press the QR code', wxId: 'WeChat / Tel: +86 189 9298 2500',
      telTitle: 'Call us', telHint: 'Tap the number to call, or copy it', copy: 'Copy number', copied: 'Copied', copyFail: 'Copy failed, long-press the number',
      close: 'Close', help: "Can't open WhatsApp? Use WeChat or call +86 189 9298 2500.",
      helpWx: 'Open WeChat', call: 'Call now'
    },
    ru: {
      wa: 'Чат в WhatsApp', wx: 'WeChat', tel: 'Позвонить',
      wxTitle: 'Поддержка WeChat', wxHint: 'Отсканируйте или удерживайте QR-код', wxId: 'WeChat / Тел.: +86 189 9298 2500',
      telTitle: 'Позвонить', telHint: 'Нажмите на номер, чтобы позвонить, или скопируйте', copy: 'Копировать', copied: 'Скопировано', copyFail: 'Не удалось скопировать',
      close: 'Закрыть', help: 'WhatsApp не открывается? Напишите в WeChat или позвоните +86 189 9298 2500.',
      helpWx: 'Открыть WeChat', call: 'Позвонить'
    },
    kk: {
      wa: 'WhatsApp чаты', wx: 'WeChat', tel: 'Қоңырау шалу',
      wxTitle: 'WeChat қолдауы', wxHint: 'QR кодты сканерлеңіз немесе басып ұстаңыз', wxId: 'WeChat / Тел.: +86 189 9298 2500',
      telTitle: 'Қоңырау шалу', telHint: 'Нөмірді басып қоңырау шалыңыз немесе көшіріңіз', copy: 'Көшіру', copied: 'Көшірілді', copyFail: 'Көшіру сәтсіз',
      close: 'Жабу', help: 'WhatsApp ашылмай ма? WeChat пайдаланыңыз немесе +86 189 9298 2500 нөміріне қоңырау шалыңыз.',
      helpWx: 'WeChat ашу', call: 'Қоңырау шалу'
    },
    ky: {
      wa: 'WhatsApp чат', wx: 'WeChat', tel: 'Чалуу',
      wxTitle: 'WeChat колдоо', wxHint: 'QR кодду скандаңыз же басып кармаңыз', wxId: 'WeChat / Тел.: +86 189 9298 2500',
      telTitle: 'Чалуу', telHint: 'Номерди басып чаалыңыз же көчүрүңүз', copy: 'Көчүрүү', copied: 'Көчүрүлдү', copyFail: 'Көчүрүү ишке ашкан жок',
      close: 'Жабу', help: 'WhatsApp ачылбай жатабы? WeChat колдонуңуз же +86 189 9298 2500 номерине чалыңыз.',
      helpWx: 'WeChat ачуу', call: 'Чалуу'
    },
    tg: {
      wa: 'Чат дар WhatsApp', wx: 'WeChat', tel: 'Занг задан',
      wxTitle: 'Дастгирии WeChat', wxHint: 'Рамзи QR-ро скан ё нигоҳ доред', wxId: 'WeChat / Тел.: +86 189 9298 2500',
      telTitle: 'Занг задан', telHint: 'Барои занг ба рақам пахш кунед ё нусхабардорӣ кунед', copy: 'Нусхабардорӣ', copied: 'Нусхабардорӣ шуд', copyFail: 'Нусхабардорӣ нашуд',
      close: 'Пӯшидан', help: 'WhatsApp кушода намешавад? WeChat-ро истифода баред ё ба +86 189 9298 2500 занг занед.',
      helpWx: 'Кушодани WeChat', call: 'Занг задан'
    },
    tk: {
      wa: 'WhatsApp çaty', wx: 'WeChat', tel: 'Jaň etmek',
      wxTitle: 'WeChat goldawy', wxHint: 'QR kody skanerläň ýa-da basyp saklaň', wxId: 'WeChat / Tel.: +86 189 9298 2500',
      telTitle: 'Jaň etmek', telHint: 'Jaň etmek üçin belgä basyň ýa-da göçüriň', copy: 'Göçürmek', copied: 'Göçürildi', copyFail: 'Göçürip bolmady',
      close: 'Ýapmak', help: 'WhatsApp açylmaýarmy? WeChat ulanyň ýa-da +86 189 9298 2500 belgisine jaň ediň.',
      helpWx: 'WeChat açmak', call: 'Jaň etmek'
    },
    uz: {
      wa: 'WhatsApp chat', wx: 'WeChat', tel: "Qo'ng'iroq qilish",
      wxTitle: "WeChat qo'llab-quvvatlash", wxHint: 'QR kodni skanerlang yoki bosib turing', wxId: "WeChat / Tel.: +86 189 9298 2500",
      telTitle: "Qo'ng'iroq qilish", telHint: "Qo'ng'iroq qilish uchun raqamni bosing yoki nusxalang", copy: 'Nusxalash', copied: 'Nusxalandi', copyFail: 'Nusxalash amalga oshmadi',
      close: 'Yopish', help: "WhatsApp ochilmayaptimi? WeChat'dan foydalaning yoki +86 189 9298 2500 raqamiga qo'ng'iroq qiling.",
      helpWx: "WeChat'ni ochish", call: "Qo'ng'iroq qilish"
    }
  };

  var CSS = [
    '.qf-dock{position:fixed;right:calc(28px + env(safe-area-inset-right,0px));bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:95;display:flex;flex-direction:column;gap:10px;align-items:flex-end;font-family:inherit;}',
    '.qf-dock-btn{position:relative;width:52px;height:52px;border:0;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;box-shadow:0 10px 26px -10px rgba(0,0,0,.65);transition:transform .3s var(--ease,cubic-bezier(.2,.8,.2,1)),box-shadow .3s;}',
    '.qf-dock-btn svg{width:26px;height:26px;display:block;fill:currentColor;}',
    '.qf-dock-btn:hover{transform:translateY(-2px) scale(1.04);}',
    '.qf-dock-wa{background:linear-gradient(160deg,#2ee06f,#1faa52);}',
    '.qf-dock-wx{background:linear-gradient(160deg,#12c86b,#07934d);}',
    '.qf-dock-tel{background:linear-gradient(160deg,#4aa3ff,#1f6fe0);}',
    '.qf-dock-wx[aria-expanded="true"]{box-shadow:0 0 0 3px rgba(18,200,107,.28),0 10px 26px -10px rgba(0,0,0,.65);}',
    '.qf-wx-panel{position:absolute;right:64px;bottom:0;width:236px;padding:18px 18px 16px;border-radius:16px;background:rgba(14,17,21,.97);border:1px solid rgba(255,255,255,.14);box-shadow:0 24px 60px -20px rgba(0,0,0,.8);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);opacity:0;visibility:hidden;transform:translateY(8px) scale(.97);transform-origin:bottom right;transition:opacity .25s,transform .25s,visibility .25s;text-align:center;}',
    '.qf-wx-panel.on{opacity:1;visibility:visible;transform:none;}',
    '.qf-wx-panel h4{margin:0 0 10px;font-size:14px;letter-spacing:1px;color:#fff;font-weight:600;}',
    '.qf-wx-panel .qf-wx-qr{width:168px;height:168px;margin:0 auto;border-radius:10px;overflow:hidden;background:#fff;padding:6px;}',
    '.qf-wx-panel .qf-wx-qr img{width:100%;height:100%;object-fit:contain;display:block;}',
    '.qf-wx-panel p{margin:10px 0 0;font-size:11.5px;line-height:1.7;color:rgba(255,255,255,.66);}',
    '.qf-wx-panel .qf-wx-id{margin-top:6px;font-size:11px;letter-spacing:.4px;color:rgba(255,255,255,.42);}',
    '.qf-wx-close{position:absolute;right:8px;top:8px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:rgba(255,255,255,.72);font-size:16px;line-height:1;cursor:pointer;}',
    '.qf-wx-close:hover{background:rgba(255,255,255,.16);color:#fff;}',
    '.qf-tel-panel{position:absolute;right:64px;bottom:0;width:236px;padding:18px 18px 16px;border-radius:16px;background:rgba(14,17,21,.97);border:1px solid rgba(255,255,255,.14);box-shadow:0 24px 60px -20px rgba(0,0,0,.8);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);opacity:0;visibility:hidden;transform:translateY(8px) scale(.97);transform-origin:bottom right;transition:opacity .25s,transform .25s,visibility .25s;text-align:center;}',
    '.qf-tel-panel.on{opacity:1;visibility:visible;transform:none;}',
    '.qf-tel-panel h4{margin:0 0 8px;font-size:14px;letter-spacing:1px;color:#fff;font-weight:600;}',
    '.qf-tel-num{display:block;margin:2px 0 8px;font-size:19px;font-weight:600;letter-spacing:.5px;color:#7db6ff;text-decoration:none;}',
    '.qf-tel-num:hover{color:#a8ccff;}',
    '.qf-tel-panel p{margin:0;font-size:11.5px;line-height:1.7;color:rgba(255,255,255,.62);}',
    '.qf-tel-copy{width:100%;height:34px;margin-top:12px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.09);color:#fff;font-size:12px;letter-spacing:.5px;cursor:pointer;font-family:inherit;transition:background .2s;}',
    '.qf-tel-copy:hover{background:rgba(255,255,255,.17);}',
    '.qf-tel-copy.done{background:#1f6fe0;border-color:#1f6fe0;}',
    '.qf-tel-close{position:absolute;right:8px;top:8px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:rgba(255,255,255,.72);font-size:16px;line-height:1;cursor:pointer;}',
    '.qf-tel-close:hover{background:rgba(255,255,255,.16);color:#fff;}',
    '.qf-wa-help{position:fixed;right:calc(92px + env(safe-area-inset-right,0px));bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:96;width:258px;padding:14px 16px 13px;border-radius:14px;background:rgba(14,17,21,.97);border:1px solid rgba(255,255,255,.14);box-shadow:0 20px 50px -18px rgba(0,0,0,.8);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .25s,transform .25s,visibility .25s;font-size:12.5px;line-height:1.65;color:rgba(255,255,255,.84);}',
    '.qf-wa-help.on{opacity:1;visibility:visible;transform:none;}',
    '.qf-wa-help p{margin:0 0 10px;}',
    '.qf-wa-help .qf-wa-actions{display:flex;gap:8px;flex-wrap:wrap;}',
    '.qf-wa-help .qf-wa-act{display:inline-flex;align-items:center;justify-content:center;height:30px;padding:0 12px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:#fff;font-size:12px;text-decoration:none;cursor:pointer;font-family:inherit;}',
    '.qf-wa-help .qf-wa-act:hover{background:rgba(255,255,255,.16);}',
    '.qf-wa-help .qf-wa-call{background:#1f6fe0;border-color:#1f6fe0;}',
    '.qf-wa-help .qf-wa-close{position:absolute;right:6px;top:6px;width:26px;height:26px;border:0;border-radius:50%;background:transparent;color:rgba(255,255,255,.65);font-size:15px;line-height:1;cursor:pointer;}',
    '.qf-wa-help .qf-wa-close:hover{background:rgba(255,255,255,.1);color:#fff;}',
    '@media (max-width:560px){',
    '.qf-dock{right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(72px + env(safe-area-inset-bottom,0px));gap:9px;}',
    '.qf-dock-btn{width:46px;height:46px;}',
    '.qf-dock-btn svg{width:23px;height:23px;}',
    '.qf-wx-panel{width:214px;right:56px;padding:16px 14px 14px;}',
    '.qf-wx-panel .qf-wx-qr{width:148px;height:148px;}',
    '.qf-tel-panel{width:214px;right:56px;padding:16px 14px 14px;}',
    '.qf-tel-num{font-size:17px;}',
    '.qf-wa-help{right:calc(72px + env(safe-area-inset-right,0px));bottom:calc(80px + env(safe-area-inset-bottom,0px));width:226px;padding:13px 14px 12px;}',
    '}'
  ].join('');

  var langMap = { 'zh-cn': 'zh', 'zh': 'zh', 'en': 'en', 'ru': 'ru', 'kk': 'kk', 'ky': 'ky', 'tg': 'tg', 'tk': 'tk', 'uz': 'uz' };

  function detectLang() {
    var l = '';
    try { l = localStorage.getItem('qf_lang') || ''; } catch (e) {}
    if (!l) l = (document.documentElement.getAttribute('lang') || 'zh').toLowerCase();
    return langMap[l] || langMap[l.slice(0, 2)] || 'zh';
  }

  var dock, waBtn, wxBtn, telBtn, panel, telPanel, telCopy, qrImg, help, helpText, helpWxBtn, callBtn;
  var helpTimer = null;

  function t(key) {
    var d = I18N[current] || I18N.zh;
    return d[key] || I18N.zh[key];
  }

  function orderDock() {
    var seq = current === 'zh' ? [wxBtn, telBtn, waBtn] : [waBtn, wxBtn, telBtn];
    for (var i = 0; i < seq.length; i++) dock.appendChild(seq[i]);
    dock.appendChild(panel);
    dock.appendChild(telPanel);
  }

  function applyLang(code) {
    current = I18N[code] ? code : 'zh';
    if (!waBtn) return;
    waBtn.setAttribute('aria-label', t('wa'));
    waBtn.setAttribute('title', t('wa'));
    wxBtn.setAttribute('aria-label', t('wx'));
    wxBtn.setAttribute('title', t('wx'));
    telBtn.setAttribute('aria-label', t('tel'));
    telBtn.setAttribute('title', t('tel'));
    panel.querySelector('h4').textContent = t('wxTitle');
    panel.querySelector('.qf-wx-hint').textContent = t('wxHint');
    panel.querySelector('.qf-wx-id').textContent = t('wxId');
    panel.querySelector('.qf-wx-close').setAttribute('aria-label', t('close'));
    if (telPanel) {
      telPanel.querySelector('h4').textContent = t('telTitle');
      telPanel.querySelector('.qf-tel-hint').textContent = t('telHint');
      telPanel.querySelector('.qf-tel-close').setAttribute('aria-label', t('close'));
      telCopy.textContent = t('copy');
      telCopy.classList.remove('done');
    }
    if (helpText) {
      helpText.textContent = t('help');
      helpWxBtn.textContent = t('helpWx');
      callBtn.textContent = t('call');
      help.querySelector('.qf-wa-close').setAttribute('aria-label', t('close'));
    }
    orderDock();
  }

  function closePanel() {
    panel.classList.remove('on');
    wxBtn.setAttribute('aria-expanded', 'false');
  }

  function closeTel() {
    telPanel.classList.remove('on');
    telBtn.setAttribute('aria-expanded', 'false');
  }

  function copyTel() {
    var val = '+8618992982500';
    function done(ok) {
      telCopy.textContent = ok ? t('copied') : t('copyFail');
      telCopy.classList.toggle('done', ok);
      setTimeout(function () {
        telCopy.textContent = t('copy');
        telCopy.classList.remove('done');
      }, 2000);
    }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        done(ok);
      } catch (e) { done(false); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  function hideHelp() {
    help.classList.remove('on');
    if (helpTimer) { clearTimeout(helpTimer); helpTimer = null; }
  }

  function showHelp() {
    closePanel();
    if (telPanel) closeTel();
    help.classList.add('on');
    if (helpTimer) clearTimeout(helpTimer);
    helpTimer = setTimeout(hideHelp, 15000);
  }

  function probeWhatsApp() {
    var settled = false, ctrl = null, timer = null;
    function finish(ok) {
      if (settled) return;
      settled = true;
      if (timer) { clearTimeout(timer); timer = null; }
      if (!ok) showHelp();
    }
    try {
      ctrl = new AbortController();
      timer = setTimeout(function () {
        try { ctrl.abort(); } catch (e) {}
        finish(false);
      }, 4000);
      fetch(WA_URL, { mode: 'no-cors', cache: 'no-store', credentials: 'omit', signal: ctrl.signal })
        .then(function () { finish(true); }, function () { finish(false); });
    } catch (e) {
      finish(false);
    }
  }

  function build() {
    var style = document.createElement('style');
    style.id = 'qfDockStyle';
    style.textContent = CSS;
    document.head.appendChild(style);

    dock = document.createElement('div');
    dock.className = 'qf-dock';
    dock.id = 'qfDock';

    waBtn = document.createElement('a');
    waBtn.className = 'qf-dock-btn qf-dock-wa';
    waBtn.href = WA_URL;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener';
    waBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35z"/><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.23-8.23 8.23z"/></svg>';

    wxBtn = document.createElement('button');
    wxBtn.type = 'button';
    wxBtn.className = 'qf-dock-btn qf-dock-wx';
    wxBtn.setAttribute('aria-expanded', 'false');
    wxBtn.setAttribute('aria-controls', 'qfWxPanel');
    wxBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.3 4C5.3 4 2 6.8 2 10.2c0 1.9 1 3.6 2.7 4.7l-.7 2.1 2.4-1.2c.9.3 1.9.4 2.9.4h.5c-.2-.6-.3-1.2-.3-1.9 0-3.4 3.2-6.2 7.2-6.2h.4C16.5 5.7 13.2 4 9.3 4zm-2.5 3.2c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9zm5 0c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z"/><path d="M22 14.3c0-2.8-2.8-5.1-6.1-5.1s-6.1 2.3-6.1 5.1 2.8 5.1 6.1 5.1c.7 0 1.4-.1 2-.3l2 1-.6-1.7c1.6-.9 2.7-2.4 2.7-4.1zm-8.1-1.2c.4 0 .8.3.8.8s-.3.8-.8.8-.8-.3-.8-.8.3-.8.8-.8zm4.1 0c.4 0 .8.3.8.8s-.3.8-.8.8-.8-.3-.8-.8.3-.8.8-.8z"/></svg>';

    telBtn = document.createElement('button');
    telBtn.type = 'button';
    telBtn.className = 'qf-dock-btn qf-dock-tel';
    telBtn.setAttribute('aria-expanded', 'false');
    telBtn.setAttribute('aria-controls', 'qfTelPanel');
    telBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.85 21 3 13.15 3 3c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>';

    panel = document.createElement('div');
    panel.className = 'qf-wx-panel';
    panel.id = 'qfWxPanel';
    panel.setAttribute('role', 'dialog');
    panel.innerHTML =
      '<button type="button" class="qf-wx-close" aria-label="关闭">×</button>' +
      '<h4></h4>' +
      '<div class="qf-wx-qr"><img alt="WeChat QR" /></div>' +
      '<p class="qf-wx-hint"></p>' +
      '<p class="qf-wx-id"></p>';

    var script = document.currentScript;
    var base = 'assets/media/wechat-personal-qr.jpg';
    if (script && script.src) {
      base = script.src.replace(/assets\/js\/contact-widget\.js.*$/, '') + 'assets/media/wechat-personal-qr.jpg';
    }
    qrImg = panel.querySelector('img');
    qrImg.src = base;

    telPanel = document.createElement('div');
    telPanel.className = 'qf-tel-panel';
    telPanel.id = 'qfTelPanel';
    telPanel.setAttribute('role', 'dialog');
    telPanel.innerHTML =
      '<button type="button" class="qf-tel-close" aria-label="关闭">×</button>' +
      '<h4></h4>' +
      '<a class="qf-tel-num" href="' + TEL_HREF + '">+86 189 9298 2500</a>' +
      '<p class="qf-tel-hint"></p>' +
      '<button type="button" class="qf-tel-copy"></button>';
    telCopy = telPanel.querySelector('.qf-tel-copy');

    help = document.createElement('div');
    help.className = 'qf-wa-help';
    help.id = 'qfWaHelp';
    help.setAttribute('role', 'status');
    help.setAttribute('aria-live', 'polite');
    help.innerHTML =
      '<button type="button" class="qf-wa-close" aria-label="关闭">×</button>' +
      '<p class="qf-wa-txt"></p>' +
      '<div class="qf-wa-actions">' +
      '<button type="button" class="qf-wa-act qf-wa-wx"></button>' +
      '<a class="qf-wa-act qf-wa-call" href="' + TEL_HREF + '"></a>' +
      '</div>';
    helpText = help.querySelector('.qf-wa-txt');
    helpWxBtn = help.querySelector('.qf-wa-wx');
    callBtn = help.querySelector('.qf-wa-call');

    dock.appendChild(waBtn);
    dock.appendChild(wxBtn);
    dock.appendChild(telBtn);
    dock.appendChild(panel);
    dock.appendChild(telPanel);
    document.body.appendChild(dock);
    document.body.appendChild(help);

    waBtn.addEventListener('click', function () { probeWhatsApp(); });
    wxBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      hideHelp();
      closeTel();
      var open = panel.classList.toggle('on');
      wxBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    telBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      hideHelp();
      closePanel();
      var open = telPanel.classList.toggle('on');
      telBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    telPanel.addEventListener('click', function (e) { e.stopPropagation(); });
    panel.querySelector('.qf-wx-close').addEventListener('click', closePanel);
    telPanel.querySelector('.qf-tel-close').addEventListener('click', closeTel);
    telCopy.addEventListener('click', copyTel);
    help.querySelector('.qf-wa-close').addEventListener('click', hideHelp);
    helpWxBtn.addEventListener('click', function () {
      hideHelp();
      panel.classList.add('on');
      wxBtn.setAttribute('aria-expanded', 'true');
    });
    document.addEventListener('click', function () {
      if (panel.classList.contains('on')) closePanel();
      if (telPanel.classList.contains('on')) closeTel();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (panel.classList.contains('on')) closePanel();
        if (telPanel.classList.contains('on')) closeTel();
        hideHelp();
      }
    });
    document.addEventListener('qf:lang', function (e) {
      applyLang(e && e.detail ? e.detail : detectLang());
    });

    applyLang(detectLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
