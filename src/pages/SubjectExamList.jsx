import { useEffect, useState } from 'react';

import { getSlugSubjects } from '../api/examApi';
import ExamListShell, { ExamAction, ExamCard, OpenLink, faNum } from '../components/ExamListShell';
import { CLASSIFIED_PATH } from '../config/examSubjects';
import { GRADE_SLUG } from '../config/site';

/**
 * /classified-exam : درس‌های پایه‌ی آیین نامه (علایم راهنمایی و رانندگی، هوشیاری، ...).
 * کلیک روی هر درس ← فصل‌های آن؛ اگر فصل هم‌نام درس باشد ← مستقیم آزمون‌ها.
 */
export default function SubjectExamList({ pageTitle, description, isPublic = false, children }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSlugSubjects(GRADE_SLUG)
      .then((res) => {
        const sorted = [...res.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setSubjects(sorted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <ExamListShell
      pageTitle={pageTitle}
      description={description}
      isPublic={isPublic}
      showGuestHint
      loading={loading}
      empty={subjects.length === 0}
      footer={children}
    >
      {subjects.map((subject) => {
        const count = subject.question_count ?? 0;
        const isDirect = Boolean(subject.direct_chapter);

        const info = [{ key: 'q', text: `${faNum(count)} سوال` }];

        if (!isDirect && subject.chapter_count > 1) {
          info.unshift({ key: 'c', text: `${faNum(subject.chapter_count)} مبحث` });
        }

        return (
          <ExamCard
            key={subject.id}
            title={subject.title}
            info={info}
            action={
              count === 0 ? (
                <ExamAction isEmpty />
              ) : (
                <OpenLink to={`${CLASSIFIED_PATH}/${subject.slug}`}>
                  {isDirect ? 'مشاهده آزمون‌ها' : 'مشاهده مباحث'}
                </OpenLink>
              )
            }
          />
        );
      })}
    </ExamListShell>
  );
}
