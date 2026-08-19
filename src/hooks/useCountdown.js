import {

    useState,

    useEffect,

    useCallback,

} from "react";

export default function useCountdown(

    initialSeconds = 120,

    autoStart = true

) {

    //------------------------------------------

    const [seconds, setSeconds] = useState(

        initialSeconds

    );

    const [isRunning, setIsRunning] = useState(

        autoStart

    );

    //------------------------------------------
    // Countdown
    //------------------------------------------

    useEffect(() => {

        if (!isRunning) return;

        if (seconds <= 0) {

            setIsRunning(false);

            return;

        }

        const timer = setInterval(() => {

            setSeconds((prev) => prev - 1);

        }, 1000);

        return () => clearInterval(timer);

    }, [

        seconds,

        isRunning,

    ]);

    //------------------------------------------
    // Restart
    //------------------------------------------

    const restart = useCallback((

        newSeconds = initialSeconds

    ) => {

        setSeconds(newSeconds);

        setIsRunning(true);

    }, [

        initialSeconds,

    ]);

    //------------------------------------------
    // Stop
    //------------------------------------------

    const stop = useCallback(() => {

        setIsRunning(false);

    }, []);

    //------------------------------------------
    // Start
    //------------------------------------------

    const start = useCallback(() => {

        if (seconds > 0) {

            setIsRunning(true);

        }

    }, [

        seconds,

    ]);

    //------------------------------------------
    // Format Time
    //------------------------------------------

    const minutes = Math.floor(

        seconds / 60

    );

    const remainSeconds =

        seconds % 60;

    const formatted =

        `${String(minutes).padStart(2, "0")}:${String(remainSeconds).padStart(2, "0")}`;

    //------------------------------------------

    return {

        seconds,

        formatted,

        isRunning,

        isFinished: seconds === 0,

        restart,

        start,

        stop,

    };

}