import { loginUser } from '../api/authApi';

import { getDeviceInfo } from './deviceFingerprint';
import { toEnglishDigits } from './digits';

// کاربری که یک بار ثبت‌نام کرده یا وارد شده، در همین مرورگر این نشانه را دارد.
// بعد از آن، باز کردن سایت (/) او را به صفحه‌ی Home می‌برد، نه به لندینگ.
// خروج از حساب این نشانه را پاک نمی‌کند (کاربر ثبت‌نام‌شده همچنان «مهمان تازه‌وارد» نیست).
const HAS_ACCOUNT_KEY = 'has_account';

export const markHasAccount = () => {
  try {
    localStorage.setItem(HAS_ACCOUNT_KEY, '1');
  } catch {
    // localStorage در دسترس نیست (مثلاً حالت خصوصی)
  }
};

export const hasAccount = () => {
  try {
    return localStorage.getItem(HAS_ACCOUNT_KEY) === '1';
  } catch {
    return false;
  }
};

// خروج عمدی کاربر: او را دوباره «بازدیدکننده‌ی تازه» حساب می‌کنیم تا / لندینگ را نشان بدهد.
// (انقضای نشست این تابع را صدا نمی‌زند، پس آن کاربر همچنان به صفحه‌ی ورود می‌رود.)
export const clearHasAccount = () => {
  try {
    localStorage.removeItem(HAS_ACCOUNT_KEY);
  } catch {
    // localStorage در دسترس نیست
  }
};

/**
 * ورود با نام کاربری/شماره موبایل و رمز؛ هم در صفحه‌ی ورود و هم بعد از ثبت‌نام (ورود خودکار) استفاده می‌شود.
 * خروجی: داده‌ی پاسخ سرور (access, refresh, user) برای login() در AuthContext.
 */
export async function requestLogin(identifier, password) {
  const info = await getDeviceInfo();

  localStorage.setItem('device_hash', info.fingerprint);

  const res = await loginUser({
    // اگر شماره با ارقام فارسی نوشته شده باشد، انگلیسی می‌شود (نام کاربری هم بدون مشکل می‌ماند)
    phone: toEnglishDigits(String(identifier).trim()),
    password,
    device_hash: info.fingerprint,
    device_name: info.device,
    browser: info.browser,
    os: info.os,
  });

  return res.data;
}
