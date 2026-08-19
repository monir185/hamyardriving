export default function ExamTypeSelector({
  examType,
  setExamType,
}) {
  return (
    <div className="type-box">

      <label>
        <input
          type="radio"
          checked={examType === "random"}
          onChange={() => setExamType("random")}
        />

        تولید آزمون از بانک سوال
      </label>

      <label>
        <input
          type="radio"
          checked={examType === "manual"}
          onChange={() => setExamType("manual")}
        />

        ورود دستی سوالات
      </label>

    </div>
  );
}