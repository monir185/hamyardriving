import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import  CustomSelect from "../components/CustomSelect"; 
import Swal from "sweetalert2";

import {

    getSubjects,

    getChapters,

} from "../api/examApi";
import "../assets/scss/exam.scss"

export default function BookmarkExam() {

    const navigate = useNavigate();

    const user = JSON.parse(

        localStorage.getItem("user")

    );

    const [subjects, setSubjects] = useState([]);

    const [chapters, setChapters] = useState([]);

    const [subject, setSubject] = useState("all");

    const [chapter, setChapter] = useState("all");

    const [loading, setLoading] = useState(true);
localStorage.setItem("RealExamId","");

    useEffect(() => {

        loadSubjects();

    }, []);

    async function loadSubjects() {

        try {

            const res = await getSubjects(

                user.grade

            );

            setSubjects(res.data);

        }

        catch {

            Swal.fire({

                icon: "error",

                title: "خطا در دریافت درس‌ها",

            });

        }

        finally {

            setLoading(false);

        }

    }
        //----------------------------------------
    // تغییر درس
    //----------------------------------------

    useEffect(() => {

        if (

            subject === "all"

        ) {

            setChapters([]);

            setChapter("all");

            return;

        }

        loadChapters();

    }, [subject]);

    //----------------------------------------

    async function loadChapters() {

        try {

            const res = await getChapters(

                

                subject

            );

            setChapters(

                res.data

            );

            setChapter("all");

        }

        catch {

            Swal.fire({

                icon: "error",

                title: "خطا در دریافت فصل‌ها",

            });

        }

    }

    //----------------------------------------
    // شروع آزمون
    //----------------------------------------

    function startExam() {

        navigate(

            "/bookmark-game",

            {

                state: {

                    subject,

                    chapter,

                },

            }

        );

    }

    //----------------------------------------

    if (loading) {

        return (

            <h2>

                در حال بارگذاری...

            </h2>

        );

    }
        return (

        <div className="bookmark-exam-page">

            <div className="question-box p-3">

                <h3 className="mt-3">

                    ⭐ آزمون از سوالات نشان‌شده

                </h3>

                <p className="mt-3">

                    ابتدا درس و فصل موردنظر را انتخاب کنید.

                </p>

                {/* انتخاب درس */}
<div className="px-2">
                <div className="text-end">

                    <label className="text-end">

                        درس:

                    </label>

                    <CustomSelect
    value={subject}
    onChange={(e) =>
        setSubject(e.target.value)
    }
    options={[
        {
            value: "all",
            label: "همه درس‌ها",
        },

        ...subjects.map(item => ({
            value: item.slug,
            label: item.title,
        })),
    ]}
/>

                </div>

                {/* انتخاب فصل */}

                <div className="form-group text-end mt-3">

                    <label className="text-end">

                        فصل:
                    </label>

                   <CustomSelect
    value={chapter}
    onChange={setChapter}
    placeholder="انتخاب وضعیت"
    options={[
        {
            value: "all",
            label: "همه فصل‌ها",
        },

        ...chapters.map(item => ({
            value: item.id,
            label: item.title,
        })),
    ]}
/>

                </div>
</div>
                <button

                    className="primary-btn mt-4"

                    onClick={startExam}

                >

                    🚀 شروع آزمون

                </button>

            </div>

        </div>

    );

}