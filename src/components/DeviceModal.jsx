import '../assets/scss/DeviceModal.scss';

export default function DeviceModal({
  open,
  loading,
  devices,
  title = 'دستگاه‌های فعال',
  onClose,
  onDelete,
}) {
  if (!open) return null;

  return (
    <div className="device-backdrop">
      <div className="device-modal glass-card">
        <div className="device-header">
          <div>
          <h3>{title}</h3>
          </div>
<div className='btn-close-container'>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
          </div>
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
                  <h4 className='text-end'>{device.device_name}</h4>

                  <p>{device.browser}</p>

                  <p>{device.os}</p>

                  <small>آخرین ورود: {new Date(device.last_seen).toLocaleString('fa-IR')}</small>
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
  );
}
