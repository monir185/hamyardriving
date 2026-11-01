import { getSubject } from '../../../api/examApi';
import Loading from '../../../components/common/Loading';
import LoadError from '../../../components/common/LoadError';
import NotFound from '../../../pages/NotFound';
import ChapterExamList from '../../../pages/ChapterExamList';

import useSeoEntity from '../hooks/useSeoEntity';
import GuestHeader from './GuestHeader';
import SeoHead from './SeoHead';

/**
 * صفحه‌ی عمومی (بدون نیاز به ورود) یک درس: لیست آزمون‌ها با همان ظاهر
 * صفحه‌های داخلی، فیلدهای سئو از بک‌اند، و متن intro زیر لیست.
 *
 * - subjectSlug : slug درس در بک‌اند (همان مسیر /<slug> در فرانت)
 * - variant     : "practice" یا "real"
 * - pageTitle / description : عنوان و توضیح بالای لیست (و fallback سئو)
 */
export default function SubjectLanding({ subjectSlug, variant, pageTitle, description }) {
  const { status, data: subject } = useSeoEntity(getSubject, subjectSlug);

  if (status === 'loading') {
    return <Loading fullScreen text="در حال دریافت آزمون‌ها..." />;
  }

  if (status === 'notfound') {
    return <NotFound />;
  }

  // خطای شبکه/سرور: بدون h1 و canonical تا prerender با خطا متوقف شود (صفحه‌ی ناقص ذخیره نشود)
  if (status === 'error') {
    return <LoadError />;
  }

  const entity = subject;

  const path = `/${subjectSlug}`;

  const gradePath = entity?.grade_slug ? `/grade/${entity.grade_slug}` : null;

  const breadcrumb = [
    ...(gradePath && entity?.grade_title ? [{ name: entity.grade_title, path: gradePath }] : []),
    { name: entity?.title || pageTitle, path },
  ];

  return (
    <>
      {/* منوی بالا فقط برای کاربر وارد‌نشده */}
      <GuestHeader />

      <main>
        <SeoHead
          entity={entity}
          path={path}
          fallback={{ title: pageTitle, description }}
          breadcrumb={breadcrumb}
        />

        <ChapterExamList
          subjectSlug={subjectSlug}
          variant={variant}
          pageTitle={pageTitle}
          description={description}
          isPublic
        >
          {entity?.intro && (
            <section className="glass-card">
              <p>{entity.intro}</p>
            </section>
          )}
        </ChapterExamList>
      </main>
    </>
  );
}
