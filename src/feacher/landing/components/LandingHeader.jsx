import { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

import { FiDownload, FiMenu, FiX } from 'react-icons/fi';

import { CLASSIFIED_SUBJECT_SLUG, REAL_SUBJECT_SLUG } from '../../../config/examSubjects';
import { APP_PATH, BOOK_PATH, SITE_NAME } from '../../../config/site';
import { AuthContext } from '../../../context/AuthContext';
import useInstallApp from '../../../hooks/useInstallApp';

import '../../../assets/scss/components/LandingHeader.scss';

// نوار بالای صفحه‌ی اول: لوگو (راست) + منو (وسط) + ورود/ثبت‌نام (چپ)
// در موبایل لوگو سر جایش می‌ماند، منو جمع می‌شود و دکمه‌های ورود/ثبت‌نام زیر گزینه‌ها می‌آیند.
export default function LandingHeader() {
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const { visible, downloadUrl, install } = useInstallApp();

  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  // صفحه‌ی فعلی در منو هایلایت می‌شود
  const linkClass = ({ isActive }) => (isActive ? 'is-active' : undefined);

  const goLogin = () => {
    closeMenu();

    navigate('/login');
  };

  const goRegister = () => {
    closeMenu();

    localStorage.setItem('otp_action', 'register');

    navigate('/requestOtp');
  };

  const handleInstall = () => {
    closeMenu();

    install();
  };

  return (
    <header className="landing-header">
      <nav className="landing-navbar" aria-label="منوی اصلی">
        <Link to="/" className="landing-brand" onClick={closeMenu}>
          <img
            src="/pwa-192x192.png"
            alt={`لوگوی ${SITE_NAME}`}
            width="58"
            height="58"
            className="landing-brand-logo"
          />

          <span className="landing-brand-text">
            <strong>{SITE_NAME}</strong>

            <span>آمادگی آزمون آیین نامه</span>
          </span>
        </Link>

        <button
          type="button"
          className="landing-nav-toggle"
          aria-label={open ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={open}
          aria-controls="landing-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <div id="landing-menu" className={`landing-menu ${open ? 'is-open' : ''}`}>
          <ul className="landing-menu-links">
            <li>
              <NavLink to="/" end className={linkClass} onClick={closeMenu}>
                صفحه اصلی
              </NavLink>
            </li>

            <li>
              <NavLink to={`/${CLASSIFIED_SUBJECT_SLUG}`} className={linkClass} onClick={closeMenu}>
                آزمون‌های طبقه‌بندی‌شده
              </NavLink>
            </li>

            <li>
              <NavLink to={`/${REAL_SUBJECT_SLUG}`} className={linkClass} onClick={closeMenu}>
                آزمون شبیه‌ساز
              </NavLink>
            </li>

            <li>
              <NavLink to={BOOK_PATH} className={linkClass} onClick={closeMenu}>
                دانلود کتاب آیین نامه
              </NavLink>
            </li>

            <li>
              <NavLink to={APP_PATH} className={linkClass} onClick={closeMenu}>
                دانلود اپلیکیشن
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" className={linkClass} onClick={closeMenu}>
                درباره ما
              </NavLink>
            </li>

            {/* فقط روی موبایل و تا وقتی اپ نصب نشده نمایش داده می‌شود */}
            {visible && (
              <li>
                {downloadUrl ? (
                  <a
                    href={downloadUrl}
                    className="landing-install-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                  >
                    <FiDownload />
                    نصب سریع اپلیکیشن
                  </a>
                ) : (
                  <button type="button" className="landing-install-btn" onClick={handleInstall}>
                    <FiDownload />
                    نصب سریع اپلیکیشن
                  </button>
                )}
              </li>
            )}
          </ul>

          <div className="landing-menu-actions">
            {user ? (
              <button
                type="button"
                className="landing-btn landing-btn--solid"
                onClick={() => {
                  closeMenu();

                  navigate('/home');
                }}
              >
                ورود به برنامه
              </button>
            ) : (
              <>
                <button type="button" className="landing-btn landing-btn--outline" onClick={goLogin}>
                  ورود
                </button>

                <button type="button" className="landing-btn landing-btn--solid" onClick={goRegister}>
                  ثبت‌نام
                </button>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
