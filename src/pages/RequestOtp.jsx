import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { forgotPassword, requestOtp } from '../api/authApi';
import useNotification from '../hooks/useNotification';
import back from '../assets/images/back.png';
import logo from '../assets/images/logo.png';
import '../assets/scss/pages/login.scss';
export default function RequestOtp() {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const notification = useNotification();
  const action = localStorage.getItem('otp_action');
  const sendCode = async () => {
    if (!value.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'ایمیل یا شماره موبایل را وارد کنید',
      });
      return;
    }

    const isPhone = /^09\d{9}$/.test(value);

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!isPhone && !isEmail) {
      Swal.fire({
        icon: 'warning',
        title: 'ایمیل یا شماره موبایل معتبر نیست',
      });
      return;
    }

    try {
      setLoading(true);

      if (action === 'reset') {
        await forgotPassword({
          identifier: value,
        });
      } else {
        await requestOtp({
          identifier: value,
        });
      }

      localStorage.setItem('identifier', value);

      notification?.success('کد تایید ارسال شد');

      navigate('/verify');
    } catch (e) {
      Swal.fire({
        icon: 'error',
        title: e.response?.data?.message || 'خطا در ارسال کد تایید',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card glassGard">
        <div className="back-button" onClick={() => navigate(-1)}>
          <img src={back} alt="نمونه سوال" />
        </div>

        <div className="auth-header">
          <img src={logo} alt="همیار درس" className="auth-logo-image mx-auto" />
          {action === 'reset' ? (
            <h5 className="mt-2 text-end">تغییر رمز عبور</h5>
          ) : (
            <h5 className="mt-2 text-end">دریافت کد تایید</h5>
          )}

          <p className="text-end">برای ادامه ایمیل یا شماره موبایل خود را وارد کنید</p>
        </div>

        <input
          className="auth-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="ایمیل یا موبایل"
        />

        <button className="primary-btn mt-3" onClick={sendCode} disabled={loading}>
          {loading ? 'در حال ارسال...' : 'تایید'}
        </button>
      </div>
    </div>
  );
}
