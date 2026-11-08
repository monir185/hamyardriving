import { useContext, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiClock, FiLock, FiLogIn, FiPlay } from 'react-icons/fi';

import { AuthContext } from '../context/AuthContext';
import { getSubscription } from '../api/examApi';

import '../assets/scss/pages/RealExamList.scss';

// وضعیت ورود و اشتراک کاربر
export function useExamAccess() {
  const { user } = useContext(AuthContext);
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    if (!user) {
      setSubscription(null);
      return;
    }

    getSubscription()
      .then((res) => setSubscription(res.data))
      .catch(console.error);
  }, [user]);

  return { user, hasSubscription: Boolean(subscription?.active) };
}

/**
 * منطق «رایگان / ورود / اشتراک» در یک نقطه.
 * خروجی تابعی است که برای هر آزمون { icon, label, run, disabled } می‌دهد.
 */
export function useExamAction({ user, hasSubscription }) {
  const navigate = useNavigate();

  return ({ isFree = false, isEmpty = false, onStart }) => {
    if (isEmpty) {
      return { icon: <FiClock />, label: 'به‌زودی', disabled: true };
    }

    const start = { icon: <FiPlay />, label: 'شروع آزمون', run: onStart };

    if (user) {
      if (hasSubscription || isFree) return start;

      return { icon: <FiLock />, label: 'خرید اشتراک', run: () => navigate('/subscription') };
    }

    // مهمان: فقط آزمون رایگان بدون ورود باز می‌شود
    if (isFree) return start;

    return { icon: <FiLogIn />, label: 'ورود', run: () => navigate('/login') };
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
  const act = soon ? { icon: <FiClock />, label: 'به‌زودی', disabled: true } : actProp;

  const disabled = Boolean(act?.disabled);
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
      className={`exam-card${clickable ? ' clickable' : ''}`}
      onClick={clickable ? run : undefined}
      onKeyDown={handleKeyDown}
      role={clickable && !to ? 'button' : undefined}
      tabIndex={clickable && !to ? 0 : undefined}
      aria-label={clickable && !to ? `${title} - ${label}` : undefined}
    >
      <div className="card-top">
        <h4>{title}</h4>

        {to ? (
          <Link
            to={to}
            className="start-btn icon-only"
            aria-label={`${linkLabel} ${title}`}
            title={linkLabel}
            onClick={(e) => e.stopPropagation()}
          >
            <FiArrowLeft />
          </Link>
        ) : (
          act && (
            <span
              className={`start-btn icon-only${disabled ? ' is-disabled' : ''}`}
              title={label}
              aria-hidden="true"
            >
              {act.icon}
            </span>
          )
        )}
      </div>

      {info.length > 0 && (
        <div className="card-info">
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

export default function ExamListShell({
  pageTitle,
  description,
  isPublic = false,
  showGuestHint = false,
  guestHint = 'آزمون اول بدون ورود قابل اجراست؛ برای بقیه‌ی آزمون‌ها وارد سایت شوید',
  loading = false,
  empty = false,
  back = null,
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

         {description}

        {showGuestHint && !user && <p className="text-center">{guestHint}</p>}

        {back && (
          <p className="text-center">
            <Link to={back.to}>{back.text}</Link>
          </p>
        )}
      </div>

      <div className={`exam-grid glass-card${gridClassName ? ` ${gridClassName}` : ''}`}>
        {!loading && empty && <p className="text-center">هنوز آزمونی در این بخش ثبت نشده است.</p>}

        {children}

        {/* متن قابل‌خواندن برای کاربر و گوگل (توضیح درس، نمونه سوال‌ها):
            داخل همان کارت اصلی و زیر کارت‌ها می‌آید، نه یک کادر جدا */}
        {seoContent && <section className="exam-seo-content">{seoContent}</section>}
      </div>
    </div>
  );
}

export const faNum = (value) => Number(value || 0).toLocaleString('fa-IR');