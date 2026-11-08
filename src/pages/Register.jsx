import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import * as Yup from 'yup';
import { registerUser } from '../api/authApi';
import useNotification from '../hooks/useNotification';
import { getPasswordWarning } from '../utils/passwordStrength';
import { getGrades } from '../api/examApi';
import back from '../assets/images/back.png';
import CustomSelect from "../components/CustomSelect";
import '../assets/scss/pages/login.scss';
import { SHOW_GRADE } from '../config/site';
export default function Register() {
  const navigate = useNavigate();
  const notification = useNotification();

  const [grades, setGrades] = useState([]);

  const [showPassword, setShowPassword] = useState(false);

  const [showRecPassword, setShowRecPassword] = useState(false);

  // مقدار تایید شده در مرحله OTP
  const identifier = localStorage.getItem('identifier');

  const isEmail = identifier?.includes('@');

  // کدی که در مرحله‌ی قبل (VerifyOtp) ذخیره شده
  const otpCode = localStorage.getItem('otp_code');

  useEffect(() => {
    // اگر کاربر مستقیم وارد صفحه شد
    if (!identifier) {
      Swal.fire({
        icon: 'warning',
        title: 'ابتدا کد تایید دریافت کنید',
      });

      navigate('/requestOtp');

      return;
    }

     if (SHOW_GRADE) {
      getGrades()
        .then((res) => setGrades(res.data))
        .catch(() => {});
    }
  }, []);

  const formik = useFormik({
    // اعتبارسنجی فقط هنگام زدن دکمه‌ی «ثبت نام» انجام می‌شود
    validateOnChange: false,
    validateOnBlur: false,

    initialValues: {
      name: '',
      username: '',

      // اگر ایمیل تایید شده بود
      email: isEmail ? identifier : '',

      // اگر موبایل تایید شده بود
      phone: !isEmail ? identifier : '',

      password: '',
      confirmPassword: '',
      grade: '',
    },

    validationSchema: Yup.object({
      name: Yup.string().required('نام و نام خانوادگی الزامی است'),

      username: Yup.string()
        .min(4, 'نام کاربری حداقل ۴ کاراکتر باشد')
        .required('نام کاربری الزامی است'),

      email: Yup.string().matches(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

        {
          message: 'ایمیل معتبر نیست',
          excludeEmptyString: true,
        },
      ),

      phone: Yup.string().matches(/^09\d{9}$/, {
        message: 'شماره موبایل معتبر نیست',
        excludeEmptyString: true,
      }),

      // قدرت رمز فقط به‌صورت هشدار نمایش داده می‌شود و مانع ثبت‌نام نیست
      password: Yup.string().required('رمز عبور الزامی است'),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'تکرار رمز عبور مطابقت ندارد')
        .required('تکرار رمز عبور الزامی است'),

           grade: SHOW_GRADE
        ? Yup.string().required('انتخاب پایه الزامی است')
        : Yup.string().notRequired(),
    }),

    onSubmit: async (values) => {
      if (!otpCode) {
        Swal.fire({
          icon: 'warning',
          title: 'ابتدا کد تایید را وارد کنید',
        });

        navigate('/requestOtp');

        return;
      }

      try {
        await registerUser({
          name: values.name,
          username: values.username,

          // شناسه‌ای که کد تایید برایش ارسال شده (الزامی)
          identifier,

          // مورد تاییدشده همان identifier است؛ مورد دیگر اختیاری است
          email: isEmail ? identifier : values.email.trim(),
          phone: isEmail ? values.phone.trim() : identifier,

          password: values.password,
          ...(SHOW_GRADE && { grade: values.grade }),

          // بدون این فیلد بک‌اند ثبت‌نام را رد می‌کند
          code: otpCode,
        });

        notification?.success('ثبت نام با موفقیت انجام شد');

        localStorage.removeItem('identifier');
        localStorage.removeItem('otp_code');
        localStorage.removeItem('otp_action');

        navigate('/');
      } catch (error) {
console.error('Register failed:', error);

const errors = error.response?.data;

let message = 'خطا در ثبت نام';

if (errors?.username) {
  const usernameError = errors.username[0];

  if (usernameError === 'user with this username already exists.') {
    message = 'این نام کاربری قبلاً ثبت شده است';
  } else {
    message = usernameError;
  }
} else if (errors?.phone) {
  const phoneError = errors.phone[0];

  if (phoneError === 'user with this phone already exists.') {
    message = 'این شماره موبایل قبلاً ثبت شده است';
  } else {
    message = phoneError;
  }
} else if (errors?.email) {
  const emailError = errors.email[0];

  if (emailError === 'user with this email already exists.') {
    message = 'این ایمیل قبلاً ثبت شده است';
  } else {
    message = emailError;
  }
} else if (errors?.password) {
  message = errors.password[0];
} else if (errors?.non_field_errors) {
  message = errors.non_field_errors[0];
} else if (errors?.message) {
  // پیام‌های عمومی بک‌اند (مثلاً «کد تایید نامعتبر یا منقضی است.»)
  message = errors.message;
}

Swal.fire({
  icon: 'error',
  title: message,
  confirmButtonText: 'باشه',
});

}

    },
  });

  // هشدار قدرت رمز (زنده، هنگام تایپ)؛ فقط اطلاع‌رسانی است
  const passwordWarning = getPasswordWarning(formik.values.password, {
    username: formik.values.username,
    identifier,
  });

  // وقتی کاربر شروع به اصلاح یک فیلد می‌کند، خطای همان فیلد پاک می‌شود
  const handleChange = (e) => {
    formik.handleChange(e);

    if (formik.errors[e.target.name]) {
      formik.setFieldError(e.target.name, undefined);
    }
  };

  return (
    <div className="auth-page auth-page--register">
      <div className="auth-card glass-card">
        <div className="back-button" onClick={() => navigate(-1)}>
          <img src={back} alt="نمونه سوال" />
        </div>
        <h2 className="mb-3">تکمیل ثبت نام</h2>

        <form onSubmit={formik.handleSubmit} autoComplete="off" noValidate>
          {/* نام */}
          <div className="form-group">
            <input
              type="text"
              placeholder="نام و نام خانوادگی"
              className="auth-input"
              name="name"
              value={formik.values.name}
              onChange={handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.errors.name && formik.touched.name && (
              <div className="error">{formik.errors.name}</div>
            )}
          </div>

          {/* نام کاربری */}
          <div className="form-group">
            <input
              type="text"
              autoComplete="new-username"
              placeholder="نام کاربری"
              className="auth-input"
              name="username"
              value={formik.values.username}
              onChange={handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.errors.username && formik.touched.username && (
              <div className="error">{formik.errors.username}</div>
            )}
          </div>

          {/* موبایل: اگر با موبایل تایید کرده باشید قفل است، وگرنه اختیاری */}
          <div className="form-group">
            <input
              type="text"
              inputMode="numeric"
              className="auth-input"
              name="phone"
              placeholder={isEmail ? 'شماره موبایل (اختیاری)' : 'شماره موبایل'}
              value={formik.values.phone}
              onChange={handleChange}
              disabled={!isEmail}
            />

            {formik.errors.phone && formik.touched.phone && (
              <div className="error">{formik.errors.phone}</div>
            )}
          </div>

          {/* ایمیل: اگر با ایمیل تایید کرده باشید قفل است، وگرنه اختیاری */}
          <div className="form-group">
            <input
              type="email"
              className="auth-input"
              name="email"
              placeholder={isEmail ? 'ایمیل' : 'ایمیل (اختیاری)'}
              value={formik.values.email}
              onChange={handleChange}
              disabled={isEmail}
            />

            {formik.errors.email && formik.touched.email && (
              <div className="error">{formik.errors.email}</div>
            )}
          </div>

          {/* رمز عبور */}
          <div className="form-group password-group">
            <input
              type={showPassword ? 'text' : 'password'}
              className="auth-input"
              placeholder="رمز عبور"
              autoComplete="new-password"
              name="password"
              value={formik.values.password}
              onChange={handleChange}
              onBlur={formik.handleBlur}
            />

            <span className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>

            {formik.errors.password && formik.touched.password ? (
              <div className="error">{formik.errors.password}</div>
            ) : (
              passwordWarning && (
                <div className="password-hint" role="status">
                  ⚠ {passwordWarning}
                </div>
              )
            )}
          </div>

          {/* تکرار رمز */}
          <div className="form-group password-group">
            <input
              type={showRecPassword ? 'text' : 'password'}
              className="auth-input"
              placeholder="تکرار رمز عبور"
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={handleChange}
              onBlur={formik.handleBlur}
            />

            <span
              className="recPassword-toggle"
              onClick={() => setShowRecPassword(!showRecPassword)}
            >
              {showRecPassword ? <FaEye /> : <FaEyeSlash />}
            </span>

            {formik.errors.confirmPassword && formik.touched.confirmPassword && (
              <div className="error">{formik.errors.confirmPassword}</div>
            )}
          </div>
{/* پایه تحصیلی (فقط در اپ‌های غیر رانندگی) */}
{SHOW_GRADE && (
  <div className="form-group">
    <CustomSelect
      value={formik.values.grade}
      onChange={(value) => {
        formik.setFieldValue("grade", value);
      }}
      options={grades.map((grade) => ({
        value: String(grade.id),
        label: grade.title,
      }))}
      placeholder="انتخاب پایه تحصیلی"
    />

    {formik.errors.grade && formik.touched.grade && (
      <div className="error">{formik.errors.grade}</div>
    )}
  </div>
)}

          <button className="primary-btn" type="submit">
            ثبت نام
          </button>
        </form>
      </div>
    </div>
  );
}
