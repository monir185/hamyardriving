import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import { SITE_NAME } from '../config/site';

// آدرس اشتباه یا صفحه‌ی غیرفعال (noindex)
export default function NotFound() {
  return (
    <main className="container py-5 text-center">
      <Helmet>
        <title>صفحه پیدا نشد | {SITE_NAME}</title>

        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <h1 className="mb-3">صفحه‌ی مورد نظر پیدا نشد</h1>

      <Link to="/" className="btn btn-primary">
        بازگشت به صفحه اصلی
      </Link>
    </main>
  );
}
