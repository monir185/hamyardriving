import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getChapters } from '../api/examApi';
import ExamListShell, {
  ExamCard,
  faNum,
  useExamAccess,
  useExamAction,
} from '../components/ExamListShell';
import ImageCard from '../components/ImageCard';
import { CLASSIFIED_PATH, getChapterImageCandidates } from '../config/examSubjects';
import ChapterPartList from './ChapterPartList';

const same = (a = '', b = '') => a.split(/\s+/).join(' ').trim() === b.split(/\s+/).join(' ').trim();

/**
 * فصل‌های یک درس.
 *  - اگر درس فقط یک فصل هم‌نام خودش دارد ← مستقیم «آزمون شماره ۱، ۲، ...» آن فصل
 *  - فصلی که بیشتر از یک آزمون (۳۰ سؤال) ندارد ← مستقیم به صفحه‌ی آزمون می‌رود.
 *    دکمه‌ی آیکونی (start-btn icon-only) بسته به کاربر: شروع / ورود / خرید اشتراک
 *  - بقیه‌ی فصل‌ها یک لینک واقعی به صفحه‌ی خودشان دارند (آزمون شماره ۱، ۲، ...)
 *    تا گوگل صفحه‌های مبحثی را پیدا و ایندکس کند.
 */
export default function SubjectChapterList({
  subjectSlug,
  subjectTitle,
  image,
  description,
  isPublic = false,
  seoContent = null,
  children,
}) {
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { user, hasSubscription } = useExamAccess();
  const getAction = useExamAction({ user, hasSubscription });

  useEffect(() => {
    setLoading(true);

    getChapters(subjectSlug)
      .then((res) => {
        const sorted = [...res.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setChapters(sorted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [subjectSlug]);

  const title = subjectTitle || chapters[0]?.subject_title || 'آزمون‌ها';

  // دکمه‌ی بازگشت را خود ExamListShell روی کارت می‌گذارد؛ مقصدش فهرست همه‌ی درس‌هاست
  const footer = children;

  // اگر برای فصل‌ها عکس ثبت شده کارت تصویری؛ وگرنه کارت متنی (بدون جای‌خالی)
  const withImages = chapters.some((chapter) => chapter.image);

  // درسی که فصل آن هم‌نام خود درس است
  if (!loading && chapters.length === 1 && same(chapters[0].title, chapters[0].subject_title)) {
    return (
      <ChapterPartList
        chapter={chapters[0]}
        title={title}
        description={description}
        image={image}
        isPublic={isPublic}
        backTo={CLASSIFIED_PATH}
        seoContent={seoContent}
      >
        {footer}
      </ChapterPartList>
    );
  }

  return (
    <ExamListShell
      pageTitle={title}
      description={description}
      isPublic={isPublic}
      backTo={CLASSIFIED_PATH}
      headerImage={image}
      showGuestHint
      gridClassName={withImages ? 'image-grid' : ''}
      loading={loading}
      empty={chapters.length === 0}
      footer={footer}
      seoContent={seoContent}
    >
      {chapters.map((chapter) => {
        const count = chapter.question_count ?? 0;
        const size = chapter.exam_size || 30;

        // ---- کارت متنی (فصل‌ها عکس ندارند) ----
        if (!withImages) {
          const info = [{ key: 'q', text: `${faNum(count)} سوال` }];

          if ((chapter.exam_count ?? 0) > 1) {
            info.push({ key: 'p', text: `${faNum(chapter.exam_count)} آزمون` });
          }

          const single = count > 0 && count <= size;

          return (
            <ExamCard
              key={chapter.id}
              title={chapter.title}
              info={info}
              soon={count === 0}
              to={count > size ? `${CLASSIFIED_PATH}/${subjectSlug}/${chapter.id}` : undefined}
              act={
                single
                  ? getAction({
                      isFree: Boolean(chapter.is_free),
                      onStart: () => navigate(`/exam/${chapter.id}/1`),
                    })
                  : undefined
              }
            />
          );
        }

        // ---- کارت تصویری ----
        const src = getChapterImageCandidates(chapter);

        // بدون سؤال ← «به‌زودی»
        if (count === 0) {
          return <ImageCard key={chapter.id} title={chapter.title} src={src} soon />;
        }

        // یک آزمون بیشتر ندارد ← مستقیم آزمون؛ دکمه‌ی آیکونی فقط برای ورود / خرید اشتراک
        if (count <= size) {
          const act = getAction({
            isFree: Boolean(chapter.is_free),
            onStart: () => navigate(`/exam/${chapter.id}/1`),
          });

          const needsAccess = act.kind === 'login' || act.kind === 'lock';

          return (
            <ImageCard
              key={chapter.id}
              title={chapter.title}
              src={src}
              onClick={act.run}
              action={needsAccess ? { icon: act.icon, label: act.label } : null}
              ariaLabel={`${chapter.title} - ${act.label}`}
            />
          );
        }

        // چند آزمون ← صفحه‌ی خود فصل (لینک واقعی برای سئو)
        return (
          <ImageCard
            key={chapter.id}
            title={chapter.title}
            src={src}
            to={`${CLASSIFIED_PATH}/${subjectSlug}/${chapter.id}`}
          />
        );
      })}
    </ExamListShell>
  );
}
