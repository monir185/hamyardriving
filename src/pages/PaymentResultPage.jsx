import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import '../assets/scss/pages/WalletPage.scss';
import { buySubscription, getPayment } from '../api/examApi';

const MESSAGES = {
  success: { icon: '✅', title: 'پرداخت با موفقیت انجام شد' },
  cancelled: { icon: '⚠️', title: 'پرداخت لغو شد' },
  failed: { icon: '❌', title: 'پرداخت ناموفق بود' },
  pending: { icon: '⏳', title: 'پرداخت در حال بررسی است' },
  notfound: { icon: '❌', title: 'تراکنش پیدا نشد' },
};

const PENDING_KEY = 'pendingPurchase';

const formatToman = (value) => Number(value || 0).toLocaleString('fa-IR');

// خرید اشتراکِ در انتظار، فقط اگر مربوط به همین پرداخت باشد
function takePendingPurchase(paymentId) {
  try {
    const raw = localStorage.getItem(PENDING_KEY);
    if (!raw) return null;

    const pending = JSON.parse(raw);

    if (String(pending.paymentId) !== String(paymentId)) return null;

    localStorage.removeItem(PENDING_KEY);

    return pending;
  } catch {
    return null;
  }
}

export default function PaymentResultPage() {
  const [params] = useSearchParams();
  const paymentId = params.get('payment_id');

  const [payment, setPayment] = useState(null);
  const [purchase, setPurchase] = useState(null); // { ok, message }
  const handled = useRef(false);

  // وضعیت واقعی را از سرور می‌خوانیم؛ پارامترهای آدرس فقط نمایشی‌اند
  useEffect(() => {
    if (!paymentId) return;

    getPayment(paymentId)
      .then((res) => setPayment(res.data))
      .catch(() => setPayment(null));
  }, [paymentId]);

  // بعد از پرداخت موفق: اگر از صفحه‌ی اشتراک آمده بود، اشتراک را خودکار بخر
  useEffect(() => {
    if (!payment || handled.current) return;
    if (payment.status === 'pending' || payment.status === 'verifying') return;

    handled.current = true;

    const pending = takePendingPurchase(paymentId);

    if (!pending || payment.status !== 'paid') return;

    buySubscription(pending.planId)
      .then((res) => setPurchase({ ok: true, message: res.data.message }))
      .catch((error) =>
        setPurchase({
          ok: false,
          message: error?.response?.data?.message || 'خرید اشتراک انجام نشد.',
        })
      );
  }, [payment, paymentId]);

  const state = payment
    ? { paid: 'success', canceled: 'cancelled', failed: 'failed' }[payment.status] || 'pending'
    : params.get('status') || 'notfound';

  const { icon, title } = MESSAGES[state] || MESSAGES.notfound;

  return (
    <div className="wallet-page">
      <div className="wallet-card glass-card">
        <h1>
          {icon} {title}
        </h1>

        {payment?.status === 'paid' && (
          <>
            <p>مبلغ: {formatToman(payment.amount)} تومان</p>
            <p>کد پیگیری: {payment.ref_id}</p>
          </>
        )}

        {purchase?.ok && <p>🎉 اشتراک دائمی شما فعال شد و به همه‌ی امکانات دسترسی دارید.</p>}

        {purchase && !purchase.ok && (
          <p>
            {purchase.message} مبلغ پرداختی به کیف پول شما اضافه شده و از صفحه‌ی اشتراک می‌توانید
            دوباره بخرید.
          </p>
        )}

        {state === 'pending' && (
          <p>
            اگر مبلغ از حساب شما کسر شده، تا چند دقیقه‌ی دیگر به کیف پول اضافه می‌شود. در غیر
            این صورت مبلغ توسط بانک برگشت داده می‌شود.
          </p>
        )}

        {purchase?.ok ? (
          <Link className="primary-btn" to="/">
            شروع آزمون‌ها
          </Link>
        ) : (
          <>
            <Link className="secondary-btn" to="/subscription">
              خرید اشتراک
            </Link>
            <Link className="primary-btn" to="/wallet">
              کیف پول
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
