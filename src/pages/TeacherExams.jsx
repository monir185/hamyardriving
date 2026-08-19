import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  getMyExams,
  deleteTeacherExam,
} from "../api/examApi";

import ExamTable from "../components/teacherExam/ExamTable";
import {DownloadExam} from "../components/teacherExam/DownloadExam";

import "../assets/scss/TeacherExams.scss";

export default function TeacherExams() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [loading, setLoading] =
    useState(true);

  const [exams, setExams] =
    useState([]);

  const [page, setPage] =
    useState(1);

  const pageSize = 10;

  //------------------------------------------------

  const loadExams = async () => {

    try {

      setLoading(true);

      const res =
        await getMyExams(
          user.id
        );

      setExams(res.data);

    }

    catch (err) {

      console.log(err);

      Swal.fire({

        icon: "error",

        title:
          "خطا در دریافت آزمون‌ها",

      });

    }

    finally {

      setLoading(false);

    }

  };

  //------------------------------------------------

  useEffect(() => {

    loadExams();

  }, []);

  //------------------------------------------------

  const totalPages =
    Math.ceil(
      exams.length /
      pageSize
    );

  //------------------------------------------------

  const visibleExams =
    useMemo(() => {

      const start =
        (page - 1) *
        pageSize;

      return exams.slice(

        start,

        start + pageSize

      );

    }, [

      exams,

      page

    ]);

  //------------------------------------------------

  const handleDelete =
    async (examId) => {

      const result =
        await Swal.fire({

          icon: "warning",

          title:
            "حذف آزمون",

          text:
            "آیا از حذف آزمون مطمئن هستید؟",

          showCancelButton:
            true,

          confirmButtonText:
            "بله",

          cancelButtonText:
            "خیر",

        });

      if (!result.isConfirmed)
        return;

      try {

        await deleteTeacherExam(
          examId
        );

        Swal.fire({

          icon: "success",

          title:
            "آزمون حذف شد",

        });

        loadExams();

      }

      catch (err) {

        console.log(err);

        Swal.fire({

          icon: "error",

          title:
            "حذف انجام نشد",

        });

      }

    };

  //------------------------------------------------

  const handleEdit =
    (examId) => {

     navigate(`/teacher-exams/edit/${examId}`);

    };

  //------------------------------------------------

  const handlePlay =
    (examId) => {

       navigate(`/teacher-exams/play/${examId}`);

    };

  //------------------------------------------------

  const handleDownload =
    async (examId) => {

      try {

        await DownloadExam(
          examId
        );

      }

      catch {

        Swal.fire({

          icon: "error",

          title:
            "خطا در دانلود",

        });

      }

    };

  //------------------------------------------------

  const pages = [];

  for (

    let i = 1;

    i <= totalPages;

    i++

  ) {

    pages.push(i);

  }
  //------------------------------------------------

  if (loading) {

    return (

      <div className="teacher-exams-page">

        <h2 className="text-center">

          در حال بارگذاری...

        </h2>

      </div>

    );

  }

  //------------------------------------------------

  return (

    <div className="teacher-exams-page">

      <div className="glass-card p-4">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2>

            📚 آرشیو آزمون‌های من

          </h2>

          <span>

            تعداد آزمون‌ها :

            {" "}

            {exams.length}

          </span>

        </div>

        <ExamTable>

          <thead>

            <tr>

              <th>

                ردیف

              </th>

              <th>

                عنوان آزمون

              </th>

              <th>

                تعداد سوال

              </th>

              <th>

                تاریخ ایجاد

              </th>

              <th>

                مشاهده و ویرایش

              </th>

              <th>

                شروع آزمون

              </th>

              <th>

                دانلود

              </th>

              <th>

                حذف

              </th>

            </tr>

          </thead>

          <tbody>

            {

              visibleExams.length > 0 ?

              (

                visibleExams.map(

                  (

                    exam,

                    index

                  ) => (

                    <tr

                      key={exam.id}

                    >

                      <td>

                        {

                          (page - 1) *

                          pageSize +

                          index +

                          1

                        }

                      </td>

                      <td>

                        {

                          exam.title

                        }

                      </td>

                      <td>

                        {

                          exam.questions.length

                        }

                      </td>

                      <td>

                        {

                          new Date(

                            exam.created_at

                          ).toLocaleDateString(

                            "fa-IR"

                          )

                        }

                      </td>

                      <td>

                        <button

                          className="btn btn-primary btn-sm"

                          onClick={() =>

                            handleEdit(

                              exam.id

                            )

                          }

                        >

                          مشاهده و ویرایش

                        </button>

                      </td>

                      <td>

                        <button

                          className="btn btn-success btn-sm"

                          onClick={() =>

                            handlePlay(

                              exam.id

                            )

                          }

                        >

                          شروع آزمون

                        </button>

                      </td>

                      <td>

                        <button

                          className="btn btn-warning btn-sm"

                          onClick={() =>

                            handleDownload(

                              exam.id

                            )

                          }

                        >

                          دانلود HTML

                        </button>

                      </td>

                      <td>

                        <button

                          className="btn btn-danger btn-sm"

                          onClick={() =>

                            handleDelete(

                              exam.id

                            )

                          }

                        >

                          حذف

                        </button>

                      </td>

                    </tr>

                  )

                )

              )

              :

              (

                <tr>

                  <td

                    colSpan="8"

                    className="text-center p-5"

                  >

                    هیچ آزمونی ثبت نشده است.

                  </td>

                </tr>

              )

            }

          </tbody>

        </ExamTable>

        {

          totalPages > 1 &&

          (

            <div className="pagination mt-4">

              <button

                className="page-btn"

                disabled={page === 1}

                onClick={() =>

                  setPage(

                    page - 1

                  )

                }

              >

                قبلی

              </button>

              {

                pages.map(

                  p => (

                    <button

                      key={p}

                      className={

                        `page-btn ${

                          page === p ?

                          "active"

                          :

                          ""

                        }`

                      }

                      onClick={() =>

                        setPage(p)

                      }

                    >

                      {p}

                    </button>

                  )

                )

              }

              <button

                className="page-btn"

                disabled={

                  page ===

                  totalPages

                }

                onClick={() =>

                  setPage(

                    page + 1

                  )

                }

              >

                بعدی

              </button>

            </div>

          )

        }

      </div>

    </div>

  );

}