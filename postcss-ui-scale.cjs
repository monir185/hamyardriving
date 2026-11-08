/**
 * مقیاس سراسری رابط کاربری (معادل زوم مرورگر)
 *
 * هر مقدار px در فایل‌های CSS/SCSS پروژه هنگام بیلد به
 *    calc(<N>px * var(--ui-scale))
 * تبدیل می‌شود. مقدار --ui-scale در global.scss تعریف شده:
 *    ۱  → همه‌ی صفحه‌ها (بدون تغییر)
 *    ۰٫۷۵ → عرض ۱۶۰۰px و بیشتر (مثلاً مانیتور 1920×1080) ≈ زوم ۷۵٪
 *
 * برای کوچک/بزرگ‌تر کردن، فقط --ui-scale را در global.scss عوض کنید.
 */

// مقدارهای کوچک (حاشیه‌ی ۱ تا ۲ پیکسلی) مقیاس نمی‌شوند تا خطوط باریک نشوند
const MIN_PX = 3;

// بخش‌هایی که نباید دست بخورند: url(...) و رشته‌ها
const PROTECTED = /url\([^)]*\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g;
const PX = /(^|[^\w.#-])(-?(?:\d+\.?\d*|\.\d+))px\b/g;

function scaleValue(value) {
  const saved = [];

  const masked = value.replace(PROTECTED, (m) => {
    saved.push(m);
    return `\u0000${saved.length - 1}\u0000`;
  });

  const scaled = masked.replace(PX, (match, before, num) => {
    if (Math.abs(parseFloat(num)) < MIN_PX) return match;

    return `${before}calc(${num}px * var(--ui-scale))`;
  });

  return scaled.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[Number(i)]);
}

const uiScale = () => ({
  postcssPlugin: 'ui-scale',

  Declaration(decl) {
    if (decl.__uiScaled) return;
    decl.__uiScaled = true;

    // CSS کتابخانه‌ها (bootstrap و ...) دست نمی‌خورد
    const file = decl.source?.input?.file || '';
    if (file.includes('node_modules')) return;

    // فونت پایه‌ی html خودش مقیاس را تعیین می‌کند
    const selector = decl.parent?.selector || '';
    if (selector === 'html') return;

    // خود تعریف --ui-scale
    if (decl.prop === '--ui-scale') return;

    if (!decl.value.includes('px')) return;

    const next = scaleValue(decl.value);

    if (next !== decl.value) decl.value = next;
  },
});

uiScale.postcss = true;

module.exports = uiScale;
module.exports.scaleValue = scaleValue; // فقط برای تست
