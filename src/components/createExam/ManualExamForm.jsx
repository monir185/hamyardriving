import QuestionCard from "./QuestionCard";

export default function ManualExamForm({
  questions,
  updateQuestion,
  addQuestion,
  createManualExam,
}) {
  return (
    <>
      {questions.map((question, index) => (
        <QuestionCard
          key={index}
          question={question}
          index={index}
          updateQuestion={updateQuestion}
        />
      ))}

      <div className="button-container">
        <button
          className="secondary-btn"
          onClick={addQuestion}
        >
          ➕ افزودن سوال
        </button>

        <button
          className="primary-btn"
          onClick={createManualExam}
        >
          📄 ساخت آزمون
        </button>
      </div>
    </>
  );
}