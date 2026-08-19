import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

import '../assets/scss/CreateExam.scss';

import { createTeacherExam } from '../api/examApi';

import ManualExamForm from '../components/createExam/ManualExamForm';

export default function CreateExam() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');

  const [questions, setQuestions] = useState([
    {
      question_text: '',
      option1: '',
      option2: '',
      option3: '',
      option4: '',
      correct_answer: 1,
    },
  ]);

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

  const updateQuestion = (index, field, value) => {
    const temp = [...questions];

    temp[index][field] = value;

    setQuestions(temp);
  };

  const createManualExam = async () => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!title.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'عنوان آزمون را وارد کنید',
        confirmButtonText: 'باشه',
      });
      return;
    }

    if (questions.length === 0) {
      Swal.fire({
        icon: 'error',
        title: 'حداقل یک سوال وارد کنید',
        confirmButtonText: 'باشه',
      });
      return;
    }

    const invalidQuestion = questions.some(
      (q) =>
        !q.question_text.trim() ||
        !q.option1.trim() ||
        !q.option2.trim() ||
        !q.option3.trim() ||
        !q.option4.trim(),
    );

    if (invalidQuestion) {
      Swal.fire({
        icon: 'error',
        title: 'همه فیلدهای سوالات را تکمیل کنید',
        confirmButtonText: 'باشه',
      });
      return;
    }

    try {
      const res = await createTeacherExam({
        owner: user.id,

        title,

        questions,
      });

      navigate(`/my-exams`);
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: 'error',
        title: error?.response?.data?.message || 'خطا در ذخیره آزمون',
        confirmButtonText: 'باشه',
      });
    }
  };

  return (
    <div className="auth-page app-page">
      <div className="auth-cardglassGard">
        <h1>✍️ ساخت آزمون</h1>

        <label>عنوان آزمون:</label>

        <input
          className="form-input"
          placeholder="مثلاً: آزمون ریاضی"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <ManualExamForm
          questions={questions}
          updateQuestion={updateQuestion}
          addQuestion={addQuestion}
          createManualExam={createManualExam}
        />
      </div>
    </div>
  );
}
