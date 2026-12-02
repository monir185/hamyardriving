import { useEffect } from "react";
import useNotification from "../../hooks/useNotification";
import "../../assets/scss/components/NotificationList.scss";

const ICONS = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
};

function NotificationItem({ item, onClose }) {

    // بستن خودکار بعد از duration (اگر 0 باشد، تا کلیک کاربر می‌ماند)
    useEffect(() => {

        if (!item.duration) return;

        const timer = setTimeout(() => {
            onClose(item.id);
        }, item.duration);

        return () => clearTimeout(timer);

    }, [item.id, item.duration, onClose]);

    return (

        <div className={`app-toast app-toast--${item.type}`}>

            <span className="app-toast-icon">
                {ICONS[item.type] || ICONS.info}
            </span>

            <div className="app-toast-body">

                {item.title && (
                    <strong className="app-toast-title">{item.title}</strong>
                )}

                {item.message && (
                    <p className="app-toast-message">{item.message}</p>
                )}

            </div>

            <button
                type="button"
                className="app-toast-close"
                onClick={() => onClose(item.id)}
                aria-label="بستن"
            >
                ×
            </button>

        </div>

    );

}

export default function NotificationList() {

    const context = useNotification();

    // اگر NotificationProvider هنوز provide نشده، چیزی رندر نکن
    if (!context) return null;

    const { notifications, remove } = context;

    if (!notifications.length) return null;

    return (

        <div className="app-toast-container">

            {notifications.map((item) => (
                <NotificationItem
                    key={item.id}
                    item={item}
                    onClose={remove}
                />
            ))}

        </div>

    );

}
