import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiClock } from 'react-icons/fi';

import { getRealExams } from '../api/examApi';
import ExamListShell, {
  ExamCard,
  faNum,
  useExamAccess,
  useExamAction,
} from '../components/ExamListShell';

/**
 * آزمون شبیه‌ساز آزمون اصلی.
 * همه‌ی سؤال‌های پایه به ترتیب id، ۳۰ تا ۳۰ تا: آزمون ۱ = سؤال‌های ۱ تا ۳۰، آزمون ۲ = ۳۱ تا ۶۰ و ...
 * بدون توجه به درس و فصل. فقط آزمون شماره ۱ رایگان است.
 */
export default function RealExamList({ pageTitle, description, isPublic = false, seoContent = null, children }) {
  const navigate = useNavigate();
  const { user, hasSubscription } = useExamAccess();
  const getAction = useExamAction({ user, hasSubscription });

  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRealExams()
      .then((res) => setExams(res.data))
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
      empty={exams.length === 0}
      footer={children}
      seoContent={seoContent}
    >
      {exams.map((exam) => (
        <ExamCard
          key={exam.id}
          title={`آزمون شماره ${faNum(exam.id)}`}
          info={[
            { key: 't', icon: <FiClock />, text: '۲۰ دقیقه' },
            { key: 'q', text: `${faNum(exam.question_count)} سوال` },
          ]}
          act={getAction({
            isFree: exam.id === 1,
            isEmpty: exam.question_count === 0,
            onStart: () => navigate(`/real-exam/${exam.id}`),
          })}
        />
      ))}
    </ExamListShell>
  );
}
