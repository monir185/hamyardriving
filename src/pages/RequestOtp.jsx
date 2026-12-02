import { useState } from 'react';
import { FiSmartphone } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { forgotPassword, requestOtp } from '../api/authApi';
import useNotification from '../hooks/useNotification';
import { toEnglishDigits } from '../utils/digits';
import AuthShell from '../components/auth/AuthShell';
import Field from '../components/auth/Field';

export const OTP_STEPS = {
  register: ['شماره موبایل', 'کد تأیید', 'تکمیل ثبت‌نام'],
  reset: ['شماره موبایل', 'کد تأیید', 'رمز جدید'],
};

export default function RequestOtp() {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const notification = useNotification();

  const action = localStorage.getItem('otp_action');

  const isReset = action === 'reset';

  const sendCode = async (e) => {
    e?.preventDefault();

    // ارقام فارسی هم پذیرفته می‌شود
    const identifier = toEnglishDigits(value.trim());

    if (!identifier) {
      Swal.fire({
        icon: 'warning',
        title: 'ایمیل یا شماره موبایل را وارد کنید',
      });

      return;
    }

    const isPhone = /^09\d{9}$/.test(identifier);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);

    if (!isPhone && !isEmail) {
      Swal.fire({
        icon: 'warning',
        title: 'ایمیل یا شماره موبایل معتبر نیست',
      });

      return;
    }

    try {
      setLoading(true);

      if (isReset) {
        await forgotPassword({
          identifier,
        });
      } else {
        await requestOtp({
          identifier,
        });
      }

      localStorage.setItem('identifier', identifier);

      notification?.success('کد تایید ارسال شد');

      navigate('/verify');
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: err.response?.data?.message || 'خطا در ارسال کد تایید',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title={isReset ? 'فراموشی رمز عبور' : 'ثبت‌نام در همیار رانندگی'}
      subtitle="شماره موبایل خود را وارد کنید تا کد تأیید برایتان ارسال شود."
      steps={isReset ? OTP_STEPS.reset : OTP_STEPS.register}
      current={1}
      backTo="/login"
    >
      <form onSubmit={sendCode} noValidate>
        <Field
          label="شماره موبایل یا ایمیل"
          icon={FiSmartphone}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="09123456789"
          inputMode="email"
          dir="ltr"
          autoComplete="username"
          hint="کد تأیید ۶ رقمی برای شما ارسال می‌شود."
        />

        <button className="ax-btn" type="submit" disabled={loading}>
          {loading ? 'در حال ارسال...' : 'دریافت کد تأیید'}
        </button>
      </form>
    </AuthShell>
  );
}
