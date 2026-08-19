import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import ExamRunner from "../components/Exam/ExamRunner";

export default function RetryWrongLive() {

    const navigate = useNavigate();

    const loadRetryQuestions = async () => {

        const questions = JSON.parse(
            sessionStorage.getItem("retryWrongQuestions") || "[]"
        );

        if (!questions.length) {

            Swal.fire({

                icon: "warning",

                title: "سوالی برای آزمون مجدد وجود ندارد",

            });

            navigate("/home");

            return {

                data: [],

            };

        }

        return {

            data: questions,

        };

    };

    return (

        <ExamRunner

          
            loadQuestions={loadRetryQuestions}
              examType="retry-live"

        />

    );

}