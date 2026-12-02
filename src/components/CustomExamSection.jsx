import { FiCheckCircle, FiEdit3, FiPhoneCall, FiSend, FiUsers } from 'react-icons/fi';

import {
  CONTACT_PHONE,
  CUSTOM_EXAM_ID,
  CUSTOM_POINTS,
  CUSTOM_STEPS,
  SMS_TEXT,
} from '../config/contact';

import '../assets/scss/components/CustomExamSection.scss';

/**
 * بخش «سفارش آزمون چهارگزینه‌ای برای آموزشگاه‌ها»
 * در «درباره ما» و صفحه‌ی لندینگ استفاده می‌شود. متن‌ها: src/config/contact.js
 */
export default function CustomExamSection() {
  return (
    <section className="about-custom" id={CUSTOM_EXAM_ID} aria-labelledby="about-custom-title">
      <div className="about-custom__badge">
        <FiUsers aria-hidden="true" /> ویژه‌ی آموزشگاه‌ها
      </div>

      <h2 id="about-custom-title">آزمون چهارگزینه‌ای اختصاصی برای آموزشگاه شما</h2>

      <p className="about-custom__lead">
        همان تجربه‌ی همیار رانندگی را برای <strong>هر مبحث</strong> و هر آموزشگاه می‌سازیم:
        آزمون‌های چهارگزینه‌ای که شاگردان شما می‌توانند هر زمان و هر جا تمرین کنند. مناسب
        آموزشگاه‌های رانندگی و مراکز آموزشی که می‌خواهند مطالب خود را با آزمون به شاگردان ارائه
        دهند.
      </p>

      <ul className="about-custom__points">
        {CUSTOM_POINTS.map((point) => (
          <li key={point}>
            <FiCheckCircle aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <ol className="about-steps" aria-label="مراحل سفارش">
        {CUSTOM_STEPS.map((step, index) => (
          <li key={step.title}>
            <span className="about-steps__num">{(index + 1).toLocaleString('fa-IR')}</span>

            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="about-custom__cta">
        <a href={`tel:${CONTACT_PHONE}`} className="about-btn about-btn--solid">
          <FiPhoneCall aria-hidden="true" /> تماس با ما
        </a>

        <a
          href={`sms:${CONTACT_PHONE}?&body=${encodeURIComponent(SMS_TEXT)}`}
          className="about-btn about-btn--light"
        >
          <FiSend aria-hidden="true" /> ارسال درخواست با پیامک
        </a>
      </div>

      <p className="about-custom__note">
        <FiEdit3 aria-hidden="true" /> جزئیات، زمان تحویل و هزینه بعد از گفتگو با شما مشخص
        می‌شود.
      </p>
    </section>
  );
}
