import api from './axios';

// ======================
// پایه‌ها
// ======================
export const getGrades = () =>
  api.get('grades/', {
    params: {
      content_type: 'course',
    },
  });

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
// سوالات یک مبحث
// همراه گزینه‌ها
// ======================

export const getQuestions = (chapterId) => api.get(`questions/${chapterId}/`);

// ======================
// یک سوال
// همراه گزینه‌ها
// ======================

export const getQuestion = (questionId) => api.get(`question/${questionId}/`);

// ======================
// سوالات بوکمارک شده
// ======================

export const getBookmarkedQuestions = () => api.get('bookmarks/');
export const createTeacherExam = (data) => api.post('teacher-exams/create/', data);

// =====================
// آرشیو آزمون‌های من
// =====================
export const getMyExams = () => api.get('teacher-exams/my/');
export const getTeacherExam = (examId) => api.get(`teacher-exams/${examId}/`);

// =====================
// اطلاعات یک کاربر
// =====================
export const getUser = (userId) => api.get(`auth/users/${userId}/`);

// =====================
// موجودی کیف پول
// =====================
export const getWallet = (userId) => api.get(`auth/wallet/${userId}/`);

// =====================
// وضعیت اشتراک
// =====================
export const getSubscription = (userId) => api.get(`auth/subscription/${userId}/`);

// =====================
// تراکنش‌های کیف پول
// =====================
export const getWalletTransactions = (userId) => api.get(`auth/wallet-transactions/${userId}/`);
export const chargeWallet = (data) => api.post('auth/wallet/charge/', data);

export const updateTeacherExam = (examId, data) => api.put(`teacher-exams/update/${examId}/`, data);
export const deleteTeacherExam = (examId) => api.delete(`teacher-exams/delete/${examId}/`);
export const saveExamResult = (data) => api.post('exam-results/save/', data);
export const createRandomExam = (startSlug, endSlug, count) => {
  return api.get('random-exam/', {
    params: {
      start: startSlug,

      end: endSlug,

      count,
    },
  });
};
export const getUserResults = (userId, page = 1, from = '', to = '') =>
  api.get(`exam-results/user/${userId}/`, {
    params: {
      page,

      from,

      to,
    },
  });
// پایان آزمون
export const finishExam = (data) => api.post('exam-results/save/', data);

// لیست بوکمارک‌ها
export const getBookmarks = () => api.get('bookmarks/');

// تغییر وضعیت بوکمارک
export const toggleBookmark = (questionId) => api.post(`bookmarks/toggle/${questionId}/`);

export const getRealExams = () => api.get('real-exams/');

export const getRealExamQuestions = (id) => api.get(`real-exams/${id}/`);
export const getRetryWrongQuestions = (resultId) => api.get(`exam/retry-wrong/${resultId}/`);

export const getLastWrongQuestions = () => api.get('exam/wrong-questions/last/');

export const getMyWrongQuestions = () => api.get('exam/wrong-questions/');
export const getBookmarkFilters = () => api.get('bookmark-filters/');
// فقط سوالات بوکمارک

export const getBookmarkExam = (chapter = 'all') => api.get(`bookmark-exam/?chapter=${chapter}`);
export const deleteExamResult = (resultId) => {
  return api.delete(`/exam-results/${resultId}/delete/`);
};
// ======================
// جستجوی سوالات و فصل‌ها
// ======================

export const searchExam = (query) =>
  api.get('search/', {
    params: {
      q: query,
    },
  });
