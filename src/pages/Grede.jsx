import { useContext, useEffect, useState } from 'react';

import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

import { AuthContext } from '../context/AuthContext';

import { getSubjects } from '../api/examApi';

import { useSubject } from '../context/SubjectContext';

import '../assets/scss/dark.scss';
import '../assets/scss/dashboard.scss';

export default function Grade() {
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const { selectSubject } = useSubject();

  const [subjects, setSubjects] = useState([]);

  // ============================
  // دریافت اطلاعات داشبورد
  // ============================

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
    console.log('Dashboard User:', user);

    // دریافت درس ها

    getSubjects(9)
      .then((res) => {
        console.log('Subjects:', res.data);

        setSubjects(res.data);
      })
      .catch(console.error);
  }, [user]);

  // ============================
  // خروج
  // ============================

  const icons = {
    'قوانین و مقررات راهنمایی و رانندگی': '📖',
    'ایمنی رانندگان و کاربران راه': '🦺',
    'آشنایی با خودرو و سیستم‌های فنی و نگهداری خودرو': '🚗',
    'فرهنگ رانندگی و رفتار صحیح در ترافیک': '🚦',
    'امداد و نجات و اقدامات اولیه در حوادث رانندگی': '🚑',
    'آلودگی‌های ناشی از ترافیک و راه‌های کاهش آن': '🌿',
  };

  return (
    <div>
      <Helmet>
        <title>پنل کاربری | همیار آموزش</title>

        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="gride-header glass-card mt-3">
        <h1>📚 {subjects.length > 0 ? subjects[0].grade_title : 'آیین نامه رانندگی پایه سوم'}</h1>
        <p>
          در این بخش می‌توانید تمامی فصل‌های آیین نامه رانندگی پایه سوم را به صورت
          <strong> طبقه‌بندی شده </strong>آزمون دهید.
          <br /> هر آزمون حالت <strong>آموزشی</strong> دارد؛ یعنی پس از پاسخ به هر سؤال، پاسخ صحیح
          می‌شود تا علاوه بر آزمون حالت آموزشی هم داشته باشد
        </p>
      </div>

      <div className="subjects-section glass-card">
        <h3 className="mb-4">فصل های آیین نامه:</h3>

        <div className="subjects-grid">
          {subjects.map((subject) => (
            <div key={subject.id} className="subject-card">
              <div
                className="enter-subject-btn"
                onClick={() => {
                  selectSubject(subject);

                  navigate(`/subject/${subject.slug}`);
                }}
              >
                <div className="dars">
                  <span className="subject-icon"></span>

                  <span className="subject-icon">{icons[subject.title] || '📘'}</span>

                  <p>{subject.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
