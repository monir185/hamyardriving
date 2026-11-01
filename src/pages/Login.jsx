import { useContext, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

import { AuthContext } from '../context/AuthContext';

import { deleteDevice, loginUser } from '../api/authApi';

import { getDeviceInfo } from '../utils/deviceFingerprint';

import logo from '../assets/images/logo.png';
import DeviceModal from '../components/DeviceModal';

import '../assets/scss/pages/login.scss';

export default function Login() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [phone, setPhone] = useState('');

  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({});

  const [showDevices, setShowDevices] = useState(false);

  const [devices, setDevices] = useState([]);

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

  const handleDeleteDevice = async (id) => {
    try {
      await deleteDevice(id);

      setDevices((prev) => prev.filter((d) => d.id !== id));

      Swal.fire({
        icon: 'success',

        title: 'دستگاه حذف شد',
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',

        title: err.response?.data?.message || 'خطا در حذف دستگاه',
      });
    }
  };

  //--------------------------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const info = await getDeviceInfo();
      localStorage.setItem('device_hash', info.fingerprint);
      const res = await loginUser({
        phone,

        password,

        device_hash: info.fingerprint,

        device_name: info.device,

        browser: info.browser,

        os: info.os,
      });

      login(res.data);

      navigate(`/home`);
    } catch (err) {
      if (err.response?.status === 403 && err.response.data?.devices) {
        setDevices(err.response.data.devices);

        setShowDevices(true);

        return;
      }

      Swal.fire({
        icon: 'error',

        title: err.response?.data?.message || 'خطا در ورود',
      });
    }
  };

  //--------------------------------------------------

  return (
    <div className="auth-page">
      <div className="auth-card glassGard">
        <div className="auth-header">
          <img src={logo} alt="همیار درس" className="auth-logo-image" />
          <h5 className="mt-2 text-center">به همیار رانندگی خوش آمدید!</h5>
          <p className="auth-subtitle text-end">
            برای ورود شماره همراه یا نام کاربری خود را وارد کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="form-group">
            <input
              className="auth-input"
              placeholder="شماره موبایل یا نام کاربری"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            {errors.phone && <div className="input-error">{errors.phone}</div>}
          </div>

          <div className="form-group">
            <div className="password-input-container">
              <input
                className="auth-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="رمز عبور"
                autoComplete="off"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <span className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>

            {errors.password && <div className="input-error">{errors.password}</div>}
          </div>

          <div className="forgot-password-container">
            <span
              className="forgot-password-link"
              onClick={() => {
                localStorage.setItem(
                  'otp_action',

                  'reset',
                );

                navigate('/requestOtp');
              }}
            >
              رمز عبور خود را فراموش کرده‌اید؟
            </span>
          </div>

          <button className="primary-btn" type="submit">
            ورود
          </button>
        </form>

        <div className="register-section">
          <button
            className="primary-btn"
            onClick={() => {
              localStorage.setItem(
                'otp_action',

                'register',
              );

              navigate('/requestOtp');
            }}
          >
            ثبت نام
          </button>
        </div>
      </div>

      <DeviceModal
        open={showDevices}
        loading={false}
        devices={devices}
        title="این حساب روی دو دستگاه فعال است"
        onClose={() => setShowDevices(false)}
        onDelete={handleDeleteDevice}
      />
    </div>
  );
}
