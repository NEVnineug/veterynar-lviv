import { SITE, CLINICS, SERVICES, DOCTORS, DOCTOR_TAGS, REVIEWS, CHECKUP, ONLINE, FAQ, ARTICLES, NEWS, GALLERY, VIDEOS, NOTICE } from './data.mjs';
import { i, esc, bookBtn, bookingForm, crumbsHtml, crumbsSchema, docsForService, fmtDate, layout } from './lib.mjs';
import {
  docCard, doctorsCarousel, reviewsSection, onlineBand, checkupSection, plan, faqSection, faqSchema, bookSection,
  articleRows, articleCards, newsCard, servicesList, marquee,
} from './sections.mjs';

const pages = [];
const add = (p) => pages.push(p);

// ===================================================================== HOME
add({
  path: '', active: 'home',
  title: 'Ветклініка «Ветсервіс» у Львові — 4 клініки, 8 лікарів, запис онлайн',
  desc: 'Мережа ветеринарних клінік «Ветсервіс» у Львові: терапія, хірургія, вакцинація, чіпування, стоматологія, УЗД та ЕХО серця, аналізи. 4 адреси, щодня. Запис онлайн.',
  schema: [faqSchema()],
  body: (u) => `
<section class="hero" aria-labelledby="hero-h">
  <div class="wrap">
    <div class="hero__grid">
      <div class="hero__copy">
        <span class="hero__badge reveal"><b>4</b> ветклініки у Львові · працюємо щодня</span>
        <h1 id="hero-h" class="reveal" style="--d:.05s">Ветеринарна допомога у Львові — <em>від щеплення до складної хірургії</em></h1>
        <p class="hero__lead reveal" style="--d:.1s">Повний цикл допомоги для собак, котів, тхорів і гризунів: доказові протоколи, безпечна анестезія, власна експрес-лабораторія та зрозумілі рекомендації для дому.</p>
        <div class="hero__cta reveal" style="--d:.15s">
          ${bookBtn(u, { cls: 'btn--lg', source: 'hero' })}
          <a class="btn btn--ghost btn--lg" href="${u('online-konsultaciya/')}">${i('telegram')}Онлайн-консультація · ${SITE.onlinePrice} грн</a>
        </div>
        <div class="hero__meta reveal" style="--d:.2s">
          <span><span class="dot is-live" data-open-dot></span><b data-open-text>${SITE.hoursText}</b></span>
          <span>${i('team')}8 лікарів · 10 напрямів</span>
        </div>
      </div>
      <div class="hero__art reveal" style="--d:.1s">
        <svg class="hero__ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 7"/></svg>
        <div class="hero__photo"><img src="${u('assets/img/doctors/kos.webp')}" alt="Лікарка «Ветсервіс» оглядає цуценя" width="720" height="900" fetchpriority="high"></div>
        <div class="hero__mini"><img src="${u('assets/img/doctors/poliakova-sm.webp')}" alt="Лікарка тримає морську свинку" width="400" height="500"></div>
        <div class="hero__float">
          <div class="avatars">${['kucherenko', 'chanyzh', 'shkloda', 'mirchuk'].map((d) => `<img src="${u(`assets/img/doctors/${d}-sm.webp`)}" alt="" width="34" height="34">`).join('')}</div>
          <b>8 лікарів у команді</b>
          <span class="muted">Терапія, хірургія, стоматологія, офтальмологія, дерматологія</span>
        </div>
        <div class="hero__float hero__float--b">${i('paw')}<span>Лікуємо й найменших —<br>шиншил, свинок, щурів</span></div>
      </div>
    </div>
    <div class="clinic-rail reveal">
      ${CLINICS.map((c, k) => `<div class="clinic-rail__item">
        <span class="clinic-rail__label">Клініка ${String(k + 1).padStart(2, '0')}</span>
        <span class="clinic-rail__addr">${c.street}</span>
        <a class="clinic-rail__tel" href="tel:${c.tel}">${i('phone')}${c.phone}</a>
        <a class="clinic-rail__route" href="${c.route}" target="_blank" rel="noopener">${i('route')}Прокласти маршрут</a>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="sec sec--white" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="sec-head sec-head--split reveal">
      <div><span class="eyebrow">Послуги</span><h2 id="svc-h">10 напрямів допомоги в одній мережі клінік</h2></div>
      <div style="display:grid;gap:1rem;justify-items:start"><p>Від профілактики до складної хірургії: працюємо за доказовими протоколами, забезпечуємо безпечну анестезію, швидку діагностику та зрозумілі рекомендації для дому.</p><a class="link" href="${u('services/')}">Усі послуги детально${i('arrow')}</a></div>
    </div>
    <div class="reveal">${servicesList(u)}</div>
  </div>
</section>

<section class="sec" aria-labelledby="ap-h">
  <div class="wrap">
    <div class="approach">
      <div class="approach__media reveal">
        <div class="approach__video video" data-video>
          <video muted loop playsinline preload="none" poster="${u('assets/img/gallery/video-1.webp')}" data-autoplay aria-label="Біохімічний аналізатор у лабораторії «Ветсервіс»"><source src="${u('assets/video/clip-1.mp4')}" type="video/mp4"></video>
        </div>
        <p class="approach__caption">${i('flask')}<span>Власна експрес-лабораторія: більшість базових показників — у день звернення.</span></p>
      </div>
      <div>
        <div class="sec-head reveal">
          <span class="eyebrow">Наш підхід</span>
          <h2 id="ap-h">Лікуємо професійно — піклуємося по-людськи</h2>
          <p>Довіряючи нам улюбленця, ви обираєте команду, яка веде і прості випадки, і складні клінічні ситуації — мультидисциплінарно та в одному місці.</p>
        </div>
        <div class="pillars">
          ${[
            ['shield', 'Безпечна анестезія', 'Індивідуальна премедикація, інгаляційна анестезія з моніторингом SpO₂, капнографії, тиску й температури, мультимодальне знеболення.'],
            ['flask', 'Швидка діагностика', 'Власна експрес-лабораторія та референс-центри, УЗД і ЕХО серця з висновком у день візиту.'],
            ['book', 'Доказові протоколи', 'Лікування за сучасними ветеринарними протоколами з точним розрахунком доз — без зайвих призначень.'],
            ['paw', 'Не лише коти й собаки', 'Тхори, морські свинки, хом’ячки, щури, шиншили — окремі протоколи для найменших пацієнтів.'],
            ['team', 'Усе в одному місці', 'Терапія, хірургія, стоматологія, офтальмологія, кардіологія, дерматологія та лабораторна діагностика.'],
            ['home', 'Зрозуміло, що робити вдома', 'План лікування, інструкції з догляду, графік контрольних візитів і нагадування про ревакцинацію.'],
          ].map(([ic, h, t], k) => `<div class="pillar reveal" style="--d:${(k % 2) * 0.08}s"><span class="pillar__ico">${i(ic)}</span><h3>${h}</h3><p>${t}</p></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="stats reveal" style="margin-top:clamp(3rem,2rem + 3vw,5rem)">
      <div class="stat"><b>4</b><span>клініки у різних районах Львова</span></div>
      <div class="stat"><b>8</b><span>лікарів різних спеціалізацій</span></div>
      <div class="stat"><b>10</b><span>напрямів ветеринарної допомоги</span></div>
      <div class="stat"><b>7/7</b><span>працюємо щодня, без вихідних</span></div>
    </div>
  </div>
</section>

${checkupSection(u)}
${doctorsCarousel(u)}
${onlineBand(u)}
${reviewsSection(u)}

<section class="sec sec--tight" aria-labelledby="gal-h" style="overflow:hidden">
  <div class="wrap">
    <div class="sec-head sec-head--split reveal">
      <div><span class="eyebrow">Лапки в об’єктиві</span><h2 id="gal-h">Наші пацієнти</h2></div>
      <div style="display:grid;gap:1rem;justify-items:start"><p>Перші огляди, сміливі герої після операцій, перемоги над хворобами та просто щасливі кадри зі здорового повсякдення.</p><a class="link" href="${u('nashi-kliyenty/')}#gallery">Більше фото та відео${i('arrow')}</a></div>
    </div>
  </div>
  ${marquee(u)}
</section>

<section class="sec sec--white" aria-labelledby="own-h">
  <div class="wrap split">
    <div class="sec-head reveal">
      <span class="eyebrow">Інформація для власників</span>
      <h2 id="own-h">Короткі статті від лікарів «Ветсервіс»</h2>
      <p>Усе, що варто знати вдома, у дорозі та після візиту до клініки: зрозумілі кроки, чеклисти й відповіді на часті запитання.</p>
      <a class="link" href="${u('information-for-owners/')}">Усі статті${i('arrow')}</a>
      <div style="margin-top:1rem">${newsCard(u)}</div>
    </div>
    <div class="reveal">${articleRows(u)}</div>
  </div>
</section>

${faqSection(u, { cls: '' })}
${bookSection(u)}
`,
});

// ===================================================================== SERVICES INDEX
add({
  path: 'services/', active: 'services',
  title: 'Послуги ветклініки у Львові — «Ветсервіс»',
  desc: 'Послуги ветклініки «Ветсервіс» у Львові: терапія, хірургія, вакцинація, чіпування, стоматологія, УЗД та ЕХО серця, лабораторна діагностика, офтальмологія, акушерство, диспансеризація.',
  schema: [crumbsSchema([['Головна', ''], ['Послуги', 'services/']])],
  body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Послуги', 'services/']])}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">Послуги</span>
        <h1 style="margin-top:1rem">Повний цикл ветеринарної допомоги</h1>
        <p class="lead">У «Ветсервіс» ви отримуєте допомогу від профілактики до складної хірургії. Працюємо за доказовими протоколами, забезпечуємо безпечну анестезію, швидку діагностику та зрозумілі рекомендації для дому.</p>
        <div class="page-hero__cta">${bookBtn(u, { cls: 'btn--lg' })}<a class="btn btn--ghost btn--lg" href="${u('check-up/')}">Check-Up від 2800 грн</a></div>
      </div>
      <div class="page-hero__aside">
        <div class="callout">${i('info')}<span>Не знаєте, яка послуга потрібна? Опишіть ситуацію у заявці — адміністратор підкаже, до якого лікаря записатися.</span></div>
      </div>
    </div>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap">
    <div class="svc-big">${SERVICES.map((s, k) => `
      <a class="reveal" style="--d:${(k % 2) * 0.06}s" href="${u('services/' + s.slug + '/')}">
        <img src="${u('assets/img/services/' + s.icon + '.webp')}" alt="" width="96" height="96" loading="lazy">
        <div><h2>${s.name}</h2><p>${s.short}</p><span class="link">Детальніше${i('arrow')}</span></div>
      </a>`).join('')}
    </div>
  </div>
</section>
${checkupSection(u)}
${onlineBand(u)}
${bookSection(u)}
`,
});

// ===================================================================== SERVICE PAGES
const renderBlock = (b) => {
  let inner = '';
  if (b.list) inner = `<ul class="blist${b.cols ? ' cols' : ''}">${b.list.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  if (b.steps) inner = `<ol class="bsteps">${b.steps.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  if (b.table) inner = `<div class="btable">${b.table.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>`;
  if (b.text) inner = `<p>${b.text}</p>`;
  return `<div class="block reveal"><h2>${b.h}</h2><div>${inner}</div></div>`;
};

for (const s of SERVICES) {
  const docs = docsForService(s);
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 6);
  const crumbs = [['Головна', ''], ['Послуги', 'services/'], [s.name, `services/${s.slug}/`]];
  add({
    path: `services/${s.slug}/`, active: 'services', pageService: s.name,
    title: `${s.title} — ${s.name} | Ветсервіс`,
    desc: `${s.short} ${s.name} у ветклініці «Ветсервіс»: 4 клініки у Львові, щодня. Запис онлайн або за телефоном.`.slice(0, 300),
    schema: [crumbsSchema(crumbs), {
      '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.lead,
      provider: { '@id': SITE.domain + '/#org' }, areaServed: { '@type': 'City', name: 'Львів' },
    }],
    body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, crumbs)}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">Послуга</span>
        <h1 style="margin-top:1rem">${s.name}</h1>
        <p class="lead">${s.lead}</p>
        ${s.facts ? `<div class="facts">${s.facts.map(([k, v]) => `<div class="fact"><small>${k}</small><b>${v}</b></div>`).join('')}</div>` : ''}
        <div class="page-hero__cta">${bookBtn(u, { cls: 'btn--lg', service: s.name, label: 'Записатися на прийом' })}<a class="btn btn--ghost btn--lg" href="${u('contacts/')}" data-call>${i('phone')}Зателефонувати</a></div>
      </div>
      <img class="page-hero__ico" src="${u('assets/img/services/' + s.icon + '.webp')}" alt="" width="240" height="240">
    </div>
  </div>
</section>
<section class="sec" style="padding-top:clamp(1rem,3vw,2.5rem)">
  <div class="wrap layout">
    <div>
      ${s.rabies ? `<div class="callout callout--warn reveal" style="margin-bottom:2rem">${i('alert')}<span><b>Важливо.</b> ${NOTICE.full}</span></div>` : ''}
      <div class="blocks">${s.blocks.map(renderBlock).join('')}</div>
      ${s.callout ? `<div class="callout reveal" style="margin-top:1rem">${i('info')}<span>${s.callout}</span></div>` : ''}
      ${s.urgent ? `<div class="callout callout--urgent reveal" style="margin-top:2rem"><h3>${i('alert')}Коли звертатися терміново</h3><ul class="blist cols">${s.urgent.map((x) => `<li>${x}</li>`).join('')}</ul><div style="display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn btn--light" href="${u('contacts/')}" data-call>${i('phone')}Зателефонувати в клініку</a></div></div>` : ''}
      ${s.checkup ? `<div class="reveal" style="margin-top:2.5rem"><h2 style="font-size:1.6rem;margin-bottom:1.2rem">Check-Up у межах диспансеризації</h2><div class="plans">${CHECKUP.packages.map((p, k) => plan(u, p, k, true)).join('')}</div><p style="margin-top:1rem"><a class="link" href="${u('check-up/')}">Детальніше про програму Check-Up${i('arrow')}</a></p></div>` : ''}
      ${s.video ? `<div class="reveal" style="margin-top:2.5rem;display:grid;grid-template-columns:minmax(0,260px) 1fr;gap:1.5rem;align-items:center" data-video-row>
        <div class="video" data-video><video controls playsinline preload="none" poster="${u(`assets/img/gallery/video-${s.video}.webp`)}"><source src="${u(`assets/video/clip-${s.video}.mp4`)}" type="video/mp4"></video><button class="video__play" type="button" data-play><span><i>${i('play')}</i>Дивитися відео</span></button></div>
        <p class="muted">${VIDEOS[s.video - 1].title}.</p></div>` : ''}
    </div>
    <aside class="aside-sticky" aria-label="Запис">
      <div class="side-card side-card--dark">
        <h3>Запис: ${s.name.toLowerCase()}</h3>
        <p>Залиште заявку — адміністратор передзвонить і підбере зручний час у найближчій клініці.</p>
        ${bookBtn(u, { cls: 'btn--light btn--block', service: s.name, label: 'Записатися' })}
        <p style="display:flex;align-items:center;gap:.5rem;font-size:.85rem"><span class="dot is-live" data-open-dot></span><span data-open-text>${SITE.hoursText}</span></p>
      </div>
      <div class="side-card">
        <h3 style="font-size:1.1rem">Телефони клінік</h3>
        <div class="side-phones" style="border:0;padding:0">${CLINICS.map((c) => `<a href="tel:${c.tel}"><b>${c.street}</b><span>${c.phone}</span></a>`).join('')}</div>
      </div>
      ${docs.length ? `<div class="side-card"><h3 style="font-size:1.1rem">Лікарі напряму</h3><div class="mini-docs">${docs.slice(0, 5).map((d) => `<a class="mini-doc" href="${u('nashi-spetsialisty/')}#${d.id}"><img src="${u(`assets/img/doctors/${d.id}-sm.webp`)}" alt="" width="54" height="54" loading="lazy"><span><b>${d.name}</b><span>${d.role}</span></span></a>`).join('')}</div></div>` : ''}
    </aside>
  </div>
</section>
<section class="sec sec--white">
  <div class="wrap">
    <div class="sec-head sec-head--split reveal"><div><span class="eyebrow">Також у «Ветсервіс»</span><h2>Інші послуги</h2></div><a class="link" href="${u('services/')}">Усі послуги${i('arrow')}</a></div>
    <div class="cards-3 cards-3--rail">${others.map((o, k) => `<a class="svc-card reveal" style="--d:${(k % 3) * 0.06}s" href="${u('services/' + o.slug + '/')}"><img src="${u('assets/img/services/' + o.icon + '.webp')}" alt="" width="56" height="56" loading="lazy"><h3>${o.name}</h3><p>${o.short}</p></a>`).join('')}</div>
  </div>
</section>
${bookSection(u, { title: `Запишіться: ${s.name.toLowerCase()}`, preset: { service: s.name, label: s.name } })}
`,
  });
}

// ===================================================================== CHECK-UP
add({
  path: 'check-up/', active: 'checkup',
  title: 'Check-Up для тварин у Львові — від 2800 грн | Ветсервіс',
  desc: 'Ветеринарний Check-Up у «Ветсервіс»: огляд, аналізи крові, сечі та калу, УЗД черевної порожнини та ЕХО серця. Пакети за 2800 і 4000 грн у межах диспансеризації.',
  schema: [crumbsSchema([['Головна', ''], ['Check-Up', 'check-up/']])],
  body: (u) => `
<section class="page-hero page-hero--dark">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Check-Up', 'check-up/']])}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">Програма диспансеризації</span>
        <h1 style="margin-top:1rem">Ветеринарний Check-Up</h1>
        <p class="lead">${CHECKUP.intro}</p>
        <div class="page-hero__cta">${bookBtn(u, { cls: 'btn--light btn--lg', service: 'Check-Up', label: 'Записатися на Check-Up' })}<a class="btn btn--outline-light btn--lg" href="#plans">Порівняти пакети</a></div>
      </div>
      <img class="page-hero__ico" src="${u('assets/img/services/dyspanseryzatsiia.webp')}" alt="" width="240" height="240">
    </div>
  </div>
</section>
<section class="sec" id="plans" aria-labelledby="plans-h">
  <div class="wrap">
    <div class="sec-head reveal"><span class="eyebrow">2 пакети послуг</span><h2 id="plans-h">Оберіть обсяг обстеження</h2><p>Ціни в межах програми диспансеризації — нижчі, ніж повна вартість цих самих послуг окремо.</p></div>
    <div class="plans" style="max-width:920px">${CHECKUP.packages.map((p, k) => plan(u, p, k, true)).join('')}</div>
  </div>
</section>
<section class="sec sec--white">
  <div class="wrap split">
    <div class="reveal"><span class="eyebrow">Кому потрібен</span><h2 style="font-size:var(--fs-h2);margin:1rem 0 1.5rem">Тваринам, які потребують регулярного моніторингу</h2><ul class="ticks">${CHECKUP.who.map((t) => `<li>${t}</li>`).join('')}</ul></div>
    <div class="reveal" style="--d:.1s"><span class="eyebrow">Що включає програма</span><h2 style="font-size:var(--fs-h2);margin:1rem 0 1.5rem">Більше, ніж аналізи</h2><ul class="ticks">${CHECKUP.includes.map((t) => `<li>${t}</li>`).join('')}</ul>
    <p class="muted" style="margin-top:1.5rem">Під час моніторингу лікарі проводять загальноклінічне обстеження: клінічний огляд, біохімічний та гематологічний аналіз крові, загальний аналіз сечі, аналіз калу на гельмінтози, експертне УЗД та ЕХО (у пакеті 2).</p></div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="sec-head reveal"><span class="eyebrow">Як скористатися</span><h2>Три простих кроки</h2></div>
    <div class="pillars pillars--3">
      ${[['calendar', 'Запишіться', 'Залиште заявку на сайті або зателефонуйте в клініку «Ветсервіс», де обслуговується ваша тварина.'], ['flask', 'Пройдіть обстеження', 'Для аналізу крові — 8–12 год без їжі. Ранкову сечу візьміть у стерильному контейнері.'], ['book', 'Отримайте план', 'Лікар інтерпретує результати й розробить програму профілактики для здоров’я та якості життя тварини.']].map(([ic, h, t], k) => `<div class="pillar reveal" style="${k ? 'padding-left:1.6rem;border-left:1px solid var(--line)' : ''};--d:${k * 0.08}s"><span class="pillar__ico">${i(ic)}</span><h3>${h}</h3><p>${t}</p></div>`).join('')}
    </div>
  </div>
</section>
${bookSection(u, { title: 'Записатися на Check-Up', text: 'Вкажіть клініку та контакти — адміністратор передзвонить і підбере зручний час. Пакет 2 з УЗД та ЕХО доступний лише на вул. Лікувальна, 7.', preset: { service: 'Check-Up', label: 'Check-Up' } })}
`,
});

// ===================================================================== ONLINE
add({
  path: 'online-konsultaciya/', active: 'owners',
  title: 'Онлайн-консультація ветеринара — 500 грн, 30 хв | Ветсервіс',
  desc: 'Онлайн-консультація ветеринарного лікаря «Ветсервіс» у Telegram: 500 грн, 30 хвилин. Без поїздок і стресу для тварини.',
  schema: [crumbsSchema([['Головна', ''], ['Онлайн-консультація', 'online-konsultaciya/']])],
  body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Онлайн-консультація', 'online-konsultaciya/']])}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">ONLINE-консультація</span>
        <h1 style="margin-top:1rem">Порада ветеринара — без поїздок і стресу для тварини</h1>
        <p class="lead">Відповімо на ваші запитання онлайн. Онлайн-запис і вся подальша комунікація відбуваються в Telegram.</p>
        <div class="facts"><div class="fact"><small>Вартість</small><b>${SITE.onlinePrice} грн</b></div><div class="fact"><small>Тривалість</small><b>${SITE.onlineDuration} хв</b></div><div class="fact"><small>Де</small><b>Telegram</b></div></div>
        <div class="page-hero__cta"><a class="btn btn--lg" href="#online-form">Отримати консультацію${i('arrow')}</a></div>
      </div>
      <div class="page-hero__aside" style="justify-items:end"><div style="background:var(--olive);border-radius:50%;padding:2rem;width:min(100%,300px)"><img src="${u('assets/img/brand/pets-line.webp')}" alt="" width="560" height="595"></div></div>
    </div>
  </div>
</section>
<section class="sec sec--white">
  <div class="wrap split">
    <div class="reveal">
      <span class="eyebrow">Коли онлайн корисно</span>
      <h2 style="font-size:var(--fs-h2);margin:1rem 0 1.5rem">З чим допоможемо дистанційно</h2>
      <ul class="ticks">${ONLINE.useful.map((t) => `<li>${t}</li>`).join('')}</ul>
    </div>
    <div class="reveal" style="--d:.1s">
      <span class="eyebrow">Що підготувати</span>
      <h2 style="font-size:var(--fs-h2);margin:1rem 0 1.5rem">Щоб консультація була максимально корисною</h2>
      <ul class="ticks">${ONLINE.prepare.map((t) => `<li>${t}</li>`).join('')}</ul>
    </div>
  </div>
</section>
<section class="sec" id="online-form" aria-labelledby="of-h">
  <div class="wrap book">
    <div class="book__copy reveal">
      <span class="eyebrow">Як скористатися послугою</span>
      <h2 id="of-h">Три кроки до консультації</h2>
      <ol class="bsteps" style="font-size:1.02rem">
        <li>Ознайомтеся з умовами та поставте позначку «Погоджуюсь».</li>
        <li>Заповніть форму: ім’я, номер телефону та коротко — проблему.</li>
        <li>Після оплати на сайті вас буде автоматично перенаправлено в наш чат у Telegram для консультації ветеринарного лікаря.</li>
      </ol>
      <div class="callout callout--warn">${i('alert')}<span><b>Важливо:</b> онлайн-консультація має рекомендаційний характер і не замінює повноцінного візиту до лікаря. У разі критичного стану або раптового погіршення самопочуття тварини терміново зверніться до клініки!</span></div>
      <details class="faq" style="border:0"><summary style="font-size:1rem">Повні умови онлайн-консультації<i aria-hidden="true"></i></summary><div class="faq__a" style="padding-right:0">${ONLINE.disclaimer.map((t) => `<p>${t}</p>`).join('')}<p>Детальніше — у <a href="${u('dogovir-pyblichnoy-oferty/')}">договорі публічної оферти</a>.</p></div></details>
    </div>
    <div class="form-card reveal" style="--d:.1s">
      <div class="form-wrap" data-form-wrap>
        <form class="form" data-online novalidate>
          <h3>Форма запису</h3>
          <p class="form__sub">Консультація — ${SITE.onlinePrice} грн, ${SITE.onlineDuration} хв у Telegram.</p>
          <div class="field"><label for="on-name">Ваше ім’я</label><input class="input" id="on-name" name="name" autocomplete="given-name" placeholder="Ім’я" required minlength="2"><span class="field__err">Вкажіть, будь ласка, ім’я</span></div>
          <div class="field"><label for="on-phone">Номер телефону</label><input class="input" id="on-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required data-phone><span class="field__err">Вкажіть коректний номер у форматі +38 (0XX) XXX-XX-XX</span></div>
          <div class="field"><label for="on-purpose">Мета консультації</label><textarea class="input" id="on-purpose" name="purpose" rows="3" placeholder="Коротко опишіть проблему" required minlength="3"></textarea><span class="field__err">Коротко опишіть проблему</span></div>
          <div class="field"><label class="check"><input type="checkbox" name="agree" value="1" required><span>Я ознайомився(-лась) з умовами: онлайн-консультація має рекомендаційний характер і не замінює очного огляду. <b>Погоджуюсь.</b></span></label><span class="field__err">Необхідно дати згоду</span></div>
          <div class="form__error" role="alert" data-form-error></div>
          <button class="btn btn--lg btn--block" type="submit">Надіслати та оплатити ${SITE.onlinePrice} грн${i('arrow')}<span class="spinner"></span></button>
          <p class="form__legal">Натискаючи кнопку, ви погоджуєтесь на обробку персональних даних з метою надання консультації ветеринарного лікаря та з <a href="${u('dogovir-pyblichnoy-oferty/')}">умовами оферти</a>. Оплата — через захищений сервіс WayForPay.</p>
        </form>
        <div class="form__ok" role="status" aria-live="polite">
          <div class="ok-ico">${i('card')}</div>
          <h3>Заявку прийнято</h3>
          <p>Зараз ви перейдете на сторінку оплати. Після оплати вас буде перенаправлено в чат Telegram для консультації.</p>
          <p class="muted">Перехід через <b data-redirect-timer>5</b> с…</p>
          <a class="btn" data-pay-link href="${SITE.paymentUrl}">Перейти до оплати${i('arrow')}</a>
        </div>
      </div>
    </div>
  </div>
</section>
${faqSection(u, { list: FAQ.filter((f) => /онлайн|записатися|графік/i.test(f.q)), cls: 'sec--white' })}
`,
});

// ===================================================================== DOCTORS
add({
  path: 'nashi-spetsialisty/', active: 'doctors',
  title: 'Ветеринарні лікарі «Ветсервіс» у Львові — команда спеціалістів',
  desc: 'Лікарі «Ветсервіс»: терапевти, хірурги, стоматолог, офтальмолог, дерматолог, ендокринолог, ратолог та лікар візуальної діагностики. Запис до лікаря онлайн.',
  schema: [crumbsSchema([['Головна', ''], ['Лікарі', 'nashi-spetsialisty/']])],
  body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Лікарі', 'nashi-spetsialisty/']])}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">Наші лікарі</span>
        <h1 style="margin-top:1rem">Команда, яка лікує професійно й піклується по-людськи</h1>
        <p class="lead">Лікарі «Ветсервіс» поєднують доказову медицину, сучасні протоколи та щиру турботу про кожного пацієнта. Ведемо як прості випадки, так і складні клінічні ситуації — мультидисциплінарно, щоб ви отримували повний спектр допомоги в одному місці.</p>
      </div>
      <div class="page-hero__aside"><div class="avatars" style="--s:56px">${DOCTORS.map((d) => `<img src="${u(`assets/img/doctors/${d.id}-sm.webp`)}" alt="" width="56" height="56" style="width:56px;height:56px">`).join('')}</div><p class="muted">8 лікарів · 9 спеціалізацій</p></div>
    </div>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap">
    <div class="filters tabs" role="toolbar" aria-label="Фільтр за спеціалізацією">
      <button class="tab is-active" type="button" data-filter="" aria-pressed="true">Усі</button>
      ${DOCTOR_TAGS.map((t) => `<button class="tab" type="button" data-filter="${t}" aria-pressed="false">${t}</button>`).join('')}
    </div>
    <p class="sr-only" aria-live="polite" data-filter-status></p>
    <div data-doc-list>
    ${DOCTORS.map((d) => `
    <article class="doc-full reveal" id="${d.id}" data-tags="${esc(d.tags.join('|'))}">
      <div class="doc__photo"><img src="${u(`assets/img/doctors/${d.id}.webp`)}" alt="${esc(d.name)}, ${esc(d.role.toLowerCase())}" width="720" height="900" loading="lazy">${d.exp ? `<span class="doc__exp">${d.exp[0].toUpperCase() + d.exp.slice(1)}</span>` : ''}</div>
      <div class="doc-full__body">
        <div class="doc-full__tags">${d.tags.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
        <h2>${d.name}</h2>
        <blockquote>«${d.quote}»</blockquote>
        <p>${d.bio}</p>
        <div class="doc-full__cta">${bookBtn(u, { doctor: d.name, label: 'Записатися до лікаря' }).replace('data-book', `data-book data-doctor-id="${d.id}"`)}</div>
      </div>
    </article>`).join('')}
    </div>
  </div>
</section>
${reviewsSection(u)}
${bookSection(u)}
`,
});

// ===================================================================== CLIENTS (reviews + gallery)
add({
  path: 'nashi-kliyenty/', active: 'reviews',
  title: 'Відгуки та фото пацієнтів — ветклініка «Ветсервіс» Львів',
  desc: 'Відгуки клієнтів про чотири ветклініки «Ветсервіс» у Львові з Google Maps, фото та відео наших пацієнтів.',
  schema: [crumbsSchema([['Головна', ''], ['Відгуки та фото', 'nashi-kliyenty/']])],
  body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Відгуки та фото', 'nashi-kliyenty/']])}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">Наші клієнти</span>
        <h1 style="margin-top:1rem">Лапки в об’єктиві</h1>
        <p class="lead">Щодня ми знайомимося з новими хвостиками, вусиками й лапками — і кожна зустріч є окремою історією довіри. Тут — відгуки власників та моменти з життя наших пацієнтів.</p>
        <div class="page-hero__cta"><a class="btn btn--ghost" href="#reviews">Відгуки</a><a class="btn btn--ghost" href="#gallery">Фото</a><a class="btn btn--ghost" href="#video">Відео</a></div>
      </div>
    </div>
  </div>
</section>
${reviewsSection(u, { full: true })}
<section class="sec" id="gallery" aria-labelledby="g-h">
  <div class="wrap">
    <div class="sec-head reveal"><span class="eyebrow">Галерея</span><h2 id="g-h">Фото наших пацієнтів</h2><p>Перші огляди, сміливі герої після операцій, перемоги над хворобами та щасливі кадри зі здорового повсякдення.</p></div>
    <div class="gallery gallery--feature reveal" style="margin-bottom:.8rem" data-gallery>
      ${[1, 2, 3, 4].map((n) => `<button type="button" data-full="${u(`assets/img/gallery/feature-${n}.webp`)}" aria-label="Відкрити фото ${n}"><img src="${u(`assets/img/gallery/feature-${n}.webp`)}" alt="Пацієнт «Ветсервіс»" width="720" height="960" loading="lazy"></button>`).join('')}
      ${GALLERY.map((n, k) => `<button type="button" data-full="${u(`assets/img/gallery/p${n}.webp`)}" aria-label="Відкрити фото ${k + 5}"><img src="${u(`assets/img/gallery/p${n}.webp`)}" alt="Пацієнт «Ветсервіс»" width="324" height="324" loading="lazy"></button>`).join('')}
    </div>
    <div class="gallery-more"><button type="button" class="btn btn--ghost" data-gallery-more hidden>Показати всі фото · ${GALLERY.length + 4}</button></div>
  </div>
</section>
<section class="sec sec--white" id="video" aria-labelledby="v-h">
  <div class="wrap">
    <div class="sec-head reveal"><span class="eyebrow">Відеогалерея</span><h2 id="v-h">Будні «Ветсервіс»</h2></div>
    <div class="videos">${VIDEOS.map((v) => `<div class="video reveal" data-video><video controls playsinline preload="none" poster="${u(`assets/img/gallery/video-${v.n}.webp`)}"><source src="${u(`assets/video/clip-${v.n}.mp4`)}" type="video/mp4"></video><button class="video__play" type="button" data-play aria-label="Відтворити відео: ${esc(v.title)}"><span><i>${i('play')}</i>${v.title}</span></button></div>`).join('')}</div>
  </div>
</section>
<dialog class="lightbox" data-lightbox aria-label="Перегляд фото"><div class="lightbox__inner"><img alt="Пацієнт «Ветсервіс»"><button class="lightbox__btn lightbox__close" type="button" data-lb-close aria-label="Закрити">${i('close')}</button><button class="lightbox__btn lightbox__prev" type="button" data-lb-prev aria-label="Попереднє фото">${i('arrow')}</button><button class="lightbox__btn lightbox__next" type="button" data-lb-next aria-label="Наступне фото">${i('arrow')}</button><span class="lightbox__count" data-lb-count></span></div></dialog>
${bookSection(u)}
`,
});

// ===================================================================== OWNERS INFO
add({
  path: 'information-for-owners/', active: 'owners',
  title: 'Корисні статті для власників тварин — Ветсервіс',
  desc: 'Поради лікарів «Ветсервіс»: виїзд за кордон з твариною, безпечна оселя для кота, стрес перед ветклінікою, блошиний дерматит, маласезійний отит.',
  schema: [crumbsSchema([['Головна', ''], ['Інформація для власників', 'information-for-owners/']])],
  body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Інформація для власників', 'information-for-owners/']])}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">Інформація для власників</span>
        <h1 style="margin-top:1rem">Практичні поради для щоденного життя з улюбленцем</h1>
        <p class="lead">Кожен матеріал — це зрозумілі кроки, чеклисти та відповіді на часті запитання, створені лікарями «Ветсервіс». Оберіть тему й перегляньте повну статтю.</p>
      </div>
      <div class="callout callout--warn">${i('info')}<span><b>Важливо:</b> поради на цій сторінці не замінюють очний огляд. Якщо ситуація гостра — записуйтеся на прийом.</span></div>
    </div>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap">
    ${articleCards(u, undefined, 'h2')}
    <div style="margin-top:3rem" class="reveal"><span class="eyebrow">Новини клініки</span><div style="margin-top:1rem">${newsCard(u)}</div></div>
  </div>
</section>
${onlineBand(u, { cls: 'sec--white' })}
${bookSection(u)}
`,
});

for (const a of ARTICLES) {
  const crumbs = [['Головна', ''], ['Власникам', 'information-for-owners/'], [a.title, `owners-info/${a.slug}/`]];
  const related = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);
  add({
    path: `owners-info/${a.slug}/`, active: 'owners',
    title: `${a.title} — поради ветеринара | Ветсервіс`,
    desc: a.desc,
    schema: [crumbsSchema(crumbs), { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, inLanguage: 'uk', publisher: { '@id': SITE.domain + '/#org' }, author: { '@type': 'Organization', name: 'Ветсервіс' } }],
    body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, crumbs)}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">Поради лікарів</span>
        <h1 style="margin-top:1rem">${a.title}</h1>
        <div class="article-meta"><span>${i('clock')}${a.time} хв читання</span><span>${i('book')}${a.author || 'Лікарі «Ветсервіс»'}</span></div>
      </div>
      <div class="art-hero-ico"><img src="${u('assets/img/articles/' + a.icon + '.webp')}" alt="" width="360" height="360"></div>
    </div>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap layout">
    <article class="prose">${a.body}</article>
    <aside class="aside-sticky">
      <div class="side-card side-card--dark"><h3>Є питання щодо вашого улюбленця?</h3><p>Запишіться на прийом — лікар огляне тварину та складе план лікування.</p>${bookBtn(u, { cls: 'btn--light btn--block', label: 'Записатися' })}</div>
      <div class="side-card"><h3 style="font-size:1.15rem">Онлайн-консультація</h3><p>Порада лікаря в Telegram: ${SITE.onlinePrice} грн, ${SITE.onlineDuration} хв. Без поїздок і стресу для тварини.</p><a class="link" href="${u('online-konsultaciya/')}">Отримати консультацію${i('arrow')}</a></div>
    </aside>
  </div>
</section>
<section class="sec sec--white">
  <div class="wrap">
    <div class="sec-head sec-head--split reveal"><div><span class="eyebrow">Читайте також</span><h2>Інші статті</h2></div><a class="link" href="${u('information-for-owners/')}">Усі статті${i('arrow')}</a></div>
    ${articleCards(u, related)}
  </div>
</section>
${bookSection(u)}
`,
  });
}

// ===================================================================== NEWS
add({
  path: 'news/', active: 'owners',
  title: 'Новини ветклініки «Ветсервіс» у Львові',
  desc: 'Новини та важливі оголошення мережі ветклінік «Ветсервіс» у Львові.',
  schema: [crumbsSchema([['Головна', ''], ['Новини', 'news/']])],
  body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Новини', 'news/']])}
    <span class="eyebrow">Новини</span>
    <h1 style="margin-top:1rem">Новини та оголошення</h1>
  </div>
</section>
<section class="sec" style="padding-top:0"><div class="wrap" style="display:grid;gap:1rem;max-width:960px;margin-inline:auto">${NEWS.map((n) => newsCard(u, n, 'h2')).join('')}</div></section>
${bookSection(u)}
`,
});

add({
  path: 'news/new-1/', active: 'owners',
  title: 'Заборонено прийом у ветклініках тварин без вакцинації від сказу — Ветсервіс',
  desc: NOTICE.full.slice(0, 160),
  schema: [crumbsSchema([['Головна', ''], ['Новини', 'news/'], ['Вакцинація від сказу', 'news/new-1/']])],
  body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Новини', 'news/'], ['Вакцинація від сказу', 'news/new-1/']])}
    <span class="eyebrow">Важливо</span>
    <h1 style="margin-top:1rem;max-width:20ch">${NEWS[0].title}</h1>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap layout">
    <div class="prose">
      <div class="note warn"><strong>Важливо!</strong></div>
      <p class="lead">${NOTICE.full}</p>
      <p>Тобто якщо ваша тварина не щеплена від сказу, у клініці можна зробити лише саму вакцинацію проти сказу. Решта послуг — після неї.</p>
      <p><a href="${u('services/vakcynatsiia/')}">Детальніше про вакцинацію у «Ветсервіс»</a></p>
    </div>
    <aside class="aside-sticky"><div class="side-card side-card--dark"><h2 class="side-card__h">Записатися на вакцинацію</h2><p>Складемо індивідуальний календар щеплень і нагадаємо про ревакцинацію.</p>${bookBtn(u, { cls: 'btn--light btn--block', service: 'Вакцинація', label: 'Записатися' })}</div></aside>
  </div>
</section>
${bookSection(u, { preset: { service: 'Вакцинація', label: 'Вакцинація' } })}
`,
});

// ===================================================================== CONTACTS
add({
  path: 'contacts/', active: 'contacts',
  title: 'Контакти ветклінік «Ветсервіс» у Львові — адреси, телефони, графік',
  desc: 'Чотири ветклініки «Ветсервіс» у Львові: вул. Лікувальна, 7; вул. Героїв УПА, 51А; вул. Івана Рубчака, 21Б; просп. Червоної Калини, 64. Пн–Сб 9:00–18:00, Нд 9:00–16:00.',
  schema: [crumbsSchema([['Головна', ''], ['Контакти', 'contacts/']])],
  body: (u) => `
<section class="page-hero">
  <div class="wrap">
    ${crumbsHtml(u, [['Головна', ''], ['Контакти', 'contacts/']])}
    <div class="page-hero__grid">
      <div>
        <span class="eyebrow">Контакти</span>
        <h1 style="margin-top:1rem">Ми завжди поруч</h1>
        <p class="lead">Зателефонуйте або залиште заявку — підкажемо перші кроки, запишемо на прийом і надамо детальну інформацію про послуги та вартість. Якщо випадок терміновий — будь ласка, одразу телефонуйте.</p>
      </div>
      <div class="page-hero__aside">
        <div class="fact" style="min-width:0"><small>Графік усіх клінік</small><b>Пн–Сб 09:00–18:00</b><b>Нд 09:00–16:00</b></div>
        <p style="display:flex;align-items:center;gap:.5rem" class="muted"><span class="dot is-live" data-open-dot></span><span data-open-text>${SITE.hoursText}</span></p>
      </div>
    </div>
  </div>
</section>
<section class="sec" style="padding-top:0" aria-label="Клініки на карті">
  <div class="wrap clinics-grid">
    <div class="clinic-list" data-clinics>
      ${CLINICS.map((c, k) => `
      <div class="clinic-card${k === 0 ? ' is-active' : ''}" id="${c.id}" data-map="${esc(c.map)}">
        <div class="clinic-card__top"><h2 class="clinic-card__title">${c.street}</h2><button type="button" class="clinic-card__map" data-map-pick aria-pressed="${k === 0}" aria-label="Показати на карті: ${c.street}">${i('pin')}На карті</button></div>
        <div class="clinic-card__row"><span>${i('pin', '')} м. Львів</span><a href="tel:${c.tel}">${c.phone}</a></div>
        <div class="clinic-card__row"><span>Пн–Сб 09:00–18:00 · Нд 09:00–16:00</span></div>
        ${c.note ? `<div class="clinic-card__row"><span class="chip">${c.note}</span></div>` : ''}
        <div class="clinic-card__actions">
          <a class="btn btn--sm" href="#booking" data-book data-clinic="${c.id}">Записатися${i('arrow')}</a>
          <a class="btn btn--sm btn--ghost" href="tel:${c.tel}">${i('phone')}Подзвонити</a>
          <a class="btn btn--sm btn--ghost" href="${c.route}" target="_blank" rel="noopener">${i('route')}Маршрут</a>
        </div>
      </div>`).join('')}
    </div>
    <div class="map"><iframe title="Карта: ветклініка «Ветсервіс»" src="${esc(CLINICS[0].map)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen data-map-frame></iframe></div>
  </div>
</section>
${bookSection(u, { title: 'Оберіть зручний спосіб зв’язку — решту ми зробимо професійно й турботливо' })}
${onlineBand(u, { cls: 'sec--white' })}
<section class="sec sec--tight"><div class="wrap" style="display:flex;flex-wrap:wrap;gap:1.5rem;align-items:center;justify-content:space-between"><div><span class="eyebrow">Ми онлайн</span><h2 style="font-size:1.8rem;margin-top:.8rem">Стежте за нами в соцмережах</h2></div><div style="display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn btn--ghost" href="${SITE.instagram}" target="_blank" rel="noopener">${i('instagram')}Instagram</a><a class="btn btn--ghost" href="${SITE.facebook}" target="_blank" rel="noopener">${i('facebook')}Facebook</a></div></div></section>
`,
});

// ===================================================================== LEGAL
import { readFileSync } from 'node:fs';
const legal = (file) => readFileSync(new URL(`./legal/${file}.html`, import.meta.url), 'utf8');
add({
  path: 'privacy-policy/', title: 'Політика конфіденційності — Ветсервіс', desc: 'Політика конфіденційності вебсайту ветклініки «Ветсервіс»: які персональні дані ми збираємо, з якою метою та як захищаємо.',
  body: (u) => `<section class="sec"><div class="wrap">${crumbsHtml(u, [['Головна', ''], ['Політика конфіденційності', 'privacy-policy/']])}<article class="prose legal">${legal('privacy-policy')}</article></div></section>`,
});
add({
  path: 'dogovir-pyblichnoy-oferty/', title: 'Договір публічної оферти — Ветсервіс', desc: 'Публічний договір (договір публічної оферти) про надання інформаційно-консультаційних послуг ветклініки «Ветсервіс».',
  body: (u) => `<section class="sec"><div class="wrap">${crumbsHtml(u, [['Головна', ''], ['Договір публічної оферти', 'dogovir-pyblichnoy-oferty/']])}<article class="prose legal">${legal('dogovir-pyblichnoy-oferty')}</article></div></section>`,
});

// ===================================================================== 404
add({
  path: '404.html', file: '404.html', title: 'Сторінку не знайдено — Ветсервіс', desc: 'Сторінку не знайдено.', noindex: true, absolute: true,
  body: (u) => `<section class="sec notfound"><div class="wrap" style="display:grid;gap:1.2rem;justify-items:center"><b>404</b><h1 style="font-size:var(--fs-h2)">Схоже, ця сторінка загубилась</h1><p class="lead">Але ми точно знаємо, де знайти допомогу для вашого улюбленця.</p><div style="display:flex;gap:.7rem;flex-wrap:wrap;justify-content:center"><a class="btn" href="${u('')}">На головну${i('arrow')}</a><a class="btn btn--ghost" href="${u('contacts/')}">Контакти клінік</a></div></div></section>`,
});

export default pages;
