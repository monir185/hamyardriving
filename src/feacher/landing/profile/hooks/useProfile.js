import { useState, useEffect } from "react";


export default function useProfile() {

    const [loading, setLoading] = useState(true);

    const [profile, setProfile] = useState(null);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const data = await getProfile();

            setProfile(data);

        }

        finally {

            setLoading(false);

        }

    };

    return {

        loading,

        profile,

    };

}