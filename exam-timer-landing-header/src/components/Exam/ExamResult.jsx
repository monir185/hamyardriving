import { POINTS_PER_QUESTION } from '../../config/exam';

export default function ExamResult({
  user,
  score,
  answers,
  activeQuestions,
  saveResult,
  restart,
  retryWrongQuestions,
  retryExam,
  examType,
  onLogin,
}) {
  const totalScore = activeQuestions.length * POINTS_PER_QUESTION;

  const percent = activeQuestions.length ? Math.round((score / totalScore) * 100) : 0;

  const correctCount = answers.filter((a) => a?.isCorrect).length;

  const wrongCount = answers.filter((a) => a && !a.isCorrect).length;

  // آزمون «مجدد از پاسخ‌های نادرست» طبق طراحی محصول ذخیره نمی‌شود، پس
  // دکمه‌ی «ذخیره نتیجه» برایش نمایش داده نمی‌شود.
  const isRetryLive = examType === 'retry-live';

  // در هر دو حالت آزمون از نادرست‌ها (retry و retry-live) به‌جای «آزمون مجدد»
  // دکمه‌ی «آزمون از پاسخ‌های نادرست» نمایش داده می‌شود.
  const isRetryMode = examType === 'retry' || examType === 'retry-live';

  const canRetryWrong = wrongCount > 0;
console.log("examType:",examType)
  return (
    <div id="resultPage" className="glass-card exam-result">
      <div className="result-header">
        <h2>🎉 پایان آزمون</h2>

        {user && <h4>{user.name} عزیز</h4>}
      </div>
      <div>
        <div className="result-summary-table-wrapper">
          <table className="result-summary-table">
            <tbody>
              <tr>
                <td>امتیاز</td>
                <td>
                  <strong>
                    {score} از {totalScore}
                  </strong>
                </td>
              </tr>

              <tr>
                <td>درصد موفقیت</td>
                <td>
                  <strong>{percent}%</strong>
                </td>
              </tr>

              <tr>
                <td>پاسخ صحیح</td>
                <td>
                  <strong>{correctCount}</strong>
                </td>
              </tr>

              <tr>
                <td>پاسخ نادرست</td>
                <td>
                  <strong>{wrongCount}</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <hr />

      <div className="answer-list">
        {activeQuestions.map((question, index) => {
          const answer = answers[index];

          const correctOption = question.options?.find((o) => o.is_correct);

          if (!answer) {
            return (
              <div key={question.id} className="answer-card">
                <p>
                  <strong>سؤال {index + 1}</strong>

                  {' - '}

                  {question.title}
                </p>

                <p className="unanswered">❓ پاسخی ثبت نشده است</p>

                <hr />
              </div>
            );
          }

          return (
            <div key={question.id} className="answer-card">
              <p>
                {answer.isCorrect ? (
                  <span className="correct-answer">✅</span>
                ) : (
                  <span className="wrong-answer">❌</span>
                )}

                <span>
                  <strong>{index + 1}</strong>
                </span>
                {' - '}

                {question.title}
              </p>

              {question.image && <img src={question.image} alt="" className="question-image" />}

              {answer.selectedImage && (
                <img src={answer.selectedImage} alt="" className="option-image" />
              )}

              <p>
                <strong>پاسخ صحیح :</strong> {answer.correct || correctOption?.text}
              </p>

              {(answer.correctImage || correctOption?.image) && (
                <img
                  src={answer.correctImage || correctOption?.image}
                  alt=""
                  className="option-image"
                />
              )}

              {question.explanation && (
                <div className="question-explanation">
                  <h5>توضیح سؤال</h5>

                  <p>{question.explanation}</p>
                </div>
              )}
              <hr />
            </div>
          );
        })}
      </div>

      {!user && onLogin && (
        <div className="text-center mb-3">
          <p>برای ذخیره‌ی نتیجه و دسترسی به بقیه‌ی آزمون‌ها وارد حساب کاربری خود شوید.</p>

          <button className="primary-btn" onClick={onLogin}>
            ورود / ثبت‌نام
          </button>
        </div>
      )}

      <div className="result-buttons mb-5">
  {user && !isRetryLive && (
    <button className="primary-btn" onClick={saveResult}>
      💾 ذخیره نتیجه
    </button>
  )}

  {/* آزمون عادی: دکمه‌ی «آزمون مجدد» */}
  {!isRetryMode && (
    <button className="secondary-btn" onClick={retryExam}>
      🔄 آزمون مجدد
    </button>
  )}

  {/* آزمون از نادرست‌ها (retry و retry-live): فقط این دکمه */}
  {canRetryWrong && (
    <button className="danger-btn" onClick={retryWrongQuestions}>
      آزمون از پاسخ‌های نادرست
    </button>
  )}
</div>
    </div>
  );
}
