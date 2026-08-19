import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';

import { getTeacherExam, updateTeacherExam } from '../api/examApi';

import '../assets/scss/CreateExam.scss';

export default function ViewExam() {
  const { examId } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState('');

  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    loadExam();
  }, []);

  const loadExam = async () => {
    try {
      const res = await getTeacherExam(examId);

      setTitle(res.data.title);

      setQuestions(res.data.questions || []);
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: 'error',
        title: 'خطا در دریافت آزمون‌ها',
        confirmButtonText: 'باشه',
      });
    } finally {
      setLoading(false);
    }
  };

  const updateQuestion = (index, field, value) => {
    const temp = [...questions];

    temp[index][field] = value;

    setQuestions(temp);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question_text: '',
        option1: '',
        option2: '',
        option3: '',
        option4: '',
        correct_answer: 1,
      },
    ]);
  };

  const removeQuestion = (index) => {
    const temp = [...questions];

    temp.splice(index, 1);

    setQuestions(temp);
  };

  const saveChanges = async () => {
    try {
      await updateTeacherExam(examId, {
        title,
        questions,
      });

      Swal.fire({
        icon: 'success',
        title: 'تغییرات ذخیره شد',
        confirmButtonText: 'باشه',
      });
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: 'error',
        title: 'خطا در ذخیره تغییرات',
        confirmButtonText: 'باشه',
      });
    }
  };

  const startExam = async () => {
    try {
      await updateTeacherExam(examId, {
        title,
        questions,
      });

      navigate(`/exam/${examId}`);
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: 'error',
        title: 'خطا در ذخیره آزمون',
        confirmButtonText: 'باشه',
      });
    }
  };

  const shareExam = () => {
    const link = `${window.location.origin}/exam/${examId}`;

    navigator.clipboard.writeText(link);

    Swal.fire({
      icon: 'success',
      title: 'لینک آزمون کپی شد',
      confirmButtonText: 'باشه',
    });
  };

  if (loading) {
    return <h2>در حال دریافت آزمون...</h2>;
  }

  return (
    <div className="create-exam-page">
      <div className="page-cardglassGard">
        <h1>✏️ مشاهده و ویرایش آزمون</h1>

        <label>عنوان آزمون:</label>

        <input className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} />

        {questions.map((question, index) => (
          <div key={index} className="question-cardglassGard">
            <h3>سوال {index + 1}</h3>

            <textarea
              value={question.question_text}
              onChange={(e) => updateQuestion(index, 'question_text', e.target.value)}
            />

            <input
              placeholder="گزینه 1"
              value={question.option1}
              onChange={(e) => updateQuestion(index, 'option1', e.target.value)}
            />

            <input
              placeholder="گزینه 2"
              value={question.option2}
              onChange={(e) => updateQuestion(index, 'option2', e.target.value)}
            />

            <input
              placeholder="گزینه 3"
              value={question.option3}
              onChange={(e) => updateQuestion(index, 'option3', e.target.value)}
            />

            <input
              placeholder="گزینه 4"
              value={question.option4}
              onChange={(e) => updateQuestion(index, 'option4', e.target.value)}
            />

            <label>
              پاسخ صحیح:
              <select
                value={question.correct_answer}
                onChange={(e) => updateQuestion(index, 'correct_answer', parseInt(e.target.value))}
              >
                <option value="1">گزینه 1</option>

                <option value="2">گزینه 2</option>

                <option value="3">گزینه 3</option>

                <option value="4">گزینه 4</option>
              </select>
            </label>

            <br />

            <button className="secondary-btn" onClick={() => removeQuestion(index)}>
              🗑 حذف سوال
            </button>
          </div>
        ))}

        <div className="button-container">
          <button className="secondary-btn" onClick={addQuestion}>
            ➕ افزودن سوال
          </button>

          <button className="secondary-btn" onClick={saveChanges}>
            💾 ذخیره تغییرات
          </button>

          <button className="primary-btn" onClick={startExam}>
            ▶️ شروع آزمون
          </button>

          <button className="primary-btn" onClick={shareExam}>
            🔗 اشتراک گذاری
          </button>
        </div>
      </div>
    </div>
  );
}
