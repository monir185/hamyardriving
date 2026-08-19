

export default function Loading({

    fullScreen = false,

    text = "در حال بارگذاری...",

    size = "md",

    overlay = false,

}) {

    const classes = [

        "loading",

        fullScreen ? "loading-full" : "",

        overlay ? "loading-overlay" : "",

    ].join(" ");

    return (

        <div className={classes}>

            <div

                className={`loading-spinner loading-${size}`}

            />

            {

                text &&

                <p className="loading-text">

                    {text}

                </p>

            }

        </div>

    );

}