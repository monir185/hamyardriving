import { getMediaUrl } from "../../utils/media";
import "../../assets/scss/pages/exam.scss"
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
             {

                q.image && (

                 

                       <img
    src={getMediaUrl(q.image)}
    alt="question"
    className="question-image"
/>

                   
                )

            }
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