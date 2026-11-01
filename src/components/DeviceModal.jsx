import { useEffect } from 'react';

import '../assets/scss/components/DeviceModal.scss';

export default function DeviceModal({
  open,
  loading,
  devices,
  title = 'دستگاه‌های فعال',
  onClose,
  onDelete,
}) {
  // بستن مودال با کلید Esc
  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    // کلیک روی پس‌زمینه‌ی تیره، مودال را می‌بندد
    <div className="device-backdrop" onClick={onClose}>
      <div
        className="device-modal glass-card"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ربع دایره‌ی گوشه‌ی مودال با علامت ضربدر */}
        <button
          type="button"
          className="device-modal-close"
          onClick={onClose}
          aria-label="بستن"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="5" y1="5" x2="19" y2="19" />
            <line x1="19" y1="5" x2="5" y2="19" />
          </svg>
        </button>

        <div className="device-modal-body">
          <div className="device-header">
            <h3>{title}</h3>
          </div>

          {loading ? (
            <div className="loading">در حال بارگذاری...</div>
          ) : devices.length === 0 ? (
            <div className="empty">دستگاهی وجود ندارد.</div>
          ) : (
            <div className="device-list">
              {devices.map((device) => (
                <div key={device.id} className="device-item">
                  <div>
                    <h4 className="text-end">{device.device_name}</h4>

                    <p>{device.browser}</p>

                    <p>{device.os}</p>

                    <small>
                      آخرین ورود: {new Date(device.last_seen).toLocaleString('fa-IR')}
                    </small>
                  </div>

                  {onDelete && (
                    <button className="delete-btn" onClick={() => onDelete(device.id)}>
                      حذف
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
