import { useLocation } from "react-router-dom";

import ExamRunner from "../components/Exam/ExamRunner";

import {
    getBookmarkExam,
} from "../api/examApi";

export default function BookmarkGame() {

    const location = useLocation();

    const {

        subject = "all",

        chapter = "all",

    } = location.state || {};

    return (

        <ExamRunner

            

            loadQuestions={() =>

                getBookmarkExam(chapter)

            }
            examType="bookmark"

        />

    );

}