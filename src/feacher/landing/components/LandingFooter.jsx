import { useContext } from 'react';
import { Link } from 'react-router-dom';

import { FiPhoneCall } from 'react-icons/fi';

import { CONTACT_PHONE, CUSTOM_EXAM_ID } from '../../../config/contact';
import { CLASSIFIED_PATH, REAL_PATH } from '../../../config/examSubjects';
import { APP_PATH, BOOK_PATH, SITE_NAME } from '../../../config/site';
import { AuthContext } from '../../../context/AuthContext';

import '../../../assets/scss/components/LandingFooter.scss';

// لینک‌های فوتر (برای تغییر یا اضافه‌کردن لینک، فقط همین آرایه‌ها را عوض کنید)
const EXAM_LINKS = [
  { to: CLASSIFIED_PATH, label: 'آزمون‌های آموزشی آیین‌نامه' },
  { to: REAL_PATH, label: 'آزمون شبیه‌ساز' },
  { to: BOOK_PATH, label: 'دانلود کتاب آیین‌نامه' },
  { to: APP_PATH, label: 'دانلود اپلیکیشن' },
];

const ABOUT_LINKS = [
  { to: '/about', label: 'درباره ما' },
  { to: `/about#${CUSTOM_EXAM_ID}`, label: 'سفارش آزمون برای آموزشگاه‌ها' },
  { to: '/login', label: 'ورود به حساب' },
];

/**
 * فوتر صفحه‌های عمومی (لندینگ، دانلود کتاب و اپلیکیشن، درباره ما).
 * فقط برای مهمان نمایش داده می‌شود؛ کاربر واردشده منوی پایین برنامه را دارد.
 */
export default function LandingFooter() {
  const { user } = useContext(AuthContext);

  if (user) return null;

  return (
    <footer className="landing-footer">
      <div className="landing-footer__inner">
        <div className="landing-footer__brand">
          <h2>{SITE_NAME}</h2>

          <p>
            اپلیکیشن آموزش و تمرین آیین‌نامه رانندگی با آزمون آموزشی طبقه‌بندی‌شده و آزمون
            شبیه‌ساز؛ برای آمادگی آزمون گواهینامه.
          </p>
        </div>

        <nav className="landing-footer__col" aria-label="آزمون و دانلود">
          <h3>آزمون و دانلود</h3>

          <ul>
            {EXAM_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="landing-footer__col" aria-label="درباره همیار">
          <h3>همیار</h3>

          <ul>
            {ABOUT_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="landing-footer__col">
          <h3>تماس با ما</h3>

          <p>سؤال یا سفارش آزمون برای آموزشگاه‌ها:</p>

          <a href={`tel:${CONTACT_PHONE}`} className="landing-footer__phone" dir="ltr">
            <FiPhoneCall aria-hidden="true" /> {CONTACT_PHONE}
          </a>
        </div>
      </div>

      <div className="landing-footer__bottom">
        <span>
          © {new Date().getFullYear()} {SITE_NAME}
        </span>

        <span>همیار؛ همراه شما در مسیر یادگیری</span>
      </div>
    </footer>
  );
}
