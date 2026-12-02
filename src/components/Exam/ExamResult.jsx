import { useState } from 'react';

import {
  POINTS_PER_QUESTION,
  PRACTICE_PASS_PERCENT,
  REAL_EXAM_PASS_SCORE,
  REAL_EXAM_QUESTIONS,
} from '../../config/exam';

import { TYPE_BADGE, getTitleParts } from './ExamHeader';

import '../../assets/scss/components/exam/ExamResult.scss';

const STATUS_LABEL = {
  correct: '✅ صحیح',
  wrong: '❌ نادرست',
  unanswered: '❓ بدون پاسخ',
};

// پاسخ ثبت‌شده؟ (placeholder سؤال‌های بی‌پاسخ isAnswered:false دارند)
const isAnswered = (answer) => Boolean(answer) && answer.isAnswered !== false;

const getStatus = (answer) => {
  if (!isAnswered(answer)) return 'unanswered';

  return answer.isCorrect ? 'correct' : 'wrong';
};

// یک گزینه (متن و/یا عکس) با برچسب مشخص؛ هر عکس فقط یک بار نمایش داده می‌شود
function AnswerBlock({ variant, label, text, image }) {
  if (!text && !image) return null;

  return (
    <div className={`result-answer result-answer--${variant}`}>
      <span className="result-answer__label">{label}</span>

      {text && <p className="result-answer__text">{text}</p>}

      {image && (
        <img src={image} alt={text || label} className="result-answer__img" loading="lazy" />
      )}
    </div>
  );
}

export default function ExamResult({
  user,
  score,
  answers,
  activeQuestions,
  saveResult,
  saveState = 'idle',
  savedResult = null,
  restart,
  retryWrongQuestions,
  retryExam,
  examType,
  examInfo,
  examId,
  onLogin,
}) {
  const [filter, setFilter] = useState('all');

  // عنوان آزمون (همان عنوانی که بالای صفحه‌ی آزمون نمایش داده می‌شود)
  const examBadge = TYPE_BADGE[examType];
  const titleParts = getTitleParts({ type: examType, examInfo: examInfo || {}, examId });

  const statuses = activeQuestions.map((_, index) => getStatus(answers[index]));

  const correctCount = statuses.filter((s) => s === 'correct').length;
  const wrongCount = statuses.filter((s) => s === 'wrong').length;
  const unansweredCount = statuses.filter((s) => s === 'unanswered').length;

  const totalQuestions = activeQuestions.length;

  // ---------- نمره، درصد و قبولی ----------
  // بعد از ذخیره: همه‌چیز از پاسخ سرور (منبع حقیقت واحد).
  // قبل از ذخیره: محاسبه‌ی محلی با همان قاعده‌ی سرور (تقسیم صحیح، بدون گرد کردن).
  const isRealExam = examType === 'real';

  const localTotalScore = totalQuestions * POINTS_PER_QUESTION;

  const localPercent = totalQuestions
    ? Math.floor((correctCount * 100) / totalQuestions)
    : 0;

  const localPassed = (() => {
    if (!totalQuestions) return false;

    if (isRealExam) {
      const required = Math.ceil(
        (totalQuestions * REAL_EXAM_PASS_SCORE) / REAL_EXAM_QUESTIONS,
      );

      return correctCount * POINTS_PER_QUESTION >= required;
    }

    return correctCount * 100 >= totalQuestions * PRACTICE_PASS_PERCENT;
  })();

  const shownScore = savedResult ? savedResult.score : score;
  const totalScore = savedResult?.max_score ?? localTotalScore;
  const percent = savedResult ? savedResult.percent : localPercent;
  const passed = savedResult ? savedResult.passed : localPassed;

  // آزمون «مجدد از پاسخ‌های نادرست» طبق طراحی محصول ذخیره نمی‌شود، پس هم
  // دکمه‌ی «آزمون از پاسخ‌های نادرست» و هم دکمه‌ی «ذخیره نتیجه» برایش نمایش
  // داده نمی‌شوند (وگرنه کاربر انتظار ذخیره شدن نتیجه را دارد که اتفاق نمی‌افتد).
  const isRetryLive = examType === 'retry-live';
const isRetryMode = examType === 'retry' || examType === 'retry-live';
  const canRetryWrong = !isRetryLive && wrongCount > 0;

  const filters = [
    { key: 'all', label: 'همه', count: activeQuestions.length },
    { key: 'wrong', label: 'نادرست', count: wrongCount },
    { key: 'unanswered', label: 'بدون پاسخ', count: unansweredCount },
  ].filter((item) => item.key === 'all' || item.count > 0);

  return (
   
    <div id="resultPage" className="exam-result h-100">
       <div className='glass-result-card'>
      <div className="result-header">
       

        {(examBadge || titleParts.length > 0) && (
          <div className="result-exam-title">
            {examBadge && <span className="result-exam-badge">{examBadge}</span>}

            {titleParts.length > 0 && (
              <h3>
                {titleParts.map((part, index) => (
                  <span key={part}>
                    {index > 0 && <span className="divider"> | </span>}

                    {part}
                  </span>
                ))}
              </h3>
            )}
          </div>
        )}

        {user && <h4>{user.name} عزیز، نتیجه‌ی 
          
          آزمون  شما</h4>}
      </div>

      {/* ---------- خلاصه‌ی نتیجه ---------- */}
      <div className="result-summary">
        <div className="result-score">
          <div className="result-score__value">
            {shownScore}

            <small> از {totalScore}</small>
          </div>

          <div
            className="result-progress"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div style={{ width: `${percent}%` }} />
          </div>

          <span className="result-score__percent">{percent}% موفقیت</span>

          {!isRetryLive && (
            <div
              className={`result-verdict result-verdict--${passed ? 'pass' : 'fail'}`}
              style={{
                marginTop: 8,
                fontWeight: 700,
                color: passed ? '#06d6a0' : '#ef476f',
              }}
            >
              {passed ? '✅ قبول' : '❌ مردود'}
            </div>
          )}
        </div>

        <div className="result-stats">
          <div className="result-stat result-stat--correct">
            <strong>{correctCount}</strong>
            <span>پاسخ صحیح</span>
          </div>

          <div className="result-stat result-stat--wrong">
            <strong>{wrongCount}</strong>
            <span>پاسخ نادرست</span>
          </div>

          {unansweredCount > 0 && (
            <div className="result-stat result-stat--unanswered">
              <strong>{unansweredCount}</strong>
              <span>بدون پاسخ</span>
            </div>
          )}
        </div>
      </div>

      <hr />

      {/* ---------- فیلتر سؤال‌ها ---------- */}
      {filters.length > 1 && (
        <div className="result-filters" role="tablist">
          {filters.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={filter === item.key}
              className={`result-filter ${filter === item.key ? 'is-active' : ''}`}
              onClick={() => setFilter(item.key)}
            >
              {item.label} ({item.count})
            </button>
          ))}
        </div>
      )}

      {/* ---------- مرور سؤال‌ها ---------- */}
      <div className="answer-list">
        {activeQuestions.map((question, index) => {
          const status = statuses[index];

          if (filter !== 'all' && status !== filter) return null;

          const answer = answers[index];

          const correctOption = question.options?.find((o) => o.is_correct);

          const correctText = answer?.correct || correctOption?.text;

          const correctImage = answer?.correctImage || correctOption?.image;

          return (
            <article key={question.id} className={`result-card result-card--${status}`}>
              <header className="result-card__head">
                <span className="result-card__num">{index + 1}</span>

                <h5 className="result-card__title">{question.title}</h5>

                <span className={`result-badge result-badge--${status}`}>
                  {STATUS_LABEL[status]}
                </span>
              </header>

              {question.image && (
                <img src={question.image} alt="" className="result-card__img" loading="lazy" />
              )}

              <div className="result-card__answers">
                {status === 'correct' && (
                  <AnswerBlock
                    variant="correct"
                    label="پاسخ شما (صحیح)"
                    text={answer.selected || correctText}
                    image={answer.selectedImage || correctImage}
                  />
                )}

                {status === 'wrong' && (
                  <>
                    <AnswerBlock
                      variant="wrong"
                      label="پاسخ شما"
                      text={answer.selected}
                      image={answer.selectedImage}
                    />

                    <AnswerBlock
                      variant="correct"
                      label="پاسخ صحیح"
                      text={correctText}
                      image={correctImage}
                    />
                  </>
                )}

                {status === 'unanswered' && (
                  <AnswerBlock
                    variant="correct"
                    label="پاسخ صحیح"
                    text={correctText}
                    image={correctImage}
                  />
                )}
              </div>

              {question.explanation && (
                <details className="result-explanation" open={status === 'wrong'}>
                  <summary>توضیح سؤال</summary>

                  <p>{question.explanation}</p>
                </details>
              )}
            </article>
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
          <button
            className="primary-btn"
            onClick={saveResult}
            disabled={saveState !== 'idle'}
          >
            {saveState === 'saved'
              ? '✓ ذخیره شد'
              : saveState === 'saving'
                ? 'در حال ذخیره...'
                : '💾 ذخیره نتیجه'}
          </button>
        )}

        <button className="secondary-btn" onClick={retryExam}>
          🔄 آزمون مجدد
        </button>

        {canRetryWrong && (
          <button className="danger-btn" onClick={retryWrongQuestions}>
            آزمون از پاسخ های نادرست
          </button>
        )}
      </div>
    </div>
    </div>
  );
}
