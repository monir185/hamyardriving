import { FiDownload } from 'react-icons/fi';

import useInstallApp from '../hooks/useInstallApp';

/**
 * دکمه‌ی «دانلود اپلیکیشن»؛ اپلیکیشن برای موبایل است، پس فقط روی موبایل و تا وقتی اپ
 * نصب نشده نمایش داده می‌شود (روی کامپیوتر و بعد از نصب نشان داده نمی‌شود).
 * هر جا لازم است مستقیم استفاده شود: <InstallAppButton />
 */
export default function InstallAppButton({ className = 'primary-btn' }) {
  const { visible, downloadUrl, install } = useInstallApp();

  if (!visible) return null;

  if (downloadUrl) {
    return (
      <a href={downloadUrl} className={className} target="_blank" rel="noopener noreferrer">
        <FiDownload />
        دانلود اپلیکیشن
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={install}>
      <FiDownload />
      دانلود اپلیکیشن
    </button>
  );
}
