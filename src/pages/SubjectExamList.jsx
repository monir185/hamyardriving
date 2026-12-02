import { useContext, useEffect, useState } from 'react';

import { getSlugSubjects } from '../api/examApi';
import ExamListShell from '../components/ExamListShell';
import ImageCard from '../components/ImageCard';
import { CLASSIFIED_PATH, getSubjectImageUrl } from '../config/examSubjects';
import { GRADE_SLUG } from '../config/site';
import { AuthContext } from '../context/AuthContext';

/**
 * /classified-exam : درس‌های پایه‌ی آیین نامه (علایم، قوانین و مقررات، رانندگی ایمن، ...).
 * هر درس با عکس مخصوص خودش و عنوان زیر عکس نمایش داده می‌شود.
 * کلیک روی هر درس ← فصل‌های آن؛ اگر فصل هم‌نام درس باشد ← مستقیم آزمون‌ها.
 */
export default function SubjectExamList({ pageTitle, description, isPublic = false, seoContent = null, children }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);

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
      // دکمه‌ی بازگشت همیشه به صفحه‌ی اصلی (کاربر: /home ، مهمان: /)
      backTo={user ? '/home' : '/'}
      loading={loading}
      empty={subjects.length === 0}
      gridClassName="image-grid"
      footer={children}
      seoContent={seoContent}
    >
      {subjects.map((subject) => {
        const count = subject.question_count ?? 0;

        return (
          <ImageCard
            key={subject.id}
            title={subject.title}
            src={getSubjectImageUrl(subject)}
            to={`${CLASSIFIED_PATH}/${subject.slug}`}
            soon={count === 0}
          />
        );
      })}
    </ExamListShell>
  );
}
