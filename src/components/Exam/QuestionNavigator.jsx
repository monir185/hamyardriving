
import "../../assets/scss/components/exam/QuestionNavigator.scss";

export default function QuestionNavigator({
    current,
    total,
    answers,
    onChange,
}) {

    const currentPage = current + 1;

    const goPrev = () => {
        if (current > 0) {
            onChange(current - 1);
        }
    };

    const goNext = () => {
        if (current < total - 1) {
            onChange(current + 1);
        }
    };

    const goFirst = () => {
        onChange(0);
    };

    const goLast = () => {
        onChange(total - 1);
    };

    /*
     * تعداد شماره‌هایی که
     * اطراف سؤال فعلی نمایش داده می‌شود
     */
const getMaxPageLinks = () => {
    const width = window.innerWidth;
    if (width <= 400) {
        return 5;
    }

    if (width <= 576) {
        return 7;
    }

    if (width <= 768) {
        return 9;
    }

    if (width <= 992) {
        return 10;
    }

    return 14;
};

const maxPageLinks = getMaxPageLinks();
    let startPage = Math.max(
        1,
        currentPage - Math.floor(maxPageLinks / 2)
    );

    let endPage = Math.min(
        total,
        startPage + maxPageLinks - 1
    );

    /*
     * اگر به انتهای لیست نزدیک باشیم
     */
    if (endPage - startPage < maxPageLinks - 1) {

        if (startPage > 1) {

            startPage =
                Math.max(
                    1,
                    endPage - maxPageLinks + 1
                );

        } else {

            endPage =
                Math.min(
                    total,
                    startPage + maxPageLinks - 1
                );
        }
    }

    const pages = [];

    for (
        let page = startPage;
        page <= endPage;
        page++
    ) {
        pages.push(page);
    }

    return (

        <div className="question-pagination mb-3">

            {/* Previous */}

            <button
                type="button"
                className="pagination-btn previous"
                onClick={goPrev}
                disabled={current === 0}
                aria-label="سؤال قبلی"
            >
                  ❮
            </button>


            {/* First Page */}

            {startPage > 1 && (

                <>
                    <button
                        type="button"
                        className="page-number"
                        onClick={goFirst}
                    >
                        1
                    </button>

                    {startPage > 2 && (
                        <span className="pagination-dots">
                            ...
                        </span>
                    )}

                </>

            )}


            {/* Current Range */}

            {pages.map((page) => {

                const index = page - 1;

                const answer = answers?.[index];

                let className = "page-number";

                if (page === currentPage) {

                    className += " active";

                } else if (
                    answer?.isCorrect === true
                ) {

                    className += " correct";

                } else if (
                    answer?.isCorrect === false
                ) {

                    className += " wrong";

                } else {

                    className += " unanswered";

                }

                return (

                    <button
                        type="button"
                        key={page}
                        className={className}
                        onClick={() => onChange(index)}
                    >
                        {page}
                    </button>

                );

            })}


            {/* Last Page */}

            {endPage < total && (

                <>

                    {endPage < total - 1 && (

                        <span className="pagination-dots">
                            ...
                        </span>

                    )}

                    <button
                        type="button"
                        className="page-number"
                        onClick={goLast}
                    >
                        {total}
                    </button>

                </>

            )}


            {/* Next */}

            <button
                type="button"
                className="pagination-btn next"
                onClick={goNext}
                disabled={current === total - 1}
                aria-label="سؤال بعدی"
            >
                ❯   
            </button>

        </div>
    );
}

