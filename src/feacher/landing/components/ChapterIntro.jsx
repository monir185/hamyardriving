import { useContext } from 'react';

import { AuthContext } from '../../../context/AuthContext';
import { FREE_MODE, FREE_WORD } from '../../../config/site';

const faNum = (value) => Number(value || 0).toLocaleString('fa-IR');

/**
 * متن ثابت و قابل‌خواندن صفحه‌ی هر مبحث (برای کاربر و گوگل).
 *
 * - اگر برای فصل از پنل ادمین «intro» نوشته شده باشد همان نمایش داده می‌شود.
 * - وگرنه از عنوان درس/فصل و تعداد سؤال و آزمون یک توضیح ساخته می‌شود.
 * - هیچ سؤال یا پاسخی نشان داده نمی‌شود؛ نتیجه فقط بعد از پایان آزمون دیده می‌شود.
 * - فقط برای مهمان نمایش داده می‌شود (مثل قبل).
 */
export default function ChapterIntro({ chapter }) {
  const { user } = useContext(AuthContext);

  if (user || !chapter) return null;

  const title = chapter.title;
  const subject = chapter.subject_title;
  const questions = chapter.question_count ?? 0;
  const exams = chapter.exam_count ?? 0;
  const size = chapter.exam_size || 30;

  const sameAsSubject = subject && subject.trim() === title.trim();

  return (
    <div className="chapter-intro">
      <h2>{`آزمون ${FREE_WORD}${title} آیین نامه رانندگی`}</h2>

      {chapter.intro ? (
        <p>{chapter.intro}</p>
      ) : (
        <p>
          {`در این بخش سوالات مبحث «${title}»${
            sameAsSubject ? '' : ` از درس «${subject}»`
          } آیین نامه رانندگی پایه سوم به‌صورت آزمون آنلاین قرار گرفته است. این مبحث بر اساس سرفصل‌های کتاب آیین نامه طبقه‌بندی شده تا بتوانید هر موضوع را جداگانه و مرحله‌به‌مرحله یاد بگیرید.`}
        </p>
      )}

      {questions > 0 && (
        <p>
          {`این مبحث شامل ${faNum(questions)} سوال چهارگزینه‌ای است که در ${faNum(exams)} آزمون (هر آزمون حداکثر ${faNum(size)} سوال) ارائه شده‌اند. در آزمون آموزشی، بعد از پاسخ به هر سوال پاسخ صحیح نمایش داده می‌شود و در پایان آزمون می‌توانید نتیجه و سوال‌های اشتباه خود را مرور کنید.`}
        </p>
      )}

      <p>
        {FREE_MODE
          ? 'فعلاً تمام آزمون‌ها رایگان است؛ آزمون شماره ۱ را بدون ثبت‌نام شروع کنید و برای بقیه‌ی آزمون‌ها وارد حساب کاربری خود شوید.'
          : 'آزمون شماره ۱ را بدون ثبت‌نام شروع کنید؛ برای بقیه‌ی آزمون‌ها ورود و اشتراک لازم است.'}
      </p>
    </div>
  );
}
