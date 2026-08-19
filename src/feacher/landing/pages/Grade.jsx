import {

    useEffect,

} from "react";

import {

    Link,

    useParams,

} from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Loading from "../../../components/common/Loading";

import useLanding from "../hooks/useLanding";
import "../../../assets/scss/dashboard.scss"
//======================================================

export default function Grade() {

    //--------------------------------------------------

    const {

        gradeSlug,

    } = useParams();

    //--------------------------------------------------

    const {

        loading,

        subjects,

        fetchSubjects,

    } = useLanding();

    //--------------------------------------------------

    useEffect(() => {

        if (gradeSlug) {

            fetchSubjects(

                gradeSlug

            );

        }

    }, [

        gradeSlug,

        fetchSubjects,

    ]);

    //--------------------------------------------------

    if (loading) {

        return (

            <Loading

                fullScreen

                text="در حال دریافت درس‌ها..."

            />

        );

    }
const gradeTitle = subjects[0]?.grade_title || "";

const subjectNames = subjects
  .map((item) => item.title)
  .join("، ");

const keywords = subjects
  .map((item) => `نمونه سوال ${item.title} ${gradeTitle}`)
  .join("، ");
    //--------------------------------------------------
  const icons = {
    'قوانین و مقررات راهنمایی و رانندگی': '📖',
    'ایمنی رانندگان و کاربران راه': '🦺',
    'آشنایی با خودرو و سیستم‌های فنی و نگهداری خودرو': '🚗',
    'فرهنگ رانندگی و رفتار صحیح در ترافیک': '🚦',
    'امداد و نجات و اقدامات اولیه در حوادث رانندگی': '🚑',
    'آلودگی‌های ناشی از ترافیک و راه‌های کاهش آن': '🌿',
  };

    return (

        <main className="container py-5">
<Helmet>
  <title>
    نمونه سوال {gradeTitle} | {subjectNames} | همیار آموزش
  </title>

  <meta
    name="description"
    content={`دانلود نمونه سوال ${gradeTitle} در تمامی درس‌ها شامل ${subjectNames} همراه پاسخنامه تشریحی، آزمون آنلاین و تست‌های چهارگزینه‌ای رایگان.`}
  />

  <meta
    name="keywords"
    content={`
نمونه سوال ${gradeTitle},
پایه ${gradeTitle},
${keywords},
آزمون آنلاین ${gradeTitle},
سوالات امتحانی ${gradeTitle},
نمونه سوال ابتدایی,
دانلود نمونه سوال ${gradeTitle}
`}
  />

  <link
    rel="canonical"
    href={`https://hamyardars.ir/grade/${gradeSlug}`}
  />

  <meta
    property="og:title"
    content={`نمونه سوال ${gradeTitle}`}
  />

  <meta
    property="og:description"
    content={`نمونه سوال ${gradeTitle} شامل ${subjectNames} همراه پاسخنامه تشریحی و آزمون آنلاین.`}
  />

  <meta
    property="og:type"
    content="website"
  />

  <meta
    property="og:url"
    content={`https://hamyardars.ir/grade/${gradeSlug}`}
  />

  <meta
    name="robots"
    content="index,follow,max-image-preview:large"
  />

  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `نمونه سوال ${gradeTitle}`,
      description: `نمونه سوال ${gradeTitle} شامل ${subjectNames}`,
      inLanguage: "fa",
      publisher: {
        "@type": "Organization",
        name: "همیار آموزش",
      },
    })}
  </script>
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
<div className="glass-card">
    <h3 className="mb-4">فصل های آیین نامه:</h3>
     <div className="subjects-grid">
          {subjects.map((subject) => (
            <div key={subject.id} className="subject-card">
              <Link
                                    to={`/subject/${gradeSlug}/${subject.slug}`}
                                    className="text-decoration-none"
                                >
              <div
                className="enter-subject-btn"
               
              >
                <div className="dars">
                  <span className="subject-icon"></span>

                  <span className="subject-icon">{icons[subject.title] || '📘'}</span>

                  <p>{subject.title}</p>
                </div>
              </div>
              </Link>
            </div>
          ))}
        </div>
            
</div> 
        </main>

    );

}