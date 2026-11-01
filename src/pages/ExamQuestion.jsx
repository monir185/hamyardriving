import { useParams } from "react-router-dom";

import ExamRunner from "../components/Exam/ExamRunner";
import { getQuestion } from "../api/examApi";

import "../assets/scss/pages/exam.scss";

export default function ExamQuestion() {
    const { questionId } = useParams();

    const loadQuestion = async () => {
        const response = await getQuestion(questionId);

        // API برای یک سؤال Object برمی‌گرداند
        // ولی ExamRunner آرایه می‌خواهد
        return {
            ...response,
            data: [response.data],
        };
    };

    return (
        <ExamRunner
            loadQuestions={loadQuestion}
            examType="search"
        />
    );
}