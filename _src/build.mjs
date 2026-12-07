// Генератор статичного сайту «Ветсервіс». Запуск: node _src/build.mjs
// Без залежностей. Сторінки пишуться в корінь репозиторію (готово до GitHub Pages / будь-якого хостингу).
// BASE_PATH — шлях сайту від кореня домену (лише для 404.html). Напр.: BASE_PATH=/veterynar-lviv/ node _src/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import pages from './pages.mjs';
import { layout } from './lib.mjs';
import { SITE } from './data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.BASE_PATH || '/';

let n = 0;
for (const p of pages) {
  const html = layout({ ...p, base: p.absolute ? BASE : null });
  const file = p.file ? join(ROOT, p.file) : join(ROOT, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  n++;
}

const today = new Date().toISOString().slice(0, 10);
const urls = pages.filter((p) => !p.noindex);
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${SITE.domain}/${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '' ? '1.0' : p.path.split('/').filter(Boolean).length > 1 ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
writeFileSync(join(ROOT, 'site.webmanifest'), JSON.stringify({
  name: 'Ветсервіс — ветеринарні клініки у Львові', short_name: 'Ветсервіс', lang: 'uk', start_url: './', display: 'browser',
  background_color: '#F7F8F3', theme_color: '#6F7C59',
  icons: [{ src: 'assets/img/brand/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/img/brand/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

console.log(`✓ ${n} сторінок, sitemap.xml (${urls.length} URL), robots.txt, site.webmanifest`);
