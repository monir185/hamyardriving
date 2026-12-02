import '../assets/scss/components/PageHero.scss';

/**
 * کادر گرادیانی بالای صفحه (هم‌سبک کادر بالای خانه / پروفایل / درباره‌ما)
 * icon: یک کامپوننت آیکون (مثلاً از react-icons)
 * children: (اختیاری) محتوای اضافه داخل کادر، سمت چپ (مثلاً انتخاب بازه‌ی تاریخ در نتایج آزمون‌ها)
 */
export default function PageHero({ icon: Icon, title, subtitle, children }) {
  return (
    <header className={`page-hero${children ? ' page-hero--has-extra' : ''}`}>
      {Icon && (
        <span className="page-hero__icon" aria-hidden="true">
          <Icon />
        </span>
      )}

      <div className="page-hero__text">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>

      {children && <div className="page-hero__extra">{children}</div>}
    </header>
  );
}
