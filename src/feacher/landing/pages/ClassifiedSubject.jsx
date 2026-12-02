import { useParams } from 'react-router-dom';
import { useContext} from 'react';
import { AuthContext } from '../../../context/AuthContext';
import { getSubject } from '../../../api/examApi';
import Loading from '../../../components/common/Loading';
import LoadError from '../../../components/common/LoadError';
import { CLASSIFIED_PATH, getSubjectImageUrl } from '../../../config/examSubjects';
import { FREE_WORD } from '../../../config/site';
import NotFound from '../../../pages/NotFound';
import SubjectChapterList from '../../../pages/SubjectChapterList';

import useSeoEntity from '../hooks/useSeoEntity';
import GuestHeader from '../components/GuestHeader';
import SeoHead from '../components/SeoHead';

// /classified-exam/<slug درس> : فصل‌های درس (یا مستقیم آزمون‌های آن)
export default function ClassifiedSubject() {
  const { subjectSlug } = useParams();
  const { user } = useContext(AuthContext);

  const { status, data: subject } = useSeoEntity(getSubject, subjectSlug);

  if (status === 'loading') {
    return <Loading fullScreen text="در حال دریافت آزمون‌ها..." />;
  }

  if (status === 'notfound') {
    return <NotFound />;
  }

  // خطای شبکه/سرور: بدون h1 و canonical تا prerender با خطا متوقف شود
  if (status === 'error') {
    return <LoadError />;
  }

  const path = `${CLASSIFIED_PATH}/${subjectSlug}`;

  const description = `سوالات آیین نامه رانندگی «${subject.title}» به صورت آزمون آنلاین ${FREE_WORD.trim()}`.trim();

  return (
    <>
      <GuestHeader />

      <main>
        <SeoHead
          entity={subject}
          path={path}
          fallback={{ title: `آزمون ${FREE_WORD}${subject.title}`, description }}
          breadcrumb={[
            { name: 'آزمون‌های طبقه‌بندی‌شده', path: CLASSIFIED_PATH },
            { name: subject.title, path },
          ]}
        />

        <SubjectChapterList
          subjectSlug={subjectSlug}
          subjectTitle={subject.title}
          image={getSubjectImageUrl(subject)}
          description={!user && subject.intro ? subject.intro : description}
          isPublic
        />
      </main>
    </>
  );
}
