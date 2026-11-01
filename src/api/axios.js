import axios from "axios";

const api = axios.create({

   baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/",

});

// آدرس‌هایی که نیاز به توکن ندارند
const publicUrls = [

  "auth/login/",
  "auth/register/",
  "auth/request-otp/",
  "auth/verify-otp/",
  "token/refresh/",

];

// ============================
// Request Interceptor
// ============================

api.interceptors.request.use(

  (config) => {

    const isPublic = publicUrls.some(url =>
      config.url.includes(url)
    );

    if (!isPublic) {

      const token =
        localStorage.getItem("access");

      if (token) {

        config.headers.Authorization =
          `Bearer ${token}`;

      }

    }

    return config;

  },

  (error) => Promise.reject(error)

);

// ============================
// Response Interceptor
// ============================

api.interceptors.response.use(

  (response) => response,

  async (error) => {

    const originalRequest = error.config;

    if (

      error.response?.status === 401 &&

      !originalRequest._retry

    ) {

      originalRequest._retry = true;

      try {

        const refresh =
          localStorage.getItem("refresh");

        const res = await axios.post(

          `${api.defaults.baseURL}token/refresh/`,

          {

            refresh,

          }

        );

        const newAccess =
          res.data.access;

        localStorage.setItem(

          "access",

          newAccess

        );

        originalRequest.headers.Authorization =
          `Bearer ${newAccess}`;

        return api(originalRequest);

      }

      catch {

        localStorage.removeItem("access");

        localStorage.removeItem("refresh");

        localStorage.removeItem("user");

        window.location.href = "/";

      }

    }

    return Promise.reject(error);

  }

);

export default api;