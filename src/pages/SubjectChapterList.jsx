import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getChapters } from '../api/examApi';
import ExamListShell, {
  ExamAction,
  ExamCard,
  OpenLink,
  faNum,
  useExamAccess,
} from '../components/ExamListShell';
import { CLASSIFIED_PATH } from '../config/examSubjects';
import ChapterPartList from './ChapterPartList';

const same = (a = '', b = '') => a.split(/\s+/).join(' ').trim() === b.split(/\s+/).join(' ').trim();

/**
 * فصل‌های یک درس.
 *  - اگر درس فقط یک فصل هم‌نام خودش دارد ← مستقیم «آزمون شماره ۱، ۲، ...» آن فصل
 *  - فصلی که حداکثر ۳۰ سؤال دارد ← دکمه‌ی شروع آزمون
 *  - فصلی که بیشتر از ۳۰ سؤال دارد ← لینک به لیست «آزمون شماره ۱، ۲، ...»
 */
export default function SubjectChapterList({ subjectSlug, subjectTitle, description, isPublic = false, children }) {
  const navigate = useNavigate();
  const { user, hasSubscription } = useExamAccess();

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

  const back = { to: CLASSIFIED_PATH, text: '← همه‌ی درس‌ها' };

  // درسی که فصل آن هم‌نام خود درس است
  if (!loading && chapters.length === 1 && same(chapters[0].title, chapters[0].subject_title)) {
    return (
      <ChapterPartList
        chapter={chapters[0]}
        title={title}
        description={description}
        back={back}
        isPublic={isPublic}
      >
        {children}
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
      back={back}
      footer={children}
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
            action={
              manyParts ? (
                <OpenLink to={`${CLASSIFIED_PATH}/${subjectSlug}/${chapter.id}`}>مشاهده آزمون‌ها</OpenLink>
              ) : (
                <ExamAction
                  user={user}
                  hasSubscription={hasSubscription}
                  isEmpty={count === 0}
                  isFree={Boolean(chapter.is_free)}
                  onStart={() => navigate(`/exam/${chapter.id}/1`)}
                />
              )
            }
          />
        );
      })}
    </ExamListShell>
  );
}
