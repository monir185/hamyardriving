import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import * as Yup from 'yup';
import { registerUser } from '../api/authApi';
import { getGrades } from '../api/examApi';
import back from '../assets/images/back.png';
import CustomSelect from "../components/CustomSelect";
import '../assets/scss/login.scss';

export default function Register() {
  const navigate = useNavigate();

  const [grades, setGrades] = useState([]);

  const [showPassword, setShowPassword] = useState(false);

  const [showRecPassword, setShowRecPassword] = useState(false);

  // مقدار تایید شده در مرحله OTP
  const identifier = localStorage.getItem('identifier');

  const isEmail = identifier?.includes('@');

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

    getGrades()
      .then((res) => setGrades(res.data))
      .catch(() => {});
  }, []);

  const formik = useFormik({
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

      phone: Yup.string().matches(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),

      password: Yup.string()
        .min(6, 'رمز عبور حداقل ۶ کاراکتر باشد')
        .required('رمز عبور الزامی است'),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'تکرار رمز عبور مطابقت ندارد')
        .required('تکرار رمز عبور الزامی است'),

      grade: Yup.string().required('انتخاب پایه الزامی است'),
    }),

    onSubmit: async (values) => {
      try {
        await registerUser({
          name: values.name,
          username: values.username,

          email: values.email,
          phone: values.phone,

          password: values.password,
          grade: values.grade,
        });

        Swal.fire({
          icon: 'success',
          title: 'ثبت نام با موفقیت انجام شد',
          confirmButtonText: 'ورود',
        }).then(() => {
          localStorage.removeItem('identifier');

          navigate('/');
        });
      } catch (error) {
        const errors = error.response?.data;

        let message = 'خطا در ثبت نام';

        if (errors?.username) {
          message = errors.username[0];
        } else if (errors?.phone) {
          message = errors.phone[0];
        } else if (errors?.email) {
          message = errors.email[0];
        } else if (errors?.password) {
          message = errors.password[0];
        } else if (errors?.non_field_errors) {
          message = errors.non_field_errors[0];
        }

        Swal.fire({
          icon: 'error',
          title: message,
          confirmButtonText: 'باشه',
        });
      }
    },
  });

  return (
    <div className="auth-page">
      <div className="auth-card glass-card">
        <div className="back-button" onClick={() => navigate(-1)}>
          <img src={back} alt="نمونه سوال" />
        </div>
        <h2 className="mb-3">تکمیل ثبت نام</h2>

        <form onSubmit={formik.handleSubmit} autoComplete="off">
          {/* نام */}
          <div className="form-group">
            <input
              type="text"
              placeholder="نام و نام خانوادگی"
              className="auth-input"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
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
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.errors.username && formik.touched.username && (
              <div className="error">{formik.errors.username}</div>
            )}
          </div>

          {/* موبایل */}
          <div className="form-group">
            <input
              type="text"
              className="auth-input"
              name="phone"
              placeholder="شماره موبایل"
              value={formik.values.phone}
              onChange={formik.handleChange}
              disabled={!!identifier && !isEmail}
            />

            {formik.errors.phone && formik.touched.phone && (
              <div className="error">{formik.errors.phone}</div>
            )}
          </div>

          {/* ایمیل */}
          <div className="form-group">
            <input
              type="email"
              className="auth-input"
              name="email"
              placeholder="ایمیل"
              value={formik.values.email}
              onChange={formik.handleChange}
              disabled={!!identifier && isEmail}
            />

            {formik.errors.email && <div className="error">{formik.errors.email}</div>}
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
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            <span className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>

            {formik.errors.password && formik.touched.password && (
              <div className="error">{formik.errors.password}</div>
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
              onChange={formik.handleChange}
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

          {/* پایه تحصیلی */}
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
        <div className="error">
            {formik.errors.grade}
        </div>
    )}

</div>

          <button className="primary-btn" type="submit">
            ثبت نام
          </button>
        </form>
      </div>
    </div>
  );
}
