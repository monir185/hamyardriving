import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/',
});

// آدرس‌هایی که نیاز به توکن ندارند
const publicUrls = [
  'auth/login/',
  'auth/register/',
  'auth/request-otp/',
  'auth/verify-otp/',
  'token/refresh/',
];

const isPublicUrl = (url = '') => publicUrls.some((p) => url.includes(p));

// ============================
// Request Interceptor
// ============================

api.interceptors.request.use(
  (config) => {
    if (!isPublicUrl(config.url)) {
      const token = localStorage.getItem('access');

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },

  (error) => Promise.reject(error),
);

// ============================
// Response Interceptor
// ============================

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // خطای ۴۰۱ آدرس‌های عمومی (مثل رمز اشتباه در ورود) نباید refresh و ریلود صفحه راه بیندازد
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isPublicUrl(originalRequest.url)
    ) {
      originalRequest._retry = true;

      try {
        const refresh = localStorage.getItem('refresh');

        const res = await axios.post(`${api.defaults.baseURL}token/refresh/`, {
          refresh,
        });

        const newAccess = res.data.access;

        localStorage.setItem('access', newAccess);

        originalRequest.headers.Authorization = `Bearer ${newAccess}`;

        return api(originalRequest);
      } catch {
        // نشست منقضی شده (غیرارادی): has_account عمداً پاک نمی‌شود،
        // پس / کاربر را به صفحه‌ی ورود می‌برد
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        localStorage.removeItem('user');

        window.location.href = '/';
      }
    }

    return Promise.reject(error);
  },
);

export default api;
