import { Link } from 'react-router-dom';

import { FiArrowLeft, FiCheck } from 'react-icons/fi';

import { BANNER_CONTENT, toParagraphs } from '../config/bannerContent';
import { CLASSIFIED_SUBJECT_SLUG, REAL_SUBJECT_SLUG } from '../config/examSubjects';
import { isMobileDevice } from '../utils/device';

import '../assets/scss/components/DesktopBanner.scss';

const { title, subtitle, features, desktop } = BANNER_CONTENT;

// کارت‌های بنر؛ هر کارتی که `to` داشته باشد، دکمه‌ی ورود زیر متنش می‌آید.
// (متن‌ها در src/config/bannerContent.js ویرایش می‌شوند)
const ITEMS = [
  { ...features.practice, to: `/${CLASSIFIED_SUBJECT_SLUG}` },
  { ...features.real, to: `/${REAL_SUBJECT_SLUG}` },
  features.save,
];

/**
 * بنر معرفی برای دسکتاپ (بدون دکمه‌ی دانلود اپلیکیشن).
 * روی گوشی/تبلت نمایش داده نمی‌شود؛ آنجا InstallBanner نمایش داده می‌شود.
 *
 * استفاده:  <DesktopBanner />
 */
export default function DesktopBanner() {
  if (isMobileDevice()) return null;

  return (
    <section className="desktop-banner" aria-label={desktop.ariaLabel}>
      <div className="desktop-banner__brand">
        <img
          src="/banner-logo.webp"
          alt=""
          width="340"
          height="333"
          className="desktop-banner__logo"
        />

        <h2 className="desktop-banner__title">{title}</h2>

        <p className="desktop-banner__subtitle">{subtitle}</p>
      </div>

      <ul className="desktop-banner__features">
        {ITEMS.map((item) => (
          <li key={item.title} className="desktop-banner__feature">
            <span className="desktop-banner__check">
              <FiCheck size={16} strokeWidth={3} />
            </span>

            <div>
              <strong className="desktop-banner__feature-title">{item.title}</strong>

              {toParagraphs(item.text).map((paragraph) => (
                <p key={paragraph} className="desktop-banner__feature-text">
                  {paragraph}
                </p>
              ))}

              {item.to && (
                <Link to={item.to} className="desktop-banner__cta">
                  {item.buttonLabel}

                  <FiArrowLeft size={16} />
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
