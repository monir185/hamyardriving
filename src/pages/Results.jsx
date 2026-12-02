import { useEffect, useMemo, useState } from 'react';
import { FiBarChart2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

import Swal from 'sweetalert2';

import { deleteExamResult, getUserResults } from '../api/examApi';
import '../assets/scss/pages/Results.scss';

import JalaliDateRangePicker from '../components/JalaliRangePicker';
import PageHero from '../components/PageHero';
import { POINTS_PER_QUESTION } from '../config/exam';
import useAuth from '../hooks/useAuth';

// باید با RESULTS_PAGE_SIZE در بک‌اند یکی باشد (برای شماره‌ی ردیف)
const PAGE_SIZE = 10;

// تاریخ محلی به شکل YYYY-MM-DD برای فیلتر سمت سرور
const toIsoDate = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;

const formatDate = (date) =>
  new Date(date).toLocaleDateString('fa-IR', { timeZone: 'Asia/Tehran' });

const formatTime = (date) =>
  new Date(date).toLocaleTimeString('fa-IR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Tehran',
  });

// عنوان نوع آزمون
const getExamTypeTitle = (item) => {
  if (item.exam_type_display) return item.exam_type_display;

  switch (item.exam_type) {
    case 'learning':
      return 'آزمون آموزشی';
    case 'bookmark':
      return 'آزمون نشان شده ها';
    case 'retry':
      return 'آزمون از پاسخهای اشتباه';
    case 'real':
      return 'آزمون شبیه ساز';
    default:
      return 'آزمون';
  }
};

// ستون «فصل»
const getSubTitle = (item) => {
  if (item.is_real_exam) return `آزمون شماره ${item.exam_id}`;

  if (item.exam_type === 'bookmark') return 'سوال‌های نشان‌شده';
  if (item.exam_type === 'retry') return 'سوال‌های غلط';

  // نتیجه‌ی آزمون چندفصلی فصل مشخصی ندارد
  return item.chapter_title || 'ترکیبی از چند فصل';
};

// مقصد «آزمون مجدد»؛ null یعنی برای این نتیجه قابل بازسازی نیست
const getRetryTarget = (item) => {
  // آزمون شبیه‌ساز: همان شماره‌ی آزمون (با تایمر)
  if (item.is_real_exam || item.exam_type === 'real') {
    return item.exam_id ? `/real-exam/${item.exam_id}` : null;
  }

  // بقیه: دقیقاً همان سوال‌های ذخیره‌شده‌ی نتیجه (نتیجه‌های خیلی قدیمی سوال ذخیره‌شده ندارند)
  if (item.answer_count === 0) return null;

  return `/retake/${item.id}`;
};

export default function Results() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAuth();

  const [page, setPage] = useState(1);
  const [range, setRange] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // نتیجه‌ی آخرین درخواست؛ key مشخص می‌کند برای کدام فیلتر/صفحه بوده است
  const [data, setData] = useState({ key: null, results: [], totalPages: 1, error: false });

  const from = range?.from ? toIsoDate(range.from.toDate()) : '';
  const to = range?.to ? toIsoDate(range.to.toDate()) : '';

  const userId = user?.id;

  const requestKey = `${userId}|${page}|${from}|${to}|${reloadKey}`;

  const loading = data.key !== requestKey;

  // ==================================================
  // دریافت نتایج (فقط وقتی کاربر، صفحه یا فیلتر عوض شد)
  // ==================================================

  useEffect(() => {
    if (!userId) return undefined;

    let cancelled = false;

    getUserResults(userId, page, from, to)
      .then((res) => {
        if (cancelled) return;

        // صفحه‌ی درخواستی دیگر وجود ندارد (مثلاً بعد از حذف آخرین مورد) → به آخرین صفحه برگرد
        if (res.data.current_page && res.data.current_page !== page) {
          setPage(res.data.current_page);

          return;
        }

        setData({
          key: requestKey,
          results: res.data.results || [],
          totalPages: res.data.total_pages || 1,
          error: false,
        });
      })
      .catch((error) => {
        console.error('خطا در دریافت نتایج:', error);

        if (!cancelled) setData((prev) => ({ ...prev, key: requestKey, error: true }));
      });

    return () => {
      cancelled = true;
    };
  }, [userId, page, from, to, reloadKey, requestKey]);

  const { results, totalPages, error } = data;

  // ==================================================
  // فیلتر تاریخ (صفحه‌ی اول را نشان بده)
  // ==================================================

  const handleRangeChange = (value) => {
    setRange(value);
    setPage(1);
  };

  // ==================================================
  // حذف نتیجه
  // ==================================================

  const handleDeleteResult = async (resultId) => {
    const confirm = await Swal.fire({
      icon: 'warning',
      title: 'حذف نتیجه آزمون',
      text: 'آیا از حذف این نتیجه مطمئن هستید؟',
      showCancelButton: true,
      confirmButtonText: 'بله، حذف شود',
      cancelButtonText: 'انصراف',
      reverseButtons: true,
    });

    if (!confirm.isConfirmed) return;

    try {
      await deleteExamResult(resultId);

      Swal.fire({
        toast: true,
        position: 'top',
        icon: 'success',
        title: 'نتیجه حذف شد',
        showConfirmButton: false,
        timer: 1800,
      });

      // لیست از سرور دوباره گرفته می‌شود (شماره صفحه‌ها بعد از حذف عوض می‌شود)
      setReloadKey((value) => value + 1);
    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: 'error',
        title: 'خطا در حذف نتیجه',
        text: 'حذف نتیجه آزمون انجام نشد.',
        confirmButtonText: 'باشه',
      });
    }
  };

  // ==================================================
  // Pagination
  // ==================================================

  const visiblePages = useMemo(() => {
    const pages = [];

    for (let i = Math.max(1, page - 2); i <= Math.min(totalPages, page + 2); i++) {
      pages.push(i);
    }

    return pages;
  }, [page, totalPages]);

  // ==================================================
  // دکمه‌های عملیات (مشترک جدول و کارت موبایل)
  // ==================================================

  const renderActions = (item) => {
    const retryTarget = getRetryTarget(item);

    // wrong_count تعداد پاسخ‌های غلط است؛ اگر بک‌اند هنوز نفرستاد، دکمه فعال می‌ماند
    const noWrong = item.wrong_count === 0;

    return (
      <div className="action-buttons">
        <button
          type="button"
          className="retry-btn"
          disabled={!retryTarget}
          title={retryTarget ? undefined : 'برای این نتیجه امکان آزمون مجدد وجود ندارد'}
          onClick={() => navigate(retryTarget, { state: { examType: item.exam_type } })}
        >
          آزمون مجدد
        </button>

        <button
          type="button"
          className="retry-false-btn"
          disabled={noWrong}
          title={noWrong ? 'پاسخ غلطی در این آزمون ثبت نشده است' : undefined}
          onClick={() => navigate(`/retry-wrong/${item.id}`)}
        >
          پاسخ‌های غلط
          {item.wrong_count > 0 ? ` (${item.wrong_count.toLocaleString('fa-IR')})` : ''}
        </button>
      </div>
    );
  };

  const renderScore = (item) => (
    <>
      <strong className="score">{item.score}</strong>
      {' از '}
      {item.total_questions * POINTS_PER_QUESTION}
    </>
  );

  const renderStatus = (item) => (
    <span className={`result-status ${item.passed ? 'is-pass' : 'is-fail'}`}>
      {item.passed ? 'قبول' : 'مردود'} ({Number(item.percent).toLocaleString('fa-IR')}٪)
    </span>
  );

  // ==================================================
  // Render
  // ==================================================

  if (authLoading) {
    return <div>در حال بارگذاری...</div>;
  }

  const emptyText = loading ? 'در حال دریافت نتایج...' : 'نتیجه‌ای یافت نشد';

  return (
    <div className="results-page">
    

      <div className="results-wrapper">
        {/* انتخاب بازه‌ی زمانی داخل کادر بالای صفحه */}
        <PageHero icon={FiBarChart2} title="نتایج آزمون‌ها">
          <JalaliDateRangePicker onChange={handleRangeChange} />
        </PageHero>

        {error && (
          <div className="results-state">
            <p>دریافت نتایج انجام نشد.</p>

            <button
              type="button"
              className="retry-btn"
              onClick={() => setReloadKey((value) => value + 1)}
            >
              تلاش دوباره
            </button>
          </div>
        )}

        {/* ================= DESKTOP TABLE ================= */}

        <div className="results-table-container">
          <table className="results-table">
            <thead>
              <tr>
                <th>ردیف</th>
                <th>نوع آزمون</th>
                <th>فصل</th>
                <th>نمره</th>
                <th>وضعیت</th>
                <th>تاریخ</th>
                <th>ساعت</th>
                <th>عملیات</th>
                <th>حذف نتیجه</th>
              </tr>
            </thead>

            <tbody>
              {results.length > 0 ? (
                results.map((item, index) => (
                  <tr key={item.id}>
                    <td>{(page - 1) * PAGE_SIZE + index + 1}</td>
                    <td>{getExamTypeTitle(item)}</td>
                    <td>{getSubTitle(item)}</td>
                    <td>{renderScore(item)}</td>
                    <td>{renderStatus(item)}</td>
                    <td>{formatDate(item.created_at)}</td>
                    <td>{formatTime(item.created_at)}</td>
                    <td>{renderActions(item)}</td>
                    <td>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDeleteResult(item.id)}
                        title="حذف نتیجه"
                      >
                        −
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="empty-row">
                    {emptyText}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ================= MOBILE CARDS ================= */}

        <div className="results-mobile">
          {results.length > 0 ? (
            results.map((item, index) => (
              <article className="glass-card result-card" key={item.id}>
                <div className="result-card-header">
                  <span className="result-number">#{(page - 1) * PAGE_SIZE + index + 1}</span>

                  <span className="result-type">{getExamTypeTitle(item)}</span>
                </div>

                <div className="result-card-body">
                  <div className="result-info">
                    <span>فصل</span>
                    <strong>{getSubTitle(item)}</strong>
                  </div>

                  <div className="result-info">
                    <span>نمره</span>
                    <strong className="score">{renderScore(item)}</strong>
                  </div>

                  <div className="result-info">
                    <span>وضعیت</span>
                    <strong>{renderStatus(item)}</strong>
                  </div>

                  <div className="result-info">
                    <span>تاریخ</span>
                    <strong>{formatDate(item.created_at)}</strong>
                  </div>

                  <div className="result-info">
                    <span>ساعت</span>
                    <strong>{formatTime(item.created_at)}</strong>
                  </div>
                </div>

                <div className="result-card-actions">
                  {renderActions(item)}

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDeleteResult(item.id)}
                    title="حذف نتیجه"
                  >
                    −
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="mobile-empty">{emptyText}</div>
          )}
        </div>

        {/* ================= PAGINATION ================= */}

        {totalPages > 1 && (
          <div className="pagination">
            <button
              type="button"
              className="page-btn arrow"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>

            {page > 3 && (
              <>
                <button type="button" className="page-btn" onClick={() => setPage(1)}>
                  1
                </button>

                <span className="dots">...</span>
              </>
            )}

            {visiblePages.map((p) => (
              <button
                type="button"
                key={p}
                className={`page-btn ${page === p ? 'active' : ''}`}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}

            {page < totalPages - 2 && (
              <>
                <span className="dots">...</span>

                <button type="button" className="page-btn" onClick={() => setPage(totalPages)}>
                  {totalPages}
                </button>
              </>
            )}

            <button
              type="button"
              className="page-btn arrow"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
