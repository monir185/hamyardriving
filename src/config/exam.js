// ثابت‌های آزمون؛ باید با مقدارهای settings بک‌اند یکی باشند
// (EXAM_SCORE_PER_QUESTION, REAL_EXAM_QUESTIONS_PER_EXAM, REAL_EXAM_PASS_SCORE,
//  EXAM_PRACTICE_PASS_PERCENT). بعد از ذخیره‌ی نتیجه، مقدار نهایی قبولی همیشه
// از پاسخ سرور خوانده می‌شود و این ثابت‌ها فقط برای نمایش پیش از ذخیره‌اند.

// امتیاز هر سؤال؛ کل امتیاز آزمون = تعداد سؤال × این مقدار (مثلاً ۳۰ سؤال → ۳۰۰)
export const POINTS_PER_QUESTION = 10;

// آزمون شبیه‌ساز نهایی
export const REAL_EXAM_QUESTIONS = 30;
export const REAL_EXAM_PASS_SCORE = 270;
export const REAL_EXAM_SECONDS = 20 * 60;

// آزمون‌های آموزشی/نشان‌شده/اشتباهات: حداقل درصد قبولی
export const PRACTICE_PASS_PERCENT = 70;
