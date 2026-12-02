// آدرس سرور API بدون /api/ (مثلاً https://api.hamyardriving.ir)
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/";

export const MEDIA_URL = new URL(API_URL, window.location.origin).origin;

const LOCAL_HOSTS = ["127.0.0.1", "localhost", "0.0.0.0"];

export const getMediaUrl = (url) => {
    if (!url) return "";

    if (url.startsWith("http")) {
        // آدرس کامل با localhost (مثلاً ذخیره‌شده در دیتابیس) روی گوشی/شبکه‌ی محلی باز نمی‌شود؛
        // هاست را با هاستی که صفحه با آن باز شده عوض کن
        try {
            const parsed = new URL(url);

            if (
                LOCAL_HOSTS.includes(parsed.hostname) &&
                !LOCAL_HOSTS.includes(window.location.hostname)
            ) {
                parsed.hostname = window.location.hostname;

                return parsed.toString();
            }
        } catch {
            /* آدرس نامعتبر: همان را برگردان */
        }

        return url;
    }

    return `${MEDIA_URL}${url}`;
};