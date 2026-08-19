import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FiClock, FiPlay } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';

import { getRealExams, getSubscription } from '../api/examApi';
import '../assets/scss/RealExamList.scss';

export default function RealExamList() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [subscription, setSubscription] = useState(null);
  const [exams, setExams] = useState([]);
  const hasSubscription = subscription?.active;

  useEffect(() => {
    console.log("kjjjjjk")
    getRealExams().then((res) => {
      setExams(res.data);
    });
    if (user) getSubscription(user.id)
      .then((res) => {
        setSubscription(res.data);
      })

      .catch(console.error);
  }, []);

  return (
  <div className="my-4 real-list-page">

    {/* Header */}
    <div className="glass-card real-header-card">
      <h1 className="text-center">
        آزمون‌های شبیه‌ساز آیین نامه پایه سوم
      </h1>

      <p className="text-center">
        این آزمون‌ها کاملاً مشابه آزمون اصلی برگزار می‌شوند.
        زمان هر آزمون ۲۰ دقیقه بوده و پاسخ صحیح تا پایان آزمون نمایش داده نمی‌شود.
      </p>
    </div>


    {/* Exams */}
    <div className="glass-card real-exams-card">

      <div className="exam-grid">

        {exams.map((exam) => (

          <div
            key={exam.id}
            className="exam-card"
          >

            <div className="card-top">

              <h3>
                آزمون شماره {exam.id}
              </h3>

              {hasSubscription || exam.id === 1 ? (

                <button
                  className="start-btn"
                  onClick={() =>
                    navigate(`/real-exam/${exam.id}`)
                  }
                >
                  <FiPlay />

                  شروع آزمون
                </button>

              ) : (

                <button
                  className="start-btn"
                  onClick={() =>
                    navigate('/subscription')
                  }
                >
                  🔒 خرید اشتراک
                </button>

              )}

            </div>


            <div className="card-info">

              <div className="info-item">

                <FiClock />

                <span>
                  ۲۰ دقیقه
                </span>

              </div>


              <div className="info-item">

                <span>
                  {exam.question_count} سوال
                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  </div>
);
}
