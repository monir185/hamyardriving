import api from './axios';

// ======================
// پایه‌ها
// ======================
// نکته: content_type دیگر از فرانت خوانده نمی‌شود؛ بک‌اند بر اساس
// APP_TYPE خودش تعیین می‌کند، پس این پارامتر حذف شد.
export const getGrades = () => api.get('grades/');

// ======================
// درس‌ها
// ======================

export const getSubjects = (gradeId) => api.get(`subjects-by-id/${gradeId}/`);

export const getSlugSubjects = (gradeSlug) => api.get(`subjects/${gradeSlug}/`);

// ======================
// فصل‌ها
// ======================

export const getChapters = (subjectSlug) => api.get(`chapters/${subjectSlug}/`);

// ======================
// جزئیات پایه / درس (فیلدهای سئو: seo_title, seo_description, seo_keywords,
// intro, canonical_url, image, is_index). فقط موارد is_index=True برمی‌گردند.
// ======================

export const getGrade = (gradeSlug) => api.get(`grade/${gradeSlug}/`);

export const getSubject = (subjectSlug) => api.get(`subject/${subjectSlug}/`);

// ======================
// جزئیات یک فصل با شناسه: question_count، exam_count، exam_size، is_free، subject_slug ...
// ======================

export const getChapterById = (chapterId) => api.get(`chapter-by-id/${chapterId}/`);

// ======================
// سوالات «آزمون شماره part» یک مبحث (هر آزمون حداکثر ۳۰ سوال)
// همراه گزینه‌ها
// ======================

export const getQuestions = (chapterId, part = 1) =>
  api.get(`questions/${chapterId}/`, { params: { part } });

// ======================
// یک سوال
// همراه گزینه‌ها
// ======================

export const getQuestion = (questionId) => api.get(`question/${questionId}/`);

// ======================
// سوالات بوکمارک شده
// ======================

export const getBookmarkedQuestions = () => api.get('bookmarks/');

// آرشیو آزمون‌های مدرس
export const createTeacherExam = (data) => api.post('teacher-exams/create/', data);
export const getMyExams = () => api.get('teacher-exams/my/');
export const getTeacherExam = (examId) => api.get(`teacher-exams/${examId}/`);
export const updateTeacherExam = (examId, data) => api.put(`teacher-exams/update/${examId}/`, data);
export const deleteTeacherExam = (examId) => api.delete(`teacher-exams/delete/${examId}/`);

// =====================
// اطلاعات کاربر (فقط خود کاربر، مگر مدیر باشد)
// =====================
export const getUser = (userId) => api.get(`auth/users/${userId}/`);

// =====================
// کیف پول
// شارژ فقط از پنل مدیریت یا درگاه پرداخت انجام می‌شود؛
// endpoint عمومی chargeWallet حذف شده است (به دلایل امنیتی).
// =====================
// کیف پول / اشتراک / پرداخت: فقط وقتی FREE_MODE خاموش است صدا زده می‌شوند (بک‌اند هم این مسیرها را در حالت رایگان ثبت نمی‌کند)
export const getWallet = () => api.get('auth/wallet/');
export const getWalletTransactions = () => api.get('auth/wallet/transactions/');

// =====================
// پلن‌ها و اشتراک
// =====================
export const getPlans = () => api.get('auth/plans/');
export const buySubscription = (planId) => api.post('auth/buy-subscription/', { plan_id: planId });
export const getSubscription = () => api.get('auth/subscription/');

export const saveExamResult = (data) => api.post('exam-results/save/', data);

export const createRandomExam = (startSlug, endSlug, count) =>
  api.get('random-exam/', {
    params: {
      start: startSlug,
      end: endSlug,
      count,
    },
  });

export const getUserResults = (userId, page = 1, from = '', to = '') =>
  api.get(`exam-results/user/${userId}/`, {
    params: {
      page,
      from,
      to,
    },
  });

// لیست بوکمارک‌ها
export const getBookmarks = () => api.get('bookmarks/');

// تغییر وضعیت بوکمارک
export const toggleBookmark = (questionId) => api.post(`bookmarks/toggle/${questionId}/`);

export const getRealExams = () => api.get('real-exams/');
export const getRealExamQuestions = (id) => api.get(`real-exams/${id}/`);
export const getRetryWrongQuestions = (resultId) => api.get(`exam/retry-wrong/${resultId}/`);

// این دو مسیر قبلاً اشتباه بودند (exam/wrong-questions/...) و هیچ‌وقت
// جواب درست نمی‌گرفتند؛ مسیر درست exam-results/wrong/... است.
export const getLastWrongQuestions = () => api.get('exam-results/wrong/latest/');
export const getMyWrongQuestions = () => api.get('exam-results/wrong/all/');

export const getBookmarkFilters = () => api.get('bookmark-filters/');

// سوالات بوکمارک با فیلتر اختیاری فصل و درس (subjectSlug)
// chapter='all' + subjectSlug ← همه‌ی بوکمارک‌های آن درس
export const getBookmarkExam = (chapter = 'all', subjectSlug = '') =>
  api.get('bookmark-exam/', {
    params: { chapter, ...(subjectSlug ? { subject_slug: subjectSlug } : {}) },
  });

// فصل‌های یک درس همراه تعداد سوال‌های بوکمارک‌شده‌ی کاربر: [{ id, title, order, bookmark_count }]
export const getBookmarkChapters = (subjectSlug) => api.get(`bookmark-chapters/${subjectSlug}/`);

export const deleteExamResult = (resultId) => api.delete(`exam-results/${resultId}/delete/`);

// ======================
// جستجوی سوالات و فصل‌ها
// ======================

export const searchExam = (query) =>
  api.get('search/', {
    params: {
      q: query,
    },
  });
export const getResultQuestions = (resultId) => api.get(`exam-results/${resultId}/questions/`);

export const startPayment = (amount) => api.post('auth/payment/start/', { amount });
export const getPayment = (paymentId) => api.get(`auth/payment/${paymentId}/`);
