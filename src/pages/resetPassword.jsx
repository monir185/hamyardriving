import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useNotification from '../hooks/useNotification';
import { getPasswordWarning } from '../utils/passwordStrength';
import { resetPassword } from '../api/authApi';
import back from '../assets/images/back.png';
import logo from '../assets/images/logo.png';
import '../assets/scss/pages/login.scss';
export default function ResetPassword() {
  const navigate = useNavigate();
  const notification = useNotification();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // کلید درست همان "identifier" است که در RequestOtp ذخیره شده؛
  // قبلاً اینجا "otp_phone" خوانده می‌شد که هیچ‌وقت مقداردهی نمی‌شد.
  const identifier = localStorage.getItem('identifier');

  // کدی که در VerifyOtp تایید شد؛ بک‌اند برای تغییر رمز دوباره همین کد را می‌خواهد.
  const otpCode = localStorage.getItem('otp_code');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // هشدار قدرت رمز (زنده، هنگام تایپ)؛ فقط اطلاع‌رسانی است و مانع تغییر رمز نیست
  const passwordWarning = getPasswordWarning(password, { identifier });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password) {
      Swal.fire({
        icon: 'warning',
        title: 'رمز عبور را وارد کنید',
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: 'warning',
        title: 'تکرار رمز عبور مطابقت ندارد',
      });
      return;
    }

    try {
      setLoading(true);

      await resetPassword({
        identifier,
        code: otpCode,
        password,
      });

      notification?.success('رمز عبور با موفقیت تغییر کرد');

      localStorage.removeItem('identifier');
      localStorage.removeItem('otp_code');
      localStorage.removeItem('otp_action');

      navigate('/login');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: error.response?.data?.message || 'کد تایید نامعتبر است',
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
        <div className="auth-logo">
          {' '}
          <img src={logo} alt="همیار درس" className="auth-logo-image" />
        </div>

        <h5 className="text-end mb-3">تغییر رمز عبور</h5>

        <form onSubmit={handleSubmit}>
          <div className="password-group">
            <input
              type={showPassword ? 'text' : 'password'}
              className="auth-input"
              placeholder="رمز عبور جدید"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          {/* هشدار قدرت رمز: زیر فیلد و در جریان صفحه (فقط اطلاع‌رسانی) */}
          {passwordWarning && (
            <div className="password-hint password-hint--inline" role="status">
              ⚠ {passwordWarning}
            </div>
          )}

          <div className="password-group">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              className="auth-input"
              placeholder="تکرار رمز عبور"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <span
              className="toggle-password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'در حال ثبت...' : 'تغییر رمز عبور'}
          </button>
        </form>

      
          <button className="primary-btn" onClick={() => navigate('/login')}>
            بازگشت به صفحه ورود
          </button>
        
      </div>
    </div>
  );
}
