import api from "./axios";

export const registerUser = (data) =>
  api.post("auth/register/", data);

export const verifyOtp = (data) =>
  api.post("auth/verify-otp/", data);

export const loginUser = (data) =>
  api.post("auth/login/", data);
export const forgotPassword = (data) =>
  api.post("auth/forgot-password/", data);

export const resetPassword = (data) =>
  api.post("auth/reset-password/", data);
export const requestOtp = (data)=>
  api.post(
    "auth/request-otp/",
    data
  );
export const logoutUser = (
    refresh,
    device_hash
) =>
    api.post(
        "auth/logout/",
        {
            refresh,
            device_hash,
        }
    );
// دوره‌ی رایگان: مدیریت دستگاه‌ها فعلاً کامنت شده است
// export const getDevices = () =>
//   api.get("auth/devices/");
// export const deleteDevice = (id) =>
//   api.delete(`auth/devices/${id}/`);
export const getProfile = async () => {
    const res = await api.get("auth/profile/");
    return res.data;
};
export const updateProfile = async (data) => {

    const res = await api.put(

        "auth/profile/",

        data

    );

    return res.data;

};
