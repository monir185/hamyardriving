// مسیرهای صفحه‌های عمومی در فرانت (نه slug درس در بک‌اند)
//
//  /classified-exam                       ← لیست درس‌های پایه‌ی آیین نامه
//  /classified-exam/<slug درس>            ← فصل‌های درس (یا مستقیم آزمون‌ها اگر فصل هم‌نام درس است)
//  /classified-exam/<slug درس>/<id فصل>   ← «آزمون شماره ۱، ۲، ...» آن فصل (هر ۳۰ سؤال یک آزمون)
//  /exam/<id فصل>/<شماره آزمون>           ← اجرای آزمون
//  /real-exam                             ← آزمون‌های شبیه‌ساز (همه‌ی سؤال‌ها به ترتیب id، ۳۰ تا ۳۰ تا)
//  /real-exam/<N>                         ← اجرای آزمون شماره N
export const CLASSIFIED_SUBJECT_SLUG = 'classified-exam';
export const REAL_SUBJECT_SLUG = 'real-exam';

export const CLASSIFIED_PATH = `/${CLASSIFIED_SUBJECT_SLUG}`;
export const REAL_PATH = `/${REAL_SUBJECT_SLUG}`;
