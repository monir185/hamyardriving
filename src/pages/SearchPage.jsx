
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { searchExam } from "../api/examApi";

import "../assets/scss/SearchPage.scss";


const SearchPage = () => {

    const navigate = useNavigate();

    const [query, setQuery] = useState("");

    const [results, setResults] = useState({
        questions: [],
        chapters: [],
    });

    const [activeTab, setActiveTab] = useState("questions");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // ==========================================
    // جستجو با Debounce
    // ==========================================

    useEffect(() => {

        const searchText = query.trim();

        if (!searchText) {

            setResults({
                questions: [],
                chapters: [],
            });

            setLoading(false);
            setError("");

            return;
        }


        const timer = setTimeout(async () => {

            try {

                setLoading(true);
                setError("");

                const response = await searchExam(searchText);

                setResults({
                    questions: response.data?.questions || [],
                    chapters: response.data?.chapters || [],
                });

            } catch (err) {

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


        return () => clearTimeout(timer);

    }, [query]);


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

        navigate(`/exam-question/${questionId}`);

    };


    // ==========================================
    // رفتن به صفحه Chapter
    // ==========================================

    const handleChapterClick = (chapterId) => {

        if (!chapterId) return;

       navigate(`/exam/${chapterId}`);

    };


    return (

        <div className="search-page">

            <div className="search-container">


                {/* ================================= */}
                {/* Header */}
                {/* ================================= */}

                <div className="search-header">

                    <h1>
                        جستجو
                    </h1>

                    

                </div>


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
                        placeholder="مثلاً معادله، مشتق، فصل اول..."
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
                                                    item.id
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

    );

};


export default SearchPage;

