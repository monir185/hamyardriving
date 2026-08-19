export default function QuestionCard({ question, index, updateQuestion }) {
  return (
    <div className="px-5 question-card">
      <h3>سوال {index + 1}</h3>

      <textarea
        placeholder="متن سوال"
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
<div className="text-end">
      <label>
        پاسخ صحیح:
        <select
        className="mt-3"
          value={question.correct_answer}
          onChange={(e) => updateQuestion(index, 'correct_answer', Number(e.target.value))}
        >
          <option value="1">گزینه 1</option>
          <option value="2">گزینه 2</option>
          <option value="3">گزینه 3</option>
          <option value="4">گزینه 4</option>
        </select>
      </label>
      </div>
    </div>
  );
}
