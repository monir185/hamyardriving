import { useState } from 'react';
import Swal from 'sweetalert2';

import api from '../api/axios';

import '../assets/scss/pages/SubscriptionPage.scss';

import useAuth from '../hooks/useAuth';
export default function SubscriptionPage() {
  const { user, loading: authLoading } = useAuth();

  const [loading, setLoading] = useState(false);

  // =========================================
  // خرید اشتراک آیین نامه
  // =========================================

  const buySubscription = async () => {
    // بررسی ورود کاربر

    if (!user?.id) {
      Swal.fire({
        icon: 'warning',

        title: 'ابتدا وارد حساب کاربری شوید',

        confirmButtonText: 'باشه',
      });

      return;
    }

    try {
      setLoading(true);

      const res = await api.post('auth/buy-subscription/', {
        user_id: user.id,

        // اشتراک دائمی آیین نامه
        plan_id: 4,
      });

      Swal.fire({
        icon: 'success',

        title: res.data.message || 'اشتراک آیین نامه با موفقیت فعال شد',

        text: 'از این پس به تمام امکانات آیین نامه دسترسی دارید.',

        confirmButtonText: 'باشه',
      });
    } catch (error) {
      Swal.fire({
        icon: 'error',

        title: error?.response?.data?.message || 'خطا در خرید اشتراک',

        confirmButtonText: 'باشه',
      });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return <div>در حال بارگذاری...</div>;
  }

  return (
    <div className="subscription-page">
      {/* =====================================
                Header
            ====================================== */}

      <div className="subscription-header">
        <h1>🚗 اشتراک آیین نامه رانندگی</h1>

        <p>با خرید اشتراک، به تمام امکانات سامانه آیین نامه دسترسی داشته باشید.</p>
      </div>

      {/* =====================================
                Plan
            ====================================== */}

      <div className="plans-container">
        <div className="glassGard driving-plan">
          {/* Badge */}

          <div className="plan-badge">ویژه آیین نامه رانندگی</div>

          {/* Title */}

          <h2>اشتراک دائمی آیین نامه</h2>

          {/* Price */}

          <h3>۱۲۰,۰۰۰ تومان</h3>

          {/* Permanent */}

          <div className="permanent-label">♾️ بدون تاریخ انقضا</div>

          {/* Features */}

          <ul>
            <li>📚 دسترسی به تمام سوالات آیین نامه</li>

            <li>📝 آزمون‌های آموزشی فصل به فصل</li>

            <li>🚦 آزمون شبیه‌ساز آزمون اصلی</li>

            <li>⭐ آزمون سوالات نشان‌شده</li>

            <li>📊 مشاهده نتایج آزمون‌ها</li>

            <li>🔄 امکان مرور و تکرار آزمون‌ها</li>

            <li>♾️ دسترسی دائمی</li>
          </ul>

          {/* Buy Button */}

          <button disabled={loading} onClick={buySubscription}>
            {loading ? 'در حال پردازش...' : 'خرید اشتراک دائمی'}
          </button>
        </div>
      </div>
    </div>
  );
}
