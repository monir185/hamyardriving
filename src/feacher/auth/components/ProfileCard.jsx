
export default function ProfileCard({

    user,

    onLogout,

}) {

    if (!user) {

        return null;

    }

    return (

        <div className="glass-card p-4">

            <h3 className="mb-4">

                اطلاعات حساب

            </h3>

            <div className="row gy-3">

                <div className="col-md-6">

                    <label className="text-muted">

                        نام

                    </label>

                    <div>

                        {user.first_name || "-"}

                    </div>

                </div>

                <div className="col-md-6">

                    <label className="text-muted">

                        نام خانوادگی

                    </label>

                    <div>

                        {user.last_name || "-"}

                    </div>

                </div>

                <div className="col-md-6">

                    <label className="text-muted">

                        شماره موبایل

                    </label>

                    <div>

                        {user.phone}

                    </div>

                </div>

                <div className="col-md-6">

                    <label className="text-muted">

                        نام کاربری

                    </label>

                    <div>

                        {user.username}

                    </div>

                </div>

                <div className="col-md-12">

                    <label className="text-muted">

                        ایمیل

                    </label>

                    <div>

                        {user.email || "-"}

                    </div>

                </div>

            </div>

            <hr className="my-4" />

            <div className="d-grid">

                <button

                   

                    onClick={onLogout}

                >

                    خروج از حساب

                </button>

            </div>

        </div>

    );

}