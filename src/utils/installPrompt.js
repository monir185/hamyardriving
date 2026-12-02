// رویداد beforeinstallprompt مرورگر خیلی زود (قبل از لود تنبل صفحه‌ها) ارسال می‌شود؛
// برای همین در main.jsx از همان ابتدا گوش می‌دهیم و نتیجه را نگه می‌داریم.

const INSTALLED_KEY = 'pwa_installed_at';

// بعد از این مدت فرض می‌کنیم شاید اپ حذف شده و دکمه دوباره نشان داده شود
// (هر بار که کاربر خود اپ را باز کند، این مدت از نو شروع می‌شود)
const INSTALLED_TTL = 180 * 24 * 60 * 60 * 1000;

let deferredPrompt = null;

const listeners = new Set();

const emit = () => listeners.forEach((listener) => listener());

export const markInstalled = () => {
  try {
    localStorage.setItem(INSTALLED_KEY, String(Date.now()));
  } catch {
    // localStorage در دسترس نیست (مثلاً حالت خصوصی)
  }

  deferredPrompt = null;

  emit();
};

// کاربر قبلاً اپ را از همین مرورگر نصب کرده است
export const wasInstalled = () => {
  try {
    const at = Number(localStorage.getItem(INSTALLED_KEY));

    return Boolean(at) && Date.now() - at < INSTALLED_TTL;
  } catch {
    return false;
  }
};

// اپ نصب شده و از روی صفحه‌ی اصلی گوشی/کامپیوتر (نه تب مرورگر) باز شده است
export const isStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true);

// «اپ نصب است؟» = داخل خود اپ هستیم، یا قبلاً از همین مرورگر نصب شده
export const isAppInstalled = () => isStandalone() || wasInstalled();

// تشخیص نصب‌بودن وقتی کاربر سایت را داخل تب مرورگر باز کرده (Chrome اندروید/دسکتاپ).
// به related_applications در manifest نیاز دارد (vite.config.js). مرورگرهای دیگر (مثل Safari) این API را ندارند
// و فقط با نشانه‌ی localStorage تشخیص داده می‌شوند.
const detectInstalled = async () => {
  if (isStandalone()) {
    // کاربر همین الان داخل اپ است؛ نشانه (و مدت اعتبارش) تازه می‌شود
    markInstalled();

    return;
  }

  try {
    const apps = await navigator.getInstalledRelatedApps?.();

    if (apps?.length) markInstalled();
  } catch {
    // API پشتیبانی نمی‌شود یا اجازه ندارد
  }
};

export const initInstallPrompt = () => {
  detectInstalled();

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();

    deferredPrompt = event;

    emit();
  });

  window.addEventListener('appinstalled', markInstalled);
};

export const getDeferredPrompt = () => deferredPrompt;

export const clearDeferredPrompt = () => {
  deferredPrompt = null;

  emit();
};

export const subscribeInstallPrompt = (listener) => {
  listeners.add(listener);

  return () => listeners.delete(listener);
};
