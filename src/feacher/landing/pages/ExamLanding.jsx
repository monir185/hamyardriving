import { useParams } from "react-router-dom";


import {
    getQuestions,
   
} from "../../../api/examApi";
import "../../../assets/scss/exam.scss"
export default function ExamLanding() {

    const { chapterId } = useParams();

    const loadQuestions = () => {

        

        return getQuestions(chapterId);

    };
localStorage.setItem("RealExamId","");
    return (

        <ExamRunnerLanding

            loadQuestions={loadQuestions}

            examType="learning"

        />

    );

}