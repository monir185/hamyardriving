import { createContext, useState, useEffect } from 'react';

import { logoutUser } from '../api/authApi';
import { clearHasAccount, markHasAccount } from '../utils/authFlow';

export const AuthContext = createContext();

// خواندن کاربر ذخیره‌شده؛ اگر مقدار خراب بود برنامه نمی‌شکند
const readSavedUser = () => {
  try {
    const savedUser = localStorage.getItem('user');
    const access = localStorage.getItem('access');

    if (savedUser && access) {
      return JSON.parse(savedUser);
    }
  } catch {
    localStorage.removeItem('user');
  }

  return null;
};

export default function AuthProvider({ children }) {
  // کاربر همان لحظه‌ی اول و هم‌زمان از localStorage خوانده می‌شود (نه داخل useEffect)؛
  // پس / بدون یک فریم خالی یا چشمک‌زدن لندینگ، مستقیم به مقصد درست می‌رود.
  const [user, setUser] = useState(readSavedUser);

  // خواندن کاربر هم‌زمان انجام شد؛ loading همیشه false است (برای سازگاری با بقیه‌ی کد نگه داشته شده)
  const loading = false;

  // اگر در تب دیگر خروج انجام شد (یا نشست منقضی شد)، این تب هم خارج شود
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'access' && !e.newValue) {
        setUser(null);
      }
    };

    window.addEventListener('storage', onStorage);

    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const login = (data) => {
    localStorage.setItem('access', data.access);

    localStorage.setItem('refresh', data.refresh);

    localStorage.setItem('user', JSON.stringify(data.user));

    markHasAccount();

    setUser(data.user);
  };

  // خروج عمدی کاربر.
  // اول وضعیت محلی پاک می‌شود (تا کندی سرور کاربر را معطل نکند) و بعد سرور خبر می‌شود.
  // clearHasAccount باید قبل از setUser(null) باشد؛ در غیر این صورت
  // / کاربر را به صفحه‌ی ورود می‌برد، نه لندینگ.
  const logout = async () => {
    const refresh = localStorage.getItem('refresh');

    const deviceHash = localStorage.getItem('device_hash');

    clearHasAccount();

    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
    localStorage.removeItem('device_hash');

    setUser(null);

    if (refresh && deviceHash) {
      logoutUser(refresh, deviceHash).catch(() => {});
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
