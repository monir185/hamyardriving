import { useState } from 'react';
import { FiLock } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useNotification from '../hooks/useNotification';
// import { getPasswordWarning } from '../utils/passwordStrength'; // هشدار زیر فیلد برداشته شد (نوار قوی/ضعیف می‌ماند)
import { resetPassword } from '../api/authApi';
import AuthShell, { PasswordMeter } from '../components/auth/AuthShell';
import Field from '../components/auth/Field';
import { OTP_STEPS } from './RequestOtp';

export default function ResetPassword() {
  const navigate = useNavigate();
  const notification = useNotification();

  // کلید درست همان "identifier" است که در RequestOtp ذخیره شده؛
  // قبلاً اینجا "otp_phone" خوانده می‌شد که هیچ‌وقت مقداردهی نمی‌شد.
  const identifier = localStorage.getItem('identifier');

  // کدی که در VerifyOtp تایید شد؛ بک‌اند برای تغییر رمز دوباره همین کد را می‌خواهد.
  const otpCode = localStorage.getItem('otp_code');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    const temp = {};

    if (!password) temp.password = 'رمز عبور را وارد کنید';
    else if (password.length < 4) temp.password = 'رمز عبور باید حداقل ۴ کاراکتر باشد';

    if (password && password !== confirmPassword) temp.confirm = 'تکرار رمز عبور مطابقت ندارد';

    setErrors(temp);

    if (Object.keys(temp).length > 0) return;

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
    <AuthShell
      title="رمز عبور جدید"
      subtitle="یک رمز عبور جدید برای حساب خود انتخاب کنید."
      steps={OTP_STEPS.reset}
      current={3}
      backTo="/requestOtp"
    >
      <form onSubmit={handleSubmit} noValidate>
        <Field
          label="رمز عبور جدید"
          icon={FiLock}
          type="password"
          placeholder="رمز عبور جدید"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          dir="ltr"
        >
          <PasswordMeter value={password} />
        </Field>

        {/* پیام‌های «رمز رایج است / تعداد کاراکتر کم است» نمایش داده نمی‌شود؛ فقط نوار قوی/ضعیف (PasswordMeter) */}

        <Field
          label="تکرار رمز عبور"
          icon={FiLock}
          type="password"
          placeholder="تکرار رمز عبور"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirm}
          dir="ltr"
        />

        <button type="submit" className="ax-btn" disabled={loading}>
          {loading ? 'در حال ثبت...' : 'تغییر رمز عبور'}
        </button>
      </form>

      <div className="ax-center">
        <button type="button" className="ax-link" onClick={() => navigate('/login')}>
          بازگشت به صفحه ورود
        </button>
      </div>
    </AuthShell>
  );
}
