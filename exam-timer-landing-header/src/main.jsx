import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "./assets/scss/base/global.scss";

import App from "./App";


import AuthProvider from "./context/AuthContext";
import { SubjectProvider } from "./context/SubjectContext";
import { NotificationProvider } from "./context/NotificationContext";
import NotificationList from "./components/Notification/NotificationList";
import { HelmetProvider } from "react-helmet-async";
import { registerSW } from "virtual:pwa-register";
import { initInstallPrompt } from "./utils/installPrompt";

registerSW({
  immediate: true,
});

// رویداد نصب اپلیکیشن (PWA) را از همان ابتدا نگه می‌داریم
initInstallPrompt();

ReactDOM.createRoot(
  document.getElementById("root")
).render(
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
  </React.StrictMode>
);
