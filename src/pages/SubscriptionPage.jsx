import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

import '../assets/scss/pages/SubscriptionPage.scss';

import useAuth from '../hooks/useAuth';
import { buySubscription, getPlans, getWallet, startPayment } from '../api/examApi';

// باید با PAYMENT_MIN_AMOUNT بک‌اند یکی باشد (تومان)
const MIN_PAYMENT = 10000;

const PENDING_KEY = 'pendingPurchase';

const formatToman = (value) => Number(value || 0).toLocaleString('fa-IR');

export default function SubscriptionPage() {
  const { user, loading: authLoading } = useAuth();

  const [plan, setPlan] = useState(null);
  const [plansLoaded, setPlansLoaded] = useState(false);
  const [loading, setLoading] = useState(false);

  // پلن دائمی از سرور خوانده می‌شود (نه id و قیمت ثابت در کد)
  useEffect(() => {
    getPlans()
      .then((res) => setPlan(res.data.find((item) => item.duration_days === null) || null))
      .catch(() => setPlan(null))
      .finally(() => setPlansLoaded(true));
  }, []);

  const handleBuy = async () => {
    if (!user?.id) {
      Swal.fire({
        icon: 'warning',
        title: 'ابتدا وارد حساب کاربری شوید',
        confirmButtonText: 'باشه',
      });
      return;
    }

    if (!plan) return;

    try {
      setLoading(true);

      const { data: wallet } = await getWallet();

      // موجودی کافی است: مستقیم با کیف پول بخر
      if (wallet.balance >= plan.price) {
        const res = await buySubscription(plan.id);

        await Swal.fire({
          icon: 'success',
          title: res.data.message || 'اشتراک با موفقیت فعال شد',
          text: 'از این پس به تمام امکانات آیین نامه دسترسی دارید.',
          confirmButtonText: 'باشه',
        });

        setLoading(false);
        return;
      }

      // موجودی کم است: فقط مابه‌التفاوت را (حداقل مبلغ درگاه) پرداخت کن
      const amount = Math.max(plan.price - wallet.balance, MIN_PAYMENT);

      const res = await startPayment(amount);

      // بعد از پرداخت موفق، صفحه‌ی نتیجه همین پلن را خودکار می‌خرد.
      // paymentId تضمین می‌کند فقط برای همین پرداخت اجرا شود.
      try {
        localStorage.setItem(
          PENDING_KEY,
          JSON.stringify({ planId: plan.id, paymentId: res.data.payment_id })
        );
      } catch {
        // اگر ذخیره نشد، کاربر بعد از پرداخت از همین صفحه دوباره «خرید» را می‌زند
      }

      window.location.href = res.data.payment_url;
    } catch (error) {
      setLoading(false);

      Swal.fire({
        icon: 'error',
        title: error?.response?.data?.message || 'خطا در خرید اشتراک',
        confirmButtonText: 'باشه',
      });
    }
  };

  if (authLoading) {
    return <div>در حال بارگذاری...</div>;
  }

  return (
    <div className="subscription-page">
      <div className="subscription-header">
        <h1>🚗 اشتراک آیین نامه رانندگی</h1>

        <p>با خرید اشتراک، به تمام امکانات سامانه آیین نامه دسترسی داشته باشید.</p>
      </div>

      <div className="plans-container">
        <div className="glassGard driving-plan">
          <h2>اشتراک دائمی آیین نامه</h2>

          <h3>{plan ? `${formatToman(plan.price)} تومان` : '...'}</h3>

          <ul>
            <li>📚 دسترسی به تمام سوالات آیین نامه</li>
            <li>📝 آزمون‌های آموزشی فصل به فصل</li>
            <li>🚦 آزمون شبیه‌ساز آزمون اصلی</li>
            <li>⭐ آزمون سوالات نشان‌شده</li>
            <li>📊 مشاهده نتایج آزمون‌ها</li>
            <li>🔄 امکان مرور و تکرار آزمون‌ها</li>
            <li>♾️ دسترسی دائمی</li>
          </ul>

          <button disabled={loading || !plan} onClick={handleBuy}>
            {loading
              ? 'در حال انتقال به درگاه پرداخت...'
              : plansLoaded && !plan
                ? 'پلن در دسترس نیست'
                : 'پرداخت و خرید اشتراک دائمی'}
          </button>
        </div>
      </div>
    </div>
  );
}
