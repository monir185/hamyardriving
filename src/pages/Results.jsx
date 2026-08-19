import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { deleteExamResult, getUserResults } from '../api/examApi';

import Swal from 'sweetalert2';
import '../assets/scss/Results.scss';
import JalaliDateRangePicker from '../components/JalaliRangePicker';

export default function Results() {
  const navigate = useNavigate();

  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [range, setRange] = useState(null);

  const user = JSON.parse(localStorage.getItem('user'));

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

    if (!confirm.isConfirmed) {
      return;
    }

    try {
      await deleteExamResult(resultId);

      Swal.fire({
        icon: 'success',
        title: 'نتیجه حذف شد',
        confirmButtonText: 'باشه',
      });

      // حذف فوری از لیست فعلی
      setResults((prev) => prev.filter((item) => item.id !== resultId));
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: 'error',
        title: 'خطا در حذف نتیجه',
        text: 'حذف نتیجه آزمون انجام نشد.',
        confirmButtonText: 'باشه',
      });
    }
  };
  // ==================================================
  // عنوان نوع آزمون
  // ==================================================

  const getExamTypeTitle = (item) => {
    if (item.exam_type_display) {
      return item.exam_type_display;
    }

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

  // ==================================================
  // دریافت نتایج
  // ==================================================

const loadResults = () => {

    if (!user) {

        Swal.fire({
            icon: "warning",
            title: "ورود به حساب کاربری",
            text:
                "برای شروع آزمون باید ابتدا وارد حساب کاربری خود شوید.",
            confirmButtonText: "ورود به حساب",
            cancelButtonText: "انصراف",
            showCancelButton: true,
        }).then((result) => {

            if (result.isConfirmed) {
                navigate("/login");
            }

        });

        return;
    }

    getUserResults(user.id, page)

        .then((res) => {

            setResults(
                res.data.results || []
            );

            setTotalPages(
                res.data.total_pages || 1
            );

        })

        .catch((error) => {

            console.error(
                "خطا در دریافت نتایج:",
                error
            );

        });

};
useEffect(() => {

    if (!user) return;

    loadResults();

}, [page, user]);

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
  // فیلتر تاریخ
  // ==================================================

  const filteredResults = results.filter((item) => {
    if (!range?.from && !range?.to) {
      return true;
    }

    const itemDate = new Date(item.created_at);

    if (range?.from) {
      const from = range.from.toDate();

      if (itemDate < from) {
        return false;
      }
    }

    if (range?.to) {
      const to = range.to.toDate();

      to.setHours(23, 59, 59, 999);

      if (itemDate > to) {
        return false;
      }
    }

    return true;
  });

  // ==================================================
  // عملیات
  // ==================================================

  const retryExam = (item) => {
    if (item.is_real_exam) {
      navigate(`/real-exam/${item.exam_id}`);
    } else {
      navigate(`/exam/${item.chapter}`);
    }
  };

  const retryWrong = (item) => {
    navigate(`/retry-wrong/${item.id}`);
  };

  // ==================================================
  // تاریخ
  // ==================================================

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fa-IR', {
      timeZone: 'Asia/Baku',
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Baku',
    });
  };

  // ==================================================
  // Render
  // ==================================================

  return (
    <div className="results-page">
      <div className="results-wrapper">
        <h3 className="results-title">📊 نتایج آزمون‌ها</h3>

        {/* ==================================================
                    فیلتر
                ================================================== */}

        <div className="filter-box mb-2">
          <p className='mt-2'>انتخاب بازه زمانی:</p>

          <JalaliDateRangePicker onChange={setRange} />
        </div>

        {/* ==================================================
                    DESKTOP TABLE
                ================================================== */}

        <div className="results-table-container">
          <table className="results-table">
            <thead>
              <tr>
                <th>ردیف</th>

                <th>نوع آزمون</th>

                <th>فصل</th>

                <th>نمره</th>

                <th>تاریخ</th>

                <th>ساعت</th>

                <th>عملیات</th>
                <th>حذف نتیجه</th>
              </tr>
            </thead>

            <tbody>
              {filteredResults.length > 0 ? (
                filteredResults.map((item, index) => (
                  <tr key={item.id}>
                    <td>{(page - 1) * 12 + index + 1}</td>

                    <td>{getExamTypeTitle(item)}</td>

                    <td>
                      {item.is_real_exam ? `آزمون شماره ${item.exam_id}` : item.chapter_title}
                    </td>

                    <td>
                      <strong className="score">{item.score}</strong>

                      {' از '}

                      {item.total_questions * 10}
                    </td>

                    <td>{formatDate(item.created_at)}</td>

                    <td>{formatTime(item.created_at)}</td>

                    <td>
                      <div className="action-buttons">
                        <button className="retry-btn" onClick={() => retryExam(item)}>
                          آزمون مجدد
                        </button>

                        <button className="retry-false-btn" onClick={() => retryWrong(item)}>
                          پاسخ‌های غلط
                        </button>
                         </div>
                        </td>
                        <td>
<button
    className="delete-btn"
    onClick={() =>
        handleDeleteResult(item.id)
    }
    title="حذف نتیجه"
>
    −
</button>                     
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-row">
                    نتیجه‌ای یافت نشد
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ==================================================
                    MOBILE CARDS
                ================================================== */}

        <div className="results-mobile">
          {filteredResults.length > 0 ? (
            filteredResults.map((item, index) => (
              <article className="glass-card result-card" key={item.id}>
                <div className="result-card-header">
                  <span className="result-number">#{(page - 1) * 12 + index + 1}</span>

                  <span className="result-type">{getExamTypeTitle(item)}</span>
                </div>

                <div className="result-card-body">
                  <div className="result-info">
                    <span>فصل</span>

                    <strong>
                      {item.is_real_exam ? `آزمون شماره ${item.exam_id}` : item.chapter_title}
                    </strong>
                  </div>

                  <div className="result-info">
                    <span>نمره</span>

                    <strong className="score">
                      {item.score}

                      {' از '}

                      {item.total_questions * 10}
                    </strong>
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
                  <button className="retry-btn" onClick={() => retryExam(item)}>
                    آزمون مجدد
                  </button>

                  <button className="retry-false-btn" onClick={() => retryWrong(item)}>
                    پاسخ‌های غلط
                  </button>
                  <button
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
            <div className="mobile-empty">نتیجه‌ای یافت نشد</div>
          )}
        </div>

        {/* ==================================================
                    PAGINATION
                ================================================== */}

        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="page-btn arrow"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              <i className="bi bi-chevron-right"></i>
            </button>

            {page > 3 && (
              <>
                <button className="page-btn" onClick={() => setPage(1)}>
                  1
                </button>

                <span className="dots">...</span>
              </>
            )}

            {visiblePages.map((p) => (
              <button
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

                <button className="page-btn" onClick={() => setPage(totalPages)}>
                  {totalPages}
                </button>
              </>
            )}

            <button
              className="page-btn arrow"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
