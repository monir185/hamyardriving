import '../../assets/scss/components/exam/ExamHeader.scss';
import { POINTS_PER_QUESTION } from "../../config/exam";

// برچسب بالای عنوان برای هر نوع آزمون (آزمون معمولی برچسب ندارد)
export const TYPE_BADGE = {
  retry: 'آزمون از پاسخ‌های اشتباه',
  'retry-live': 'آزمون از پاسخ‌های اشتباه',
  search: 'نتایج جستجو',
};

const faNumber = (value) => Number(value).toLocaleString('fa-IR');

/**
 * بخش‌های عنوان آزمون، مثل:
 *   آزمون طبقه بندی شده | بخش اول: علایم راهنمایی و رانندگی
 *   آزمون طبقه بندی شده | ترکیبی از ۸ بخش          (آزمون چندفصلی / نشان‌شده‌ها)
 *   آزمون شماره ۵                                    (آزمون شبیه‌ساز)
 *   آزمون از سوالات نشان‌شده | ترکیبی از ۵ بخش      (آزمون نشان‌شده‌ها)
 */
export function getTitleParts({ type, examInfo, examId }) {
  if (type === 'real') {
    return [`آزمون شماره ${examId || examInfo.chapter || ''}`.trim()];
  }

  if (type === 'search') return [];

  // آزمون سوالات نشان‌شده: به‌جای نام درس («آزمون طبقه بندی شده») همین عنوان نشان داده می‌شود
  if (type === 'bookmark') {
    const bookmarkParts = ['آزمون از سوالات نشان‌شده'];

    if (examInfo.chapterCount > 1) {
      bookmarkParts.push(`ترکیبی از ${faNumber(examInfo.chapterCount)} بخش`);
    } else if (examInfo.chapter) {
      bookmarkParts.push(examInfo.chapter);
    }

    return bookmarkParts;
  }

  const parts = [];

  // اگر سوال‌ها از چند درس باشند، درس مشخصی نشان داده نمی‌شود
  if (examInfo.subjectCount > 1) {
    parts.push('ترکیبی از چند درس');
  } else if (examInfo.subject) {
    parts.push(examInfo.subject);
  }

  // عنوان فصل/بخش فقط وقتی همه‌ی سوال‌ها از یک بخش باشند؛ وگرنه فقط تعداد بخش‌ها
  if (examInfo.chapterCount > 1) {
    parts.push(`ترکیبی از ${faNumber(examInfo.chapterCount)} بخش`);
  } else if (examInfo.chapter) {
    parts.push(examInfo.chapter);
  }

  return parts;
}

export default function ExamHeader({
  type,
  examInfo,
  examId,
  total,
  score,

  correctCount,
}) {
  // نوار امتیاز: نسبت پاسخ‌های درست به کل سوال‌ها (بین ۰ تا ۱۰۰ و بدون NaN)
  const percent =
    total > 0 ? Math.min(100, Math.max(0, Math.round((correctCount / total) * 100))) : 0;

  const badge = TYPE_BADGE[type];

  const parts = getTitleParts({ type, examInfo: examInfo || {}, examId });

  return (
    <div className="exam-header">
      <div className="exam-header-top text-center">
        {badge && <span className="exam-header-badge">{badge}</span>}

        {parts.length > 0 && (
          <span className="exam-header-title">
            {parts.map((part, index) => (
              <span key={part}>
                {index > 0 && <span className="divider"> | </span>}

                {part}
              </span>
            ))}
          </span>
        )}
      </div>

      <div className="exam-progress">
       <span>امتیاز: {'  '}</span> 
        <div
          className="progress-bar"
          role="progressbar"
          aria-label="امتیاز آزمون"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <span>
          {'  '}

          {score} از {total * POINTS_PER_QUESTION}
        </span>
      </div>
    </div>
  );
}
