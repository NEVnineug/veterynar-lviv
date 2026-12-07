// Повторно використовувані секції
import { SITE, CLINICS, SERVICES, DOCTORS, REVIEWS, CHECKUP, ONLINE, FAQ, ARTICLES, NEWS, GALLERY } from './data.mjs';
import { i, esc, bookBtn, bookingForm, stars, fmtDate } from './lib.mjs';

export const expShort = (d) => (d.exp ? d.exp.replace('понад ', '').replace(/ років досвіду| досвіду/, '').replace(/^(\d+)$/, '$1+') : '');
const expLabel = (d) => {
  if (!d.exp) return '';
  const m = d.exp.match(/(\d+)/);
  return m ? `${m[1]}+ років досвіду` : 'Багаторічний досвід';
};

export const docCard = (u, d, { link = true } = {}) => `
<article class="doc" data-tags="${esc(d.tags.join('|'))}">
  <div class="doc__photo">
    <img src="${u(`assets/img/doctors/${d.id}-sm.webp`)}" srcset="${u(`assets/img/doctors/${d.id}-sm.webp`)} 400w, ${u(`assets/img/doctors/${d.id}.webp`)} 720w" sizes="(max-width: 600px) 80vw, 300px" alt="${esc(d.name)} — ${esc(d.role.toLowerCase())}, ветклініка «Ветсервіс»" width="400" height="500" loading="lazy">
    ${d.exp ? `<span class="doc__exp">${expLabel(d)}</span>` : ''}
    <p class="doc__quote">«${esc(d.quote)}»</p>
  </div>
  <div>
    <h3>${esc(d.name)}</h3>
    <p class="doc__role">${esc(d.role)}</p>
  </div>
  <div class="doc__foot">
    ${link ? `<a class="link" href="${u('nashi-spetsialisty/')}#${d.id}">Про лікаря${i('arrow')}</a>` : ''}
    <a class="btn btn--sm btn--ghost" href="${u('contacts/')}#booking" data-book data-doctor="${esc(d.name)}" data-doctor-id="${d.id}">Записатися</a>
  </div>
</article>`;

export const doctorsCarousel = (u, { title = 'Лікарі, яким довіряють найдорожче', sub = 'Команда «Ветсервіс» — це досвід, безпека та увага до деталей. Ми підбираємо індивідуальні рішення для тварин різного віку й характеру.', list = DOCTORS, cls = '' } = {}) => `
<section class="sec ${cls}" aria-labelledby="docs-h">
  <div class="wrap">
    <div class="sec-head sec-head--split reveal">
      <div><span class="eyebrow">Наші спеціалісти</span><h2 id="docs-h">${title}</h2></div>
      <div style="display:grid;gap:1.2rem;justify-items:start"><p>${sub}</p>
        <div style="display:flex;gap:1rem;align-items:center;flex-wrap:wrap"><div class="carousel__nav" data-carousel-nav="docs"><button type="button" data-prev aria-label="Попередні лікарі">${i('arrow', 'ico--left')}</button><button type="button" data-next aria-label="Наступні лікарі">${i('arrow')}</button></div><a class="link" href="${u('nashi-spetsialisty/')}">Уся команда${i('arrow')}</a></div>
      </div>
    </div>
    <div class="carousel" data-carousel="docs">
      <div class="carousel__track">${list.map((d) => docCard(u, d)).join('')}</div>
    </div>
  </div>
</section>`;

export const reviewCard = (r) => {
  const long = r.text.length > 320;
  return `<article class="review">
  <div class="review__head"><span class="review__avatar" aria-hidden="true">${esc(r.name.trim()[0].toUpperCase())}</span><div><b>${esc(r.name)}</b><small>${fmtDate(r.date)}</small></div><svg class="review__g" aria-label="Відгук з Google"><use href="#i-google"/></svg></div>
  ${stars(r.rating)}
  <p class="review__text${long ? ' is-clamped' : ''}">${esc(r.text)}</p>
  ${long ? '<button class="review__more" type="button" data-more>Читати повністю</button>' : ''}
</article>`;
};

export const reviewsSection = (u, { cls = 'sec--white', full = false } = {}) => `
<section class="sec ${cls}" aria-labelledby="rev-h" id="reviews">
  <div class="wrap">
    <div class="sec-head sec-head--split reveal">
      <div><span class="eyebrow">Відгуки з Google Maps</span><h2 id="rev-h">${full ? 'Що кажуть власники наших пацієнтів' : 'Нам довіряють найдорожче'}</h2></div>
      <p>Справжні відгуки клієнтів про кожну з чотирьох клінік мережі — про лікарів, турботу після процедур і допомогу у складних ситуаціях.</p>
    </div>
    <div class="reviews-top reveal">
      <div class="tabs" role="tablist" aria-label="Відгуки за клініками">
        ${CLINICS.map((c, k) => `<button class="tab" type="button" role="tab" id="rt-${c.id}" aria-controls="rp-${c.id}" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}">${c.street}</button>`).join('')}
      </div>
      ${full ? '' : `<div class="carousel__nav" data-carousel-nav="rev"><button type="button" data-prev aria-label="Попередні відгуки">${i('arrow', 'ico--left')}</button><button type="button" data-next aria-label="Наступні відгуки">${i('arrow')}</button></div>`}
    </div>
    ${CLINICS.map((c, k) => `<div class="reviews-panel" role="tabpanel" id="rp-${c.id}" aria-labelledby="rt-${c.id}" ${k ? 'hidden' : ''}>
      ${full ? `<div class="review-grid">${REVIEWS[c.id].map(reviewCard).join('')}</div>`
      : `<div class="carousel" data-carousel="rev"><div class="carousel__track reviews-track">${REVIEWS[c.id].map(reviewCard).join('')}</div></div>`}
    </div>`).join('')}
    ${full ? '' : `<div style="margin-top:1.5rem" class="reveal"><a class="link" href="${u('nashi-kliyenty/')}">Усі відгуки та фото пацієнтів${i('arrow')}</a></div>`}
  </div>
</section>`;

export const onlineBand = (u, { cls = '' } = {}) => `
<section class="sec sec--tight ${cls}" aria-labelledby="online-h">
  <div class="wrap">
    <div class="online reveal">
      <div class="online__copy">
        <span class="eyebrow">Онлайн-консультація</span>
        <h2 id="online-h">Порада лікаря — без поїздок і стресу для тварини</h2>
        <p>Залиште ім’я та номер, оплатіть консультацію на сайті — і фахівець «Ветсервіс» зв’яжеться з вами в Telegram та надасть первинні рекомендації.</p>
        <div class="online__facts"><span>${i('card')}${SITE.onlinePrice} грн</span><span>${i('clock')}${SITE.onlineDuration} хв</span><span>${i('telegram')}Telegram</span></div>
        <div style="display:flex;gap:.7rem;flex-wrap:wrap;margin-top:.4rem"><a class="btn btn--light btn--lg" href="${u('online-konsultaciya/')}">Отримати консультацію${i('arrow')}</a></div>
      </div>
      <img class="online__art" src="${u('assets/img/brand/pets-line.webp')}" alt="" width="560" height="595" loading="lazy">
    </div>
  </div>
</section>`;

export const checkupSection = (u) => `
<section class="sec sec--dark" aria-labelledby="cu-h">
  <div class="wrap checkup">
    <div class="checkup__copy reveal">
      <span class="eyebrow">Програма Check-Up</span>
      <h2 id="cu-h">Повна перевірка здоров’я — вигідніше в межах диспансеризації</h2>
      <p>${CHECKUP.intro}</p>
      <ul class="ticks">${['Для тварин поважного віку та порід зі схильністю до спадкових хвороб', 'Для стерилізованих тварин і тварин із зайвою вагою', 'Для тварин, взятих із притулку'].map((t) => `<li>${t}</li>`).join('')}</ul>
      <div style="display:flex;gap:.7rem;flex-wrap:wrap;margin-top:.4rem">${bookBtn(u, { label: 'Записатися на Check-Up', cls: 'btn--light', service: 'Check-Up' })}<a class="btn btn--outline-light" href="${u('check-up/')}">Що входить</a></div>
    </div>
    <div class="plans">${CHECKUP.packages.map((p, k) => plan(u, p, k)).join('')}</div>
  </div>
</section>`;

export const plan = (u, p, k, light = false) => `
<article class="plan ${p.featured ? 'plan--featured' : light ? 'plan--light' : ''} reveal" style="--d:${k * 0.1}s">
  <div class="plan__top"><span class="plan__name">${p.name}</span><span class="plan__save">−${p.full - p.price} грн</span></div>
  <h3>${p.label}</h3>
  <div class="plan__price"><b>${p.price.toLocaleString('uk-UA')}<small>грн</small></b><s>${p.full.toLocaleString('uk-UA')} грн</s></div>
  <ul class="ticks">${p.items.map((t) => `<li>${t}</li>`).join('')}</ul>
  <p class="plan__where">${i('pin')}${p.clinics}</p>
</article>`;

export const faqSection = (u, { cls = 'sec--white', list = FAQ } = {}) => `
<section class="sec ${cls}" aria-labelledby="faq-h">
  <div class="wrap split">
    <div class="sec-head reveal is-sticky">
      <span class="eyebrow">Часті запитання</span>
      <h2 id="faq-h">Відповідаємо, перш ніж ви запитаєте</h2>
      <p>Не знайшли відповідь? Зателефонуйте в найближчу клініку — підкажемо перші кроки й запишемо на прийом.</p>
      <div style="display:flex;gap:.7rem;flex-wrap:wrap">${bookBtn(u)}<a class="btn btn--ghost" href="${u('contacts/')}" data-call>${i('phone')}Зателефонувати</a></div>
    </div>
    <div class="faq reveal">
      ${list.map((f, k) => `<details${k === 0 ? ' open' : ''}><summary>${f.q}<i aria-hidden="true"></i></summary><div class="faq__a"><p>${f.a}</p>${f.link ? `<a class="link" href="${u(f.link[0])}">${f.link[1]}${i('arrow')}</a>` : ''}</div></details>`).join('')}
    </div>
  </div>
</section>`;

export const faqSchema = (list = FAQ) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const bookSection = (u, { id = 'booking', cls = 'sec--sand', title = 'Запишіться на прийом — ми передзвонимо', text = 'Залиште заявку, і адміністратор обраної клініки зв’яжеться з вами, щоб узгодити зручний час. Якщо випадок терміновий — краще одразу зателефонуйте.', preset = {} } = {}) => `
<section class="sec ${cls} cta-final" id="${id}" aria-labelledby="${id}-h">
  <div class="wrap book">
    <div class="book__copy reveal">
      <span class="eyebrow">Запис на прийом</span>
      <h2 id="${id}-h">${title}</h2>
      <p class="lead">${text}</p>
      <p class="muted" style="display:flex;align-items:center;gap:.5rem"><span class="dot is-live" data-open-dot></span><span data-open-text>${SITE.hoursText}</span></p>
      <div class="book__contacts">${CLINICS.map((c) => `<a href="tel:${c.tel}"><b>${c.street}</b><span>${c.phone}</span></a>`).join('')}</div>
    </div>
    <div class="form-card reveal" style="--d:.1s">${bookingForm(u, { id: id + '-f', title: 'Форма запису', preset })}</div>
  </div>
</section>`;

export const articleRows = (u, list = ARTICLES) => `<div class="art-list">${list.map((a) => `
<a class="art-row" href="${u('owners-info/' + a.slug + '/')}">
  <span class="art-row__ico"><img src="${u('assets/img/articles/' + a.icon + '.webp')}" alt="" width="72" height="72" loading="lazy"></span>
  <span><h3>${a.title}</h3><p>${a.teaser}</p></span>
  ${i('arrow')}
</a>`).join('')}</div>`;

export const articleCards = (u, list = ARTICLES, h = 'h3') => `<div class="art-cards">${list.map((a, k) => `
<a class="art-card reveal" style="--d:${(k % 3) * 0.08}s" href="${u('owners-info/' + a.slug + '/')}">
  <div class="art-card__img"><img src="${u('assets/img/articles/' + a.icon + '.webp')}" alt="" width="360" height="360" loading="lazy"></div>
  <div class="art-card__body"><small class="muted">${i('clock')} ${a.time} хв читання</small><${h}>${a.title}</${h}><p>${a.teaser}</p><span class="link">Читати${i('arrow')}</span></div>
</a>`).join('')}</div>`;

export const newsCard = (u, n = NEWS[0], h = 'h3') => `
<a class="news-card" href="${u('news/' + n.slug + '/')}">
  <span class="news-card__ico">${i('alert')}</span>
  <span><time datetime="${n.date}">${fmtDate(n.date)}</time><${h}>${n.title}</${h}></span>
  ${i('arrow')}
</a>`;

export const servicesList = (u, list = SERVICES) => `<div class="svc-list">${list.map((s) => `
<a class="svc-row" href="${u('services/' + s.slug + '/')}">
  <img src="${u('assets/img/services/' + s.icon + '.webp')}" alt="" width="64" height="64" loading="lazy">
  <span><h3>${s.name}</h3><p>${s.short}</p></span>
  <span class="svc-row__go">${i('arrow')}</span>
</a>`).join('')}</div>`;

export const marquee = (u) => {
  const pics = GALLERY.slice(0, 16);
  const imgs = pics.map((n) => `<img src="${u(`assets/img/gallery/p${n}.webp`)}" alt="" width="220" height="220" loading="lazy">`).join('');
  return `<div class="marquee" aria-hidden="true"><div class="marquee__track">${imgs}${imgs}</div></div>`;
};
