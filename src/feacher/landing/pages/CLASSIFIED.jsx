import SubjectExamList from '../../../pages/SubjectExamList';
import { CLASSIFIED_PATH } from '../../../config/examSubjects';

import GuestHeader from '../components/GuestHeader';
import SeoHead from '../components/SeoHead';

// عنوان داخل صفحه (h1) و عنوان سئو (title) جدا هستند تا هر دو به عبارت جستجو نزدیک باشند.
const TITLE = 'نمونه سوال آزمون آیین نامه رانندگی';
const SEO_TITLE = 'نمونه سوال آزمون آیین نامه رانندگی با جواب';
const DESCRIPTION =
  'نمونه سوال آیین نامه رانندگی به تفکیک هر مبحث (علایم، حق تقدم، قوانین و مقررات، رانندگی ایمن و ...)؛ بعد از پاسخ به هر سوال، جواب صحیح نمایش داده می‌شود.';

// متن کادر بالای صفحه (متن توضیحی فقط همین‌جاست و زیر کارت‌ها متنی نمی‌آید)
const INTRO =
  'در این بخش سوالات آیین نامه رانندگی بر اساس سرفصل‌های کتاب دسته‌بندی شده‌اند. یک درس را انتخاب کنید، مبحث مورد نظر را باز کنید و آزمون آن را حل کنید؛ بعد از هر سوال پاسخ صحیح نمایش داده می‌شود تا هم تمرین کنید و هم یاد بگیرید.';

// /classified-exam : درس‌های پایه‌ی آیین نامه (هر درس ← فصل‌ها ← آزمون شماره ۱، ۲، ...)
export default function ClassifiedLanding() {
  return (
    <>
      <GuestHeader />

      <main>
        <SeoHead
          entity={null}
          path={CLASSIFIED_PATH}
          fallback={{ title: SEO_TITLE, description: DESCRIPTION }}
          breadcrumb={[{ name: 'آزمون‌های طبقه‌بندی‌شده', path: CLASSIFIED_PATH }]}
        />

        <SubjectExamList pageTitle={TITLE} description={INTRO} isPublic />
      </main>
    </>
  );
}
