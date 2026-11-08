import { createRoot } from 'react-dom/client';

/**
 * نصب برنامه‌ی React در حالتی که صفحه‌ی پیش‌رندر شده (prerender) داخل #root است.
 *
 * چرا hydrateRoot نه؟ فایل prerender «عکس DOM بعد از اجرای React» است، نه خروجی renderToString؛
 * نشانه‌های Suspense را ندارد و React آن را ناسازگار می‌بیند و کل صفحه را از نو می‌سازد
 * (همان پرش، همراه با خطای hydration).
 *
 * راه‌حل: برنامه را در یک عنصر پنهان کنار #root می‌سازیم؛ صفحه‌ی prerender تا آماده‌شدن برنامه
 * روی صفحه می‌ماند و بعد جایگزین می‌شود. اگر JS خطا بدهد یا دیر برسد، کاربر و گوگل همان
 * HTML کامل را می‌بینند.
 *
 * - کاربر وارد‌شده: snapshot مهمان نشان داده نمی‌شود (روش قبلی: createRoot روی #root).
 * - صفحه‌ی بدون prerender (مثلاً /login یا پوسته‌ی SPA): مثل قبل.
 */

const READY_TIMEOUT_MS = 4000;

const isLoggedIn = () => {
  try {
    return Boolean(localStorage.getItem('access') && localStorage.getItem('user'));
  } catch {
    return false;
  }
};

// برنامه وقتی آماده است که محتوای واقعی صفحه (main یا h1) آمده و نشانگر بارگذاری نمانده باشد
const isAppReady = (node) =>
  Boolean(node.querySelector('main, h1')) && !node.querySelector('.loading, .loading-page');

export default function mountApp(container, element) {
  const hasSnapshot = container.childElementCount > 0 && !isLoggedIn();

  if (!hasSnapshot) {
    createRoot(container).render(element);

    return;
  }

  // جایگاه پنهان؛ همین عنصر بعداً #root می‌شود تا استایل‌های #root به آن برسد
  const stage = document.createElement('div');

  stage.hidden = true;

  container.after(stage);

  let swapped = false;

  let observer = null;

  let timer = null;

  const swap = () => {
    if (swapped) return;

    swapped = true;

    observer?.disconnect();

    clearTimeout(timer);

    const { id } = container;

    container.remove();

    stage.id = id;

    stage.hidden = false;
  };

  const check = () => {
    if (isAppReady(stage)) swap();
  };

  observer = new MutationObserver(check);

  observer.observe(stage, { childList: true, subtree: true });

  // اگر صفحه (مثلاً بعد از ریدایرکت) هیچ‌وقت main/h1 نساخت، باز هم جایگزین شود
  timer = setTimeout(swap, READY_TIMEOUT_MS);

  createRoot(stage).render(element);
}
