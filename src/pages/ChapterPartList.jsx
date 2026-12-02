import { useNavigate } from 'react-router-dom';

import ExamListShell, {
  ExamCard,
  faNum,
  useExamAccess,
  useExamAction,
} from '../components/ExamListShell';

/**
 * «آزمون شماره ۱، ۲، ...» یک فصل؛ هر ۳۰ سؤال یک آزمون.
 * فصلی که حداکثر ۳۰ سؤال دارد فقط یک آزمون دارد.
 *
 * - chapter : پاسخ API فصل (id, title, question_count, exam_count, exam_size, is_free)
 * - title   : عنوان صفحه
 * - back    : { to, text } لینک بازگشت
 */
export default function ChapterPartList({
  chapter,
  title,
  description,
  back,
  backTo,
  image,
  isPublic = false,
  seoContent = null,
  children,
}) {
  const navigate = useNavigate();
  const { user, hasSubscription } = useExamAccess();
  const getAction = useExamAction({ user, hasSubscription });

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
      backTo={backTo}
      headerImage={image}
      footer={children}
      seoContent={seoContent}
    >
      {Array.from({ length: parts }, (_, index) => {
        const part = index + 1;
        const inPart = Math.min(size, count - index * size);

        return (
          <ExamCard
            key={part}
            title={`آزمون شماره ${faNum(part)}`}
            info={[{ key: 'q', text: `${faNum(inPart)} سوال` }]}
            act={getAction({
              isFree: Boolean(chapter.is_free) && part === 1,
              onStart: () => navigate(`/exam/${chapter.id}/${part}`),
            })}
          />
        );
      })}
    </ExamListShell>
  );
}
