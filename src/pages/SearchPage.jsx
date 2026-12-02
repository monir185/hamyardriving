
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { searchExam } from "../api/examApi";
import { FiSearch } from "react-icons/fi";
import ExamBackButton from "../components/Exam/ExamBackButton";
import PageHero from "../components/PageHero";

import "../assets/scss/pages/SearchPage.scss";


// ==========================================
// ذخیره‌ی وضعیت جستجو (برای برگشت از صفحه‌ی آزمون)
// ==========================================

const STORAGE_KEY = "hamyar:search-state";

const EMPTY_RESULTS = { questions: [], chapters: [] };

const loadSavedState = () => {

    try {

        const raw = sessionStorage.getItem(STORAGE_KEY);

        return raw ? JSON.parse(raw) : null;

    } catch {

        return null;

    }

};

const saveState = (state) => {

    try {

        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));

    } catch {
        // حافظه پر یا غیرفعال است؛ جستجو بدون ذخیره هم کار می‌کند
    }

};


const SearchPage = () => {

    const navigate = useNavigate();

    // آخرین وضعیت جستجو؛ فقط یک بار موقع ساخت صفحه خوانده می‌شود
    const [saved] = useState(loadSavedState);

    const [query, setQuery] = useState(saved?.query || "");

    const [results, setResults] = useState(saved?.results || EMPTY_RESULTS);

    const [activeTab, setActiveTab] = useState(saved?.activeTab || "questions");

    // عبارتی که results الان مال آن است (برای اینکه بعد از برگشت دوباره درخواست نزنیم)
    const resultsQueryRef = useRef((saved?.query || "").trim());

    const cardRef = useRef(null);

    const scrollTopRef = useRef(saved?.scrollTop || 0);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // ==========================================
    // جستجو با Debounce
    // ==========================================

    useEffect(() => {

        const searchText = query.trim();

        if (!searchText) {

            resultsQueryRef.current = "";

            setResults(EMPTY_RESULTS);

            setLoading(false);
            setError("");

            return;
        }

        // نتیجه‌ی همین عبارت از قبل (بعد از برگشت از صفحه‌ی آزمون) موجود است
        if (searchText === resultsQueryRef.current) {

            return;

        }


        let cancelled = false;

        const timer = setTimeout(async () => {

            try {

                setLoading(true);
                setError("");

                const response = await searchExam(searchText);

                if (cancelled) return;

                resultsQueryRef.current = searchText;

                setResults({
                    questions: response.data?.questions || [],
                    chapters: response.data?.chapters || [],
                });

            } catch (err) {

                if (cancelled) return;

                console.error(
                    "Search error:",
                    err
                );

                setError(
                    "در دریافت نتایج جستجو مشکلی پیش آمد."
                );

                setResults({
                    questions: [],
                    chapters: [],
                });

            } finally {

                setLoading(false);

            }

        }, 700);


        return () => {

            cancelled = true;

            clearTimeout(timer);

        };

    }, [query]);


    // ==========================================
    // ذخیره‌ی عبارت، تب و نتیجه‌ها
    // ==========================================

    useEffect(() => {

        saveState({
            query,
            activeTab,
            results,
            scrollTop: scrollTopRef.current,
        });

    }, [query, activeTab, results]);


    // موقع خروج از صفحه موقعیت اسکرول هم ذخیره می‌شود
    useEffect(() => {

        return () => {

            const current = loadSavedState();

            if (current) {

                saveState({ ...current, scrollTop: scrollTopRef.current });

            }

        };

    }, []);


    // بعد از برگشت، اسکرول را به همان جای قبلی ببر
    useLayoutEffect(() => {

        if (cardRef.current && scrollTopRef.current) {

            cardRef.current.scrollTop = scrollTopRef.current;

        }

    }, []);


    const questions = results.questions || [];

    const chapters = results.chapters || [];


    const currentResults =
        activeTab === "questions"
            ? questions
            : chapters;


    // ==========================================
    // رفتن به صفحه سؤال
    // ==========================================

    const handleQuestionClick = (questionId) => {

        if (!questionId) return;

        navigate(`/exam-question/${questionId}`, {
            state: { from: "search" },
        });

    };


    // ==========================================
    // رفتن به صفحه Chapter
    // ==========================================

    const handleChapterClick = (chapter) => {

        if (!chapter?.id) return;

        // لیست «آزمون شماره ۱، ۲، ...» همان فصل
        navigate(
            `/classified-exam/${chapter.subject_slug || "x"}/${chapter.id}`,
            { state: { from: "search" } }
        );

    };


    return (

        <div className="search-page">
            <PageHero
                icon={FiSearch}
                title="جستجو"
              
            />

<div
            className="glass-search-card"
            ref={cardRef}
            onScroll={(e) => {
                scrollTopRef.current = e.currentTarget.scrollTop;
            }}
        >
            <div className="w-100">


                {/* ================================= */}
                {/* Header */}
                {/* ================================= */}

                {/* عنوان «جستجو» حالا در کادر بالای صفحه (PageHero) است */}


                {/* ================================= */}
                {/* Search Box */}
                {/* ================================= */}

                <div className="search-box">

                    <span className="search-icon">
                        🔍
                    </span>


                    <input
                        type="text"
                        value={query}
                        onChange={(e) =>
                            setQuery(e.target.value)
                        }
                        autoComplete="off"
                    />


                    {query && (

                        <button
                            type="button"
                            className="clear-search"
                            onClick={() => setQuery("")}
                            aria-label="پاک کردن جستجو"
                        >
                            ×
                        </button>

                    )}

                </div>


                {/* ================================= */}
                {/* Empty Search */}
                {/* ================================= */}

                {!query.trim() && (

                    <div className="search-empty">

                        <div className="empty-icon">
                            🔎
                        </div>

                        <h3>
                            جستجوی خود را شروع کنید
                        </h3>

                        <p>
                            عبارت مورد نظر را در کادر بالا وارد کنید.
                        </p>

                    </div>

                )}


                {/* ================================= */}
                {/* Loading */}
                {/* ================================= */}

                {loading && (

                    <div className="search-loading">

                        <div className="spinner"></div>

                        <span>
                            در حال جستجو...
                        </span>

                    </div>

                )}


                {/* ================================= */}
                {/* Error */}
                {/* ================================= */}

                {error && !loading && (

                    <div className="search-error">

                        {error}

                    </div>

                )}


                {/* ================================= */}
                {/* Results */}
                {/* ================================= */}

                {query.trim() &&
                    !loading &&
                    !error && (

                    <div className="search-results">


                        {/* ================================= */}
                        {/* Tabs */}
                        {/* ================================= */}

                        <div className="search-tabs">


                            <button
                                type="button"
                                className={
                                    activeTab === "questions"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveTab("questions")
                                }
                            >

                                <span>
                                    سوالات
                                </span>

                                <strong>
                                    {questions.length}
                                </strong>

                            </button>


                            <button
                                type="button"
                                className={
                                    activeTab === "chapters"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveTab("chapters")
                                }
                            >

                                <span>
                                    مباحث
                                </span>

                                <strong>
                                    {chapters.length}
                                </strong>

                            </button>


                        </div>


                        {/* ================================= */}
                        {/* Result List */}
                        {/* ================================= */}

                        <div className="result-list">


                            {currentResults.length === 0 ? (

                                <div className="no-results">

                                    <div className="no-results-icon">
                                        😕
                                    </div>

                                    <h3>
                                        نتیجه‌ای پیدا نشد
                                    </h3>

                                    <p>
                                        برای «{query}» نتیجه‌ای در این بخش وجود ندارد.
                                    </p>

                                </div>

                            ) : (

                                currentResults.map((item) => {


                                    // =================================
                                    // Question Card
                                    // =================================

                                    if (
                                        activeTab === "questions"
                                    ) {

                                        return (

                                            <button
                                                type="button"
                                                className="search-result-card question-result"
                                                key={`question-${item.id}`}
                                                onClick={() =>
                                                    handleQuestionClick(
                                                        item.id
                                                    )
                                                }
                                            >

                                                <div className="result-icon">
                                                    ❓
                                                </div>


                                                <div className="result-content">

                                                    <h3>
                                                        {item.title}
                                                    </h3>


                                                    {item.explanation && (

                                                        <p className="result-explanation">

                                                            {item.explanation}

                                                        </p>

                                                    )}


                                                    <div className="result-meta">


                                                       


                                                        {item.subject_title && (

                                                            <span>
                                                                📚{" "}
                                                                {item.subject_title}
                                                            </span>

                                                        )}


                                                        {item.chapter_title && (

                                                            <span>
                                                                📖{" "}
                                                                {item.chapter_title}
                                                            </span>

                                                        )}


                                                    </div>

                                                </div>


                                                <span className="result-arrow">
                                                    ←
                                                </span>

                                            </button>

                                        );

                                    }


                                    // =================================
                                    // Chapter Card
                                    // =================================

                                    return (

                                        <button
                                            type="button"
                                            className="search-result-card chapter-result"
                                            key={`chapter-${item.id}`}
                                            onClick={() =>
                                                handleChapterClick(
                                                    item
                                                )
                                            }
                                        >

                                            <div className="result-icon">
                                                📖
                                            </div>


                                            <div className="result-content">

                                                <h3>
                                                    {item.full_title ||
                                                        item.title ||
                                                        item.chapter_name}
                                                </h3>


                                                <div className="result-meta">


                                                    {item.grade_title && (

                                                        <span>
                                                            🎓{" "}
                                                            {item.grade_title}
                                                        </span>

                                                    )}


                                                    {item.subject_title && (

                                                        <span>
                                                            📚{" "}
                                                            {item.subject_title}
                                                        </span>

                                                    )}


                                                </div>

                                            </div>


                                            <span className="result-arrow">
                                                ←
                                            </span>

                                        </button>

                                    );

                                })

                            )}

                        </div>

                    </div>

                )}

            </div>
</div>

        {/* دکمه‌ی بازگشت: همان نوار پایین کارت در فهرست آزمون‌های آموزشی */}
        <div className="exam-list-footer">
            <ExamBackButton inline to="/home" />
        </div>
        </div>

    );

};


export default SearchPage;

