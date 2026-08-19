import {
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import {
    useNavigate,useParams,
} from "react-router-dom";

import Swal from "sweetalert2";

import {
    getBookmarkedQuestions,
    getSubscription,
    saveExamResult,
    toggleBookmark,
} from "../../api/examApi";

import { AuthContext } from "../../context/AuthContext";

import ExamHeader from "./ExamHeader";
import ExamGame from "./ExamGame";
import QuestionNavigator from "./QuestionNavigator";
import BookmarkButton from "./BookmarkButton";
import FinishExamButton from "./FinishExamButton";
import ExamResult from "./ExamResult";

export default function ExamRunner({

    loadQuestions,
    examType,

}) {

    const navigate = useNavigate();

    const { examId: examIdParam } = useParams();

    const examId = Number(examIdParam);    //----------------------------------------
    // User
    //----------------------------------------

    const { user } = useContext(AuthContext);

    //----------------------------------------
    // Real Exam Id
    //----------------------------------------

    
    const isFreeRealExam =
    examType === "real" && examId === 1;
const isSoundEnabled = localStorage.getItem("appSoundEnabled");
console.log("isSoundEnabled:",isSoundEnabled)
    //----------------------------------------
    // States
    //----------------------------------------

    const [loading, setLoading] =
        useState(true);

    const [subscription, setSubscription] =
        useState(null);

    const [page, setPage] =
        useState("game");

    const [questions, setQuestions] =
        useState([]);

    const [answers, setAnswers] =
        useState([]);

    const [bookmarks, setBookmarks] =
        useState([]);

    const [current, setCurrent] =
        useState(0);

    const [selected, setSelected] =
        useState(null);

    const [answered, setAnswered] =
        useState(false);

    const [score, setScore] =
        useState(0);

    const [stars, setStars] =
        useState([]);

    //----------------------------------------
    // Audio
    //----------------------------------------

    const correctAudio = useRef(

        new Audio("/sounds/correct.ogg")

    );

    const wrongAudio = useRef(

        new Audio("/sounds/wrong.ogg")

    );

    //----------------------------------------
    // Current Question
    //----------------------------------------

    const q = questions[current];

    //----------------------------------------
    // اطلاعات آزمون
    //----------------------------------------

    const examInfo = useMemo(() => {

        if (

            examType === "real" || examType === "search" ||

            questions.length === 0

        ) {

            return {

                grade: "",

                subject: "",

                chapter: "",

                chapterName: "",

            };

        }

        return {

            grade:
                questions[0].grade_title,

            subject:
                questions[0].subject_title,

            chapter:
                questions[0].chapter_title,

            chapterName:
                questions[0].chapter_name,

        };

    }, [questions, examType]);

    //----------------------------------------
    // گرفتن اشتراک
    //----------------------------------------

    useEffect(() => {

 if (!user) {

    Swal.fire({
        icon: "warning",
        title: "ورود به حساب کاربری",
        text: "برای شروع آزمون باید ابتدا وارد حساب کاربری خود شوید.",
        confirmButtonText: "ورود به حساب",
        cancelButtonText: "انصراف",
        showCancelButton: true,
    }).then((result) => {

        if (result.isConfirmed) {
            navigate("/login");
        }

    });

    return;
}

        getSubscription(user?.id)

            .then(res => {

                setSubscription(res.data);

            })

            .catch(() => {

                setSubscription(null);

            });

    }, [user]);

    //----------------------------------------
    // بررسی دسترسی آزمون
    //----------------------------------------

    useEffect(() => {

if (!user) {

        Swal.fire({
            icon: "warning",
            title: "ورود به حساب کاربری",
            text: "برای شروع آزمون باید ابتدا وارد حساب کاربری خود شوید.",
            confirmButtonText: "ورود به حساب",
            cancelButtonText: "انصراف",
            showCancelButton: true,
        }).then((result) => {

            if (result.isConfirmed) {
                navigate("/login");
            }

        });

        return;
    }
        if (subscription === null) return;

        const isFreeRealExam =

            examType === "real" &&

            examId === 1;

        const isFreeLearning =

            examType === "learning" &&

    examInfo.chapterName?.includes("اول");
        if (

            subscription?.active ||

            isFreeRealExam ||

            isFreeLearning

        ) {

            fetchQuestions();

        }

        else {

            Swal.fire({

                icon: "warning",

                title: "برای شرکت در این آزمون باید اشتراک فعال داشته باشید.",

            });

            navigate("/landing");

        }

    }, [

        subscription,

        examType,

        examId,

    ]);

    //----------------------------------------
    // دریافت سوالات
    //----------------------------------------

    const fetchQuestions = async () => {

        try {

            const [

                questionRes,

                bookmarkRes,

            ] = await Promise.all([

                loadQuestions(),

                getBookmarkedQuestions(user.id),

            ]);

            const data =

                questionRes.data?.results ??

                questionRes.data ??

                [];

            setQuestions(data);

            setAnswers(

                Array(data.length).fill(null)

            );

            setBookmarks(

                bookmarkRes.data.map(

                    item => item.id

                )

            );

        }

        catch (err) {

            Swal.fire({

                icon: "error",

                title:

                    err.response?.data?.message ||

                    "خطا در دریافت سوالات",

            });

         

        }

        finally {

            setLoading(false);

        }

    };

//==========================
// افکت ستاره
//==========================

const createStars = () => {

    const arr = [];

    for (let i = 0; i < 15; i++) {

        arr.push({

            id: Date.now() + i,

            left: Math.random() * 100,

            duration: Math.random() * 2 + 1,

        });

    }

    setStars(arr);

    setTimeout(() => {

        setStars([]);

    }, 2500);

};

//==========================
// انتخاب پاسخ
//==========================

const checkAnswer = (index) => {

    if (answered) return;

    const option = q.options[index];

    const correctOption =
        q.options.find(
            item => item.is_correct
        );

    setSelected(index);

    setAnswered(true);

    const answer = {

        questionId: q.id,

        question: q.title,

        selectedOptionId: option.id,

        selected: option.text,

        selectedImage: option.image,

        correct: correctOption?.text || "",

        correctImage:
            correctOption?.image || null,

        isCorrect: option.is_correct,

        isAnswered: true,

    };

    const finalAnswers = [...answers];

    finalAnswers[current] = answer;

    setAnswers(finalAnswers);

    // فقط آزمون‌های آموزشی
    if (examType !== "real") {

        if (option.is_correct) {

            if(isSoundEnabled!=="false") correctAudio.current.play();

            createStars();

            setScore(prev => prev + 10);

        }

        else {

           if(isSoundEnabled!=="false"){ wrongAudio.current.play();}

        }

    }

    else {

        // آزمون واقعی
        if (option.is_correct) {

            setScore(prev => prev + 10);

        }

    }

    const delay =

        examType === "real"

            ? 250

            : option.is_correct

                ? 1000

                : 2000;

    setTimeout(() => {

        if (

            current < questions.length - 1 

        ) {

            nextQuestion();

        }

        else {

            const wrongQuestions =

                questions.filter((question, index) => {

                    const ans = finalAnswers[index];

                    return ans && !ans.isCorrect;

                });

            sessionStorage.setItem(

                "retryWrongQuestions",

                JSON.stringify(wrongQuestions)

            );

          if  (examType!=="search")setPage("result");

        }

    }, delay);

};

//==========================
// سوال بعد
//==========================

const nextQuestion = () => {

    if (

        current >= questions.length - 1 || examType==="search"

    ) return;

    const nextIndex = current + 1;

    setCurrent(nextIndex);

    const answer = answers[nextIndex];

    if (answer) {

        const selectedIndex =

            questions[nextIndex].options.findIndex(

                item =>

                    item.id ===

                    answer.selectedOptionId

            );

        setSelected(selectedIndex);

        setAnswered(true);

    }

    else {

        setSelected(null);

        setAnswered(false);

    }

};

//==========================
// سوال قبل
//==========================

const prevQuestion = () => {

    if (current <= 0) return;

    const prevIndex = current - 1;

    setCurrent(prevIndex);

    const answer = answers[prevIndex];

    if (answer) {

        const selectedIndex =

            questions[prevIndex].options.findIndex(

                item =>

                    item.id ===

                    answer.selectedOptionId

            );

        setSelected(selectedIndex);

        setAnswered(true);

    }

    else {

        setSelected(null);

        setAnswered(false);

    }

};

//==========================
// رفتن به سوال دلخواه
//==========================

const goToQuestion = (index) => {

    setCurrent(index);

    const answer = answers[index];

    if (answer) {

        const selectedIndex =

            questions[index].options.findIndex(

                item =>

                    item.id ===

                    answer.selectedOptionId

            );

        setSelected(selectedIndex);

        setAnswered(true);

    }

    else {

        setSelected(null);

        setAnswered(false);

    }

};
//==========================
// پایان آزمون
//==========================

const finishExam = (finalAnswers = answers) => {

    const wrongQuestions = questions.filter((question, index) => {

        const answer = finalAnswers[index];

        return answer && !answer.isCorrect;

    });

    sessionStorage.setItem(

        "retryWrongQuestions",

        JSON.stringify(wrongQuestions)

    );

    setPage("result");

};

//==========================
// Bookmark
//==========================

const handleBookmark = async () => {

    try {

        await toggleBookmark(q.id);

        if (bookmarks.includes(q.id)) {

            setBookmarks(prev =>

                prev.filter(id => id !== q.id)

            );

        }

        else {

            setBookmarks(prev => [

                ...prev,

                q.id,

            ]);

        }

    }

    catch {

        Swal.fire({

            icon: "error",

            title: "خطا در ذخیره بوکمارک",

        });

    }

};

//==========================
// ذخیره نتیجه آزمون
//==========================


const saveResult = async () => {

    try {

        // -----------------------------------------
        // تکمیل پاسخ تمام سوالات
        // -----------------------------------------

        const finalAnswers = questions.map(
            (question, index) => {

                if (answers[index]) {

                    return answers[index];

                }

                return {

                    questionId: question.id,

                    selectedOptionId: null,

                    selected: null,

                    selectedImage: null,

                    correct: null,

                    correctImage: null,

                    isCorrect: false,

                    isAnswered: false,

                };

            }
        );

        // -----------------------------------------
        // تشخیص نوع آزمون
        // -----------------------------------------

        const isRealExam =
            examType === "real";

        // -----------------------------------------
        // ساخت payload
        // -----------------------------------------

        const payload = {

            grade:
                questions[0]?.grade || null,

            subject:
                questions[0]?.subject || null,

            // آزمون معمولی
            chapter:
                isRealExam
                    ? null
                    : questions[0].chapter,

            // آزمون نهایی
            exam_id:
                isRealExam
                    ? examId
                    : null,

            score,

            total_questions:
                questions.length,

            exam_type:
                examType,

            is_real_exam:
                isRealExam,

            answers:
                finalAnswers,

        };

        console.log(
            "SAVE EXAM RESULT:",
            payload
        );

        // -----------------------------------------
        // ارسال به بک‌اند
        // -----------------------------------------

        const response =
            await saveExamResult(payload);

        console.log(
            "RESULT SAVED:",
            response.data
        );

        // -----------------------------------------
        // پیام موفقیت
        // -----------------------------------------

        Swal.fire({

            icon: "success",

            title: "نتیجه آزمون ذخیره شد",

            confirmButtonText: "باشه",

        });


    }

    catch (err) {

        console.error(
            "SAVE RESULT ERROR:",
            err
        );

        console.error(
            "SERVER RESPONSE:",
            err.response?.data
        );

        Swal.fire({

            icon: "error",

            title: "خطا در ذخیره نتیجه",

            text:
                err.response?.data?.message ||
                "ذخیره نتیجه آزمون انجام نشد.",

            confirmButtonText: "باشه",

        });

    }

};



//==========================
// آزمون مجدد
//==========================

const retryExam = () => {

    window.location.reload();

};

//==========================
// آزمون سوالات اشتباه
//==========================

const retryWrongQuestions = () => {

    navigate("/retry-wrong");

};

//==========================
// خروج
//==========================

const restart = () => {

    navigate("/home");

};
//==========================
// Render
//==========================

if (loading) {

    return (

        <h2>

            در حال بارگذاری...

        </h2>

    );

}

if (!questions.length) {

    return (

        <h2>

            سوالی برای این آزمون وجود ندارد.

        </h2>

    );

}

return (

    <div className="exam-page">

        {

            stars.map(star => (

                <div

                    key={star.id}

                    className="star"

                    style={{

                        left: `${star.left}vw`,

                        animationDuration: `${star.duration}s`,

                    }}

                >

                    ⭐

                </div>

            ))

        }

        {

            page === "game" && (

                <>

                    <div className="exam-head">

                        <BookmarkButton

                            bookmarked={

                                bookmarks.includes(q.id)

                            }

                            toggleBookmark={

                                handleBookmark

                            }

                        />

                        <ExamHeader

                            type={examType}

                            examInfo={examInfo}

                            current={current}

                            total={questions.length}

                            score={score}

                            correctCount={

                                answers.filter(

                                    a => a?.isCorrect

                                ).length

                            }

                        />

                        <FinishExamButton

                            unanswered={

                                questions.length -

                                answers.filter(Boolean).length

                            }

                            onFinish={finishExam}

                        />

                    </div>

                    <ExamGame

                        current={current}

                        q={q}

                        answered={answered}

                        selected={selected}

                        checkAnswer={checkAnswer}

                        realExam={

                            examType === "real"

                        }

                    />
        {examType != "search"&&<QuestionNavigator

                        current={current}

                        total={questions.length}

                        answers={answers}

                        onChange={goToQuestion}

                    />}

                </>

            )

        }

        {

            page === "result" && (
                <ExamResult

                    user={user}

                    score={score}

                    answers={answers}

                    activeQuestions={questions}

                    saveResult={saveResult}

                    restart={restart}

                    retryExam={retryExam}

                    retryWrongQuestions={

                        retryWrongQuestions

                    }

                    examType={examType}

                />

            )

        }

    </div>

);
}