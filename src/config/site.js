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
// صفحه‌ی دانلود کتاب آیین نامه (سئو: «دانلود کتاب آیین نامه»، «دانلود رایگان کتاب آیین نامه»)
export const BOOK_PATH = '/download-ayin-name-book';

// صفحه‌ی دانلود/نصب اپلیکیشن (PWA)؛ باید با لیست مسیرها در scripts/prerender.mjs یکی باشد.
export const APP_PATH = '/download-ayin-name-app';

// فایل PDF را در public/books/ بگذارید (نام فایل باید با این مسیر یکی باشد).
// می‌توان با VITE_BOOK_PDF_URL آدرس دیگری (مثلاً CDN) داد.
export const BOOK_PDF_URL = (import.meta.env.VITE_BOOK_PDF_URL || '/books/ayin-name-ranandegi.pdf').trim();

// حالت رایگان: همه‌ی آزمون‌ها بدون اشتراک؛ صفحه‌های پرداخت/کیف پول/اشتراک و کلمه‌ی «رایگان» در سئو.
// برای برگرداندن اشتراک: در .env.production بنویسید  VITE_FREE_MODE=false  (و در بک‌اند FREE_MODE=false)
export const FREE_MODE = (import.meta.env.VITE_FREE_MODE || 'true').trim() !== 'false';

// «رایگان » (با فاصله‌ی انتهایی) در حالت رایگان؛ وگرنه رشته‌ی خالی. برای عنوان‌ها و متن‌های سئو.
export const FREE_WORD = FREE_MODE ? 'رایگان ' : '';
