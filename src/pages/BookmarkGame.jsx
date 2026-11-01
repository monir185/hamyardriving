import { useLocation } from 'react-router-dom';

import { getBookmarkExam } from '../api/examApi';
import ExamRunner from '../components/Exam/ExamRunner';
import { GRADE_SLUG } from '../config/site';

// آزمون از سوال‌های نشان‌شده‌ی پایه‌ی آیین نامه (همه‌ی درس‌ها)
// state.chapter: شناسه‌ی فصل یا "all" (همه‌ی مباحث)
export default function BookmarkGame() {
  const { chapter = 'all' } = useLocation().state || {};

  return (
    <ExamRunner
      loadQuestions={() => getBookmarkExam(chapter, GRADE_SLUG)}
      examType="bookmark"
    />
  );
}
