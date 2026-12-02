import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
// بوت‌استرپ‌آیکونز حذف شد (فقط دو فلش در Results.jsx داشت و فونت/CSS سنگینش روی همه‌ی صفحه‌ها بارگذاری می‌شد)
import './assets/scss/base/global.scss';
import './assets/scss/components/SweetAlert.scss';
// استایل‌های بازنویسی (قبلاً overrides.scss) به SCSS هر صفحه منتقل شدند؛ موارد مشترک در base/global.scss
import App from './App';

import AuthProvider from './context/AuthContext';
import { SubjectProvider } from './context/SubjectContext';
import { NotificationProvider } from './context/NotificationContext';
import NotificationList from './components/Notification/NotificationList';
import { HelmetProvider } from 'react-helmet-async';
import { registerSW } from 'virtual:pwa-register';
import { initInstallPrompt } from './utils/installPrompt';
import mountApp from './utils/mountApp';

registerSW({
  immediate: true,
});

// رویداد نصب اپلیکیشن (PWA) را از همان ابتدا نگه می‌داریم
initInstallPrompt();

// صفحه‌ی prerender شده تا آماده‌شدن برنامه روی صفحه می‌ماند (جزئیات: utils/mountApp.js)
mountApp(
  document.getElementById('root'),
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        {/* NotificationProvider بیرون از AuthProvider است تا پیام‌ها
          (مثل قطع/وصل شدن اینترنت) حتی قبل از لاگین هم کار کنند */}
        <NotificationProvider>
          <AuthProvider>
            <SubjectProvider>
              <App />
            </SubjectProvider>
          </AuthProvider>

          <NotificationList />
        </NotificationProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
);
