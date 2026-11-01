import { useContext, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiLogIn, FiPlay } from 'react-icons/fi';

import { AuthContext } from '../context/AuthContext';
import { getSubscription } from '../api/examApi';

import '../assets/scss/pages/RealExamList.scss';

/**
 * ابزارهای مشترک صفحه‌های لیست (درس‌ها، فصل‌ها، آزمون‌های هر فصل، آزمون‌های شبیه‌ساز).
 */

// وضعیت ورود و اشتراک کاربر
export function useExamAccess() {
  const { user } = useContext(AuthContext);
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    if (!user) {
      setSubscription(null);
      return;
    }

    getSubscription()
      .then((res) => setSubscription(res.data))
      .catch(console.error);
  }, [user]);

  return { user, hasSubscription: Boolean(subscription?.active) };
}

// دکمه‌ی شروع آزمون با توجه به رایگان بودن / ورود / اشتراک
export function ExamAction({ isFree, isEmpty, onStart, user, hasSubscription }) {
  const navigate = useNavigate();

  if (isEmpty) {
    return (
      <button className="start-btn" disabled>
        به‌زودی
      </button>
    );
  }

  const startButton = (
    <button className="start-btn" onClick={onStart}>
      <FiPlay />
      شروع آزمون
    </button>
  );

  if (user) {
    return hasSubscription || isFree ? (
      startButton
    ) : (
      <button className="start-btn" onClick={() => navigate('/subscription')}>
        🔒 خرید اشتراک
      </button>
    );
  }

  // مهمان: فقط آزمون رایگان بدون ورود باز می‌شود
  return isFree ? (
    startButton
  ) : (
    <button className="start-btn" onClick={() => navigate('/login')}>
      <FiLogIn />
      ورود
    </button>
  );
}

// دکمه‌ی لینک برای رفتن به سطح بعدی (فصل‌ها / آزمون‌ها)
export function OpenLink({ to, children = 'مشاهده' }) {
  return (
    <Link to={to} className="start-btn">
      <FiArrowLeft />
      {children}
    </Link>
  );
}

export function ExamCard({ title, action, info = [] }) {
  return (
    <div className="exam-card">
      <div className="card-top">
        <h3>{title}</h3>

        {action}
      </div>

      <div className="card-info">
        {info.map((item) => (
          <div key={item.key} className="info-item">
            {item.icon}

            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ExamListShell({
  pageTitle,
  description,
  isPublic = false,
  showGuestHint = false,
  loading = false,
  empty = false,
  back = null,
  children,
  footer,
}) {
  const { user } = useContext(AuthContext);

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

        {description && <p className="text-center">{description}</p>}

        {showGuestHint && !user && (
          <strong className="text-center">
            آزمون رایگان بدون ورود قابل اجراست؛ برای بقیه‌ی آزمون‌ها وارد سایت شوید
          </strong>
        )}

        {back && (
          <p className="text-center">
            <Link to={back.to}>{back.text}</Link>
          </p>
        )}
      </div>

      <div className="exam-grid glass-card">
        {!loading && empty && <p className="text-center">هنوز آزمونی در این بخش ثبت نشده است.</p>}

        {children}
      </div>

      {footer}
    </div>
  );
}

export const faNum = (value) => Number(value || 0).toLocaleString('fa-IR');
