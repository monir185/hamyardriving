import './ExamHeader.scss';
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ExamHeader({
    type,
    examInfo,
    current,
    total,
    score,
    correctCount,
}) {

    const { examId } = useParams();

    const RealExamId =
        localStorage.getItem("RealExamId");

    // ==========================================
    // Timer - فقط برای آزمون real
    // ==========================================

    const [timeLeft, setTimeLeft] = useState(20 * 60);

    useEffect(() => {

        // اگر آزمون real نیست، تایمر اجرا نشود
        if (type !== "real") {
            return;
        }

        // زمان پایان آزمون
        const endTime =
            Date.now() + (20 * 60 * 1000);

        const timer = setInterval(() => {

            const remaining =
                Math.max(
                    0,
                    Math.ceil(
                        (endTime - Date.now()) / 1000
                    )
                );

            setTimeLeft(remaining);

            // پایان آزمون
            if (remaining <= 0) {
                clearInterval(timer);
            }

        }, 1000);

        return () => {
            clearInterval(timer);
        };

    }, [type]);


    // ==========================================
    // تبدیل ثانیه به دقیقه و ثانیه
    // ==========================================

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;


    const formattedTime =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


    // ==========================================

    console.log("exam type:", type);


    return (

        <div className="exam-header">

            <div className="exam-header-top">

                {/* =================================
                    LEARNING
                ================================= */}

                {type === 'learning' && (
                    <>
                        <span>فصل: </span>

                        <span className='mx-1'>
                            {examInfo.subject}
                        </span>

                        <span className="divider">
                            |
                        </span>

                        <span className='mx-1'>
                            بخش:
                        </span>

                        <span>
                            {examInfo.chapter}
                        </span>
                    </>
                )}


                {/* =================================
                    BOOKMARK
                ================================= */}

                {type === 'bookmark' && (
                    <>
                        <span className="exam-type">
                            آزمون از سوالات نشان شده
                        </span>

                        <span className='mx-1'>
                            فصل:
                        </span>

                        <span>
                            {examInfo.subject}
                        </span>

                        <span className="divider">
                            |
                        </span>

                        <span className='mx-1'>
                            بخش:
                        </span>

                        <span>
                            {examInfo.chapter}
                        </span>
                    </>
                )}


                {/* =================================
                    RETRY
                ================================= */}

                {type === 'retry' && (
                    <>
                        <span>
                            آزمون از سوالات پاسخ اشتباه
                        </span>

                        <span className='mx-1'>
                            فصل:
                        </span>

                        <span>
                            {examInfo.subject}
                        </span>

                        <span className="divider">
                            |
                        </span>

                        <span className='mx-1'>
                            بخش:
                        </span>

                        <span>
                            {examInfo.chapter}
                        </span>
                    </>
                )}


                {/* =================================
                    RETRY LIVE
                ================================= */}

                {type === 'retry-live' && (
                    <>
                        <span>
                            آزمون از سوالات پاسخ اشتباه
                        </span>

                        {RealExamId ? (

                            <strong className='mx-1'>
                                آزمون شماره {RealExamId}
                            </strong>

                        ) : (

                            <>
                                <span className='mx-1'>
                                    فصل:
                                </span>

                                <span>
                                    {examInfo.subject}
                                </span>

                                <span className="divider">
                                    |
                                </span>

                                <span className='mx-1'>
                                    بخش:
                                </span>

                                <span>
                                    {examInfo.chapter}
                                </span>
                            </>

                        )}

                    </>
                )}


                {/* =================================
                    REAL EXAM
                ================================= */}

                {type === 'real' && (
                    <>
                        <strong>
                            آزمون شماره {examId}
                        </strong>
                    </>
                )}

            </div>


            {/* ==========================================
                بخش پایین Header
            ========================================== */}

            <div className="exam-progress">

                {/* تایمر فقط برای آزمون واقعی */}

                {type === "real" ? (

                    <div className="exam-timer">

                        ⏱️

                        <span className="mx-1">
                            زمان باقی‌مانده:
                        </span>

                        <strong>
                            {formattedTime}
                        </strong>

                    </div>

                ) : (

                    <>

                        امتیاز:

                        <div className="progress-bar">

                            <div
                                className="progress-fill"
                                style={{
                                    width:
                                        total > 0
                                            ? `${(correctCount / total) * 100}%`
                                            : "0%",
                                }}
                            />

                        </div>

                        <span>
                            {score}
                        </span>

                    </>

                )}

            </div>

        </div>

    );
}