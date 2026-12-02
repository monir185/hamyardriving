import '../assets/scss/components/BookBanner.scss';

/**
 * بنر صفحه‌ی اول: یک کتاب باز که مباحث آیین نامه (تابلوها، خط‌کشی‌ها، چراغ، عابر پیاده،
 * حق تقدم، خودرو، ...) به‌صورت شکل از آن بیرون می‌آیند.
 *
 * - بدون متن و دکمه؛ فقط برچسب کوتاه زیر هر شکل (با SHOW_LABELS=false حذف می‌شود)
 * - شکل‌ها SVG داخلی‌اند؛ هیچ تصویر خارجی لازم نیست
 * - روی موبایل ۷ شکل (با چیدمان جداگانه) و روی دسکتاپ ۹ شکل نمایش داده می‌شود
 */

const SHOW_LABELS = true;

const SIGNS = {
  // تابلوی ممنوعیت (بازدارنده)
  prohibition: (
    <>
      <circle cx="36" cy="36" r="33" fill="#fff" />
      <circle cx="36" cy="36" r="27" fill="#dc2626" />
      <rect x="15" y="30.5" width="42" height="11" rx="2.5" fill="#fff" />
    </>
  ),

  // تابلوی هشدار
  warning: (
    <>
      <path d="M36 8 L66 61 H6 Z" fill="#fff" stroke="#dc2626" strokeWidth="7" strokeLinejoin="round" />
      <rect x="32.5" y="26" width="7" height="19" rx="3.5" fill="#111827" />
      <circle cx="36" cy="52" r="4" fill="#111827" />
    </>
  ),

  // تابلوی اطلاعاتی
  info: (
    <>
      <rect x="5" y="5" width="62" height="62" rx="11" fill="#1d4ed8" stroke="#fff" strokeWidth="3" />
      <text x="36" y="53" fontSize="42" fontWeight="800" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif">
        P
      </text>
    </>
  ),

  // ایست
  stop: (
    <>
      <path
        d="M24 4 H48 L68 24 V48 L48 68 H24 L4 48 V24 Z"
        fill="#dc2626"
        stroke="#fff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text x="36" y="43" fontSize="17" fontWeight="800" textAnchor="middle" fill="#fff">
        ایست
      </text>
    </>
  ),

  // حق تقدم
  yield: (
    <>
      <path d="M7 12 H65 L36 62 Z" fill="#fff" stroke="#dc2626" strokeWidth="7" strokeLinejoin="round" />
    </>
  ),

  // عابر پیاده
  pedestrian: (
    <>
      <rect x="5" y="5" width="62" height="62" rx="11" fill="#2563eb" stroke="#fff" strokeWidth="3" />
      <circle cx="36" cy="19" r="6.5" fill="#fff" />
      <g stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M36 28 V45" />
        <path d="M23 36 L36 31 L49 36" />
        <path d="M36 45 L27 60" />
        <path d="M36 45 L45 60" />
      </g>
    </>
  ),

  // خط‌کشی جاده
  marking: (
    <>
      <rect x="9" y="3" width="54" height="66" rx="9" fill="#374151" />
      <line x1="17" y1="8" x2="17" y2="64" stroke="#fbbf24" strokeWidth="3.5" />
      <line x1="55" y1="8" x2="55" y2="64" stroke="#fbbf24" strokeWidth="3.5" />
      <line x1="36" y1="8" x2="36" y2="64" stroke="#fff" strokeWidth="4.5" strokeDasharray="11 8" />
    </>
  ),

  // مفهوم رنگ‌ها (چراغ راهنما)
  light: (
    <>
      <rect x="19" y="3" width="34" height="66" rx="11" fill="#1f2937" stroke="#fff" strokeWidth="2.5" />
      <circle cx="36" cy="19" r="9" fill="#ef4444" />
      <circle cx="36" cy="36" r="9" fill="#facc15" />
      <circle cx="36" cy="53" r="9" fill="#22c55e" />
    </>
  ),

  // خودرو (بخش فنی)
  car: (
    <>
      <path d="M6 46 L13 29 Q15 24 21 24 H51 Q57 24 59 29 L66 46 V56 H6 Z" fill="#f59e0b" />
      <path d="M18 30 H33 V41 H14 Z M39 30 H54 L58 41 H39 Z" fill="#bfdbfe" />
      <circle cx="21" cy="56" r="8" fill="#111827" stroke="#fff" strokeWidth="2.5" />
      <circle cx="51" cy="56" r="8" fill="#111827" stroke="#fff" strokeWidth="2.5" />
    </>
  ),
};

// x / y : مرکز افقی و فاصله از پایین (درصد) در دسکتاپ؛ mx / my : همان برای موبایل (mx خالی = مخفی)
const ITEMS = [
  { sign: 'car', label: 'بخش فنی خودرو', x: 9, y: 26, mobile: false },
  { sign: 'marking', label: 'خط‌کشی‌ها', x: 19, y: 40, mx: 10, my: 40 },
  { sign: 'pedestrian', label: 'عابرین پیاده', x: 29, y: 54, mx: 24, my: 64 },
  { sign: 'warning', label: 'تابلوهای هشدار', x: 39.5, y: 65, mx: 38, my: 40 },
  { sign: 'stop', label: 'ایست', x: 50, y: 72, mx: 50, my: 70 },
  { sign: 'prohibition', label: 'تابلوهای بازدارنده', x: 60.5, y: 65, mx: 62, my: 40 },
  { sign: 'yield', label: 'حق تقدم', x: 71, y: 54, mx: 76, my: 64 },
  { sign: 'light', label: 'مفهوم رنگ‌ها', x: 81, y: 40, mx: 90, my: 40 },
  { sign: 'info', label: 'تابلوهای اطلاعاتی', x: 91, y: 26, mobile: false },
];

function Book() {
  return (
    <svg className="book-banner__book" viewBox="0 0 420 175" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bb-page-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbe4f0" />
        </linearGradient>

        <linearGradient id="bb-page-r" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbe4f0" />
        </linearGradient>
      </defs>

      {/* سایه‌ی زیر کتاب */}
      <ellipse cx="210" cy="166" rx="190" ry="8" fill="rgba(0,0,0,0.25)" />

      {/* جلد */}
      <path d="M6 34 C78 16 150 18 210 42 C270 18 342 16 414 34 V150 C342 132 270 134 210 162 C150 134 78 132 6 150 Z" fill="#0a2e7a" />
      <path d="M6 150 C78 132 150 134 210 162 C270 134 342 132 414 150 V156 C342 140 270 142 210 170 C150 142 78 140 6 156 Z" fill="#071f57" />

      {/* لبه‌ی ضخامت صفحه‌ها */}
      <path d="M14 144 C80 128 150 130 210 156 C270 130 340 128 406 144 V151 C340 135 270 137 210 163 C150 137 80 135 14 151 Z" fill="#e8eef7" />

      {/* صفحه‌ها */}
      <path d="M210 156 C150 130 80 128 14 144 V40 C80 24 150 26 210 50 Z" fill="url(#bb-page-l)" />
      <path d="M210 156 C270 130 340 128 406 144 V40 C340 24 270 26 210 50 Z" fill="url(#bb-page-r)" />

      {/* خط‌های متن */}
      <g stroke="#b6c4d8" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M40 66 C88 54 140 58 186 76" />
        <path d="M40 84 C88 72 140 76 186 94" />
        <path d="M40 102 C88 90 140 94 186 112" />
        <path d="M40 120 C74 111 104 112 130 120" />
        <path d="M380 66 C332 54 280 58 234 76" />
        <path d="M380 84 C332 72 280 76 234 94" />
        <path d="M380 102 C332 90 280 94 234 112" />
        <path d="M380 120 C346 111 316 112 290 120" />
      </g>

      {/* گود وسط کتاب */}
      <path d="M210 50 V156" stroke="#9fb1c9" strokeWidth="2" />
    </svg>
  );
}

export default function BookBanner() {
  return (
    <section
      className="book-banner"
      aria-label="کتاب آیین نامه رانندگی و مباحث آن: تابلوها، خط‌کشی‌ها، چراغ راهنما، عابرین پیاده، حق تقدم و بخش فنی خودرو"
    >
      <div className="book-banner__glow" aria-hidden="true" />

      <div className="book-banner__stage">
        {ITEMS.map((item, index) => {
          const hiddenOnMobile = item.mobile === false;

          return (
            <div
              key={item.sign}
              className={`book-banner__item${hiddenOnMobile ? ' book-banner__item--desktop-only' : ''}`}
              aria-hidden="true"
              style={{
                '--x': `${item.x}%`,
                '--y': `${item.y}%`,
                '--mx': `${item.mx ?? item.x}%`,
                '--my': `${item.my ?? item.y}%`,
                '--d': `${0.15 + index * 0.12}s`,
              }}
            >
              <div className="book-banner__item-inner">
                <svg className="book-banner__sign" viewBox="0 0 72 72" focusable="false">
                  {SIGNS[item.sign]}
                </svg>

                {SHOW_LABELS && <span className="book-banner__label">{item.label}</span>}
              </div>
            </div>
          );
        })}

        <Book />
      </div>
    </section>
  );
}
