import { useContext, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { goToLogin } from '../utils/loginRedirect';
import { FiArrowLeft, FiClock, FiLock, FiLogIn, FiPlay } from 'react-icons/fi';

import ExamBackButton from './Exam/ExamBackButton';

import { AuthContext } from '../context/AuthContext';
import { getSubscription } from '../api/examApi';
import { FREE_MODE } from '../config/site';

import '../assets/scss/pages/RealExamList.scss';

// وضعیت ورود و اشتراک کاربر
export function useExamAccess() {
  const { user } = useContext(AuthContext);

  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    // حالت رایگان: اشتراک لازم نیست و درخواستی به سرور زده نمی‌شود
    if (FREE_MODE) return;

    if (!user) {
      setSubscription(null);
      return;
    }

    getSubscription()
      .then((res) => setSubscription(res.data))
      .catch(console.error);
  }, [user]);

  // در حالت رایگان همه‌ی کاربران واردشده مثل دارنده‌ی اشتراک هستند
  return { user, hasSubscription: FREE_MODE || Boolean(subscription?.active) };
}

/**
 * منطق «رایگان / ورود / اشتراک» در یک نقطه.
 * خروجی تابعی است که برای هر آزمون { icon, label, run, disabled } می‌دهد.
 */
export function useExamAction({ user, hasSubscription }) {
  const navigate = useNavigate();
  const location = useLocation();

  return ({ isFree = false, isEmpty = false, onStart }) => {
    if (isEmpty) {
      return { icon: <FiClock />, label: 'به‌زودی', kind: 'soon', disabled: true };
    }

    const start = { icon: <FiPlay />, label: 'شروع آزمون', kind: 'start', run: onStart };

    if (user) {
      if (hasSubscription || isFree) return start;

      return {
        icon: <FiLock />,
        label: 'خرید اشتراک',
        kind: 'lock',
        run: () => navigate('/subscription'),
      };
    }

    // مهمان: فقط آزمون رایگان بدون ورود باز می‌شود
    if (isFree) return start;

    return { icon: <FiLogIn />, label: 'ورود', kind: 'login', run: () => goToLogin(navigate, location) };
  };
}

/**
 * کارت کلیک‌پذیر.
 * - act: خروجی useExamAction  (شروع / خرید اشتراک / ورود / به‌زودی)
 * - to : برای کارت‌های «مشاهده» (فلش + لینک واقعی برای سئو)
 * - soon: کارت غیرفعال «به‌زودی»
 */
export function ExamCard({ title, info = [], act: actProp, to, linkLabel = 'مشاهده', soon = false }) {
  const navigate = useNavigate();

  // soon: کارت «به‌زودی» (غیرفعال)
  const act = soon
    ? { icon: <FiClock />, label: 'به‌زودی', kind: 'soon', disabled: true }
    : actProp;

  const disabled = Boolean(act?.disabled);
  // دکمه‌ی آیکونی فقط وقتی لازم است که کاربر باید وارد شود یا اشتراک بخرد
  const showBtn = !to && (act?.kind === 'login' || act?.kind === 'lock');
  const label = to ? linkLabel : act?.label;
  const run = to ? () => navigate(to) : act?.run;
  const clickable = Boolean(run) && !disabled;

  const handleKeyDown = (e) => {
    if (!clickable || to) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      run();
    }
  };

  return (
    <div
      className={`exam-card${clickable ? ' clickable' : ''}${act?.kind === 'soon' ? ' is-soon' : ''}`}
      onClick={clickable ? run : undefined}
      onKeyDown={handleKeyDown}
      role={clickable && !to ? 'button' : undefined}
      tabIndex={clickable && !to ? 0 : undefined}
      aria-label={clickable && !to ? `${title} - ${label}` : undefined}
    >
      <div className="card-top">
        {/* کارت «مشاهده»: خود عنوان لینک واقعی است (برای سئو و تب جدید) */}
        <h4>
          {to ? (
            <Link to={to} className="exam-card-link" onClick={(e) => e.stopPropagation()}>
              {title}
            </Link>
          ) : (
            title
          )}
        </h4>

        {showBtn && (
          <span
            className={`start-btn icon-only is-${act.kind}`}
            title={label}
            aria-hidden="true"
          >
            {act.icon}
          </span>
        )}
      </div>

      {(info.length > 0 || act?.kind === 'soon') && (
        <div className="card-info">
          {act?.kind === 'soon' && (
            <div className="info-item">
              <span>به‌زودی</span>
            </div>
          )}

          {info.map((item) => (
            <div key={item.key} className="info-item">
              {item.icon}

              <span>{item.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---- سازگاری با صفحه‌هایی که هنوز از API قدیمی استفاده می‌کنند ---- */
export function ExamAction({ isFree, isEmpty, onStart, user, hasSubscription }) {
  const getAction = useExamAction({ user, hasSubscription });
  const act = getAction({ isFree, isEmpty, onStart });

  return (
    <button
      className="start-btn icon-only"
      disabled={act.disabled}
      onClick={act.run}
      aria-label={act.label}
      title={act.label}
    >
      {act.icon}
    </button>
  );
}

export function OpenLink({ to, children = 'مشاهده' }) {
  return (
    <Link to={to} className="start-btn icon-only" aria-label={children} title={children}>
      <FiArrowLeft />
    </Link>
  );
}

// عکس بالای عنوان (مثلاً عکس درس)؛ اگر لود نشد کلاً حذف می‌شود تا جای خالی نماند
function HeaderImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (failed) return null;

  return (
    <img
      className="exam-list-hero"
      src={src}
      alt={alt}
      width={800}
      height={600}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default function ExamListShell({
  pageTitle,
  description,
  isPublic = false,
  showGuestHint = false,
  guestHint = 'آزمون اول بدون ورود قابل اجراست؛ برای بقیه‌ی آزمون‌ها وارد سایت شوید',
  loading = false,
  empty = false,
  back = null,
  backTo,
  headerImage = '',
  gridClassName = '',
  children,
  footer,
  seoContent = null,
}) {
  const { user } = useContext(AuthContext);

  return (
    <div className="exam-list-page">
      {!isPublic && (
        <Helmet>
          <title>{pageTitle} | همیار رانندگی</title>
          <meta name="robots" content="noindex,nofollow" />
        </Helmet>
      )}

      <div className="glass-header-card">
     

        <h1 className="text-center">{pageTitle}</h1>
{!user&&<div>
        {description && <p className="exam-list-desc text-center">{description}</p>}

        {showGuestHint && !user && <p className="text-center">{guestHint}</p>}
        </div>
}
      </div>

      <div className={`exam-grid glass-card${gridClassName ? ` ${gridClassName}` : ''}`}>
        {!loading && empty && <p className="text-center">هنوز آزمونی در این بخش ثبت نشده است.</p>}

        {children}

        {/* متن قابل‌خواندن برای کاربر و گوگل (توضیح درس، نمونه سوال‌ها):
            داخل همان کارت اصلی و زیر کارت‌ها می‌آید، نه یک کادر جدا */}
        {seoContent && <section className="exam-seo-content">{seoContent}</section>}
      </div>

      {/* دکمه‌ی بازگشت: روی کارت اصلی و چسبیده به پایین آن (absolute؛ استایل در style-polish.scss).
          مقصد: backTo، یا back.to، وگرنه صفحه‌ی قبلی/خانه */}
      <div className="exam-list-footer">
        <ExamBackButton inline to={backTo ?? back?.to} />

        {footer}
      </div>
    </div>
  );
}

export const faNum = (value) => Number(value || 0).toLocaleString('fa-IR');