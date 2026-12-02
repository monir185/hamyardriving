# بروزرسانی ظاهر همیار رانندگی

شامل: بازطراحی **ورود / ثبت‌نام / بازیابی رمز / پروفایل**، صفحه‌ی **درباره ما** (عمومی، با بخش سفارش آزمون برای آموزشگاه‌ها) و لینک آن در منوی landing.

## نصب
محتوای این پوشه را روی پروژه‌ی `hamyar-drive` کپی کن (فایل‌های هم‌نام جایگزین می‌شوند). پکیج جدیدی لازم نیست.

### فایل‌های جدید
- `src/components/auth/AuthShell.jsx`  (قاب مشترک، نوار مراحل، نمایش قدرت رمز)
- `src/components/auth/Field.jsx`      (فیلد با آیکن، نمایش/پنهان رمز و پیام خطا)
- `src/utils/digits.js`                (تبدیل ارقام فارسی به انگلیسی)

### فایل‌های بازنویسی‌شده (منطق و API تغییری نکرده؛ ظاهر عوض شده)
> اگر این صفحه‌ها را از زمان ارسال zip به من تغییر داده‌ای، قبل از جایگزینی نسخه‌ی خودت را نگه دار و تغییرهایت را دستی منتقل کن.
- `src/pages/Login.jsx`، `RequestOtp.jsx`، `VerifyOtp.jsx`، `Register.jsx`، `resetPassword.jsx`
- `src/feacher/auth/pages/ProfilePage.jsx`
- `src/pages/AboutPage.jsx`
- `src/assets/scss/pages/auth.scss`، `ProfilePage.scss`، `about.scss`

### چهار تغییر کوچک (دستی؛ این فایل‌ها عمداً در بسته نیستند تا نسخه‌ی خودت را بازنویسی نکنند)

**۱) `src/App.jsx`** — مسیر `/about` عمومی شود. این بلوک را (داخل `ProtectedRoute` + `MainLayout`) پاک کن:
```jsx
<Route
  path="/about"
  element={
    <ProtectedRoute>
      <AboutPage />
    </ProtectedRoute>
  }
/>
```
و این خط را داخل `<Route element={<PublicLayout />}>` اضافه کن:
```jsx
<Route path="/about" element={<AboutPage />} />
```

**۲) `src/feacher/landing/components/LandingHeader.jsx`** — بعد از `<li>` «آزمون شبیه‌ساز»:
```jsx
<li>
  <NavLink to="/about" className={linkClass} onClick={closeMenu}>
    درباره ما
  </NavLink>
</li>
```

**۳) `scripts/prerender.mjs`** — در `collectRoutes` به لیست اولیه‌ی مسیرها اضافه کن (برای prerender و sitemap):
```js
{ path: '/about', lastmod: null },
```

**۴) (اختیاری) `src/assets/scss/abstracts/_variables.scss`** — `$radius: 8px;` را `12px` کن (گوشه‌های گردتر).

## بعد از نصب
1. `npm run dev` و صفحه‌های `/login`، `/requestOtp`، `/register`، `/profile`، `/about` را ببین (یک‌بار هم بدون ورود و یک‌بار با ورود).
2. `npm run build:seo` ← `/about` هم prerender و در `sitemap.xml` ثبت می‌شود.

## نکته‌ها
- شماره‌ی تماس بخش سفارش آموزشگاه‌ها (`09306871800`) بالای `AboutPage.jsx` در `CONTACT_PHONE` است.
- «همیار درس» در صفحه‌ی درباره دیگر لینک ندارد (قبلاً به «/» می‌رفت که صفحه‌ی خود همیار رانندگی است). آدرس واقعی را داشتی، همان‌جا لینک کن.
- در صفحه‌ی پروفایل «تغییر رمز» حالا فرم درجا با رمز فعلی + رمز جدید است؛ قبلاً دکمه به `/reset-password` می‌رفت که بدون کد تأیید کار نمی‌کرد.
