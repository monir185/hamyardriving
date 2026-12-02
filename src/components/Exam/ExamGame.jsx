import { useState } from "react";
import { getMediaUrl } from "../../utils/media";
import "../../assets/scss/pages/exam.scss"

/**
 * تصویر سوال: هر نسبتی (مربع، افقی، عمودی) کامل و بدون برش دیده می‌شود.
 * - قاب تصویر در ستون flex بین عنوان و گزینه‌ها قرار دارد و وقتی جا کم باشد کوچک می‌شود
 *   (به‌جای اینکه کادر سوال اسکرول بخورد).
 * - بعد از لود شدن، ارتفاع قاب از اندازه‌ی واقعی تصویر بیشتر نمی‌شود تا تصویر کوچک کش نیاید.
 */
function QuestionImage({ src }) {
    const [naturalH, setNaturalH] = useState(null);

    return (
        <div
            className="question-image-frame"
            style={naturalH ? { "--qimg-nat": `${naturalH}px` } : undefined}
        >
            <img
                src={src}
                alt="question"
                className="question-image"
                onLoad={(e) => setNaturalH(e.currentTarget.naturalHeight || null)}
            />
        </div>
    );
}

export default function ExamGame({
    current,
    q,
    answered = false,
    selected = null,
    checkAnswer,
    realExam = false,
}) {

    return (

        <div className="question-box">
<div className="question-image-box">
            <div className="question-title">
               &nbsp;
                {current + 1}
                {" - "}
                {q.title}
            </div>
            {q.image && (
                <QuestionImage key={q.image} src={getMediaUrl(q.image)} />
            )}
</div>
           

            <div className="options-list p-2">

                {

                    q.options.map((option, index) => {

                        let className = "option";

                        if (realExam) {

                            if (selected === index) {

                                className += " selected";

                            }

                        }

                        else if (answered) {

                            if (option.is_correct) {

                                className += " correct";

                            }

                            else if (
                                selected === index
                            ) {

                                className += " wrong";

                            }

                        }

                        return (

                            <div
                                key={option.id}
                                className={className}
                                onClick={() => checkAnswer(index)}
                            >

                                {

                                    option.image && (

                                        <img
    src={getMediaUrl(option.image)}
    alt=""
    className="option-image"
/>

                                    )

                                }

                                {

                                    option.text && (

                                        <span className="option-text">

                                            {option.text}

                                        </span>

                                    )

                                }

                            </div>

                        );

                    })

                }

            </div>

        </div>

    );

}