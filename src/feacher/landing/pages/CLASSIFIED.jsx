import SubjectExamList from '../../../pages/SubjectExamList';
import { CLASSIFIED_PATH } from '../../../config/examSubjects';

import GuestHeader from '../components/GuestHeader';
import SeoHead from '../components/SeoHead';

const TITLE = 'آزمون‌های طبقه‌بندی‌شده آیین نامه';
const DESCRIPTION =
  'سوالات آیین نامه به تفکیک هر مبحث؛ علایم راهنمایی و رانندگی، هوشیاری، حق تقدم و ... بعد از پاسخ به هر سوال، جواب صحیح نمایش داده می‌شود.';

// /classified-exam : درس‌های پایه‌ی آیین نامه (هر درس ← فصل‌ها ← آزمون شماره ۱، ۲، ...)
export default function ClassifiedLanding() {
  return (
    <>
      <GuestHeader />

      <main>
        <SeoHead
          entity={null}
          path={CLASSIFIED_PATH}
          fallback={{ title: TITLE, description: DESCRIPTION }}
          breadcrumb={[{ name: TITLE, path: CLASSIFIED_PATH }]}
        />

        <SubjectExamList pageTitle={TITLE} description={DESCRIPTION} isPublic />
      </main>
    </>
  );
}
