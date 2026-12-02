import { useId, useState } from 'react';
import { FiAlertCircle, FiEye, FiEyeOff } from 'react-icons/fi';

/**
 * فیلد فرم با برچسب، آیکن، نمایش/پنهان کردن رمز و پیام خطا در جریان صفحه.
 * بقیه‌ی props (value، onChange، name، placeholder ...) مستقیم به input می‌رسند.
 */
export default function Field({
  label,
  icon: Icon,
  error,
  hint,
  type = 'text',
  className = '',
  locked = false,
  children,
  ...inputProps
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  const isPassword = type === 'password';
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={`ax-field ${error ? 'has-error' : ''} ${locked ? 'is-locked' : ''} ${className}`}>
      {label && (
        <label htmlFor={id} className="ax-label">
          {label}
        </label>
      )}

      <div className={`ax-control ${Icon ? 'has-icon' : ''} ${isPassword ? 'has-toggle' : ''}`}>
        {Icon && <Icon className="ax-control__icon" aria-hidden="true" />}

        <input
          id={id}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          {...inputProps}
        />

        {isPassword && (
          <button
            type="button"
            className="ax-control__toggle"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? 'پنهان کردن رمز' : 'نمایش رمز'}
          >
            {visible ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>

      {error ? (
        <p id={`${id}-error`} className="ax-error" role="alert">
          <FiAlertCircle aria-hidden="true" /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="ax-hint">
          {hint}
        </p>
      ) : null}

      {children}
    </div>
  );
}
