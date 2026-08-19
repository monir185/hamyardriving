import {

    useCallback,

    useEffect,

    useState,

} from "react";

import {

    getGrades,

    getSlugSubjects,

    getChapters,

} from "../../../api/examApi";

import useNotification from "../../../hooks/useNotification";

//======================================================

export default function useLanding() {

    //--------------------------------------------------

    const notification =
        useNotification();

    //--------------------------------------------------

    const [

        loading,

        setLoading,

    ] = useState(false);

    const [

        grades,

        setGrades,

    ] = useState([]);

    const [

        subjects,

        setSubjects,

    ] = useState([]);

    const [

        chapters,

        setChapters,

    ] = useState([]);

    //--------------------------------------------------
    // Grades
    //--------------------------------------------------

    const fetchGrades =
        useCallback(

            async () => {

                setLoading(true);

                try {

                    const response =
                        await getGrades();

                    setGrades(
                        response.data
                    );

                }

                catch (error) {

                    notification.error(

                        error.response?.data?.message ||

                        "خطا در دریافت پایه‌ها"

                    );

                }

                finally {

                    setLoading(false);

                }

            },

            [

                notification,

            ]

        );

    //--------------------------------------------------
    // Subjects
    //--------------------------------------------------

    const fetchSubjects =
        useCallback(

            async (

                gradeSlug

            ) => {

                setLoading(true);

                try {

                    const response =

                        await getSlugSubjects(

                            gradeSlug

                        );

                    setSubjects(

                        response.data

                    );

                }

                catch (error) {

                    notification.error(

                        error.response?.data?.message ||

                        "خطا در دریافت درس‌ها"

                    );

                }

                finally {

                    setLoading(false);

                }

            },

            [

                notification,

            ]

        );

    //--------------------------------------------------
    // Chapters
    //--------------------------------------------------

    const fetchChapters =
        useCallback(

            async (

                chaptersSlug

            ) => {

                setLoading(true);

                try {

                    const response =

                        await getChapters(

                            chaptersSlug

                        );

                    setChapters(

                        response.data

                    );

                }

                catch (error) {

                    notification.error(

                        error.response?.data?.message ||

                        "خطا در دریافت فصل‌ها"

                    );

                }

                finally {

                    setLoading(false);

                }

            },

            [

                notification,

            ]

        );

    //--------------------------------------------------
    // Landing
    //--------------------------------------------------

    useEffect(() => {

        fetchGrades();

    }, [

        fetchGrades,

    ]);

    //--------------------------------------------------

    return {

        loading,

        grades,

        subjects,

        chapters,

        fetchGrades,

        fetchSubjects,

        fetchChapters,

    };

}