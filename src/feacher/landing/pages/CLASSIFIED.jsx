import SubjectExamList from '../../../pages/SubjectExamList';
import { CLASSIFIED_PATH } from '../../../config/examSubjects';
import { FREE_MODE, FREE_WORD } from '../../../config/site';

import GuestHeader from '../components/GuestHeader';
import SeoHead from '../components/SeoHead';

// عنوان داخل صفحه (h1) و عنوان سئو (title) جدا هستند تا هر دو به عبارت جستجو نزدیک باشند.
const TITLE = 'نمونه سوال آزمون آیین نامه رانندگی';
const SEO_TITLE = `آزمون ${FREE_WORD}آیین نامه رانندگی | نمونه سوال با جواب`;
const DESCRIPTION =
  `آزمون آموزشی ${FREE_WORD}آیین نامه رانندگی؛ نمونه سوال طبقه‌بندی‌شده و جامع به تفکیک هر مبحث، با نمایش پاسخ صحیح بعد از هر سوال.`;

// متن کادر بالای صفحه (متن توضیحی فقط همین‌جاست و زیر کارت‌ها متنی نمی‌آید)
const INTRO =
  `آزمون آموزشی طبقه‌بندی‌شده و جامع، ${FREE_MODE ? 'فعلاً رایگان! ' : ''}در این بخش سوالات آیین نامه رانندگی بر اساس سرفصل‌های کتاب دسته‌بندی شده‌اند. یک درس را انتخاب کنید، مبحث مورد نظر را باز کنید و آزمون آن را حل کنید؛ بعد از هر سوال پاسخ صحیح نمایش داده می‌شود تا هم تمرین کنید و هم یاد بگیرید.`;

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
