import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import '../../assets/scss/pages/auth.scss';

/** نوار مراحل (مثلاً: شماره ← کد تأیید ← تکمیل ثبت‌نام) */
export function AuthSteps({ steps, current }) {
  return (
    <ol className="ax-steps" aria-label="مراحل">
      {steps.map((label, index) => {
        const number = index + 1;
        const state = number < current ? 'is-done' : number === current ? 'is-active' : '';

        return (
          <li key={label} className={state} aria-current={number === current ? 'step' : undefined}>
            <span className="ax-steps__dot">
              {number < current ? <FiCheck aria-hidden="true" /> : number.toLocaleString('fa-IR')}
            </span>
            <span className="ax-steps__label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** قدرت رمز عبور (فقط نمایشی؛ مانع ثبت‌نام نیست) */
export function PasswordMeter({ value = '' }) {
  if (!value) return null;

  let score = 0;

  if (value.length >= 8) score += 1;
  if (/[a-zA-Z]/.test(value) && /\d/.test(value)) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/[^a-zA-Z0-9]/.test(value) || value.length >= 12) score += 1;

  const labels = ['ضعیف', 'متوسط', 'خوب', 'قوی'];
  const level = Math.max(1, score);

  return (
    <div className={`ax-meter ax-meter--${level}`} role="status" aria-live="polite">
      <div className="ax-meter__bars" aria-hidden="true">
        {[1, 2, 3, 4].map((bar) => (
          <span key={bar} className={bar <= level ? 'is-on' : ''} />
        ))}
      </div>
      <span className="ax-meter__label">قدرت رمز: {labels[level - 1]}</span>
    </div>
  );
}

/**
 * قاب مشترک همه‌ی صفحه‌های ورود، ثبت‌نام و بازیابی رمز.
 * - steps/current : نوار مراحل (اختیاری)
 * - backTo        : مسیر دکمه‌ی «بازگشت» (اختیاری؛ -1 یعنی صفحه‌ی قبل)
 */
export default function AuthShell({ title, subtitle, steps, current, backTo, wide = false, children, footer }) {
  return (
    <div className="ax-page">
      <div className={`ax-card ${wide ? 'ax-card--wide' : ''}`}>
        {backTo !== undefined && (
          <Link to={backTo} className="ax-back">
            <FiArrowRight aria-hidden="true" /> بازگشت
          </Link>
        )}

        <header className="ax-head">
          <img className="ax-logo" src="/pwa-192x192.png" alt="" width="64" height="64" />

          <h1>{title}</h1>

          {subtitle && <p>{subtitle}</p>}
        </header>

        {steps && <AuthSteps steps={steps} current={current} />}

        {children}

        {footer && <div className="ax-foot">{footer}</div>}
      </div>
    </div>
  );
}
