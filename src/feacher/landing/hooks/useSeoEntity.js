import { useEffect, useState } from 'react';

/**
 * دریافت پایه/درس همراه فیلدهای سئو از بک‌اند.
 *
 * fetcher : تابعی مثل getGrade یا getSubject که slug می‌گیرد
 * slug    : slug موجودیت
 *
 * خروجی:  { status: 'loading' | 'ok' | 'notfound' | 'error', data }
 *  - notfound : ۴۰۴ (slug اشتباه یا is_index=False)
 *  - error    : خطای شبکه/سرور (صفحه «پیدا نشد» نشان داده نمی‌شود)
 */
export default function useSeoEntity(fetcher, slug) {
  const [state, setState] = useState({ slug: null, status: 'loading', data: null });

  useEffect(() => {
    let cancelled = false;

    fetcher(slug)
      .then((res) => {
        if (!cancelled) setState({ slug, status: 'ok', data: res.data });
      })
      .catch((error) => {
        if (cancelled) return;

        const status = error.response?.status === 404 ? 'notfound' : 'error';

        setState({ slug, status, data: null });
      });

    return () => {
      cancelled = true;
    };
  }, [fetcher, slug]);

  // تا وقتی پاسخ slug فعلی نیامده، «loading» (جلوگیری از نمایش داده‌ی slug قبلی)
  if (state.slug !== slug) return { status: 'loading', data: null };

  return { status: state.status, data: state.data };
}
