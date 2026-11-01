import RealExamList from '../../../pages/RealExamList';
import { REAL_PATH } from '../../../config/examSubjects';

import GuestHeader from '../components/GuestHeader';
import SeoHead from '../components/SeoHead';

const TITLE = 'آزمون‌های شبیه‌ساز آیین نامه پایه سوم';
const DESCRIPTION =
  'این آزمون‌ها کاملاً مشابه آزمون اصلی برگزار می‌شوند. هر آزمون ۳۰ سوال دارد، زمان هر آزمون ۲۰ دقیقه بوده و پاسخ صحیح تا پایان آزمون نمایش داده نمی‌شود.';

// /real-exam : آزمون شبیه‌ساز؛ همه‌ی سؤال‌ها به ترتیب، ۳۰ تا ۳۰ تا؛ فقط آزمون شماره ۱ بدون ورود باز می‌شود
export default function RealExamLanding() {
  return (
    <>
      <GuestHeader />

      <main>
        <SeoHead
          entity={null}
          path={REAL_PATH}
          fallback={{ title: TITLE, description: DESCRIPTION }}
          breadcrumb={[{ name: TITLE, path: REAL_PATH }]}
        />

        <RealExamList pageTitle={TITLE} description={DESCRIPTION} isPublic />
      </main>
    </>
  );
}
