import { SITE, CLINICS, SERVICES, NOTICE, DOCTORS } from './data.mjs';

export const VERSION = '1.0.0';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------- icons (inline sprite)
const ICONS = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  'arrow-ne': '<path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  chevron: '<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  phone: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  pin: '<path d="M12 21s-7-6.1-7-11.5a7 7 0 1 1 14 0C19 14.9 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  clock: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  close: '<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  star: '<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.6l6.1-.8L12 3.2Z" fill="currentColor"/>',
  play: '<path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor"/>',
  alert: '<path d="M12 3.5 2.8 19.5h18.4L12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 10v4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.1" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="8" r="1.1" fill="currentColor"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 3v4M16 3v4M3.5 10h17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  telegram: '<path d="m20.5 4.5-17 6.6c-.9.3-.9 1.6 0 1.9l4.1 1.4 1.6 5c.2.7 1.1.9 1.6.4l2.4-2.2 4.3 3.2c.6.4 1.4.1 1.6-.6L22 5.8c.2-.9-.7-1.6-1.5-1.3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m8 14.2 8.5-6.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/>',
  facebook: '<path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5l.5-3.5h-3V9a.5.5 0 0 1 .5-.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m8.8 12 2.2 2.2 4.2-4.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  flask: '<path d="M9.5 3.5h5M10 3.5v5.2L4.8 18a1.8 1.8 0 0 0 1.6 2.6h11.2a1.8 1.8 0 0 0 1.6-2.6L14 8.7V3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 14.5h9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  paw: '<ellipse cx="7" cy="9" rx="2" ry="2.6" fill="currentColor"/><ellipse cx="12" cy="6.5" rx="2" ry="2.6" fill="currentColor"/><ellipse cx="17" cy="9" rx="2" ry="2.6" fill="currentColor"/><path d="M12 11.5c-3 0-5.5 3.6-5.5 6 0 1.5 1.2 2.5 2.7 2.5 1.2 0 1.8-.6 2.8-.6s1.6.6 2.8.6c1.5 0 2.7-1 2.7-2.5 0-2.4-2.5-6-5.5-6Z" fill="currentColor"/>',
  heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.4 4.4 0 0 1 12 7.3 4.4 4.4 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 20.5v-6h5v6" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  pulse: '<path d="M3 12h4l2-5 4 10 2-5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  team: '<circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 19.5c.6-3.3 3-5.2 6-5.2s5.4 1.9 6 5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M15.5 5.2a3.2 3.2 0 0 1 0 6.1M17.5 14.6c1.8.7 3.1 2.4 3.5 4.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  google: '<path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.4 14a6 6 0 0 1 0-3.9V7.4H3.1a10 10 0 0 0 0 9.1L6.4 14Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4l3.3 2.6C7.2 7.8 9.4 6 12 6Z"/>',
  route: '<circle cx="6" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="6" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 18H16a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5v-8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18M7 15h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
};
export const sprite = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</defs></svg>`;
export const i = (name, cls = '') => `<svg class="ico ${name === 'arrow' ? 'ico--arrow' : ''} ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
export const stars = (n = 5) => `<span class="stars" role="img" aria-label="Оцінка ${n} з 5">${[1, 2, 3, 4, 5].map((k) => i('star', k > n ? 'off' : '')).join('')}</span>`;

// ---------------------------------------------------------------- helpers
export const svcBy = (slug) => SERVICES.find((s) => s.slug === slug);
export const docsForService = (s) => (s.tags?.length ? DOCTORS.filter((d) => d.tags.some((t) => s.tags.includes(t))) : []);
export const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });
export const plural = (n, [one, few, many]) => { const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many; };

// Кнопка запису. href — запасний варіант без JS (форма на сторінці контактів)
export const bookBtn = (u, { label = 'Записатися на прийом', cls = '', service = '', doctor = '', clinic = '', source = '' } = {}) =>
  `<a class="btn ${cls}" href="${u('contacts/')}#booking" data-book${service ? ` data-service="${esc(service)}"` : ''}${doctor ? ` data-doctor="${esc(doctor)}"` : ''}${clinic ? ` data-clinic="${clinic}"` : ''}${source ? ` data-source="${esc(source)}"` : ''}>${label}${i('arrow')}<span class="spinner"></span></a>`;

// ---------------------------------------------------------------- booking form (used inline and in modal)
export const bookingForm = (u, { id = 'bf', title = 'Запис на прийом', sub = 'Оберіть клініку та залиште контакти — адміністратор передзвонить, щоб узгодити дату й час візиту.', heading = 'h3', preset = {} } = {}) => `
<div class="form-wrap" data-form-wrap>
<form class="form" data-booking novalidate>
  <div><${heading} id="${id}-title">${title}</${heading}></div>
  <p class="form__sub">${sub}</p>
  <div class="prefill" data-prefill ${preset.label ? '' : 'hidden'}>
    <span data-prefill-img></span>
    <div><small class="muted">Ви записуєтесь:</small><b data-prefill-text>${esc(preset.label || '')}</b></div>
  </div>
  <input type="hidden" name="service" value="${esc(preset.service || '')}">
  <input type="hidden" name="doctor" value="${esc(preset.doctor || '')}">
  <input type="hidden" name="source" value="">
  <fieldset class="field" style="border:0;padding:0;margin:0">
    <legend class="label" style="padding:0;margin-bottom:.45rem;font-weight:600;font-size:.86rem">Клініка</legend>
    <div class="choices">
      ${CLINICS.map((c) => `<label class="choice"><input type="radio" name="clinic" value="${c.id}" ${preset.clinic === c.id ? 'checked' : ''} required><span>${c.street}<small>${c.phone}</small></span></label>`).join('')}
    </div>
    <span class="field__err">Оберіть клініку</span>
  </fieldset>
  <div class="field">
    <label for="${id}-name">Ваше ім’я</label>
    <input class="input" id="${id}-name" name="name" autocomplete="given-name" placeholder="Наприклад, Олена" required minlength="2" maxlength="60">
    <span class="field__err">Вкажіть, будь ласка, ім’я</span>
  </div>
  <div class="field">
    <label for="${id}-phone">Номер телефону</label>
    <input class="input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required data-phone>
    <span class="field__err">Вкажіть коректний номер у форматі +38 (0XX) XXX-XX-XX</span>
  </div>
  <div class="field">
    <label for="${id}-goal">Мета візиту <small>необов’язково</small></label>
    <div class="quick" data-quick>
      ${['Огляд', 'Вакцинація', 'Чіпування', 'Аналізи', 'Стоматологія', 'Хірургія', 'Check-Up'].map((q) => `<button type="button">${q}</button>`).join('')}
    </div>
    <textarea class="input" id="${id}-goal" name="purpose" rows="3" maxlength="800" placeholder="Коротко опишіть, що турбує, вид і вік тварини"></textarea>
  </div>
  <div class="form__error" role="alert" data-form-error></div>
  <button class="btn btn--lg btn--block" type="submit">Надіслати заявку${i('arrow')}<span class="spinner"></span></button>
  <p class="form__legal">Натискаючи «Надіслати», ви погоджуєтесь на обробку персональних даних відповідно до <a href="${u('privacy-policy/')}">політики конфіденційності</a>.</p>
</form>
<div class="form__ok" role="status" aria-live="polite">
  <div class="ok-ico">${i('check')}</div>
  <h3>Дякуємо! Заявку надіслано</h3>
  <p>Ваш запит отримала обрана клініка. Очікуйте на дзвінок адміністратора найближчим часом.</p>
  <p class="muted" style="font-size:.88rem">Якщо випадок терміновий — телефонуйте: <a data-ok-phone href="tel:${CLINICS[0].tel}">${CLINICS[0].phone}</a></p>
  <button class="btn btn--ghost btn--sm" type="button" data-form-reset>Надіслати ще одну заявку</button>
</div>
</div>`;

// ---------------------------------------------------------------- layout
const NAV = [
  { key: 'services', label: 'Послуги', href: 'services/', mega: true },
  { key: 'checkup', label: 'Check-Up', href: 'check-up/' },
  { key: 'doctors', label: 'Лікарі', href: 'nashi-spetsialisty/' },
  { key: 'reviews', label: 'Відгуки', href: 'nashi-kliyenty/' },
  { key: 'owners', label: 'Власникам', href: 'information-for-owners/', drop: [['information-for-owners/', 'Корисні статті', 'Поради лікарів для дому та подорожей'], ['news/', 'Новини', 'Важливі оголошення клініки'], ['online-konsultaciya/', 'Онлайн-консультація', '500 грн · 30 хв у Telegram']] },
  { key: 'contacts', label: 'Контакти', href: 'contacts/' },
];

const header = (u, active) => `
<aside class="topbar" aria-label="Оголошення клініки">
  <div class="wrap">
    <p class="topbar__notice">${i('alert')}<span><span class="t-long">${NOTICE.short}<span class="more-long"> Крім самої вакцинації проти сказу.</span></span><span class="t-short">Прийом — лише зі щепленням від сказу.</span></span> <a href="${u('news/new-1/')}">Детальніше</a></p>
    <div class="topbar__meta">
      <span class="topbar__status hide-md" data-open-status><span class="dot is-live"></span><span data-open-text>${SITE.hoursText}</span></span>
      <a href="${u('online-konsultaciya/')}">${i('telegram')}Онлайн-консультація · ${SITE.onlinePrice} грн</a>
    </div>
  </div>
</aside>
<header class="header" data-header>
  <div class="wrap">
    <a class="logo" href="${u('')}" aria-label="Ветсервіс — на головну"><img src="${u('assets/img/brand/logo.webp')}" alt="Ветсервіс" width="300" height="179"></a>
    <nav class="nav" aria-label="Головне меню">
      <ul>
        ${NAV.map((n) => {
          const cur = n.key === active ? ' aria-current="page"' : '';
          if (n.mega) return `<li class="nav__item" data-drop>
          <a class="nav__link${n.key === active ? ' is-active' : ''}" href="${u(n.href)}" aria-haspopup="true" aria-expanded="false">${n.label}${i('chevron')}</a>
          <div class="drop mega">
            <div class="mega__grid">${SERVICES.map((s) => `<a href="${u('services/' + s.slug + '/')}"><img src="${u('assets/img/services/' + s.icon + '.webp')}" alt="" width="38" height="38" loading="lazy">${s.name}</a>`).join('')}</div>
            <div class="mega__side">
              <a class="mega__card mega__card--dark" href="${u('check-up/')}"><b>Check-Up</b><span>Комплексна діагностика: огляд, аналізи, УЗД та ЕХО</span><span class="price">від 2800 грн</span></a>
              <a class="mega__card" href="${u('online-konsultaciya/')}"><b>Онлайн-консультація</b><span>Відповімо на запитання в Telegram без поїздки до клініки</span><span class="price">500 грн · 30 хв</span></a>
              <a class="mega__all" href="${u('services/')}">Усі послуги →</a>
            </div>
          </div></li>`;
          if (n.drop) return `<li class="nav__item" data-drop>
          <a class="nav__link${n.key === active ? ' is-active' : ''}" href="${u(n.href)}" aria-haspopup="true" aria-expanded="false">${n.label}${i('chevron')}</a>
          <div class="drop">${n.drop.map(([h, t, s]) => `<a href="${u(h)}">${t}<small>${s}</small></a>`).join('')}</div></li>`;
          return `<li><a class="nav__link" href="${u(n.href)}"${cur}>${n.label}</a></li>`;
        }).join('')}
      </ul>
    </nav>
    <div class="header__actions">
      <div class="callbtn nav__item" data-drop>
        <button type="button" aria-haspopup="true" aria-expanded="false"><span class="callbtn__ico">${i('phone')}</span>Зателефонувати${i('chevron')}</button>
        <div class="drop calldrop">
          <p class="calldrop__head"><span class="dot is-live" data-open-dot></span><span data-open-text>${SITE.hoursText}</span></p>
          ${CLINICS.map((c) => `<a class="phone-row" href="tel:${c.tel}"><span><b>${c.street}</b><span>${c.phone}</span></span>${i('phone')}</a>`).join('')}
        </div>
      </div>
      <a class="iconbtn" href="${u('contacts/')}" data-call aria-label="Зателефонувати">${i('phone')}</a>
      ${bookBtn(u, { label: 'Записатися', cls: 'btn--sm' })}
      <button class="burger" type="button" aria-label="Меню" aria-expanded="false" aria-controls="mnav" data-burger><span></span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" aria-label="Мобільне меню">
  <ul class="mnav__list">
    <li><details><summary>Послуги ${i('chevron')}</summary><div class="mnav__sub">${SERVICES.map((s) => `<a href="${u('services/' + s.slug + '/')}">${s.name}</a>`).join('')}<a href="${u('services/')}"><b>Усі послуги</b></a></div></details></li>
    <li><a href="${u('check-up/')}">Check-Up ${i('arrow')}</a></li>
    <li><a href="${u('online-konsultaciya/')}">Онлайн-консультація ${i('arrow')}</a></li>
    <li><a href="${u('nashi-spetsialisty/')}">Лікарі ${i('arrow')}</a></li>
    <li><a href="${u('nashi-kliyenty/')}">Відгуки та фото ${i('arrow')}</a></li>
    <li><a href="${u('information-for-owners/')}">Власникам ${i('arrow')}</a></li>
    <li><a href="${u('contacts/')}">Контакти ${i('arrow')}</a></li>
  </ul>
  <div class="mnav__calls">
    <h3>Зателефонувати в клініку</h3>
    ${CLINICS.map((c) => `<a href="tel:${c.tel}"><span><b>${c.street}</b><span>${c.phone}</span></span><span class="callbtn__ico">${i('phone')}</span></a>`).join('')}
  </div>
  <div class="mnav__cta">${bookBtn(u, { cls: 'btn--lg btn--block' })}</div>
</div>`;

const footer = (u) => `
<footer class="footer">
  <div class="wrap">
    <div class="footer__top">
      <div class="footer__brand">
        <img src="${u('assets/img/brand/logo-light.webp')}" alt="Ветсервіс" width="300" height="179" loading="lazy">
        <p>${SITE.slogan}</p>
        <div class="social">
          <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram «Ветсервіс»">${i('instagram')}</a>
          <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook «Ветсервіс»">${i('facebook')}</a>
        </div>
      </div>
      <div>
        <h3>Клініки</h3>
        <ul>${CLINICS.map((c) => `<li class="footer__clinic"><span>${c.street}</span><a href="tel:${c.tel}">${c.phone}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h3>Пацієнтам</h3>
        <ul>
          <li><a href="${u('services/')}">Послуги</a></li>
          <li><a href="${u('check-up/')}">Check-Up</a></li>
          <li><a href="${u('online-konsultaciya/')}">Онлайн-консультація</a></li>
          <li><a href="${u('nashi-spetsialisty/')}">Наші лікарі</a></li>
          <li><a href="${u('nashi-kliyenty/')}">Відгуки та фото</a></li>
          <li><a href="${u('information-for-owners/')}">Інформація для власників</a></li>
          <li><a href="${u('news/')}">Новини</a></li>
          <li><a href="${u('contacts/')}">Контакти</a></li>
        </ul>
      </div>
      <div>
        <h3>Графік роботи</h3>
        <ul>
          <li>Пн–Сб: 09:00–18:00</li>
          <li>Нд: 09:00–16:00</li>
          <li style="color:var(--olive-300);font-size:.85rem">Однаковий для всіх клінік</li>
        </ul>
        <div style="margin-top:1.6rem">${bookBtn(u, { cls: 'btn--light btn--sm' })}</div>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© ${new Date().getFullYear()} Ветсервіс — мережа ветеринарних клінік у Львові</p>
      <nav aria-label="Юридична інформація"><a href="${u('privacy-policy/')}">Політика конфіденційності</a><a href="${u('dogovir-pyblichnoy-oferty/')}">Договір публічної оферти</a></nav>
    </div>
  </div>
</footer>
<nav class="mbar" aria-label="Швидкий зв’язок" data-mbar>
  <a class="btn mbar__call" href="${u('contacts/')}" data-call>${i('phone')}<span class="sr-only">Зателефонувати</span></a>
  ${bookBtn(u, { cls: 'btn--block' })}
</nav>
<dialog class="modal" id="booking-modal" aria-labelledby="bm-title">
  <div class="form-card">
    <button class="modal__close" type="button" data-close aria-label="Закрити">${i('close')}</button>
    ${bookingForm(u, { id: 'bm' })}
  </div>
</dialog>
<dialog class="modal" id="call-modal" aria-labelledby="cm-title">
  <div class="form-card">
    <button class="modal__close" type="button" data-close aria-label="Закрити">${i('close')}</button>
    <div class="form">
      <h3 id="cm-title">Оберіть клініку</h3>
      <p class="form__sub"><span class="dot is-live" data-open-dot style="display:inline-block;margin-right:.4rem"></span><span data-open-text>${SITE.hoursText}</span></p>
      <div class="sheet-list">${CLINICS.map((c) => `<a href="tel:${c.tel}"><span class="callbtn__ico">${i('phone')}</span><span><b>${c.street}</b><span>${c.phone}</span></span></a>`).join('')}</div>
    </div>
  </div>
</dialog>`;

// ---------------------------------------------------------------- schema
export const orgSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': SITE.domain + '/#org', name: 'Ветсервіс', url: SITE.domain + '/', logo: SITE.domain + '/assets/img/brand/logo.png',
      slogan: SITE.slogan, sameAs: [SITE.instagram, SITE.facebook],
    },
    ...CLINICS.map((c) => ({
      '@type': 'VeterinaryCare', '@id': `${SITE.domain}/contacts/#${c.id}`, name: `Ветсервіс — ${c.street}`, parentOrganization: { '@id': SITE.domain + '/#org' },
      telephone: c.tel, url: SITE.domain + '/contacts/', image: SITE.domain + '/assets/img/og.jpg',
      address: { '@type': 'PostalAddress', streetAddress: c.streetAddress, addressLocality: 'Львів', addressCountry: 'UA' },
      geo: { '@type': 'GeoCoordinates', latitude: c.geo[0], longitude: c.geo[1] },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '09:00', closes: '16:00' },
      ],
    })),
  ],
});

export const crumbsSchema = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], k) => ({ '@type': 'ListItem', position: k + 1, name, item: SITE.domain + '/' + path })),
});

export const crumbsHtml = (u, items) => `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs">${items.map(([n, p], k) => k === items.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${u(p)}">${n}</a></li>`).join('')}</ol></nav>`;

export function layout({ path, title, desc, body, active = '', schema = [], og = 'assets/img/og.jpg', noindex = false, base = null, pageService = '' }) {
  const depth = path.split('/').filter(Boolean).length;
  // Відносні шляхи працюють і з кореня домену, і з підпапки (GitHub Pages). 404 — абсолютні від BASE_PATH.
  const pre = base || (depth ? '../'.repeat(depth) : './');
  const u = (p) => pre + p;
  const canonical = SITE.domain + '/' + (path.endsWith('.html') ? '' : path);
  const html = typeof body === 'function' ? body(u) : body;
  const schemas = [orgSchema(), ...schema].map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
  return `<!doctype html>
<html lang="uk" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#F7F8F3">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="Ветсервіс">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.domain}/${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${u('assets/img/brand/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${u('assets/img/brand/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${u('assets/img/brand/apple-touch-icon.png')}">
<link rel="manifest" href="${u('site.webmanifest')}">
<link rel="preload" href="${u('assets/fonts/podkova-cyrillic.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${u('assets/fonts/montserrat-cyrillic.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u('assets/css/main.css')}?v=${VERSION}">
<script>document.documentElement.classList.remove('no-js')</script>
${schemas}
</head>
<body data-root="${pre}"${pageService ? ` data-service="${esc(pageService)}"` : ''}>
<a class="skip" href="#main">Перейти до змісту</a>
${sprite()}
${header(u, active)}
<main id="main">
${html}
</main>
${footer(u)}
<script src="${u('assets/js/config.js')}?v=${VERSION}"></script>
<script src="${u('assets/js/main.js')}?v=${VERSION}" defer></script>
</body>
</html>
`;
}
