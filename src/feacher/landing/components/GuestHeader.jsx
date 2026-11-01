import { useContext } from 'react';

import { AuthContext } from '../../../context/AuthContext';

import LandingHeader from './LandingHeader';

// منوی بالای صفحه‌های عمومی؛ فقط وقتی کاربر وارد نشده نمایش داده می‌شود
// (کاربر وارد‌شده منوی پایین برنامه را دارد).
export default function GuestHeader() {
  const { user } = useContext(AuthContext);

  return user ? null : <LandingHeader />;
}
