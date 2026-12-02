import { useContext, useState } from 'react';
import { FiLock, FiUser } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import { safeReturnPath } from '../utils/loginRedirect';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';
import { requestLogin } from '../utils/authFlow'; // دوره‌ی رایگان: deleteDevice کامنت
import AuthShell from '../components/auth/AuthShell';
import Field from '../components/auth/Field';
// import DeviceModal from '../components/DeviceModal'; // دوره‌ی رایگان: کامنت

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // دوره‌ی رایگان: مدیریت دستگاه‌ها فعلاً کامنت شده است
  // const [showDevices, setShowDevices] = useState(false);
  // const [devices, setDevices] = useState([]);

  //--------------------------------------------------
  const validate = () => {
    const temp = {};

    if (!phone.trim()) {
      temp.phone = 'شماره موبایل یا نام کاربری را وارد کنید';
    }

    if (!password.trim()) {
      temp.password = 'رمز عبور را وارد کنید';
    }

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  //--------------------------------------------------
  // const handleDeleteDevice = async (id) => {
  //   try {
  //     await deleteDevice(id);
  //
  //     setDevices((prev) => prev.filter((d) => d.id !== id));
  //
  //     Swal.fire({
  //       icon: 'success',
  //       title: 'دستگاه حذف شد',
  //     });
  //   } catch (err) {
  //     Swal.fire({
  //       icon: 'error',
  //       title: err.response?.data?.message || 'خطا در حذف دستگاه',
  //     });
  //   }
  // };

  //--------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      login(await requestLogin(phone, password));

      // بازگشت به صفحه‌ای که از آن برای ورود آمده بود؛ وگرنه صفحه‌ی اصلی
      navigate(safeReturnPath(location.state?.from) || '/home', { replace: true });
    } catch (err) {
      // if (err.response?.status === 403 && err.response.data?.devices) {
      //   setDevices(err.response.data.devices);
      //
      //   setShowDevices(true);
      //
      //   return;
      // }

      Swal.fire({
        icon: 'error',
        title: err.response?.data?.message || 'خطا در ورود',
      });
    } finally {
      setLoading(false);
    }
  };

  const goOtp = (action) => {
    localStorage.setItem('otp_action', action);

    navigate('/requestOtp');
  };

  //--------------------------------------------------
  return (
    <AuthShell
      title="به همیار رانندگی خوش آمدید"
      subtitle="برای ورود، شماره موبایل یا نام کاربری و رمز عبور خود را وارد کنید."
    >
      <form onSubmit={handleSubmit} autoComplete="off" noValidate>
        <Field
          label="شماره موبایل یا نام کاربری"
          icon={FiUser}
          placeholder="مثلاً 09123456789"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
          dir="ltr"
          autoComplete="username"
        />

        <Field
          label="رمز عبور"
          icon={FiLock}
          type="password"
          placeholder="رمز عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          dir="ltr"
          autoComplete="current-password"
        />

        <div className="ax-links">
          <button type="button" className="ax-link" onClick={() => goOtp('reset')}>
            رمز عبور خود را فراموش کرده‌اید؟
          </button>
        </div>

        <button className="ax-btn" type="submit" disabled={loading}>
          {loading ? 'در حال ورود...' : 'ورود'}
        </button>
      </form>

      <div className="ax-divider">
        <span>حساب کاربری ندارید؟</span>
      </div>

      <button type="button" className="ax-btn ax-btn--ghost" onClick={() => goOtp('register')}>
        ثبت‌نام در همیار رانندگی
      </button>

      {/* دوره‌ی رایگان: مدیریت دستگاه‌ها فعلاً کامنت شده است
      <DeviceModal
        open={showDevices}
        loading={false}
        devices={devices}
        title="این حساب روی دو دستگاه فعال است"
        onClose={() => setShowDevices(false)}
        onDelete={handleDeleteDevice}
      />
      */}
    </AuthShell>
  );
}
