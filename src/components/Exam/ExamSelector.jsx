export default function ExamSelector({
  questions,
  startExamPart
}) {

  return (
    <div className="exam-selector">

      <h2>انتخاب آزمون</h2>

      {
        Array.from({
          length: Math.ceil(
            questions.length / 20
          )
        }).map((_, index) => (

          <button
            key={index}
            className="exam-part-btn"
            onClick={() =>
              startExamPart(index)
            }
          >
            آزمون شماره {index + 1}
          </button>

        ))
      }

    </div>
  );
}