import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiImage } from 'react-icons/fi';

import '../assets/scss/components/ImageCard.scss';

// ابعاد اصلی عکس‌ها (۸۰۰×۶۰۰ = نسبت ۴:۳)؛ برای جلوگیری از پرش چیدمان هنگام لود
const IMG_WIDTH = 800;
const IMG_HEIGHT = 600;

/**
 * کارت تصویری: عکس + عنوان زیر عکس (برای درس‌ها و فصل‌ها).
 *
 * - title    : عنوان زیر عکس
 * - src      : آدرس عکس یا آرایه‌ای از آدرس‌ها (اولین عکسی که لود شود؛ اگر هیچ‌کدام نبود جای‌خالی)
 * - to       : لینک واقعی (برای سئو)
 * - onClick  : عمل کارت وقتی لینک نیست (مثلاً شروع آزمون)
 * - soon     : کارت غیرفعال «به‌زودی»
 * - badge    : { icon, label } نشان گوشه‌ی عکس (مثل «خرید اشتراک»)
 * - action   : { icon, label } دکمه‌ی آیکونی start-btn icon-only گوشه‌ی عکس (ورود / خرید اشتراک)
 * - ariaLabel: برچسب دسترسی‌پذیری (پیش‌فرض: عنوان)
 */
export default function ImageCard({
  title,
  src,
  to,
  onClick,
  soon = false,
  badge = null,
  action = null,
  ariaLabel,
}) {
  const sources = (Array.isArray(src) ? src : [src]).filter(Boolean);
  const sourcesKey = sources.join('|');

  const [index, setIndex] = useState(0);

  // با تغییر آدرس‌ها از اول شروع کن
  useEffect(() => setIndex(0), [sourcesKey]);

  const current = sources[index];
  const failed = !current;

  const handleError = () => {
    if (import.meta.env.DEV) console.warn('[ImageCard] عکس لود نشد:', current);

    setIndex((i) => i + 1);
  };

  const shownBadge = soon ? { icon: null, label: 'به‌زودی' } : badge;

  const content = (
    <>
      <div className="image-card__media">
        {failed ? (
          // اگر فایل عکس هنوز در پوشه‌ی media نبود، جای خالی زیبا نشان بده
          <div className="image-card__fallback" aria-hidden="true">
            <FiImage />
          </div>
        ) : (
          <img
            src={current}
            alt=""
            width={IMG_WIDTH}
            height={IMG_HEIGHT}
            loading="lazy"
            decoding="async"
            onError={handleError}
          />
        )}

        {shownBadge && (
          <span className="image-card__badge">
            {shownBadge.icon}
            {shownBadge.label}
          </span>
        )}

        {action && !soon && (
          <span className="start-btn icon-only" title={action.label} aria-hidden="true">
            {action.icon}
          </span>
        )}
      </div>

      <h2 className="image-card__title">{title}</h2>
    </>
  );

  if (soon || (!to && !onClick)) {
    return (
      <div className="image-card is-soon" aria-disabled="true">
        {content}
      </div>
    );
  }

  if (to) {
    return (
      <Link to={to} className="image-card" aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className="image-card is-action"
      role="button"
      tabIndex={0}
      aria-label={ariaLabel || title}
      onClick={onClick}
      onKeyDown={handleKeyDown}
    >
      {content}
    </div>
  );
}
