import Swal from "sweetalert2";

export default function FinishExamButton({

    onFinish,

    unanswered,

}) {

    const handleFinish = () => {

        if (unanswered > 0) {

            Swal.fire({

                title: "پایان آزمون",

                html: `
                <div className="text-end">
                    <span>
                        هنوز
                        <b>${unanswered}</b>
                        سؤال پاسخ داده نشده است.
                    </span>
                    </br>
                    <span>آیا مطمئن هستید؟</span>
                </div>`,

                icon: "warning",

                showCancelButton: true,

                confirmButtonText: "پایان آزمون",

                cancelButtonText: "ادامه آزمون",

            }).then(result => {

                if (result.isConfirmed) {

                    onFinish();

                }

            });

        }

        else {

            onFinish();

        }

    };

    return (
<div className="finish-exam-btn-contaner">
        <button

            className="finish-exam-btn secondary-btn"

            onClick={handleFinish}

        >

            پایان آزمون

        </button>
        </div>

    );

}