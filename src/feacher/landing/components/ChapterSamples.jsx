import { useContext, useEffect, useState } from 'react';

import { getQuestions } from '../../../api/examApi';
import { AuthContext } from '../../../context/AuthContext';
import { getMediaUrl } from '../../../utils/media';

const SAMPLE_COUNT = 10;

/**
 * «نمونه سوال» یک مبحث به‌صورت متن عادی HTML (سوال، گزینه‌ها و پاسخ صحیح)
 * تا گوگل برای جستجوهایی مثل «سوالات حق تقدم آیین نامه» محتوای واقعی ببیند.
 *
 * - فقط برای مهمان نمایش داده می‌شود (کاربر وارد‌شده برای تمرین، پاسخ‌ها را قبل از آزمون نمی‌بیند).
 * - اگر API سوالی برنگرداند (مثلاً فصل رایگان نیست) هیچ چیزی رندر نمی‌شود و صفحه خراب نمی‌شود.
 */
export default function ChapterSamples({ chapterId, chapterTitle }) {
  const { user } = useContext(AuthContext);

  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    if (user) return undefined;

    let cancelled = false;

    getQuestions(chapterId, 1)
      .then((res) => {
        if (cancelled) return;

        const list = Array.isArray(res.data) ? res.data : (res.data?.results ?? []);

        setQuestions(list.slice(0, SAMPLE_COUNT));
      })
      .catch(() => {
        if (!cancelled) setQuestions([]);
      });

    return () => {
      cancelled = true;
    };
  }, [chapterId, user]);

  if (user || questions.length === 0) return null;

  return (
    <div className="chapter-samples">
      <h2>{`نمونه سوال ${chapterTitle} آیین نامه رانندگی با جواب`}</h2>

      <ol className="chapter-samples-list">
        {questions.map((question) => {
          const options = question.options ?? [];

          return (
            <li key={question.id}>
              <h3>{question.title}</h3>

              {question.image && (
                <img
                  src={getMediaUrl(question.image)}
                  alt={question.title}
                  loading="lazy"
                  decoding="async"
                />
              )}

              <ul>
                {options.map((option) => (
                  <li key={option.id} className={option.is_correct ? 'is-correct' : undefined}>
                    {option.text}
                    {option.image && (
                      <img
                        src={getMediaUrl(option.image)}
                        alt={option.text || 'گزینه'}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    {option.is_correct && <strong> (پاسخ صحیح)</strong>}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <p>برای تمرین کامل‌تر، آزمون آنلاین همین مبحث را با نمایش جواب بعد از هر سوال حل کنید.</p>
    </div>
  );
}
