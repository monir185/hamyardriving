import { useNavigate } from "react-router-dom";

import "./LoginBanner.scss";

export default function LoginBanner() {

  const navigate = useNavigate();

  return (

    <section className="login-banner">

   
<div >
        <h2 className="text-end">
          برای شروع یادگیری و شرکت در آزمون‌ها
        </h2>

        <p>
          برای استفاده از  امکانات
          همیار آموزش، ابتدا وارد حساب کاربری خود شوید
          یا به صورت رایگان ثبت‌نام کنید.
        </p>
</div>
        <div className="login-banner-buttons">

          <button
            className="primary-btn"
            onClick={() => navigate("/login")}
          >
            ورود
          </button>

          <button
            className="primary-btn"
            onClick={() => {
              localStorage.setItem(
                "otp_action",
                "register"
              );

              navigate("/requestOtp");
            }}
          >
            ثبت‌نام 
          </button>

        </div>

    

    </section>

  );

}