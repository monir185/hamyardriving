// بعد از ورود، کاربر به همان صفحه‌ای برگردد که از آن برای ورود آمده بود (نه همیشه /home).

// فقط مسیر داخلی سایت پذیرفته می‌شود (جلوی open-redirect گرفته می‌شود)
export function safeReturnPath(value) {
  if (typeof value !== 'string') return null;

  if (!value.startsWith('/') || value.startsWith('//')) return null;

  // خود صفحه‌های احراز هویت برنگردانده شوند
  if (/^\/(login|register|requestOtp|verifyOtp|resetPassword)(\/|\?|$)/i.test(value)) return null;

  return value;
}

// رفتن به صفحه‌ی ورود و ثبت مسیر فعلی برای بازگشت بعد از ورود
export function goToLogin(navigate, location) {
  const from = location ? `${location.pathname}${location.search || ''}` : null;

  navigate('/login', { state: from ? { from } : undefined });
}
