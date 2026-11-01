// تنظیمات سایت؛ برای هر سایت (همیار رانندگی / همیار درس) فقط .env عوض می‌شود.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://hamyardriving.ir').replace(/\/+$/, '');

export const SITE_NAME = import.meta.env.VITE_SITE_NAME || 'همیار رانندگی';

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// slug پایه‌ی آیین نامه (صفحه‌ی لندینگ اصلی)
export const GRADE_SLUG = 'ayin-name-ranandegi-test';

// لینک دانلود اپلیکیشن (APK یا فروشگاه)؛ اگر خالی باشد، دکمه‌ی «دانلود اپلیکیشن» وب‌اپ (PWA) را نصب می‌کند.
// در .env.production:  VITE_APP_DOWNLOAD_URL=https://...
export const APP_DOWNLOAD_URL = (import.meta.env.VITE_APP_DOWNLOAD_URL || '').trim();
// نوع اپ: driving یا school (باید با APP_TYPE بک‌اند یکی باشد)
export const APP_TYPE = (import.meta.env.VITE_APP_TYPE || 'driving').trim();

// در اپ رانندگی پایه‌ی تحصیلی معنی ندارد
export const SHOW_GRADE = APP_TYPE !== 'driving';
