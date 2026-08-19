import { useEffect, useRef, useState } from 'react';

import { Helmet } from 'react-helmet-async';

import Swal from 'sweetalert2';

import { useNavigate, useParams } from 'react-router-dom';

import { createRandomExam, saveExamResult } from '../api/examApi';

import { useSubject } from '../context/SubjectContext';

import ExamGame from '../components/Exam/ExamGame';

import ExamResult from '../components/Exam/ExamResult';

import '../App.css';
import '../assets/scss/exam.scss';
export default function RandomExam() {
  const user = JSON.parse(localStorage.getItem('user'));

  const navigate = useNavigate();

  const { subject } = useSubject();

  const {
    subjectSlug,

    startSlug,

    endSlug,

    count,
  } = useParams();
  const [questions, setQuestions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [current, setCurrent] = useState(0);

  const [score, setScore] = useState(0);

  const [answered, setAnswered] = useState(false);

  const [selected, setSelected] = useState(null);

  const [answers, setAnswers] = useState([]);

  const [stars, setStars] = useState([]);

  const [page, setPage] = useState('game');
  const correctAudio = useRef(new Audio('/sounds/correct.ogg'));

  const wrongAudio = useRef(new Audio('/sounds/wrong.ogg'));
  useEffect(() => {
    if (!subjectSlug || !startSlug || !endSlug || !count) {
      navigate('/home');

      return;
    }

    const loadQuestions = async () => {
      try {
        const res = await createRandomExam(
          startSlug,

          endSlug,

          count,
        );

        setQuestions(res.data);
      } catch (err) {
        console.log(err);

        Swal.fire({
          icon: 'error',

          title: 'خطا در دریافت سوالات',
        });
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, [subjectSlug, startSlug, endSlug, count, navigate]);
  const firstQuestion = questions.length ? questions[0] : null;

  const examTitle = firstQuestion
    ? `آزمون آنلاین ${firstQuestion.subject_title}
از فصل ${firstQuestion.chapter_title}`
    : 'آزمون آنلاین';

  const examDescription = firstQuestion
    ? `شرکت در آزمون آنلاین ${firstQuestion.subject_title}
پایه ${firstQuestion.grade_title}
همراه با پاسخنامه تشریحی.`
    : 'آزمون آنلاین';

  const canonicalUrl = `https://hamyardars.ir/random-exam/${subjectSlug}/${startSlug}/${endSlug}/${count}`;
  // =====================
  // ذخیره نتیجه
  // =====================

  const saveResult = async () => {
    try {
      await saveExamResult({
        student: user?.id,

        grade: firstQuestion?.grade,

        subject: firstQuestion?.subject,

        chapter: firstQuestion?.chapter,

        score,

        total_questions: questions.length,
      });

      Swal.fire({
        icon: 'success',

        title: 'نتیجه آزمون ذخیره شد',

        confirmButtonText: 'باشه',
      });
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: 'error',

        title: 'خطا در ذخیره نتیجه',
      });
    }
  };
  // =====================
  // ستاره‌ها
  // =====================

  const createStars = () => {
    const arr = [];

    for (let i = 0; i < 15; i++) {
      arr.push({
        id: Date.now() + i,

        left: Math.random() * 100,

        duration: Math.random() * 2 + 1,
      });
    }

    setStars(arr);

    setTimeout(() => {
      setStars([]);
    }, 2500);
  };
  const q = questions[current];

  const checkAnswer = (index) => {
    if (answered || !q) return;

    setSelected(index);

    setAnswered(true);

    if (index + 1 === q.correct_answer) {
      correctAudio.current.play();

      createStars();

      setScore((prev) => prev + 10);

      setAnswers((prev) => [...prev, '✅ درست']);
    } else {
      wrongAudio.current.play();

      const correctText = [q.option1, q.option2, q.option3, q.option4][q.correct_answer - 1];

      setAnswers((prev) => [...prev, `❌ نادرست (پاسخ صحیح: ${correctText})`]);
    }
  };
  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);

      setAnswered(false);

      setSelected(null);
    } else {
      setPage('result');
    }
  };
  const restart = () => {
    navigate('/home');
  };
  if (loading) {
    return <h2>در حال بارگذاری...</h2>;
  }

  if (!questions.length) {
    return <h2>سوالی یافت نشد</h2>;
  }
  const options = [q.option1, q.option2, q.option3, q.option4];
  return (
    <>
      <Helmet>
        <title>{examTitle}</title>

        <meta name="description" content={examDescription} />

        <meta
          name="keywords"
          content={`

${firstQuestion?.subject_title ?? ''},

${firstQuestion?.chapter_title ?? ''},

نمونه سوال,

آزمون آنلاین,

تست چهار گزینه ای

`}
        />

        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:title" content={examTitle} />

        <meta property="og:description" content={examDescription} />

        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',

            '@type': 'Quiz',

            name: examTitle,

            description: examDescription,

            inLanguage: 'fa',

            educationalLevel: firstQuestion?.grade_title,

            about: firstQuestion?.subject_title,

            publisher: {
              '@type': 'Organization',

              name: 'همیار آموزش',
            },
          })}
        </script>
      </Helmet>
      <div className="exam-page">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: `${star.left}vw`,

              animationDuration: `${star.duration}s`,
            }}
          >
            ⭐
          </div>
        ))}

        {page === 'game' && (
          <ExamGame
            examTitle={examTitle}
            user={user}
            current={current}
            q={q}
            options={options}
            answered={answered}
            selected={selected}
            checkAnswer={checkAnswer}
            nextQuestion={nextQuestion}
            score={score}
          />
        )}

        {page === 'result' && (
          <ExamResult
            user={user}
            score={score}
            answers={answers}
            activeQuestions={questions}
            saveResult={saveResult}
            restart={restart}
          />
        )}
      </div>
    </>
  );
}
