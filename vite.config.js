import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// نام اپ از .env می‌آید تا همین کد برای همیار رانندگی و همیار درس استفاده شود:
//   VITE_SITE_NAME=همیار رانندگی
//   VITE_SITE_SHORT_NAME=همیار
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const name = env.VITE_SITE_NAME || 'همیار رانندگی';
  const shortName = env.VITE_SITE_SHORT_NAME || 'همیار';
  const siteUrl = (env.VITE_SITE_URL || 'https://hamyardriving.ir').replace(/\/+$/, '');

  return {
    // «@» یعنی پوشه‌ی src (هم در JS و هم در SCSS)
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },

    css: {
      preprocessorOptions: {
        scss: {
          // متغیرهای SCSS در همه‌ی فایل‌های .scss بدون import جداگانه در دسترس‌اند
          additionalData: (content, filename) => {
            // خود فایل متغیرها نباید خودش را import کند (حلقه می‌شود)
            if (filename.replace(/\\/g, '/').endsWith('abstracts/_variables.scss')) {
              return content;
            }

            return `@use "@/assets/scss/abstracts/variables" as *;\n${content}`;
          },
        },
      },
    },

    plugins: [
      react(),

      VitePWA({
        registerType: 'autoUpdate',

        // فایل‌هایی که باید برای حالت آفلاین/نصب کش شوند
        includeAssets: ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'fonts/Vazir.woff2'],

        manifest: {
          id: '/',
          name,
          short_name: shortName,
          description: 'آزمون آنلاین آیین نامه رانندگی و آزمون شبیه‌ساز آزمون اصلی',
          theme_color: '#4a5fe0',
          background_color: '#4a5fe0',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          scope: '/',
          lang: 'fa',
          dir: 'rtl',
          categories: ['education'],
          // برای تشخیص «اپ نصب شده است» وقتی کاربر سایت را داخل مرورگر باز می‌کند
          // (navigator.getInstalledRelatedApps در src/utils/installPrompt.js)
          related_applications: [{ platform: 'webapp', url: `${siteUrl}/manifest.webmanifest` }],
          prefer_related_applications: false,
          icons: [
            { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
            // آیکن مخصوص maskable (محتوا داخل ناحیه‌ی امن؛ برای اندروید)
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },

        workbox: {
          cleanupOutdatedCaches: true,

          // فقط پوسته‌ی SPA و فایل‌های ثابت پیش‌کش می‌شوند؛
          // صفحه‌های prerender شده (grade/*, <slug>/*) عمداً کش نمی‌شوند.
          globPatterns: ['index.html', '**/*.{js,css,woff2,woff,ogg,ico}'],

          navigateFallback: '/index.html',

          // این آدرس‌ها نباید به پوسته‌ی SPA برگردند
          navigateFallbackDenylist: [/^\/api\//, /^\/sitemap\.xml$/, /^\/robots\.txt$/],
        },
      }),
    ],
  };
});