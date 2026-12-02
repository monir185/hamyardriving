import { useEffect, useState, useContext } from 'react';
import {
  FiAtSign,
  FiBarChart2,
  FiBookmark,
  FiCheck,
  FiCreditCard,
  FiEdit2,
  FiLock,
  FiLogOut,
  FiMail,
  FiShield,
  FiSmartphone,
  FiStar,
  FiUser,
  FiX,
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext';
import { FREE_MODE } from '../../../config/site';
import Loading from '../../../components/common/Loading';
import { getProfile, updateProfile } from '../../../api/authApi';
import Field from '../../../components/auth/Field';
import { PasswordMeter } from '../../../components/auth/AuthShell';
// import DeviceManager from '../components/DeviceManager'; // دوره‌ی رایگان: کامنت
import '../../../assets/scss/pages/ProfilePage.scss';

// فیلدهای اطلاعات حساب (موبایل و ایمیل از این مسیر قابل تغییر نیستند)
const FIELDS = [
  { key: 'name', label: 'نام و نام خانوادگی', icon: FiUser, editable: true },
  { key: 'username', label: 'نام کاربری', icon: FiAtSign, editable: true, ltr: true },
  { key: 'phone', label: 'شماره موبایل', icon: FiSmartphone, ltr: true },
  { key: 'email', label: 'ایمیل', icon: FiMail, ltr: true },
];

const QUICK_LINKS = [
  // کیف پول و اشتراک فقط وقتی FREE_MODE خاموش است
  ...(FREE_MODE
    ? []
    : [
        { to: '/wallet', label: 'کیف پول', icon: FiCreditCard },
        { to: '/subscription', label: 'اشتراک', icon: FiStar },
      ]),
  { to: '/results', label: 'نتایج آزمون‌ها', icon: FiBarChart2 },
  { to: '/bookmark-exam', label: 'سوالات نشان‌شده', icon: FiBookmark },
];

// اولین حرف نام و نام خانوادگی (یا ۲ حرف اول نام کاربری) برای آواتار
const initials = (profile) => {
  const source = (profile?.name || profile?.username || '').trim();

  if (!source) return '؟';

  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length > 1) return `${[...parts[0]][0]}\u200c${[...parts[1]][0]}`;

  return [...parts[0]].slice(0, 2).join('');
};

// پیام بک‌اند ممکن است رشته یا لیست باشد
const firstMessage = (value) => (Array.isArray(value) ? value[0] : value);

export default function ProfilePage() {
  const { logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  // فیلدی که در حال ویرایش است و مقدار input
  const [editingField, setEditingField] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [saving, setSaving] = useState(false);

  // فرم تغییر رمز
  const [showPassword, setShowPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ old: '', next: '', confirm: '' });
  const [passwordErrors, setPasswordErrors] = useState({});

  // ==========================================
  // دریافت پروفایل
  // ==========================================
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getProfile();

      setProfile(data);
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'خطا',
        text: err.response?.data?.detail || 'دریافت اطلاعات کاربر انجام نشد.',
      });
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ویرایش نام و نام کاربری
  // ==========================================
  const startEdit = (field, value) => {
    setEditingField(field);
    setEditValue(value || '');
  };

  const cancelEdit = () => {
    setEditingField(null);
    setEditValue('');
  };

  const saveField = async (field) => {
    if (!editValue.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'مقدار وارد نشده است',
      });

      return;
    }

    try {
      setSaving(true);

      const data = await updateProfile({
        [field]: editValue.trim(),
      });

      // مقدار برگشتی همان فیلد (قبلاً برای هر دو فیلد username خوانده می‌شد و بعد از
      // ویرایش نام، نام کاربر با نام کاربری جایگزین می‌شد)
      setProfile((prev) => ({
        ...prev,
        [field]: data?.[field] ?? editValue.trim(),
      }));

      setEditingField(null);
      setEditValue('');

      Swal.fire({
        icon: 'success',
        title: 'اطلاعات با موفقیت تغییر کرد',
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'خطا در ویرایش',
        text:
          firstMessage(err.response?.data?.[field]) ||
          err.response?.data?.detail ||
          'ویرایش اطلاعات انجام نشد.',
      });
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // تغییر رمز عبور (بک‌اند رمز فعلی را هم می‌خواهد)
  // ==========================================
  const changePassword = async (e) => {
    e.preventDefault();

    const temp = {};

    if (!passwordForm.old) temp.old = 'رمز عبور فعلی را وارد کنید';
    if (!passwordForm.next) temp.next = 'رمز جدید را وارد کنید';
    else if (passwordForm.next.length < 4) temp.next = 'رمز عبور باید حداقل ۴ کاراکتر باشد';
    if (passwordForm.next && passwordForm.next !== passwordForm.confirm) {
      temp.confirm = 'تکرار رمز عبور مطابقت ندارد';
    }

    setPasswordErrors(temp);

    if (Object.keys(temp).length > 0) return;

    try {
      setSaving(true);

      await updateProfile({
        old_password: passwordForm.old,
        password: passwordForm.next,
      });

      setPasswordForm({ old: '', next: '', confirm: '' });
      setShowPassword(false);

      Swal.fire({
        icon: 'success',
        title: 'رمز عبور تغییر کرد',
        text: 'رمز عبور شما با موفقیت تغییر کرد.',
        confirmButtonText: 'باشه',
      });
    } catch (err) {
      const data = err.response?.data;

      // خطای رمز فعلی زیر همان فیلد نمایش داده می‌شود
      if (data?.old_password) {
        setPasswordErrors({ old: firstMessage(data.old_password) });
      } else if (data?.password) {
        setPasswordErrors({ next: firstMessage(data.password) });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'خطا',
          text:
            firstMessage(data?.non_field_errors) ||
            data?.message ||
            data?.detail ||
            'تغییر رمز عبور انجام نشد.',
        });
      }
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // خروج
  // ==========================================
  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'خروج از حساب',
      text: 'آیا از خروج مطمئن هستید؟',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'انصراف',
    });

    if (!result.isConfirmed) return;

    await logout();

    // خروج عمدی: به لندینگ (/)
    navigate('/', { replace: true });
  };

  if (loading) {
    return <Loading fullScreen text="در حال دریافت اطلاعات..." />;
  }

  // ==========================================
  // Render
  // ==========================================
  return (
    <div className="pf-page">
      {/* دکمه‌ی بازگشت به صفحه‌ی اصلی */}
   

      {/* ---------- سربرگ ---------- */}
      <section className="pf-hero">
        <div className="pf-avatar" aria-hidden="true">
          {initials(profile)}
        </div>

        <div className="pf-hero__info">
          <h1>{profile?.name || 'کاربر همیار'}</h1>

          <div className="pf-chips">
            {profile?.username && (
              <span className="pf-chip" dir="ltr">
                <FiAtSign aria-hidden="true" /> {profile.username}
              </span>
            )}

            {profile?.phone && (
              <span className="pf-chip" dir="ltr">
                <FiSmartphone aria-hidden="true" /> {profile.phone}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* ---------- دسترسی سریع ---------- */}
      <nav className="pf-quick" aria-label="دسترسی سریع">
        {QUICK_LINKS.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} className="pf-quick__item">
            <span className="pf-quick__icon">
              <Icon aria-hidden="true" />
            </span>
            {label}
          </Link>
        ))}
      </nav>

      {/* ---------- اطلاعات حساب ---------- */}
      <section className="pf-card">
        <header className="pf-card__head">
          <FiUser aria-hidden="true" />
          <h2>اطلاعات حساب</h2>
        </header>

        <ul className="pf-rows">
          {FIELDS.map(({ key, label, icon: Icon, editable, ltr }) => (
            <li key={key} className="pf-row">
              <span className="pf-row__icon">
                <Icon aria-hidden="true" />
              </span>

              <div className="pf-row__main">
                <span className="pf-row__label">{label}</span>

                {editingField === key ? (
                  <div className="pf-edit">
                    <input
                      type="text"
                      value={editValue}
                      dir={ltr ? 'ltr' : 'rtl'}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveField(key);
                        if (e.key === 'Escape') cancelEdit();
                      }}
                      aria-label={label}
                      autoFocus
                    />

                    <button
                      type="button"
                      className="pf-icon-btn pf-icon-btn--ok"
                      onClick={() => saveField(key)}
                      disabled={saving}
                      aria-label="ذخیره"
                    >
                      <FiCheck />
                    </button>

                    <button
                      type="button"
                      className="pf-icon-btn"
                      onClick={cancelEdit}
                      disabled={saving}
                      aria-label="انصراف"
                    >
                      <FiX />
                    </button>
                  </div>
                ) : (
                  <strong className="pf-row__value" dir={ltr ? 'ltr' : 'rtl'}>
                    {profile?.[key] || '—'}
                  </strong>
                )}
              </div>

              {editable && editingField !== key && (
                <button
                  type="button"
                  className="pf-icon-btn"
                  onClick={() => startEdit(key, profile?.[key])}
                  aria-label={`ویرایش ${label}`}
                >
                  <FiEdit2 />
                </button>
              )}

              {!editable && (
                <span className="pf-row__lock" title="این مورد قابل تغییر نیست">
                  <FiLock aria-hidden="true" />
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- امنیت ---------- */}
      <section className="pf-card">
        <header className="pf-card__head">
          <FiShield aria-hidden="true" />
          <h2>امنیت حساب</h2>
        </header>

        <div className="pf-row">
          <span className="pf-row__icon">
            <FiLock aria-hidden="true" />
          </span>

          <div className="pf-row__main">
            <span className="pf-row__label">رمز عبور</span>
            <strong className="pf-row__value">••••••••</strong>
          </div>

          <button
            type="button"
            className="pf-pill"
            onClick={() => setShowPassword((value) => !value)}
            aria-expanded={showPassword}
          >
            {showPassword ? 'بستن' : 'تغییر رمز'}
          </button>
        </div>

        {showPassword && (
          <form className="pf-form" onSubmit={changePassword} noValidate>
            <Field
              label="رمز عبور فعلی"
              icon={FiLock}
              type="password"
              value={passwordForm.old}
              onChange={(e) => setPasswordForm((value) => ({ ...value, old: e.target.value }))}
              error={passwordErrors.old}
              autoComplete="current-password"
              dir="ltr"
            />

            <Field
              label="رمز عبور جدید"
              icon={FiLock}
              type="password"
              value={passwordForm.next}
              onChange={(e) => setPasswordForm((value) => ({ ...value, next: e.target.value }))}
              error={passwordErrors.next}
              autoComplete="new-password"
              dir="ltr"
            >
              <PasswordMeter value={passwordForm.next} />
            </Field>

            <Field
              label="تکرار رمز عبور جدید"
              icon={FiLock}
              type="password"
              value={passwordForm.confirm}
              onChange={(e) => setPasswordForm((value) => ({ ...value, confirm: e.target.value }))}
              error={passwordErrors.confirm}
              autoComplete="new-password"
              dir="ltr"
            />

            <button type="submit" className="ax-btn" disabled={saving}>
              {saving ? 'در حال ذخیره...' : 'ذخیره‌ی رمز جدید'}
            </button>
          </form>
        )}

        {/* دوره‌ی رایگان: مدیریت دستگاه‌ها فعلاً کامنت شده است
        <div className="pf-devices">
          <DeviceManager />
        </div>
        */}
      </section>

      {/* ---------- خروج ---------- */}
      <button type="button" className="pf-logout" onClick={handleLogout}>
        <FiLogOut aria-hidden="true" /> خروج از حساب
      </button>
    </div>
  );
}
