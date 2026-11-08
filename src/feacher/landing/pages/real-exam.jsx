import RealExamList from '../../../pages/RealExamList';
import { REAL_PATH } from '../../../config/examSubjects';

import GuestHeader from '../components/GuestHeader';
import SeoHead from '../components/SeoHead';

const TITLE = 'آزمون آنلاین آیین نامه رانندگی (شبیه‌ساز آزمون اصلی)';
const SEO_TITLE = 'آزمون آنلاین آیین نامه رانندگی پایه سوم | شبیه ساز آزمون اصلی';
const DESCRIPTION =
  'آزمون آنلاین آیین نامه رانندگی مشابه آزمون اصلی؛ هر آزمون ۳۰ سوال و زمان آن ۲۰ دقیقه است و پاسخ صحیح تا پایان آزمون نمایش داده نمی‌شود.';

// متن کادر بالای صفحه (زیر کارت‌ها متنی نمی‌آید)
const INTRO =
  'هر آزمون شامل ۳۰ سوال چهارگزینه‌ای با زمان ۲۰ دقیقه است. تا پایان آزمون پاسخ صحیح نشان داده نمی‌شود و در پایان، تعداد پاسخ‌های درست، درصد و نتیجه‌ی نهایی را می‌بینید. آزمون شماره ۱ رایگان و بدون ثبت‌نام قابل اجراست.';

// /real-exam : آزمون شبیه‌ساز؛ همه‌ی سؤال‌ها به ترتیب، ۳۰ تا ۳۰ تا؛ فقط آزمون شماره ۱ بدون ورود باز می‌شود
export default function RealExamLanding() {
  return (
    <>
      <GuestHeader />

      <main>
        <SeoHead
          entity={null}
          path={REAL_PATH}
          fallback={{ title: SEO_TITLE, description: DESCRIPTION }}
          breadcrumb={[{ name: 'آزمون شبیه‌ساز آیین نامه', path: REAL_PATH }]}
        />

        <RealExamList pageTitle={TITLE} description={INTRO} isPublic />
      </main>
    </>
  );
}
