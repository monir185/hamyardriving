import { useCallback, useEffect, useState } from 'react';
import Swal from 'sweetalert2';

import { APP_DOWNLOAD_URL } from '../config/site';
import {
  clearDeferredPrompt,
  getDeferredPrompt,
  subscribeInstallPrompt,
} from '../utils/installPrompt';

// اپ قبلاً نصب شده و از روی صفحه‌ی اصلی گوشی باز شده است
const isStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true);

const isIos = () =>
  typeof navigator !== 'undefined' &&
  /iphone|ipad|ipod/i.test(navigator.userAgent);

/**
 * دانلود/نصب اپلیکیشن.
 *  - اگر VITE_APP_DOWNLOAD_URL تنظیم شده باشد (لینک APK یا فروشگاه): downloadUrl برمی‌گردد
 *  - وگرنه نصب PWA: پنجره‌ی نصب مرورگر، یا راهنمای نصب دستی (iOS و مرورگرهای بدون پشتیبانی)
 *  - اگر اپ قبلاً نصب شده باشد: visible = false
 */
export default function useInstallApp() {
  const [, forceRender] = useState(0);

  useEffect(() => subscribeInstallPrompt(() => forceRender((value) => value + 1)), []);

  const install = useCallback(async () => {
    const prompt = getDeferredPrompt();

    if (prompt) {
      prompt.prompt();

      await prompt.userChoice.catch(() => null);

      // هر prompt فقط یک بار قابل استفاده است
      clearDeferredPrompt();

      return;
    }

    Swal.fire({
      icon: 'info',
      title: 'نصب اپلیکیشن همیار رانندگی',
      html: isIos()
        ? 'در مرورگر <b>Safari</b> روی دکمه‌ی <b>Share</b> بزنید و سپس گزینه‌ی <b>Add to Home Screen</b> را انتخاب کنید.'
        : 'از منوی مرورگر (سه‌نقطه) گزینه‌ی <b>Install app</b> یا <b>Add to Home screen</b> را بزنید.',
      confirmButtonText: 'متوجه شدم',
    });
  }, []);

  return {
    visible: Boolean(APP_DOWNLOAD_URL) || !isStandalone(),
    downloadUrl: APP_DOWNLOAD_URL || null,
    install,
  };
}
