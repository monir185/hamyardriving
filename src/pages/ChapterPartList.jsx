import { useNavigate } from 'react-router-dom';

import ExamListShell, { ExamAction, ExamCard, faNum, useExamAccess } from '../components/ExamListShell';

/**
 * «آزمون شماره ۱، ۲، ...» یک فصل؛ هر ۳۰ سؤال یک آزمون.
 * فصلی که حداکثر ۳۰ سؤال دارد فقط یک آزمون دارد.
 *
 * - chapter : پاسخ API فصل (id, title, question_count, exam_count, exam_size, is_free)
 * - title   : عنوان صفحه
 * - back    : { to, text } لینک بازگشت
 */
export default function ChapterPartList({ chapter, title, description, back, isPublic = false, children }) {
  const navigate = useNavigate();
  const { user, hasSubscription } = useExamAccess();

  const count = chapter?.question_count ?? 0;
  const size = chapter?.exam_size || 30;
  const parts = chapter?.exam_count ?? 0;

  return (
    <ExamListShell
      pageTitle={title}
      description={description}
      isPublic={isPublic}
      showGuestHint
      empty={parts === 0}
      back={back}
      footer={children}
    >
      {Array.from({ length: parts }, (_, index) => {
        const part = index + 1;
        const inPart = Math.min(size, count - index * size);

        return (
          <ExamCard
            key={part}
            title={`آزمون شماره ${faNum(part)}`}
            info={[{ key: 'q', text: `${faNum(inPart)} سوال` }]}
            action={
              <ExamAction
                user={user}
                hasSubscription={hasSubscription}
                isFree={Boolean(chapter.is_free) && part === 1}
                onStart={() => navigate(`/exam/${chapter.id}/${part}`)}
              />
            }
          />
        );
      })}
    </ExamListShell>
  );
}
