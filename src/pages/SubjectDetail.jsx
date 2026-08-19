
import {
    useContext,
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import Swal from "sweetalert2";

import {
    getChapters,
    getSubscription,
} from "../api/examApi";

import {
    AuthContext,
} from "../context/AuthContext";

import {
    useSubject,
} from "../context/SubjectContext";

import "../assets/scss/subject.scss";


export default function SubjectDetail() {

    const navigate = useNavigate();

    const {
        user,
    } = useContext(AuthContext);

    const {
        subject,
    } = useSubject();


    const [chapters, setChapters] =
        useState([]);

    const [subscription, setSubscription] =
        useState(null);


    //----------------------------------------
    // وضعیت اشتراک
    //----------------------------------------

    const hasSubscription =
        Boolean(subscription?.active);


    //----------------------------------------
    // دریافت فصل‌ها
    //----------------------------------------

    useEffect(() => {

        if (!subject) return;


        getChapters(subject.slug)

            .then((res) => {

                setChapters(
                    res.data
                );

            })

            .catch(console.error);

    }, [subject]);


    //----------------------------------------
    // دریافت اشتراک کاربر
    //----------------------------------------

    useEffect(() => {

        // اگر لاگین نیست، نیازی
        // به درخواست اشتراک نداریم

        if (!user) {

            setSubscription(null);

            return;

        }


        getSubscription(user.id)

            .then((res) => {

                setSubscription(
                    res.data
                );

            })

            .catch(() => {

                setSubscription(null);

            });

    }, [user]);


    //----------------------------------------
    // بررسی دسترسی فصل
    //----------------------------------------

    const isChapterFree = (chapter) => {

        return (
            chapter.chapter_name?.includes("اول"))
    };


    //----------------------------------------
    // بررسی قفل بودن
    //----------------------------------------

    const isChapterLocked = (chapter) => {

        // بخش اول همیشه باز است

        if (
            isChapterFree(chapter)
        ) {

            return false;

        }


        // فصل‌های دیگر فقط با اشتراک

        return !hasSubscription;

    };


    //----------------------------------------
    // ورود به آزمون فصل
    //----------------------------------------

    const startChapterExam = (
        chapter
    ) => {

        const locked =
            isChapterLocked(chapter);


        if (locked) {

            Swal.fire({

                icon: "warning",

                title:
                    "این فصل قفل است",

                text:
                    "برای دسترسی به این فصل باید اشتراک فعال داشته باشید.",

                confirmButtonText:
                    "باشه",

            });

            return;

        }


        navigate(
            `/exam/${chapter.id}`
        );

    };


    //----------------------------------------
    // Loading
    //----------------------------------------

    if (!subject) {

        return null;

    }


    //----------------------------------------
    // Render
    //----------------------------------------

    return (

        <div className="glass-card m-3">

            <h3
                className="
                    text-center
                    m-3
                    mb-4
                "
            >

                📚 فصل {subject.title}

            </h3>


            <div className="chapter-grid">

                {chapters.map(
                    (chapter) => {

                        const locked =
                            isChapterLocked(
                                chapter
                            );


                        return (

                            <button
    key={chapter.id}
    type="button"
    className={`
        chapter-btn
        ${locked ? "locked" : ""}
    `}
    style={{
        backgroundImage: `url(${chapter.image})`,
    }}
    onClick={() => startChapterExam(chapter)}
>
    <div className="chapter-overlay">

        <span>
            {locked && "🔒" }
        </span>

        <span className="chapter-title">
            {chapter.title}
        </span>

        <small>
            {locked
                ? "برای دسترسی اشتراک لازم است"
                : "شروع آزمون تمرینی"
            }
        </small>

    </div>
</button>
                        );

                    }
                )}

            </div>

        </div>

    );

}

