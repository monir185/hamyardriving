import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import InstallBanner from '../../../components/InstallBanner';

import { CLASSIFIED_SUBJECT_SLUG, REAL_SUBJECT_SLUG } from '../../../config/examSubjects';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '../../../config/site';
import LandingHeader from '../components/LandingHeader';
import DesktopBanner from '../../../components/DesktopBanner';
import './Landing.scss';

// این صفحه به API وابسته نیست (قبلاً بی‌دلیل لیست پایه‌ها را می‌گرفت و تا آمدن پاسخ، صفحه‌ی بارگذاری نشان می‌داد)
export default function Landing() {
  return (
    <main className="landing-page">
      <Helmet>
        <title>
          آزمون آیین نامه رانندگی پایه سوم | نمونه سوال آیین نامه اصلی با جواب | آزمون آنلاین
          گواهینامه
        </title>

        <meta
          name="description"
          content="آزمون آیین نامه رانندگی پایه سوم همراه با نمونه سوالات اصلی، آزمون تمرینی آموزشی، آزمون شبیه ساز آزمون واقعی گواهینامه، پاسخنامه و سوالات پرتکرار راهنمایی و رانندگی."
        />

        <meta
          name="keywords"
          content="
آزمون آیین نامه رانندگی پایه سوم,
نمونه سوال آیین نامه پایه سوم,
نمونه سوال آیین نامه رانندگی,
آزمون آیین نامه اصلی,
سوالات آیین نامه اصلی,
آزمون آنلاین آیین نامه,
آزمون آزمایشی گواهینامه,
تست آیین نامه رانندگی,
سوالات گواهینامه پایه سوم,
نمونه سوال گواهینامه,
سوالات آیین نامه با جواب,
همیار رانندگی
"
        />

        <link rel="canonical" href={`${SITE_URL}/`} />

        <meta name="robots" content="index,follow,max-image-preview:large" />

        <meta
          property="og:title"
          content="آزمون آیین نامه رانندگی پایه سوم | نمونه سوال آیین نامه اصلی"
        />

        <meta
          property="og:description"
          content="تمرین و شبیه سازی آزمون آیین نامه رانندگی پایه سوم همراه با سوالات اصلی و پاسخنامه."
        />

        <meta property="og:url" content={`${SITE_URL}/`} />

        <meta property="og:type" content="website" />

        <meta property="og:site_name" content={SITE_NAME} />

        <meta property="og:locale" content="fa_IR" />

        <meta property="og:image" content={OG_IMAGE} />

        <meta name="twitter:card" content="summary_large_image" />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: 'آزمون آیین نامه رانندگی پایه سوم',
            description:
              'نمونه سوالات آیین نامه اصلی پایه سوم همراه آزمون تمرینی، آزمون شبیه ساز و پاسخنامه.',
            provider: {
              '@type': 'Organization',
              name: 'همیار رانندگی',
              url: SITE_URL,
            },
          })}
        </script>
      </Helmet>

      <LandingHeader />
      <InstallBanner />
<DesktopBanner/>
      {/* Hero */}

      <section className="landing-hero">
        <div className="">
          <h1>آزمون آیین نامه رانندگی پایه سوم</h1>

          <h2>نمونه سوال آیین نامه اصلی با جواب</h2>

          <p>
            اگر برای دریافت <strong>گواهینامه رانندگی پایه سوم</strong> آماده می‌شوید، این سامانه به
            شما کمک می‌کند تا قبل از شرکت در آزمون اصلی، با سوالات واقعی آیین نامه رانندگی تمرین
            کنید و آمادگی خود را افزایش دهید.
          </p>
        </div>
      </section>

      {/* معرفی آزمون تمرینی */}

      <section className="landing-grades">
        <div className="">
          <h2> آزمون تمرینی طبقه بندی شده    (بخش آموزشی)</h2>

          <p>
            در بخش <strong>آزمون تمرینی</strong> تمام سوالات آیین نامه رانندگی بر اساس مباحث کتاب
            دسته‌بندی شده‌اند. بعد از پاسخ دادن به هر سوال، بلافاصله پاسخ صحیح نمایش داده می‌شود تا
            علاوه بر سنجش، فرآیند یادگیری نیز انجام شود.
          </p>

          <p>
            این بخش برای افرادی مناسب است که قصد دارند مطالب را به صورت مرحله‌ای یاد بگیرند و نقاط
            ضعف خود را برطرف کنند.
          </p>
 <section className="seo-content">
        <div className="">
          <h2>سوالات آیین نامه رانندگی پایه سوم</h2>

          <p>سوالات این سامانه از مباحث مختلف آزمون آیین نامه رانندگی پایه سوم شامل:</p>

          <ul>
            <li>تابلوهای راهنمایی و رانندگی</li>

            <li>حق تقدم</li>

            <li>قوانین رانندگی</li>

            <li>فرهنگ رانندگی</li>

            <li>کمک‌های اولیه</li>

            <li>بخش فنی خودرو</li>

            <li>سوالات پرتکرار آزمون اصلی</li>
          </ul>

          <p>
            تمامی سوالات به صورت چهار گزینه‌ای بوده و مطابق جدیدترین منابع آزمون گواهینامه طراحی
            شده‌اند.
          </p>
        </div>
      </section>
          <Link to={`/${CLASSIFIED_SUBJECT_SLUG}`} className="btn btn-primary">
            ورود به آزمون تمرینی
          </Link>
        </div>
      </section>

      {/* آزمون واقعی */}

      <section className="seo-content">
        <div className="">
          <h2>آزمون شبیه ساز آزمون اصلی آیین نامه</h2>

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

      {/* معرفی سوالات */}

     

      {/* FAQ */}

      <section className="faq">
        <div className="">
          <h2>سوالات متداول</h2>

          <h3>تفاوت آزمون تمرینی و آزمون اصلی چیست؟</h3>

          <p>
            در آزمون تمرینی، بعد از پاسخ به هر سوال، جواب صحیح همان لحظه نمایش داده می‌شود و هدف آن
            آموزش است. اما در آزمون شبیه ساز، پاسخ صحیح تا پایان آزمون نمایش داده نمی‌شود و شرایط
            آزمون واقعی گواهینامه پایه سوم شبیه‌سازی شده است.
          </p>

          <h3>آیا سوالات مطابق آزمون اصلی آیین نامه هستند؟</h3>

          <p>
            بله، سوالات بر اساس منابع و نمونه سوالات پرتکرار آزمون آیین نامه راهنمایی و رانندگی پایه
            سوم تهیه شده‌اند.
          </p>

          <h3>آیا پاسخ صحیح سوالات نمایش داده می‌شود؟</h3>

          <p>
            در آزمون تمرینی بلافاصله بعد از پاسخ، جواب صحیح نمایش داده می‌شود؛ اما در آزمون شبیه
            ساز، پاسخ‌ها فقط پس از پایان آزمون قابل مشاهده هستند.
          </p>

          <h3>آیا استفاده از سایت رایگان است؟</h3>

          <p>
            آزمون اول هر بخش (اولین آزمون تمرینی و آزمون شبیه‌ساز شماره ۱) رایگان است و می‌توانید
            بدون اشتراک از آن‌ها استفاده کنید. برای دسترسی به بقیه آزمون‌ها اشتراک لازم است.
          </p>
        </div>
      </section>
    </main>
  );
}
