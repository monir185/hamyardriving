import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiImage } from 'react-icons/fi';

import { getSubjectImageUrl } from '../config/examSubjects';

import '../assets/scss/components/SubjectCard.scss';

// ابعاد اصلی عکس‌ها (۸۰۰×۶۰۰ = نسبت ۴:۳)؛ برای جلوگیری از پرش چیدمان هنگام لود
const IMG_WIDTH = 800;
const IMG_HEIGHT = 600;

/**
 * کارت درس: عکس + عنوان زیر عکس.
 * - to  : مسیر درس (لینک واقعی برای سئو)
 * - soon: درس بدون سؤال؛ غیرفعال و با نشان «به‌زودی»
 */
export default function SubjectCard({ subject, to, soon = false }) {
  const [failed, setFailed] = useState(false);

  const content = (
    <>
      <div className="subject-card__media">
        {failed ? (
          // اگر فایل عکس هنوز در media/subject نبود، جای خالی زیبا نشان بده
          <div className="subject-card__fallback" aria-hidden="true">
            <FiImage />
          </div>
        ) : (
          <img
            src={getSubjectImageUrl(subject)}
            alt=""
            width={IMG_WIDTH}
            height={IMG_HEIGHT}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}

        {soon && (
          <span className="subject-card__badge">
            <FiClock aria-hidden="true" />
            به‌زودی
          </span>
        )}
      </div>

      <h2 className="subject-card__title">{subject.title}</h2>
    </>
  );

  if (soon || !to) {
    return (
      <div className="subject-card is-soon" aria-disabled="true">
        {content}
      </div>
    );
  }

  return (
    <Link to={to} className="subject-card">
      {content}
    </Link>
  );
}
