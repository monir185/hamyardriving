import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { hasAccount } from '../utils/authFlow';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);

  const location = useLocation();

  if (loading) {
    return <div>در حال بررسی حساب کاربری...</div>;
  }

  if (!user) {
    // کاربر ثبت‌نام‌کرده (مثلاً نشست منقضی شده): به ورود برود و بعد از ورود به همین صفحه برگردد
    if (hasAccount()) {
      return (
        <Navigate
          to="/login"
          replace
          state={{ from: `${location.pathname}${location.search}` }}
        />
      );
    }

    // بازدیدکننده‌ی تازه (و بعد از خروج عمدی): لندینگ
    return <Navigate to="/" replace />;
  }

  return children;
}
