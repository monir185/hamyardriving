import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ExamRunner from "../components/Exam/ExamRunner";

import {
    getChapterById,
    getQuestions,
} from "../api/examApi";

import "../assets/scss/pages/exam.scss"

// /exam/:chapterId/:part?  ← «آزمون شماره part» همان فصل (هر آزمون حداکثر ۳۰ سؤال)
export default function Exam() {

    const { chapterId, part } = useParams();

    const partNumber = Number(part) >= 1 ? Number(part) : 1;

    // null = هنوز مشخص نشده
    const [freeAccess, setFreeAccess] = useState(null);

    useEffect(() => {

        let cancelled = false;

        setFreeAccess(null);

        // فقط «آزمون شماره ۱» اولین فصل رایگان است (is_free را بک‌اند تعیین می‌کند)
        getChapterById(chapterId)
            .then((res) => {

                if (!cancelled) {
                    setFreeAccess(Boolean(res.data?.is_free) && partNumber === 1);
                }

            })
            .catch(() => {

                if (!cancelled) setFreeAccess(false);

            });

        return () => {
            cancelled = true;
        };

    }, [chapterId, partNumber]);

    const loadQuestions = () => {

        return getQuestions(chapterId, partNumber);

    };

    localStorage.setItem("RealExamId", "");

    if (freeAccess === null) {
        return null;
    }

    return (

        <ExamRunner

            // با تغییر آزمون، وضعیت اجرا از نو شروع شود
            key={`${chapterId}-${partNumber}`}

            loadQuestions={loadQuestions}

            examType="learning"

            freeAccess={freeAccess}

        />

    );

}
