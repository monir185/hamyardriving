// آدرس سرور API بدون /api/ (مثلاً https://api.hamyardriving.ir)
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/";

export const MEDIA_URL = new URL(API_URL, window.location.origin).origin;

export const getMediaUrl = (url) => {
    if (!url) return "";

    if (url.startsWith("http")) return url;

    return `${MEDIA_URL}${url}`;
};