import ExamRunner from "../components/Exam/ExamRunner";
import { getRetryWrongQuestions } from "../api/examApi";
import { useParams } from "react-router-dom";

export default function RetryWrongExam() {

    const { resultId } = useParams();

    return (
        <ExamRunner
                       loadQuestions={() => getRetryWrongQuestions(resultId)}
                        examType="retry"
        />
    );

}