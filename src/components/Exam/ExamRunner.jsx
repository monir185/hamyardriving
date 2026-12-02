import {
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import {
    useLocation,
    useNavigate,
} from "react-router-dom";

import Swal from "sweetalert2";

import {
    getBookmarkedQuestions,
    getSubscription,
    saveExamResult,
    toggleBookmark,
} from "../../api/examApi";

import { AuthContext } from "../../context/AuthContext";
import { POINTS_PER_QUESTION, REAL_EXAM_SECONDS } from "../../config/exam";

import ExamTimer from "./ExamTimer";
import useCountdown from "../../hooks/useCountdown";
import useNotification from "../../hooks/useNotification";

import ExamHeader from "./ExamHeader";
import ExamGame from "./ExamGame";
import QuestionNavigator from "./QuestionNavigator";
import BookmarkButton from "./BookmarkButton";
import FinishExamButton from "./FinishExamButton";
import ExamResult from "./ExamResult";
import ExamBackButton from "./ExamBackButton";
import { FREE_MODE } from "../../config/site";
import { goToLogin } from "../../utils/loginRedirect";

// نوعی که واقعاً باید به بک‌اند ارسال شود (بک‌اند فقط این چهار مقدار را
// می‌پذیرد: learning / bookmark / retry / real). انواع دیگر که فقط برای
// نمایش در فرانت استفاده می‌شوند (مثل retry-live) اینجا نگاشت می‌شوند.
const BACKEND_EXAM_TYPE = {
    "retry-live": "retry",
    search: "learning",
};

function toBackendExamType(examType) {
    return BACKEND_EXAM_TYPE[examType] || examType;
}

export default function ExamRunner({

    loadQuestions,
    examType,

    // آزمونِ رایگان (مثلاً اولین فصل هر درس) بدون اشتراک هم باز می‌شود
    freeAccess = false,

}) {

    const navigate = useNavigate();
    const location = useLocation();

    //----------------------------------------
    // User
    //----------------------------------------

    const { user } = useContext(AuthContext);

    // useNotification ممکن است null برگرداند اگر NotificationProvider
    // provide نشده باشد؛ همه‌جا با ?. صدا زده می‌شود تا در آن حالت هم کرش نکند.
    const notification = useNotification();

    //----------------------------------------
    // Real Exam Id
    //----------------------------------------

    const examId = Number(
        localStorage.getItem("RealExamId")
    );

    const isSoundEnabled = localStorage.getItem("appSoundEnabled");

    // آزمون رایگان (آزمون اول هر بخش) بدون ورود (مهمان) هم اجرا می‌شود
    const isFreeExam =
        (examType === "real" && examId === 1) ||
        (examType === "learning" && freeAccess);

    // مهمان برای کارهایی که حساب کاربری می‌خواهند (بوکمارک، ذخیره، ...) به ورود هدایت می‌شود
    const askLogin = (text) => {

        Swal.fire({
            icon: "warning",
            title: "ورود به حساب کاربری",
            text,
            confirmButtonText: "ورود به حساب",
            cancelButtonText: "انصراف",
            showCancelButton: true,
        }).then((result) => {

            if (result.isConfirmed) {
                goToLogin(navigate, location);
            }

        });

    };

    //----------------------------------------
    // States
    //----------------------------------------

    const [loading, setLoading] =
        useState(true);

    // وضعیت اشتراک (فقط وقتی FREE_MODE خاموش است استفاده می‌شود)
    const [subscription, setSubscription] =
        useState(null);

    const [page, setPage] =
        useState("game");

    const [questions, setQuestions] =
        useState([]);

    const [answers, setAnswers] =
        useState([]);

    // تعداد پاسخ‌های درست و امتیاز مستقیم از answers مشتق می‌شوند (منبع واحد؛
    // دیگر state جدا برای score وجود ندارد که با answers ناهماهنگ شود)
    const correctCount = useMemo(
        () => answers.filter((a) => a?.isCorrect).length,
        [answers]
    );

    const score = correctCount * POINTS_PER_QUESTION;

    // وضعیت ذخیره‌ی نتیجه: idle | saving | saved
    const [saveState, setSaveState] =
        useState("idle");

    // پاسخ سرور بعد از ذخیره (score, percent, passed, max_score, required_score ...)
    const [savedResult, setSavedResult] =
        useState(null);

    const [bookmarks, setBookmarks] =
        useState([]);

    const [current, setCurrent] =
        useState(0);

    const [selected, setSelected] =
        useState(null);

    const [answered, setAnswered] =
        useState(false);

    const [stars, setStars] =
        useState([]);

    //----------------------------------------
    // تایمر آزمون شبیه‌ساز (فقط examType === "real")
    //----------------------------------------

    const timer = useCountdown(REAL_EXAM_SECONDS, false);

    //----------------------------------------
    // Audio
    //----------------------------------------

    const correctAudioRef = useRef(null);
    const wrongAudioRef = useRef(null);

    if (!correctAudioRef.current) {
        correctAudioRef.current = new Audio("/sounds/correct.ogg");
    }

    if (!wrongAudioRef.current) {
        wrongAudioRef.current = new Audio("/sounds/wrong.ogg");
    }

    const correctAudio = correctAudioRef;
    const wrongAudio = wrongAudioRef;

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

            // آزمون چندفصلی/چنددرسی: هدر به‌جای اولین سوال، «ترکیبی از N بخش» نشان می‌دهد
            chapterCount:
                new Set(questions.map((q) => q.chapter)).size,

            subjectCount:
                new Set(questions.map((q) => q.subject)).size,

        };

    }, [questions, examType]);

    //----------------------------------------
    // گرفتن اشتراک
    //----------------------------------------

    useEffect(() => {

        if (!user) {

            // آزمون رایگان برای مهمان: بدون اشتراک و بدون ورود
            if (isFreeExam) {

                fetchQuestions();

                return;
            }

            askLogin("برای شروع آزمون باید ابتدا وارد حساب کاربری خود شوید.");

            return;
        }

        // حالت رایگان: کاربر واردشده بدون بررسی اشتراک آزمون را شروع می‌کند
        if (FREE_MODE) {

            fetchQuestions();

            return;
        }

        getSubscription()

            .then(res => {

                setSubscription(res.data);

            })

            .catch(() => {

                setSubscription(null);

            });

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    //----------------------------------------
    // بررسی دسترسی آزمون
    //----------------------------------------

    useEffect(() => {

        // حالت رایگان: بررسی اشتراک لازم نیست (آزمون در effect بالا شروع می‌شود)
        if (FREE_MODE) return;

        if (!user) return;

        if (subscription === null) return;

        const isFreeRealExam =

            examType === "real" &&

            examId === 1;

        const isFreeLearning =

            examType === "learning" &&

            freeAccess;

        if (

            subscription.active ||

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

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [

        subscription,

        examType,

        examId,

        freeAccess,

    ]);

    //----------------------------------------
    // آیا هشدار ۵ دقیقه/۱ دقیقه قبلاً نشان داده شده (برای جلوگیری از تکرار)
    //----------------------------------------

    const warnedRef = useRef({ five: false, one: false });

    //----------------------------------------
    // شروع تایمر برای آزمون شبیه‌ساز، بعد از رسیدن سوالات
    //----------------------------------------

    useEffect(() => {

        if (examType === "real" && questions.length > 0) {
            timer.restart(REAL_EXAM_SECONDS);
            warnedRef.current = { five: false, one: false };
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [examType, questions.length]);

    //----------------------------------------
    // هشدار کمبود زمان (۵ دقیقه و ۱ دقیقه‌ی پایانی)، فقط یک‌بار برای هرکدام
    //----------------------------------------

    useEffect(() => {

        if (examType !== "real" || page !== "game") return;

        if (timer.seconds === 5 * 60 && !warnedRef.current.five) {

            warnedRef.current.five = true;

            notification?.warning("⏱ فقط ۵ دقیقه تا پایان آزمون باقی مانده");

        }

        if (timer.seconds === 60 && !warnedRef.current.one) {

            warnedRef.current.one = true;

            notification?.warning("⏱ فقط ۱ دقیقه تا پایان آزمون باقی مانده!");

        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [timer.seconds, examType, page]);

    //----------------------------------------
    // پایان خودکار آزمون شبیه‌ساز بعد از اتمام زمان
    //----------------------------------------

    useEffect(() => {

        if (
            examType === "real" &&
            timer.isFinished &&
            page === "game" &&
            questions.length > 0
        ) {

            Swal.fire({
                icon: "info",
                title: "زمان آزمون به پایان رسید",
                text: "آزمون به‌صورت خودکار پایان یافت.",
                confirmButtonText: "باشه",
            });

            finishExam();
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [timer.isFinished, examType, page]);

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

                user && examType !== "real"
                    ? getBookmarkedQuestions()
                    : Promise.resolve({ data: [] }),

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

            if (isSoundEnabled !== "false") correctAudio.current.play();

            createStars();

        }

        else {

            if (isSoundEnabled !== "false") { wrongAudio.current.play(); }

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

            if (examType !== "search") setPage("result");

        }

    }, delay);

};

//==========================
// سوال بعد
//==========================

const nextQuestion = () => {

    if (

        current >= questions.length - 1 || examType === "search"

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

    timer.stop();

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

    if (!user) {

        askLogin("برای نشان‌گذاری سؤال‌ها باید وارد حساب کاربری خود شوید.");

        return;
    }

    try {

        await toggleBookmark(q.id);

        const wasBookmarked = bookmarks.includes(q.id);

        if (wasBookmarked) {

            setBookmarks(prev =>

                prev.filter(id => id !== q.id)

            );

            notification?.info("از سؤالات نشان‌شده حذف شد");

        }

        else {

            setBookmarks(prev => [

                ...prev,

                q.id,

            ]);

            notification?.success("به سؤالات نشان‌شده اضافه شد");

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

    // جلوگیری از ذخیره‌ی تکراری (کلیک پشت‌سرهم یا ذخیره‌ی خودکار + دستی)
    if (saveState !== "idle") return;

    setSaveState("saving");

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
        // نکته: score و total_questions را سرور دوباره از روی answers
        // محاسبه می‌کند؛ اینجا فقط برای سازگاری فرستاده می‌شوند.
        // -----------------------------------------

        const payload = {

            // آزمون معمولی: فقط وقتی همه‌ی سوال‌ها از یک فصل باشند
            // (آزمون چندفصلی/نشان‌شده‌ها فصل مشخصی ندارد)
            chapter:
                isRealExam
                    ? null
                    : (new Set(questions.map((q) => q.chapter)).size === 1
                        ? questions[0].chapter
                        : null),

            // آزمون نهایی
            exam_id:
                isRealExam
                    ? examId
                    : null,

            // نمره و قبولی را سرور از روی answers محاسبه می‌کند
            total_questions:
                questions.length,

            exam_type:
                toBackendExamType(examType),

            answers:
                finalAnswers.map(a => ({
                    questionId: a.questionId,
                    selectedOptionId: a.selectedOptionId,
                })),

        };

        // -----------------------------------------
        // ارسال به بک‌اند
        // -----------------------------------------

        const res = await saveExamResult(payload);

        setSavedResult(res?.data ?? null);

        setSaveState("saved");

        // -----------------------------------------
        // پیام موفقیت
        // -----------------------------------------

        notification?.success("نتیجه آزمون ذخیره شد");


    }

    catch (err) {

        // اجازه‌ی تلاش مجدد
        setSaveState("idle");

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

    if (!user) {

        askLogin("برای آزمون از پاسخ‌های نادرست باید وارد حساب کاربری خود شوید.");

        return;
    }
if (examType === "retry-live") {
    window.location.reload();
    return;
}
    navigate("/retry-wrong");

};

//==========================
// خروج
//==========================

const restart = () => {

    navigate(user ? "/home" : "/");

};
//==========================
// Render
//==========================

// خروج وسط آزمون نیاز به تأیید دارد (آزمون شبیه‌ساز همیشه؛ بقیه بعد از اولین پاسخ)
const hasStarted =
    page === "game" &&
    (examType === "real" || answers.some(Boolean));

// آزمون از نتایج جستجو: دکمه‌ی بازگشت به صفحه‌ی جستجو (نتیجه‌ها همان‌جا می‌مانند)
const backButton =  <ExamBackButton /> ;

if (loading) {

    return (

        <>

        

        <h2>

            در حال بارگذاری...

        </h2>

        </>

    );

}

if (!questions.length) {

    return (

        <>

          {backButton}

        <h2>

            سوالی برای این آزمون وجود ندارد.

        </h2>

        </>

    );

}

return (

    <div className="exam-page">

      

        {

            page === "game" && (

                <>

                    <div className="exam-head">

                        {
                            examType === "real"
                                ? (
                                    <ExamTimer
                                        label={timer.formatted}
                                        critical={timer.seconds <= 60}
                                    />
                                )
                                : (
                                    <BookmarkButton

                                        bookmarked={

                                            bookmarks.includes(q.id)

                                        }

                                        toggleBookmark={

                                            handleBookmark

                                        }

                                    />
                                )
                        }

                        <ExamHeader

                            type={examType}

                            examInfo={examInfo}

                            examId={examId}

                            total={questions.length}

                            score={score}

                            correctCount={correctCount}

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
        {examType != "search" && <QuestionNavigator

                        current={current}

                        total={questions.length}

                        answers={answers}

                        onChange={goToQuestion}

                    />}
        <div className="w-100 text-center"> {backButton}</div>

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

                    saveState={saveState}

                    savedResult={savedResult}

                    restart={restart}

                    onLogin={() => goToLogin(navigate, location)}

                    retryExam={retryExam}

                    retryWrongQuestions={

                        retryWrongQuestions

                    }

                    examType={examType}

                    examInfo={examInfo}

                    examId={examId}

                />

            )

        }
  
    </div>

);
}
