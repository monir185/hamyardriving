import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
// import InstallBanner from '../../../components/InstallBanner'; // بنر فقط-موبایل حذف شد

import { CLASSIFIED_SUBJECT_SLUG, REAL_SUBJECT_SLUG } from '../../../config/examSubjects';
import { APP_PATH, BOOK_PATH, FREE_MODE, FREE_WORD, OG_IMAGE, SITE_NAME, SITE_URL } from '../../../config/site';
import LandingHeader from '../components/LandingHeader';
import LandingFooter from '../components/LandingFooter';
import CustomExamSection from '../../../components/CustomExamSection';
import BookBanner from '../../../components/BookBanner';
import '../../../assets/scss/pages/Landing.scss';

// این صفحه به API وابسته نیست (قبلاً بی‌دلیل لیست پایه‌ها را می‌گرفت و تا آمدن پاسخ، صفحه‌ی بارگذاری نشان می‌داد)
const TITLE = `آزمون آنلاین ${FREE_WORD}آیین نامه رانندگی | نمونه سوال با جواب | همیار رانندگی`;

const KEYWORDS = `${
  FREE_MODE
    ? 'آزمون رایگان آیین نامه رانندگی, آزمون آنلاین رایگان آیین نامه, آزمون آیین نامه رانندگی رایگان, نمونه سوال رایگان آیین نامه, '
    : 'آزمون آیین نامه رانندگی, آزمون آنلاین آیین نامه, نمونه سوال آیین نامه, '
}آزمون آیین نامه با جواب, آزمون طبقه بندی شده آیین نامه, آزمون شبیه ساز آیین نامه, دانلود رایگان کتاب آیین نامه`;

const DESCRIPTION =
  `آزمون آنلاین ${FREE_WORD}آیین نامه رانندگی پایه سوم با نمونه سوال و جواب؛ آزمون آموزشی طبقه‌بندی‌شده و جامع به تفکیک مبحث، آزمون شبیه ساز آزمون اصلی و دانلود رایگان کتاب آیین نامه.`;

// سوالات متداول: هم در صفحه نمایش داده می‌شود هم به‌صورت FAQPage در JSON-LD می‌آید
const FAQ = [
  {
    q: 'تفاوت آزمون تمرینی و آزمون اصلی چیست؟',
    a: 'در آزمون تمرینی، بعد از پاسخ به هر سوال، جواب صحیح همان لحظه نمایش داده می‌شود و هدف آن آموزش است. اما در آزمون شبیه ساز، پاسخ صحیح تا پایان آزمون نمایش داده نمی‌شود و شرایط آزمون واقعی گواهینامه پایه سوم شبیه‌سازی شده است.',
  },
  {
    q: 'آیا سوالات مطابق آزمون اصلی آیین نامه هستند؟',
    a: 'بله، سوالات بر اساس منابع و نمونه سوالات پرتکرار آزمون آیین نامه راهنمایی و رانندگی پایه سوم تهیه شده‌اند.',
  },
  {
    q: 'آیا پاسخ صحیح سوالات نمایش داده می‌شود؟',
    a: 'در آزمون تمرینی بلافاصله بعد از پاسخ، جواب صحیح نمایش داده می‌شود؛ اما در آزمون شبیه ساز، پاسخ‌ها فقط پس از پایان آزمون قابل مشاهده هستند.',
  },
  {
    q: 'کتاب آیین نامه رانندگی را از کجا رایگان دانلود کنم؟',
    a: 'فایل PDF کتاب آیین نامه رانندگی در صفحه‌ی دانلود کتاب آیین نامه قرار دارد و دانلود آن رایگان است.',
    link: { to: BOOK_PATH, text: 'دانلود کتاب آیین نامه' },
  },

  {
    q: 'اپلیکیشن آیین نامه رانندگی را از کجا دانلود کنم؟',
    a: 'همیار رانندگی نیازی به فروشگاه ندارد؛ در صفحه‌ی دانلود اپلیکیشن با یک لمس روی گوشی نصب می‌شود و آیکن آن روی صفحه‌ی اصلی قرار می‌گیرد.',
    link: { to: APP_PATH, text: 'دانلود اپلیکیشن' },
  },
  {
    q: 'آیا استفاده از سایت رایگان است؟',
    a: FREE_MODE
      ? 'بله؛ در حال حاضر تمام آزمون‌های آموزشی طبقه‌بندی‌شده و آزمون‌های شبیه‌ساز برای مدتی محدود کاملاً رایگان است. آزمون اول هر بخش بدون ورود هم قابل اجراست و برای بقیه آزمون‌ها فقط کافی است وارد حساب کاربری خود شوید؛ نیازی به خرید اشتراک نیست.'
      : 'آزمون اول هر بخش (اولین آزمون تمرینی و آزمون شبیه‌ساز شماره ۱) رایگان است و می‌توانید بدون اشتراک از آن‌ها استفاده کنید. برای دسترسی به بقیه آزمون‌ها اشتراک لازم است.',
  },
];

const JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: 'fa',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/pwa-512x512.png`,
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

export default function Landing() {
  return (
    <>
    <main className="landing-page">
      <Helmet>
        <title>{TITLE}</title>

        <meta name="description" content={DESCRIPTION} />

        <meta name="keywords" content={KEYWORDS} />

        <link rel="canonical" href={`${SITE_URL}/`} />

        <meta name="robots" content="index,follow,max-image-preview:large" />

        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="fa_IR" />
        <meta property="og:image" content={OG_IMAGE} />

        <meta name="twitter:card" content="summary_large_image" />

        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>

      <LandingHeader />
      {/* <InstallBanner /> */}
<BookBanner />
      {/* Hero */}

      <section className="landing-hero">
        <div className="">
          <h1>آزمون آنلاین {FREE_WORD}آیین نامه رانندگی پایه سوم</h1>

          <h2>نمونه سوال آیین نامه اصلی با جواب</h2>

          <p>
            اگر برای دریافت <strong>گواهینامه رانندگی پایه سوم</strong> آماده می‌شوید، این سامانه به
            شما کمک می‌کند تا قبل از شرکت در آزمون اصلی، با سوالات واقعی آیین نامه رانندگی تمرین
            کنید و آمادگی خود را افزایش دهید.
          </p>

          {FREE_MODE && (
            <p>
              <strong>تمام آزمون‌ها برای مدتی محدود کاملاً رایگان است.</strong> آزمون آموزشی
              طبقه‌بندی‌شده و جامع و آزمون شبیه‌ساز را بدون خرید اشتراک حل کنید.
            </p>
          )}
        </div>
      </section>

      {/* معرفی آزمون تمرینی */}

      <section className="landing-grades">
        <div className="px-4">
          <h2> آزمون {FREE_WORD}تمرینی طبقه بندی شده    (بخش آموزشی)</h2>

          <p>
            در بخش <strong>آزمون تمرینی</strong> تمام سوالات آیین نامه رانندگی بر اساس مباحث کتاب
             به‌صورت جامع و طبقه‌بندی‌شده شده‌اند. بعد از پاسخ دادن به هر سوال، بلافاصله پاسخ صحیح نمایش داده می‌شود تا
            علاوه بر سنجش، فرآیند یادگیری نیز انجام شود.
          </p>

          <p>
            این بخش برای افرادی مناسب است که قصد دارند مطالب را به صورت مرحله‌ای یاد بگیرند و نقاط
            ضعف خود را برطرف کنند.
          </p>
          

          <Link to={`/${CLASSIFIED_SUBJECT_SLUG}`} className="btn btn-primary">
            ورود به آزمون تمرینی
          </Link>
        </div>
      </section>

      <section className="seo-content">
        <div className="px-4">
          <h2>سوالات آیین نامه رانندگی پایه سوم</h2>

          <p>سوالات این سامانه از مباحث مختلف آزمون آیین نامه رانندگی پایه سوم شامل:</p>

          <ul>
            <li>تابلوهای راهنمایی و رانندگی</li>

            <li>حق تقدم</li>

            <li>قوانین رانندگی</li>

            <li>فرهنگ رانندگی</li>

            <li>کمک‌های اولیه</li>

            <li>بخش فنی خودرو</li>

            <li>هدایت و کنترل وسایل نقلیه</li>
            <li>برخورد و واکنش</li>
          </ul>

          <p>
            تمامی سوالات به صورت چهار گزینه‌ای بوده و مطابق جدیدترین منابع آزمون گواهینامه طراحی
            شده‌اند.
          </p>
        </div>
      </section>

      {/* آزمون واقعی */}

      <section className="seo-content">
        <div className="px-4">
          <h2>آزمون {FREE_WORD}شبیه ساز آزمون اصلی آیین نامه</h2>

          <p>
            علاوه بر آزمون تمرینی، بخشی با عنوان <strong>آزمون‌ها</strong>
            در سایت وجود دارد که دقیقاً شرایط آزمون واقعی آیین نامه راهنمایی و رانندگی را شبیه‌سازی
            می‌کند.
          </p>

          <p>در این آزمون:</p>

          <ul>
            <li>هر آزمون شامل ۳۰ سوال و زمان ۲۰ دقیقه است.</li>

            <li>تا پایان آزمون پاسخ صحیح نمایش داده نمی‌شود.</li>

            <li>در پایان آزمون درصد، تعداد پاسخ‌های صحیح و نتیجه نهایی نمایش داده می‌شود.</li>
          </ul>

          <p>
            اگر قصد دارید خود را قبل از آزمون اصلی گواهینامه پایه سوم محک بزنید، این بخش بهترین
            انتخاب است.
          </p>
          <Link to={`/${REAL_SUBJECT_SLUG}`} className="btn secondary-btn">
            ورود به آزمون شبیه ساز
          </Link>
        </div>
      </section>

      {/* دانلود کتاب آیین نامه */}

      <section className="seo-content">
        <div className="px-4">
          <h2>دانلود رایگان کتاب آیین نامه رانندگی</h2>

          <p>
            برای مطالعه‌ی اصولی پیش از آزمون، می‌توانید{' '}
            <Link to={BOOK_PATH}>
              <strong>کتاب آیین نامه رانندگی را به صورت PDF و رایگان دانلود کنید</strong>
            </Link>{' '}
            و بعد از مطالعه‌ی هر بخش، سوالات همان مبحث را در آزمون تمرینی حل کنید.
          </p>

          <Link to={BOOK_PATH} className="btn btn-primary">
            دانلود کتاب آیین نامه
          </Link>
        </div>
      </section>

      {/* دانلود اپلیکیشن */}

      <section className="seo-content">
        <div className="px-4">
          <h2>دانلود اپلیکیشن آیین نامه رانندگی</h2>

          <p>
            {SITE_NAME} را مثل یک برنامه‌ی واقعی روی گوشی خود نصب کنید؛ بدون نیاز به
            فروشگاه و با نصب در چند ثانیه. در{' '}
            <Link to={APP_PATH}>
              <strong>صفحه‌ی دانلود اپلیکیشن آیین نامه رانندگی</strong>
            </Link>{' '}
            تمام امکانات برنامه و آموزش نصب روی اندروید و آیفون را ببینید.
          </p>

          <Link to={APP_PATH} className="btn btn-primary">
            دانلود اپلیکیشن
          </Link>
        </div>
      </section>

      {/* سفارش آزمون برای آموزشگاه‌ها (همان بخش «درباره ما») */}

      <div className="landing-custom">
        <CustomExamSection />
      </div>

      {/* FAQ */}

      <section className="faq">
        <div className="px-4">
          <h2>سوالات متداول</h2>

          {FAQ.map((item) => (
            <div key={item.q}>
              <h3>{item.q}</h3>

              <p>
                {item.a}
                {item.link && (
                  <>
                    {' '}
                    <Link to={item.link.to}>{item.link.text}</Link>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>

    <LandingFooter />
    </>
  );
}
