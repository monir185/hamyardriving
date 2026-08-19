import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import QuestionCard from "../components/createExam/QuestionCard";

import {
  getTeacherExam,
  updateTeacherExam,
  deleteTeacherExam,
} from "../api/examApi";

export default function EditTeacherExam() {

  const { examId } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");

  const [questions, setQuestions] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
  loadExam();
}, [examId]);

  const loadExam = async () => {
  try {
    const res = await getTeacherExam(examId);

    setTitle(res.data.title);
    setQuestions(res.data.questions);
  } catch (err) {
    console.log(err);
    Swal.fire({
      icon: "error",
      title: "خطا در دریافت آزمون",
    });
  } finally {
    setLoading(false);
  }
};
  const updateQuestion = (index, field, value) => {

    const copy = [...questions];

    copy[index][field] = value;

    setQuestions(copy);

  };

  const saveExam = async () => {

    try {

      await updateTeacherExam(examId, {

        title,

        questions,

      });

      Swal.fire({

        icon: "success",

        title: "آزمون با موفقیت ویرایش شد",

      });

    } catch (err) {

      console.log(err);

      Swal.fire({

        icon: "error",

        title: "خطا در ویرایش آزمون",

      });

    }

  };

  const removeExam = async () => {

    const result = await Swal.fire({

      title: "حذف آزمون",

      text: "آیا مطمئن هستید؟",

      icon: "warning",

      showCancelButton: true,

      confirmButtonText: "بله",

      cancelButtonText: "خیر",

    });

    if (!result.isConfirmed) return;

    try {

      await deleteTeacherExam(examId);

      Swal.fire({

        icon: "success",

        title: "آزمون حذف شد",

      });

      navigate("/teacher-exams");

    } catch (err) {

      console.log(err);

      Swal.fire({

        icon: "error",

        title: "خطا در حذف آزمون",

      });

    }

  };

  if (loading) {

    return <h2>در حال بارگذاری...</h2>;

  }

  return (

    <div className="container p-5">

      <div className="glass-card container p-5">

        <h2 className="mb-4">

          ویرایش آزمون

        </h2>

        <input

          className="form-control mb-4"

          value={title}

          placeholder="عنوان آزمون"

          onChange={(e) =>
            setTitle(e.target.value)
          }

        />

        {questions.map((question, index) => (

          <QuestionCard

            key={question.id}

            question={question}

            index={index}

            updateQuestion={updateQuestion}

          />

        ))}

        <div className="d-flex gap-3 mt-4">

          <button

          
            onClick={saveExam}

          >

            ویرایش آزمون

          </button>

          <button

           

            onClick={removeExam}

          >

            حذف آزمون

          </button>

        </div>

      </div>

    </div>

  );

}