#!/usr/bin/env node
/**
 * Prerender صفحه‌های عمومی (برای سئو و پیش‌نمایش لینک) — همیار رانندگی / همیار درس
 *
 * بعد از `vite build` اجرا می‌شود:
 *   1) لیست صفحه‌ها را از API می‌گیرد: /  ،  /grade/<slug>  ،  /<subject-slug>
 *   2) هر صفحه را در یک Chromium بدون رابط باز می‌کند تا React و Helmet اجرا شوند
 *   3) HTML نهایی هر صفحه را ذخیره می‌کند:
 *        /            → dist/_root.html
 *        /grade/x     → dist/grade/x/index.html
 *        /classified-exam → dist/classified-exam/index.html
 *      (dist/index.html عمداً دست‌نخورده می‌ماند: پوسته‌ی SPA و fallback سرویس‌ورکر)
 *   4) dist/sitemap.xml را از همین لیست می‌سازد
 *
 * اجرا:
 *   npm run build:seo        (build + prerender)
 *   npm run prerender        (فقط prerender؛ بعد از هر تغییر محتوا کافی است)
 *
 * متغیرهای محیطی (اختیاری):
 *   PRERENDER_API_URL     آدرس API برای گرفتن داده  (پیش‌فرض: VITE_API_URL یا http://127.0.0.1:8000/api/)
 *   SITE_URL              دامنه‌ی سایت             (پیش‌فرض: https://hamyardriving.ir)
 *   PRERENDER_CONCURRENCY تعداد صفحه‌ی هم‌زمان     (پیش‌فرض: 3)
 */

import { createServer } from 'node:http';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const SITE_URL = (process.env.SITE_URL || 'https://hamyardriving.ir').replace(/\/+$/, '');

const API_URL = `${(
  process.env.PRERENDER_API_URL ||
  process.env.VITE_API_URL ||
  'http://127.0.0.1:8000/api/'
).replace(/\/+$/, '')}/`;

const CONCURRENCY = Math.max(1, Number(process.env.PRERENDER_CONCURRENCY || 3));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

//======================================================
// توابع خالص (قابل تست بدون مرورگر)
//======================================================

const toList = (data) => (Array.isArray(data) ? data : (data?.results ?? []));

export const isoDate = (value) => {
  if (!value) return null;

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
};

/** مسیر فایل خروجی برای یک آدرس: '/' → dist/_root.html ، '/grade/x' → dist/grade/x/index.html */
export const outputPathFor = (routePath, dist = DIST) =>
  routePath === '/'
    ? path.join(dist, '_root.html')
    : path.join(dist, ...routePath.split('/').filter(Boolean), 'index.html');

export const buildSitemap = (routes, siteUrl = SITE_URL) => {
  const escapeXml = (text) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  routes.forEach((route) => {
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(`${siteUrl}${route.path === '/' ? '/' : route.path}`)}</loc>`);

    if (route.lastmod) lines.push(`    <lastmod>${route.lastmod}</lastmod>`);

    lines.push('  </url>');
  });

  lines.push('</urlset>');

  return `${lines.join('\n')}\n`;
};

/**
 * لیست صفحه‌های عمومی را از API می‌سازد.
 * getJson(endpoint) باید داده‌ی JSON همان endpoint را برگرداند.
 */
export const collectRoutes = async (getJson) => {
const routes = [
  { path: '/', lastmod: null },
  // صفحه‌ی دانلود کتاب (API لازم ندارد). باید با BOOK_PATH در src/config/site.js یکی باشد.
  { path: '/download-ayin-name-book', lastmod: null },
  // صفحه‌ی دانلود اپلیکیشن (API لازم ندارد). باید با APP_PATH در src/config/site.js یکی باشد.
  { path: '/download-ayin-name-app', lastmod: null },
  // صفحه‌ی «درباره ما» (API لازم ندارد)
  { path: '/about', lastmod: null },
];
  const grades = toList(await getJson('grades/'));

  for (const grade of grades) {
    routes.push({ path: `/grade/${grade.slug}`, lastmod: isoDate(grade.updated_at) });

    const subjects = toList(await getJson(`subjects/${grade.slug}/`));

    // لیست درس‌ها و لیست آزمون‌های شبیه‌ساز (مسیرهای ثابت App.jsx)
    routes.push({ path: '/classified-exam', lastmod: isoDate(grade.updated_at) });
    routes.push({ path: '/real-exam', lastmod: isoDate(grade.updated_at) });

    for (const subject of subjects) {
      // صفحه‌ی عمومی هر درس: /classified-exam/<slug-درس>
      // باید با canonical_url بک‌اند و route های App.jsx یکی باشد.
      routes.push({
        path: `/classified-exam/${subject.slug}`,
        lastmod: isoDate(subject.updated_at),
      });

      // صفحه‌ی هر مبحث (فصل): /classified-exam/<slug-درس>/<id-فصل>
      // - فصل بدون سوال یا is_index=false ساخته نمی‌شود
      // - درسی که تنها یک فصل هم‌نام خودش دارد صفحه‌ی مبحث جدا ندارد (همان صفحه‌ی درس است)
      let chapters = [];

      try {
        chapters = toList(await getJson(`chapters/${subject.slug}/`));
      } catch (error) {
        console.warn(`chapters/${subject.slug}/ → ${error.message} (مبحث‌های این درس رد شد)`);
      }

      const normalize = (text = '') => String(text).split(/\s+/).join(' ').trim();

      const sameAsSubject =
        chapters.length === 1 && normalize(chapters[0].title) === normalize(subject.title);

      if (!sameAsSubject) {
        for (const chapter of chapters) {
          if (!chapter.question_count || chapter.is_index === false) continue;

          routes.push({
            path: `/classified-exam/${subject.slug}/${chapter.id}`,
            lastmod: isoDate(chapter.updated_at) || isoDate(subject.updated_at),
          });
        }
      }
    }
  }

  // حذف آدرس‌های تکراری
  return [...new Map(routes.map((route) => [route.path, route])).values()];
};
/** سرور استاتیک کوچک برای dist؛ مسیرهای ناشناخته → پوسته‌ی SPA (index.html) */
export const startStaticServer = async (dist, shellFile = 'index.html') => {
  const server = createServer(async (req, res) => {
    try {
      const { pathname } = new URL(req.url, 'http://localhost');

      const requested = path.normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, '');

      let file = path.join(dist, requested);

      let info = await stat(file).catch(() => null);

      // فقط فایل‌های واقعی (با پسوند) مستقیم سرو می‌شوند؛ بقیه پوسته‌ی SPA هستند
      if (!info || info.isDirectory() || !path.extname(file)) {
        file = path.join(dist, shellFile);

        info = await stat(file);
      }

      res.writeHead(200, {
        'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });

      res.end(await readFile(file));
    } catch (error) {
      res.writeHead(500);

      res.end(String(error));
    }
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  return { server, origin: `http://127.0.0.1:${server.address().port}` };
};

//======================================================
// رندر با مرورگر
//======================================================

// حذف تگ‌های تکراری head (مثلاً description عمومی index.html + description همان صفحه)
// آخرین تگ (متعلق به Helmet) نگه داشته می‌شود.
export const dedupeHead = () => {
  const keyOf = (element) => {
    if (element.tagName === 'LINK') return 'link:canonical';

    const name = element.getAttribute('name') || element.getAttribute('property');

    return name && !name.startsWith('og:image') ? `meta:${name}` : null;
  };

  const seen = new Map();

  document.head.querySelectorAll('meta[name], meta[property], link[rel="canonical"]').forEach((element) => {
    const key = keyOf(element);

    if (!key) return;

    if (seen.has(key)) seen.get(key).remove();

    seen.set(key, element);
  });

  return `<!doctype html>\n${document.documentElement.outerHTML}`;
};

const renderRoute = async (context, origin, route) => {
  const page = await context.newPage();
  if (process.env.PRERENDER_DEBUG) {
    page.on('pageerror', (e) => console.error(`  [pageerror] ${route.path}: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && console.error(`  [console] ${route.path}: ${m.text()}`));
    page.on('requestfailed', (r) => console.error(`  [requestfailed] ${r.url()} ${r.failure()?.errorText}`));
    page.on('response', (r) => r.status() >= 400 && console.error(`  [HTTP ${r.status()}] ${r.url()}`));
  }
  try {
    await page.goto(`${origin}${route.path}`, { waitUntil: 'networkidle', timeout: 60_000 });

    // صفحه‌ی واقعی (نه «پیدا نشد») باید h1 و canonical داشته باشد
    await page.waitForSelector('main h1', { timeout: 30_000 });
    await page.waitForSelector('link[rel="canonical"]', { state: 'attached', timeout: 30_000 });

    const robots = await page.$eval('meta[name="robots"]', (el) => el.content).catch(() => '');

    if (/noindex/i.test(robots)) {
      throw new Error('صفحه noindex است (احتمالاً «پیدا نشد»)');
    }

    const html = await page.evaluate(dedupeHead);

    const canonical = await page.$eval('link[rel="canonical"]', (el) => el.href);

    return { html, canonical };
  }    catch (error) {
    if (process.env.PRERENDER_DEBUG) {
      const info = await page
        .evaluate(() => ({
          url: location.href,
          mains: document.querySelectorAll('main').length,
          h1s: [...document.querySelectorAll('h1')].map((h) => h.outerHTML.slice(0, 150)),
          text: document.body.innerText.slice(0, 300),
        }))
        .catch((e) => ({ error: e.message }));

      console.error('  [dom]', JSON.stringify(info, null, 2));

      await page.screenshot({ path: 'prerender-debug.png', fullPage: true }).catch(() => {});
    }

    throw error;
  } finally {
    await page.close();
  }}
;

const main = async () => {
  // بارگذاری تنبل: برای تست توابع خالص نیازی به نصب playwright نیست
  const { chromium } = await import('playwright');

  if (!(await stat(path.join(DIST, 'index.html')).catch(() => null))) {
    throw new Error('پوشه‌ی dist پیدا نشد؛ اول `npm run build` را اجرا کنید.');
  }

  const getJson = async (endpoint) => {
    const response = await fetch(`${API_URL}${endpoint}`, { headers: { Accept: 'application/json' } });

    if (!response.ok) throw new Error(`${endpoint} → ${response.status}`);

    return response.json();
  };

  console.log(`API: ${API_URL}`);

  const routes = (await collectRoutes(getJson)).filter(
    (route) => !process.env.PRERENDER_ONLY || route.path === process.env.PRERENDER_ONLY,
  );
  console.log(`${routes.length} صفحه برای prerender پیدا شد.`);

  const { server, origin } = await startStaticServer(DIST);

const browser = await chromium.launch(
  process.env.PRERENDER_CHANNEL ? { channel: process.env.PRERENDER_CHANNEL } : {},
);
  const context = await browser.newContext({
    serviceWorkers: 'block',
    locale: 'fa-IR',
    viewport: { width: 1280, height: 900 },
  });

  // درخواست‌های /api/ برنامه از طریق Node به API واقعی می‌روند (بدون نیاز به تنظیم CORS)
  await context.route(
    (url) => url.pathname.startsWith('/api/'),
    async (route) => {
      const CORS = {
        'access-control-allow-origin': '*',
        'access-control-allow-headers': '*',
        'access-control-allow-methods': '*',
      };

      if (route.request().method() === 'OPTIONS') {
        return route.fulfill({ status: 204, headers: CORS });
      }

      const url = new URL(route.request().url());

      try {
        const response = await route.fetch({
          url: `${API_URL}${url.pathname.replace(/^\/api\//, '')}${url.search}`,
        });

        return route.fulfill({ response, headers: { ...response.headers(), ...CORS } });
      } catch (error) {
        return route.abort();
      }
    },
  );

  const done = [];

  const failed = [];

  const queue = [...routes];

  const worker = async () => {
    while (queue.length > 0) {
      const route = queue.shift();

      try {
        const { html, canonical } = await renderRoute(context, origin, route);

        const expected = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;

        const target = outputPathFor(route.path);

        await mkdir(path.dirname(target), { recursive: true });

        await writeFile(target, html, 'utf8');

        done.push(route);

        console.log(
          `✔ ${route.path}${canonical === expected ? '' : `   ⚠ canonical: ${canonical} (انتظار: ${expected})`}`,
        );
      } catch (error) {
        failed.push({ route, reason: error.message });

        console.error(`✘ ${route.path} → ${error.message}`);
      }
    }
  };

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  await browser.close();

  server.close();

  // سایت‌مپ فقط از صفحه‌هایی که با موفقیت ساخته شدند
  const ordered = routes.filter((route) => done.includes(route));

  await writeFile(path.join(DIST, 'sitemap.xml'), buildSitemap(ordered), 'utf8');

  console.log(`\nتمام شد: ${done.length} موفق، ${failed.length} ناموفق. sitemap.xml نوشته شد.`);

  if (failed.length > 0) process.exitCode = 1;
};

// فقط وقتی مستقیم اجرا شود (نه هنگام import در تست)
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error);

    process.exit(1);
  });
}
