import { useState } from 'react';
import Swal from 'sweetalert2';
import '../assets/scss/pages/WalletPage.scss';
import useAuth from '../hooks/useAuth';
export default function WalletPage() {
  const { loading: authLoading } = useAuth();

  const [amount, setAmount] = useState(100000);

  // شارژ مستقیم از سمت کلاینت حذف شده است (به دلایل امنیتی).
  // تا زمان اتصال درگاه پرداخت، فقط پیام اطلاع‌رسانی نمایش داده می‌شود.
  const handleCharge = () => {
    Swal.fire({
      icon: 'info',
      title: 'پرداخت آنلاین هنوز فعال نشده است',
      text: 'برای افزایش موجودی با پشتیبانی تماس بگیرید.',
      confirmButtonText: 'باشه',
    });
  };

  if (authLoading) {
    return <div>در حال بارگذاری...</div>;
  }

  return (
    <div className="wallet-page">
      <div className="wallet-card glass-card">
        <h1>💰 افزایش موجودی کیف پول</h1>

        <div className="amount-list">
          <button className="primary-btn" onClick={() => setAmount(50000)}>
            50 هزار تومان
          </button>

          <button className="primary-btn" onClick={() => setAmount(100000)}>
            100 هزار تومان
          </button>

          <button className="primary-btn" onClick={() => setAmount(200000)}>
            200 هزار تومان
          </button>

          <button className="primary-btn" onClick={() => setAmount(500000)}>
            500 هزار تومان
          </button>
        </div>

        <input
          type="number"
          step={10000}
          value={amount}
          min={10000}
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <button className="secondary-btn" onClick={handleCharge}>
          💳 افزایش موجودی
        </button>
      </div>
    </div>
  );
}
