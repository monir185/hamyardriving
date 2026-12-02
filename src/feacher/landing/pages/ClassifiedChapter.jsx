import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { getChapterById } from '../../../api/examApi';
import Loading from '../../../components/common/Loading';
import LoadError from '../../../components/common/LoadError';
import { CLASSIFIED_PATH } from '../../../config/examSubjects';
import { FREE_WORD } from '../../../config/site';
import ChapterPartList from '../../../pages/ChapterPartList';
import NotFound from '../../../pages/NotFound';

// import ChapterSamples from '../components/ChapterSamples'; // پاسخ صحیح نباید قبل از آزمون دیده شود
import ChapterIntro from '../components/ChapterIntro';
import GuestHeader from '../components/GuestHeader';
import SeoHead from '../components/SeoHead';

// /classified-exam/<slug درس>/<id فصل> : صفحه‌ی مبحث (قابل ایندکس)
// عنوان/توضیح سئو از فیلدهای seo_* فصل می‌آید و اگر خالی بود از عنوان فصل ساخته می‌شود.
// بالای صفحه «آزمون شماره ۱، ۲، ...» و پایین آن نمونه سوال‌های مبحث (متن) است.
export default function ClassifiedChapter() {
  const { subjectSlug, chapterId } = useParams();

  const [state, setState] = useState({ status: 'loading', chapter: null });

  useEffect(() => {
    let cancelled = false;

    setState({ status: 'loading', chapter: null });

    getChapterById(chapterId)
      .then((res) => {
        if (!cancelled) setState({ status: 'ok', chapter: res.data });
      })
      .catch((error) => {
        if (cancelled) return;

        setState({ status: error.response?.status === 404 ? 'notfound' : 'error', chapter: null });
      });

    return () => {
      cancelled = true;
    };
  }, [chapterId]);

  if (state.status === 'loading') {
    return <Loading fullScreen text="در حال دریافت آزمون‌ها..." />;
  }

  if (state.status === 'notfound') {
    return <NotFound />;
  }

  if (state.status === 'error') {
    return <LoadError />;
  }

  const { chapter } = state;

  const isSame = chapter.title.trim() === chapter.subject_title.trim();

  const resolvedSubjectSlug = chapter.subject_slug || subjectSlug;

  const path = `${CLASSIFIED_PATH}/${resolvedSubjectSlug}/${chapter.id}`;

  // لینک بازگشت: به فصل‌های همان درس
  const back = {
    to: `${CLASSIFIED_PATH}/${resolvedSubjectSlug}`,
    text: `← ${chapter.subject_title}`,
  };

  const heading = isSame ? chapter.title : `${chapter.subject_title} | ${chapter.title}`;

  return (
    <>
      <GuestHeader />

      <main>
        <SeoHead
          entity={chapter}
          path={path}
          fallback={{
            title: `آزمون ${FREE_WORD}${chapter.title} آیین نامه رانندگی با جواب`,
            description: `نمونه سوال ${chapter.title} آیین نامه رانندگی پایه سوم به صورت آزمون آنلاین ${FREE_WORD.trim()}`.trim(),
          }}
          breadcrumb={[
            { name: 'آزمون‌های طبقه‌بندی‌شده', path: CLASSIFIED_PATH },
            { name: chapter.subject_title, path: `${CLASSIFIED_PATH}/${resolvedSubjectSlug}` },
            { name: chapter.title, path },
          ]}
        />

        <ChapterPartList
          chapter={chapter}
          title={heading}
          description={`آزمون آنلاین و نمونه سوال ${chapter.title}`}
          back={back}
          backTo={back.to}
          isPublic
          // نمونه سوال‌ها (همراه پاسخ صحیح) فعلاً کامنت شده است؛ نتیجه/پاسخ فقط بعد از پایان آزمون نشان داده شود
          // seoContent={<ChapterSamples chapterId={chapter.id} chapterTitle={chapter.title} />}
          seoContent={<ChapterIntro chapter={chapter} />}
        />
      </main>
    </>
  );
}
