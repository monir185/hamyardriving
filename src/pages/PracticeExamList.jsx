import { CLASSIFIED_SUBJECT_SLUG } from '../config/examSubjects';
import ChapterExamList from './ChapterExamList';

// آزمون‌های آموزشی: فصل‌های درس «آزمون طبقه بندی شده»
export default function PracticeExamList() {
  return (
    <ChapterExamList
      subjectSlug={CLASSIFIED_SUBJECT_SLUG}
      variant="practice"
      pageTitle="آزمون‌های طبقه‌بندی‌شده آیین نامه"
      description="سوالات آیین نامه به تفکیک هر مبحث. بعد از پاسخ به هر سوال، جواب صحیح  نمایش داده می‌شود."
    />
  );
}
