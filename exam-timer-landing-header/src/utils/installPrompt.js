// رویداد beforeinstallprompt مرورگر خیلی زود (قبل از لود تنبل صفحه‌ها) ارسال می‌شود؛
// برای همین در main.jsx از همان ابتدا گوش می‌دهیم و نتیجه را نگه می‌داریم.

let deferredPrompt = null;

const listeners = new Set();

const emit = () => listeners.forEach((listener) => listener());

export const initInstallPrompt = () => {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();

    deferredPrompt = event;

    emit();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;

    emit();
  });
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
