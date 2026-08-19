export const MEDIA_URL = "http://127.0.0.1:8000";

export const getMediaUrl = (url) => {
    if (!url) return "";

    if (url.startsWith("http")) return url;

    return `${MEDIA_URL}${url}`;
};