import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { getTeacherExam } from '../api/examApi';
import ExamResult from '../components/Exam/ExamResult';

import ExamGame from '../components/Exam/ExamGame';

import '../App.css';
import '../assets/scss/exam.scss';

export default function Exam() {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();
  const { examId } = useParams();

  // =====================
  // STATE
  // =====================
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [examTitle, setExamTitle] = useState('');
  const [answers, setAnswers] = useState([]); // 🔥 FIXED

  const [stars, setStars] = useState([]);
  const [page, setPage] = useState('game');

  // =====================
  // AUDIO
  // =====================
  const correctAudio = useRef(new Audio('/sounds/correct.ogg'));
  const wrongAudio = useRef(new Audio('/sounds/wrong.ogg'));
  const restart = () => {
    navigate('/home');
  };

  // =====================
  // LOAD QUESTIONS
  // =====================
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const res = await getTeacherExam(examId);

        setQuestions(res?.data?.questions);
        setExamTitle(res.data.title);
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

    load();
  }, [examId]);

  // =====================
  // STARS EFFECT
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

  // =====================
  // CURRENT QUESTION
  // =====================
  const q = questions[current];

  // =====================
  // CHECK ANSWER
  // =====================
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

  // =====================
  // NEXT QUESTION
  // =====================
  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
      setAnswered(false);
      setSelected(null);
    } else {
      setPage('result');
    }
  };

  // =====================
  // LOADING
  // =====================
  if (loading) {
    return <h2>در حال بارگذاری...</h2>;
  }

  if (!questions.length) {
    return <h2>سوالی برای این آزمون ثبت نشده است</h2>;
  }

  const options = [q.option1, q.option2, q.option3, q.option4];

  return (
    <div className="exam-page">
      {/* ⭐ STARS */}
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

      {/* GAME */}
      {page === 'game' && (
        <ExamGame
          user={null}
          examTitle={examTitle}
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
          user={null}
          score={score}
          answers={answers}
          activeQuestions={questions}
          restart={restart}
        />
      )}
    </div>
  );
}
