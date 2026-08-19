import { useParams } from "react-router-dom";

import ExamRunner from "../components/Exam/ExamRunner";

import {
    getQuestions,
   
} from "../api/examApi";
import "../assets/scss/exam.scss"
export default function Exam() {

    const { chapterId } = useParams();

    const loadQuestions = () => {

        

        return getQuestions(chapterId);

    };
localStorage.setItem("RealExamId","");
    return (

        <ExamRunner

            loadQuestions={loadQuestions}

            examType="learning"

        />

    );

}