import { getMediaUrl } from '../utils/media';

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

// تصویر هر درس (آیین نامه) در پوشه‌ی media/subject سرور؛ نام فایل = slug درس
// مثال: media/subject/traffic-signs.png
export const SUBJECT_IMAGE_DIR = '/media/subject';
export const SUBJECT_IMAGE_EXT = 'png';

// تصویر هر فصل در پوشه‌ی media/chapter؛ نام فایل = slug فصل (مثال: media/chapter/reg-speed.png)
export const CHAPTER_IMAGE_DIR = '/media/chapter';
export const CHAPTER_IMAGE_EXT = 'png';

// اگر برای درس از پنل ادمین عکس ثبت شده باشد همان؛ وگرنه عکس پوشه‌ی media/subject
export const getSubjectImageUrl = (subject) => {
  if (subject?.image) return getMediaUrl(subject.image);

  return getMediaUrl(`${SUBJECT_IMAGE_DIR}/${subject?.slug}.${SUBJECT_IMAGE_EXT}`);
};

// فهرست آدرس‌های ممکن عکس فصل، به ترتیب اولویت (ImageCard اولی که لود شد را نشان می‌دهد):
//  ۱) فیلد image از API (پنل ادمین: media/chapters/...)
//  ۲) media/chapter/<slug>.png   ۳) media/chapters/<slug>.png
export const getChapterImageCandidates = (chapter) => {
  const list = [];

  if (chapter?.image) list.push(getMediaUrl(chapter.image));

  if (chapter?.slug) {
    list.push(getMediaUrl(`${CHAPTER_IMAGE_DIR}/${chapter.slug}.${CHAPTER_IMAGE_EXT}`));
    list.push(getMediaUrl(`/media/chapters/${chapter.slug}.${CHAPTER_IMAGE_EXT}`));
  }

  return [...new Set(list.filter(Boolean))];
};

// عکس فصل: اگر در پنل ادمین (فیلد image) ثبت شده همان؛ وگرنه عکس پوشه‌ی media/chapter بر اساس slug
export const getChapterImageUrl = (chapter) => {
  if (chapter?.image) return getMediaUrl(chapter.image);

  if (!chapter?.slug) return null;

  return getMediaUrl(`${CHAPTER_IMAGE_DIR}/${chapter.slug}.${CHAPTER_IMAGE_EXT}`);
};
