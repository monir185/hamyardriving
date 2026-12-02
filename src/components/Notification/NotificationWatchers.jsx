import { useEffect, useRef } from "react";

// import { getSubscription } from "../../api/examApi"; // دوره‌ی رایگان: کامنت
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";

// const DAY_MS = 24 * 60 * 60 * 1000;
// const WARN_DAYS = 3;

/**
 * هشدار قطع/وصل شدن اینترنت.
 * پیام «قطع شد» تا وقتی اینترنت برنگشته می‌ماند (duration: 0) و بعد از
 * برگشت، خودکار برداشته می‌شود و پیام «برقرار شد» نشان داده می‌شود.
 * باید داخل NotificationProvider باشد.
 */
export function ConnectionWatcher() {

    const notification = useNotification();
    const offlineIdRef = useRef(null);

    useEffect(() => {

        if (!notification) return;

        const showOffline = () => {

            if (offlineIdRef.current) return;

            offlineIdRef.current = notification.notify({
                type: "warning",
                title: "آفلاین",
                message: "اتصال اینترنت قطع شد؛ برخی بخش‌ها ممکن است کار نکنند",
                duration: 0,
            });

        };

        const showOnline = () => {

            if (!offlineIdRef.current) return;

            notification.remove(offlineIdRef.current);
            offlineIdRef.current = null;

            notification.info("اتصال اینترنت برقرار شد");

        };

        if (!navigator.onLine) showOffline();

        window.addEventListener("offline", showOffline);
        window.addEventListener("online", showOnline);

        return () => {
            window.removeEventListener("offline", showOffline);
            window.removeEventListener("online", showOnline);
        };

    }, [notification]);

    return null;

}

// دوره‌ی رایگان: هشدار پایان اشتراک فعلاً کامنت شده است
// /**
//  * وقتی کاربر لاگین است و کمتر از ۳ روز به پایان اشتراکش مانده، هشدار می‌دهد.
//  * اشتراک دائمی هشدار ندارد. برای اینکه هر بار صفحه باز می‌شود اذیت نکند،
//  * حداکثر روزی یک‌بار نشان داده می‌شود. باید داخل AuthProvider و
//  * NotificationProvider باشد.
//  */
// export function SubscriptionExpiryWatcher() {
//
//     const { user } = useAuth();
//     const notification = useNotification();
//
//     useEffect(() => {
//
//         if (!user || !notification) return;
//
//         const today = new Date().toDateString();
//
//         if (localStorage.getItem("sub_expiry_notice_day") === today) return;
//
//         let cancelled = false;
//
//         getSubscription(user.id)
//             .then((res) => {
//
//                 if (cancelled) return;
//
//                 const sub = res.data;
//
//                 if (!sub?.active || sub.permanent || !sub.expire) return;
//
//                 const daysLeft = Math.ceil(
//                     (new Date(sub.expire).getTime() - Date.now()) / DAY_MS
//                 );
//
//                 if (daysLeft > 0 && daysLeft <= WARN_DAYS) {
//
//                     localStorage.setItem("sub_expiry_notice_day", today);
//
//                     notification.notify({
//                         type: "warning",
//                         title: "اشتراک",
//                         message: `اشتراک شما تا ${daysLeft} روز دیگر تمام می‌شود`,
//                         duration: 7000,
//                     });
//
//                 }
//
//             })
//             .catch(() => {});
//
//         return () => {
//             cancelled = true;
//         };
//
//         // فقط با تغییر کاربر (ورود/خروج) دوباره چک شود
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [user?.id]);
//
//     return null;
//
// }
