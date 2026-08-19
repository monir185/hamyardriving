import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../../../context/AuthContext";

export default function useProfile() {

    const navigate = useNavigate();

    const {

        user,

        logout,

    } = useContext(AuthContext);
console.log(user)
    //--------------------------------------------------

    const handleLogout = async () => {

        await logout();

        navigate("/");

    };

    //--------------------------------------------------

    return {

        user,

        handleLogout,

    };

}