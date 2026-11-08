import { lazy, Suspense, useContext } from 'react';
import { Navigate, Outlet, Route, Routes, useParams } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import { BOOK_PATH } from './config/site';
import NoIndex from './components/NoIndex';
import ProtectedRoute from './components/ProtectedRoute';
const PaymentResultPage = lazy(() => import('./pages/PaymentResultPage'));
const BookDownload = lazy(() => import('./feacher/landing/pages/BookDownload'));
const Login = lazy(() => import('./pages/Login'));
const Home = lazy(() => import('./pages/Home'));
const Register = lazy(() => import('./pages/Register'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const RequestOtp = lazy(() => import('./pages/RequestOtp'));

const VerifyOtp = lazy(() => import('./pages/VerifyOtp'));

const RetryWrongLiveExam = lazy(() => import('./pages/RetryWrongLiveExam'));
const SearchPage = lazy(() => import('./pages/SearchPage'));

const Exam = lazy(() => import('./pages/Exam'));
const ExamQuestion = lazy(() => import('./pages/ExamQuestion'));

const SubscriptionPage = lazy(() => import('./pages/SubscriptionPage'));

const WalletPage = lazy(() => import('./pages/WalletPage'));

const RetryWrongExam = lazy(() => import('./pages/RetryWrongExam'));
const ResetPassword = lazy(() => import('./pages/resetPassword'));

const Results = lazy(() => import('./pages/Results'));
const RetakeResultExam = lazy(() =>import('./pages/RetakeResultExam'));
const RealExam = lazy(() => import('./pages/RealExam'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Landing = lazy(() => import('./feacher/landing/pages/Landing'));

const GradeLanding = lazy(() => import('./feacher/landing/pages/Grade'));
const RealExamLanding = lazy(() => import('./feacher/landing/pages/real-exam'));
const ClassifiedLanding = lazy(() => import('./feacher/landing/pages/CLASSIFIED'));
const ClassifiedSubject = lazy(() => import('./feacher/landing/pages/ClassifiedSubject'));
const ClassifiedChapter = lazy(() => import('./feacher/landing/pages/ClassifiedChapter'));
const MainLayout = lazy(() => import('./layouts/MainLayout'));
const ProfilePage = lazy(() => import('./feacher/auth/pages/ProfilePage'));
const BookmarkExam = lazy(() => import('./pages/BookmarkExam'));

const BookmarkGame = lazy(() => import('./pages/BookmarkGame'));

function HomeRedirect() {
  const { user } = useContext(AuthContext);

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return <Landing />;
}

// آدرس قدیمی /subject/<پایه>/<درس> → /<درس>
function OldSubjectRedirect() {
  const { subjectSlug } = useParams();
  return <Navigate to={`/${subjectSlug}`} replace />;
}

// صفحه‌های عمومی (لندینگ‌ها و آزمون رایگان): کاربر وارد شده داخل MainLayout (منوی پایین)
// و مهمان بدون layout (و بدون noindex اجباری MainLayout، تا صفحه‌های سئو ایندکس شوند).
function PublicLayout() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return null;

  return user ? <MainLayout /> : <Outlet />;
}
function App() {
  return (
    <Suspense fallback={<div className="loading-page">در حال بارگذاری...</div>}>
      <Routes>
        {/* ---------- صفحات عمومی ---------- */}
        <Route
  path="/payment/result"
  element={
    <ProtectedRoute>
      <PaymentResultPage />
    </ProtectedRoute>
  }
/>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/subject/:gradeSlug/:subjectSlug" element={<OldSubjectRedirect />} />
        <Route path="/practice-exam" element={<Navigate to="/classified-exam" replace />} />

        {/* =========================
            صفحه‌های عمومی (قابل ایندکس) و آزمون رایگان بدون ورود
            فقط آزمون اول هر بخش بدون ورود باز می‌شود؛ بقیه را خود صفحه و بک‌اند محدود می‌کنند
        ========================== */}
        <Route element={<PublicLayout />}>
          <Route path="/grade/:gradeSlug" element={<GradeLanding />} />
          <Route path="/classified-exam" element={<ClassifiedLanding />} />
          <Route path="/classified-exam/:subjectSlug" element={<ClassifiedSubject />} />
          <Route path={BOOK_PATH} element={<BookDownload />} />
          <Route
            path="/classified-exam/:subjectSlug/:chapterId"
            element={<ClassifiedChapter />}
          />
          <Route path="/real-exam" element={<RealExamLanding />} />

          <Route
            path="/exam/:chapterId/:part?"
            element={
              <>
                <NoIndex />
                <Exam />
              </>
            }
          />
          <Route
            path="/real-exam/:examId"
            element={
              <>
                <NoIndex />
                <RealExam />
              </>
            }
          />
        </Route>

        {/* =========================
                    Main Layout
                ========================== */}

        <Route element={<MainLayout />}>
          {/* ---------- صفحات نیازمند ورود ---------- */}

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/search"
            element={
              <ProtectedRoute>
                <SearchPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <AboutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wallet"
            element={
              <ProtectedRoute>
                <WalletPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/subscription"
            element={
              <ProtectedRoute>
                <SubscriptionPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/exam-question/:questionId"
            element={
              <ProtectedRoute>
                <ExamQuestion />
              </ProtectedRoute>
            }
          />

          <Route
            path="/results"
            element={
              <ProtectedRoute>
                <Results />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookmark-exam"
            element={
              <ProtectedRoute>
                <BookmarkExam />
              </ProtectedRoute>
            }
          />

          <Route
            path="/bookmark-game"
            element={
              <ProtectedRoute>
                <BookmarkGame />
              </ProtectedRoute>
            }
          />

          <Route
            path="/retry-wrong/:resultId"
            element={
              <ProtectedRoute>
                <RetryWrongExam />
              </ProtectedRoute>
            }
          />
              <Route path="/retake/:resultId" element={<ProtectedRoute><RetakeResultExam /></ProtectedRoute>} />
          <Route
            path="/retry-wrong"
            element={
              <ProtectedRoute>
                <RetryWrongLiveExam />
              </ProtectedRoute>
            }
          />

        </Route>

        {/* ---------- صفحات احراز هویت ---------- */}

        <Route
          path="/login"
          element={
            <>
              <NoIndex />
              <Login />
            </>
          }
        />

        <Route
          path="/register"
          element={
            <>
              <NoIndex />
              <Register />
            </>
          }
        />

        <Route
          path="/requestOtp"
          element={
            <>
              <NoIndex />
              <RequestOtp />
            </>
          }
        />

        <Route
          path="/verify"
          element={
            <>
              <NoIndex />
              <VerifyOtp />
            </>
          }
        />

        <Route
          path="/reset-password"
          element={
            <>
              <NoIndex />
              <ResetPassword />
            </>
          }
        />

        {/* آدرس نامعتبر (noindex) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
