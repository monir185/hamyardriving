import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import '../assets/scss/pages/WalletPage.scss';
import useAuth from '../hooks/useAuth';
import { getWallet, startPayment } from '../api/examApi';

const MIN_AMOUNT = 10000; // باید با PAYMENT_MIN_AMOUNT بک‌اند یکی باشد (تومان)

const formatToman = (value) => Number(value || 0).toLocaleString('fa-IR');

export default function WalletPage() {
  const { loading: authLoading } = useAuth();

  const [amount, setAmount] = useState(100000);
  const [balance, setBalance] = useState(null);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    getWallet()
      .then((res) => setBalance(res.data.balance))
      .catch(() => setBalance(null));
  }, []);

  // مبلغ نهایی در بک‌اند دوباره بررسی می‌شود؛ اینجا فقط تجربه‌ی کاربری است
  const handleCharge = async () => {
    if (!Number.isInteger(amount) || amount < MIN_AMOUNT) {
      Swal.fire({
        icon: 'warning',
        title: 'مبلغ نامعتبر است',
        text: `حداقل مبلغ شارژ ${formatToman(MIN_AMOUNT)} تومان است.`,
        confirmButtonText: 'باشه',
      });
      return;
    }

    try {
      setPaying(true);

      const res = await startPayment(amount);

      // انتقال به صفحه‌ی بانک
      window.location.href = res.data.payment_url;
    } catch (error) {
      setPaying(false);

      Swal.fire({
        icon: 'error',
        title: error?.response?.data?.message || 'خطا در اتصال به درگاه پرداخت',
        confirmButtonText: 'باشه',
      });
    }
  };

  if (authLoading) {
    return <div>در حال بارگذاری...</div>;
  }

  return (
    <div className="wallet-page">
      <div className="wallet-card glass-card">
        <h1>💰 افزایش موجودی کیف پول</h1>

        {balance !== null && <p>موجودی فعلی: {formatToman(balance)} تومان</p>}

        <div className="amount-list">
          {[50000, 100000, 200000, 500000].map((value) => (
            <button key={value} className="primary-btn" onClick={() => setAmount(value)}>
              {formatToman(value / 1000)} هزار تومان
            </button>
          ))}
        </div>

        <input
          type="number"
          step={10000}
          value={amount}
          min={MIN_AMOUNT}
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <button className="secondary-btn" onClick={handleCharge} disabled={paying}>
          {paying ? 'در حال انتقال به درگاه...' : '💳 پرداخت و افزایش موجودی'}
        </button>
      </div>
    </div>
  );
}
