import { useLocation, useParams } from 'react-router-dom';

import { getResultQuestions } from '../api/examApi';
import ExamRunner from '../components/Exam/ExamRunner';

// فقط این نوع‌ها در حالت «آزمون مجدد» مجاز هستند (برای ذخیره‌ی نتیجه در بک‌اند)
const ALLOWED_TYPES = ['learning', 'bookmark', 'retry'];

// آزمون مجدد با دقیقاً همان سوال‌های یک نتیجه‌ی ذخیره‌شده
export default function RetakeResultExam() {
  const { resultId } = useParams();

  const { state } = useLocation();

  const examType = ALLOWED_TYPES.includes(state?.examType) ? state.examType : 'learning';

  return (
    <ExamRunner
      key={resultId}
      loadQuestions={() => getResultQuestions(resultId)}
      examType={examType}
    />
  );
}
