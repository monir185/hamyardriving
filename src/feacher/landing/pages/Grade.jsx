import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { FiArrowLeft } from 'react-icons/fi';

import { getGrade, getSlugSubjects } from '../../../api/examApi';
import { CLASSIFIED_PATH } from '../../../config/examSubjects';
import LoadError from '../../../components/common/LoadError';
import Loading from '../../../components/common/Loading';
import NotFound from '../../../pages/NotFound';

import GuestHeader from '../components/GuestHeader';
import SeoHead from '../components/SeoHead';
import useSeoEntity from '../hooks/useSeoEntity';

import '../../../assets/scss/pages/RealExamList.scss';

/**
 * /grade/<slug> : صفحه‌ی عمومی پایه («آیین نامه رانندگی»).
 * فهرست درس‌ها (آموزشی / شبیه‌ساز) با لینک به صفحه‌ی هر درس.
 */
export default function Grade() {
  const { gradeSlug } = useParams();

  const { status, data: grade } = useSeoEntity(getGrade, gradeSlug);

  const [subjects, setSubjects] = useState([]);
  const [subjectsLoaded, setSubjectsLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getSlugSubjects(gradeSlug)
      .then((res) => {
        if (!cancelled) setSubjects(res.data);
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setSubjectsLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [gradeSlug]);

  if (status === 'loading' || (status === 'ok' && !subjectsLoaded)) {
    return <Loading fullScreen text="در حال دریافت درس‌ها..." />;
  }

  if (status === 'notfound') {
    return <NotFound />;
  }

  if (status === 'error') {
    return <LoadError />;
  }

  const entity = grade;

  const gradeTitle = entity?.title || 'آیین نامه رانندگی';

  const subjectNames = subjects.map((item) => item.title).join('، ');

  const path = `/grade/${gradeSlug}`;

  return (
    <>
      {/* منوی بالا فقط برای کاربر وارد‌نشده */}
      <GuestHeader />

      <main className="real-list-pageglassGard my-4">
        <SeoHead
          entity={entity}
          path={path}
          fallback={{
            title: `نمونه سوال و آزمون آنلاین ${gradeTitle}`,
            description: `آزمون آنلاین ${gradeTitle} شامل ${subjectNames}؛ پاسخ صحیح بعد از هر سؤال و آزمون شبیه‌ساز مثل آزمون اصلی.`,
          }}
          breadcrumb={[{ name: gradeTitle, path }]}
        />

        <div className="glass-card">
          <h1 className="text-center">📚 {gradeTitle}</h1>

          <p className="text-center">
            در این بخش می‌توانید آزمون‌های آیین نامه رانندگی را به صورت <strong>طبقه‌بندی‌شده</strong>{' '}
            (حالت آموزشی) یا به صورت <strong>شبیه‌ساز آزمون اصلی</strong> برگزار کنید. آزمون اول هر
            بخش رایگان است و بدون ورود هم اجرا می‌شود.
          </p>
        </div>

        <div className="exam-grid glass-card">
          {subjects.map((subject) => (
            <div key={subject.id} className="exam-card">
              <div className="card-top">
                <h3>{subject.title}</h3>

                <Link to={`${CLASSIFIED_PATH}/${subject.slug}`} className="start-btn">
                  <FiArrowLeft />
                  مشاهده آزمون‌ها
                </Link>
              </div>
            </div>
          ))}

        </div>

        {entity?.intro && (
          <section className="glass-card">
            <p>{entity.intro}</p>
          </section>
        )}
      </main>
    </>
  );
}
