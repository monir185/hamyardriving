import { FiClock } from 'react-icons/fi';

import '../../assets/scss/components/exam/ExamTimer.scss';

// زمان‌سنج آزمون شبیه‌ساز (جای دکمه‌ی بوکمارک)؛ در یک دقیقه‌ی آخر قرمز و چشمک‌زن می‌شود
export default function ExamTimer({ label, critical = false }) {
  return (
    <div
      className={`exam-timer-box ${critical ? 'exam-timer-box--critical' : ''}`}
      role="timer"
      aria-label="زمان باقی‌مانده"
      title="زمان باقی‌مانده"
    >
      ⏱

      <span>{label}</span>
    </div>
  );
}
