import { useContext, useEffect, useState } from 'react';
import {
  FiLayers,
  FiBarChart2,
  FiBookmark,
  FiClipboard,
  FiPhoneCall,
  FiSmartphone,
  FiTarget,
  FiVolume2,
  FiVolumeX,
} from 'react-icons/fi';
import { FaBookOpen, FaCar } from 'react-icons/fa';
import PageHero from "../components/PageHero";

import { Link, useLocation } from 'react-router-dom';
import GuestHeader from '../feacher/landing/components/GuestHeader';
import LandingFooter from '../feacher/landing/components/LandingFooter';
import SeoHead from '../feacher/landing/components/SeoHead';
import { AuthContext } from '../context/AuthContext';
import { FREE_MODE, FREE_WORD, SITE_NAME } from '../config/site';
import { CONTACT_PHONE, CUSTOM_EXAM_ID } from '../config/contact';
import CustomExamSection from '../components/CustomExamSection';
import '../assets/scss/pages/about.scss';

const FEATURES = [
  {
    icon: FiClipboard,
    title: 'آزمون‌های آموزشی',
    text: 'هر بخش و فصل را جداگانه تمرین کنید و بعد از پاسخ به هر سؤال، پاسخ صحیح را ببینید.',
  },
  {
    icon: FiTarget,
    title: 'آزمون شبیه‌ساز',
    text: 'قبل از آزمون اصلی، فضای یک آزمون واقعی را تجربه کنید.',
  },
  {
    icon: FiLayers,
    title: 'جامع و طبقه‌بندی‌شده',
    text: 'تمام سؤالات آیین‌نامه بر اساس سرفصل‌های کتاب، به‌صورت جامع و طبقه‌بندی‌شده در بخش‌های جداگانه دسته‌بندی شده‌اند.',
  },
  {
    icon: FiBookmark,
    title: 'ذخیره‌ی سؤالات',
    text: 'سؤال‌های مهم را نشان‌دار کنید و هر وقت خواستید دوباره مرور کنید.',
  },
  {
    icon: FiBarChart2,
    title: 'بررسی نتایج',
    text: 'نتیجه‌ی آزمون‌ها را ببینید و سؤال‌های اشتباه را دوباره تمرین کنید.',
  },
  {
    icon: FiSmartphone,
    title: 'روی موبایل و کامپیوتر',
    text: 'می‌توانید همیار رانندگی را مثل یک اپلیکیشن روی گوشی نصب کنید.',
  },
];

const seoEntity = {
  seo_keywords:
    `درباره همیار رانندگی, آزمون ${FREE_WORD}آیین نامه رانندگی, آزمون آموزشی طبقه بندی شده و جامع, طراحی آزمون سفارشی, آزمون چهارگزینه ای آموزشگاه, سامانه آزمون آنلاین آموزشگاه رانندگی, طراحی سوال آیین نامه`,
};

export default function AboutPage() {
  const { user } = useContext(AuthContext);

  const { hash } = useLocation();

  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('appSoundEnabled');

    return saved !== 'false';
  });

  useEffect(() => {
    localStorage.setItem('appSoundEnabled', String(soundEnabled));
  }, [soundEnabled]);

  // لینک‌هایی مثل /about#custom-exams (از فوتر لندینگ) تا بخش مورد نظر اسکرول شوند
  useEffect(() => {
    if (!hash) return;

    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  const toggleSound = () => {
    setSoundEnabled((previous) => !previous);
  };

  // کاربر واردشده داخل MainLayout است؛ مهمان فقط همین صفحه را دارد (برای سئو باید main داشته باشد)
  const Wrapper = user ? 'div' : 'main';

  return (
    <>
      <SeoHead
        entity={seoEntity}
        path="/about"
        type="AboutPage"
        fallback={{
          title: `درباره همیار رانندگی | آزمون ${FREE_WORD}آیین نامه و طراحی آزمون سفارشی برای آموزشگاه‌ها`,
          description:
            `همیار رانندگی اپلیکیشن آموزش و تمرین آیین‌نامه با آزمون آموزشی طبقه‌بندی‌شده و جامع و آزمون شبیه‌ساز است${FREE_MODE ? ' و فعلاً آزمون‌ها رایگان است' : ''}. برای آموزشگاه‌ها هم آزمون چهارگزینه‌ای سفارشی برای هر مبحث طراحی می‌کنیم.`,
        }}
        breadcrumb={[{ name: 'درباره ما', path: '/about' }]}
      />

      {/* مهمان: منوی بالای landing؛ کاربر واردشده منوی پایین برنامه را دارد */}
      <GuestHeader />

      <Wrapper className="about-page">
        {/* ---------- سربرگ ---------- */}
       
         <PageHero
                        icon={FaCar}
                        title="درباره ی همیار رانندگی"
                        
                    />
        

        {/* ---------- همیار رانندگی چیست ---------- */}
        <section className="about-section" aria-labelledby="about-what">
          <div className="about-section__head">
            <h2 id="about-what">همیار رانندگی چیست؟</h2>

            <p>
              <strong>همیار رانندگی</strong> اپلیکیشن آموزشی و تمرینی برای یادگیری قوانین و مقررات
              راهنمایی و رانندگی و آمادگی برای آزمون آیین‌نامه است، <strong>آزمون آموزشی ما طبقه‌بندی‌شده و جامع است</strong> 
            </p>

            <p className='mb-2'>
              
            </p>

            
            <a href={`#${CUSTOM_EXAM_ID}`} className="about-hero__link">
            سفارش آزمون برای آموزشگاه ←
          </a>
          </div>

          <ul className="about-features">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="about-feature">
                <span className="about-feature__icon">
                  <Icon aria-hidden="true" />
                </span>

                <h3>{title}</h3>

                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- طراحی آزمون سفارشی برای آموزشگاه‌ها ---------- */}
        <CustomExamSection />

        {/* ---------- سایر محصولات ---------- */}
        <section className="about-section" aria-labelledby="about-more">
          <div className="about-section__head">
            <h2 id="about-more">سایر محصولات همیار</h2>

            <p>سایر اپلیکیشن‌های خانواده‌ی همیار</p>
          </div>

          <div className="about-product">
            <span className="about-product__icon" aria-hidden="true">
              <FaBookOpen />
            </span>

            <div>
              <h3>همیار درس</h3>

              <p>
                اپلیکیشن آموزشی برای یادگیری، تمرین و آمادگی بهتر دانش‌آموزان. در همیار درس
                دانش‌آموزان دوره‌ی ابتدایی می‌توانند به سؤالات آموزشی دسترسی داشته باشند، تمرین
                کنند، آزمون بدهند و میزان پیشرفت خود را بررسی کنند.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- تنظیمات (فقط کاربر واردشده) ---------- */}
        {user && (
          <section className="about-section" aria-labelledby="about-settings">
            <div className="about-section__head">
              <h2 id="about-settings">تنظیمات</h2>

              <p>تنظیمات مربوط به اپلیکیشن</p>
            </div>

            <div className="about-setting">
              <span className="about-setting__icon" aria-hidden="true">
                {soundEnabled ? <FiVolume2 /> : <FiVolumeX />}
              </span>

              <div className="about-setting__text">
                <h3>صدای برنامه</h3>

                <p>{soundEnabled ? 'صدای برنامه فعال است' : 'صدای برنامه خاموش است'}</p>
              </div>

              <button
                type="button"
                className={`about-switch ${soundEnabled ? 'is-on' : ''}`}
                onClick={toggleSound}
                role="switch"
                aria-checked={soundEnabled}
                aria-label="تغییر وضعیت صدای برنامه"
              >
                <span />
              </button>
            </div>
          </section>
        )}

        {/* ---------- تماس ---------- */}
        <section className="about-contact" aria-labelledby="about-contact-title">
          <span className="about-contact__icon" aria-hidden="true">
            <FiPhoneCall />
          </span>

          <div>
            <h2 id="about-contact-title">تماس با ما</h2>

            <p>برای ارتباط با ما، سؤال یا سفارش آزمون سفارشی، با شماره‌ی زیر تماس بگیرید.</p>

            <a href={`tel:${CONTACT_PHONE}`} className="about-contact__phone" dir="ltr">
              {CONTACT_PHONE}
            </a>
          </div>
        </section>

        {!user && (
          <p className="about-guest-cta">
            <Link to="/">بازگشت به صفحه‌ی اصلی</Link>
          </p>
        )}

        {/* کاربر واردشده این نوار ساده را می‌بیند؛ مهمان فوتر کامل سایت را (LandingFooter) */}
        {user && (
          <footer className="about-footer mb-4">
            <p className='text-center'>همیار؛ همراه شما در مسیر یادگیری <span>© {new Date().getFullYear()} Hamyar</span></p>

            
          </footer>
        )}
      </Wrapper>

      <LandingFooter />
    </>
  );
}
