import { useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import {
  FaBookOpen,
  FaCar,
  FaChevronLeft,
  FaPhone,
  FaVolumeMute,
  FaVolumeUp,
} from 'react-icons/fa';

import '../assets/scss/pages/about.scss';

export default function AboutPage() {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('appSoundEnabled');

    return saved !== 'false';
  });

  useEffect(() => {
    localStorage.setItem('appSoundEnabled', String(soundEnabled));
  }, [soundEnabled]);

  const toggleSound = () => {
    setSoundEnabled((previous) => !previous);
  };

  return (
    <div className="about-page">
      <div className="glass-card">
        {/* =========================
                Header
            ========================= */}

        {/* =========================
                درباره همیار درس
            ========================= */}

        <section className="about-card">
          <div className="about-card-title">
            <div className="about-icon blue">
               <FaCar />
             
            </div>

            <div>
              <h2>همیار رانندگی</h2>

              <span>دستیار آموزشی شما</span>
            </div>
          </div>

          <p className="about-description">
            <strong>همیار رانندگی</strong> 
            {' '}
                اپلیکیشن آموزشی و تمرینی برای یادگیری قوانین و مقررات راهنمایی و رانندگی و آمادگی
                برای آزمون آیین‌نامه.
             
          </p>

          <div className="features">
            <div>✓ آزمون‌های آموزشی</div>

            <div>✓ سوالات متنوع</div>

            <div>✓ ذخیره سوالات مورد علاقه</div>

            <div>✓ بررسی نتایج آزمون</div>
          </div>
        </section>

        {/* =========================
                سایر محصولات
            ========================= */}

        <section className="about-card">
          <div className="section-heading">
            <h2>سایر محصولات همیار</h2>

            <p>سایر اپلیکیشن‌های خانواده همیار</p>
          </div>

          <Link to="/" className="product-card">
            <div className="product-icon">
               <FaBookOpen />
            </div>

            <div className="product-info">
              <h3>همیار درس</h3>

              <p>
               یک اپلیکیشن آموزشی برای یادگیری، تمرین و آمادگی بهتر
            دانش‌آموزان است. در همیار درس دانش‌آموزان دوره ابتداییی  می‌توانند به سوالات آموزشی دسترسی داشته باشند، تمرین کنند،
            آزمون بدهند و میزان پیشرفت خود را بررسی کند.
                        
              </p>
            </div>

            <FaChevronLeft className="product-arrow" />
          </Link>
        </section>

        {/* =========================
                تنظیمات
            ========================= */}

        <section className="about-card">
          <div className="section-heading">
            <h2>تنظیمات</h2>

            <p>تنظیمات مربوط به اپلیکیشن</p>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <div className="setting-icon">{soundEnabled ? <FaVolumeUp /> : <FaVolumeMute />}</div>

              <div>
                <h3>صدای برنامه</h3>

                <p>{soundEnabled ? 'صدای برنامه فعال است' : 'صدای برنامه خاموش است'}</p>
              </div>
            </div>

            <button
              type="button"
              className={`sound-switch ${soundEnabled ? 'active' : ''}`}
              onClick={toggleSound}
              aria-label="تغییر وضعیت صدای برنامه"
            >
              <span />
            </button>
          </div>
        </section>

        {/* =========================
                تماس با ما
            ========================= */}

        <section className="contact-card">
          <div className="contact-icon">
            <FaPhone />
          </div>

          <div className="contact-content">
            <h2>تماس با ما</h2>

            <p>برای ارتباط با ما می‌توانید از طریق شماره زیر تماس بگیرید.</p>

            <a href="tel:09306871800" className="phone-number">
              09306871800
            </a>
          </div>
        </section>

        {/* =========================
                Footer
            ========================= */}

        <div className="about-footer">
          <p>همیار؛ همراه شما در مسیر یادگیری</p>

          <span>© {new Date().getFullYear()} Hamyar</span>
        </div>
      </div>
    </div>
  );
}
