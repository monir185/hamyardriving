import { FiDownload } from 'react-icons/fi';

import useInstallApp from '../../../hooks/useInstallApp';
import { SITE_NAME } from '../../../config/site';

import './LandingHeader.scss';

// نوار بالای صفحه‌ی اول: لوگو و نام سایت (راست) + دکمه‌ی دانلود اپلیکیشن (چپ)
export default function LandingHeader() {
  const { visible, downloadUrl, install } = useInstallApp();

  return (
    <header className="landing-header">
      <div className="landing-brand">
        <img
          src="/pwa-192x192.png"
          alt={`لوگوی ${SITE_NAME}`}
          width="48"
          height="48"
          className="landing-brand-logo"
        />

        <div className="landing-brand-text">
          <strong>{SITE_NAME}</strong>

          <span>آمادگی آزمون آیین نامه</span>
        </div>
      </div>

      {visible &&
        (downloadUrl ? (
          <a
            href={downloadUrl}
            className="landing-install-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiDownload />
            دانلود اپلیکیشن
          </a>
        ) : (
          <button type="button" className="landing-install-btn" onClick={install}>
            <FiDownload />
            دانلود اپلیکیشن
          </button>
        ))}
    </header>
  );
}
