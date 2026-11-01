// رویداد beforeinstallprompt مرورگر خیلی زود (قبل از لود تنبل صفحه‌ها) ارسال می‌شود؛
// برای همین در main.jsx از همان ابتدا گوش می‌دهیم و نتیجه را نگه می‌داریم.

const INSTALLED_KEY = 'pwa_installed_at';

// بعد از این مدت فرض می‌کنیم شاید اپ حذف شده و دکمه دوباره نشان داده شود
const INSTALLED_TTL = 30 * 24 * 60 * 60 * 1000;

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

export const initInstallPrompt = () => {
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
