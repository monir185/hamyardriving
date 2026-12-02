import { useCallback, useEffect, useState } from 'react';
import Swal from 'sweetalert2';

import { APP_DOWNLOAD_URL } from '../config/site';
import {
  clearDeferredPrompt,
  getDeferredPrompt,
  isAppInstalled,
  markInstalled,
  subscribeInstallPrompt,
} from '../utils/installPrompt';

const userAgent = () => (typeof navigator === 'undefined' ? '' : navigator.userAgent);

// فقط گوشی/تبلت (iPadOS جدید خودش را Macintosh معرفی می‌کند)
const isMobile = () =>
  /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent()) ||
  (userAgent().includes('Macintosh') && navigator.maxTouchPoints > 1);

const isIos = () =>
  /iPhone|iPad|iPod/i.test(userAgent()) ||
  (userAgent().includes('Macintosh') && navigator.maxTouchPoints > 1);

// مرورگر داخلی تلگرام/اینستاگرام/... : نصب وب‌اپ در آن ممکن نیست
const isInAppBrowser = () => /Telegram|Instagram|FBAN|FBAV|WhatsApp|Line\/|; wv\)/i.test(userAgent());

const showManualGuide = () => {
  let html = 'از منوی مرورگر (سه‌نقطه) گزینه‌ی <b>Install app</b> یا <b>Add to Home screen</b> را بزنید.';

  if (isInAppBrowser()) {
    html =
      'این صفحه داخل مرورگر داخلی یک برنامه باز شده است. از منوی بالا گزینه‌ی <b>باز کردن در مرورگر</b> (Chrome یا Safari) را بزنید و سپس دوباره روی «دانلود اپلیکیشن» بزنید.';
  } else if (isIos()) {
    html =
      'در مرورگر <b>Safari</b> روی دکمه‌ی <b>Share</b> (مربع با فلش) بزنید و سپس گزینه‌ی <b>Add to Home Screen</b> را انتخاب کنید.';
  }

  Swal.fire({
    icon: 'info',
    title: 'نصب اپلیکیشن همیار رانندگی',
    html,
    confirmButtonText: 'متوجه شدم',
  });
};

/**
 * دانلود/نصب اپلیکیشن (فقط روی موبایل نمایش داده می‌شود).
 *  - اگر VITE_APP_DOWNLOAD_URL تنظیم شده باشد (لینک APK یا فروشگاه): downloadUrl برمی‌گردد
 *  - وگرنه نصب PWA: پنجره‌ی نصب مرورگر، یا راهنمای نصب دستی (iOS، مرورگر داخلی و ...)
 *  - اگر اپ نصب شده باشد (یا از همین مرورگر نصب شده): visible = false و installed = true
 *
 * خروجی:
 *  - visible    : دکمه‌ی دانلود فقط روی موبایل و تا وقتی اپ نصب نیست (اپلیکیشن برای موبایل است)
 *  - installed  : اپ روی این دستگاه نصب است (برای مخفی‌کردن هر دکمه‌ی دانلود)
 */
export default function useInstallApp() {
  const [, forceRender] = useState(0);

  useEffect(() => subscribeInstallPrompt(() => forceRender((value) => value + 1)), []);

  const install = useCallback(async () => {
    const prompt = getDeferredPrompt();

    if (!prompt) {
      showManualGuide();

      return;
    }

    prompt.prompt();

    const choice = await prompt.userChoice.catch(() => null);

    if (choice?.outcome === 'accepted') {
      markInstalled();
    } else {
      // هر prompt فقط یک بار قابل استفاده است
      clearDeferredPrompt();
    }
  }, []);

  const installed = isAppInstalled();

  return {
    visible: isMobile() && !installed,
    installed,
    downloadUrl: APP_DOWNLOAD_URL || null,
    install,
  };
}
