import { useEffect, useState } from 'react';
import { FiPlay } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

import { getBookmarkChapters } from '../api/examApi';
import Loading from '../components/common/Loading';
import { CLASSIFIED_PATH } from '../config/examSubjects';
import { GRADE_SLUG } from '../config/site';

import '../assets/scss/pages/RealExamList.scss';

/**
 * آزمون از سوال‌های نشان‌شده (بوکمارک):
 * مباحث همه‌ی درس‌های پایه‌ی آیین نامه با تعداد سوال نشان‌شده‌ی هر مبحث نمایش داده می‌شود.
 * کاربر یک فصل یا «همه مباحث» را انتخاب می‌کند.
 */
export default function BookmarkExam() {
  const navigate = useNavigate();

  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  // شناسه‌ی آزمون واقعی قبلی پاک می‌شود
  useEffect(() => {
    localStorage.setItem('RealExamId', '');
  }, []);

  useEffect(() => {
    let cancelled = false;

    getBookmarkChapters(GRADE_SLUG)
      .then((res) => {
        if (!cancelled) setChapters(res.data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const retry = () => {
    setLoading(true);
    setFailed(false);
    setReloadKey((value) => value + 1);
  };

  const total = chapters.reduce((sum, item) => sum + item.bookmark_count, 0);

  // chapter: شناسه‌ی فصل یا "all"
  const startExam = (chapter) => navigate('/bookmark-game', { state: { chapter } });

  if (loading) {
    return <Loading fullScreen text="در حال دریافت مباحث..." />;
  }

  const renderCard = (key, title, count, chapter) => (
    <div key={key} className="exam-card">
      <div className="card-top">
        <h3>{title}</h3>

        {count > 0 ? (
          <button className="start-btn" onClick={() => startExam(chapter)}>
            <FiPlay />
            شروع آزمون
          </button>
        ) : (
          <button className="start-btn" disabled>
            سوالی نشان نشده
          </button>
        )}
      </div>

      <div className="card-info">
        <div className="info-item">
          <span>{count.toLocaleString('fa-IR')} سوال نشان‌شده</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="exam-list-page">
      <div className="glass-header-card">
        <h1 className="text-center">⭐ آزمون از سوالات نشان‌شده</h1>

        <p className="text-center">
          مبحث مورد نظر را انتخاب کنید تا از سوال‌هایی که در آن مبحث نشان کرده‌اید آزمون بدهید.
              </p>
      </div>

      <div className="exam-grid glass-card">
        {failed && (
          <div className="text-center">
            <p>دریافت اطلاعات انجام نشد.</p>

            <button type="button" className="start-btn" onClick={retry}>
              تلاش دوباره
            </button>
          </div>
        )}

        {!failed && total === 0 && (
          <div className="text-center">
            <p>هنوز سوالی را نشان نکرده‌اید. در آزمون تمرینی با دکمه‌ی ⭐ سوال‌ها را نشان‌دار کنید.</p>

            <Link to={CLASSIFIED_PATH} className="start-btn">
              رفتن به آزمون‌های تمرینی
            </Link>
          </div>
        )}

        {!failed && total > 0 && (
          <>
            {renderCard('all', 'همه مباحث', total, 'all')}

            {chapters.map((item) => renderCard(item.id, item.title, item.bookmark_count, item.id))}
          </>
        )}
      </div>
    </div>
  );
}
