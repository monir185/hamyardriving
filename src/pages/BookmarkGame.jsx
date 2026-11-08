import { useLocation } from 'react-router-dom';

import { getBookmarkExam } from '../api/examApi';
import ExamRunner from '../components/Exam/ExamRunner';
import { GRADE_SLUG } from '../config/site';

// آزمون از سوال‌های نشان‌شده‌ی پایه‌ی آیین نامه (همه‌ی درس‌ها)
// state.chapter    : شناسه‌ی فصل یا "all" (همه‌ی فصل‌ها)
// state.subjectSlug: slug درس انتخاب‌شده؛ پیش‌فرض کل پایه (همه‌ی مباحث)
export default function BookmarkGame() {
  const { chapter = 'all', subjectSlug = GRADE_SLUG } = useLocation().state || {};

  return (
    <ExamRunner
      loadQuestions={() => getBookmarkExam(chapter, subjectSlug)}
      examType="bookmark"
    />
  );
}
