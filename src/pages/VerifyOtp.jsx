import { useEffect, useState } from 'react';
import { FiMessageSquare } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { forgotPassword, requestOtp, verifyOtp } from '../api/authApi';
import useNotification from '../hooks/useNotification';
import { toEnglishDigits } from '../utils/digits';
import AuthShell from '../components/auth/AuthShell';
import Field from '../components/auth/Field';
import { OTP_STEPS } from './RequestOtp';

const RESEND_SECONDS = 60;

// 09123456789 → 0912***6789 ، name@site.com → na***@site.com
const mask = (value = '') => {
  if (value.includes('@')) {
    const [name, domain] = value.split('@');

    return `${name.slice(0, 2)}***@${domain}`;
  }

  return value.length >= 8 ? `${value.slice(0, 4)}***${value.slice(-4)}` : value;
};

export default function VerifyOtp() {
  const navigate = useNavigate();
  const notification = useNotification();

  const action = localStorage.getItem('otp_action');
  const identifier = localStorage.getItem('identifier');

  const isReset = action === 'reset';

  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [left, setLeft] = useState(RESEND_SECONDS);

  // مستقیم وارد این صفحه شده‌اند؛ اول باید کد بگیرند
  useEffect(() => {
    if (!identifier) navigate('/requestOtp', { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // شمارنده‌ی «ارسال دوباره»
  useEffect(() => {
    if (left <= 0) return undefined;

    const timer = setTimeout(() => setLeft((value) => value - 1), 1000);

    return () => clearTimeout(timer);
  }, [left]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanCode = toEnglishDigits(code.trim());

    if (!cleanCode) {
      Swal.fire({ icon: 'warning', title: 'کد تأیید را وارد کنید' });

      return;
    }

    try {
      setLoading(true);

      await verifyOtp({
        identifier,
        code: cleanCode,
        purpose: isReset ? 'reset' : 'register',
      });

      // این کد در همان درخواست بعدی (ثبت‌نام یا تغییر رمز) دوباره لازم
      // است؛ بک‌اند این کد را فقط همان‌جا واقعاً مصرف می‌کند.
      localStorage.setItem('otp_code', cleanCode);

      notification?.success('کد تایید شد');

      navigate(isReset ? '/reset-password' : '/register');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: error.response?.data?.message || 'کد اشتباه است',
        confirmButtonText: 'باشه',
      });
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    try {
      if (isReset) {
        await forgotPassword({ identifier });
      } else {
        await requestOtp({ identifier });
      }

      setLeft(RESEND_SECONDS);

      notification?.success('کد تایید دوباره ارسال شد');
    } catch (error) {
      const wait = error.response?.data?.retry_after;

      if (wait) setLeft(wait);

      Swal.fire({
        icon: 'error',
        title: error.response?.data?.message || 'خطا در ارسال کد تایید',
        confirmButtonText: 'باشه',
      });
    }
  };

  return (
    <AuthShell
      title="کد تأیید را وارد کنید"
      subtitle={`کد ۶ رقمی به ${mask(identifier || '')} ارسال شد.`}
      steps={isReset ? OTP_STEPS.reset : OTP_STEPS.register}
      current={2}
      backTo="/requestOtp"
    >
      <form onSubmit={handleSubmit} noValidate>
        <Field
          className="ax-otp"
          label="کد تأیید"
          icon={FiMessageSquare}
          value={code}
          maxLength={6}
          inputMode="numeric"
          autoComplete="one-time-code"
          dir="ltr"
          placeholder="کد ۶ رقمی"
          onChange={(e) => setCode(e.target.value)}
          autoFocus
        />

        <button className="ax-btn" type="submit" disabled={loading}>
          {loading ? 'در حال بررسی...' : 'تأیید کد'}
        </button>
      </form>

      <div className="ax-center">
        <button type="button" className="ax-link" onClick={resend} disabled={left > 0}>
          {left > 0 ? `ارسال دوباره‌ی کد (${left.toLocaleString('fa-IR')} ثانیه)` : 'ارسال دوباره‌ی کد'}
        </button>
      </div>
    </AuthShell>
  );
}
