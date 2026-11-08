import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiClock, FiHelpCircle } from 'react-icons/fi';

import { getChapters } from '../api/examApi';
import ExamListShell, {
  ExamCard,
  faNum,
  useExamAccess,
  useExamAction,
} from '../components/ExamListShell';

import '../assets/scss/pages/RealExamList.scss';

export default function ChapterExamList({
  subjectSlug,
  variant,
  pageTitle,
  description,
  isPublic = false,
  children,
}) {
  const navigate = useNavigate();
  const { user, hasSubscription } = useExamAccess();
  const getAction = useExamAction({ user, hasSubscription });

  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  const isReal = variant === 'real';

  useEffect(() => {
    getChapters(subjectSlug)
      .then((res) => {
        const sorted = [...res.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setChapters(sorted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [subjectSlug]);

  const openChapter = (chapter, index) => {
    // آزمون شماره N = N‌امین فصل درس «آزمون واقعی»
    navigate(isReal ? `/real-exam/${index + 1}` : `/exam/${chapter.id}`);
  };

  return (
    <ExamListShell
      pageTitle={pageTitle}
      description={description}
      isPublic={isPublic}
      showGuestHint
      guestHint="آزمون اول بدون ورود قابل اجراست؛ برای بقیه‌ی آزمون‌ها وارد سایت شوید"
      loading={loading}
      empty={chapters.length === 0}
      footer={children}
    >
      {chapters.map((chapter, index) => {
        const count = chapter.question_count ?? 0;

        const info = [];
        if (isReal) info.push({ key: 'time', icon: <FiClock />, text: '۲۰ دقیقه' });
        info.push({ key: 'count', icon: <FiHelpCircle />, text: `${faNum(count)} سوال` });

        return (
          <ExamCard
            key={chapter.id}
            title={chapter.title}
            info={info}
            act={getAction({
              isFree: index === 0,
              isEmpty: count === 0,
              onStart: () => openChapter(chapter, index),
            })}
          />
        );
      })}
    </ExamListShell>
  );
}