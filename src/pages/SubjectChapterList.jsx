import { useEffect, useState } from 'react';
import { getChapters } from '../api/examApi';
import ExamBackButton from '../components/Exam/ExamBackButton';
import ExamListShell, { ExamCard, faNum } from '../components/ExamListShell';
import { CLASSIFIED_PATH } from '../config/examSubjects';
import ChapterPartList from './ChapterPartList';

const same = (a = '', b = '') => a.split(/\s+/).join(' ').trim() === b.split(/\s+/).join(' ').trim();

/**
 * فصل‌های یک درس.
 *  - اگر درس فقط یک فصل هم‌نام خودش دارد ← مستقیم «آزمون شماره ۱، ۲، ...» آن فصل
 *  - هر فصل یک لینک واقعی به صفحه‌ی خودش دارد (نمونه سوال‌ها + «آزمون شماره ۱، ۲، ...»)
 *    تا گوگل همه‌ی صفحه‌های مبحثی را پیدا و ایندکس کند.
 */
export default function SubjectChapterList({
  subjectSlug,
  subjectTitle,
  description,
  isPublic = false,
  seoContent = null,
  children,
}) {
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getChapters(subjectSlug)
      .then((res) => {
        const sorted = [...res.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setChapters(sorted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [subjectSlug]);

  const title = subjectTitle || chapters[0]?.subject_title || 'آزمون‌ها';

  // دکمه‌ی برگشت مشترک (به‌جای لینک متنی «← همه‌ی درس‌ها»)
  const footer = (
    <>
      {children}
      <ExamBackButton />
    </>
  );

  // درسی که فصل آن هم‌نام خود درس است
  if (!loading && chapters.length === 1 && same(chapters[0].title, chapters[0].subject_title)) {
    return (
      <ChapterPartList
        chapter={chapters[0]}
        title={title}
        description={description}
        isPublic={isPublic}
        seoContent={seoContent}
      >
        {footer}
      </ChapterPartList>
    );
  }

  return (
    <ExamListShell
      pageTitle={title}
      description={description}
      isPublic={isPublic}
      showGuestHint
      loading={loading}
      empty={chapters.length === 0}
      footer={footer}
      seoContent={seoContent}
    >
      {chapters.map((chapter) => {
        const count = chapter.question_count ?? 0;
        const manyParts = (chapter.exam_count ?? 0) > 1;

        const info = [{ key: 'q', text: `${faNum(count)} سوال` }];

        if (manyParts) {
          info.push({ key: 'p', text: `${faNum(chapter.exam_count)} آزمون` });
        }

        return (
          <ExamCard
            key={chapter.id}
            title={chapter.title}
            info={info}
            to={count > 0 ? `${CLASSIFIED_PATH}/${subjectSlug}/${chapter.id}` : undefined}
            soon={count === 0}
          />
        );
      })}
    </ExamListShell>
  );
}
