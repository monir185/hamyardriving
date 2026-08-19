import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";

export default function MidtermExam() {

  const navigate = useNavigate();
const location = useLocation();
const chapters =
  location.state?.chapters || [];
  const [start, setStart] =
    useState("");

  const [end, setEnd] =
    useState("");

  const [count, setCount] =
    useState(20);

  const startExam = () => {

    if (!start || !end) {
Swal.fire({
                icon: "error",
              title: "بازه درس را انتخاب کنید",
                 confirmButtonText: 'باشه'
               });
       
    

      return;
    }

    navigate(
    `/random-exam/${subject.slug}/${startChapter.slug}/${endChapter.slug}/${count}`
);

  };

  return (

    <div className="midterm-page container p-5">

      <h2>
        📝 آزمون چند درس
      </h2>
      <div className="glass-card w-50 p-5 text-white text-end">
<h4>از کدام درس تا کدام درس می‌خواهید آزمون بگیرید؟</h4>
    <div>
  <label className="my-2">
    از درس:
  </label>

  <select
    value={start}
    onChange={(e) =>
      setStart(e.target.value)
    }
  >
    <option value="">
      انتخاب درس
    </option>

    {chapters.map((ch) => (
      <option
        key={ch.id}
        value={ch.id}
      >
        {ch.title}
      </option>
    ))}
  </select>
</div>

<div>
  <label className="my-2">
    تا درس:
  </label>

  <select
    value={end}
    onChange={(e) =>
      setEnd(e.target.value)
    }
  >
    <option value="">
      انتخاب درس
    </option>

    {chapters.map((ch) => (
      <option
        key={ch.id}
        value={ch.id}
      >
        {ch.title}
      </option>
    ))}
  </select>
</div>

      <div>

        <label className="my-2">
          تعداد سوالات:
        </label>

        <input
          type="number"
          value={count}
          onChange={(e) =>
            setCount(e.target.value)
          }
        />

      </div>

      <button
      className="w-100 mt-3"
        onClick={startExam}
      >
        شروع آزمون
      </button>

    </div>
</div>
  );
}
