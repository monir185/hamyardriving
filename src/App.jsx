import { lazy, Suspense, useContext } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

import ProtectedRoute from './components/ProtectedRoute';
import RealExam from './pages/RealExam';
const Login = lazy(() => import('./pages/Login'));
const Home = lazy(() => import('./pages/Home'));
const Register = lazy(() => import('./pages/Register'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const RequestOtp = lazy(() => import('./pages/RequestOtp'));

const VerifyOtp = lazy(() => import('./pages/VerifyOtp'));

const Grade = lazy(() => import('./pages/Grede'));
const RetryWrongLiveExam = lazy(() => import('./pages/RetryWrongLiveExam'));
const SearchPage = lazy(() => import('./pages/SearchPage'));

const Exam = lazy(() => import('./pages/Exam'));
const ExamQuestion = lazy(() => import('./pages/ExamQuestion'));
const SubjectDetail = lazy(() => import('./pages/SubjectDetail'));

const CreateExam = lazy(() => import('./pages/CreateExam'));

const SubscriptionPage = lazy(() => import('./pages/SubscriptionPage'));

const WalletPage = lazy(() => import('./pages/WalletPage'));

const MyExams = lazy(() => import('./pages/TeacherExams'));

const ViewExam = lazy(() => import('./pages/ViweExam'));

const RetryWrongExam = lazy(() => import('./pages/RetryWrongExam'));
const ResetPassword = lazy(() => import('./pages/resetPassword'));

const Results = lazy(() => import('./pages/Results'));

const MidtermExam = lazy(() => import('./pages/MidtermExam'));

const RandomExam = lazy(() => import('./pages/RandomExam'));

const EditTeacherExam = lazy(() => import('./pages/EditTeacherExam'));
const RealExamList = lazy(() => import('./pages/RealExamList'));
const TeacherPlayExam = lazy(() => import('./pages/TeacherPlayExam'));
const Landing = lazy(() => import('./feacher/landing/pages/Landing'));
const ExamLanding = lazy(() => import('./feacher/landing/pages/ExamLanding'));

const GradePage = lazy(() => import('./feacher/landing/pages/Grade'));

const SubjectPage = lazy(() => import('./feacher/landing/pages/Subject'));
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

function App() {
  return (
    <Suspense fallback={<div className="loading-page">در حال بارگذاری...</div>}>
      <Routes>
        {/* ---------- صفحات عمومی ---------- */}
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/grade/:gradeSlug" element={<GradePage />} />

        <Route path="/subject/:gradeSlug/:subjectSlug" element={<SubjectPage />} />

        {/* =========================
                    Main Layout
                ========================== */}

        <Route element={<MainLayout />}>
          {/* ---------- صفحات نیازمند ورود ---------- */}

          <Route path="/subjects" element={<Grade />} />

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
            path="/subject/:subjectId"
            element={
              <ProtectedRoute>
                <SubjectDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/exam/:chapterId"
            element={
              <ProtectedRoute>
                <Exam />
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
            path="/create-exam"
            element={
              <ProtectedRoute>
                <CreateExam />
              </ProtectedRoute>
            }
          />
          <Route
            path="/real-exam"
            element={
              
                <RealExamList />
             
            }
          />
          <Route
            path="/random-exam/:subjectSlug/:startSlug/:endSlug/:count"
            element={
              <ProtectedRoute>
                <RandomExam />
              </ProtectedRoute>
            }
          />

          <Route
            path="/midterm-exam"
            element={
              <ProtectedRoute>
                <MidtermExam />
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
            path="/my-exams"
            element={
              <ProtectedRoute>
                <MyExams />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher-exams/play/:examId"
            element={
              <ProtectedRoute>
                <TeacherPlayExam />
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
          <Route
            path="/retry-wrong"
            element={
              <ProtectedRoute>
                <RetryWrongLiveExam />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher-exams/edit/:examId"
            element={
              <ProtectedRoute>
                <EditTeacherExam />
              </ProtectedRoute>
            }
          />

          <Route
            path="/view-exam/:examId"
            element={
              <ProtectedRoute>
                <ViewExam />
              </ProtectedRoute>
            }
          />
          <Route
            path="/real-exam/:examId"
            element={
             
                <RealExam />
            
            }
          />
        </Route>

        {/* ---------- صفحات احراز هویت ---------- */}

<Route path="/exam-landing/:chapterId" element={<ExamLanding />} />
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/requestOtp" element={<RequestOtp />} />

        <Route path="/verify" element={<VerifyOtp />} />

        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </Suspense>
  );
}

export default App;
