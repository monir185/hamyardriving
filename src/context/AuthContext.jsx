import {
    createContext,
    useState,
    useEffect
} from "react";

import { logoutUser } from "../api/authApi";


export const AuthContext = createContext();



export default function AuthProvider({ children }) {


    const [user, setUser] = useState(null);


    const [loading, setLoading] = useState(true);



    useEffect(() => {


        const savedUser =
            localStorage.getItem("user");


        const access =
            localStorage.getItem("access");
    const refresh = localStorage.getItem("refresh");


       if (savedUser && access && refresh) {

        try {

            setUser(JSON.parse(savedUser));

        } catch (error) {

            localStorage.removeItem("user");
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");

        }

    }

        setLoading(false);


    }, []);




    const login = (data) => {


        localStorage.setItem(
            "access",
            data.access
        );


        localStorage.setItem(
            "refresh",
            data.refresh
        );


        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );


        setUser(data.user);

    };




   const logout = async () => {

    try {

        const refresh =
            localStorage.getItem("refresh");

        const deviceHash =
            localStorage.getItem("device_hash");

        if (refresh && deviceHash) {

            await logoutUser(
                refresh,
                deviceHash
            );

        }

    } catch (err) {

        console.log(err);

    } finally {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("user");
        localStorage.removeItem("device_hash");

        setUser(null);

    }

};


    return (

        <AuthContext.Provider

            value={{
                user,
                login,
                logout,
                loading
            }}

        >

            {children}

        </AuthContext.Provider>

    );

}