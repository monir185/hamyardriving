
import {
    useEffect,
    useState,
    useContext,
} from "react";
import { useNavigate} from 'react-router-dom';

import Swal from "sweetalert2";

import { AuthContext } from "../../../context/AuthContext";

import Loading from "../../../components/common/Loading";

import {
    getProfile,
    updateProfile,
} from "../../../api/authApi";

import DeviceManager from "../components/DeviceManager";
import "../../../assets/scss/ProfilePage.scss"

export default function ProfilePage() {
    const navigate = useNavigate();

    const { logout } =
        useContext(AuthContext);


    const [loading, setLoading] =
        useState(true);

    const [profile, setProfile] =
        useState(null);

    // فیلدی که در حال ویرایش است
    const [editingField, setEditingField] =
        useState(null);

    // مقدار input
    const [editValue, setEditValue] =
        useState("");

    // وضعیت ذخیره
    const [saving, setSaving] =
        useState(false);

    // رمز جدید
    const [newPassword, setNewPassword] =
        useState("");


    // ==========================================
    // دریافت پروفایل
    // ==========================================

    useEffect(() => {

        loadProfile();

    }, []);


    const loadProfile = async () => {

        try {

            const data =
                await getProfile();

            setProfile(data);

        }

        catch (err) {

            Swal.fire({

                icon: "error",

                title: "خطا",

                text:
                    err.response?.data?.detail ||
                    "دریافت اطلاعات کاربر انجام نشد.",

            });

        }

        finally {

            setLoading(false);

        }

    };


    // ==========================================
    // شروع ویرایش
    // ==========================================

    const startEdit = (
        field,
        value
    ) => {

        setEditingField(field);

        setEditValue(
            value || ""
        );

    };


    // ==========================================
    // لغو ویرایش
    // ==========================================

    const cancelEdit = () => {

        setEditingField(null);

        setEditValue("");

    };


    // ==========================================
    // ذخیره username
    // ==========================================

    const saveField = async (
        field
    ) => {

        if (!editValue.trim()) {

            Swal.fire({

                icon: "warning",

                title: "مقدار وارد نشده است",

            });

            return;

        }


        try {

            setSaving(true);


            const data =
                await updateProfile({

                    [field]:
                        editValue.trim(),

                });


            setProfile(
                prev => ({
                    ...prev,

                    [field]:
                        data.username ||
                        editValue.trim(),
                })
            );


            setEditingField(null);

            setEditValue("");


            Swal.fire({

                icon: "success",

                title:
                    "اطلاعات با موفقیت تغییر کرد",

                timer: 1500,

                showConfirmButton: false,

            });

        }

        catch (err) {

            Swal.fire({

                icon: "error",

                title: "خطا در ویرایش",

                text:
                    err.response?.data?.username?.[0] ||
                    err.response?.data?.detail ||
                    "ویرایش اطلاعات انجام نشد.",

            });

        }

        finally {

            setSaving(false);

        }

    };


    // ==========================================
    // تغییر رمز عبور
    // ==========================================

    const changePassword = async () => {

        if (!newPassword) {

            Swal.fire({

                icon: "warning",

                title: "رمز جدید را وارد کنید",

            });

            return;

        }


        if (newPassword.length < 6) {

            Swal.fire({

                icon: "warning",

                title: "رمز عبور کوتاه است",

                text:
                    "رمز عبور باید حداقل ۶ کاراکتر باشد.",

            });

            return;

        }


        try {

            setSaving(true);


            await updateProfile({

                password:
                    newPassword,

            });


            setNewPassword("");


            Swal.fire({

                icon: "success",

                title:
                    "رمز عبور تغییر کرد",

                text:
                    "رمز عبور شما با موفقیت تغییر کرد.",

                confirmButtonText:
                    "باشه",

            });

        }

        catch (err) {

            Swal.fire({

                icon: "error",

                title: "خطا",

                text:
                    err.response?.data?.password?.[0] ||
                    err.response?.data?.detail ||
                    "تغییر رمز عبور انجام نشد.",

            });

        }

        finally {

            setSaving(false);

        }

    };


    // ==========================================
    // خروج
    // ==========================================

    const handleLogout = async () => {

        const result =
            await Swal.fire({

                title: "خروج از حساب",

                text:
                    "آیا از خروج مطمئن هستید؟",

                icon: "question",

                showCancelButton: true,

                confirmButtonText:
                    "بله",

                cancelButtonText:
                    "انصراف",

            });


        if (!result.isConfirmed)
            return;


        logout();

    };


    // ==========================================
    // Loading
    // ==========================================

    if (loading) {

        return (

            <Loading
                fullScreen
                text="در حال دریافت اطلاعات..."
            />

        );

    }


    // ==========================================
    // Render
    // ==========================================

return (

    <div className="profile-page">

        <div className="glass-card profile-card">


            {/* ================================= */}
            {/* نام و نام خانوادگی */}
            {/* ================================= */}

            <div className="profile-item">

                <span>
                    نام و نام خانوادگی:
                </span>

                {editingField === "name" ? (

                    <div className="edit-box">

                        <input
                            type="text"
                            value={editValue}
                            onChange={(e) =>
                                setEditValue(e.target.value)
                            }
                            autoFocus
                        />

                        <button
                            type="button"
                            onClick={() =>
                                saveField("name")
                            }
                            disabled={saving}
                        >
                            ✓
                        </button>

                        <button
                            type="button"
                            onClick={cancelEdit}
                            disabled={saving}
                        >
                            ✕
                        </button>

                    </div>

                ) : (

                    <div className="profile-value">

                        <strong>
                            {profile?.name || "-"}
                        </strong>

                        <button
                            type="button"
                            className="edit-icon"
                            onClick={() =>
                                startEdit(
                                    "name",
                                    profile?.name
                                )
                            }
                            title="ویرایش نام و نام خانوادگی"
                        >
                            ✏️
                        </button>

                    </div>

                )}

            </div>


            {/* ================================= */}
            {/* username */}
            {/* ================================= */}

            <div className="profile-item">

                <span>
                    نام کاربری:
                </span>

                {editingField === "username" ? (

                    <div className="edit-box">

                        <input
                            type="text"
                            value={editValue}
                            onChange={(e) =>
                                setEditValue(e.target.value)
                            }
                            autoFocus
                        />

                        <button
                            type="button"
                            onClick={() =>
                                saveField("username")
                            }
                            disabled={saving}
                        >
                            ✓
                        </button>

                        <button
                            type="button"
                            onClick={cancelEdit}
                            disabled={saving}
                        >
                            ✕
                        </button>

                    </div>

                ) : (

                    <div className="profile-value">

                        <strong>
                            {profile?.username || "-"}
                        </strong>

                        <button
                            type="button"
                            className="edit-icon"
                            onClick={() =>
                                startEdit(
                                    "username",
                                    profile?.username
                                )
                            }
                            title="ویرایش نام کاربری"
                        >
                            ✏️
                        </button>

                    </div>

                )}

            </div>


            {/* ================================= */}
            {/* موبایل */}
            {/* ================================= */}

            <div className="profile-item">

                <span>
                    شماره موبایل:
                </span>

                {editingField === "phone" ? (

                    <div className="edit-box">

                        <input
                            type="tel"
                            value={editValue}
                            onChange={(e) =>
                                setEditValue(e.target.value)
                            }
                            autoFocus
                        />

                        <button
                            type="button"
                            onClick={() =>
                                saveField("phone")
                            }
                            disabled={saving}
                        >
                            ✓
                        </button>

                        <button
                            type="button"
                            onClick={cancelEdit}
                            disabled={saving}
                        >
                            ✕
                        </button>

                    </div>

                ) : (

                    <div className="profile-value">

                        <strong>
                            {profile?.phone || "-"}
                        </strong>

                        <button
                            type="button"
                            className="edit-icon"
                            onClick={() =>
                                startEdit(
                                    "phone",
                                    profile?.phone
                                )
                            }
                            title="ویرایش شماره موبایل"
                        >
                            ✏️
                        </button>

                    </div>

                )}

            </div>


           

            {/* ================================= */}
            {/* ایمیل */}
            {/* ================================= */}

            <div className="profile-item">

                <span>
                    ایمیل:
                </span>

                {editingField === "email" ? (

                    <div className="edit-box">

                        <input
                            type="email"
                            value={editValue}
                            onChange={(e) =>
                                setEditValue(e.target.value)
                            }
                            autoFocus
                        />

                        <button
                            type="button"
                            onClick={() =>
                                saveField("email")
                            }
                            disabled={saving}
                        >
                            ✓
                        </button>

                        <button
                            type="button"
                            onClick={cancelEdit}
                            disabled={saving}
                        >
                            ✕
                        </button>

                    </div>

                ) : (

                    <div className="profile-value">

                        <strong>
                            {profile?.email || "-"}
                        </strong>

                        <button
                            type="button"
                            className="edit-icon"
                            onClick={() =>
                                startEdit(
                                    "email",
                                    profile?.email
                                )
                            }
                            title="ویرایش ایمیل"
                        >
                            ✏️
                        </button>

                    </div>

                )}

            </div>


            {/* ================================= */}
            {/* رمز عبور */}
            {/* ================================= */}

            <div className="profile-item">

                <span>
                    رمز عبور:
                </span>

                <div className="profile-value">

                    <strong>
                        ••••••••
                    </strong>

                    <button
                        type="button"
                        className="edit-icon"
                        onClick={() =>
                            navigate("/reset-password")
                        }
                        title="تغییر رمز عبور"
                    >
                        ✏️
                    </button>

                </div>

            </div>


            {/* ================================= */}
            {/* دستگاه‌ها */}
            {/* ================================= */}

            <DeviceManager />


            {/* ================================= */}
            {/* Logout */}
            {/* ================================= */}
<div className="text-center">
            <button
                className="danger-btn mt-3"
                onClick={handleLogout}
            >
                خروج از حساب
            </button>
</div>
        </div>

    </div>

);


}

