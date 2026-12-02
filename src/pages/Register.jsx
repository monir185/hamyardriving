import { useFormik } from 'formik';
import { useContext, useEffect, useState } from 'react';
import { FiAtSign, FiInfo, FiLock, FiMail, FiSmartphone, FiUser } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import * as Yup from 'yup';
import { registerUser } from '../api/authApi';
import { AuthContext } from '../context/AuthContext';
import { markHasAccount, requestLogin } from '../utils/authFlow';
import useNotification from '../hooks/useNotification';
import { getPasswordWarning } from '../utils/passwordStrength';
import { getGrades } from '../api/examApi';
import CustomSelect from '../components/CustomSelect';
import AuthShell, { PasswordMeter } from '../components/auth/AuthShell';
import Field from '../components/auth/Field';
import { SHOW_GRADE } from '../config/site';
import { OTP_STEPS } from './RequestOtp';

export default function Register() {
  const navigate = useNavigate();
  const notification = useNotification();
  const { login } = useContext(AuthContext);

  const [grades, setGrades] = useState([]);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

      email: Yup.string().matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
        message: 'ایمیل معتبر نیست',
        excludeEmptyString: true,
      }),

      phone: Yup.string().matches(/^09\d{9}$/, {
        message: 'شماره موبایل معتبر نیست',
        excludeEmptyString: true,
      }),

      // قدرت رمز فقط به‌صورت هشدار نمایش داده می‌شود و مانع ثبت‌نام نیست
      password: Yup.string().required('رمز عبور الزامی است'),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'تکرار رمز عبور مطابقت ندارد')
        .required('تکرار رمز عبور الزامی است'),

      grade: SHOW_GRADE ? Yup.string().required('انتخاب پایه الزامی است') : Yup.string().notRequired(),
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

        // از این لحظه به بعد، باز کردن سایت کاربر را به Home می‌برد، نه لندینگ
        markHasAccount();

        // بعد از ثبت‌نام کاربر خودکار وارد می‌شود و مستقیم به Home می‌رود
        try {
          login(await requestLogin(values.username, values.password));

          navigate('/home', { replace: true });
        } catch (loginError) {
          // ثبت‌نام انجام شده؛ فقط ورود خودکار نشد (مثلاً خطای شبکه) → صفحه‌ی ورود، و بعد از ورود Home
          console.error('Auto login after register failed:', loginError);

          navigate('/login', { replace: true });
        }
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

  // خطا فقط بعد از لمس فیلد (یا زدن دکمه‌ی ثبت‌نام) نشان داده می‌شود
  const errorOf = (name) => (formik.touched[name] ? formik.errors[name] : undefined);

  return (
    <AuthShell
      wide
      title="تکمیل ثبت‌نام"
      subtitle="چند اطلاعات ساده‌ی دیگر مانده تا حساب شما آماده شود."
      steps={OTP_STEPS.register}
      current={3}
      backTo="/requestOtp"
    >
      <form onSubmit={formik.handleSubmit} autoComplete="off" noValidate>
        <div className="ax-grid">
          <Field
            label="نام و نام خانوادگی"
            icon={FiUser}
            name="name"
            placeholder="مثلاً علی رضایی"
            value={formik.values.name}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            error={errorOf('name')}
            autoComplete="name"
          />

          <Field
            label="نام کاربری"
            icon={FiAtSign}
            name="username"
            placeholder="حداقل ۴ کاراکتر انگلیسی"
            value={formik.values.username}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            error={errorOf('username')}
            dir="ltr"
            autoComplete="new-username"
          />

          {/* موبایل: اگر با موبایل تایید کرده باشید قفل است، وگرنه اختیاری */}
          <Field
            label={isEmail ? 'شماره موبایل (اختیاری)' : 'شماره موبایل'}
            icon={FiSmartphone}
            name="phone"
            inputMode="numeric"
            placeholder="09123456789"
            value={formik.values.phone}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            error={errorOf('phone')}
            hint={!isEmail ? 'این شماره با کد تأیید، تأیید شده است.' : undefined}
            locked={!isEmail}
            disabled={!isEmail}
            dir="ltr"
          />

          {/* ایمیل: اگر با ایمیل تایید کرده باشید قفل است، وگرنه اختیاری */}
          <Field
            label={isEmail ? 'ایمیل' : 'ایمیل (اختیاری)'}
            icon={FiMail}
            type="email"
            name="email"
            placeholder="name@example.com"
            value={formik.values.email}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            error={errorOf('email')}
            hint={isEmail ? 'این ایمیل با کد تأیید، تأیید شده است.' : undefined}
            locked={isEmail}
            disabled={isEmail}
            dir="ltr"
          />

          <Field
            label="رمز عبور"
            icon={FiLock}
            type="password"
            name="password"
            placeholder="رمز عبور"
            autoComplete="new-password"
            value={formik.values.password}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            error={errorOf('password')}
            dir="ltr"
          >
            <PasswordMeter value={formik.values.password} />
          </Field>

          <Field
            label="تکرار رمز عبور"
            icon={FiLock}
            type="password"
            name="confirmPassword"
            placeholder="تکرار رمز عبور"
            autoComplete="new-password"
            value={formik.values.confirmPassword}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            error={errorOf('confirmPassword')}
            dir="ltr"
          />
        </div>

        {/* هشدار قدرت رمز: فقط اطلاع‌رسانی است */}
        {passwordWarning && !errorOf('password') && (
          <p className="ax-note ax-note--warn" role="status">
            <FiInfo aria-hidden="true" /> {passwordWarning}
          </p>
        )}

        {/* پایه تحصیلی (فقط در اپ‌های غیر رانندگی) */}
        {SHOW_GRADE && (
          <div className="ax-field">
            <CustomSelect
              value={formik.values.grade}
              onChange={(value) => {
                formik.setFieldValue('grade', value);
              }}
              options={grades.map((grade) => ({
                value: String(grade.id),
                label: grade.title,
              }))}
              placeholder="انتخاب پایه تحصیلی"
            />

            {errorOf('grade') && <p className="ax-error">{errorOf('grade')}</p>}
          </div>
        )}

        <button className="ax-btn" type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
        </button>
      </form>
    </AuthShell>
  );
}
