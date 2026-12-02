import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { FiArrowLeft } from 'react-icons/fi';
import Swal from 'sweetalert2';

import { AuthContext } from '../../context/AuthContext';

import '../../assets/scss/components/exam/ExamBackButton.scss';

/**
 * دکمه‌ی برگشت صفحه‌ی آزمون (گوشه‌ی بالا-چپ، مثل صفحه‌ی ثبت‌نام).
 *
 * - confirmLeave : وسط آزمون true است؛ قبل از خروج پیام تأیید نشان داده می‌شود
 * - examType     : برای آزمون شبیه‌ساز ("real") متن تأیید جدی‌تر است
 */
export default function ExamBackButton({
  confirmLeave = false,
  examType,
  to,
  inline = false,
  label = 'بازگشت',
}) {
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const leave = () => {
    // مقصد مشخص (مثلاً فهرست درس‌ها) ← مستقیم همان‌جا برو
    if (to) {
      navigate(to);

      return;
    }

    // اگر تاریخچه‌ای هست برگرد؛ وگرنه (ورود مستقیم با لینک) به صفحه‌ی اصلی برو
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate(user ? '/home' : '/');
    }
  };

  const handleClick = async () => {
    if (!confirmLeave) {
      leave();

      return;
    }

    const result = await Swal.fire({
      icon: 'warning',
      title: 'خروج از آزمون؟',
      text:
        examType === 'real'
          ? 'آزمون شبیه‌ساز لغو می‌شود و نتیجه‌ای ذخیره نخواهد شد.'
          : 'آزمون ناتمام می‌ماند و نتیجه‌ای ذخیره نخواهد شد.',
      showCancelButton: true,
      confirmButtonText: 'خروج',
      cancelButtonText: 'ادامه‌ی آزمون',
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      leave();
    }
  };

  if (inline) {
    // مقصد مشخص و بدون تأیید خروج: لینک واقعی (برای گوگل و کلیک‌راست/تب جدید)
    if (to && !confirmLeave) {
      return (
        <Link to={to} className="exam-back-inline" aria-label={label} title={label}>
          <FiArrowLeft aria-hidden="true" />
        </Link>
      );
    }

    return (
      <button
        type="button"
        className="exam-back-inline"
        aria-label={label}
        title={label}
        onClick={handleClick}
      >
        <FiArrowLeft aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      className="exam-back-button"
      aria-label="بازگشت"
      title="بازگشت"
      onClick={handleClick}
    >
      <FiArrowLeft />
    </button>
  );
}
