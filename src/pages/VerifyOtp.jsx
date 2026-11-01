import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { verifyOtp } from '../api/authApi';
import back from '../assets/images/back.png';
import logo from '../assets/images/logo.png';
import useNotification from '../hooks/useNotification';
export default function VerifyOtp() {
  const navigate = useNavigate();
  const notification = useNotification();
  const action = localStorage.getItem('otp_action');

  const [code, setCode] = useState('');

  const identifier = localStorage.getItem('identifier');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await verifyOtp({
        identifier,
        code,
        purpose: action === 'reset' ? 'reset' : 'register',
      });

      // این کد در همان درخواست بعدی (ثبت‌نام یا تغییر رمز) دوباره لازم
      // است؛ بک‌اند این کد را فقط همان‌جا واقعاً مصرف می‌کند.
      localStorage.setItem('otp_code', code);

      notification?.success('کد تایید شد');

      if (action === 'reset') {
        navigate('/reset-password');
      } else {
        navigate('/register');
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: error.response?.data?.message || 'کد اشتباه است',
        confirmButtonText: 'باشه',
      });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card glassGard">
        <div className="back-button" onClick={() => navigate(-1)}>
          <img src={back} alt="نمونه سوال" />
        </div>
        <div className="auth-header">
          <img src={logo} alt="همیار درس" className="auth-logo-image" />

          <h5 className="text-end  mt-1 me-1">کد تایید را وارد کنید</h5>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            className="auth-input otp-input"
            value={code}
            maxLength={6}
            onChange={(e) => setCode(e.target.value)}
            placeholder="کد ۶ رقمی"
          />

          <button className="primary-btn" type="submit">
            تایید کد
          </button>
        </form>
      </div>
    </div>
  );
}
