import { Helmet } from 'react-helmet-async';

// صفحه‌های خصوصی (ورود، ثبت‌نام، پنل کاربر و آزمون‌ها) نباید ایندکس شوند.
export default function NoIndex() {
  return (
    <Helmet>
      <meta name="robots" content="noindex,nofollow" />
    </Helmet>
  );
}
