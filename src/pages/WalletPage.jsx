import { useState } from 'react';
import Swal from 'sweetalert2';
import { chargeWallet } from '../api/examApi';
import '../assets/scss/WalletPage.scss';
export default function WalletPage() {
  const user = JSON.parse(localStorage.getItem('user'));

  const [amount, setAmount] = useState(100000);

  const [loading, setLoading] = useState(false);

  const handleCharge = async () => {
    try {
      setLoading(true);

      const res = await chargeWallet({
        user_id: user.id,
        amount: amount,
      });

      Swal.fire({
        icon: 'success',
        title: res.data.message,
        confirmButtonText: 'باشه',
      });
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: error?.response?.data?.message || 'خطا در افزایش موجودی',
        confirmButtonText: 'باشه',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wallet-page">
      <div className="wallet-card glass-card">
        <h1>💰 افزایش موجودی کیف پول</h1>

        <div className="amount-list">
          <button className="primary-btn" onClick={() => setAmount(50000)}>50 هزار تومان</button>

          <button className="primary-btn" onClick={() => setAmount(100000)}>100 هزار تومان</button>

          <button className="primary-btn" onClick={() => setAmount(200000)}>200 هزار تومان</button>

          <button className="primary-btn" onClick={() => setAmount(500000)}>500 هزار تومان</button>
        </div>

        <input type="number" step={10000}value={amount} min={10000} onChange={(e) => setAmount(Number(e.target.value))} />

        <button className="secondary-btn" disabled={loading} onClick={handleCharge}>
          💳 افزایش موجودی
        </button>
      </div>
    </div>
  );
}
