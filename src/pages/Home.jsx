import { useContext, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

import { FiArrowLeft, FiBarChart2, FiBookOpen, FiClipboard, FiStar } from 'react-icons/fi';

import { AuthContext } from '../context/AuthContext';

import { getSubscription, getWallet } from '../api/examApi';

import '../assets/scss/base/global.scss';
import '../assets/scss/pages/home.scss';

export default function Home() {
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const [walletBalance, setWalletBalance] = useState(0);

  const [subscription, setSubscription] = useState(null);

  //------------------------------------
  // دریافت اطلاعات کاربر
  //------------------------------------

  useEffect(() => {
    if (!user) {
      Swal.fire({
        icon: 'warning',
        title: 'ورود به حساب کاربری',
        text: 'برای شروع آزمون باید ابتدا وارد حساب کاربری خود شوید.',
        confirmButtonText: 'ورود به حساب',
        cancelButtonText: 'انصراف',
        showCancelButton: true,
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login');
        }
      });

      return;
    }
    getWallet(user.id)
      .then((res) => {
        setWalletBalance(res.data.balance);
      })

      .catch(console.error);

    getSubscription(user.id)
      .then((res) => {
        setSubscription(res.data);
      })

      .catch(console.error);
  }, [user]);

  //------------------------------------

  if (!user) {
    Swal.fire({
      icon: 'warning',
      title: 'ورود به حساب کاربری',
      text: 'برای شروع آزمون باید ابتدا وارد حساب کاربری خود شوید.',
      confirmButtonText: 'ورود به حساب',
      cancelButtonText: 'انصراف',
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        navigate('/login');
      }
    });

    return;
  }

  //------------------------------------

  const expireDate = subscription?.expire
    ? new Date(subscription.expire).toLocaleDateString('fa-IR')
    : '-';

  //------------------------------------

  const cards = [
    {
      id: 1,

      title: 'آزمون‌های آموزشی',

      subtitle: 'تمرین مرحله به مرحله فصل‌های آیین نامه',

      icon: <FiBookOpen />,

      color: '#00b4d8',

      path: '/classified-exam',
    },

    {
      id: 2,

      title: 'آزمون شبیه‌ساز آزمون اصلی',

      subtitle: '۳۰ سوال • ۲۰ دقیقه • قبولی با ۲۷ پاسخ صحیح',

      icon: <FiClipboard />,

      color: '#ef476f',

      path: '/real-exam',
    },

    {
      id: 3,

      title: 'آزمون سوالات نشان شده',

      subtitle: 'فقط از سوالاتی که قبلاً ذخیره کرده‌اید',

      icon: <FiStar />,

      color: '#ffb703',

      path: '/bookmark-exam',
    },

    {
      id: 4,

      title: 'نتایج آزمون‌ها',

      subtitle: 'کارنامه، آزمون مجدد و آزمون اشتباهات من',

      icon: <FiBarChart2 />,

      color: '#06d6a0',

      path: '/results',
    },
  ];

  //------------------------------------

  return (
    <div className="home-page">
      <Helmet>
        <title>خانه | همیار رانندگی</title>
      </Helmet>

      {/* کارت خوش آمدگویی */}
      <div className="welcome-card">
         <button className='secondary-btn'>
        دانلود اپلیکشن
        </button>
       
        <div className="user-info" onClick={() => navigate('/profile')} role="button" tabIndex={0}>
          <h2>سلام {user.username}</h2>
        </div>

         <div className="plan-box">
          
          
          {!subscription?.plan ? (
            <button className="primary-btn mt-2" onClick={() => navigate('/subscription')}>
              خرید اشتراک
            </button>
          ) : (
         
          <strong className="mx-1">⭐ اشتراک فعال دارید</strong>
          )}
        </div>
      </div>

      {/* هدر صفحه */}

      <div className="welcome-card px-3">
        {/* کارت ها */}

        <div className="home-grid  p-3">
          {cards.map((card) => (
            <div key={card.id} className="home-card" onClick={() => navigate(card.path)}>
              <div
                className="card-icon"
                style={{
                  background: card.color,
                }}
              >
                {card.icon}
              </div>

              <div className="card-body mt-2">
                <h2>{card.title}</h2>

                <p>{card.subtitle}</p>
              </div>

              <div className="card-arrow">
                <FiArrowLeft />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* راهنمای استفاده

            <div className="glass-card home-guide">

                <h2>

                    راهنمای استفاده

                </h2>

                <div className="guide-grid">

                    <div className="guide-item">

                        <span className="guide-number">

                            1

                        </span>

                        <div>

                            <h3>

                                آزمون‌های آموزشی

                            </h3>

                            <p>

                                مناسب یادگیری مرحله به مرحله.
                                بعد از پاسخ به هر سؤال، جواب صحیح و توضیح آن
                                نمایش داده می‌شود.

                            </p>

                        </div>

                    </div>

                    <div className="guide-item">

                        <span className="guide-number">

                            2

                        </span>

                        <div>

                            <h3>

                                آزمون شبیه‌ساز آزمون اصلی

                            </h3>

                            <p>

                                دقیقاً مشابه آزمون راهنمایی و رانندگی
                                با ۳۰ سؤال و زمان ۲۰ دقیقه.
                                نتیجه فقط در پایان آزمون نمایش داده می‌شود.

                            </p>

                        </div>

                    </div>

                    <div className="guide-item">

                        <span className="guide-number">

                            3

                        </span>

                        <div>

                            <h3>

                                آزمون سوالات نشان شده

                            </h3>

                            <p>

                                مرور سریع سوالاتی که قبلاً ذخیره کرده‌اید.

                            </p>

                        </div>

                    </div>

                    <div className="guide-item">

                        <span className="guide-number">

                            4

                        </span>

                        <div>

                            <h3>

                                نتایج آزمون‌ها

                            </h3>

                            <p>

                                مشاهده کارنامه آزمون‌ها،
                                آزمون مجدد و آزمون فقط از سوالات اشتباه.

                            </p>

                        </div>

                    </div>

                </div>

            </div> */}
    </div>
  );
}
