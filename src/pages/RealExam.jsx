import { useParams } from "react-router-dom";

import ExamRunner from "../components/Exam/ExamRunner";

import { getRealExamQuestions } from "../api/examApi";

export default function RealExam() {

    const { examId } = useParams();

    const loadQuestions = () => {

        return getRealExamQuestions(examId);

    };
localStorage.setItem("RealExamId",examId);

    return (

        <ExamRunner

            
            loadQuestions={loadQuestions}
examType="real"
            title={`آزمون شماره ${examId}`}
            realExam={true}

        />

    );

}