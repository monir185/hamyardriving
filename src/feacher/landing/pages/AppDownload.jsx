import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiCheck, FiDownload, FiSmartphone } from 'react-icons/fi';
import { FaAndroid, FaApple } from 'react-icons/fa';

import { APP_FAQ, APP_FEATURES, INSTALL_GUIDES } from '../../../config/appFeatures';
import {
  APP_PATH,
  FREE_MODE,
  FREE_WORD,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from '../../../config/site';
import useInstallApp from '../../../hooks/useInstallApp';

import GuestHeader from '../components/GuestHeader';
import LandingFooter from '../components/LandingFooter';
import SeoHead from '../components/SeoHead';

import '../../../assets/scss/pages/Landing.scss';
import '../../../assets/scss/pages/AppDownload.scss';

/**
 * /download-ayin-name-app
 * صفحه‌ی سئو و معرفی اپلیکیشن (PWA): «دانلود اپلیکیشن آیین نامه رانندگی».
 *
 * - متن و عکس قابلیت‌ها: src/config/appFeatures.js
 * - عکس‌ها را در public/app-screens/ بگذارید
 * - دکمه‌ی دانلود تا وقتی اپ نصب نشده نشان داده می‌شود (منطق: hooks/useInstallApp)
 */

const TITLE = `دانلود اپلیکیشن آیین نامه رانندگی ${FREE_WORD}| نصب همیار رانندگی اندروید و آیفون`;

const DESCRIPTION = `دانلود و نصب اپلیکیشن ${FREE_WORD}آیین نامه رانندگی همیار رانندگی روی اندروید و آیفون بدون نیاز به فروشگاه؛ آزمون آموزشی طبقه‌بندی‌شده، آزمون شبیه‌ساز، نشان‌گذاری سوالات و مرور اشتباهات.`;

const KEYWORDS = [
  'دانلود اپلیکیشن آیین نامه رانندگی',
  'اپلیکیشن آیین نامه رانندگی',
  'دانلود برنامه آیین نامه رانندگی',
  'نرم افزار آزمون آیین نامه رانندگی',
  'اپلیکیشن آزمون آیین نامه',
  'اپلیکیشن آزمون آیین نامه رایگان',
  'نصب همیار رانندگی',
  'همیار رانندگی',
].join(', ');

const GUIDE_ICONS = {
  android: FaAndroid,
  ios: FaApple,
};

// دکمه‌ی دانلود/نصب؛ اپلیکیشن برای موبایل است:
//  - موبایل و نصب‌نشده: دکمه‌ی دانلود
//  - اپ نصب است: پیام «نصب است»
//  - کامپیوتر: دکمه نیست، فقط یک توضیح کوتاه (توضیحات و قابلیت‌های اپ در صفحه می‌ماند)
function InstallCta({ className = 'btn btn-primary' }) {
  const { visible, installed, downloadUrl, install } = useInstallApp();

  if (installed) {
    return (
      <p className="app-installed" role="status">
        <FiCheck aria-hidden="true" /> اپلیکیشن روی این دستگاه نصب است.{' '}
        <Link to="/home">ورود به برنامه</Link>
      </p>
    );
  }

  if (!visible) {
    return (
      <p className="app-installed app-installed--info">
        <FiSmartphone aria-hidden="true" /> اپلیکیشن همیار رانندگی برای موبایل است؛ برای نصب، همین
        صفحه را روی گوشی خود باز کنید.
      </p>
    );
  }

  if (downloadUrl) {
    return (
      <a href={downloadUrl} className={className} target="_blank" rel="noopener noreferrer">
        <FiDownload /> دانلود اپلیکیشن
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={install}>
      <FiDownload /> دانلود اپلیکیشن
    </button>
  );
}

// عکس هر قابلیت؛ اگر فایل عکس هنوز در public/app-screens/ نیست، بخش بدون عکس و تمام‌عرض می‌شود
function FeatureImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    // در حالت توسعه نام فایل مورد انتظار دیده می‌شود؛ در نسخه‌ی نهایی چیزی نمایش داده نمی‌شود
    return import.meta.env.DEV ? (
      <div className="app-feature__media app-feature__media--empty" dir="ltr">
        <FiSmartphone aria-hidden="true" />

        <code>public{src}</code>
      </div>
    ) : null;
  }

  return (
    <figure className="app-feature__media">
      <img
        src={src}
        alt={alt}
        width="540"
        height="1080"
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </figure>
  );
}

export default function AppDownload() {
  const url = `${SITE_URL}${APP_PATH}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE_NAME,
      url: SITE_URL,
      description: DESCRIPTION,
      inLanguage: 'fa',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Android, iOS',
      browserRequirements: 'Requires JavaScript',
      image: OG_IMAGE,
      installUrl: url,
      ...(FREE_MODE && {
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'IRR' },
      }),
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: APP_FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <>
      <GuestHeader />

      <main className="landing-page app-download-page">
        <SeoHead
          entity={{ seo_title: TITLE, seo_description: DESCRIPTION, seo_keywords: KEYWORDS }}
          path={APP_PATH}
          fallback={{ title: TITLE, description: DESCRIPTION }}
          breadcrumb={[{ name: 'دانلود اپلیکیشن', path: APP_PATH }]}
          type="WebPage"
        />

        <Helmet>
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        </Helmet>

        {/* ---------- معرفی و دکمه‌ی دانلود ---------- */}
        <section className="landing-hero">
          <div>
            <h1>دانلود اپلیکیشن آیین نامه رانندگی {FREE_WORD}(اندروید و آیفون)</h1>

            <h2>نصب {SITE_NAME} بدون نیاز به فروشگاه</h2>

            <p>
              <strong>اپلیکیشن {SITE_NAME}</strong> را مثل یک برنامه‌ی واقعی روی گوشی خود نصب
              کنید و هر جا و هر زمان برای آزمون گواهینامه پایه سوم تمرین کنید. نصب فقط چند
              ثانیه طول می‌کشد و حجم زیادی از حافظه‌ی دستگاه شما را اشغال نمی‌کند.
            </p>

            {FREE_MODE && (
              <p>
                <strong>نصب اپلیکیشن و تمام آزمون‌ها برای مدتی محدود کاملاً رایگان است.</strong>
              </p>
            )}

            <div className="app-hero__cta">
              <InstallCta />
            </div>
          </div>
        </section>

        {/* ---------- مقدمه‌ی قابلیت‌ها ---------- */}
        <section className="seo-content">
          <div className="px-4">
            <h2>اپلیکیشن آیین نامه رانندگی چه امکاناتی دارد؟</h2>

            <p>
              همیار رانندگی یک اپلیکیشن آموزشی و تمرینی برای یادگیری قوانین و مقررات راهنمایی و
              رانندگی و آمادگی برای آزمون آیین‌نامه است. در ادامه هر قابلیت اپلیکیشن را به‌صورت
              کامل می‌بینید.
            </p>

            <ul className="app-feature-index">
              {APP_FEATURES.map((feature) => (
                <li key={feature.id}>
                  <a href={`#${feature.id}`}>{feature.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- هر قابلیت: متن + عکس ---------- */}
        {APP_FEATURES.map((feature, index) => (
          <section
            key={feature.id}
            id={feature.id}
            className={`seo-content app-feature${index % 2 ? ' is-reverse' : ''}`}
          >
            <div className="app-feature__grid">
              <div className="app-feature__text">
                <h2>{feature.title}</h2>

                {feature.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {feature.points && (
                  <ul className="app-feature__points">
                    {feature.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}

                {feature.link && (
                  <Link to={feature.link.to} className="app-feature__link">
                    {feature.link.label} ←
                  </Link>
                )}
              </div>

              {feature.image && <FeatureImage src={feature.image} alt={feature.imageAlt} />}
            </div>
          </section>
        ))}

        {/* ---------- راهنمای نصب ---------- */}
        <section className="seo-content" id="install-guide">
          <div className="px-4">
            <h2>آموزش نصب اپلیکیشن آیین نامه رانندگی</h2>

            <p>
              نصب {SITE_NAME} بسته به دستگاه شما کمی متفاوت است. روش دستگاه خود را دنبال کنید:
            </p>

            <div className="app-guides">
              {INSTALL_GUIDES.map((guide) => {
                const Icon = GUIDE_ICONS[guide.id] || FiSmartphone;

                return (
                  <article key={guide.id} className="app-guide">
                    <span className="app-guide__icon" aria-hidden="true">
                      <Icon />
                    </span>

                    <h3>{guide.title}</h3>

                    <ol>
                      {guide.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </article>
                );
              })}
            </div>

            <div className="app-hero__cta">
              <InstallCta />
            </div>
          </div>
        </section>

        {/* ---------- سوالات متداول ---------- */}
        <section className="faq">
          <div className="px-4">
            <h2>سوالات متداول دانلود اپلیکیشن</h2>

            {APP_FAQ.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>

                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <LandingFooter />
    </>
  );
}
