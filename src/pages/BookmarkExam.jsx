import { useEffect, useMemo, useState } from 'react';
import { FiHelpCircle, FiPlay } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

import { getBookmarkChapters, getSlugSubjects } from '../api/examApi';
import Loading from '../components/common/Loading';
import CustomSelect from '../components/CustomSelect';
import ExamBackButton from '../components/Exam/ExamBackButton';
import { faNum } from '../components/ExamListShell';
import { CLASSIFIED_PATH } from '../config/examSubjects';
import { GRADE_SLUG } from '../config/site';

import '../assets/scss/pages/RealExamList.scss';
import '../assets/scss/pages/BookmarkExam.scss';

const ALL = 'all';

/**
 * آزمون از سوال‌های نشان‌شده (بوکمارک):
 *  ۱) انتخاب مبحث (درس) یا «همه فصل ها»
 *  ۲) با انتخاب مبحث، فصل‌های همان مبحث (با تعداد سوال نشان‌شده) در سلکت دوم می‌آید
 *     یا «همه فصل‌ها»
 *  ۳) دکمه‌ی «شروع آزمون» ← فقط از سوال‌های نشان‌شده‌ی همان انتخاب
 */
export default function BookmarkExam() {
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);
  const [allChapters, setAllChapters] = useState([]); // فصل‌های کل پایه (برای مجموع)
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const [subject, setSubject] = useState(ALL); // slug درس یا "all"
  const [chapter, setChapter] = useState(ALL); // شناسه‌ی فصل (string) یا "all"

  const [subjectChapters, setSubjectChapters] = useState([]);
  const [chaptersLoading, setChaptersLoading] = useState(false);
  const [chaptersFailed, setChaptersFailed] = useState(false);

  // شناسه‌ی آزمون واقعی قبلی پاک می‌شود
  useEffect(() => {
    localStorage.setItem('RealExamId', '');
  }, []);

  // درس‌ها + مجموع بوکمارک‌های کل پایه
  useEffect(() => {
    let cancelled = false;

    Promise.all([getSlugSubjects(GRADE_SLUG), getBookmarkChapters(GRADE_SLUG)])
      .then(([subjectsRes, chaptersRes]) => {
        if (cancelled) return;

        setSubjects([...subjectsRes.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
        setAllChapters(chaptersRes.data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // فصل‌های درس انتخاب‌شده
  useEffect(() => {
    setChapter(ALL);
    setSubjectChapters([]);
    setChaptersFailed(false);

    if (subject === ALL) {
      setChaptersLoading(false);
      return undefined;
    }

    let cancelled = false;
    setChaptersLoading(true);

    getBookmarkChapters(subject)
      .then((res) => {
        if (cancelled) return;

        setSubjectChapters([...res.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
      })
      .catch(() => {
        if (!cancelled) setChaptersFailed(true);
      })
      .finally(() => {
        if (!cancelled) setChaptersLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [subject]);

  const retry = () => {
    setLoading(true);
    setFailed(false);
    setReloadKey((value) => value + 1);
  };

  const total = useMemo(
    () => allChapters.reduce((sum, item) => sum + item.bookmark_count, 0),
    [allChapters],
  );

  const subjectTotal = useMemo(
    () => subjectChapters.reduce((sum, item) => sum + item.bookmark_count, 0),
    [subjectChapters],
  );

  // تعداد سوال نشان‌شده برای انتخاب فعلی
  const selectedCount = useMemo(() => {
    if (subject === ALL) return total;

    if (chapter === ALL) return subjectTotal;

    const found = subjectChapters.find((item) => String(item.id) === chapter);

    return found?.bookmark_count ?? 0;
  }, [subject, chapter, total, subjectTotal, subjectChapters]);

  const subjectOptions = useMemo(
    () => [
      { value: ALL, label: 'همه فصل ها' },
      ...subjects.map((item) => ({ value: item.slug, label: item.title })),
    ],
    [subjects],
  );

  const chapterOptions = useMemo(() => {
    const options = [{ value: ALL, label: 'همه مباحث' }];

    subjectChapters.forEach((item) => {
      options.push({
        value: String(item.id),
        label: `${item.title} · ${faNum(item.bookmark_count)} سوال`,
      });
    });

    return options;
  }, [subjectChapters]);

  const canStart = !chaptersLoading && !chaptersFailed && selectedCount > 0;

  const startExam = () => {
    navigate('/bookmark-game', {
      state: {
        chapter,
        // «همه فصل ها» ← کل پایه؛ وگرنه فقط همان درس
        subjectSlug: subject === ALL ? GRADE_SLUG : subject,
      },
    });
  };

  if (loading) {
    return <Loading fullScreen text="در حال دریافت فصل ها..." />;
  }

  return (
    <div className="exam-list-page bookmark-page">
      <div className="glass-header-card">
        <h1 className="text-center">⭐ آزمون از سوالات نشان‌شده</h1>

        <p className="text-center">
          مبحث و فصل را انتخاب کنید تا از سوال‌هایی که نشان کرده‌اید آزمون بدهید.
        </p>
      </div>

      <div className="glass-card bookmark-filter-card">
        {failed && (
          <div className="text-center">
            <p>دریافت اطلاعات انجام نشد.</p>

            <button type="button" className="start-btn bookmark-start-btn mx-auto" onClick={retry}>
              تلاش دوباره
            </button>
          </div>
        )}

        {!failed && total === 0 && (
          <div className="text-center">
            <p>
              هنوز سوالی را نشان نکرده‌اید. در آزمون تمرینی با دکمه‌ی ⭐ سوال‌ها را نشان‌دار کنید.
            </p>

            <Link to={CLASSIFIED_PATH} className="start-btn bookmark-start-btn">
              رفتن به آزمون‌های تمرینی
            </Link>
          </div>
        )}

        {!failed && total > 0 && (
          <div className="bookmark-filter-form">
            <div className="bookmark-field">
              <label>فصل</label>

              <CustomSelect
                value={subject}
                onChange={setSubject}
                options={subjectOptions}
                placeholder="انتخاب فصل"
              />
            </div>

            <div className="bookmark-field">
              <label>مبحث</label>

              <CustomSelect
                value={chapter}
                onChange={setChapter}
                options={chapterOptions}
                disabled={subject === ALL || chaptersLoading}
                placeholder={chaptersLoading ? 'در حال دریافت مبحث...' : 'انتخاب مبحث'}
              />

              {chaptersFailed && (
                <small className="bookmark-error">دریافت مباحث انجام نشد؛ مبحث را دوباره انتخاب کنید.</small>
              )}
            </div>

            <div className="bookmark-count">
              <FiHelpCircle />

              <span>
                {chaptersLoading ? '...' : faNum(selectedCount)} سوال نشان‌شده
              </span>
            </div>

            <button
              type="button"
              className="start-btn bookmark-start-btn"
              disabled={!canStart}
              onClick={startExam}
            >
              <FiPlay />

              {selectedCount === 0 && !chaptersLoading ? 'سوالی نشان نشده' : 'شروع آزمون'}
            </button>
          </div>
        )}
      </div>

      {/* دکمه‌ی بازگشت: همان نوار پایین کارت در فهرست آزمون‌های آموزشی (ExamListShell) */}
      <div className="exam-list-footer">
        <ExamBackButton inline to="/home" />
      </div>
    </div>
  );
}
