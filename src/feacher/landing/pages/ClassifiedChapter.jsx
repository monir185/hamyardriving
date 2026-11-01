import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';

import { getChapterById } from '../../../api/examApi';
import Loading from '../../../components/common/Loading';
import LoadError from '../../../components/common/LoadError';
import { CLASSIFIED_PATH } from '../../../config/examSubjects';
import ChapterPartList from '../../../pages/ChapterPartList';
import NotFound from '../../../pages/NotFound';

import GuestHeader from '../components/GuestHeader';

// /classified-exam/<slug درس>/<id فصل> : «آزمون شماره ۱، ۲، ...» یک فصل (noindex)
export default function ClassifiedChapter() {
  const { subjectSlug, chapterId } = useParams();
  const location = useLocation();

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

  // لینک بازگشت: به فصل‌های همان درس (اگر فصل هم‌نام درس نبود) وگرنه به لیست درس‌ها
  // اگر از نتایج جستجو آمده، بازگشت به همان نتایج است
  const back =
    location.state?.from === 'search'
      ? { to: '/search', text: '← بازگشت به نتایج جستجو' }
      : {
          to: `${CLASSIFIED_PATH}/${chapter.subject_slug || subjectSlug}`,
          text: `← ${chapter.subject_title}`,
        };

  return (
    <>
      <GuestHeader />

      <main>
        <ChapterPartList
          chapter={chapter}
          title={isSame ? chapter.title : `${chapter.subject_title} | ${chapter.title}`}
          back={back}
        />
      </main>
    </>
  );
}
