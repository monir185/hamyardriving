import { useState } from 'react';

import { FiCheck, FiDownload, FiX } from 'react-icons/fi';

import { BANNER_CONTENT, toParagraphs } from '../config/bannerContent';
import useInstallApp from '../hooks/useInstallApp';

import '../assets/scss/components/InstallBanner.scss';

// بعد از بستن بنر، تا این مدت دوباره نشان داده نمی‌شود
const DISMISS_KEY = 'install_banner_dismissed_at';
const DISMISS_TTL = 7 * 24 * 60 * 60 * 1000;

const wasDismissed = () => {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY));

    return Boolean(at) && Date.now() - at < DISMISS_TTL;
  } catch {
    return false;
  }
};

const { title, subtitle, features, mobile } = BANNER_CONTENT;

// کارت‌های بنر (متن‌ها در src/config/bannerContent.js ویرایش می‌شوند)
const ITEMS = [features.practice, features.real, features.app, features.save, features.update];

/**
 * بنر معرفی و نصب اپلیکیشن (PWA).
 * فقط روی موبایل و تا وقتی اپ نصب نشده نمایش داده می‌شود (منطق در useInstallApp)؛
 * کاربر می‌تواند آن را ببندد.
 *
 * استفاده:  <InstallBanner />
 */
export default function InstallBanner() {
  const { visible, downloadUrl, install } = useInstallApp();

  const [dismissed, setDismissed] = useState(wasDismissed);

  if (!visible || dismissed) return null;

  const close = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // localStorage در دسترس نیست؛ فقط برای همین بازدید بسته می‌شود
    }

    setDismissed(true);
  };

  const cta = (
    <>
      <FiDownload size={20} />
      {mobile.installButton}
    </>
  );

  return (
    <section className="install-banner" aria-label={mobile.ariaLabel}>
      <button type="button" className="install-banner__close" aria-label={mobile.closeLabel} onClick={close}>
        <FiX size={16} />
      </button>

      <div className="install-banner__head">
        <img
          src="/pwa-192x192.png"
          alt=""
          width="72"
          height="72"
          className="install-banner__logo"
        />

        <div>
          <h2 className="install-banner__title">{title}</h2>

          <p className="install-banner__subtitle">{subtitle}</p>
        </div>
      </div>

      <p className="install-banner__lead">{mobile.lead}</p>

      <ul className="install-banner__features">
        {ITEMS.map((item) => (
          <li key={item.title} className="install-banner__feature">
            <span className="install-banner__check">
              <FiCheck size={14} strokeWidth={3} />
            </span>

            <div>
              <strong className="install-banner__feature-title">{item.title}</strong>

              {toParagraphs(item.text).map((paragraph) => (
                <p key={paragraph} className="install-banner__feature-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>

      {downloadUrl ? (
        <a
          href={downloadUrl}
          className="install-banner__cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          {cta}
        </a>
      ) : (
        <button type="button" className="install-banner__cta" onClick={install}>
          {cta}
        </button>
      )}

      <p className="install-banner__note">{mobile.note}</p>
    </section>
  );
}
