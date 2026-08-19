import { useState } from "react";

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
}) {

    const [showAnswerSheet, setShowAnswerSheet] = useState(false);

    // ---------------------------------------------
    // امتیاز
    // ---------------------------------------------

    const totalScore =
        activeQuestions.length * 10;

    const questions =
        JSON.parse(
            sessionStorage.getItem(
                "retryWrongQuestions"
            ) || "[]"
        );

    const percent =
        activeQuestions.length
            ? Math.round(
                (score / totalScore) * 100
            )
            : 0;

    const correctCount =
        answers.filter(
            (a) => a?.isCorrect
        ).length;

    const wrongCount =
        answers.filter(
            (a) =>
                a &&
                !a.isCorrect
        ).length;


    // ---------------------------------------------
    // پیدا کردن گزینه انتخاب شده
    // ---------------------------------------------

    const getSelectedOptionId = (answer) => {

        if (!answer) {
            return null;
        }

        return (
            answer.selectedOptionId ||
            answer.selectedOption ||
            answer.optionId ||
            answer.selected
        );

    };


    // ---------------------------------------------
    // بررسی انتخاب گزینه
    // ---------------------------------------------

    const isSelectedOption = (
        option,
        answer
    ) => {

        const selected =
            getSelectedOptionId(
                answer
            );

        if (!selected) {
            return false;
        }

        // اگر id ذخیره شده باشد
        if (
            option.id &&
            String(option.id) ===
            String(selected)
        ) {
            return true;
        }

        // اگر text ذخیره شده باشد
        if (
            option.text &&
            option.text === selected
        ) {
            return true;
        }

        return false;
    };


    // ---------------------------------------------
    // آیا گزینه صحیح است؟
    // ---------------------------------------------

    const isCorrectOption = (
        option
    ) => {

        return (
            option.is_correct === true
        );

    };


    // ---------------------------------------------
    // کلاس گزینه در پاسخنامه آزمون واقعی
    // ---------------------------------------------

    const getOptionClass = (
        option,
        answer
    ) => {

        const selected =
            isSelectedOption(
                option,
                answer
            );

        const correct =
            isCorrectOption(
                option
            );


        // گزینه صحیح همیشه سبز
        if (correct) {

            return "answer-option correct-option";

        }


        // گزینه انتخاب شده ولی غلط
        if (selected && !correct) {

            return "answer-option wrong-option";

        }


        return "answer-option";

    };


    // ---------------------------------------------
    // Render
    // ---------------------------------------------

    return (

        <div
            id="resultPage"
            className="glass-card exam-result"
        >

            {/* ===================================== */}
            {/* Header */}
            {/* ===================================== */}

            <div className="result-header">

                <h2>
                    🎉 پایان آزمون
                </h2>

                <h4>
                    {user?.name} عزیز
                </h4>

            </div>


            {/* ===================================== */}
            {/* جدول نتیجه */}
            {/* ===================================== */}

            <div className="result-summary-table-wrapper">

                <table className="result-summary-table">

                    <tbody>

                        <tr>

                            <td>
                                امتیاز
                            </td>

                            <td>

                                <strong>
                                    {score}
                                    {" "}
                                    از
                                    {" "}
                                    {totalScore}
                                </strong>

                            </td>

                        </tr>


                        <tr>

                            <td>
                                درصد موفقیت
                            </td>

                            <td>

                                <strong>
                                    {percent}%
                                </strong>

                            </td>

                        </tr>


                        <tr>

                            <td>
                                پاسخ صحیح
                            </td>

                            <td>

                                <strong>
                                    {correctCount}
                                </strong>

                            </td>

                        </tr>


                        <tr>

                            <td>
                                پاسخ غلط
                            </td>

                            <td>

                                <strong>
                                    {wrongCount}
                                </strong>

                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>


            {/* ===================================== */}
            {/* پاسخنامه آزمون واقعی */}
            {/* ===================================== */}

            {examType === "real" && (

                <div className="real-answer-sheet">

                    {!showAnswerSheet ? (

                        <div className="answer-sheet-button-wrapper">

                            <button
                                type="button"
                                className="primary-btn"
                                onClick={() =>
                                    setShowAnswerSheet(true)
                                }
                            >
                                📋 نمایش پاسخنامه
                            </button>

                        </div>

                    ) : (

                        <>

                            <hr />

                            <h3 className="text-center mb-4">

                                📋 پاسخنامه آزمون

                            </h3>


                            <div className="answer-list">

                                {activeQuestions.map(
                                    (
                                        question,
                                        index
                                    ) => {

                                        const answer =
                                            answers[index];

                                        const correctOption =
                                            question.options?.find(
                                                (option) =>
                                                    option.is_correct
                                            );


                                        return (

                                            <div
                                                key={
                                                    question.id
                                                }
                                                className="answer-card"
                                            >

                                                {/* سؤال */}

                                                <p>

                                                    <strong>
                                                        سؤال{" "}
                                                        {index + 1}
                                                    </strong>

                                                    {" - "}

                                                    {
                                                        question.title
                                                    }

                                                </p>


                                                {/* تصویر سؤال */}

                                                {question.image && (

                                                    <img
                                                        src={
                                                            question.image
                                                        }
                                                        alt=""
                                                        className="question-image"
                                                    />

                                                )}


                                                {/* ================================= */}
                                                {/* گزینه ها */}
                                                {/* ================================= */}

                                                <div className="real-answer-options">

                                                    {question.options?.map(
                                                        (
                                                            option
                                                        ) => {

                                                            const selected =
                                                                isSelectedOption(
                                                                    option,
                                                                    answer
                                                                );

                                                            const correct =
                                                                isCorrectOption(
                                                                    option
                                                                );


                                                            return (

                                                                <div
                                                                    key={
                                                                        option.id
                                                                    }
                                                                    className={
                                                                        getOptionClass(
                                                                            option,
                                                                            answer
                                                                        )
                                                                    }
                                                                >
<div className="d-flex">
                                                                    <span className="option-text">

                                                                        {
                                                                            option.text
                                                                        }

                                                                    </span>


                                                                    {/* تصویر گزینه */}

                                                                    {option.image && (

                                                                        <img
                                                                            src={
                                                                                option.image
                                                                            }
                                                                            alt=""
                                                                            className="option-image"
                                                                        />

                                                                    )}

</div>
                                                                    {/* علامت */}

                                                                    {correct && (

                                                                        <span className="answer-status correct-status">

                                                                            ✓

                                                                        </span>

                                                                    )}


                                                                    {selected &&
                                                                        !correct && (

                                                                            <span className="answer-status wrong-status">

                                                                                ✕

                                                                            </span>

                                                                        )}

                                                                </div>

                                                            );

                                                        }
                                                    )}

                                                </div>


                                                {/* ================================= */}
                                                {/* توضیح */}
                                                {/* ================================= */}

                                                {question.explanation && (

                                                    <div className="question-explanation">

                                                        <h5>
                                                            توضیح سؤال
                                                        </h5>

                                                        <p>
                                                            {
                                                                question.explanation
                                                            }
                                                        </p>

                                                    </div>

                                                )}


                                                <hr />

                                            </div>

                                        );

                                    }
                                )}

                            </div>

                        </>

                    )}

                </div>

            )}


            {/* ===================================== */}
            {/* آزمون‌های غیر واقعی */}
            {/* ===================================== */}

            {examType !== "real" && (

                <>

                    <hr />

                    <div className="answer-list">

                        {activeQuestions.map(
                            (
                                question,
                                index
                            ) => {

                                const answer =
                                    answers[index];

                                const correctOption =
                                    question.options?.find(
                                        (o) =>
                                            o.is_correct
                                    );


                                if (!answer) {

                                    return (

                                        <div
                                            key={
                                                question.id
                                            }
                                            className="answer-card"
                                        >

                                            <p>

                                                <strong>
                                                    سؤال{" "}
                                                    {index + 1}
                                                </strong>

                                                {" - "}

                                                {
                                                    question.title
                                                }

                                            </p>

                                            <p className="unanswered">

                                                ❓ پاسخی ثبت نشده است

                                            </p>

                                            <hr />

                                        </div>

                                    );

                                }


                                return (

                                    <div
                                        key={
                                            question.id
                                        }
                                        className="answer-card"
                                    >

                                        <p>

                                            {answer.isCorrect ? (

                                                <span className="correct-answer">
                                                    ✅
                                                </span>

                                            ) : (

                                                <span className="wrong-answer">
                                                    ❌
                                                </span>

                                            )}


                                            <span>

                                                <strong>
                                                    {index + 1}
                                                </strong>

                                            </span>

                                            {" - "}

                                            {
                                                question.title
                                            }

                                        </p>


                                        {/* تصویر سؤال */}

                                        {question.image && (

                                            <img
                                                src={
                                                    question.image
                                                }
                                                alt=""
                                                className="question-image"
                                            />

                                        )}


                                        {/* انتخاب کاربر */}

                                        {answer.selectedImage && (

                                            <img
                                                src={
                                                    answer.selectedImage
                                                }
                                                alt=""
                                                className="option-image"
                                            />

                                        )}


                                        <p>

                                            <strong>
                                                پاسخ صحیح :
                                            </strong>

                                            {" "}

                                            {
                                                answer.correct ||
                                                correctOption?.text
                                            }

                                        </p>


                                        {/* تصویر پاسخ صحیح */}

                                        {(
                                            answer.correctImage ||
                                            correctOption?.image
                                        ) && (

                                            <img
                                                src={
                                                    answer.correctImage ||
                                                    correctOption?.image
                                                }
                                                alt=""
                                                className="option-image"
                                            />

                                        )}


                                        {/* توضیح */}

                                        {question.explanation && (

                                            <div className="question-explanation">

                                                <h5>
                                                    توضیح سؤال
                                                </h5>

                                                <p>
                                                    {
                                                        question.explanation
                                                    }
                                                </p>

                                            </div>

                                        )}


                                        <hr />

                                    </div>

                                );

                            }
                        )}

                    </div>

                </>

            )}


            {/* ===================================== */}
            {/* دکمه‌ها */}
            {/* ===================================== */}

            <div className="result-buttons mb-5">


                {/* ذخیره نتیجه */}

                {user && (

                    <button
                        className="primary-btn"
                        onClick={
                            saveResult
                        }
                    >
                        💾 ذخیره نتیجه
                    </button>

                )}


                {/* آزمون مجدد */}

                <button
                    className="secondary-btn"
                    onClick={
                        retryExam
                    }
                >
                    🔄 آزمون مجدد
                </button>


                {/* آزمون سوالات غلط */}

                {examType !== "retry-live" &&
                    questions.length > 0 && (

                        <button
                            className="danger-btn"
                            onClick={
                                retryWrongQuestions
                            }
                        >
                            آزمون از پاسخ‌های نادرست
                        </button>

                    )}

            </div>

        </div>

    );

}