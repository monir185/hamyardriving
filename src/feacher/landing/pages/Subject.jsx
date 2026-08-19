
import { useContext, useEffect } from "react";

import {
    useParams,
    useNavigate,
} from "react-router-dom";

import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";

import Loading from "../../../components/common/Loading";
import useLanding from "../hooks/useLanding";

import { AuthContext } from "../../../context/AuthContext";

import "../../../assets/scss/subject.scss";


//======================================================

export default function Subject() {

    const navigate = useNavigate();

    const {
        user,
    } = useContext(AuthContext);


    //--------------------------------------------------

    const {
        gradeSlug,
        subjectSlug,
    } = useParams();


    //--------------------------------------------------

    const {
        loading,
        chapters,
        fetchChapters,
    } = useLanding();


    //--------------------------------------------------

    useEffect(() => {

        if (subjectSlug) {

            fetchChapters(
                subjectSlug
            );

        }

    }, [
        subjectSlug,
        fetchChapters,
    ]);


    //--------------------------------------------------

    if (loading) {

        return (
            <Loading
                fullScreen
                text="در حال دریافت فصل‌ها..."
            />
        );

    }


    //--------------------------------------------------
    // اطلاعات SEO
    //--------------------------------------------------

    const subjectTitle =
        chapters[0]?.subject_title || "";

    const gradeTitle =
        chapters[0]?.grade_title || "";


    const chapterNames =
        chapters
            .map(
                (item) => item.title
            )
            .join("، ");


    const keywords =
        chapters
            .map(
                (item) =>
                    `نمونه سوال ${item.title}`
            )
            .join("، ");


    //--------------------------------------------------
    // شروع آزمون
    //--------------------------------------------------

    const startChapterExam = (
        chapter
    ) => {

        const isFreeChapter =
            chapter.chapter_name?.includes(
                "بخش اول"
            );


        // اگر فصل قفل است
        if (!isFreeChapter && !user) {

            Swal.fire({
                icon: "warning",
                title: "ورود به حساب",
                text: "برای شروع این آزمون ابتدا وارد حساب کاربری خود شوید.",
                confirmButtonText: "ورود به حساب",
                showCancelButton: true,
                cancelButtonText: "انصراف",
            }).then((result) => {

                if (result.isConfirmed) {

                    navigate("/login");

                }

            });

            return;

        }


        // اگر دسترسی مجاز است
        navigate(
            `/exam/${chapter.id}`
        );

    };


    //--------------------------------------------------

    return (

        <main className="container py-5">

            <Helmet>

                <title>
                    نمونه سوال {subjectTitle} {gradeTitle}
                </title>


                <meta
                    name="description"
                    content={`
                        دانلود نمونه سوال
                        ${subjectTitle}
                        ${gradeTitle}
                        همراه پاسخنامه،
                        آزمون آنلاین،
                        سوالات فصل به فصل شامل
                        ${chapterNames}.
                    `}
                />


                <meta
                    name="keywords"
                    content={`
                        نمونه سوال ${subjectTitle} ${gradeTitle},
                        نمونه سوال ${subjectTitle},
                        سوالات ${subjectTitle},
                        آزمون آنلاین ${subjectTitle},
                        نمونه سوال فصل به فصل ${subjectTitle},
                        ${keywords},
                        ${subjectTitle} ${gradeTitle},
                        دانلود نمونه سوال ${subjectTitle},
                        نمونه سوال ابتدایی
                    `}
                />


                <meta
                    property="og:title"
                    content={`نمونه سوال ${subjectTitle} ${gradeTitle}`}
                />


                <meta
                    property="og:description"
                    content={`
                        نمونه سوال
                        ${subjectTitle}
                        ${gradeTitle}
                        همراه آزمون آنلاین،
                        پاسخنامه و سوالات فصل به فصل.
                    `}
                />


                <meta
                    property="og:url"
                    content={`https://hamyardars.ir/subject/${gradeSlug}/${subjectSlug}`}
                />

            </Helmet>


            <div className="glass-card">

                <h1 className="mb-3 mt-2">
                    نمونه سوال {subjectTitle} {gradeTitle}
                </h1>


                <div className="chapter-grid">

                    {chapters.map(
                        (chapter) => {

                            const isFreeChapter =
                                chapter.chapter_name?.includes(
                                    "بخش اول"
                                );


                            const isLocked =
                                !isFreeChapter &&
                                !user;


                            return (

                                <button

                                    key={
                                        chapter.id
                                    }

                                    type="button"

                                    className={`
                                        chapter-btn
                                        ${
                                            isLocked
                                                ? "locked"
                                                : ""
                                        }
                                    `}

                                    onClick={() =>
                                        startChapterExam(
                                            chapter
                                        )
                                    }
                                >

                                   <span className="chapter-icon">
    {isLocked && <span>🔒</span>}
</span>


                                    <span className="chapter-title">

                                        {chapter.title}

                                    </span>


                                    <small>

                                        {
                                            isLocked
                                                ? "برای شروع، وارد حساب شوید"
                                                : "شروع آزمون تمرینی"
                                        }

                                    </small>

                                </button>

                            );

                        }
                    )}

                </div>

            </div>

        </main>

    );

}

