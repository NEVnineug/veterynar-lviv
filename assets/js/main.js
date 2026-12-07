/* Ветсервіс — інтерактивність. Без залежностей. */
(function () {
  'use strict';
  var CFG = window.VETSERVICE || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.body.getAttribute('data-root') || './';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------ header / mobile bar */
  var header = $('[data-header]');
  var mbar = $('[data-mbar]');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (mbar) mbar.classList.toggle('is-on', y > 420 && !document.documentElement.classList.contains('menu-open'));
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ------------------------------------------------ dropdowns */
  var drops = $$('[data-drop]');
  function closeDrops(except) {
    drops.forEach(function (d) {
      if (d === except) return;
      d.classList.remove('is-open');
      var t = d.querySelector('[aria-expanded]'); if (t) t.setAttribute('aria-expanded', 'false');
    });
  }
  drops.forEach(function (d) {
    var trigger = d.querySelector('[aria-haspopup]');
    var timer;
    var open = function () { clearTimeout(timer); closeDrops(d); d.classList.add('is-open'); trigger.setAttribute('aria-expanded', 'true'); };
    var close = function () { timer = setTimeout(function () { d.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); }, 140); };
    d.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) open(); });
    d.addEventListener('mouseleave', function () { if (window.matchMedia('(hover: hover)').matches) close(); });
    trigger.addEventListener('click', function (e) {
      // посилання з підменю: перший клік відкриває, на пристроях з hover — перехід
      if (trigger.tagName === 'A' && window.matchMedia('(hover: hover)').matches) return;
      e.preventDefault();
      if (d.classList.contains('is-open')) { d.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); } else open();
    });
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); open(); var f = d.querySelector('.drop a'); if (f) f.focus(); }
    });
    d.addEventListener('focusout', function (e) { if (!d.contains(e.relatedTarget)) { d.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); } });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('[data-drop]')) closeDrops(); });

  /* ------------------------------------------------ mobile menu */
  var burger = $('[data-burger]');
  function setMenu(on) {
    document.documentElement.classList.toggle('menu-open', on);
    if (burger) { burger.setAttribute('aria-expanded', String(on)); burger.setAttribute('aria-label', on ? 'Закрити меню' : 'Меню'); }
    onScroll();
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!document.documentElement.classList.contains('menu-open')); });
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); closeDrops(); } });
  window.addEventListener('resize', function () { if (window.innerWidth > 1180) setMenu(false); });

  /* ------------------------------------------------ open-now status (Europe/Kyiv) */
  (function status() {
    if (!CFG.hours) return;
    var now;
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (t) { return (parts.filter(function (p) { return p.type === t; })[0] || {}).value; };
      var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')];
      now = { d: wd, m: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10) };
    } catch (e) { return; }
    var toMin = function (s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; };
    var h = CFG.hours[now.d];
    var isOpen = now.m >= toMin(h[0]) && now.m < toMin(h[1]);
    var text;
    if (isOpen) text = 'Зараз відкрито · до ' + h[1];
    else if (now.m < toMin(h[0])) text = 'Зараз зачинено · відкриємо о ' + h[0];
    else text = 'Зараз зачинено · відкриємо завтра о ' + CFG.hours[(now.d + 1) % 7][0];
    $$('[data-open-text]').forEach(function (el) { el.textContent = text; });
    $$('.dot').forEach(function (el) { el.classList.toggle('is-live', isOpen); el.classList.toggle('is-closed', !isOpen); });
  })();

  /* ------------------------------------------------ dialogs */
  function openDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    document.documentElement.style.overflow = 'hidden';
  }
  function closeDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
  }
  $$('dialog').forEach(function (dlg) {
    dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) closeDialog(dlg); // клік по фону
      if (e.target.closest('[data-close]')) closeDialog(dlg);
    });
  });

  var callModal = $('#call-modal');
  $$('[data-call]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); setMenu(false); openDialog(callModal); });
  });

  /* ------------------------------------------------ booking modal + prefill */
  var bookModal = $('#booking-modal');
  function prefill(form, opts) {
    var pf = form.querySelector('[data-prefill]');
    form.elements['service'].value = opts.service || '';
    form.elements['doctor'].value = opts.doctor || '';
    form.elements['source'].value = opts.source || location.pathname;
    var label = opts.doctor ? opts.doctor : opts.service ? opts.service : '';
    if (pf) {
      pf.hidden = !label;
      pf.querySelector('[data-prefill-text]').textContent = label;
      var imgBox = pf.querySelector('[data-prefill-img]');
      imgBox.innerHTML = opts.doctorId ? '<img src="' + root + 'assets/img/doctors/' + opts.doctorId + '-sm.webp" alt="" width="40" height="40">' : '';
    }
    if (opts.clinic) { var r = form.querySelector('input[name="clinic"][value="' + opts.clinic + '"]'); if (r) r.checked = true; }
    if (opts.service) {
      var map = { 'Вакцинація': 'Вакцинація', 'Чіпування': 'Чіпування', 'Стоматологія': 'Стоматологія', 'Хірургія': 'Хірургія', 'Check-Up': 'Check-Up', 'Лабораторна діагностика': 'Аналізи' };
      $$('[data-quick] button', form).forEach(function (b) { b.classList.toggle('is-on', b.textContent === map[opts.service]); });
    }
  }
  $$('[data-book]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (!bookModal) return;
      e.preventDefault();
      setMenu(false);
      closeDialog(callModal);
      var form = bookModal.querySelector('form');
      resetForm(form.closest('[data-form-wrap]'));
      var docName = btn.getAttribute('data-doctor');
      prefill(form, { service: btn.getAttribute('data-service') || (docName ? '' : document.body.getAttribute('data-service')), doctor: btn.getAttribute('data-doctor'), doctorId: btn.getAttribute('data-doctor-id'), clinic: btn.getAttribute('data-clinic'), source: btn.getAttribute('data-source') });
      openDialog(bookModal);
      setTimeout(function () {
        var target = form.querySelector('input[name="clinic"]:checked') ? form.elements['name'] : form.querySelector('input[name="clinic"]');
        if (target && window.matchMedia('(hover: hover)').matches) target.focus();
      }, 60);
    });
  });
  // pre-fill inline forms that are rendered with a preset
  $$('form[data-booking]').forEach(function (f) { f.elements['source'].value = location.pathname; });

  /* ------------------------------------------------ phone mask */
  function digitsOf(v) {
    var d = (v || '').replace(/\D/g, '');
    if (!d) return '';
    if (d.indexOf('380') === 0) return d.slice(0, 12);
    if (d.indexOf('80') === 0) return ('3' + d).slice(0, 12);
    if (d.indexOf('0') === 0) return ('38' + d).slice(0, 12);
    if (d.indexOf('38') === 0) return d.slice(0, 12);
    return ('380' + d).slice(0, 12);
  }
  function formatPhone(d) {
    if (!d) return '';
    var s = '+' + d.slice(0, 2);
    if (d.length > 2) s += ' (' + d.slice(2, 5);
    if (d.length >= 5) s += ')';
    if (d.length > 5) s += ' ' + d.slice(5, 8);
    if (d.length > 8) s += '-' + d.slice(8, 10);
    if (d.length > 10) s += '-' + d.slice(10, 12);
    return s;
  }
  var phoneOk = function (v) { return /^380\d{9}$/.test(digitsOf(v)); };
  $$('[data-phone]').forEach(function (inp) {
    // без автопідстановки «+38 (0» на фокусі: користувачі вводять номер з нуля і отримували подвійний «0»
    inp.addEventListener('blur', function () { if (digitsOf(inp.value).length <= 3) inp.value = ''; });
    inp.addEventListener('input', function (e) {
      var deleting = e.inputType && e.inputType.indexOf('delete') === 0;
      var d = digitsOf(inp.value);
      inp.value = deleting && d.length <= 3 ? inp.value : formatPhone(d);
      var f = inp.closest('.field'); if (f && phoneOk(inp.value)) f.classList.remove('is-invalid');
    });
  });

  /* ------------------------------------------------ quick purpose chips */
  $$('[data-quick]').forEach(function (box) {
    var ta = box.parentNode.querySelector('textarea');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      b.classList.toggle('is-on');
      var picked = $$('button.is-on', box).map(function (x) { return x.textContent; });
      var rest = ta.value.replace(/^\[[^\]]*\]\s*/, '');
      ta.value = (picked.length ? '[' + picked.join(', ') + '] ' : '') + rest;
    });
  });

  /* ------------------------------------------------ validation + submit */
  function setInvalid(el, bad) { var f = el.closest('.field'); if (f) f.classList.toggle('is-invalid', bad); return !bad; }
  function validate(form) {
    var ok = true, first = null;
    var check = function (el, bad) { if (!setInvalid(el, bad)) { ok = false; first = first || el; } };
    if (form.elements['clinic'] && form.querySelector('input[name="clinic"]')) check(form.querySelector('input[name="clinic"]'), !form.querySelector('input[name="clinic"]:checked'));
    if (form.elements['name']) check(form.elements['name'], form.elements['name'].value.trim().length < 2);
    if (form.elements['phone']) check(form.elements['phone'], !phoneOk(form.elements['phone'].value));
    if (form.hasAttribute('data-online')) {
      check(form.elements['purpose'], form.elements['purpose'].value.trim().length < 3);
      check(form.elements['agree'], !form.elements['agree'].checked);
    }
    if (first) first.focus();
    return ok;
  }
  $$('form .input, form input[type=radio], form input[type=checkbox]').forEach(function (el) {
    var clear = function () { var f = el.closest('.field'); if (f) f.classList.remove('is-invalid'); };
    el.addEventListener('change', clear);
    if (el.type !== 'tel') el.addEventListener('input', clear);
  });

  function send(payload) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    var opts = { method: 'POST', signal: ctrl ? ctrl.signal : undefined };
    if (CFG.format === 'json') {
      opts.headers = { 'Content-Type': 'application/json' };
      opts.body = JSON.stringify(payload.json);
    } else {
      opts.mode = 'no-cors'; // обробник WordPress відповідає редиректом без CORS — відповідь не читаємо
      opts.body = new URLSearchParams(payload.wp);
    }
    if (!CFG.endpoint) return Promise.reject(new Error('no-endpoint'));
    return fetch(CFG.endpoint, opts).then(function (r) {
      clearTimeout(t);
      if (CFG.format === 'json' && !r.ok) throw new Error('HTTP ' + r.status);
      return r;
    });
  }
  function track(name, data) {
    try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, data || {})); } catch (e) {}
  }
  function resetForm(wrap) {
    if (!wrap) return;
    wrap.classList.remove('is-sent');
    var f = wrap.querySelector('form');
    $$('.is-invalid', f).forEach(function (x) { x.classList.remove('is-invalid'); });
    var err = wrap.querySelector('[data-form-error]'); if (err) { err.classList.remove('is-on'); err.textContent = ''; }
  }
  $$('[data-form-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      var wrap = b.closest('[data-form-wrap]'); var f = wrap.querySelector('form');
      f.reset(); $$('[data-quick] button', f).forEach(function (x) { x.classList.remove('is-on'); });
      resetForm(wrap); f.elements['name'].focus();
    });
  });

  // honeypot проти ботів
  $$('form[data-booking], form[data-online]').forEach(function (f) {
    var hp = document.createElement('input');
    hp.type = 'text'; hp.name = 'website'; hp.tabIndex = -1; hp.autocomplete = 'off'; hp.className = 'sr-only'; hp.setAttribute('aria-hidden', 'true');
    f.appendChild(hp);
  });

  $$('form[data-booking]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var wrap = form.closest('[data-form-wrap]');
      var btn = form.querySelector('[type=submit]');
      var err = wrap.querySelector('[data-form-error]');
      var clinicKey = form.querySelector('input[name="clinic"]:checked').value;
      var clinic = (CFG.clinics || {})[clinicKey] || {};
      var phone = '+' + digitsOf(form.elements['phone'].value);
      var extra = [];
      if (form.elements['service'].value) extra.push('Послуга: ' + form.elements['service'].value);
      if (form.elements['doctor'].value) extra.push('Лікар: ' + form.elements['doctor'].value);
      var purpose = (extra.length ? extra.join('; ') + '. ' : '') + form.elements['purpose'].value.trim();
      var okPhone = wrap.querySelector('[data-ok-phone]');
      if (okPhone && clinic.tel) { okPhone.href = 'tel:' + clinic.tel; okPhone.textContent = clinic.phone; }
      if (form.elements['website'] && form.elements['website'].value) { wrap.classList.add('is-sent'); return; }
      btn.disabled = true; form.classList.add('is-loading'); err.classList.remove('is-on');
      send({
        wp: { action: 'clinic_appointment_submit', clinic_id: clinic.wpId || '', client_name: form.elements['name'].value.trim(), client_phone: phone, visit_purpose: purpose },
        json: { type: 'appointment', clinic: clinic.street, clinic_id: clinic.wpId, name: form.elements['name'].value.trim(), phone: phone, service: form.elements['service'].value, doctor: form.elements['doctor'].value, purpose: form.elements['purpose'].value.trim(), page: location.href },
      }).then(function () {
        wrap.classList.add('is-sent');
        track('generate_lead', { form: 'appointment', clinic: clinic.street, service: form.elements['service'].value, doctor: form.elements['doctor'].value });
        var ok = wrap.querySelector('.form__ok'); if (ok) { ok.setAttribute('tabindex', '-1'); ok.focus({ preventScroll: false }); }
      }).catch(function () {
        err.innerHTML = 'Не вдалося надіслати заявку. Будь ласка, зателефонуйте в клініку: <a href="tel:' + (clinic.tel || '') + '"><b>' + (clinic.phone || '') + '</b></a>';
        err.classList.add('is-on');
      }).then(function () { btn.disabled = false; form.classList.remove('is-loading'); });
    });
  });

  $$('form[data-online]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var wrap = form.closest('[data-form-wrap]');
      var btn = form.querySelector('[type=submit]');
      var err = wrap.querySelector('[data-form-error]');
      var phone = '+' + digitsOf(form.elements['phone'].value);
      var pay = CFG.paymentUrl;
      var go = function () {
        wrap.classList.add('is-sent');
        var link = wrap.querySelector('[data-pay-link]'); if (link && pay) link.href = pay;
        var timerEl = wrap.querySelector('[data-redirect-timer]'); var s = 5;
        var iv = setInterval(function () { s--; if (timerEl) timerEl.textContent = s; if (s <= 0) { clearInterval(iv); if (pay) window.location.href = pay; } }, 1000);
      };
      if (form.elements['website'] && form.elements['website'].value) { go(); return; }
      btn.disabled = true; form.classList.add('is-loading'); err.classList.remove('is-on');
      send({
        wp: { action: 'online_consultation_submit', agree: '1', name: form.elements['name'].value.trim(), phone: phone, purpose: form.elements['purpose'].value.trim() },
        json: { type: 'online', name: form.elements['name'].value.trim(), phone: phone, purpose: form.elements['purpose'].value.trim(), page: location.href },
      }).then(function () {
        track('generate_lead', { form: 'online_consultation' });
        go();
      }).catch(function () {
        err.innerHTML = 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: <a href="tel:+380987172934"><b>+38 (098) 717-29-34</b></a>';
        err.classList.add('is-on');
      }).then(function () { btn.disabled = false; form.classList.remove('is-loading'); });
    });
  });

  /* ------------------------------------------------ carousels */
  function bindCarousel(name) {
    var navs = $$('[data-carousel-nav="' + name + '"]');
    if (!navs.length) return;
    var visibleTrack = function () {
      return $$('[data-carousel="' + name + '"] .carousel__track').filter(function (t) { return t.offsetParent !== null; })[0];
    };
    var update = function () {
      var t = visibleTrack(); if (!t) return;
      navs.forEach(function (n) {
        n.querySelector('[data-prev]').disabled = t.scrollLeft < 8;
        n.querySelector('[data-next]').disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 8;
      });
    };
    navs.forEach(function (n) {
      n.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var t = visibleTrack(); if (!t) return;
        var card = t.firstElementChild; var step = card ? card.getBoundingClientRect().width + 19 : t.clientWidth * 0.8;
        var dir = b.hasAttribute('data-next') ? 1 : -1;
        t.scrollBy({ left: dir * step * Math.max(1, Math.floor(t.clientWidth / step)), behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    $$('[data-carousel="' + name + '"] .carousel__track').forEach(function (t) { t.addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true }); });
    window.addEventListener('resize', update);
    document.addEventListener('tabchange', update);
    update();
  }
  bindCarousel('docs');
  bindCarousel('rev');

  /* ------------------------------------------------ tabs (reviews) */
  $$('[role="tablist"]').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
      document.dispatchEvent(new Event('tabchange'));
    };
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); select(tabs[(k + d + tabs.length) % tabs.length], true); }
      });
    });
  });

  /* ------------------------------------------------ review "read more" */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-more]'); if (!b) return;
    var p = b.previousElementSibling; var open = p.classList.toggle('is-clamped');
    b.textContent = open ? 'Читати повністю' : 'Згорнути';
  });

  /* ------------------------------------------------ doctors filter */
  var docList = $('[data-doc-list]');
  if (docList) {
    var status = $('[data-filter-status]');
    $$('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        var tag = b.getAttribute('data-filter');
        $$('[data-filter]').forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
        var n = 0;
        $$('.doc-full', docList).forEach(function (d) {
          var show = !tag || d.getAttribute('data-tags').split('|').indexOf(tag) > -1;
          d.classList.toggle('is-hidden', !show); if (show) { n++; d.classList.add('is-in'); }
        });
        if (status) status.textContent = 'Показано лікарів: ' + n;
      });
    });
  }

  /* ------------------------------------------------ gallery lightbox */
  var lb = $('[data-lightbox]');
  if (lb) {
    var items = $$('[data-gallery] button');
    var img = lb.querySelector('img'); var count = lb.querySelector('[data-lb-count]'); var idx = 0;
    var show = function (k) { idx = (k + items.length) % items.length; img.src = items[idx].getAttribute('data-full'); count.textContent = (idx + 1) + ' / ' + items.length; };
    items.forEach(function (b, k) { b.addEventListener('click', function () { show(k); openDialog(lb); }); });
    lb.querySelector('[data-lb-prev]').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('[data-lb-next]').addEventListener('click', function () { show(idx + 1); });
    lb.querySelector('[data-lb-close]').addEventListener('click', function () { closeDialog(lb); });
    lb.addEventListener('click', function (e) { if (e.target.classList.contains('lightbox__inner')) closeDialog(lb); });
    lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
  }

  /* ------------------------------------------------ gallery: show more */
  var more = $('[data-gallery-more]');
  var gal = $('[data-gallery]');
  if (more && gal && gal.children.length > 16) {
    gal.classList.add('is-collapsed');
    more.hidden = false;
    more.addEventListener('click', function () {
      gal.classList.remove('is-collapsed');
      more.parentNode.removeChild(more);
      var next = gal.children[16]; if (next) next.focus();
    });
  }

  /* ------------------------------------------------ videos */
  $$('[data-play]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.closest('[data-video]'); var v = box.querySelector('video');
      $$('video').forEach(function (o) { if (o !== v && !o.hasAttribute('data-autoplay')) o.pause(); });
      box.classList.add('is-playing'); v.play();
    });
  });
  var auto = $$('video[data-autoplay]');
  if (auto.length && 'IntersectionObserver' in window && !reduce) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
      });
    }, { threshold: 0.35 });
    auto.forEach(function (v) { vio.observe(v); });
  }

  /* ------------------------------------------------ contacts: map switcher */
  var frame = $('[data-map-frame]');
  var cards = $$('[data-clinics] .clinic-card');
  cards.forEach(function (card) {
    var pick = function () {
      cards.forEach(function (c) {
        c.classList.toggle('is-active', c === card);
        var b = c.querySelector('[data-map-pick]');
        if (b) b.setAttribute('aria-pressed', String(c === card));
      });
      if (frame && frame.src !== card.getAttribute('data-map')) frame.src = card.getAttribute('data-map');
    };
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      pick();
    });
  });
  if (location.hash && frame) {
    var target = $('[data-clinics] ' + location.hash.replace(/[^#\w-]/g, ''));
    if (target) target.click();
  }

  /* ------------------------------------------------ reveal on scroll */
  var revs = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revs.forEach(function (el) { io.observe(el); });
  } else revs.forEach(function (el) { el.classList.add('is-in'); });
})();
