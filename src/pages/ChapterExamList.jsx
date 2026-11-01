import { useContext, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

import { FiClock, FiLogIn, FiPlay } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';

import { getChapters, getSubscription } from '../api/examApi';
import '../assets/scss/pages/RealExamList.scss';

/**
 * لیست فصل‌های یک درس به شکل کارت‌های RealExamList.
 *
 * - subjectSlug : slug درسی که فصل‌هایش نمایش داده می‌شود
 * - variant     : "real" (آزمون واقعی، تایمردار) یا "practice" (آزمون طبقه‌بندی‌شده)
 * - isPublic    : صفحه‌ی عمومی لندینگ (سئو را خود صفحه‌ی والد با <SeoHead> می‌گذارد،
 *                 پس اینجا noindex گذاشته نمی‌شود)
 * - children    : محتوای اضافه زیر لیست (مثلاً متن سئوی intro)
 *
 * فقط آزمون اول هر درس بدون ورود (مهمان) باز می‌شود؛ بک‌اند هم همین را اعمال می‌کند.
 */
export default function ChapterExamList({
  subjectSlug,
  variant,
  pageTitle,
  description,
  isPublic = false,
  children,
}) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [subscription, setSubscription] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  const hasSubscription = Boolean(subscription?.active);
  const isReal = variant === 'real';

  useEffect(() => {
    getChapters(subjectSlug)
      .then((res) => {
        const sorted = [...res.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setChapters(sorted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    if (user) {
      getSubscription()
        .then((res) => setSubscription(res.data))
        .catch(console.error);
    }
  }, [subjectSlug, user]);

  const openChapter = (chapter, index) => {
    if (isReal) {
      // آزمون شماره N = N‌امین فصل درس «آزمون واقعی»
      navigate(`/real-exam/${index + 1}`);
    } else {
      navigate(`/exam/${chapter.id}`);
    }
  };

  const startButton = (chapter, index) => (
    <button className="start-btn" onClick={() => openChapter(chapter, index)}>
      <FiPlay />
      شروع آزمون
    </button>
  );

  const renderAction = (chapter, index, isFree, isEmpty) => {
    if (isEmpty) {
      return (
        <button className="start-btn" disabled>
          به‌زودی
        </button>
      );
    }

    // وارد شده: رایگان یا دارای اشتراک → شروع، وگرنه خرید اشتراک
    if (user) {
      return hasSubscription || isFree ? (
        startButton(chapter, index)
      ) : (
        <button className="start-btn" onClick={() => navigate('/subscription')}>
          🔒 خرید اشتراک
        </button>
      );
    }

    // مهمان: فقط آزمون اول بدون ورود باز می‌شود
    return isFree ? (
      startButton(chapter, index)
    ) : (
      <button className="start-btn" onClick={() => navigate('/login')}>
        <FiLogIn />
        ورود
      </button>
    );
  };

  return (
    <div className="exam-list-page">
      {!isPublic && (
        <Helmet>
          <title>{pageTitle} | همیار رانندگی</title>
          <meta name="robots" content="noindex,nofollow" />
        </Helmet>
      )}

      <div className="glass-header-card">
        <h1 className="text-center">{pageTitle}</h1>

        <p className="text-center">{description}</p>

        {!user && (
          <strong className="text-center">
            آزمون اول بدون ورود قابل اجراست؛ برای بقیه‌ی آزمون‌ها وارد سایت شوید
          </strong>
        )}
      </div>

      <div className="exam-grid glass-card">
        {!loading && chapters.length === 0 && (
          <p className="text-center">هنوز آزمونی در این بخش ثبت نشده است.</p>
        )}

        {chapters.map((chapter, index) => {
          const isFree = index === 0;
          const count = chapter.question_count ?? 0;
          const isEmpty = count === 0;

          return (
            <div key={chapter.id} className="exam-card">
              <div className="card-top">
                <h3>{chapter.title}</h3>

                {renderAction(chapter, index, isFree, isEmpty)}
              </div>

              <div className="card-info">
                {isReal && (
                  <div className="info-item">
                    <FiClock />

                    <span>۲۰ دقیقه</span>
                  </div>
                )}

                <div className="info-item">
                  <span>{count.toLocaleString('fa-IR')} سوال</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {children}
    </div>
  );
}
