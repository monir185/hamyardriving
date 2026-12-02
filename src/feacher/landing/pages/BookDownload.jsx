import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiDownload } from 'react-icons/fi';

import { CLASSIFIED_PATH, REAL_PATH } from '../../../config/examSubjects';
import { BOOK_PATH, BOOK_PDF_URL, OG_IMAGE, SITE_NAME, SITE_URL } from '../../../config/site';

import GuestHeader from '../components/GuestHeader';
import LandingFooter from '../components/LandingFooter';
import SeoHead from '../components/SeoHead';

import '../../../assets/scss/pages/Landing.scss';

/**
 * /download-ayin-name-book
 * صفحه‌ی سئو برای جستجوهایی مثل «دانلود کتاب آیین نامه» و «دانلود رایگان کتاب آیین نامه».
 *
 * فایل PDF باید در public/books/ باشد (مسیر در BOOK_PDF_URL، فایل config/site.js).
 */

const TITLE = 'دانلود رایگان کتاب آیین نامه رانندگی (PDF) | کتاب آیین نامه پایه سوم';

const DESCRIPTION =
  'دانلود رایگان کتاب آیین نامه رانندگی به صورت فایل PDF؛ مناسب مطالعه برای آزمون گواهینامه پایه سوم. بعد از مطالعه، سوالات هر مبحث را در آزمون آنلاین تمرین کنید.';

const KEYWORDS = [
  'دانلود کتاب آیین نامه',
  'دانلود رایگان کتاب آیین نامه',
  'دانلود کتاب آیین نامه رانندگی',
  'کتاب آیین نامه رانندگی pdf',
  'دانلود pdf کتاب آیین نامه',
  'کتاب آیین نامه پایه سوم',
  'کتاب آیین نامه راهنمایی و رانندگی',
  'کتاب آزمون آیین نامه',
  'همیار رانندگی',
].join(', ');

const FAQ = [
  {
    q: 'کتاب آیین نامه رانندگی را از کجا رایگان دانلود کنم؟',
    a: 'همین صفحه‌ی همیار رانندگی؛ کافی است روی دکمه‌ی «دانلود کتاب آیین نامه» بزنید تا فایل PDF روی گوشی یا کامپیوتر شما ذخیره شود. دانلود رایگان است و نیازی به ثبت‌نام ندارد.',
  },
  {
    q: 'فرمت فایل کتاب آیین نامه چیست؟',
    a: 'فایل به صورت PDF است و روی موبایل، تبلت و کامپیوتر با هر برنامه‌ی PDF‌خوان باز می‌شود.',
  },
  {
    q: 'بعد از خواندن کتاب آیین نامه چطور تمرین کنم؟',
    a: 'در بخش آزمون‌های طبقه‌بندی‌شده سوالات هر مبحث را حل کنید و بعد از آماده شدن، در آزمون شبیه‌ساز با شرایط آزمون اصلی خود را محک بزنید.',
  },
  {
    q: 'آیا برای دانلود کتاب آیین نامه باید اشتراک بخرم؟',
    a: 'خیر. دانلود کتاب رایگان است. فقط بعضی آزمون‌های آنلاین سایت نیاز به اشتراک دارند؛ آزمون اول هر بخش هم رایگان است.',
  },
];

export default function BookDownload() {
  const url = `${SITE_URL}${BOOK_PATH}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Book',
      name: 'کتاب آیین نامه رانندگی',
      inLanguage: 'fa',
      url,
      description: DESCRIPTION,
      isAccessibleForFree: true,
      image: OG_IMAGE,
      bookFormat: 'https://schema.org/EBook',
      workExample: {
        '@type': 'Book',
        bookFormat: 'https://schema.org/EBook',
        encodingFormat: 'application/pdf',
        isAccessibleForFree: true,
        url: `${SITE_URL}${BOOK_PDF_URL}`,
      },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <>
      <GuestHeader />

      <main className="landing-page">
        {/* عنوان، توضیح، canonical، OG، BreadcrumbList */}
        <SeoHead
          entity={{ seo_title: TITLE, seo_description: DESCRIPTION, seo_keywords: KEYWORDS }}
          path={BOOK_PATH}
          fallback={{ title: TITLE, description: DESCRIPTION }}
          breadcrumb={[{ name: 'دانلود کتاب آیین نامه', path: BOOK_PATH }]}
          type="WebPage"
        />

        {/* داده‌ی ساختاریافته‌ی کتاب و سوالات متداول */}
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        </Helmet>

        <section className="landing-hero">
          <div>
            <h1>دانلود رایگان کتاب آیین نامه رانندگی (PDF)</h1>

            <h2>کتاب آیین نامه راهنمایی و رانندگی پایه سوم</h2>

            <p>
              در این صفحه می‌توانید <strong>کتاب آیین نامه رانندگی</strong> را به صورت فایل PDF و
              کاملاً رایگان دانلود کنید و برای آزمون گواهینامه پایه سوم مطالعه کنید.
            </p>

            <a href={BOOK_PDF_URL} download className="btn btn-primary">
              <FiDownload /> دانلود کتاب آیین نامه
            </a>
          </div>
        </section>

        <section className="seo-content">
          <div>
            <h2>دانلود کتاب آیین نامه رانندگی؛ چه مباحثی دارد؟</h2>

            <p>
              کتاب آیین نامه رانندگی مباحث اصلی آزمون گواهینامه را پوشش می‌دهد. آشنایی با این
              مباحث، پایه‌ی موفقیت در آزمون است:
            </p>

            <ul>
              <li>علایم راهنمایی و رانندگی (تابلوها، رنگ‌ها، شکل‌ها و خط‌کشی‌ها)</li>
              <li>هوشیاری و هدایت و کنترل وسایل نقلیه</li>
              <li>برخورد و واکنش و آگاهی از خطر</li>
              <li>عابرین پیاده</li>
              <li>مقررات راه و آزاد راه</li>
              <li>تصادفات</li>
              <li>بار و نحوه بارگیری</li>
              <li>حق تقدم</li>
              <li>بخش فنی خودرو</li>
            </ul>
          </div>
        </section>

        <section className="seo-content">
          <div>
            <h2>بعد از دانلود کتاب آیین نامه چطور آماده شوم؟</h2>

            <p>
              فقط خواندن کتاب کافی نیست. پیشنهاد می‌کنیم هر مبحث را که خواندید، سوالات همان مبحث را
              در{' '}
              <Link to={CLASSIFIED_PATH}>
                <strong>آزمون‌های طبقه‌بندی‌شده</strong>
              </Link>{' '}
              حل کنید؛ بعد از هر سوال پاسخ صحیح نمایش داده می‌شود. در پایان هم با{' '}
              <Link to={REAL_PATH}>
                <strong>آزمون شبیه‌ساز</strong>
              </Link>{' '}
              شرایط آزمون اصلی (۳۰ سوال در ۲۰ دقیقه) را تجربه کنید.
            </p>

            <a href={BOOK_PDF_URL} download className="btn btn-primary">
              <FiDownload /> دانلود رایگان کتاب آیین نامه
            </a>
          </div>
        </section>

        <section className="faq">
          <div>
            <h2>سوالات متداول دانلود کتاب آیین نامه</h2>

            {FAQ.map((item) => (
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
